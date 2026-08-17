const path = require('path');
const { Bot, InlineKeyboard } = require('grammy');
const config = require('../config');
const db = require('../db');
const bus = require('../bus');

let bot = null;
let started = false;
let botUsername = 'nomer098_bot';

function webappUrl(order) {
  const base = config.PUBLIC_URL || `http://localhost:${config.PORT}`;
  return `${base}/?o=${encodeURIComponent(order.id)}&t=${encodeURIComponent(order.token)}`;
}

// Biznes chatlarda web_app tugmasi taqiqlangan (BUTTON_TYPE_INVALID),
// shuning uchun Mini App havolasi yuboriladi: t.me/<bot>/<short_name>?startapp=...
// short_name BotFather'da /newapp orqali ro'yxatdan o'tkazilgan ('premium')
const APP_SHORT_NAME = 'premium';
function miniAppLink(order) {
  return `https://t.me/${botUsername}/${APP_SHORT_NAME}?startapp=${order.id}_${order.token}`;
}

function promptText() {
  return '✨ <b>Telegram Premium</b>\n\n'
    + 'Akkauntingizga Premium bir necha daqiqada faollashtiriladi:\n'
    + '• Xarid to\u2019liq avtomatik\n'
    + '• Karta ma\u2019lumotlari saqlanmaydi\n'
    + '• To\u2019lov xavfsiz amalga oshiriladi\n\n'
    + 'Quyidagi tugmani bosing \u2b07\ufe0f';
}

// Biznes chatlarda web_app tugmasi taqiqlangan — URL tugma ishlatiladi,
// u bosilganda t.me link orqali Mini App ochiladi
function premiumKeyboard(order) {
  return InlineKeyboard.from([
    [{ text: '🚀 Telegram Web ni ochish', url: miniAppLink(order) }]
  ]);
}

async function sendPremiumPrompt(chatId, order, connId = '') {
  await sendToChat(chatId, promptText(), { parse_mode: 'HTML', reply_markup: premiumKeyboard(order) }, connId);
}

function botChatIsDm(chat) {
  return chat && (chat.type === 'private');
}

async function sendToChat(chatId, text, opts = {}, connId = '') {
  const bc = db.getBusinessChat(chatId);
  const connectionId = connId || (bc && bc.business_connection_id) || '';
  if (connectionId) return bot.api.sendMessage(String(chatId), text, { business_connection_id: connectionId, ...opts });
  return bot.api.sendMessage(String(chatId), text, opts);
}

function globalConnectionId(accountId) {
  const c = db.getBusinessConnection(accountId);
  return c;
}

async function readBusinessMsg(connectionId, chatId, messageId) {
  try {
    await bot.api.readBusinessMessage({ business_connection_id: connectionId, chat_id: String(chatId), message_id: messageId });
  } catch {}
}

async function registerBusinessMessage(msg) {
  const connId = msg.business_connection_id;
  const bcId = String(msg.business_account_id || '');
  const chatId = msg.chat && msg.chat.id;
  if (!chatId || !connId) return;
  const fromId = msg.from && msg.from.id ? String(msg.from.id) : '';
  db.setBusinessChat(chatId, connId, bcId, fromId);
  if (bcId) db.setBusinessConnection(bcId, connId);
  db.addEvent('business:msg', null, `chat=${chatId} biz=${bcId} | ${String(msg.text || '').slice(0, 80)}`);
  await readBusinessMsg(connId, chatId, msg.message_id);
}

async function createOrderAndPrompt(chatId, connId = '') {
  const order = db.createOrder({ chatId: String(chatId) });
  await sendPremiumPrompt(chatId, order, connId);
  db.addEvent('business:prompt', order.id, 'tugma yuborildi (chat=' + chatId + ')');
  bus.publish({ type: 'business:prompt', orderId: order.id, chatId });
  return order;
}

