const fs = require('fs');
const dir = 'data/dom-dumps/';
const files = fs.readdirSync(dir)
  .filter((f) => f.startsWith('dom-chat-open-ok-'))
  .sort((a, b) => fs.statSync(dir + b).mtimeMs - fs.statSync(dir + a).mtimeMs);
const h = fs.readFileSync(dir + files[0], 'utf8');
console.log('FAYL:', files[0]);
console.log('.message:', (h.match(/class="message /g) || []).length);
console.log('.chat-active yoki .chat ochiq?:', h.includes('chat-active'), '| data-type="chat":', h.includes('data-type="chat"'));
for (const pat of ['updating', 'Updating', 'preloader', 'no-messages', 'empty-chat', 'CHAT_NOT_FOUND', 'chat-welcome']) {
  const i = h.indexOf(pat);
  if (i > -1) {
    console.log(`--- '${pat}' topildi ---`);
    console.log(h.slice(Math.max(0, i - 400), i + 400).replace(/>\s+</g, '><'));
    break;
  }
}
const i2 = h.indexOf('peer-title');
console.log('--- peer-title qismi ---');
console.log(h.slice(Math.max(0, i2 - 300), i2 + 300).replace(/>\s+</g, '><'));