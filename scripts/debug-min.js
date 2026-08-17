const puppeteer = require('puppeteer');

(async () => {
  console.log('STEP1: launch...');
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-gpu', '--disable-dev-shm-usage'],
  });
  console.log('STEP2: newPage...');
  const page = await browser.newPage();
  console.log('STEP3: goto...');
  const t0 = Date.now();
  try {
    const resp = await page.goto('https://web.telegram.org/k/', { waitUntil: 'domcontentloaded', timeout: 20000 });
    console.log('STEP4: goto OK', Date.now() - t0, 'ms', resp && resp.status());
  } catch (e) {
    console.log('STEP4: goto XATO', e.message, Date.now() - t0, 'ms');
  }
  console.log('STEP5: evaluate...');
  try {
    const info = await page.evaluate(() => ({
      ready: document.readyState,
      title: document.title,
      inputs: document.querySelectorAll('input').length,
      body: (document.body.innerText || '').slice(0, 100),
    }));
    console.log('STEP6:', JSON.stringify(info));
  } catch (e) {
    console.log('STEP6: evaluate XATO', e.message);
  }
  await browser.close();
  console.log('DONE');
})().catch((e) => {
  console.log('TOPLEVEL XATO:', e.message);
});