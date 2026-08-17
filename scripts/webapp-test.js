const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

(async () => {
  const r = await fetch('http://localhost:3000/api/orders', {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ phone: '998901234567' }),
  }).then((x) => x.json());
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push('PAGEERROR: ' + e.message));
  await page.goto(`http://localhost:3000/?o=${r.id}&t=${r.token}`, { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise((rr) => setTimeout(rr, 1500));
  const loginVisible = await page.evaluate(() => {
    const l = document.getElementById('view-login');
    return l ? !l.hidden : false;
  });
  await page.screenshot({ path: 'data/screens/webapp-login.png' });
  console.log('loginVisible:', loginVisible, '| console errors:', errs.length ? errs : 'NONE');
  await browser.close();
})();