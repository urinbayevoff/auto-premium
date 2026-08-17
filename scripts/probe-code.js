require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

const URL = process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
const PHONE = process.argv[2] || '998000000000';

const PHONE_SEL = '.input-field.input-field-phone .input-field-input';
const QR_BTN = `xpath///button[contains(., 'Log in by phone number')]`;

async function enterPhoneForm(page) {
  const deadline = Date.now() + 90000;
  while (Date.now() < deadline) {
    const onPhone = await page.$(PHONE_SEL).catch(() => null);
    const qrBtn = await page.$(QR_BTN).catch(() => null);
    if (onPhone) return;
    if (qrBtn) {
      await qrBtn.click();
      await new Promise((r) => setTimeout(r, 1500));
      continue;
    }
    await new Promise((r) => setTimeout(r, 2000));
  }
  throw new Error('Telefon formasi ochilmadi');
}

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await enterPhoneForm(page);

  await page.waitForSelector(PHONE_SEL, { timeout: 15000 });
  await page.click(PHONE_SEL);
  await page.keyboard.type(PHONE, { delay: 60 });
  await new Promise((r) => setTimeout(r, 500));

  const val = await page.evaluate((sel) => document.querySelector(sel).textContent, PHONE_SEL);
  console.log('[input] natija:', JSON.stringify(val));

  await page.click(`xpath///button[contains(., 'Next')]`);
  console.log('[next] bosildi, javob kutilmoqda...');
  await new Promise((r) => setTimeout(r, 4000));

  const info = await page.evaluate(() => ({
    body: (document.body.innerText || '').slice(0, 500),
    inputs: Array.from(document.querySelectorAll('input')).map((i) => ({
      type: i.type,
      placeholder: i.placeholder,
      name: i.name,
      autocomplete: i.autocomplete,
      id: i.id,
      cls: (i.className || '').slice(0, 60),
    })),
    editables: Array.from(document.querySelectorAll('.input-field-input')).map((e) => ({
      cls: (e.className || '').slice(0, 60),
      txt: (e.textContent || '').slice(0, 60),
      placeholder: e.dataset.placeholder || '',
      leftPattern: e.dataset.leftPattern || '',
    })),
  }));
  console.log('[after-next]', JSON.stringify(info, null, 2));

  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  fs.writeFileSync(path.join(__dirname, '..', 'data', 'dom-dumps', `dom-after-next-${ts}.html`), await page.content());
  await browser.close();
})();