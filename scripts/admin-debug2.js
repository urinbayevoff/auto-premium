const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.goto('http://localhost:3000/admin/', { waitUntil: 'networkidle2' });
  await page.type('#login-token', 'changeme');
  await page.click('#btn-login');
  await new Promise((r) => setTimeout(r, 2000));
  const appHidden = await page.evaluate(() => document.getElementById('app').hidden);
  const info = await page.evaluate(() => {
    const btn = document.querySelector('.bottom-nav button[data-view="orders"]');
    const r = btn.getBoundingClientRect();
    const cx = r.x + r.width / 2, cy = r.y + r.height / 2;
    const top = document.elementFromPoint(cx, cy);
    return { appHidden: document.getElementById('app').hidden, rect: { x: r.x, y: r.y, w: r.width, h: r.height }, atPoint: top ? (top.tagName + '.' + String(top.className).slice(0, 50)) : 'NONE' };
  });
  console.log(JSON.stringify(info));
  await browser.close();
})();