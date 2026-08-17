const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  const errs = [];
  page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text()); });
  page.on('pageerror', (e) => errs.push('PAGEERROR: ' + e.message));

  await page.goto('http://localhost:3000/admin/', { waitUntil: 'networkidle2', timeout: 30000 });
  await new Promise((r) => setTimeout(r, 800));
  const loginVisible = await page.evaluate(() => !document.getElementById('login-view').hidden);

  // login
  const lb = await page.evaluate(() => {
    const r = document.getElementById('btn-login').getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  await page.mouse.click(lb.x, lb.y);
  await new Promise((r) => setTimeout(r, 2000));

  const appVisible = await page.evaluate(() => !document.getElementById('app').hidden);
  const kpis = await page.evaluate(() => document.querySelectorAll('#kpi-grid .kpi').length);
  const bars = await page.evaluate(() => document.querySelectorAll('#bars-7d .bar-col').length);
  const bars24 = await page.evaluate(() => document.querySelectorAll('#bars-24h .bar-col').length);
  await page.screenshot({ path: 'data/screens/admin-stats.png' });

  // kartalar
  await page.evaluate(() => document.querySelector('.bottom-nav button[data-view="cards"]').click());
  await new Promise((r) => setTimeout(r, 1000));
  const cards = await page.evaluate(() => document.querySelectorAll('#cards-list .bank-card').length);
  await page.screenshot({ path: 'data/screens/admin-cards.png' });

  // so'rovlar
  await page.evaluate(() => document.querySelector('.bottom-nav button[data-view="orders"]').click());
  await new Promise((r) => setTimeout(r, 1000));
  const orders = await page.evaluate(() => document.querySelectorAll('#orders-list .order-item').length);
  const sms = await page.evaluate(() => document.querySelectorAll('#sms-feed .sms-item').length);
  await page.screenshot({ path: 'data/screens/admin-orders.png' });

  // profil
  await page.evaluate(() => document.querySelector('.bottom-nav button[data-view="profile"]').click());
  await new Promise((r) => setTimeout(r, 800));
  const wsInfo = await page.evaluate(() => document.getElementById('info-ws').textContent);
  await page.screenshot({ path: 'data/screens/admin-profile.png' });

  console.log('loginVisible:', loginVisible, '| appVisible:', appVisible);
  console.log('kpis:', kpis, '| bars7d:', bars, '| bars24:', bars24);
  console.log('cards:', cards, '| orders:', orders, '| sms items:', sms, '| ws:', wsInfo);
  console.log('console errors:', errs.length ? errs : 'NONE');
  await browser.close();
})();