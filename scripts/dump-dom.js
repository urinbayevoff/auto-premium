require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

const mode = (process.argv[2] || 'auth').toLowerCase();
const WAIT_SECONDS = parseInt(process.argv[3] || (mode === 'logged' ? 60 : 20), 10);
const URL = process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
const OUT_DIR = path.join(__dirname, '..', 'data', 'dom-dumps');

async function pageState(page) {
  return page.evaluate(() => {
    const chats = document.querySelector('#page-chats');
    const chatsHidden = chats ? chats.style.display === 'none' : true;
    const inputs = Array.from(document.querySelectorAll('input')).map((i) => ({
      type: i.type,
      placeholder: i.placeholder,
      name: i.name,
      autocomplete: i.autocomplete,
    }));
    return {
      chatsVisible: !chatsHidden,
      inputCount: inputs.length,
      inputs,
      bodyTextLen: (document.body.innerText || '').length,
    };
  });
}

async function waitForState(page, seconds) {
  const deadline = Date.now() + seconds * 1000;
  while (Date.now() < deadline) {
    const s = await pageState(page);
    const modeOk = mode === 'logged' ? s.chatsVisible : !s.chatsVisible && s.inputCount > 0;
    console.log(`[snapshot] chatsVisible=${s.chatsVisible} inputs=${s.inputCount} bodyText=${s.bodyTextLen} modeOk=${modeOk}`);
    if (modeOk) return s;
    await new Promise((r) => setTimeout(r, 2000));
  }
  return null;
}

(async () => {
  console.log(`[dump] rejim: ${mode}, kutish: ${WAIT_SECONDS}s, URL: ${URL}`);
  const browser = await launchBrowser({ headless: mode === 'auth' });
  const page = await newPageWithStealth(browser);
  try {
    await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 });
  } catch (e) {
    console.log('[dump] goto xatosi (davom etamiz):', e.message);
  }

  const state = await waitForState(page, WAIT_SECONDS);
  if (!state && mode === 'logged') {
    console.log('[dump] Chatlar ko\'rinmadi — login tugatilmagan yoki kutish vaqti yetmadi.');
  }

  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const htmlPath = path.join(OUT_DIR, `dom-${mode}-${ts}.html`);
  const textPath = path.join(OUT_DIR, `text-${mode}-${ts}.txt`);
  const shotPath = path.join(OUT_DIR, `shot-${mode}-${ts}.png`);

  fs.writeFileSync(htmlPath, await page.content());
  fs.writeFileSync(textPath, await page.evaluate(() => document.body.innerText));
  await page.screenshot({ path: shotPath });

  console.log(`[dump] saqlandi:\n  HTML: ${htmlPath}\n  TEXT: ${textPath}\n  PNG:  ${shotPath}`);
  if (state) {
    console.log('[dump] Topilgan inputlar:');
    console.log(JSON.stringify(state.inputs, null, 2));
  }
  await browser.close();
})();