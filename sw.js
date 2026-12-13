/* 원준이의 매일 루틴 — 오프라인에서도 열리게 하는 아주 가벼운 서비스워커.
   화면(index.html)은 항상 네트워크를 먼저 확인해 늘 최신 버전이 뜨고,
   인터넷이 없을 때만 마지막으로 저장해 둔 화면을 보여 줍니다. */
var CACHE = 'wonjun-routine-v2-0-0';

self.addEventListener('install', function (e) {
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil((async function () {
    try {
      var keys = await caches.keys();
      await Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    } catch (err) {}
    try { await self.clients.claim(); } catch (err) {}
  })());
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== location.origin) return;   /* 포켓몬 그림·날씨는 그냥 네트워크로 */

  if (req.mode === 'navigate') {
    e.respondWith((async function () {
      try {
        var res = await fetch(req, { cache: 'no-store' });
        if (res && res.ok) {
          var c = await caches.open(CACHE);
          try { await c.put('./index.html', res.clone()); } catch (err) {}
        }
        return res;
      } catch (err) {
        var c2 = await caches.open(CACHE);
        var hit = await c2.match('./index.html');
        if (hit) return hit;
        throw err;
      }
    })());
    return;
  }

  /* 정적 파일(아이콘·영상·매니페스트)은 캐시 우선 */
  e.respondWith((async function () {
    var c = await caches.open(CACHE);
    var hit = await c.match(req);
    if (hit) return hit;
    var res = await fetch(req);
    if (res && res.ok) { try { await c.put(req, res.clone()); } catch (err) {} }
    return res;
  })());
});
