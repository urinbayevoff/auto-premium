require('dotenv').config();
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');
const { sleep } = require('../src/core/premium');

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.setViewport({ width: 1280, height: 800 });
  await page.goto(process.env.TG_WEB_URL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch((e) => console.log('goto ERR', e.message));
  for (let i = 0; i < 20; i++) {
    await sleep(3000);
    const s = await page.evaluate(() => ({
      url: location.href,
      hasChats: !!document.querySelector('#page-chats'),
      chatsDisplay: (() => { const c = document.querySelector('#page-chats'); return c ? c.style.display : 'NO'; })(),
      bodyTail: (document.body.innerText || '').split('\n').filter((l) => l.trim()).slice(-10).join(' | ').slice(0, 400),
      inputs: Array.from(document.querySelectorAll('input')).map((x) => x.placeholder).join(','),
    })).catch((e) => ({ ERR: e.message }));
    console.log(`[${i * 3}s]`, JSON.stringify(s).slice(0, 500));
    if (s.hasChats && s.chatsDisplay !== 'none') { console.log('CHATS YUKLANDI'); break; }
  }
  await browser.close();
})();