// Adminning @bot .premium mentioni — biznes chatga tugma yuboriladi
async function handleMention(ctx) {
  const msg = ctx.message;
  const chatId = String(msg.chat.id);
  const text = String(msg.text || '');
  if (!/\.premium\b/i.test(text)) return;
  if (config.ADMIN_ID && String(msg.from && msg.from.id) !== String(config.ADMIN_ID)) {
    db.addEvent('business:blocked', null, `not admin: ${msg.from && msg.from.id}`);
    return;
  }

  const bc = db.getBusinessChat(chatId);
  let connId = '';
  const mentionConn = msg.business_connection_id || '';
  if (bc) {
    connId = bc.business_connection_id;
  } else if (mentionConn) {
    connId = mentionConn;
    db.setBusinessChat(chatId, connId, String(msg.business_account_id || ''));
    db.setBusinessConnection(String(msg.business_account_id || config.ADMIN_ID), connId);
  } else {
    connId = globalConnectionId(msg.business_account_id || config.ADMIN_ID);
    if (connId) db.setBusinessChat(chatId, connId, String(msg.business_account_id || ''));
  }
  db.addEvent('business:mention', null, `chat=${chatId} conn=${mentionConn ? 'BOR' : 'yoq'} | ${text.slice(0, 40)}`);
  if (!connId) {
    const reply = 'Bu chat hali ulangan emas. Avval Chat Automation orqali bitta chatdan ham xabar kelsin (bot ulanishni taniydi), keyin qayta urinib ko\u2019ring.';
    return ctx.reply(reply, { reply_parameters: { message_id: msg.message_id } });
  }
  const order = db.createOrder({ chatId });
  await sendPremiumPrompt(chatId, order, connId);
  db.addEvent('business:prompt', order.id, `@mention orqali (chat=${chatId})`);
  bus.publish({ type: 'business:prompt', orderId: order.id, chatId });
  try { await ctx.reply('Premium tugmasi yuborildi ✅'); } catch {}
}

// Fallback: admin botga mijoz xabarini forward qilib, ".premium" reply qilsa
// forward'ning muallifidan biznes chat topilib, o'shanga tugma yuboriladi
async function handleForwardedPremium(ctx) {
  const msg = ctx.message;
  const text = String(msg.text || '');
  if (!/\.premium\b/i.test(text) && !/^\/premium\b/i.test(text)) return;
  if (config.ADMIN_ID && String(msg.from && msg.from.id) !== String(config.ADMIN_ID)) return;

  const fo = msg.forward_origin;
  if (!fo) {
    try { await ctx.reply('Pastedagi bu xabar forward qilingan emas. Mijoz xabarini forward qilib, unga reply qilib ".premium" yozing.'); } catch {}
    return;
  }
  let fromId = null;
  if (fo.type === 'user') fromId = fo.sender_user && fo.sender_user.id;
  else if (fo.type === 'hidden_user') fromId = fo.sender_user_id;
  if (!fromId) {
    try { await ctx.reply('Forward muallifini aniqlab bo\u2019lmadi.'); } catch {}
    return;
  }
  const bc = db.getBusinessChatByFrom(String(fromId));
  let connId = '';
  if (bc) {
    connId = bc.business_connection_id;
  } else if (config.ADMIN_ID) {
    connId = globalConnectionId(config.ADMIN_ID);
  }
  if (!connId) {
    try { await ctx.reply('Bu mijoz biznes chatda hali ko\u2019rinmagan. Avval Chat Automation orqali bitta chatdan ham xabar kelsin (bot ulanishni taniydi).'); } catch {}
    return;
  }
  const chatId = bc ? bc.chat_id : String(fromId);
  const order = db.createOrder({ chatId });
  await sendPremiumPrompt(chatId, order, connId);
  db.addEvent('business:prompt', order.id, `forward orqali (from=${fromId})`);
  bus.publish({ type: 'business:prompt', orderId: order.id, chatId });
  try { await ctx.reply('Premium tugmasi yuborildi ✅'); } catch {}
}

// Mijoz xabari "premium" so'zini o'z ichiga olsa — avtomatik havola
async function handlePremiumKeyword(msg) {
  const text = String(msg.text || '').toLowerCase();
  if (!/premium|prem\b/.test(text)) return;
  const chatId = String(msg.chat.id);
  const connId = msg.business_connection_id || '';
  const active = ['login', 'queued', 'charging', 'waiting_otp', 'verifying'];
  const last = db.listOrders({ state: active, limit: 50 });
  const recent = last.find((o) => o.chat_id === chatId && Date.now() - Date.parse(o.created_at) < 3600000);
  if (recent) {
    db.addEvent('business:resend', recent.id, `faol order bor — havola qayta yuborildi (chat=${chatId})`);
    await sendPremiumPrompt(chatId, recent, connId);
    return;
  }
  await createOrderAndPrompt(chatId, connId);
}

