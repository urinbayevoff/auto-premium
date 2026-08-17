require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

const URL = process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
const OUT_DIR = path.join(__dirname, '..', 'data', 'dom-dumps');
const PEER_SEL = '.chatlist-chat[data-peer-id="5314653481"]';
const PEER_ID = '5314653481';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function dump(page, tag) {
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, `dom-${tag}-${ts}.html`), await page.content());
  const txt = await page.evaluate(() => document.body.innerText);
  fs.writeFileSync(path.join(OUT_DIR, `text-${tag}-${ts}.txt`), txt);
  console.log(`[dump:${tag}] saqlandi`);
}

async function chatState(page) {
  return page.evaluate(() => {
    const titleEl = document.querySelector('.sidebar-header.topbar .peer-title');
    const title = titleEl ? titleEl.textContent.trim() : '';
    const msgCount = document.querySelectorAll('.bubbles .message').length;
    const comp = document.querySelector('.input-message-container');
    const input = document.querySelector('.input-message-input');
    const chatMain = document.querySelector('.chat-input-main');
    const compHidden = comp ? !comp.getClientRects().length : true;
    return {
      title,
      msgCount,
      compHidden,
      chatMainClass: chatMain ? chatMain.className.slice(0, 60) : null,
      inputPeer: input ? input.getAttribute('data-peer-id') : null,
    };
  });
}

async function isChatOpen(page) {
  const s = await chatState(page);
  return s.title.includes('Premium') && s.msgCount > 0 && !s.compHidden;
}

async function waitChats(page, seconds = 40) {
  const deadline = Date.now() + seconds * 1000;
  while (Date.now() < deadline) {
    const s = await page.evaluate(() => {
      const chats = document.querySelector('#page-chats');
      return chats ? chats.style.display !== 'none' : false;
    });
    if (s) return true;
    await sleep(3000);
  }
  return false;
}

async function openFromList(page) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const row = await page.$(PEER_SEL).catch(() => null);
    if (row) {
      const box = await row.boundingBox().catch(() => null);
      if (box && box.width > 0 && box.height > 0) {
        await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
        console.log(`[list] row click qilindi (urinish #${attempt + 1})`);
        for (let i = 0; i < 12; i++) {
          await sleep(2000);
          const s = await chatState(page);
          if (s.msgCount > 0 && !s.compHidden && s.title.includes('Premium')) {
            console.log('[list] chat to\'liq ochildi:', JSON.stringify(s));
            return true;
          }
        }
        console.log('[list] xabarlar kelmadi:', JSON.stringify(await chatState(page)));
        return false;
      }
    }
    await sleep(3000);
  }
  return false;
}

async function openBySearch(page) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const input = await page.$('input.input-field-input[type="text"]').catch(() => null);
    if (!input) { await sleep(2000); continue; }
    await input.click();
    await input.click({ clickCount: 3 });
    await page.keyboard.press('Backspace');
    await page.keyboard.type('PremiumBot', { delay: 70 });

    let row = null;
    for (let i = 0; i < 8 && !row; i++) {
      await sleep(1500);
      const rows = await page.$$(PEER_SEL).catch(() => []);
      for (const r of rows) {
        const box = await r.boundingBox().catch(() => null);
        if (box && box.width > 0 && box.height > 0) { row = r; break; }
      }
    }
    if (!row) {
      console.log(`[search #${attempt + 1}] qator topilmadi`);
      continue;
    }
    const box = await row.boundingBox().catch(() => null);
    if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    else { try { await row.click(); } catch {} }

    for (let i = 0; i < 12; i++) {
      await sleep(2000);
      if (await isChatOpen(page)) {
        console.log(`[search] chat ochildi (urinish #${attempt + 1})`);
        return true;
      }
    }
    console.log(`[search #${attempt + 1}] ochilmadi:`, JSON.stringify(await chatState(page)));
  }
  return false;
}

async function paymentFrame(page, timeoutMs = 25000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    let frames = [];
    try { frames = page.frames(); } catch { frames = []; }
    for (const f of frames) {
      if (f === page.mainFrame()) continue;
      let url = '';
      try { url = f.url(); } catch { continue; }
      if (!url.includes('smart-glocal')) continue;
      let has = false;
      try {
        has = await f.evaluate(() => !!document.querySelector('input[name="paymentDetails.card.number"]'));
      } catch { continue; }
      if (has) return f;
    }
    await sleep(1500);
  }
  return null;
}

