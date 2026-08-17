require('dotenv').config();
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');
const { waitChats, sleep } = require('../src/core/premium');

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto(process.env.TG_WEB_URL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
  console.log('waitChats natija:', await waitChats(page));
  const s = await page.evaluate(() => {
    const c = document.querySelector('#page-chats');
    return { has: !!c, display: c ? c.style.display : 'NO', bodyTail: (document.body.innerText || '').split('\n').filter((l) => l.trim()).slice(-6).join(' | ') };
  }).catch(() => ({}));
  console.log(JSON.stringify(s).slice(0, 600));
  await browser.close();
})();