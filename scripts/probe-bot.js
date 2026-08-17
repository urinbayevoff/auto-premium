require('dotenv').config();
const fs = require('fs');
const path = require('path');
const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

const URL = process.env.TG_WEB_URL || 'https://web.telegram.org/k/';
const OUT_DIR = path.join(__dirname, '..', 'data', 'dom-dumps');
const PEER_SEL = '.chatlist-chat[data-peer-id="5314653481"]';

let dumpCount = 0;
async function dump(page, tag) {
  dumpCount++;
  const ts = new Date().toISOString().replace(/[:.]/g, '-');
  fs.mkdirSync(OUT_DIR, { recursive: true });
  const htmlPath = path.join(OUT_DIR, `dom-${tag}-${ts}.html`);
  const textPath = path.join(OUT_DIR, `text-${tag}-${ts}.txt`);
  fs.writeFileSync(htmlPath, await page.content());
  const txt = await page.evaluate(() => document.body.innerText);
  fs.writeFileSync(textPath, txt);
  const lines = txt.split('\n').map((l) => l.trim()).filter(Boolean).slice(0, 40);
  console.log(`\n===== [dump:${tag}] =====`);
  lines.forEach((l) => console.log('  | ' + l));
  return txt;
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

async function searchAndOpenBot(page) {
  const input = await page.$('input.input-field-input[type="text"]').catch(() => null);
  if (!input) throw new Error('qidiruv inputi topilmadi');
  await input.click();
  await page.keyboard.type('PremiumBot', { delay: 80 });
  let row = null;
  for (let i = 0; i < 10 && !row; i++) {
    await new Promise((r) => setTimeout(r, 1500));
    row = await page.$(PEER_SEL).catch(() => null);
  }
  if (!row) {
    await dump(page, 'search-fail');
    throw new Error('PremiumBot qatori topilmadi');
  }
  try {
    await row.click();
  } catch (e) {
    console.log('[click] row.click ishlamadi, JS click sinanmoqda...');
    await page.evaluate((sel) => {
      const el = document.querySelector(sel);
      if (el) el.click();
    }, PEER_SEL);
  }
  await new Promise((r) => setTimeout(r, 3000));
}

async function clickButtonsWithText(page, texts, waitMs = 2500) {
  for (const t of texts) {
    const handles = await page.$$(`xpath///button[contains(., '${t}')]`).catch(() => []);
    if (handles.length) {
      console.log(`[click] "${t}" (${handles.length} ta)`);
      await handles[0].click();
      await new Promise((r) => setTimeout(r, waitMs));
      return true;
    }
  }
  return false;
}

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.goto(URL, { waitUntil: 'domcontentloaded', timeout: 90000 }).catch(() => {});
  await waitChats(page);

  await searchAndOpenBot(page);
  await dump(page, 'bot-chat-open');

  const hasStart = await clickButtonsWithText(page, ['Start', 'START', 'Start Bot']);
  if (hasStart) {
    await dump(page, 'bot-after-start');
  } else {
    console.log('[click] Start tugmasi topilmadi — bot allaqachon ishga tushgan bo\'lishi mumkin');
  }

  const hasPay = await clickButtonsWithText(page, ['Pay $3.99', 'Pay'], 3500);
  if (hasPay) {
    await dump(page, 'payment-form');
  } else {
    console.log('[click] Pay tugmasi topilmadi');
  }

  await browser.close();
  console.log(`\n[oxiri] jami dump: ${dumpCount}`);
})();