async function cardTest(page, pf) {
  let cardInput = null;
  try { cardInput = await pf.$('input[name="paymentDetails.card.number"]'); } catch { cardInput = null; }
  if (!cardInput) { console.log('[karta-test] input topilmadi'); return; }

  try {
    await pf.evaluate(() => {
      window.focus();
      const i = document.querySelector('input[name="paymentDetails.card.number"]');
      if (i) { i.focus(); i.select(); }
    });
  } catch (e) { console.log('[karta-test] fokus ERR:', e.message.slice(0, 60)); }
  await sleep(400);
  try { await page.keyboard.type('4111111111111111', { delay: 50 }); } catch {}

  let val = '';
  try { val = await pf.evaluate(() => document.querySelector('input[name="paymentDetails.card.number"]').value); } catch { val = 'DETACHED'; }
  console.log('[karta-test] qiymat (usul 1):', JSON.stringify(val));

  if (!val) {
    try { await cardInput.click(); } catch {}
    await sleep(400);
    try { await page.keyboard.type('4111111111111111', { delay: 50 }); } catch {}
    try { val = await pf.evaluate(() => document.querySelector('input[name="paymentDetails.card.number"]').value); } catch { val = 'DETACHED'; }
    console.log('[karta-test] qiymat (usul 2):', JSON.stringify(val));
  }

  const mainState = await page.evaluate(() => ({
    popupActive: !!document.querySelector('.popup-payment.active'),
    iframes: Array.from(document.querySelectorAll('iframe')).map((f) => f.src.slice(0, 80)),
    bodyTail: (document.body.innerText || '').split('\n').filter((l) => l.trim()).slice(-8).join(' | '),
  })).catch(() => ({}));
  console.log('[karta-test] main holat:', JSON.stringify(mainState));
  try { await pf.evaluate(() => { const i = document.querySelector('input[name="paymentDetails.card.number"]'); if (i) i.value = ''; }); } catch {}
}

