const path = require('path');
const fs = require('fs');
const { newPageWithStealth } = require('./browser');

const SEL = {
  chatsRoot: '#page-chats',
  botRow: '.chatlist-chat[data-peer-id="5314653481"]',
  searchInput: 'input.input-field-input[type="text"]',
  peerTitle: '.sidebar-header.topbar .peer-title',
  composer: '.input-message-input',
  message: '.bubbles .message',
  checkoutPopup: '.popup-payment.active',
  termsCheckbox: '.checkbox-field-input',
  payButton: `xpath///button[contains(translate(., 'PAY', 'pay'), 'pay') or contains(., 'Subscribe')]`,
  methodRow: `xpath///div[contains(@class,'payment-item-method-row')]`,
  paymentIframe: `xpath///iframe[contains(@src,'smart-glocal')]`,
  cardNumber: 'input[name="paymentDetails.card.number"]',
  cardExpiry: 'input[name="paymentDetails.card.expirationDate"]',
  cardCvc: 'input[name="paymentDetails.card.securityCode"]',
};

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function clickEl(page, el) {
  try { await page.evaluate((e) => e.scrollIntoView({ block: 'center' }), el); } catch {}
  await sleep(400);
  const box = await el.boundingBox().catch(() => null);
  if (box) {
    await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2);
    return true;
  }
  try { await el.click(); } catch { return false; }
  return true;
}

async function waitChats(page, seconds = 40) {
  const deadline = Date.now() + seconds * 1000;
  while (Date.now() < deadline) {
    const s = await page.evaluate((sel) => {
      const chats = document.querySelector(sel);
      return chats ? chats.style.display !== 'none' : false;
    }, SEL.chatsRoot).catch(() => false);
    if (s) return true;
    await sleep(3000);
  }
  return false;
}

async function handleUpdate(page) {
  const btn = await page.$$(`xpath///button[contains(., 'UPDATE')]`).catch(() => []);
  if (!btn.length) return;
  await clickEl(page, btn[btn.length - 1]);
  await sleep(10000);
  await waitChats(page);
  await sleep(3000);
}

async function openBotChat(page) {
  for (let attempt = 0; attempt < 4; attempt++) {
    const row = await page.$(SEL.botRow).catch(() => null);
    if (row) {
      const box = await row.boundingBox().catch(() => null);
      if (box && box.width > 0 && box.height > 0) {
        await clickEl(page, row);
        const ok = await waitForChat(page);
        if (ok) return true;
      }
    }
    await sleep(3000);
  }
  return openBySearch(page);
}

async function waitForChat(page, seconds = 25) {
  const deadline = Date.now() + seconds * 1000;
  while (Date.now() < deadline) {
    const s = await chatState(page);
    if (s.title.includes('Premium') && s.msgCount > 0 && !s.compHidden) return true;
    await sleep(2000);
  }
  return false;
}

async function chatState(page) {
  return page.evaluate(() => {
    const titleEl = document.querySelector('.sidebar-header.topbar .peer-title');
    const title = titleEl ? titleEl.textContent.trim() : '';
    const msgCount = document.querySelectorAll('.bubbles .message').length;
    const comp = document.querySelector('.input-message-container');
    const compHidden = comp ? !comp.getClientRects().length : true;
    return { title, msgCount, compHidden };
  }).catch(() => ({ title: '', msgCount: 0, compHidden: true }));
}

async function openBySearch(page) {
  for (let attempt = 0; attempt < 3; attempt++) {
    const input = await page.$(SEL.searchInput).catch(() => null);
    if (!input) { await sleep(2000); continue; }
    await clickEl(page, input);
    await page.keyboard.type('PremiumBot', { delay: 70 });
    let row = null;
    for (let i = 0; i < 8 && !row; i++) {
      await sleep(1500);
      const rows = await page.$$(SEL.botRow).catch(() => []);
      for (const r of rows) {
        const box = await r.boundingBox().catch(() => null);
        if (box && box.width > 0 && box.height > 0) { row = r; break; }
      }
    }
    if (!row) continue;
    await clickEl(page, row);
    if (await waitForChat(page)) return true;
  }
  return false;
}

