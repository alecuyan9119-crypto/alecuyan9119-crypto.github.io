/* The One Bodrum: bir kez açılan sayfa bağlantı yavaşken ya da yokken de açılır. Sürüm değişince eski kayıt silinir. Videolar kaydedilmez. */
const AD = 'tob-24';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('tob-') && x !== AD).map(x => caches.delete(x)))).then(() => clients.claim())));
const sakla = (istek, y) => { if (y && y.status === 200 && y.type === 'basic') { const k = y.clone(); caches.open(AD).then(c => c.put(istek, k)).catch(() => {}); } return y; };
// sayfanın kendi yüklediği dosyalar (site bunları gönderir)
self.addEventListener('message', e => { if (!Array.isArray(e.data)) return; e.waitUntil(caches.open(AD).then(c => Promise.all(e.data.filter(u => u.startsWith(location.origin) && !u.includes('/video/') && !/\.(mp4|webm|mov)/.test(u)).map(async u => { try { if (!await c.match(u)) await c.add(u); } catch (_) {} })))); });
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== location.origin || r.headers.has('range') || r.destination === 'video' || /\.(mp4|webm|mov)$/.test(u.pathname)) return;
  if (r.mode === 'navigate') { // önce internet; 4 sn'de gelmezse kayıtlı sayfa
    e.respondWith((async () => {
      const kayitli = () => caches.open(AD).then(c => c.match(r, { ignoreSearch: true }));
      const ag = fetch(r).then(y => sakla(r, y)); ag.catch(() => {});
      const ilk = await Promise.race([ag.catch(() => null), new Promise(s => setTimeout(s, 4000, null))]);
      return ilk || await kayitli() || ag;
    })()); return;
  }
  e.respondWith(caches.open(AD).then(c => c.match(r)).then(k => k || fetch(r).then(y => sakla(r, y))));
});
