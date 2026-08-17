const fs = require('fs');
const dir = 'data/dom-dumps/';
function newest(prefix) {
  return fs
    .readdirSync(dir)
    .filter((f) => f.startsWith(prefix))
    .sort((a, b) => fs.statSync(dir + b).mtimeMs - fs.statSync(dir + a).mtimeMs)[0];
}
const h = fs.readFileSync(dir + newest('dom-chat-open-ok-'), 'utf8');
console.log('=== ', newest('dom-chat-open-ok-'), ' ===');
const comp = h.match(/<div class="[^"]*input-message-input[^"]*"[^>]*data-peer-id="[^"]*"/);
console.log('composer data-peer-id:', comp ? comp[0].slice(0, 220) : 'YOQ');
console.log('message-list:', (h.match(/class="message-list/g) || []).length);
console.log('chat-active:', h.includes('chat-active'));
console.log('btn-primary pay?:', (h.match(/Pay \$/g) || []).length);
for (const f of ['connecting', 'Connecting', 'connection', 'Updating', 'Loading', 'loading', 'history', 'scroll', 'virtual-list']) {
  const c = (h.match(new RegExp(f, 'g')) || []).length;
  if (c) console.log('FLAG:', f, 'x', c);
}
const i = h.indexOf('input-message-container');
if (i > -1) {
  console.log('--- composer atrofi ---');
  console.log(h.slice(Math.max(0, i - 2500), i + 300).replace(/>\s+</g, '><').slice(-2600));
}
const i2 = h.indexOf('data-type="chat"');
if (i2 > -1) {
  console.log('--- data-type=chat atrofi ---');
  console.log(h.slice(Math.max(0, i2 - 1500), i2 + 800).replace(/>\s+</g, '><').slice(-2300));
}