async function sendStart(page) {
  let clicked = false;
  const input = await page.$(SEL.composer).catch(() => null);
  if (input) {
    const box = await input.boundingBox().catch(() => null);
    if (box) { await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2); clicked = true; }
  }
  if (!clicked) {
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (el) el.focus();
    }, SEL.composer).catch(() => {});
  }
  await page.keyboard.type('/start', { delay: 60 });
  await page.keyboard.press('Enter');
}

async function waitForPayButton(page, seconds = 30) {
  const deadline = Date.now() + seconds * 1000;
  while (Date.now() < deadline) {
    const btns = await page.$$(SEL.payButton).catch(() => []);
    for (let i = btns.length - 1; i >= 0; i--) {
      const box = await btns[i].boundingBox().catch(() => null);
      if (box && box.width > 0) return btns[i];
    }
    await sleep(2000);
  }
  return null;
}

async function openCheckout(page) {
  const btn = await waitForPayButton(page);
  if (!btn) return false;
  await clickEl(page, btn);
  for (let i = 0; i < 12; i++) {
    await sleep(2000);
    const open = await page.evaluate((sel) => !!document.querySelector(sel), SEL.checkoutPopup).catch(() => false);
    if (open) return true;
  }
  return false;
}

async function acceptTerms(page) {
  const box = await page.$(`xpath///div[contains(@class,'popup-payment')]//input[@type='checkbox']`).catch(() => null);
  if (!box) return false;
  const checked = await box.evaluate((e) => e.checked).catch(() => false);
  if (checked) {
    console.log('[terms] allaqachon checked, skip');
    return true;
  }
  const ok = await clickEl(page, box);
  const after = await box.evaluate((e) => e.checked).catch(() => false);
  console.log('[terms] checkbox bosildi | checked:', after);
  return ok && after;
}

async function openPaymentMethod(page) {
  const rows = await page.$$(SEL.methodRow).catch(() => []);
  if (!rows.length) return false;
  await clickEl(page, rows[0]);
  return true;
}

async function paymentFrame(page, timeoutMs = 30000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    let frames = [];
    try { frames = page.frames(); } catch { frames = []; }
    for (const f of frames) {
      if (f === page.mainFrame()) continue;
      let url = '';
      try { url = f.url(); } catch { continue; }
      if (!url.includes('smart-glocal')) continue;
      try {
        const has = await f.evaluate((sel) => !!document.querySelector(sel), SEL.cardNumber);
        if (has) return f;
      } catch { continue; }
    }
    await sleep(1500);
  }
  return null;
}

async function fillCard(page, card, pf) {
  try {
    await pf.evaluate((s) => {
      window.focus();
      const i = document.querySelector(s);
      if (i) { i.focus(); i.select(); }
    }, SEL.cardNumber);
  } catch { return false; }
  await sleep(300);
  try { await page.keyboard.type(card.number, { delay: 50 }); } catch {}
  await sleep(400);

  try {
    await pf.evaluate((s) => {
      const i = document.querySelector(s);
      if (i) { i.focus(); i.select(); }
    }, SEL.cardExpiry);
  } catch { return false; }
  await sleep(300);
  try { await page.keyboard.type(card.expiry.replace('/', ''), { delay: 50 }); } catch {}
  await sleep(400);

  try {
    await pf.evaluate((s) => {
      const i = document.querySelector(s);
      if (i) { i.focus(); i.select(); }
    }, SEL.cardCvc);
  } catch { return false; }
  await sleep(300);
  try { await page.keyboard.type(card.cvc, { delay: 50 }); } catch {}

  let state = null;
  try {
    state = await pf.evaluate((sels) => {
      const v = (s) => (document.querySelector(s) ? document.querySelector(s).value : '');
      return {
        number: v(sels.number),
        expiry: v(sels.expiry),
        cvc: v(sels.cvc),
      };
    }, { number: SEL.cardNumber, expiry: SEL.cardExpiry, cvc: SEL.cardCvc });
  } catch { state = null; }
  return state;
}

