require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

const URL = process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
const OUT_DIR = path.join(__dirname, '..', 'data', 'dom-dumps');

async function dump(page, tag) {
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const htmlPath = path.join(OUT_DIR, `dom-${tag}-${ts}.html`);
  const textPath = path.join(OUT_DIR, `text-${tag}-${ts}.txt`);
  fs.writeFileSync(htmlPath, await page.content());
  const txt = await page.evaluate(() => document.body.innerText);
  fs.writeFileSync(textPath, txt);
  console.log(`[dump:${tag}] saqlandi. Matn (1-15 qator):`);
  console.log(txt.split('\n').slice(0, 15).map((l) => '  | ' + l).join('\n'));
}

async function waitChats(page, seconds = 40) {
  const deadline = Date.now() + seconds * 1000;
  while (Date.now() < deadline) {
    const s = await page.evaluate(() => {
      const chats = document.querySelector('#page-chats');
      return chats ? chats.style.display !== 'none' : false;
    });
    if (s) return true;
    await new Promise((r) => setTimeout(r, 3000));
  }
  return false;
}

async function tryOpenPremiumBot(page) {
  const sels = [
    '.sidebar-search input.input-field-input',
    '.sidebar-search .input-field-input',
    'input.input-field-input[type="text"]',
    '.input-field.search-field .input-field-input',
  ];
  for (const sel of sels) {
    const found = await page.$(sel).catch(() => null);
    if (found) {
      console.log(`[search] topildi: ${sel}`);
      await found.click();
      await page.keyboard.type('PremiumBot', { delay: 80 });
      await new Promise((r) => setTimeout(r, 2500));
      return true;
    }
  }
  return false;
}

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
  const ok = await waitChats(page);
  console.log('[holat] chatlar:', ok ? 'KO\'RINDI' : 'YO\'Q');

  if (ok) {
    await dump(page, 'logged-in');
    const searched = await tryOpenPremiumBot(page);
    if (searched) {
      await dump(page, 'premium-search');
    } else {
      console.log('[search] input topilmadi — dumpdan selector aniqlanadi');
    }
  }
  await browser.close();
})();