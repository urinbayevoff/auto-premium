require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

const URL = process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
const PHONE = process.argv[2] || '901234567';

const PHONE_SEL = '.input-field.input-field-phone .input-field-input';
const QR_BTN = `xpath///button[contains(., 'Log in by phone number')]`;

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });

  const deadline = Date.now() + 90000;
  while (Date.now() < deadline) {
    const onPhone = await page.$(PHONE_SEL).catch(() => null);
    const qrBtn = await page.$(QR_BTN).catch(() => null);
    if (onPhone) {
      console.log('[holat] telefon formasi ochiq');
      break;
    }
    if (qrBtn) {
      console.log('[holat] QR sahifa — telefon tugmasi bosilmoqda');
      await qrBtn.click();
      await new Promise((r) => setTimeout(r, 1500));
      continue;
    }
    await new Promise((r) => setTimeout(r, 2000));
  }

  await page.waitForSelector(PHONE_SEL, { timeout: 15000 });
  await page.click(PHONE_SEL);
  await page.keyboard.type(PHONE, { delay: 90 });
  await new Promise((r) => setTimeout(r, 800));

  const val = await page.evaluate((sel) => {
    const el = document.querySelector(sel);
    return el ? el.textContent : null;
  }, PHONE_SEL);
  console.log('[typing] natija:', JSON.stringify(val));

  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  fs.writeFileSync(
    path.join(__dirname, '..', 'data', 'dom-dumps', `dom-phone-typed-${ts}.html`),
    await page.content()
  );
  await browser.close();
})();