async function clickDone(pf, page) {
  let btn = null;
  try { btn = await pf.$('button[type="submit"]'); } catch { btn = null; }
  if (!btn) return false;
  try {
    await pf.evaluate(() => {
      window.focus();
      const b = document.querySelector('button[type="submit"]');
      if (b) b.focus();
    });
  } catch {}
  await sleep(300);
  try { await page.keyboard.press('Enter'); } catch {}
  try { await btn.click().catch(() => {}); } catch {}
  return true;
}

async function handleSaveInfo(page) {
  for (let i = 0; i < 15; i++) {
    const btns = await page.$$(`xpath///div[contains(@class,'popup-confirmation')]//button`).catch(() => []);
    if (btns.length >= 2) {
      for (let j = btns.length - 1; j >= 0; j--) {
        const box = await btns[j].boundingBox().catch(() => null);
        if (box && box.width > 0) {
          await clickEl(page, btns[j]);
          console.log('[save-info] Cancel bosildi');
          return true;
        }
      }
    }
    await sleep(1500);
  }
  return false;
}

const CUSTOMER_MAP = [
  { keys: ['name on card', 'card holder', 'cardholder'], val: (c) => c.cardHolder },
  { keys: ['full name'], val: (c) => c.fullName },
  { keys: ['email'], val: (c) => c.email },
  { keys: ['state'], val: (c) => c.state },
  { keys: ['city'], val: (c) => c.city },
  { keys: ['street'], val: (c) => c.street },
  { keys: ['building'], val: (c) => c.building },
  { keys: ['postal', 'zip'], val: (c) => c.postal },
  { keys: ['pan', 'tax'], val: (c) => c.pan },
  { keys: ['phone'], val: (c) => c.phone },
];

async function fillCustomerInfo(page, pf, customer) {
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    const inputs = await (async () => {
      try {
        return await pf.evaluate(() => {
          const CARD_NAMES = ['paymentDetails.card.number', 'paymentDetails.card.expirationDate', 'paymentDetails.card.securityCode'];
          return Array.from(document.querySelectorAll('input'))
            .filter((i) => !CARD_NAMES.includes(i.name))
            .map((i) => {
              const r = i.getBoundingClientRect();
              return {
                name: i.name,
                placeholder: i.placeholder,
                label: (i.getAttribute('aria-label') || '').trim(),
                type: i.type,
                visible: r.width > 0 && r.height > 0 && r.bottom > 0,
              };
            })
            .filter((i) => i.visible && ['text', 'tel', 'email'].includes(i.type));
        });
      } catch { return []; }
    })();
    if (inputs.length) {
      let filled = 0;
      for (const inp of inputs) {
        const hay = (inp.placeholder + ' ' + inp.label).toLowerCase();
        let value = null;
        for (const m of CUSTOMER_MAP) {
          if (m.keys.some((k) => hay.includes(k))) { value = m.val(customer); break; }
        }
        if (!value) {
          console.log('[customer-info] nomalum maydon:', inp.name || inp.placeholder || inp.label, '- SKIP');
          continue;
        }
        try {
          await pf.evaluate((n) => {
            window.focus();
            const i = document.querySelector(`input[name="${n}"]`);
            if (i) { i.focus(); i.select(); }
          }, inp.name).catch(() => {});
          await sleep(250);
          await page.keyboard.type(String(value), { delay: 40 }).catch(() => {});
          filled++;
        } catch {}
        await sleep(200);
      }
      console.log('[customer-info] maydonlar:', inputs.length, 'to\'ldirildi:', filled);
      return filled > 0;
    }
    await sleep(1500);
  }
  return false;
}

