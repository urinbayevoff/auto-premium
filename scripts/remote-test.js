const path = require('path');
const WebSocket = require('ws');
const db = require(path.join(__dirname, '..', 'src', 'db'));

const order = db.createOrder({ chatId: 'test_remote' });
const url = `ws://localhost:8000/ws/remote?t=${encodeURIComponent(order.token)}`;
console.log('order:', order.id, 'token:', order.token);

const ws = new WebSocket(url);
let frames = 0;
let started = null;

const t = setTimeout(() => {
  console.log('TIMEOUT: frames=' + frames, 'started=' + JSON.stringify(started));
  process.exit(1);
}, 30000);

ws.on('open', () => console.log('WS open'));
ws.on('message', (buf) => {
  const m = JSON.parse(String(buf));
  if (m.type === 'started') { started = m; console.log('started:', JSON.stringify(m)); }
  if (m.type === 'frame') {
    frames++;
    if (frames === 1) console.log('1-frame keldi, bayt:', Math.round(m.data.length * 0.75 / 1024) + 'KB');
    if (frames === 3) {
      console.log('3 frama keldi — REMOTE OK');
      ws.send(JSON.stringify({ type: 'tap', x: 0.5, y: 0.5 }));
      setTimeout(() => {
        const o = db.orderById(order.id);
        console.log('order state:', o.state);
        clearTimeout(t);
        process.exit(0);
      }, 1500);
    }
  }
  if (m.type === 'err') console.log('ERR:', m.error);
});
ws.on('close', (c, r) => console.log('WS close', c, r.toString()));
