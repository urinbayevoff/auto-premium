require('dotenv').config();
const readline = require('readline');
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');
const { buyPremium, sleep } = require('../src/core/premium');

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const ask = (q) => new Promise((r) => rl.question(q, r));

const URL = process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
const PHONE_SEL = '.input-field.input-field-phone .input-field-input';
const QR_BTN = `xpath///button[contains(., 'Log in by phone number')]`;
const NEXT_BTN = `xpath///button[contains(., 'Next')]`;
const CODE_SEL = '.input-field-code .input-field-input';
const PASS_SEL = '.input-field.input-field-password input.input-field-input';

async function waitVisible(page, sel, seconds = 60) {
  const deadline = Date.now() + seconds * 1000;
  while (Date.now() < deadline) {
    const v = await page.evaluate((s) => {
      const el = document.querySelector(s);
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return r.width > 0 && r.height > 0;
    }, sel).catch(() => false);
    if (v) return true;
    await sleep(1500);
  }
  return false;
}

async function alreadyLoggedIn(page) {
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
  const deadline = Date.now() + 30000;
  while (Date.now() < deadline) {
    const s = await page.evaluate(() => {
      const c = document.querySelector('#page-chats');
      return c ? c.style.display !== 'none' : false;
    }).catch(() => false);
    if (s) return true;
    await sleep(3000);
  }
  return false;
}

async function loginFlow(page) {
  const phone = (await ask('Telegram raqam (masalan 19454551893): ')).trim();
  const deadline = Date.now() + 90000;
  while (Date.now() < deadline) {
    const onPhone = await page.$(PHONE_SEL).catch(() => null);
    const qrBtn = await page.$(QR_BTN).catch(() => null);
    if (onPhone) break;
    if (qrBtn) { await qrBtn.click().catch(() => {}); await sleep(1500); continue; }
    await sleep(2000);
  }
  if (!(await page.$(PHONE_SEL).catch(() => null))) throw new Error('Telefon formasi ochilmadi');

  await page.click(PHONE_SEL).catch(() => {});
  await page.keyboard.type(phone, { delay: 60 });
  await sleep(400);
  const nextBtn = await page.$(NEXT_BTN).catch(() => null);
  if (nextBtn) await nextBtn.click().catch(() => {});
  console.log('\n[SMS] Kod yuborildi...');

  if (await waitVisible(page, CODE_SEL, 120)) {
    const code = (await ask('SMS kod: ')).trim();
    const el = await page.$(CODE_SEL).catch(() => null);
    if (el) { await el.click().catch(() => {}); await page.keyboard.type(code, { delay: 80 }); }
    const n2 = await page.$(NEXT_BTN).catch(() => null);
    if (n2) await n2.click().catch(() => {});
    console.log('[kod] kiritildi');
  }

  if (await waitVisible(page, PASS_SEL, 60)) {
    const pass = (await ask('2FA parol: ')).trim();
    const el = await page.$(PASS_SEL).catch(() => null);
    if (el) { await el.click().catch(() => {}); await page.keyboard.type(pass, { delay: 60 }); }
    const n3 = await page.$(NEXT_BTN).catch(() => null);
    if (n3) await n3.click().catch(() => {});
    console.log('[2FA] parol kiritildi');
  }

  const deadline2 = Date.now() + 90000;
  while (Date.now() < deadline2) {
    const s = await page.evaluate(() => {
      const c = document.querySelector('#page-chats');
      return c ? c.style.display !== 'none' : false;
    }).catch(() => false);
    if (s) { console.log('[login] OK, sessiya saqlandi'); return; }
    await sleep(3000);
  }
  throw new Error('Login tugamadi');
}

async function askCard() {
  const num = (await ask('Karta raqami: ')).trim();
  const exp = (await ask('Muddati (MM/YY): ')).trim();
  const cvc = (await ask('CVC: ')).trim();
  const holder = (await ask('Karta egasi (Name on card) [Enter=skip]: ')).trim();
  return {
    number: num,
    expiry: exp,
    cvc,
    cardHolder: holder,
    fullName: holder,
    email: (await ask('Email [Enter=skip]: ')).trim(),
    state: (await ask('State [Enter=skip]: ')).trim(),
    city: (await ask('City [Enter=skip]: ')).trim(),
    street: (await ask('Street [Enter=skip]: ')).trim(),
    building: (await ask('Building [Enter=skip]: ')).trim(),
    postal: (await ask('Postal code [Enter=skip]: ')).trim(),
    pan: (await ask('PAN [Enter=skip]: ')).trim(),
    phone: (await ask('Phone (+998...) [Enter=skip]: ')).trim(),
  };
}

(async () => {
  console.log('=== Telegram Premium avto xarid ===');
  const browser = await launchBrowser({ headless: process.env.HEADED ? false : true });
  try {
    const page = await newPageWithStealth(browser);
    await page.setViewport({ width: 1280, height: 800 });
    if (await alreadyLoggedIn(page)) {
      console.log('[session] Profil allaqachon kirilgan, login o\'tkazib yuboriladi');
    } else {
      await loginFlow(page);
    }

    while (true) {
      const card = await askCard();
      const customer = {
        cardHolder: card.cardHolder, fullName: card.fullName, email: card.email,
        state: card.state, city: card.city, street: card.street, building: card.building,
        postal: card.postal, pan: card.pan, phone: card.phone,
      };
      console.log('\n[to\'lov] boshlanmoqda... Bank SMS kodi kelsa shu yerga yozing.\n');
      const result = await buyPremium(browser, card, {
        customer,
        onOtp: async (ctx) => {
          console.log('\n[bank] Kod kiritish kerak. Kontekst:', ctx.slice(0, 150).replace(/\s+/g, ' '));
          const code = (await ask('Bank SMS kodi: ')).trim();
          return code || null;
        },
      });
      console.log('\n[NATIJA]', JSON.stringify(result, null, 2));
      const again = (await ask('Yana bir xarid qilamizmi? (ha/yoq): ')).trim().toLowerCase();
      if (again !== 'ha') break;
    }
  } catch (e) {
    console.log('\n[XATO]', e.message);
  } finally {
    rl.close();
    await browser.close();
  }
})();