async function clickCheckoutPay(page) {
  const deadline = Date.now() + 30000;
  let lastInfo = '';
  while (Date.now() < deadline) {
    const btns = await page.$$(`xpath///div[contains(@class,'popup-payment')]//button[contains(., 'PAY')]`).catch(() => []);
    let found = 0, enabled = 0;
    for (let i = btns.length - 1; i >= 0; i--) {
      const box = await btns[i].boundingBox().catch(() => null);
      if (box && box.width > 0) {
        found++;
        const disabled = await btns[i].evaluate((e) => e.disabled).catch(() => true);
        if (!disabled) {
          enabled++;
          await clickEl(page, btns[i]);
          console.log('[checkout-pay] PAY bosildi');
          return true;
        }
      }
    }
    lastInfo = `found=${found} enabled=${enabled}`;
    await sleep(1500);
  }
  console.log('[checkout-pay] 30s ichida enabled PAY topilmadi, oxirgi holat:', lastInfo);
  return false;
}

async function scanAllFrames(page) {
  let frames = [];
  try { frames = page.frames(); } catch { frames = []; }
  const out = [];
  for (const f of frames) {
    if (f === page.mainFrame()) continue;
    let url = '';
    try { url = f.url(); } catch { continue; }
    if (!url || url.startsWith('about:')) continue;
    let info = null;
    try {
      info = await f.evaluate(() => {
        const inputs = Array.from(document.querySelectorAll('input')).map((i) => ({
          name: i.name,
          type: i.type,
          placeholder: i.placeholder,
          label: (i.getAttribute('aria-label') || ''),
          autocomplete: i.autocomplete,
          visible: (() => { const r = i.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > 0; })(),
        }));
        return {
          text: (document.body ? document.body.innerText : '').replace(/\s+/g, ' ').slice(0, 800),
          inputs,
        };
      });
    } catch { continue; }
    if (!info) continue;
    const otpCandidate = info.inputs.find((i) => {
      if (!i.visible) return false;
      const hay = (i.name + ' ' + i.placeholder + ' ' + i.label + ' ' + i.autocomplete).toLowerCase();
      return /otp|one-time|sms strok|code|token|verif|challenge|password/.test(hay) &&
        !/paymentDetails\.card/.test(i.name);
    });
    if (otpCandidate || info.text) {
      out.push({ url: url.slice(0, 120), otpInput: otpCandidate ? otpCandidate.name : '', hasInputs: info.inputs.length, text: info.text });
    }
  }
  return out;
}

async function waitPaymentResult(page, opts) {
  const { onOtp, timeoutMs = 480000 } = opts || {};
  const deadline = Date.now() + timeoutMs;
  let lastMsg = '';
  try { lastMsg = await lastChatMsg(page); } catch {}
  let otpCooldownUntil = 0;
  while (Date.now() < deadline) {
    const frames = await scanAllFrames(page);
    for (const fr of frames) {
      if (fr.otpInput && Date.now() >= otpCooldownUntil) {
        if (onOtp) {
          const code = await onOtp(fr.text);
          if (code) {
            const fw = await findFrameByUrl(page, fr.url);
            if (fw) {
              try {
                await fw.evaluate((inpName) => {
                  window.focus();
                  const el = Array.from(document.querySelectorAll('input')).find((i) => i.name === inpName && i.getClientRects().length);
                  if (el) el.focus();
                }, fr.otpInput);
                await sleep(300);
                await page.keyboard.type(String(code), { delay: 60 });
                await sleep(500);
                const done = await fw.evaluate(() => {
                  const b = document.querySelector('button[type="submit"], input[type="submit"]');
                  if (b) { b.click(); return true; }
                  return false;
                }).catch(() => false);
                if (!done) await page.keyboard.press('Enter');
                console.log('[otp] kod kiritildi va yuborildi');
                otpCooldownUntil = Date.now() + 12000;
              } catch (e) {
                console.log('[otp] xato:', e.message.slice(0, 80));
              }
            }
          }
        }
      }
      const lower = (fr.text || '').toLowerCase();
      if (/declin|error|invalid|fail|not enough|insufficient|expired|wrong code/.test(lower)) {
        return { status: 'FAILED', frameText: fr.text };
      }
      if (/success|confirm|complete|approved|paid|activated/.test(lower) && /paid|payment|transaction|success/i.test(lower)) {
        return { status: 'PAID', frameText: fr.text };
      }
    }
    const popupDesc = await page.evaluate(() => {
      const d = document.querySelector('.popup-confirmation.active .popup-description');
      return d ? d.innerText.trim() : '';
    }).catch(() => '');
    if (popupDesc) {
      const pd = popupDesc.toLowerCase();
      if (/failed|fail|error|declin|invalid|wrong|cancel/.test(pd)) {
        return { status: 'FAILED', detail: popupDesc };
      }
      if (/success|paid|complete|activated|active/.test(pd)) {
        return { status: 'PAID', detail: popupDesc };
      }
    }
    const popupOpen = await page.evaluate((sel) => !!document.querySelector(sel), SEL.checkoutPopup).catch(() => false);
    if (!popupOpen) {
      const newMsg = await lastChatMsg(page).catch(() => '');
      if (newMsg && newMsg !== lastMsg) {
        const lower = newMsg.toLowerCase();
        if (/premium|activated|success|paid|subscribed|active/.test(lower)) return { status: 'PAID', chatMsg: newMsg };
        if (/fail|declin|error|invalid|cancel/.test(lower)) return { status: 'FAILED', chatMsg: newMsg };
        return { status: 'UNKNOWN', chatMsg: newMsg };
      }
    }
    await sleep(1500);
  }
  return { status: 'TIMEOUT' };
}

