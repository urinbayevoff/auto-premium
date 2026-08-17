const { launchBrowser, newPageWithStealth } = require('../src/core/browser');

(async () => {
  const browser = await launchBrowser({ headless: true });
  const page = await newPageWithStealth(browser);
  await page.goto('http://localhost:3000/admin/', { waitUntil: 'networkidle2' });
  await new Promise((r) => setTimeout(r, 300));
  for (let i = 0; i < 5; i++) {
    const btn = await page.$('#btn-login');
    const bm = await btn.asElement().getBoxModel().catch((e) => 'ERR: ' + e.message.slice(0, 60));
    const rect = await page.evaluate(() => {
      const r = document.getElementById('btn-login').getBoundingClientRect();
      return { w: r.width, h: r.height, x: r.x, y: r.y };
    });
    console.log('iter', i, 'boxModel:', bm ? (bm.border ? 'HAS' : 'NULL') : 'null', '| rect:', JSON.stringify(rect));
    await new Promise((r) => setTimeout(r, 500));
  }
  await browser.close();
})();