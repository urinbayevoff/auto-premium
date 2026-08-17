const path = require('path');
const puppeteer = require('puppeteer');

const PROFILE_DIR = path.join(__dirname, '..', '..', 'data', 'profile');

async function launchBrowser(options = {}) {
  return puppeteer.launch({
    headless: options.headless !== undefined ? options.headless : false,
    userDataDir: options.userDataDir || PROFILE_DIR,
    defaultViewport: { width: 1280, height: 800 },
    ignoreHTTPSErrors: true,
    args: [
      '--window-size=1280,800',
      '--disable-blink-features=AutomationControlled',
      '--no-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--ignore-certificate-errors',
      '--ignore-certificate-errors-spki-list',
    ],
  });
}

async function newPageWithStealth(browser) {
  const page = await browser.newPage();
  await page.evaluateOnNewDocument(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => undefined });
    window.chrome = window.chrome || { runtime: {} };
    if (window.navigator.permissions && window.navigator.permissions.query) {
      const origQuery = window.navigator.permissions.query;
      window.navigator.permissions.query = (p) =>
        p && p.name === 'notifications'
          ? Promise.resolve({ state: Notification.permission })
          : origQuery(p);
    }
  });
  return page;
}

module.exports = { launchBrowser, newPageWithStealth, PROFILE_DIR };