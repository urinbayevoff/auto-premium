const fs = require('fs');
const dir = 'data/dom-dumps/';
function newest(prefix) {
  return fs
    .readdirSync(dir)
    .filter((f) => f.startsWith(prefix))
    .sort((a, b) => fs.statSync(dir + b).mtimeMs - fs.statSync(dir + a).mtimeMs)[0];
}

const t1 = newest('text-chat-open-ok-');
if (t1) {
  const lines = fs.readFileSync(dir + t1, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);
  console.log('===== text-chat-open-ok:', t1, '(', lines.length, 'qator ) =====');
  console.log(lines.join(' | ').slice(0, 2500));
}

const t2 = newest('text-after-start2-');
if (t2) {
  const lines = fs.readFileSync(dir + t2, 'utf8').split('\n').map((l) => l.trim()).filter(Boolean);
  console.log('\n===== text-after-start2:', t2, '(', lines.length, 'qator ) =====');
  console.log(lines.join(' | ').slice(0, 2500));
}

const h = fs.readFileSync(dir + newest('dom-after-start2-'), 'utf8');
for (const f of ['Updating', 'preloader', 'Loading', 'error', 'Error', 'retry', 'Retry', 'offline', 'Offline', 'connecting', 'Connecting']) {
  const count = (h.match(new RegExp(f, 'g')) || []).length;
  if (count) console.log('FLAG:', f, 'x', count);
}
console.log('.message level:', (h.match(/class="message /g) || []).length);
console.log('connecting-inner bormi:', h.includes('connecting-inner'));
console.log('webSocket holat:', (h.match(/connection-state/g) || []).length);