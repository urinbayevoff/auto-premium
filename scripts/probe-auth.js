require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

const URL = process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
const OUT_DIR = path.join(__dirname, '..', 'data', 'dom-dumps');

async function dump(page, mode) {
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const htmlPath = path.join(OUT_DIR, `dom-${mode}-${ts}.html`);
  const textPath = path.join(OUT_DIR, `text-${mode}-${ts}.txt`);
  fs.writeFileSync(htmlPath, await page.content());
  fs.writeFileSync(textPath, await page.evaluate(() => document.body.innerText));
  console.log(`[ok] saqlandi: ${htmlPath}`);
  return htmlPath;
}

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });

  const btnXPath = `//button[contains(., 'Log in by phone number')]`;
  await page.waitForSelector(`xpath/${btnXPath}`, { timeout: 30000 });
  console.log('[ok] tugma topildi, bosilmoqda...');
  const [handle] = await page.$$(`xpath/${btnXPath}`);
  await handle.click();
  await new Promise((r) => setTimeout(r, 2500));

  const info = await page.evaluate(() => ({
    inputs: Array.from(document.querySelectorAll('input')).map((i) => ({
      type: i.type,
      placeholder: i.placeholder,
      name: i.name,
      autocomplete: i.autocomplete,
      inputmode: i.inputmode,
      id: i.id,
      cls: (i.className || '').slice(0, 80),
    })),
    body: (document.body.innerText || '').slice(0, 400),
  }));
  console.log('[info]', JSON.stringify(info, null, 2));

  await dump(page, 'auth-phone');
  await browser.close();
})();