require('dotenv').config();
const readline = require('readline');
const { launchBrowser } = require('../src/core/browser');
const { buyPremium } = require('../src/core/premium');

const card = {
  number: process.env.CARD_NUMBER || '',
  expiry: process.env.CARD_EXPIRY || '',
  cvc: process.env.CARD_CVC || '',
};

const customer = {
  cardHolder: process.env.CARD_HOLDER || '',
  fullName: process.env.CUSTOMER_FULLNAME || '',
  email: process.env.CUSTOMER_EMAIL || '',
  state: process.env.CUSTOMER_STATE || '',
  city: process.env.CUSTOMER_CITY || '',
  street: process.env.CUSTOMER_STREET || '',
  building: process.env.CUSTOMER_BUILDING || '',
  postal: process.env.CUSTOMER_POSTAL || '',
  pan: process.env.CUSTOMER_PAN || '',
  phone: process.env.CUSTOMER_PHONE || '',
};

const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const prompt = (q) => new Promise((r) => rl.question(q, r));

const OTP_FILE = 'data/otp.txt';
const fs = require('fs');
const path = require('path');

async function waitOtpCode(timeoutMs = 420000) {
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    try {
      const code = fs.readFileSync(path.join(__dirname, '..', OTP_FILE), 'utf8').trim();
      if (code) {
        fs.writeFileSync(path.join(__dirname, '..', OTP_FILE), '');
        return code;
      }
    } catch {}
    await new Promise((r) => setTimeout(r, 2000));
  }
  return null;
}

(async () => {
  if (!card.number || !card.expiry || !card.cvc) {
    console.log('ERROR: .env da CARD_NUMBER / CARD_EXPIRY (MM/YY) / CARD_CVC to\'ldiring');
    process.exit(1);
  }
  const browser = await launchBrowser({ headless: true });
  try {
    const result = await buyPremium(browser, card, {
      customer,
      onOtp: async (ctx) => {
        console.log('[OTP] SMS kod kutilmoqda... fayl:', OTP_FILE);
        console.log('       kontekst:', ctx.slice(0, 120).replace(/\s+/g, ' '));
        const code = await waitOtpCode();
        if (!code) console.log('[OTP] kod kelmadi (timeout)');
        return code;
      },
    });
    console.log('[natija]', JSON.stringify(result));
    const page = (await browser.pages()).find((p) => p.url().includes('web.telegram.org'));
    if (page) {
      const tail = await page.evaluate(() => (document.body.innerText || '').split('\n').filter((l) => l.trim()).slice(-25).join(' | ')).catch(() => 'ERR');
      console.log('[qoldiq]', tail.slice(0, 700));
      const ts = new Date().toISOString().replace(/[:.]/g, '-');
      const fs = require('fs');
      fs.writeFileSync('data/dom-dumps/post-' + ts + '.html', await page.content().catch(() => ''));
      console.log('[post] dump saqlandi');
    }
  } catch (e) {
    console.log('[xato]', e.message);
  } finally {
    rl.close();
    await browser.close();
  }
})();