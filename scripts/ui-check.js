const puppeteer = require('puppeteer');
const path = require('path');
const db = require(path.join(__dirname, '..', 'src', 'db'));

(async () => {
  const o = db.createOrder({ chatId: 'ui_check' });
  const browser = await puppeteer.launch({ headless: 'new', args: ['--no-sandbox'] });
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', (e) => errs.push('PAGEERR: ' + e.message + ' || ' + (e.stack || '').split('\n')[1]));
  page.on('console', (m) => { if (m.type() === 'error') errs.push('CONSOLE: ' + m.text()); });
  page.on('requestfailed', (r) => errs.push('REQFAIL: ' + r.url()));
  page.on('response', (r) => {
    if (r.status() >= 400) errs.push('HTTP' + r.status() + ': ' + r.url());
  });
  await page.evaluateOnNewDocument(() => { window.__appRan = false; });
  await page.goto('http://localhost:8000/webapp?o=' + encodeURIComponent(o.id) + '&t=' + encodeURIComponent(o.token), { waitUntil: 'networkidle2', timeout: 20000 });
  await new Promise((r) => setTimeout(r, 5000));
  const appRan = await page.evaluate(() => window.__appRan);
  console.log('appRan flag:', appRan);
  const loginVisible = await page.$eval('#view-login', (el) => !el.hidden);
  const img = await page.$eval('#remote-img', (el) => el.src.slice(0, 30));
  const errDetailHidden = await page.$eval('#view-error', (el) => el.hidden);
  console.log('loginVisible:', loginVisible);
  console.log('errorViewHidden:', errDetailHidden);
  console.log('remoteImg:', img);
  console.log('errors:', errs.length ? errs : 'none');
  await browser.close();
  process.exit(0);
})().catch((e) => { console.error(e.message); process.exit(1); });