(async () => {
  const browser = await launchBrowser({ headless: true });
  browser.on('targetcreated', (t) => {
    const u = t.url();
    if (!u.includes('worker') && !u.startsWith('blob:') && u !== 'about:blank') {
      console.log('[yangi tab]', u.slice(0, 120));
    }
  });
  const page = await newPageWithStealth(browser);
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
  await waitChats(page);
  await sleep(2500);

  const updBtn = await page.$$(`xpath///button[contains(., 'UPDATE')]`).catch(() => []);
  if (updBtn.length) {
    console.log('[update] tugma topildi, bosilmoqda...');
    const box = await updBtn[0].boundingBox().catch(() => null);
    if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    else await updBtn[0].click().catch(() => {});
    await sleep(10000);
    await waitChats(page);
    await sleep(3000);
    console.log('[update] tugatildi');
  } else {
    console.log('[update] tugma yo\'q');
  }

  let opened = await openFromList(page);
  if (!opened) opened = await openBySearch(page);
  if (!opened) {
    const s = await page.evaluate(() => ({
      url: location.href,
      bodyTail: (document.body.innerText || '').split('\n').filter((l) => l.trim()).slice(-15).join(' | '),
    }));
    console.log('[xato] chat ochilmadi:', JSON.stringify(s));
    await dump(page, 'open-fail');
    await browser.close();
    process.exit(1);
  }
  await dump(page, 'chat-open-ok');

  const startBtns = await page.$$(`xpath///button[contains(., 'Start')]`).catch(() => []);
  if (startBtns.length) {
    let clicked = false;
    for (const btn of startBtns) {
      const box = await btn.boundingBox().catch(() => null);
      if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); clicked = true; break; }
    }
    if (!clicked) await startBtns[0].click().catch(() => {});
    console.log('[start] tugma bosildi');
    await sleep(4500);
  } else {
    console.log('[start] /start yuborilmoqda...');
    let clicked = false;
    let input = await page.$('.input-message-input').catch(() => null);
    if (input) {
      const box = await input.boundingBox().catch(() => null);
      if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); clicked = true; }
    }
    if (!clicked) {
      await page.evaluate(() => {
        const el = document.querySelector('.input-message-input');
        if (el) el.focus();
      }).catch(() => {});
    }
    await page.keyboard.type('/start', { delay: 70 });
    await page.keyboard.press('Enter');
    console.log('[start] /start yuborildi');
    await sleep(6000);
  }
  await dump(page, 'after-start2');

  const invoiceState = await page.evaluate(() => {
    const msg = Array.from(document.querySelectorAll('.bubbles .message')).map((m) => m.innerText.trim());
    const found = msg.filter((m) => m.includes('INVOICE') || m.includes('Pay $'));
    return { lastMsgs: msg.slice(-6), found };
  });
  console.log('[invoice] topildi:', JSON.stringify(invoiceState));

  const payBtn = await page.$$(`xpath///button[contains(., 'Pay $')]`).catch(() => []);
  console.log('[pay] tugma:', payBtn.length);
  if (payBtn.length) {
    const btn = payBtn[payBtn.length - 1];
    await page.evaluate((el) => el.scrollIntoView({ block: 'center' }), btn).catch(() => {});
    await sleep(800);
    const box = await btn.boundingBox().catch(() => null);
    if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    else await btn.click().catch(() => {});
    console.log('[pay] Clicked, checkout kutilmoqda...');
    let opened = false;
    for (let i = 0; i < 12; i++) {
      await sleep(2000);
      opened = await page.evaluate(() => !!document.querySelector('.popup-payment.active')).catch(() => false);
      if (opened) break;
    }
    console.log('[pay] checkout:', opened ? 'OCHILDI' : 'ochilmadi');
  }

  await sleep(3000);

  const termsBox = await page.$('.checkbox-field-input').catch(() => null);
  if (termsBox) {
    const box = await termsBox.boundingBox().catch(() => null);
    if (box) await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    else { try { await termsBox.click(); } catch {} }
    console.log('[terms] checkbox bosildi');
    await sleep(1500);
  } else {
    console.log('[terms] checkbox topilmadi');
  }

  const payBtn2 = await page.$$(`xpath///button[contains(., 'PAY')]`).catch(() => []);
  if (payBtn2.length) {
    const box = await payBtn2[0].boundingBox().catch(() => null);
    console.log('[pay2] holat:', box ? 'visible' : 'hidden');
  }

  const methodRow = await page.$$(`xpath///div[contains(@class,'payment-item-method-row')]`).catch(() => []);
  if (methodRow.length) {
    const box = await methodRow[0].boundingBox().catch(() => null);
    if (box) {
      await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
      console.log('[method] Payment method row bosildi');
      await sleep(6000);
    } else {
      console.log('[method] row hidden');
    }
  } else {
    console.log('[method] row topilmadi');
  }
  await dump(page, 'pm-picker');

  const state = await page.evaluate(() => ({
    url: location.href,
    inputs: Array.from(document.querySelectorAll('input')).map((i) => ({
      placeholder: i.placeholder, type: i.type, name: i.name,
    })),
    iframes: Array.from(document.querySelectorAll('iframe')).map((f) => f.src.slice(0, 160)),
    bodyTail: (document.body.innerText || '').split('\n').filter((l) => l.trim()).slice(-35).join(' | '),
  }));
  console.log('[holat]', JSON.stringify(state, null, 2));

  for (const f of page.frames()) {
    if (f === page.mainFrame() || f.url().includes('about:blank')) continue;
    const info = await f.evaluate(() => ({
      url: location.href,
      inputs: Array.from(document.querySelectorAll('input')).map((i) => ({
        placeholder: i.placeholder, type: i.type, name: i.name, id: i.id,
      })),
      buttons: Array.from(document.querySelectorAll('button')).map((b) => ({
        text: (b.innerText || '').trim().slice(0, 60), disabled: b.disabled,
      })),
      body: (document.body ? document.body.innerText : '').split('\n').filter(Boolean).slice(0, 20),
    })).catch((e) => ({ url: 'ERR ' + e.message }));
    console.log('[frame]', JSON.stringify(info));
    const html = await f.content().catch(() => '');
    if (html) {
      const ts = new Date().toISOString().replace(/[:.]/g, '-');
      fs.writeFileSync(path.join(OUT_DIR, `frame-payment-${ts}.html`), html);
      console.log('[frame] html saqlandi');
    }
  }

  const pf = await paymentFrame(page);
  if (pf) {
    await cardTest(page, pf);
  } else {
    console.log('[karta-test] payment frame topilmadi');
  }

  await dump(page, 'pay-after');
  await browser.close();
})();