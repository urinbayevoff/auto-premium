const fs = require('fs');
const dir = 'data/dom-dumps/';
const files = fs.readdirSync(dir)
  .filter((f) => f.startsWith('dom-bot-after-start-'))
  .sort((a, b) => fs.statSync(dir + b).mtimeMs - fs.statSync(dir + a).mtimeMs);
const p = files[0];
const h = fs.readFileSync(dir + p, 'utf8');
console.log('FAYL:', p);
const i = h.indexOf('6 789 898');
console.log('--- chat sarlavha atrofi (bo\'sh joylar siqilgan) ---');
console.log(h.slice(Math.max(0, i - 2500), i + 300).replace(/>\s+</g, '><'));
