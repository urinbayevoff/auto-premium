const fs = require('fs');
const dir = 'data/dom-dumps/';
function newest(prefix) {
  return fs
    .readdirSync(dir)
    .filter((f) => f.startsWith(prefix))
    .sort((a, b) => fs.statSync(dir + b).mtimeMs - fs.statSync(dir + a).mtimeMs)[0];
}
const h = fs.readFileSync(dir + newest('dom-pay-after-'), 'utf8');
console.log('=== ', newest('dom-pay-after-'), ' ===');
const i = h.indexOf('Checkout');
console.log('Checkout indeks:', i);
const section = h.slice(Math.max(0, i - 3000), i + 6000);
console.log(section.replace(/>\s+</g, '><').slice(0, 8500));
console.log('\n--- PAY $ / Payment method tegishli ---');
for (const pat of ['PAY', 'Payment method', 'Smart Glocal', 'Terms of Service']) {
  const idx = h.lastIndexOf(pat);
  console.log(`'${pat}' oxirgi:`, idx, '->', h.slice(Math.max(0, idx - 500), idx + 300).replace(/>\s+</g, '><'));
}