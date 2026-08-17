const fs = require('fs');
const dir = 'data/dom-dumps/';
const files = fs.readdirSync(dir)
  .filter((f) => f.startsWith('checkout-'))
  .sort((a, b) => fs.statSync(dir + b).mtimeMs - fs.statSync(dir + a).mtimeMs);
const p = files[0];
const h = fs.readFileSync(dir + p, 'utf8');
console.log('FAYL:', p);
const checks = ['INVOICE', '/start', 'Pay $', 'premium-subscribe', 'payment', 'PROVIDER'];
for (const c of checks) console.log(`'${c}':`, h.includes(c), (h.match(new RegExp(c, 'gi')) || []).length);
console.log('--- chat xabarlar qismi (INVOICE atrofi) ---');
const i = h.indexOf('INVOICE');
console.log(i === -1 ? 'INVOICE yo\'q' : h.slice(Math.max(0, i - 3000), i + 1500).replace(/>\s+</g, '><'));
console.log('--- /start atrofi ---');
const j = h.indexOf('/start');
console.log(j === -1 ? '/start yo\'q' : h.slice(Math.max(0, j - 1000), j + 800).replace(/>\s+</g, '><'));