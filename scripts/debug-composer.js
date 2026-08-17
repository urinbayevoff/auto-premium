const fs = require('fs');
const dir = 'data/dom-dumps/';
const files = fs.readdirSync(dir)
  .filter((f) => f.startsWith('dom-bot-after-start-'))
  .sort((a, b) => fs.statSync(dir + b).mtimeMs - fs.statSync(dir + a).mtimeMs);
const h = fs.readFileSync(dir + files[0], 'utf8');
for (const pat of ['input-message-input', 'message-input', 'composer', 'new-message-wrapper']) {
  const i = h.indexOf(pat);
  console.log(`--- '${pat}' indexi: ${i} ---`);
  if (i > -1) {
    console.log(h.slice(Math.max(0, i - 700), i + 500).replace(/>\s+</g, '><'));
    break;
  }
}