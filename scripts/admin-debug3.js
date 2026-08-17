const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.goto('http://localhost:3000/admin/', { waitUntil: 'networkidle2' });
  await page.type('#login-token', 'changeme');
  await page.click('#btn-login');
  await new Promise((r) => setTimeout(r, 2000));

  try {
    await page.click('.bottom-nav button[data-view="orders"]', { timeout: 5000 });
    console.log('page.click: OK');
  } catch (e) {
    console.log('page.click xato:', e.message.slice(0, 100));
  }
  const r = await page.evaluate(() => {
    const b = document.querySelector('.bottom-nav button[data-view="orders"]').getBoundingClientRect();
    return { x: r.x + r.width / 2, y: r.y + r.height / 2 };
  });
  try {
    await page.mouse.click(r.x, r.y);
    console.log('mouse.click:', 'OK');
  } catch (e) {
    console.log('mouse.click xato:', e.message.slice(0, 100));
  }
  await new Promise((rr) => setTimeout(rr, 800));
  const ordersHidden = await page.evaluate(() => document.getElementById('view-orders').hidden);
  console.log('view-orders hidden:', ordersHidden);
  await browser.close();
})();