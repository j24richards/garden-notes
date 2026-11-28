// Offline copy of Garden Notes. Bump the version when the file list changes.
// Site files: fetched fresh first, saved copy if offline or slow (4 s).
// Firebase library files from gstatic: saved copy first (they never change for a version).
// Your saved data talks to Google's servers directly and is never cached here.
var CACHE = 'garden-shell-v2';
var FILES = ['./', 'index.html', 'data.js', 'fb.js', 'firebase-config.js', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(function (c) { return Promise.all(FILES.map(function (f) { return c.add(f).catch(function () {}); })); }));
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k.indexOf('garden-shell-') === 0 && k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
function networkFirst(req) {
  return new Promise(function (resolve) {
    var done = false;
    var t = setTimeout(function () { caches.match(req, { ignoreSearch: true }).then(function (h) { if (h && !done) { done = true; resolve(h); } }); }, 4000);
    fetch(req).then(function (res) {
      clearTimeout(t);
      if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
      if (!done) { done = true; resolve(res); }
    }).catch(function () {
      clearTimeout(t);
      caches.match(req, { ignoreSearch: true }).then(function (h) { if (!done) { done = true; resolve(h || caches.match('index.html')); } });
    });
  });
}
self.addEventListener('fetch', function (e) {
  var req = e.request; if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin === self.location.origin) { e.respondWith(networkFirst(req)); return; }
  if (url.hostname === 'www.gstatic.com' && url.pathname.indexOf('/firebasejs/') === 0) {
    e.respondWith(caches.match(req).then(function (h) {
      return h || fetch(req).then(function (res) { if (res && res.ok) { var copy = res.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); } return res; });
    }));
  }
});
