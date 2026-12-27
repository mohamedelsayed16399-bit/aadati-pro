/* عاداتي — service worker: يعمل أوفلاين، يحدّث نفسه، وبيوصّل التذكير اليومي */
const CACHE = 'aadati-pro-v6-67057dd1';
const PREFIX = 'aadati-pro-';
const META = 'aadati-meta';
const LEGACY = ['aadati-v3.17.14'];
function isOwnCache(k) { return (k.startsWith(PREFIX) || LEGACY.indexOf(k) !== -1) && k !== CACHE; }
const ASSETS = [
  './',
  './index.html',
  './css/styles.css',
  './js/bundle.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(isOwnCache).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put('./index.html', copy)).catch(() => {});
        return res;
      }).catch(() => caches.match('./index.html').then(r => r || caches.match('./')))
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(hit => {
      if (hit) {
        // refresh in background
        fetch(req).then(res => {
          if (res && res.ok) caches.open(CACHE).then(c => c.put(req, res)).catch(() => {});
        }).catch(() => {});
        return hit;
      }
      return fetch(req).then(res => {
        if (res && res.ok && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => new Response('offline', { status: 504, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }));
    })
  );
});

/* ============================================================
   التذكير اليومي
   الصفحة بتكتب صورة صغيرة (الوقت + الفاضل + النص) في كاش اسمه
   aadati-meta، والـ worker ده بيقراها ويبعت الإشعار — حتى لو
   التطبيق مقفول (على كروم أندرويد بعد التثبيت، عبر Periodic Sync).
   ============================================================ */
function pad2(n) { return n < 10 ? '0' + n : '' + n; }
function todayKey(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
function reminderUrl() { return new URL('./__reminder', self.registration.scope).href; }

function inQuiet(snap, hhmm) {
  if (!snap || !snap.quiet) return false;
  const from = snap.quietFrom || '23:00';
  const to = snap.quietTo || '07:00';
  if (from === to) return false;
  return from < to ? (hhmm >= from && hhmm < to) : (hhmm >= from || hhmm < to);
}

function readSnapshot() {
  return caches.open(META).then(c => c.match(reminderUrl()))
    .then(r => (r ? r.json() : null))
    .catch(() => null);
}

function writeSnapshot(snap) {
  return caches.open(META)
    .then(c => c.put(reminderUrl(), new Response(JSON.stringify(snap), { headers: { 'Content-Type': 'application/json' } })))
    .catch(() => {});
}

async function dailyReminder() {
  const snap = await readSnapshot();
  if (!snap || !snap.on) return null;
  const now = new Date();
  const key = todayKey(now);
  const hhmm = pad2(now.getHours()) + ':' + pad2(now.getMinutes());
  if (snap.lastShown === key) return null;            // اتبعت النهارده خلاص
  if (snap.time && hhmm < snap.time) return null;     // لسه قبل الميعاد
  if (inQuiet(snap, hhmm)) return null;               // ساعات هادية
  if (!snap.pending) return null;                     // مفيش فاضل — مش بنبه
  await self.registration.showNotification(snap.title || 'عاداتي — تذكير', {
    body: snap.body || ('فاضل ' + snap.pending + ' عادة النهارده. ابدأ بواحدة 💪'),
    icon: './icons/icon-192.png',
    badge: './icons/icon-192.png',
    tag: 'aadati-daily',
    renotify: true,
    lang: 'ar',
    dir: 'rtl',
    data: { url: './index.html#/today' }
  });
  snap.lastShown = key;
  await writeSnapshot(snap);
  return key;
}

self.addEventListener('periodicsync', event => {
  if (event.tag === 'aadati-daily') event.waitUntil(dailyReminder());
});

// لو المتصفح شغّل الـ worker لأي سبب تاني، برضه بنجرّب التذكير
self.addEventListener('sync', event => {
  if (event.tag === 'aadati-daily') event.waitUntil(dailyReminder());
});

self.addEventListener('message', event => {
  const data = event.data || {};
  if (data.type === 'check-reminder') event.waitUntil(dailyReminder());
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  const target = (event.notification.data && event.notification.data.url) || './index.html#/today';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
      for (let i = 0; i < list.length; i++) {
        const c = list[i];
        if (c.url.indexOf(self.registration.scope) === 0 && 'focus' in c) return c.focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(target);
    })
  );
});
