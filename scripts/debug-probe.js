const { launchBrowser } = require('../src/core/browser');

(async () => {
  console.log('[probe] brauzer ochilmoqda...');
  const browser = await launchBrowser({ headless: true });
  const page = await browser.newPage();

  page.on('console', (m) => console.log('[browser-console]', m.type(), m.text().slice(0, 200)));
  page.on('pageerror', (e) => console.log('[pageerror]', e.message.slice(0, 300)));
  page.on('requestfailed', (r) =>
    console.log('[requestfailed]', r.url().slice(0, 120), r.failure() && r.failure().errorText)
  );
  page.on('response', (r) => {
    const u = r.url();
    if (u.includes('index-') || u.includes('app-') || u.includes('.css')) {
      console.log('[response]', r.status(), u.slice(u.lastIndexOf('/') + 1));
    }
  });

  const t0 = Date.now();
  try {
    await page.goto('https://web.telegram.org/k/', { waitUntil: 'domcontentloaded', timeout: 25000 });
    console.log('[probe] goto OK', Date.now() - t0, 'ms');
  } catch (e) {
    console.log('[probe] goto XATO:', e.message, '| vaqt:', Date.now() - t0, 'ms');
  }

  await new Promise((r) => setTimeout(r, 8000));
  const info = await page.evaluate(() => ({
    readyState: document.readyState,
    title: document.title,
    url: location.href,
    bodyLen: (document.body && document.body.innerText.length) || 0,
    inputs: Array.from(document.querySelectorAll('input')).map((i) => i.placeholder || i.name || i.type),
    nav: performance.getEntriesByType('navigation').map((n) => ({
      type: n.type,
      domContentLoaded: Math.round(n.domContentLoadedEventEnd),
      load: Math.round(n.loadEventEnd),
    })),
  }));
  console.log('[probe] sahifa holati:', JSON.stringify(info, null, 2));

  await browser.close();
})();