function notifyOrder(orderId, text, opts = {}) {
  if (!bot) return;
  const o = db.orderById(orderId);
  if (!o || !o.chat_id) return;
  sendToChat(o.chat_id, text, { parse_mode: 'HTML', ...opts }).catch((e) => console.log('[business] xabar yuborilmadi:', e.message));
}

function onBusEvents(evt) {
  if (!started || !bot) return;
  if (evt.type === 'order' && evt.order) {
    const o = evt.order;
    const manager = require('../queue/manager');
    
    if (o.state === 'queued') {
      const pos = manager.computePosition(o);
      const eta = manager.computeEta(pos);
      const m = Math.floor(eta / 60);
      const s = eta % 60;
      const timeStr = m > 0 ? `${m} daqiqa ${s > 0 ? s + ' soniya' : ''}` : `${s} soniya`;
      
      notifyOrder(
        o.id,
        `✅ <b>Login tasdiqlandi! Premium xarid qilish boshlanmoqda.</b>\n\n` +
        `📍 <b>Navbatingiz:</b> #${pos}\n` +
        `⏱ <b>Taxminiy kutish vaqti:</b> ${timeStr}\n\n` +
        `<i>Xarid avtomatik bajariladi, kuting...</i>`
      );
    }
    
    if (o.state === 'charging') {
      notifyOrder(o.id, `⚡ <b>Buyurtmangiz ishlanmoqda!</b>\nKarta biriktirildi va toʻlov amalga oshirilmoqda...`);
    }

    if (o.state === 'waiting_otp') {
      notifyOrder(o.id, `🔑 <b>Bank SMS OTP kodi kutilmoqda.</b>\nSMS orqali kelgan tasdiqlash kodini shu chatga yuboring.`);
    }

    if (o.state === 'success') {
      notifyOrder(o.id, `🎉 <b>Tabriklaymiz! Telegram Premium faollashtirildi.</b>\n\nTelegram ilovasini qayta ochib tekshiring ✨`);
    }

    if (o.state === 'failed') {
      notifyOrder(o.id, `❌ <b>Xatolik:</b> Toʻlov amalga oshmadi (${o.error || 'nomaʼlum xatolik'}). Keyinroq qayta urinib koʻring.`);
    }

    if (o.state === 'paused_cards') {
      notifyOrder(o.id, `⚠️ Kartalarda vaqtinchalik xatolik — keyinroq avtomatik qayta uriniladi.`);
    }
  }
}

async function start() {
  if (started) return;
  const token = process.env.BOT_TOKEN;
  if (!token) {
    console.log('[business] BOT_TOKEN .env da yo\'q — bot ishga tushmadi');
    return;
  }
  bot = new Bot(token);

  // Business ulanish (Chat Automation yoqilganda)
  bot.on('business_connection', (ctx) => {
    const c = ctx.businessConnection;
    db.addEvent('business:connected', null, `hisseb=${c.user && c.user.id} | enabled=${c.is_enabled} | can_reply=${c.can_reply} | ${c.date}`);
    if (c.is_enabled) db.setBusinessConnection(String(c.user && c.user.id), String(c.id));
    console.log('[business] ulanish: hisseb=' + (c.user && c.user.id) + ' enabled=' + c.is_enabled + ' can_reply=' + c.can_reply);
  });

  // Mijozdan kelgan har bir xabar (business_message)
  bot.on('business_message', async (ctx) => {
    try {
      const msg = ctx.businessMessage;
      await registerBusinessMessage(msg);
      await handlePremiumKeyword(msg);
    } catch (e) {
      console.log('[business] business_message xato:', e.message);
    }
  });

  // Adminning @bot .premium mentioni
  bot.on('message', (ctx) => {
    const text = String(ctx.message.text || '');
    if (/\.premium\b/i.test(text)) return handleMention(ctx);
    if (botChatIsDm(ctx.chat)) return handleForwardedPremium(ctx);
  });

  bus.subscribe(onBusEvents);
  await bot.api.deleteWebhook().catch(() => {});
  await bot.start({
    onStart: (me) => {
      if (me.username) botUsername = me.username;
      console.log('[business] bot ulandi: @' + me.username);
    },
  });
  started = true;
}

module.exports = { start, isStarted: () => started };