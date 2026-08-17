const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  page.on('console', (m) => console.log('[console:' + m.type() + ']', m.text().slice(0, 200)));
  page.on('pageerror', (e) => console.log('[pageerror]', e.message));
  page.on('requestfailed', (r) => console.log('[reqfail]', r.url().slice(0, 120), r.failure() && r.failure().errorText));
  page.on('response', (r) => { if (r.url().includes('/api/')) console.log('[api]', r.status(), r.url().slice(0, 100)); });

  await page.goto('http://localhost:3000/admin/', { waitUntil: 'networkidle2', timeout: 30000 });
  await page.type('#login-token', 'changeme');
  const btnBox = await page.evaluate(() => {
    const b = document.getElementById('btn-login');
    const r = b.getBoundingClientRect();
    return { w: r.width, h: r.height, lv: document.getElementById('login-view').hidden, btnDisabled: b.disabled };
  });
  console.log('login btn box:', JSON.stringify(btnBox));
  await page.click('#btn-login');
  await new Promise((r) => setTimeout(r, 2500));
  const state = await page.evaluate(() => ({
    appHidden: document.getElementById('app').hidden,
    loginHidden: document.getElementById('login-view').hidden,
    stored: localStorage.getItem('ptoken'),
    loginErr: (() => { const e = document.getElementById('login-err'); return e.hidden ? '(hidden)' : e.textContent; })(),
  }));
  console.log('after click:', JSON.stringify(state));
  await browser.close();
})();