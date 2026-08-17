(function () {
  'use strict';

  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  let token = localStorage.getItem('ptoken') || '';
  let ws = null;
  let orderFilter = 'active';
  let ordersCache = [];
  let smsCache = [];

  const STATE_LABEL = {
    pending: 'Kutilmoqda',
    login: 'Login',
    queued: 'Navbatda',
    charging: 'Xarid',
    waiting_otp: 'OTP kutilmoqda',
    verifying: 'Tekshirish',
    success: 'Tayyor',
    failed: 'Xatolik',
    paused_cards: 'Kartalar tugadi',
    canceled: 'Bekor qilindi',
  };

  const BANKS = ['Agrobank','Anorbank','Asakabank','Hamkorbank','InfinBANK','Ipak Yuli','Kapitalbank','Milliy bank','Xalq banki','Uzum Bank','Turonbank','TBC','Octobank','Humo','Visa','Mastercard','Boshqa'];

  // ---------- auth ----------

  async function api(path, opts = {}) {
    const headers = { 'Content-Type': 'application/json', 'x-admin-token': token };
    const res = await fetch(path, { ...opts, headers, body: opts.body ? JSON.stringify(opts.body) : undefined });
    let j = null;
    try { j = await res.json(); } catch (e) {}
    if (res.status === 401) { logout(); throw new Error('Sessiya tugadi'); }
    if (!j || !j.ok) throw new Error((j && j.error) || 'Xatolik');
    return j;
  }

  function toast(msg) {
    const t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(t._tm);
    t._tm = setTimeout(() => { t.hidden = true; }, 2600);
  }

  function logout() {
    token = '';
    localStorage.removeItem('ptoken');
    $('login-view').hidden = false;
    $('app').hidden = true;
    if (ws) { try { ws.close(); } catch (e) {} }
  }

  // ---------- ws ----------

  function connectWs() {
    const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(proto + '//' + location.host + '/ws?token=' + encodeURIComponent(token));
    ws.onopen = () => { $('ws-dot').classList.add('on'); };
    ws.onclose = () => { $('ws-dot').classList.remove('on'); setTimeout(connectWs, 3000); };
    ws.onerror = () => { try { ws.close(); } catch (e) {} };
    ws.onmessage = (ev) => {
      let m = null;
      try { m = JSON.parse(ev.data); } catch (e) {}
      if (!m) return;
      if (m.type === 'order') upsertOrder(m.order);
      if (m.type === 'queue:status') { $('tb-workers').textContent = '⚙ ' + (m.workerCount || 0); $('tb-queue').textContent = '⬤ ' + m.positions.length; }
      if (m.type === 'sms' && m.sms) { smsCache.unshift(m.sms); smsCache = smsCache.slice(0, 30); renderSms(); }
      if (m.type === 'cards' && currentView === 'cards') loadCards();
    };
  }

  function upsertOrder(o) {
    const i = ordersCache.findIndex((x) => x.id === o.id);
    if (i >= 0) ordersCache[i] = o; else ordersCache.unshift(o);
    if (currentView === 'orders') renderOrders();
  }

  // ---------- router ----------

  let currentView = 'stats';
  const TITLES = { stats: 'Statistika', cards: 'Kartalar', orders: 'So\u2019rovlar', profile: 'Profil' };

  function switchView(v) {
    currentView = v;
    for (const k of ['stats', 'cards', 'orders', 'profile']) {
      $('view-' + k).hidden = k !== v;
    }
    document.querySelectorAll('.bottom-nav button').forEach((b) => b.classList.toggle('active', b.dataset.view === v));
    $('tb-title').textContent = TITLES[v];
    if (v === 'stats') loadStats();
    if (v === 'cards') loadCards();
    if (v === 'orders') { loadOrders(); loadSms(); }
    if (v === 'profile') loadSettings();
  }

  // ---------- statistika ----------

  function kpiCard(cls, v, l) {
    return '<div class="kpi ' + cls + '"><div class="v">' + v + '</div><div class="l">' + l + '</div></div>';
  }

  async function loadStats() {
    try {
      const [ov, st] = await Promise.all([api('/api/admin/overview'), api('/api/admin/stats?days=30')]);
      const d = st.total;
      const today = (st.daily[st.daily.length - 1]) || {};
      $('kpi-grid').innerHTML =
        kpiCard('b', d.success, 'Jami premium') +
        kpiCard('g', today.success || 0, 'Bugun') +
        kpiCard('r', d.failed, 'Xatoliklar') +
        kpiCard('y', d.pending, 'Faol') +
        kpiCard('', d.created, 'Hammasi') +
        kpiCard('', d.canceled, 'Bekor qilingan');

      const stMap = {};
      st.daily.forEach((x) => { stMap[x.day] = x; });
      const last7 = [];
      for (let i = 6; i >= 0; i--) {
        const d = new Date(Date.now() - i * 86400000);
        const day = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        last7.push(stMap[day] || { day, success: 0, failed: 0 });
      }
      $('chips-7d').textContent = last7.reduce((s, x) => s + (x.success || 0), 0) + ' ta';
      const max7 = Math.max(1, ...last7.map((x) => Math.max(x.success || 0, x.failed || 0)));
      $('bars-7d').innerHTML = last7.map((x) => {
        const h = Math.max(3, ((x.success || 0) / max7) * 100);
        const hf = Math.max(2, ((x.failed || 0) / max7) * 100);
        const d = new Date(x.day + 'T00:00:00');
        return '<div class="bar-col"><div style="height:100%;width:100%;display:flex;flex-direction:column;justify-content:flex-end;gap:2px"><div class="bar ok" style="height:' + h + '%"></div><div class="bar fail" style="height:' + hf + '%"></div></div><div class="bar-l">' + d.getDate() + '</div></div>';
      }).join('');

      const maxH = Math.max(1, ...Object.values(st.byHour));
      $('bars-24h').innerHTML = Object.entries(st.byHour).map(([h, n]) => {
        const pct = (n / maxH) * 100;
        return '<div class="bar-col"><div class="bar" style="height:' + Math.max(2, pct) + '%"></div><div class="bar-l">' + h + '</div></div>';
      }).join('');

      const sys = ov.load;
      $('sys-rows').innerHTML =
        row('CPU', sys.cpuPct + '% (' + sys.cpu + ' yadro)') +
        row('Xotira', sys.memMb + ' MB') +
        row('Uptime', Math.floor(sys.uptimeSec / 3600) + ' soat') +
        row('Workerlar', sys.workers) +
        row('Navbat', sys.queue) +
        row('Faol buyurtmalar', sys.active);
      $('tb-workers').textContent = '⚙ ' + sys.workers;
      $('tb-queue').textContent = '⬤ ' + sys.queue;
    } catch (e) { toast(e.message); }
  }

  function row(t, s) {
    return '<div class="row"><div class="row-l"><div class="row-t">' + t + '</div></div><div class="mono" style="color:var(--text)">' + s + '</div></div>';
  }

  // ---------- kartalar ----------

  async function loadCards() {
    try {
      const j = await api('/api/admin/cards');
      const list = j.cards;
      const today = new Date().toISOString().slice(0, 10);
      $('cards-list').innerHTML = list.length ? list.map((c) => {
        const used = c.quota_date === today ? c.used_today : 0;
        const pct = Math.min(100, (used / Math.max(1, c.quota_per_day)) * 100);
        const on = c.status === 'active';
        return '<div class="bank-card" style="opacity:' + (on ? 1 : .5) + '">' +
          '<div class="bank-badge">' + esc((c.bank || 'K').slice(0, 1)) + '</div>' +
          '<div class="bank-meta"><div class="bank-t">' + esc(c.bank || 'Karta') + ' <span class="mono" style="color:var(--text2);font-size:12px">*' + esc(String(c.number).slice(-4)) + '</span></div>' +
          '<div class="bank-s">Bugun ' + used + '/' + c.quota_per_day + ' &middot; ' + esc(c.note || '') + '</div>' +
          '<div class="quota-bar"><i style="width:' + pct + '%"></i></div></div>' +
          '<div class="bank-actions">' +
          '<button class="chip" onclick="window.__tg(' + JSON.stringify('cardToggle|' + c.id + '|' + (on ? 'disabled' : 'active')) + ')">' + (on ? 'O\u2018chirish' : 'Yoqish') + '</button>' +
          '<button class="chip" style="color:var(--red)" onclick="window.__tg(' + JSON.stringify('cardDel|' + c.id) + ')">O\u2019chirish</button>' +
          '</div></div>';
      }).join('') : '<div class="empty">Karta qo\u2019shilmagan. Workerlar faqat karta bo\u2019lganda ishlaydi.</div>';
    } catch (e) { toast(e.message); }
  }

  // ---------- so'rovlar ----------

  let searchQuery = '';

  async function loadOrders() {
    try {
      const states = {
        active: ['pending','login','queued','charging','waiting_otp','verifying'],
        queued: ['queued'],
        waiting_otp: ['waiting_otp'],
        failed: ['failed','paused_cards'],
        success: ['success'],
        canceled: ['canceled'],
        all: null
      };
      const st = states[orderFilter];
      const j = await api('/api/admin/orders' + (st ? '?state=' + st.join(',') : ''));
      ordersCache = j.orders;
      renderOrders();
    } catch (e) { toast(e.message); }
  }

  function renderOrders() {
    const el = $('orders-list');
    let list = ordersCache;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((o) => (o.phone && o.phone.toLowerCase().includes(q)) || (o.id && o.id.toLowerCase().includes(q)));
    }
    if (!list.length) { el.innerHTML = '<div class="empty">Hech narsa yo\u2019q</div>'; return; }

    el.innerHTML = list.map((o) => {
      const pos = o.state === 'queued' && o.position ? ' &middot; <span class="order-pos">#' + o.position + ' ~' + fmtEta(o.etaSeconds) + '</span>' : '';
      const last = o.steps && o.steps.length ? o.steps[o.steps.length - 1] : null;
      
      const canCancel = o.state !== 'canceled' && o.state !== 'success';
      const canRetry = o.state === 'failed' || o.state === 'paused_cards';

      return '<div class="order-item">' +
        '<div class="order-head" onclick="window.__tg(\'orderOpen|' + o.id + '\')"><span class="order-phone">+' + esc(o.phone || 'noma\u2019lum') + '</span>' +
        '<span class="chip s-' + o.state + '">' + (STATE_LABEL[o.state] || o.state) + '</span></div>' +
        '<div class="order-msg" onclick="window.__tg(\'orderOpen|' + o.id + '\')">' + esc(last ? last.msg : '') + pos + '</div>' +
        '<div class="order-time" onclick="window.__tg(\'orderOpen|' + o.id + '\')">' + esc(o.created_at.replace('T', ' ').slice(0, 19)) + ' &middot; urinish #' + (o.attempt || 0) + '</div>' +
        (o.error ? '<div class="order-msg" style="color:var(--red)">' + esc(o.error) + '</div>' : '') +
        '<div class="order-actions">' +
          '<button class="btn ghost" onclick="window.__tg(\'orderOpen|' + o.id + '\')">🔍 Tafsilot</button>' +
          (canRetry ? '<button class="btn primary" onclick="window.__tg(\'orderRetry|' + o.id + '\')">🔄 Qayta urinish</button>' : '') +
          (canCancel ? '<button class="btn danger" onclick="window.__tg(\'orderCancel|' + o.id + '\')">🚫 Rad etish</button>' : '') +
        '</div>' +
        '</div>';
    }).join('');
  }

  function fmtEta(s) {
    if (!s) return '';
    const m = Math.floor(s / 60);
    return m ? m + ' daq' : s + ' s';
  }

  async function loadSms() {
    try {
      const j = await api('/api/admin/sms');
      smsCache = j.sms;
      renderSms();
    } catch (e) {}
  }

  function renderSms() {
    const el = $('sms-feed');
    $('sms-status').textContent = 'ulangan';
    el.innerHTML = smsCache.length ? smsCache.map((s) =>
      '<div class="sms-item"><div><div>' + esc(s.text || '') + '</div><div class="from">' + esc(s.source || '') + ' &middot; ' + esc(s.created_at.replace('T', ' ').slice(11, 19)) + (s.matched_order ? ' &middot; ' + esc(String(s.matched_order).slice(0, 10)) : '') + '</div></div>' + (s.code ? '<div class="code">' + esc(s.code) + '</div>' : '') + '</div>'
    ).join('') : '<div class="empty">Hozircha SMS yo\u2019q</div>';
  }

  // ---------- buyurtma detail ----------

  let activeOrder = null;
  async function openOrder(id) {
    try {
      activeOrder = ordersCache.find((o) => o.id === id);
      if (!activeOrder) {
        const j = await api('/api/admin/orders');
        activeOrder = (j.orders || []).find((o) => o.id === id);
      }
      if (!activeOrder) { toast('Topilmadi'); return; }
      $('od-title').textContent = '+' + (activeOrder.phone || '') + ' — ' + STATE_LABEL[activeOrder.state];
      $('od-steps').innerHTML = (activeOrder.steps || []).map((s) =>
        '<div class="od-step' + (s.state === 'success' ? ' done' : '') + '"><div><span class="dot"></span></div><div>' + esc(s.msg || s.state) + '<div class="t">' + esc(s.at.replace('T', ' ').slice(0, 19)) + '</div></div></div>'
      ).join('');
      const otpW = $('od-otp-wrap');
      otpW.hidden = activeOrder.state !== 'waiting_otp';
      $('od-otp').value = '';
      $('od-retry').disabled = activeOrder.state === 'success';
      $('modal-order').hidden = false;
    } catch (e) { toast(e.message); }
  }

  // ---------- settings ----------

  async function loadSettings() {
    try {
      const j = await api('/api/admin/settings');
      $('set-workers').value = j.settings.maxWorkers;
      $('set-paused').checked = j.settings.paused === '1';
      $('info-public').textContent = j.settings.publicUrl || 'kiritilmagan';
      $('info-ws').textContent = (location.protocol === 'https:' ? 'wss' : 'ws') + '://' + location.host + '/ws';
    } catch (e) { toast(e.message); }
  }

  // ---------- global handler ----------

  window.__tg = (cmd) => {
    const [op, a, b] = cmd.split('|');
    if (op === 'cardToggle') api('/api/admin/cards/' + a, { method: 'PUT', body: { status: b } }).then(loadCards).catch((e) => toast(e.message));
    if (op === 'cardDel') { if (confirm('Karta o\u2019chirilsinmi?')) api('/api/admin/cards/' + a, { method: 'DELETE' }).then(loadCards).catch((e) => toast(e.message)); }
    if (op === 'orderOpen') openOrder(a);
    if (op === 'orderCancel') {
      if (confirm('So\u2018rov rad etilsinmi (bekor qilinsinmi)?')) {
        api('/api/admin/orders/' + a + '/cancel', { method: 'POST', body: {} })
          .then(() => { toast('So\u2018rov rad etildi (bekor qilindi)'); loadOrders(); })
          .catch((e) => toast(e.message));
      }
    }
    if (op === 'orderRetry') {
      api('/api/admin/orders/' + a + '/retry', { method: 'POST', body: {} })
        .then(() => { toast('Qayta urinish boshlandi'); loadOrders(); })
        .catch((e) => toast(e.message));
    }
  };

  // ---------- events ----------

  if ($('order-search')) {
    $('order-search').addEventListener('input', (e) => {
      searchQuery = e.target.value.trim();
      renderOrders();
    });
  }

  $('btn-login').addEventListener('click', async () => {
    token = $('login-token').value.trim();
    try {
      await api('/api/admin/overview');
      localStorage.setItem('ptoken', token);
      $('login-view').hidden = true;
      $('app').hidden = false;
      connectWs();
      switchView('stats');
    } catch (e) {
      $('login-err').textContent = e.message;
      $('login-err').hidden = false;
    }
  });
  $('login-token').addEventListener('keydown', (e) => { if (e.key === 'Enter') $('btn-login').click(); });
  $('btn-logout').addEventListener('click', logout);

  document.querySelectorAll('.bottom-nav button').forEach((b) => b.addEventListener('click', () => switchView(b.dataset.view)));
  document.querySelectorAll('#order-filter button').forEach((b) => b.addEventListener('click', () => {
    document.querySelectorAll('#order-filter button').forEach((x) => x.classList.remove('active'));
    b.classList.add('active');
    orderFilter = b.dataset.f;
    loadOrders();
  }));

  // ---- karta modal ----
  $('btn-add-card').addEventListener('click', () => {
    $('f-bank').value = ''; $('f-holder').value = ''; $('f-number').value = ''; $('f-exp').value = ''; $('f-cvc').value = ''; $('f-quota').value = '5';
    $('card-err').hidden = true;
    $('modal-card').hidden = false;
  });
  $('btn-card-cancel').addEventListener('click', () => { $('modal-card').hidden = true; });
  $('btn-card-save').addEventListener('click', async () => {
    const body = {
      bank: $('f-bank').value.trim(),
      holder: $('f-holder').value.trim(),
      number: $('f-number').value.replace(/[^\d]/g, ''),
      exp: $('f-exp').value.trim(),
      cvc: $('f-cvc').value.trim(),
      quotaPerDay: Number($('f-quota').value) || 5,
    };
    try {
      if (body.number.length < 12) throw new Error('Karta raqami noto\u2019g\u2019ri');
      await api('/api/admin/cards', { method: 'POST', body });
      $('modal-card').hidden = true;
      toast('Karta qo\u2019shildi');
      loadCards();
    } catch (e) { $('card-err').textContent = e.message; $('card-err').hidden = false; }
  });

  // ---- order modal ----
  $('od-close').addEventListener('click', () => { $('modal-order').hidden = true; });
  $('od-retry').addEventListener('click', async () => {
    if (!activeOrder) return;
    try {
      await api('/api/admin/orders/' + activeOrder.id + '/retry', { method: 'POST', body: {} });
      toast('Qayta urinish boshlandi');
      $('modal-order').hidden = true;
      loadOrders();
    } catch (e) { toast(e.message); }
  });
  $('od-cancel').addEventListener('click', async () => {
    if (!activeOrder) return;
    try {
      await api('/api/admin/orders/' + activeOrder.id + '/cancel', { method: 'POST', body: {} });
      toast('Bekor qilindi');
      $('modal-order').hidden = true;
      loadOrders();
    } catch (e) { toast(e.message); }
  });
  $('od-otp-send').addEventListener('click', async () => {
    const code = $('od-otp').value.trim();
    if (!activeOrder || !code) return;
    try {
      await api('/api/admin/orders/' + activeOrder.id + '/otp', { method: 'POST', body: { code } });
      toast('Kod yuborildi');
      $('modal-order').hidden = true;
    } catch (e) { toast(e.message); }
  });

  // ---- settings ----
  $('set-workers').addEventListener('change', async () => {
    try { await api('/api/admin/settings', { method: 'PUT', body: { maxWorkers: $('set-workers').value } }); toast('Saqlandi'); } catch (e) { toast(e.message); }
  });
  $('set-paused').addEventListener('change', async () => {
    try { await api('/api/admin/settings', { method: 'PUT', body: { paused: $('set-paused').checked } }); toast('Saqlandi'); } catch (e) { toast(e.message); }
  });

  // ---- init ----
  BANKS.forEach((b) => { const o = document.createElement('option'); o.value = b; $('bank-list').appendChild(o); });
  if (token) {
    api('/api/admin/overview').then(() => {
      $('login-view').hidden = true;
      $('app').hidden = false;
      connectWs();
      switchView('stats');
    }).catch(() => logout());
  } else {
    $('login-view').hidden = false;
  }

  setInterval(() => { if (currentView === 'stats') loadStats(); }, 15000);
  setInterval(() => { if (currentView === 'orders') loadOrders(); }, 8000);
})();