async function findFrameByUrl(page, urlPrefix) {
  let frames = [];
  try { frames = page.frames(); } catch { frames = []; }
  for (const f of frames) {
    try { if (f.url().startsWith(urlPrefix)) return f; } catch {}
    try { if (f.url().includes(urlPrefix.slice(0, 60))) return f; } catch {}
  }
  return null;
}

async function lastChatMsg(page) {
  return page.evaluate(() => {
    const msgs = document.querySelectorAll('.bubbles .message');
    const m = msgs[msgs.length - 1];
    return m ? m.innerText.trim().slice(0, 300) : '';
  }).catch(() => '');
}

async function buyPremium(browser, card, opts = {}) {
  const page = await newPageWithStealth(browser);
  await page.setViewport({ width: 1280, height: 800 });
  const URL = opts.url || process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
  if (!(await waitChats(page))) {
    await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
    if (!(await waitChats(page))) throw new Error('Chats yuklanmadi');
  }
  await handleUpdate(page);
  if (!(await openBotChat(page))) throw new Error('Bot chatini ochib bo\'lmadi');
  await sendStart(page);
  await sleep(6000);
  if (!(await openCheckout(page))) throw new Error('Checkout ochilmadi');
  await acceptTerms(page);
  await sleep(1500);
  if (!(await openPaymentMethod(page))) throw new Error('Payment method row topilmadi');
  const pf = await paymentFrame(page);
  if (!pf) throw new Error('Payment frame topilmadi');
  const dumpFrame = async (tag) => {
    try {
      const html = await pf.content();
      const ts = new Date().toISOString().replace(/[:.]/g, '-');
      const dir = path.join(__dirname, '..', 'data', 'dom-dumps');
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, `pf-${tag}-${ts}.html`), html);
      const txt = await pf.evaluate(() => (document.body ? document.body.innerText : ''));
      fs.writeFileSync(path.join(dir, `pf-${tag}-${ts}.txt`), String(txt));
      console.log(`[frame-dump:${tag}] saqlandi`);
    } catch {}
  };
  await dumpFrame('open');
  const cardState = await fillCard(page, card, pf);
  if (!cardState || !cardState.number) throw new Error('Karta raqami yozilmadi: ' + JSON.stringify(cardState));
  await clickDone(pf, page);
  await sleep(2500);
  await fillCustomerInfo(page, pf, opts.customer || {});
  await dumpFrame('after-customer');
  await clickDone(pf, page);
  await handleSaveInfo(page);
  await acceptTerms(page);
  await sleep(800);
  await clickCheckoutPay(page);
  return waitPaymentResult(page, opts);
}

module.exports = { buyPremium, SEL, sleep, waitChats, paymentFrame, fillCard, clickDone, waitPaymentResult };