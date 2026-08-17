require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

const URL = process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
const OUT_DIR = path.join(__dirname, '..', 'data', 'dom-dumps');
const CODE_FILE = path.join(__dirname, '..', 'data', 'code.txt');
const PASSWORD_FILE = path.join(__dirname, '..', 'data', 'password.txt');

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const PHONE_SEL = '.input-field.input-field-phone .input-field-input';
const QR_BTN = `xpath///button[contains(., 'Log in by phone number')]`;
const NEXT_BTN = `xpath///button[contains(., 'Next')]`;
const CODE_SEL = '.input-field-code .input-field-input, .input-field.input-field-code .input-field-input';
const PASS_SEL = '.input-field.input-field-password input.input-field-input';

function waitFile(file, timeoutMs = 300000) {
  const deadline = Date.now() + timeoutMs;
  return (async () => {
    while (Date.now() < deadline) {
      try {
        const v = fs.readFileSync(file, 'utf8').trim();
        if (v) {
          fs.writeFileSync(file, '');
          return v;
        }
      } catch {}
      await sleep(2000);
    }
    return null;
  })();
}

function findVisible(page, sel) {
  return page.evaluate((s) => {
    const el = document.querySelector(s);
    if (!el) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }, sel).catch(() => false);
}

async function dump(page, tag) {
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, `login-${tag}-${ts}.html`), await page.content());
  console.log(`[dump:${tag}] saqlandi`);
}

(async () => {
  const phone = process.argv[2];
  if (!phone) {
    console.log('ISHLATISH: node scripts/login.js <telefon>  (masalan: 998901234567)');
    process.exit(1);
  }
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.setViewport({ width: 1280, height: 800 });
  try {
    await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});

    const deadline = Date.now() + 60000;
    let phoneDone = false;
    while (Date.now() < deadline && !phoneDone) {
      const onPhone = await page.$(PHONE_SEL).catch(() => null);
      const onCode = await findVisible(page, CODE_SEL);
      const qrBtn = await page.$(QR_BTN).catch(() => null);
      if (onPhone || onCode) { phoneDone = true; break; }
      if (qrBtn) {
        await qrBtn.click().catch(() => {});
        await sleep(1500);
        continue;
      }
      await sleep(2000);
    }
    const alreadyOnCode = await findVisible(page, CODE_SEL);
    if (!alreadyOnCode) {
      if (!(await page.$(PHONE_SEL).catch(() => null))) throw new Error('Telefon formasi ochilmadi');

      await page.click(PHONE_SEL);
      await page.keyboard.type(phone, { delay: 60 });
      await sleep(500);
      const val = await page.evaluate((sel) => document.querySelector(sel).textContent, PHONE_SEL);
      console.log('[telefon] kiritildi:', JSON.stringify(val));

      const nextBtn = await page.$(NEXT_BTN).catch(() => null);
      if (nextBtn) await nextBtn.click().catch(() => {});
      console.log('[next] SMS kod yuborildi. Kodni kutmoqda...');
    } else {
      console.log('[holat] kod ekrani allaqachon ochiq (pending login)');
    }

    const code = await waitFile(CODE_FILE);
    if (!code) throw new Error('Kod vaqtida kelmadi');
    console.log('[kod] qabul qilindi');

    const codeDeadline = Date.now() + 60000;
    while (Date.now() < codeDeadline) {
      const visible = await findVisible(page, CODE_SEL);
      if (visible) break;
      await sleep(1500);
    }
    const codeEl = await page.$(CODE_SEL).catch(() => null);
    if (!codeEl) throw new Error('Kod maydoni topilmadi');
    await codeEl.click().catch(() => {});
    await page.keyboard.type(code, { delay: 80 });
    await sleep(1000);
    const codeVal = await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      return el ? el.textContent : '';
    }, CODE_SEL).catch(() => '');
    console.log('[kod] kiritildi:', JSON.stringify(codeVal));
    const next2 = await page.$(NEXT_BTN).catch(() => null);
    if (next2) await next2.click().catch(() => {});

    const passVisible = await findVisible(page, PASS_SEL);
    if (passVisible) {
      console.log('[2FA] parol so\'ralmoqda. password.txt ga yozing...');
      const pass = await waitFile(PASSWORD_FILE, 180000);
      if (!pass) throw new Error('2FA parol kelmadi');
      const passEl = await page.$(PASS_SEL).catch(() => null);
      if (!passEl) throw new Error('Parol maydoni topilmadi');
      await passEl.click().catch(() => {});
      await page.keyboard.type(pass, { delay: 60 });
      const next3 = await page.$(NEXT_BTN).catch(() => null);
      if (next3) await next3.click().catch(() => {});
      console.log('[2FA] parol kiritildi');
    }

    const chatsDeadline = Date.now() + 90000;
    let ok = false;
    while (Date.now() < chatsDeadline) {
      const s = await page.evaluate(() => {
        const c = document.querySelector('#page-chats');
        return c ? c.style.display !== 'none' : false;
      }).catch(() => false);
      if (s) { ok = true; break; }
      await sleep(3000);
    }
    if (!ok) throw new Error('Chatlar yuklanmadi — login muvaffaqiyatsiz');
    console.log('[login] SESSIYA SAQLANDI (data/profile)');
    await dump(page, 'logged-ok');
    await sleep(3000);
  } catch (e) {
    console.log('[xato]', e.message);
    await dump(page, 'error');
  } finally {
    await browser.close();
  }
})();