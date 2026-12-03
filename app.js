/* Install — delivery & installation app for picture framers.
   Plain JavaScript, no build step. Data stays on the phone:
   job details in localStorage, photos in IndexedDB. */
(function () {
  'use strict';

  var STORE_KEY = 'install.v1';
  var app = document.getElementById('app');
  var toastEl = document.getElementById('toast');

  /* ---------- Icons ---------- */
  var I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="#E0EF4A" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>',
    camera: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg>',
    phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>',
    msg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
    x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>',
    share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V3M7 8l5-5 5 5"/><path d="M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
    edit: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
    cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
    right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>'
  };

  /* ---------- Small helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function isoDate(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function todayISO() { return isoDate(new Date()); }
  function parseISO(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function addDays(s, n) { var d = parseISO(s); d.setDate(d.getDate() + n); return isoDate(d); }
  function fmtDate(s, long) { return parseISO(s).toLocaleDateString('en-US', long ? { weekday: 'long', month: 'long', day: 'numeric' } : { weekday: 'short', month: 'short', day: 'numeric' }); }
  function fmtTime(t) {
    if (!t) return 'Any time';
    var p = t.split(':'), h = +p[0], m = p[1];
    return ((h % 12) || 12) + ':' + m + ' ' + (h < 12 ? 'AM' : 'PM');
  }
  function fmtStamp(iso) { return new Date(iso).toLocaleString('en-US', { month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit' }); }
  function plural(n, a, b) { return n + ' ' + (n === 1 ? a : (b || a + 's')); }
  function artCount(stop) { var n = parseInt(stop.artCount, 10); return n > 0 ? n : stop.pieces.length; }
  function artLabel(stop) { return plural(artCount(stop), 'artwork'); }
  function jobNo(stop) { return '#' + stop.id.slice(-5).toUpperCase(); }

  // Inches: accepts "16", "16.5", "16 1/2", "16-1/2", "1/2"
  function parseIn(v) {
    if (v == null) return null;
    var s = String(v).trim().replace(/["″]/g, '');
    if (!s) return null;
    var m = s.match(/^(\d+(?:\.\d+)?)?(?:[\s-]+)?(?:(\d+)\/(\d+))?$/);
    if (!m || (!m[1] && !m[2])) return null;
    var n = m[1] ? parseFloat(m[1]) : 0;
    if (m[2] && +m[3]) n += +m[2] / +m[3];
    return n;
  }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function fmtIn(x) {
    if (x == null || isNaN(x)) return '—';
    var neg = x < 0, n = Math.round(Math.abs(x) * 16), whole = Math.floor(n / 16), f = n % 16, out = String(whole);
    if (f) { var g = gcd(f, 16); out += ' ' + (f / g) + '/' + (16 / g); }
    return (neg ? '−' : '') + out + '″';
  }

  var toastTimer;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2800);
  }

  /* ---------- Data ---------- */
  var DEFAULT_TOOLS = ['Laser level', 'Stud scanner', 'Drill + bits', 'Wall anchors', 'Picture hangers', 'Tape measure + pencil', 'Drop cloth', 'Vacuum', 'Corner guards / blankets'];
  var CONFIRMS = [
    { id: 'a', label: 'All pieces received, no damage' },
    { id: 'b', label: 'Placement and height approved' },
    { id: 'c', label: 'Area left clean' }
  ];
  var CHECKS = [
    { id: 'before', label: 'Before photo of the wall' },
    { id: 'studs', label: 'Studs, pipes and wiring scanned' },
    { id: 'level', label: 'Every piece level' },
    { id: 'clean', label: 'Glass cleaned, area vacuumed' }
  ];
  var STATEMENT = 'I confirm the artwork was delivered and installed as described.';
  var COLORS = ['#F67ADF', '#E0EF4A', '#FFB249', '#504BEF', '#000000', '#9F8B71'];

  function newStop(date) {
    return {
      id: uid(), date: date || todayISO(), time: '', type: 'install', site: '', address: '', artCount: '',
      contactName: '', contactPhone: '', contactEmail: '', wallType: '', access: '', status: 'planned',
      pieces: [], tools: DEFAULT_TOOLS.map(function (t) { return { id: uid(), item: t, who: '' }; }),
      wall: { width: '144', height: '96', center: '57', gap: '3', mode: 'auto' },
      checks: {}, confirms: {}, signName: '', afterPhotos: [], signoff: null, pending: [], sent: null,
      updatedAt: Date.now()
    };
  }
  function newPiece() { return { id: uid(), title: '', w: '', h: '', glazing: '', weight: '', drop: '', hooks: 1, inset: '2', left: '', loaded: false, photos: [], note: '' }; }

  function sampleStop() {
    var s = newStop(todayISO());
    s.sample = true; s.artCount = '3'; s.time = '10:30'; s.site = 'Sample: Harbor Dental — Lobby'; s.address = '100 Main St';
    s.contactName = 'Office manager'; s.wallType = 'Drywall, steel studs'; s.access = 'Use the rear loading dock. Ask the front desk for the elevator key.';
    var specs = [['Harbor at dusk', 36, 34, 'Acrylic', '18 lb', 3], ['Tide chart', 18, 26, 'UV glass', '', 2.5], ['Gull study', 12, 16, 'UV glass', '', 2]];
    s.pieces = specs.map(function (a) { var p = newPiece(); p.title = a[0]; p.w = String(a[1]); p.h = String(a[2]); p.glazing = a[3]; p.weight = a[4]; p.drop = String(a[5]); return p; });
    s.pieces[0].hooks = 2; s.pieces[0].inset = '4';
    return s;
  }

  var db = { stops: [], me: '' };
  function load() {
    try { var raw = localStorage.getItem(STORE_KEY); if (raw) db = JSON.parse(raw); } catch (e) { db = { stops: [], me: '' }; }
    if (!db.stops) db.stops = [];
    if (!db.seeded) { db.stops.push(sampleStop()); db.seeded = true; save(); }
  }
  var saveTimer;
  function save(now) {
    clearTimeout(saveTimer);
    var write = function () {
      try { localStorage.setItem(STORE_KEY, JSON.stringify(db)); }
      catch (e) { toast('Phone storage is full. Export a backup in Settings.'); }
    };
    if (now) write(); else saveTimer = setTimeout(write, 250);
  }
  function getStop(id) { return db.stops.find(function (s) { return s.id === id; }); }
  function touch(stop) { stop.updatedAt = Date.now(); save(); }
  function stopsOn(date) {
    return db.stops.filter(function (s) { return s.date === date; }).sort(function (a, b) { return (a.time || '99') < (b.time || '99') ? -1 : 1; });
  }
  function crewNames() {
    var set = {};
    if (db.me) set[db.me] = 1;
    db.stops.forEach(function (s) { s.tools.forEach(function (t) { if (t.who.trim()) set[t.who.trim()] = 1; }); });
    return Object.keys(set);
  }

  /* ---------- Photos (IndexedDB) ---------- */
  var idbP;
  function idb() {
    if (!idbP) idbP = new Promise(function (res, rej) {
      var r = indexedDB.open('install-photos', 1);
      r.onupgradeneeded = function () { r.result.createObjectStore('photos'); };
      r.onsuccess = function () { res(r.result); };
      r.onerror = function () { rej(r.error); };
    });
    return idbP;
  }
  function idbDo(mode, fn) {
    return idb().then(function (d) {
      return new Promise(function (res, rej) {
        var tx = d.transaction('photos', mode), st = tx.objectStore('photos'), out = fn(st);
        tx.oncomplete = function () { res(out && out.result !== undefined ? out.result : out); };
        tx.onerror = function () { rej(tx.error); };
      });
    });
  }
  function shrink(file) {
    return new Promise(function (res, rej) {
      var url = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var max = 1600, w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, max / Math.max(w, h));
        var c = document.createElement('canvas'); c.width = Math.round(w * k); c.height = Math.round(h * k);
        c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
        URL.revokeObjectURL(url);
        c.toBlob(function (b) { b ? res(b) : rej(new Error('Could not read photo')); }, 'image/jpeg', 0.82);
      };
      img.onerror = function () { URL.revokeObjectURL(url); rej(new Error('Could not read photo')); };
      img.src = url;
    });
  }
  function addPhoto(file) {
    return shrink(file).then(function (blob) { var id = 'p' + uid(); return idbDo('readwrite', function (st) { st.put(blob, id); }).then(function () { return id; }); });
  }
  function getPhoto(id) { return idbDo('readonly', function (st) { return st.get(id); }); }
  function delPhoto(id) { urlCache[id] && URL.revokeObjectURL(urlCache[id]); delete urlCache[id]; return idbDo('readwrite', function (st) { st.delete(id); }); }
  var urlCache = {};
  function hydratePhotos() {
    app.querySelectorAll('img[data-photo]').forEach(function (img) {
      var id = img.getAttribute('data-photo');
      if (urlCache[id]) { img.src = urlCache[id]; return; }
      getPhoto(id).then(function (b) { if (b) { urlCache[id] = URL.createObjectURL(b); img.src = urlCache[id]; } });
    });
  }
  function photoDataURL(id) {
    return getPhoto(id).then(function (b) {
      if (!b) return null;
      return new Promise(function (res) { var fr = new FileReader(); fr.onload = function () { res(fr.result); }; fr.readAsDataURL(b); });
    });
  }
  function addFiles(files) {
    var list = Array.prototype.slice.call(files || []);
    if (!list.length) return Promise.resolve([]);
    toast('Saving ' + plural(list.length, 'photo') + '…');
    return Promise.all(list.map(function (f) { return addPhoto(f).catch(function () { return null; }); }))
      .then(function (ids) { var ok = ids.filter(Boolean); if (ok.length < list.length) toast('A photo could not be read'); return ok; });
  }

  /* ---------- Routing ---------- */
  var route = {};
  function parseRoute() {
    var h = location.hash.replace(/^#\/?/, '').split('/');
    if (h[0] === 'stop' && h[1]) return { name: h[2] || 'stop', id: h[1] };
    if (h[0] === 'new') return { name: 'edit', id: null, date: h[1] };
    if (h[0] === 'day' && h[1]) return { name: 'list', date: h[1] };
    if (h[0] === 'settings') return { name: 'settings' };
    if (h[0] === 'cal') return { name: 'cal', month: h[1] || todayISO().slice(0, 7), sel: h[2] || todayISO() };
    return { name: 'list', date: todayISO() };
  }
  function go(hash) { if (location.hash === hash) render(); else location.hash = hash; }

  var pad = null, sigDraft = null, padResize = null;
  function teardownPad() {
    if (pad) { if (!pad.isEmpty()) sigDraft = { stopId: route.id, data: pad.toData() }; pad.off(); pad = null; }
    if (padResize) { window.removeEventListener('resize', padResize); padResize = null; }
  }

  function render(keepScroll) {
    teardownPad();
    var y = window.scrollY;
    route = parseRoute();
    var stop = route.id ? getStop(route.id) : null;
    if (route.id && !stop && route.name !== 'edit') { location.hash = '#/'; return; }
    var html;
    switch (route.name) {
      case 'list': html = viewList(route.date); break;
      case 'settings': html = viewSettings(); break;
      case 'cal': html = viewCal(route.month, route.sel); break;
      case 'edit': html = viewEdit(stop, route.date); break;
      case 'load': html = viewLoad(stop); break;
      case 'hang': html = viewHang(stop); break;
      case 'sign': html = viewSign(stop); break;
      default: html = viewStop(stop);
    }
    app.innerHTML = html;
    hydratePhotos();
    if (route.name === 'sign' && !stop.signoff) setupPad(stop);
    window.scrollTo(0, keepScroll ? y : 0);
  }
  window.addEventListener('hashchange', function () { render(false); });

  /* ---------- Shared bits ---------- */
  function goBtn(label, href, color, act) {
    var attrs = href ? 'href="' + href + '"' : 'href="#" data-act="' + act + '"';
    return '<a ' + attrs + ' class="btn go block ' + (color || 'pink') + '">' + esc(label) + '<span class="arrow" style="color:' + ({ pink: '#F67ADF', lime: '#E0EF4A', indigo: '#504BEF' }[color || 'pink'] || '#fff') + '">' + I.arrow + '</span></a>';
  }
  function tabbar(stop, current) {
    var tabs = [['stop', 'Stop'], ['load', 'Load'], ['hang', 'Hang'], ['sign', 'Sign-off']];
    return '<nav class="tabbar" aria-label="Stop sections">' + tabs.map(function (t) {
      var href = '#/stop/' + stop.id + (t[0] === 'stop' ? '' : '/' + t[0]);
      return '<a href="' + href + '"' + (t[0] === current ? ' aria-current="page"' : '') + '>' + t[1] + '</a>';
    }).join('') + '</nav>';
  }
  function header(stop, title) {
    return '<div class="top"><a class="icon-btn" href="' + (title === 'stop' ? '#/day/' + stop.date : '#/stop/' + stop.id) + '" aria-label="Back">' + I.back + '</a>' +
      '<div class="grow"><h1 class="h1">' + esc(title === 'stop' ? (stop.site || 'Untitled stop') : title) + '</h1>' +
      '<div class="sub">' + esc(title === 'stop' ? (stop.type === 'install' ? 'Install' : 'Drop-off') + ' · ' + fmtTime(stop.time) + ' · ' + fmtDate(stop.date) : (stop.site || 'Untitled stop')) + '</div></div>' +
      netChip() + '</div>';
  }
  function netChip() { return navigator.onLine ? '' : '<span class="chip orange caps">Offline</span>'; }
  function mapsURL(addr) { return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(addr); }
  function telURL(p) { return 'tel:' + String(p).replace(/[^\d+]/g, ''); }
  function smsURL(p, body) { return 'sms:' + String(p).replace(/[^\d+]/g, '') + (body ? (/iPhone|iPad/.test(navigator.userAgent) ? '&' : '?') + 'body=' + encodeURIComponent(body) : ''); }
  function checkSVG() { return I.check; }
  function pendingBanner() {
    var waiting = db.stops.filter(function (s) { return s.pending && s.pending.length; });
    if (!waiting.length) return '';
    return '<div class="banner"><span class="grow">' + plural(waiting.length, 'sign-off copy', 'sign-off copies') + ' waiting to send</span><a class="btn small black" href="#/stop/' + waiting[0].id + '/sign">Open</a></div>';
  }

  /* ---------- View: day list ---------- */
  function viewList(date) {
    var stops = stopsOn(date), pieces = 0, installs = 0, drops = 0;
    stops.forEach(function (s) { pieces += artCount(s); s.type === 'install' ? installs++ : drops++; });
    var next = stops.find(function (s) { return s.status !== 'done'; });
    var rest = stops.filter(function (s) { return s !== next; });
    var isToday = date === todayISO();
    var h = '<div class="screen no-tabs">' +
      '<div class="top"><a class="wordmark grow" href="#/"><img src="icon-192.png" alt="">install</a>' + netChip() +
      '<a class="icon-btn" href="#/settings" aria-label="Settings">' + I.gear + '</a></div>' +
      pendingBanner() +
      '<div class="between"><button class="icon-btn" data-act="day" data-d="-1" aria-label="Previous day">' + I.left + '</button>' +
      '<a class="datebtn" href="#/cal/' + date.slice(0, 7) + '/' + date + '" aria-label="Open calendar. Showing ' + esc(fmtDate(date, true)) + '"><span class="label" style="padding:0">' + (isToday ? 'Today' : 'Tap for calendar') + '</span><span class="row" style="gap:6px;justify-content:center;font-weight:700;font-size:16px;color:#fff">' + esc(fmtDate(date, true)) + '<span style="display:inline-flex;width:18px;height:18px;color:#F67ADF">' + I.cal + '</span></span></a>' +
      '<button class="icon-btn" data-act="day" data-d="1" aria-label="Next day">' + I.right + '</button></div>' +
      (isToday ? '' : '<button class="btn small cream" data-act="today" style="align-self:center">Back to today</button>') +
      '<h1 class="h1 xl">' + (stops.length ? plural(stops.length, 'stop') : 'no stops') + '</h1>';
    if (stops.length) {
      h += '<div class="bars">' +
        '<div class="bar" style="height:100%;background:#F67ADF"><b>' + pieces + '</b><span>' + (pieces === 1 ? 'Artwork' : 'Artworks') + '</span></div>' +
        '<div class="bar" style="height:84%;background:#E0EF4A"><b>' + installs + '</b><span>' + (installs === 1 ? 'Install' : 'Installs') + '</span></div>' +
        '<div class="bar" style="height:68%;background:#FFB249"><b>' + drops + '</b><span>Drop-off' + (drops === 1 ? '' : 's') + '</span></div></div>';
    }
    if (next) {
      var idx = stops.indexOf(next) + 1;
      h += '<div class="card indigo">' +
        '<div class="between"><span class="label" style="color:#fff;padding:0">Next · stop ' + idx + ' · ' + (next.type === 'install' ? 'Install' : 'Drop-off') + '</span><span class="chip">' + fmtTime(next.time) + '</span></div>' +
        '<h2 class="card-title">' + esc(next.site || 'Untitled stop') + '</h2>' +
        (next.address ? '<div style="font-size:14px;color:#E4E3FF">' + esc(next.address) + '</div>' : '') +
        '<div class="chips"><span class="chip pink">' + artLabel(next) + ' to deliver</span>' +
        (next.wallType ? '<span class="chip lime">' + esc(next.wallType) + '</span>' : '') +
        (next.sample ? '<span class="chip orange">Sample — delete anytime</span>' : '') + '</div>' +
        '<div class="row"><a class="btn black" style="flex:1" href="#/stop/' + next.id + '">Open stop</a>' +
        (next.address ? '<a class="icon-btn cream" href="' + mapsURL(next.address) + '" target="_blank" rel="noopener" aria-label="Directions to ' + esc(next.site) + '">' + I.pin + '</a>' : '') + '</div></div>';
    }
    if (rest.length) {
      h += '<h2 class="h2">' + (next ? 'also on this day' : 'all done') + '</h2><div class="list">' + rest.map(function (s) {
        return '<a class="pill-row' + (s.status === 'done' ? ' ink' : '') + '" href="#/stop/' + s.id + '"><span class="num">' + (stops.indexOf(s) + 1) + '</span>' +
          '<span class="txt"><span class="t1" style="display:block">' + esc(s.site || 'Untitled stop') + '</span><span class="t2" style="display:block">' + fmtTime(s.time) + ' · ' + artLabel(s) + '</span></span>' +
          (s.status === 'done' ? '<span class="chip lime caps">Done</span>' : '<span class="chip ' + (s.type === 'install' ? 'lime' : 'orange') + ' caps">' + (s.type === 'install' ? 'Install' : 'Drop-off') + '</span>') + '</a>';
      }).join('') + '</div>';
    }
    if (!stops.length) h += '<div class="empty">Nothing scheduled. Add a stop, or import a job a teammate shared with you.</div>';
    h += '<a class="btn pink block" href="#/new/' + date + '">' + I.plus + ' Add a stop</a>' +
      '<label class="btn ink block file-btn">' + I.share + ' Import a shared job<input type="file" accept=".json,application/json" data-ch="import"></label>' +
      '</div>';
    return h;
  }

  /* ---------- View: stop overview ---------- */
  function viewStop(s) {
    var loaded = s.pieces.filter(function (p) { return p.loaded; }).length;
    var claimed = s.tools.filter(function (t) { return t.who.trim(); }).length;
    var h = '<div class="screen">' + header(s, 'stop') +
      '<div class="card cream">' +
      (s.address ? '<div class="between"><div><div class="label dark">Address</div><div style="font-size:16px;font-weight:700">' + esc(s.address) + '</div></div><a class="icon-btn indigo" target="_blank" rel="noopener" href="' + mapsURL(s.address) + '" aria-label="Directions">' + I.pin + '</a></div>' : '<div class="muted dark">No address yet.</div>') +
      (s.contactName || s.contactPhone || s.contactEmail ? '<div class="between"><div style="min-width:0"><div class="label dark">On-site contact</div><div style="font-size:15px;font-weight:700">' + esc(s.contactName || '—') + '</div></div><div class="row">' +
        (s.contactPhone ? '<a class="icon-btn pink" href="' + telURL(s.contactPhone) + '" aria-label="Call">' + I.phone + '</a><a class="icon-btn lime" href="' + smsURL(s.contactPhone) + '" aria-label="Text">' + I.msg + '</a>' : '') +
        (s.contactEmail ? '<a class="icon-btn" style="background:#000;color:#FFF4C4" href="mailto:' + esc(s.contactEmail) + '" aria-label="Email">' + I.mail + '</a>' : '') + '</div></div>' : '') +
      '<div class="between"><div><div class="label dark">Artworks to deliver</div><div style="font-family:var(--display);font-size:26px;font-weight:900">' + artCount(s) + '</div></div>' + (s.pieces.length < artCount(s) ? '<span class="chip orange">' + (artCount(s) - s.pieces.length) + ' not listed yet</span>' : '') + '</div>' +
      (s.wallType ? '<div><div class="label dark">Wall</div><div style="font-size:15px;font-weight:600">' + esc(s.wallType) + '</div></div>' : '') +
      (s.access ? '<div><div class="label dark">Access notes</div><div style="font-size:15px;line-height:1.45">' + esc(s.access) + '</div></div>' : '') +
      '</div>' +
      '<div class="list">' +
      '<a class="pill-row" href="#/stop/' + s.id + '/load"><span class="num" style="background:#F67ADF;color:#000">1</span><span class="txt"><span class="t1" style="display:block">Load the van</span><span class="t2" style="display:block">' + loaded + ' of ' + artLabel(s) + ' loaded · ' + claimed + '/' + s.tools.length + ' tools claimed</span></span>' + I.right.replace('<svg', '<svg width="20" height="20"') + '</a>' +
      (s.type === 'install' ? '<a class="pill-row" href="#/stop/' + s.id + '/hang"><span class="num" style="background:#E0EF4A;color:#000">2</span><span class="txt"><span class="t1" style="display:block">Hanging plan</span><span class="t2" style="display:block">Hook heights, spacing, on-site checklist</span></span>' + I.right.replace('<svg', '<svg width="20" height="20"') + '</a>' : '') +
      '<a class="pill-row' + (s.signoff ? ' ink' : '') + '" href="#/stop/' + s.id + '/sign"><span class="num" style="background:#504BEF;color:#fff">' + (s.type === 'install' ? 3 : 2) + '</span><span class="txt"><span class="t1" style="display:block">Client sign-off</span><span class="t2" style="display:block">' + (s.signoff ? 'Signed ' + esc(fmtStamp(s.signoff.signedAt)) : 'Photos, confirmations, signature') + '</span></span>' + (s.signoff ? '<span class="chip lime caps">Done</span>' : I.right.replace('<svg', '<svg width="20" height="20"')) + '</a>' +
      '</div>' +
      '<div class="btn-row"><a class="btn cream" href="#/stop/' + s.id + '/edit">' + I.edit + ' Edit</a><button class="btn indigo" data-act="share-job">' + I.share + ' Share</button></div>' +
      '<div class="muted">Share sends this job to a teammate as a file. They tap “Import a shared job” to add it, including who is bringing which tools.</div>' +
      '</div>' + tabbar(s, 'stop');
    return h;
  }

  /* ---------- View: add / edit stop ---------- */
  function viewEdit(s, date) {
    var isNew = !s;
    s = s || draftStop || (draftStop = newStop(date || todayISO()));
    function f(label, key, type, ph, extra) {
      return '<label class="field"><span>' + label + '</span><input class="input" type="' + (type || 'text') + '" value="' + esc(s[key]) + '" data-in="stopf" data-k="' + key + '" placeholder="' + esc(ph || '') + '"' + (extra || '') + '></label>';
    }
    return '<div class="screen no-tabs">' +
      '<div class="top"><a class="icon-btn" href="' + (isNew ? '#/day/' + s.date : '#/stop/' + s.id) + '" aria-label="Cancel" data-act="cancel-edit">' + I.back + '</a><div class="grow"><h1 class="h1">' + (isNew ? 'new stop' : 'edit stop') + '</h1></div></div>' +
      '<div class="seg" role="group" aria-label="Stop type"><button data-act="type" data-v="install" aria-pressed="' + (s.type === 'install') + '">Install</button><button data-act="type" data-v="dropoff" aria-pressed="' + (s.type === 'dropoff') + '">Drop-off only</button></div>' +
      f('Client / site', 'site', 'text', 'e.g. Harbor Dental — Lobby', ' autocomplete="off"') +
      f('Address', 'address', 'text', 'Street, city', ' autocomplete="street-address"') +
      f('Number of artworks to deliver', 'artCount', 'number', 'e.g. 6', ' inputmode="numeric" min="0" step="1"') +
      '<div class="grid2">' + f('Date', 'date', 'date') + f('Time', 'time', 'time') + '</div>' +
      f('On-site contact', 'contactName', 'text', 'Name', ' autocomplete="off"') +
      '<div class="grid2">' + f('Phone', 'contactPhone', 'tel', 'For calls & texts', ' inputmode="tel"') + f('Email', 'contactEmail', 'email', 'For the PDF copy', ' inputmode="email"') + '</div>' +
      f('Wall type', 'wallType', 'text', 'Drywall, plaster, brick, steel studs…') +
      '<label class="field"><span>Access notes</span><textarea class="textarea" data-in="stopf" data-k="access" placeholder="Parking, loading dock, hours, keys…">' + esc(s.access) + '</textarea></label>' +
      '<button class="btn lime block" data-act="save-stop">' + (isNew ? 'Add stop' : 'Save changes') + '</button>' +
      (isNew ? '' : '<button class="btn danger block" data-act="delete-stop">Delete this stop</button>') +
      '</div>';
  }
  var draftStop = null;

  /* ---------- View: load the van ---------- */
  function viewLoad(s) {
    var loaded = s.pieces.filter(function (p) { return p.loaded; }).length;
    var claimed = s.tools.filter(function (t) { return t.who.trim(); }).length;
    var h = '<div class="screen">' + header(s, 'load the van') +
      '<div class="pill-row" style="background:#E0EF4A"><span class="num" style="width:56px;height:56px;border-radius:28px;color:#E0EF4A">' + loaded + '/' + artCount(s) + '</span><span class="txt" style="font-size:14px;font-weight:600;line-height:1.35;white-space:normal">Tap the circle as each piece goes in. Photograph any chip, scratch or crack before you leave.</span></div>' +
      (s.pieces.length < artCount(s) ? '<div class="banner"><span class="grow">' + artLabel(s) + ' to deliver, ' + s.pieces.length + ' listed. Add the other ' + (artCount(s) - s.pieces.length) + ' below.</span></div>' : '') +
      '<div class="between"><div class="label">Pieces</div><button class="btn small pink" data-act="add-piece">' + I.plus + ' Add piece</button></div>' +
      '<div class="list">' + (s.pieces.length ? s.pieces.map(function (p, i) {
        var spec = [p.w && p.h ? fmtIn(parseIn(p.w)).replace('″', '') + '×' + fmtIn(parseIn(p.h)) : '', p.glazing, p.weight].filter(Boolean).join(' · ');
        return '<div class="piece-row' + (p.loaded ? ' is-done' : '') + '">' +
          '<button class="check' + (p.loaded ? ' on' : '') + '" data-act="toggle-loaded" data-id="' + p.id + '" aria-pressed="' + p.loaded + '" aria-label="Loaded: ' + esc(p.title || 'piece ' + (i + 1)) + '">' + checkSVG() + '</button>' +
          '<button class="txt" data-act="edit-piece" data-id="' + p.id + '" style="background:none;border:none;color:inherit;text-align:left;padding:0">' +
          '<span class="t1" style="display:block">' + pad2(i + 1) + ' · ' + esc(p.title || 'Untitled piece') + '</span><span class="t2" style="display:block">' + esc(spec || 'Tap to add size & details') + (p.photos.length ? ' · <span class="flag">' + p.photos.length + ' condition photo' + (p.photos.length > 1 ? 's' : '') + '</span>' : '') + '</span></button>' +
          '<label class="icon-btn sm indigo file-btn" aria-label="Condition photo of ' + esc(p.title || 'piece') + '">' + I.camera + '<input type="file" accept="image/*" capture="environment" data-ch="piece-photo" data-id="' + p.id + '"></label>' +
          '</div>';
      }).join('') : '<div class="empty">No pieces yet. Add each framed piece going to this stop.</div>') + '</div>' +
      '<div class="card">' +
      '<div class="between"><span class="label" style="padding:0">Tools & supplies</span><span class="chip lime">' + claimed + ' of ' + s.tools.length + ' claimed</span></div>' +
      '<div class="muted">Put your name next to what you’re bringing.' + (db.me ? ' Tap “Me” to claim quickly.' : ' Set your name in Settings to claim with one tap.') + '</div>' +
      '<datalist id="crew">' + crewNames().map(function (n) { return '<option value="' + esc(n) + '">'; }).join('') + '</datalist>' +
      s.tools.map(function (t) {
        var c = t.who.trim();
        return '<div class="tool-row' + (c ? ' claimed' : '') + '" data-tool="' + t.id + '"><span class="dot"></span><span class="item">' + esc(t.item) + '</span>' +
          (!c && db.me ? '<button class="btn small cream" style="min-height:36px;padding:0 12px" data-act="claim" data-id="' + t.id + '">Me</button>' : '') +
          '<input class="who" list="crew" value="' + esc(t.who) + '" placeholder="Who?" data-in="who" data-id="' + t.id + '" aria-label="Who is bringing ' + esc(t.item) + '" autocomplete="off">' +
          '<button class="x" data-act="del-tool" data-id="' + t.id + '" aria-label="Remove ' + esc(t.item) + '">' + I.x.replace('<svg', '<svg width="16" height="16"') + '</button></div>';
      }).join('') +
      '<div class="row" style="margin-top:4px"><input class="input" style="border:2px dashed #9F8B71;background:transparent;flex:1;min-width:0" placeholder="Add an item…" id="new-tool" data-in="noop" enterkeyhint="done" aria-label="New item"><button class="icon-btn pink" data-act="add-tool" aria-label="Add item">' + I.plus + '</button></div>' +
      '</div>' +
      (s.type === 'install' ? goBtn('Loaded — hanging plan', '#/stop/' + s.id + '/hang', 'pink') : goBtn('Loaded — go to sign-off', '#/stop/' + s.id + '/sign', 'pink')) +
      '</div>' + tabbar(s, 'load');
    return h;
  }

  function pieceDialog(s, p, isNew) {
    var back = document.createElement('div');
    back.className = 'dialog-back';
    function f(label, key, ph, mode) { return '<label class="field"><span>' + label + '</span><input class="input" value="' + esc(p[key]) + '" data-k="' + key + '" placeholder="' + esc(ph || '') + '"' + (mode ? ' inputmode="' + mode + '"' : '') + '></label>'; }
    back.innerHTML = '<div class="dialog" role="dialog" aria-modal="true" aria-label="Piece details">' +
      '<div class="between"><h2 class="h1">' + (isNew ? 'add piece' : 'piece details') + '</h2><button class="icon-btn" data-d="close" aria-label="Close">' + I.x + '</button></div>' +
      f('Title', 'title', 'e.g. Harbor at dusk') +
      '<div class="grid2">' + f('Frame width (in)', 'w', 'e.g. 24 1/2', 'decimal') + f('Frame height (in)', 'h', 'e.g. 30', 'decimal') + '</div>' +
      '<div class="grid2">' + f('Glazing', 'glazing', 'UV glass, acrylic…') + f('Weight', 'weight', 'e.g. 18 lb') + '</div>' +
      '<label class="field"><span>Condition notes</span><textarea class="textarea" data-k="note" placeholder="Existing marks, fragile corners…">' + esc(p.note) + '</textarea></label>' +
      (p.photos.length ? '<div class="label">Condition photos</div><div class="photos">' + p.photos.map(function (id) { return '<div class="photo"><img data-photo="' + id + '" alt="Condition photo"><button class="del" data-d="del-photo" data-id="' + id + '" aria-label="Delete photo">' + I.x.replace('<svg', '<svg width="14" height="14"') + '</button></div>'; }).join('') + '</div>' : '') +
      '<button class="btn lime block" data-d="save">' + (isNew ? 'Add piece' : 'Save') + '</button>' +
      (isNew ? '' : '<button class="btn danger block" data-d="delete">Remove piece</button>') +
      '</div>';
    document.body.appendChild(back);
    back.querySelectorAll('img[data-photo]').forEach(function (img) { var id = img.getAttribute('data-photo'); getPhoto(id).then(function (b) { if (b) { urlCache[id] = urlCache[id] || URL.createObjectURL(b); img.src = urlCache[id]; } }); });
    var first = back.querySelector('input'); if (isNew && first) setTimeout(function () { first.focus(); }, 50);
    function close() { back.remove(); document.removeEventListener('keydown', onKey); }
    function onKey(e) { if (e.key === 'Escape') close(); }
    document.addEventListener('keydown', onKey);
    back.addEventListener('click', function (e) {
      if (e.target === back) return close();
      var b = e.target.closest('[data-d]'); if (!b) return;
      var d = b.getAttribute('data-d');
      if (d === 'close') close();
      if (d === 'save') {
        back.querySelectorAll('[data-k]').forEach(function (el) { p[el.getAttribute('data-k')] = el.value.trim(); });
        if (isNew) s.pieces.push(p);
        touch(s); close(); render(true);
      }
      if (d === 'delete' && confirm('Remove this piece from the stop?')) {
        p.photos.forEach(delPhoto);
        s.pieces = s.pieces.filter(function (x) { return x !== p; });
        touch(s); close(); render(true);
      }
      if (d === 'del-photo') {
        var id = b.getAttribute('data-id');
        p.photos = p.photos.filter(function (x) { return x !== id; }); delPhoto(id); touch(s);
        b.closest('.photo').remove();
      }
    });
  }

  /* ---------- View: hanging plan ---------- */
  function layout(s) {
    var W = parseIn(s.wall.width) || 144, H = parseIn(s.wall.height) || 96, C = parseIn(s.wall.center) || 57, gap = parseIn(s.wall.gap);
    if (gap == null) gap = 3;
    var ps = s.pieces.map(function (p) { return { p: p, w: parseIn(p.w), h: parseIn(p.h), drop: parseIn(p.drop), inset: parseIn(p.inset) }; });
    var sized = ps.filter(function (x) { return x.w && x.h; });
    if (s.wall.mode === 'auto') {
      var total = sized.reduce(function (a, x) { return a + x.w; }, 0) + gap * Math.max(0, sized.length - 1);
      var at = (W - total) / 2;
      sized.forEach(function (x) { x.left = at; at += x.w + gap; });
    } else {
      sized.forEach(function (x) { var l = parseIn(x.p.left); x.left = l == null ? 0 : l; });
    }
    sized.forEach(function (x) {
      x.top = C + x.h / 2;
      x.bottom = C - x.h / 2;
      x.hookH = x.drop == null ? null : x.top - x.drop;
      var inset = x.inset == null ? 2 : x.inset;
      x.hooks = x.p.hooks === 2 ? [x.left + inset, x.left + x.w - inset] : [x.left + x.w / 2];
    });
    return { W: W, H: H, C: C, gap: gap, items: ps, sized: sized };
  }
  function wallSVG(s, L) {
    var W = L.W, H = L.H, fs = Math.max(W, H) / 26;
    var out = '<svg viewBox="-2 -2 ' + (W + 4) + ' ' + (H + 4) + '" role="img" aria-label="Wall drawing, ' + fmtIn(W) + ' wide">' +
      '<rect x="0" y="0" width="' + W + '" height="' + H + '" rx="' + (fs * 0.6) + '" fill="#FFFDF2" stroke="#9F8B71" stroke-width="' + (W / 300) + '"/>' +
      '<rect x="0" y="' + (H - H * 0.04) + '" width="' + W + '" height="' + (H * 0.04) + '" fill="#9F8B71"/>' +
      '<line x1="0" x2="' + W + '" y1="' + (H - L.C) + '" y2="' + (H - L.C) + '" stroke="#504BEF" stroke-width="' + (W / 360) + '" stroke-dasharray="' + (W / 70) + ' ' + (W / 110) + '"/>' +
      '<text x="' + (W - fs * 0.4) + '" y="' + (H - L.C - fs * 0.35) + '" font-size="' + (fs * 0.7) + '" text-anchor="end" fill="#504BEF" font-family="Figtree, sans-serif" font-weight="700">' + fmtIn(L.C) + ' center</text>';
    L.sized.forEach(function (x, i) {
      var idx = s.pieces.indexOf(x.p), col = COLORS[idx % COLORS.length], r = Math.min(x.w, x.h) * 0.12;
      out += '<rect x="' + x.left + '" y="' + (H - x.top) + '" width="' + x.w + '" height="' + x.h + '" rx="' + r + '" fill="' + col + '"/>' +
        '<text x="' + (x.left + x.w / 2) + '" y="' + (H - L.C + fs * 0.35) + '" font-size="' + fs + '" text-anchor="middle" fill="' + (col === '#000000' || col === '#504BEF' ? '#FFF4C4' : '#000') + '" font-family="Unbounded, sans-serif" font-weight="900">' + pad2(idx + 1) + '</text>';
      if (x.hookH != null) x.hooks.forEach(function (hx) { out += '<circle cx="' + hx + '" cy="' + (H - x.hookH) + '" r="' + (W / 160) + '" fill="#000" stroke="#FFF4C4" stroke-width="' + (W / 500) + '"/>'; });
    });
    return out + '</svg>';
  }
  function measureHTML(x) {
    if (!x || !x.w || !x.h) return '<div class="muted">Add the frame width and height to get hook marks.</div>';
    var hooks = x.hooks.map(fmtIn).join(' · ');
    return '<div class="measure">' +
      '<div><small>Hook height</small><b>' + (x.hookH == null ? '—' : fmtIn(x.hookH)) + '</b></div>' +
      '<div><small>From left wall</small><b>' + hooks + '</b></div>' +
      '<div><small>Top of frame</small><b>' + fmtIn(x.top) + '</b></div></div>' +
      (x.hookH == null ? '<div class="muted">Enter the hanger drop (top of frame down to the wire pulled tight, or to the D-ring) to get the hook height.</div>' : '') +
      (x.left < 0 || x.left + x.w > (layoutCache && layoutCache.W) ? '<div class="banner" style="border-radius:20px">This piece runs past the wall edge.</div>' : '');
  }
  var layoutCache = null;
  function viewHang(s) {
    var L = layoutCache = layout(s);
    function wf(label, key) { return '<label class="field"><span>' + label + '</span><input class="input" inputmode="decimal" value="' + esc(s.wall[key]) + '" data-in="wall" data-k="' + key + '"></label>'; }
    var h = '<div class="screen">' + header(s, 'hanging plan') +
      '<div class="wall" id="wall">' + wallSVG(s, L) + '</div>' +
      '<details class="more card"' + (s.pieces.length ? '' : ' open') + '><summary>Wall & spacing ▾</summary>' +
      '<div class="grid2">' + wf('Wall width (in)', 'width') + wf('Wall height (in)', 'height') + wf('Center line (in)', 'center') + wf('Gap between (in)', 'gap') + '</div>' +
      '<div class="seg" role="group" aria-label="Spacing"><button data-act="wallmode" data-v="auto" aria-pressed="' + (s.wall.mode === 'auto') + '">Auto-space, centered</button><button data-act="wallmode" data-v="manual" aria-pressed="' + (s.wall.mode === 'manual') + '">Set each by hand</button></div>' +
      '<div class="muted">57″ to the center is the usual gallery height. Measure from the floor and from the left edge of the wall.</div></details>';
    if (!s.pieces.length) h += '<div class="empty">Add pieces on the Load screen first.</div>';
    s.pieces.forEach(function (p, i) {
      var x = L.sized.find(function (y) { return y.p === p; });
      function pf(label, key, ph) { return '<label class="field"><span>' + label + '</span><input class="input" inputmode="decimal" value="' + esc(p[key]) + '" placeholder="' + (ph || '') + '" data-in="piecef" data-id="' + p.id + '" data-k="' + key + '"></label>'; }
      h += '<div class="card indigo">' +
        '<div class="between"><h2 class="card-title" style="font-size:16px">' + pad2(i + 1) + ' · ' + esc(p.title || 'Untitled piece') + '</h2>' + (p.weight ? '<span class="chip black">' + esc(p.weight) + '</span>' : '') + '</div>' +
        '<div id="m-' + p.id + '">' + measureHTML(x) + '</div>' +
        '<details class="more"><summary style="color:#fff">Measurements ▾</summary><div style="display:flex;flex-direction:column;gap:10px;padding-top:6px">' +
        '<div class="grid2">' + pf('Width (in)', 'w') + pf('Height (in)', 'h') + '</div>' +
        '<div class="grid2">' + pf('Hanger drop (in)', 'drop', 'e.g. 3') + (s.wall.mode === 'manual' ? pf('Left edge from wall (in)', 'left') : '<div></div>') + '</div>' +
        '<div class="seg" role="group" aria-label="Hooks"><button data-act="hooks" data-id="' + p.id + '" data-v="1" aria-pressed="' + (p.hooks !== 2) + '">1 hook · wire</button><button data-act="hooks" data-id="' + p.id + '" data-v="2" aria-pressed="' + (p.hooks === 2) + '">2 D-rings</button></div>' +
        (p.hooks === 2 ? pf('D-ring inset from each side (in)', 'inset') : '') +
        '</div></details></div>';
    });
    h += '<div class="between"><h2 class="h2">on-site checklist</h2><span class="chip lime">' + CHECKS.filter(function (c) { return s.checks[c.id]; }).length + ' / ' + CHECKS.length + '</span></div>' +
      '<div class="list">' + CHECKS.map(function (c) {
        var on = !!s.checks[c.id];
        return '<button class="check-row' + (on ? ' is-done' : '') + '" data-act="check" data-id="' + c.id + '" aria-pressed="' + on + '"><span class="check">' + checkSVG() + '</span>' + esc(c.label) + '</button>';
      }).join('') + '</div>' +
      goBtn('Client sign-off', '#/stop/' + s.id + '/sign', 'pink') +
      '</div>' + tabbar(s, 'hang');
    return h;
  }
  function refreshHang(s) {
    var L = layoutCache = layout(s);
    var wall = document.getElementById('wall'); if (wall) wall.innerHTML = wallSVG(s, L);
    s.pieces.forEach(function (p) {
      var el = document.getElementById('m-' + p.id);
      if (el) el.innerHTML = measureHTML(L.sized.find(function (y) { return y.p === p; }));
    });
  }

  /* ---------- View: sign-off ---------- */
  function missingFor(s) {
    var m = [];
    if (!CONFIRMS.every(function (c) { return s.confirms[c.id]; })) m.push('all three confirmations');
    if ((s.signName || '').trim().length < 2) m.push('printed name');
    if (!pad || pad.isEmpty()) m.push('signature');
    return m;
  }
  function photoGrid(ids, editable) {
    return '<div class="photos">' + ids.map(function (id) {
      return '<div class="photo"><img data-photo="' + id + '" alt="After photo">' + (editable ? '<button class="del" data-act="del-after" data-id="' + id + '" aria-label="Delete photo">' + I.x.replace('<svg', '<svg width="14" height="14"') + '</button>' : '') + '</div>';
    }).join('') + (editable ? '<label class="photo-add" aria-label="Add after photos">+<input type="file" accept="image/*" capture="environment" multiple data-ch="after-photo"></label>' : '') + '</div>';
  }
  function viewSign(s) {
    var h = '<div class="screen' + (s.signoff ? '' : ' no-tabs') + '">' + header(s, 'sign-off');
    if (s.signoff) return h + viewRecord(s) + '</div>' + tabbar(s, 'sign');
    h += (s.contactName || s.contactPhone ? '<div class="pill-row"><span class="num" style="background:#504BEF;color:#fff">' + esc((s.contactName || '?').trim().slice(0, 2).toUpperCase()) + '</span><span class="txt"><span class="t1" style="display:block">' + esc(s.contactName || 'On-site contact') + '</span><span class="t2" style="display:block">On-site contact</span></span>' +
      (s.contactPhone ? '<a class="icon-btn pink" href="' + telURL(s.contactPhone) + '" aria-label="Call">' + I.phone + '</a><a class="icon-btn lime" href="' + smsURL(s.contactPhone) + '" aria-label="Text">' + I.msg + '</a>' : '') + '</div>' : '') +
      '<div class="card"><div class="label" style="padding:0">After photos · ' + s.afterPhotos.length + '</div>' + photoGrid(s.afterPhotos, true) + '</div>' +
      '<div class="label">Client confirms</div><div class="list">' + CONFIRMS.map(function (c) {
        var on = !!s.confirms[c.id];
        return '<button class="check-row' + (on ? ' is-done' : '') + '" data-act="confirm" data-id="' + c.id + '" aria-pressed="' + on + '"><span class="check">' + checkSVG() + '</span>' + esc(c.label) + '</button>';
      }).join('') + '</div>' +
      '<div class="card cream">' +
      '<div class="statement">“' + esc(STATEMENT) + '”</div>' +
      '<label class="field"><span>Printed name</span><input class="input" value="' + esc(s.signName) + '" data-in="signname" placeholder="Client’s full name" autocomplete="off" autocapitalize="words"></label>' +
      '<div class="between"><span class="label dark">Sign with your finger</span><button class="btn small black" data-act="clear-sig">Clear</button></div>' +
      '<div class="sigwrap"><div class="line"></div><span class="x">× Signature</span><span class="hint" id="sig-hint">Sign here</span><canvas id="sig" aria-label="Signature pad"></canvas></div>' +
      '<div class="muted dark" style="font-size:12px">Date, time and job ' + jobNo(s) + ' are recorded when you tap Done.</div>' +
      '</div>' +
      '<button class="btn lime go block" id="done-btn" data-act="save-sign" disabled>Done · save sign-off<span class="arrow" style="color:#E0EF4A">' + I.tick + '</span></button>' +
      '<div class="muted" id="done-why" style="text-align:center"></div>' +
      '</div>';
    return h;
  }
  function updateDone(s) {
    var btn = document.getElementById('done-btn'), why = document.getElementById('done-why'), hint = document.getElementById('sig-hint');
    if (!btn) return;
    var m = missingFor(s);
    btn.disabled = m.length > 0;
    btn.className = 'btn go block ' + (m.length ? 'ghost' : 'lime');
    why.textContent = m.length ? 'Still needed: ' + m.join(', ') : 'Saves the signature, name, time and photos with this job.';
    if (hint) hint.style.display = pad && !pad.isEmpty() ? 'none' : '';
  }
  function setupPad(s) {
    var canvas = document.getElementById('sig');
    if (!canvas || !window.SignaturePad) { updateDone(s); return; }
    pad = new window.SignaturePad(canvas, { penColor: '#2A26B8', minWidth: 0.8, maxWidth: 3.4, velocityFilterWeight: 0.7 });
    function fit() {
      // Scale for high-resolution screens so the ink stays sharp.
      var ratio = Math.max(window.devicePixelRatio || 1, 1), data = pad.toData();
      canvas.width = canvas.offsetWidth * ratio;
      canvas.height = canvas.offsetHeight * ratio;
      canvas.getContext('2d').scale(ratio, ratio);
      pad.clear();
      if (data.length) pad.fromData(data);
    }
    padResize = function () { if (pad) fit(); };
    window.addEventListener('resize', padResize);
    fit();
    if (sigDraft && sigDraft.stopId === s.id) pad.fromData(sigDraft.data);
    sigDraft = null;
    pad.addEventListener('endStroke', function () { updateDone(s); });
    updateDone(s);
  }

  function viewRecord(s) {
    var r = s.signoff;
    var to = s.sendVia === 'text' ? (s.contactPhone || '') : (s.contactEmail || '');
    var h = '<div class="pill-row" style="background:#E0EF4A"><span class="num">' + I.tick.replace('<svg', '<svg width="22" height="22" style="color:#E0EF4A"') + '</span><span class="txt"><span class="t1" style="display:block;font-family:var(--display)">Sign-off saved</span><span class="t2" style="display:block;white-space:normal">' + (navigator.onLine ? 'Stored on this phone with job ' + jobNo(s) + '.' : 'Stored on this phone. You’re offline — nothing is lost.') + '</span></span></div>' +
      (s.pending && s.pending.length ? '<div class="banner"><span class="grow">PDF copy waiting to send' + (navigator.onLine ? ' — you’re back online' : ' until you have signal') + '</span>' + (navigator.onLine ? '<button class="btn small black" data-act="send-pending">Send now</button>' : '') + '</div>' : '') +
      '<div class="card cream">' +
      '<div class="label dark">Saved with job ' + jobNo(s) + '</div>' +
      '<div class="sig-img"><img src="' + r.sigImg + '" alt="Client signature"></div>' +
      '<div class="kv"><div><small>Printed name</small><b>' + esc(r.name) + '</b></div><div><small>Signed</small><b>' + esc(fmtStamp(r.signedAt)) + '</b></div>' +
      '<div><small>Site</small><b>' + esc(s.site || '—') + '</b></div><div><small>Artworks delivered</small><b>' + artCount(s) + '</b></div></div>' +
      '<div style="display:flex;flex-direction:column;gap:6px">' + r.confirms.map(function (c) { return '<div class="row" style="font-size:14px;font-weight:600"><span class="check on" style="width:22px;height:22px">' + I.check.replace('<svg', '<svg style="width:11px;height:11px"') + '</span>' + esc(c) + '</div>'; }).join('') + '</div>' +
      '<div class="muted dark" style="font-size:12px">“' + esc(r.statement) + '”</div>' +
      (r.photos.length ? photoGrid(r.photos, false) : '') +
      '</div>' +
      '<div class="card"><div class="label" style="padding:0">Send the client a one-page PDF</div>' +
      '<div class="seg" role="group" aria-label="Send by"><button data-act="via" data-v="email" aria-pressed="' + (s.sendVia !== 'text') + '">Email</button><button data-act="via" data-v="text" aria-pressed="' + (s.sendVia === 'text') + '">Text</button></div>' +
      '<input class="input" style="background:#FFF4C4;color:#000;border-color:#FFF4C4" value="' + esc(to) + '" data-in="sendto" placeholder="' + (s.sendVia === 'text' ? 'Client phone' : 'Client email') + '" inputmode="' + (s.sendVia === 'text' ? 'tel' : 'email') + '" aria-label="Send to">' +
      '<div class="muted">Includes the after photos, the confirmations ticked and the signature.' + (s.sent ? ' Last sent by ' + s.sent.via + ' ' + esc(fmtStamp(s.sent.at)) + '.' : '') + '</div>' +
      '<button class="btn pink block" data-act="send-pdf">' + (s.sent ? 'Send again' : 'Send PDF copy') + '</button>' +
      '<button class="btn block" data-act="download-pdf" style="background:#000">Download PDF</button>' +
      '</div>' +
      '<div class="btn-row"><button class="btn" data-act="redo-sign">Redo</button>' + goBtn('Back to stops', '#/day/' + s.date, 'lime') + '</div>';
    return h;
  }

  /* ---------- PDF ---------- */
  function imgSize(src) { return new Promise(function (res) { var i = new Image(); i.onload = function () { res({ w: i.naturalWidth, h: i.naturalHeight }); }; i.onerror = function () { res(null); }; i.src = src; }); }
  function buildPDF(s) {
    if (!window.jspdf) return Promise.reject(new Error('PDF tool did not load'));
    var r = s.signoff, J = new window.jspdf.jsPDF({ unit: 'pt', format: 'letter', compress: true });
    var W = 612, M = 40, y = 0;
    J.setFillColor(0, 0, 0); J.rect(0, 0, W, 64, 'F');
    J.setTextColor(246, 122, 223); J.setFont('helvetica', 'bold'); J.setFontSize(22); J.text('install', M, 41);
    J.setTextColor(255, 244, 196); J.setFontSize(11); J.text('Installation sign-off · job ' + jobNo(s), W - M, 41, { align: 'right' });
    y = 92; J.setTextColor(0, 0, 0);
    J.setFontSize(18); J.text(J.splitTextToSize(s.site || 'Untitled stop', W - 2 * M), M, y); y += 22;
    J.setFont('helvetica', 'normal'); J.setFontSize(11);
    var lines = [s.address, (s.type === 'install' ? 'Install' : 'Drop-off') + ' · ' + fmtDate(s.date, true) + (s.time ? ' · ' + fmtTime(s.time) : ''), s.contactName ? 'On-site contact: ' + s.contactName : ''].filter(Boolean);
    lines.forEach(function (l) { J.text(J.splitTextToSize(l, W - 2 * M), M, y); y += 15; });
    y += 8;
    J.setFont('helvetica', 'bold'); J.setFontSize(10); J.text('ARTWORKS DELIVERED: ' + artCount(s), M, y); y += 14;
    J.setFont('helvetica', 'normal'); J.setFontSize(10);
    var shown = s.pieces.slice(0, 12), colW = (W - 2 * M) / 2;
    shown.forEach(function (p, i) {
      var col = i % 2, row = Math.floor(i / 2);
      var t = pad2(i + 1) + '  ' + (p.title || 'Untitled') + (p.w && p.h ? '  ' + pdfIn(parseIn(p.w)) + ' × ' + pdfIn(parseIn(p.h)) : '');
      J.text(J.splitTextToSize(t, colW - 10)[0], M + col * colW, y + row * 14);
    });
    y += Math.ceil(shown.length / 2) * 14;
    if (s.pieces.length > shown.length) { J.text('+ ' + (s.pieces.length - shown.length) + ' more', M, y); y += 14; }
    y += 10;
    J.setFont('helvetica', 'bold'); J.text('CLIENT CONFIRMED', M, y); y += 14;
    J.setFont('helvetica', 'normal');
    r.confirms.forEach(function (c) { J.setDrawColor(0); J.rect(M, y - 8, 9, 9); J.line(M + 2, y - 4, M + 4, y - 1); J.line(M + 4, y - 1, M + 8, y - 7); J.text(c, M + 16, y); y += 15; });
    y += 6;
    J.setFont('helvetica', 'italic'); J.setFontSize(11); J.text('“' + r.statement + '”', M, y); y += 10;
    var tasks = [imgSize(r.sigImg)].concat(r.photos.slice(0, 6).map(photoDataURL));
    return Promise.all(tasks).then(function (res) {
      var sz = res[0], photos = res.slice(1).filter(Boolean);
      var boxW = 260, boxH = 90;
      if (sz) { var k = Math.min(boxW / sz.w, boxH / sz.h); J.addImage(r.sigImg, 'PNG', M, y, sz.w * k, sz.h * k); }
      y += boxH + 4; J.setDrawColor(159, 139, 113); J.line(M, y, M + boxW, y); y += 14;
      J.setFont('helvetica', 'normal'); J.setFontSize(10); J.setTextColor(0);
      J.text('Signed by ' + r.name + ' · ' + fmtStamp(r.signedAt), M, y); y += 20;
      if (!photos.length) return finish();
      J.setFont('helvetica', 'bold'); J.text('AFTER PHOTOS', M, y); y += 8;
      var cols = 3, gap = 10, cw = (W - 2 * M - gap * (cols - 1)) / cols, ch = Math.min(cw * 0.75, (792 - 40 - y - gap) / Math.ceil(photos.length / cols) - gap);
      return Promise.all(photos.map(imgSize)).then(function (sizes) {
        photos.forEach(function (src, i) {
          var s2 = sizes[i]; if (!s2) return;
          var k = Math.min(cw / s2.w, ch / s2.h), w = s2.w * k, h = s2.h * k;
          var x = M + (i % cols) * (cw + gap) + (cw - w) / 2, yy = y + Math.floor(i / cols) * (ch + gap);
          J.addImage(src, 'JPEG', x, yy, w, h);
        });
        return finish();
      });
    });
    function finish() {
      J.setFont('helvetica', 'normal'); J.setFontSize(8); J.setTextColor(120);
      J.text('Recorded with Install · ' + fmtStamp(new Date().toISOString()), M, 772);
      return J.output('blob');
    }
  }
  function pdfIn(x) { return fmtIn(x).replace('″', '"').replace('−', '-'); }
  function pdfName(s) { return 'Install-signoff-' + (s.site || 'job').replace(/[^\w]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) + '.pdf'; }
  function downloadBlob(blob, name) {
    var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  }
  function sendPDF(s) {
    var via = s.sendVia === 'text' ? 'text' : 'email';
    var to = (via === 'text' ? s.contactPhone : s.contactEmail) || '';
    if (!navigator.onLine) {
      s.pending = [{ via: via, to: to, at: new Date().toISOString() }];
      touch(s); render(true);
      toast('No signal. Saved — it will be waiting when you’re back online.');
      return;
    }
    toast('Making the PDF…');
    buildPDF(s).then(function (blob) {
      var file = new File([blob], pdfName(s), { type: 'application/pdf' });
      var subject = 'Installation sign-off — ' + (s.site || 'your artwork');
      var body = 'Hi' + (s.signoff.name ? ' ' + s.signoff.name.split(' ')[0] : '') + ', here is the sign-off for today’s installation, with photos and your signature. Thank you!';
      function done() { s.sent = { via: via, at: new Date().toISOString(), to: to }; s.pending = []; touch(s); render(true); toast('Sent'); }
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: subject, text: body }).then(done).catch(function (e) { if (e && e.name !== 'AbortError') toast('Could not open sharing'); });
      } else {
        downloadBlob(blob, file.name);
        var link = via === 'text' ? smsURL(to, body + ' (PDF attached)') : 'mailto:' + encodeURIComponent(to) + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        setTimeout(function () { location.href = link; }, 400);
        s.sent = { via: via, at: new Date().toISOString(), to: to }; s.pending = []; touch(s);
        toast('PDF downloaded — attach it to the message');
        setTimeout(function () { render(true); }, 600);
      }
    }).catch(function () { toast('Could not make the PDF'); });
  }

  /* ---------- Share / import jobs ---------- */
  function shareJob(s) {
    var copy = JSON.parse(JSON.stringify(s));
    copy.pieces.forEach(function (p) { p.photos = []; });
    copy.afterPhotos = []; if (copy.signoff) copy.signoff.photos = [];
    var data = JSON.stringify({ type: 'install-job', version: 1, stop: copy }, null, 1);
    var name = 'install-job-' + (s.site || 'stop').replace(/[^\w]+/g, '-').slice(0, 40) + '.json';
    var file = new File([data], name, { type: 'application/json' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      navigator.share({ files: [file], title: 'Install job: ' + (s.site || 'stop') }).catch(function () {});
    } else { downloadBlob(file, name); toast('Job file downloaded — send it to your teammate'); }
  }
  function mergeStop(inc) {
    var cur = getStop(inc.id);
    if (!cur) { db.stops.push(inc); return 'added'; }
    // Keep local photos; fill in names, loaded pieces and newer details.
    var newer = (inc.updatedAt || 0) > (cur.updatedAt || 0);
    ['date', 'time', 'type', 'site', 'address', 'artCount', 'contactName', 'contactPhone', 'contactEmail', 'wallType', 'access'].forEach(function (k) { if (newer || !cur[k]) cur[k] = inc[k]; });
    inc.tools.forEach(function (t) {
      var m = cur.tools.find(function (x) { return x.id === t.id; });
      if (!m) cur.tools.push(t); else if (!m.who.trim() || (newer && t.who.trim())) m.who = t.who;
    });
    inc.pieces.forEach(function (p) {
      var m = cur.pieces.find(function (x) { return x.id === p.id; });
      if (!m) cur.pieces.push(p);
      else { m.loaded = m.loaded || p.loaded; ['title', 'w', 'h', 'glazing', 'weight', 'drop', 'hooks', 'inset', 'left', 'note'].forEach(function (k) { if (newer || !m[k]) m[k] = p[k]; }); }
    });
    Object.keys(inc.checks || {}).forEach(function (k) { if (inc.checks[k]) cur.checks[k] = true; });
    if (!cur.signoff && inc.signoff) cur.signoff = inc.signoff;
    cur.updatedAt = Math.max(cur.updatedAt || 0, inc.updatedAt || 0);
    return 'updated';
  }
  function importFile(file) {
    var fr = new FileReader();
    fr.onload = function () {
      try {
        var d = JSON.parse(fr.result), n = 0, first = null;
        var list = d.type === 'install-job' ? [d.stop] : d.type === 'install-backup' ? d.stops : null;
        if (!list) throw new Error('bad');
        list.forEach(function (st) { if (st && st.id && Array.isArray(st.tools)) { mergeStop(st); n++; first = first || st; } });
        save(true);
        toast(n ? 'Imported ' + plural(n, 'job') : 'Nothing to import');
        if (first) go('#/day/' + first.date); else render(true);
      } catch (e) { toast('That file isn’t an Install job'); }
    };
    fr.readAsText(file);
  }


  /* ---------- View: month calendar ---------- */
  function viewCal(month, sel) {
    if (!/^\d{4}-\d{2}$/.test(month)) month = todayISO().slice(0, 7);
    var y = +month.slice(0, 4), m = +month.slice(5, 7) - 1;
    var first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = first.getDay();
    var prev = isoDate(new Date(y, m - 1, 1)).slice(0, 7), next = isoDate(new Date(y, m + 1, 1)).slice(0, 7);
    var counts = {}, monthStops = 0, monthArt = 0;
    db.stops.forEach(function (st) {
      if (st.date.slice(0, 7) !== month) return;
      counts[st.date] = (counts[st.date] || 0) + 1; monthStops++; monthArt += artCount(st);
    });
    var today = todayISO();
    var h = '<div class="screen no-tabs">' +
      '<div class="top"><a class="icon-btn" href="#/day/' + sel + '" aria-label="Back to ' + esc(fmtDate(sel, true)) + '">' + I.back + '</a><div class="grow"><h1 class="h1">calendar</h1><div class="sub">' + plural(monthStops, 'stop') + ' · ' + plural(monthArt, 'artwork') + ' this month</div></div></div>' +
      '<div class="between"><a class="icon-btn" href="#/cal/' + prev + '/' + sel + '" aria-label="Previous month">' + I.left + '</a>' +
      '<div style="font-family:var(--display);font-weight:900;font-size:20px;color:#FFF4C4">' + first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }).toLowerCase() + '</div>' +
      '<a class="icon-btn" href="#/cal/' + next + '/' + sel + '" aria-label="Next month">' + I.right + '</a></div>' +
      '<div class="cal" role="grid" aria-label="' + first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) + '">' +
      ['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(function (d) { return '<div class="cal-h" aria-hidden="true">' + d + '</div>'; }).join('');
    for (var i = 0; i < lead; i++) h += '<div></div>';
    for (var d = 1; d <= days; d++) {
      var iso = month + '-' + pad2(d), n = counts[iso] || 0;
      var cls = 'cal-d' + (n ? ' has' : '') + (iso === today ? ' today' : '') + (iso === sel ? ' sel' : '');
      h += '<a class="' + cls + '" href="#/day/' + iso + '" aria-label="' + esc(fmtDate(iso, true)) + (n ? ', ' + plural(n, 'stop') : ', no stops') + '"><span>' + d + '</span>' + (n ? '<em>' + n + '</em>' : '') + '</a>';
    }
    h += '</div>' +
      '<div class="row chips" style="justify-content:center"><span class="chip pink">Has stops</span><span class="chip ink" style="box-shadow:inset 0 0 0 2px #E0EF4A">Today</span><span class="chip ink" style="box-shadow:inset 0 0 0 2px #FFF4C4">Selected</span></div>' +
      '<div class="btn-row"><a class="btn cream" href="#/cal/' + today.slice(0, 7) + '/' + sel + '">This month</a><a class="btn lime" href="#/day/' + today + '">Today</a></div>' +
      '<label class="field"><span>Or jump to a date</span><input class="input" type="date" value="' + sel + '" data-ch="jump" aria-label="Jump to a date"></label>' +
      '</div>';
    return h;
  }

  /* ---------- View: settings ---------- */
  function viewSettings() {
    var used = 0; try { used = (localStorage.getItem(STORE_KEY) || '').length; } catch (e) {}
    return '<div class="screen no-tabs">' +
      '<div class="top"><a class="icon-btn" href="#/" aria-label="Back">' + I.back + '</a><div class="grow"><h1 class="h1">settings</h1></div></div>' +
      '<label class="field"><span>Your name</span><input class="input" value="' + esc(db.me) + '" data-in="me" placeholder="Used to claim tools with one tap" autocomplete="name"></label>' +
      '<div class="card"><div class="label" style="padding:0">Backup</div>' +
      '<div class="muted">Everything is stored on this phone. Export a backup now and then, or to move to a new phone.</div>' +
      '<div class="btn-row"><button class="btn cream" data-act="export">Export backup</button><label class="btn indigo file-btn">Import<input type="file" accept=".json,application/json" data-ch="import"></label></div></div>' +
      (db.stops.some(function (s) { return s.sample; }) ? '<button class="btn danger block" data-act="del-sample">Delete the sample stop</button>' : '') +
      '<button class="btn danger block" data-act="wipe">Erase all data on this phone</button>' +
      '<div class="muted">Install · ' + db.stops.length + ' stops saved · ' + Math.round(used / 1024) + ' KB of job details. Photos are stored separately on the phone.</div>' +
      '<div class="muted">Tip: add Install to your home screen (Share → Add to Home Screen on iPhone, or the ⋮ menu → Install app on Android) so it opens full screen and works without signal.</div>' +
      '</div>';
  }

  /* ---------- Events ---------- */
  var ACTS = {
    day: function (t) { go('#/day/' + addDays(route.date, +t.getAttribute('data-d'))); },
    today: function () { go('#/'); },
    type: function (t) { var s = route.id ? getStop(route.id) : draftStop; s.type = t.getAttribute('data-v'); if (route.id) touch(s); render(true); },
    'cancel-edit': function () { draftStop = null; },
    'save-stop': function () {
      var s = route.id ? getStop(route.id) : draftStop;
      if (!s.site.trim()) { toast('Add a client or site name'); var el = app.querySelector('[data-k="site"]'); el && el.focus(); return; }
      if (!route.id) { db.stops.push(s); draftStop = null; }
      touch(s); save(true); go('#/stop/' + s.id);
    },
    'delete-stop': function () {
      var s = getStop(route.id);
      if (!confirm('Delete “' + (s.site || 'this stop') + '” and its photos from this phone?')) return;
      deleteStopPhotos(s);
      db.stops = db.stops.filter(function (x) { return x !== s; }); save(true); go('#/day/' + s.date);
    },
    'share-job': function () { shareJob(getStop(route.id)); },
    'add-piece': function () { pieceDialog(getStop(route.id), newPiece(), true); },
    'edit-piece': function (t) { var s = getStop(route.id); pieceDialog(s, s.pieces.find(function (p) { return p.id === t.getAttribute('data-id'); }), false); },
    'toggle-loaded': function (t) { var s = getStop(route.id), p = s.pieces.find(function (x) { return x.id === t.getAttribute('data-id'); }); p.loaded = !p.loaded; touch(s); render(true); },
    claim: function (t) { var s = getStop(route.id), x = s.tools.find(function (y) { return y.id === t.getAttribute('data-id'); }); x.who = db.me; touch(s); render(true); },
    'del-tool': function (t) { var s = getStop(route.id); s.tools = s.tools.filter(function (y) { return y.id !== t.getAttribute('data-id'); }); touch(s); render(true); },
    'add-tool': function () {
      var s = getStop(route.id), inp = document.getElementById('new-tool'), v = inp.value.trim();
      if (!v) { inp.focus(); return; }
      s.tools.push({ id: uid(), item: v, who: '' }); touch(s); render(true);
      var again = document.getElementById('new-tool'); again && again.focus();
    },
    wallmode: function (t) { var s = getStop(route.id); s.wall.mode = t.getAttribute('data-v'); touch(s); render(true); },
    hooks: function (t) { var s = getStop(route.id), p = s.pieces.find(function (x) { return x.id === t.getAttribute('data-id'); }); p.hooks = +t.getAttribute('data-v'); touch(s); render(true); openDetails(p.id); },
    check: function (t) { var s = getStop(route.id), id = t.getAttribute('data-id'); s.checks[id] = !s.checks[id]; touch(s); render(true); },
    confirm: function (t) { var s = getStop(route.id), id = t.getAttribute('data-id'); s.confirms[id] = !s.confirms[id]; touch(s); render(true); },
    'clear-sig': function () { if (pad) pad.clear(); sigDraft = null; updateDone(getStop(route.id)); },
    'save-sign': function () {
      var s = getStop(route.id);
      if (missingFor(s).length) return updateDone(s);
      s.signoff = {
        name: s.signName.trim(), signedAt: new Date().toISOString(), sigImg: pad.toDataURL('image/png'),
        confirms: CONFIRMS.map(function (c) { return c.label; }), statement: STATEMENT, photos: s.afterPhotos.slice()
      };
      s.status = 'done';
      if (!s.sendVia) s.sendVia = s.contactEmail || !s.contactPhone ? 'email' : 'text';
      sigDraft = null; pad.off(); pad = null;
      touch(s); save(true); render(false); toast('Sign-off saved on this phone');
    },
    'del-after': function (t) {
      var s = getStop(route.id), id = t.getAttribute('data-id');
      s.afterPhotos = s.afterPhotos.filter(function (x) { return x !== id; }); delPhoto(id); touch(s); render(true);
    },
    via: function (t) { var s = getStop(route.id); s.sendVia = t.getAttribute('data-v'); touch(s); render(true); },
    'send-pdf': function () { sendPDF(getStop(route.id)); },
    'send-pending': function () { sendPDF(getStop(route.id)); },
    'download-pdf': function () { var s = getStop(route.id); buildPDF(s).then(function (b) { downloadBlob(b, pdfName(s)); }).catch(function () { toast('Could not make the PDF'); }); },
    'redo-sign': function () {
      var s = getStop(route.id);
      if (!confirm('Clear this signature and sign again?')) return;
      s.signoff = null; s.status = 'planned'; s.sent = null; s.pending = []; touch(s); render(false);
    },
    export: function () {
      var data = JSON.stringify({ type: 'install-backup', version: 1, exportedAt: new Date().toISOString(), stops: db.stops });
      downloadBlob(new Blob([data], { type: 'application/json' }), 'install-backup-' + todayISO() + '.json');
    },
    'del-sample': function () {
      db.stops.filter(function (s) { return s.sample; }).forEach(deleteStopPhotos);
      db.stops = db.stops.filter(function (s) { return !s.sample; }); save(true); render(true); toast('Sample deleted');
    },
    wipe: function () {
      if (!confirm('Erase every stop, photo and signature on this phone? This can’t be undone.')) return;
      db.stops.forEach(deleteStopPhotos);
      db = { stops: [], me: db.me, seeded: true }; save(true); go('#/');
    }
  };
  function deleteStopPhotos(s) {
    s.pieces.forEach(function (p) { p.photos.forEach(delPhoto); });
    s.afterPhotos.forEach(delPhoto);
  }
  function openDetails(pid) {
    var el = document.getElementById('m-' + pid);
    var d = el && el.parentNode.querySelector('details'); if (d) d.open = true;
  }

  var INS = {
    stopf: function (t) { var s = route.id ? getStop(route.id) : draftStop; s[t.getAttribute('data-k')] = t.value; if (route.id) touch(s); },
    who: function (t) {
      var s = getStop(route.id), x = s.tools.find(function (y) { return y.id === t.getAttribute('data-id'); });
      x.who = t.value; touch(s);
      var row = t.closest('.tool-row'); row.classList.toggle('claimed', !!t.value.trim());
      var c = app.querySelector('.card .chip.lime'); if (c) c.textContent = s.tools.filter(function (y) { return y.who.trim(); }).length + ' of ' + s.tools.length + ' claimed';
    },
    wall: function (t) { var s = getStop(route.id); s.wall[t.getAttribute('data-k')] = t.value; touch(s); refreshHang(s); },
    piecef: function (t) { var s = getStop(route.id), p = s.pieces.find(function (x) { return x.id === t.getAttribute('data-id'); }); p[t.getAttribute('data-k')] = t.value; touch(s); refreshHang(s); },
    signname: function (t) { var s = getStop(route.id); s.signName = t.value; touch(s); updateDone(s); },
    sendto: function (t) { var s = getStop(route.id); if (s.sendVia === 'text') s.contactPhone = t.value; else s.contactEmail = t.value; touch(s); },
    me: function (t) { db.me = t.value.trim(); save(); },
    noop: function () {}
  };
  var CHS = {
    import: function (t) { if (t.files[0]) importFile(t.files[0]); t.value = ''; },
    jump: function (t) { if (/^\d{4}-\d{2}-\d{2}$/.test(t.value)) go('#/day/' + t.value); },
    'piece-photo': function (t) {
      var s = getStop(route.id), p = s.pieces.find(function (x) { return x.id === t.getAttribute('data-id'); });
      addFiles(t.files).then(function (ids) { p.photos = p.photos.concat(ids); touch(s); render(true); if (ids.length) toast('Condition photo saved'); });
    },
    'after-photo': function (t) {
      var s = getStop(route.id);
      addFiles(t.files).then(function (ids) { s.afterPhotos = s.afterPhotos.concat(ids); touch(s); render(true); });
    }
  };
  app.addEventListener('click', function (e) {
    var t = e.target.closest('[data-act]'); if (!t || !app.contains(t)) return;
    var fn = ACTS[t.getAttribute('data-act')]; if (!fn) return;
    if (t.tagName === 'A' && t.getAttribute('href') === '#') e.preventDefault();
    fn(t, e);
  });
  app.addEventListener('input', function (e) { var t = e.target.closest('[data-in]'); if (t && INS[t.getAttribute('data-in')]) INS[t.getAttribute('data-in')](t, e); });
  app.addEventListener('change', function (e) { var t = e.target.closest('[data-ch]'); if (t && CHS[t.getAttribute('data-ch')]) CHS[t.getAttribute('data-ch')](t, e); });
  app.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'new-tool') { e.preventDefault(); ACTS['add-tool'](); } });

  window.addEventListener('online', function () {
    var waiting = db.stops.some(function (s) { return s.pending && s.pending.length; });
    render(true);
    if (waiting) toast('Back online — a PDF copy is ready to send');
  });
  window.addEventListener('offline', function () { render(true); toast('Offline — everything keeps saving on this phone'); });

  /* ---------- Start ---------- */
  load();
  render(false);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
})();
