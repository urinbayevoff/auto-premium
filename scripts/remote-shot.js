const path = require('path');
const fs = require('fs');
const WebSocket = require('ws');
const db = require(path.join(__dirname, '..', 'src', 'db'));

const order = db.createOrder({ chatId: 'shot_remote' });
const ws = new WebSocket(`ws://localhost:8000/ws/remote?t=${encodeURIComponent(order.token)}`);

const t = setTimeout(() => { console.log('TIMEOUT'); process.exit(1); }, 30000);

ws.on('message', (buf) => {
  const m = JSON.parse(String(buf));
  if (m.type === 'frame') {
    const dir = path.join(__dirname, '..', 'data', 'screens');
    fs.mkdirSync(dir, { recursive: true });
    const f = path.join(dir, 'remote-frame.jpg');
    fs.writeFileSync(f, Buffer.from(m.data, 'base64'));
    console.log('saqlandi:', f, Math.round(m.data.length * 0.75 / 1024) + 'KB');
    clearTimeout(t);
    process.exit(0);
  }
});
