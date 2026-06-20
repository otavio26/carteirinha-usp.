const CACHE="ecard-v2";

self.addEventListener("install",e=>{
 e.waitUntil(
  caches.open(CACHE).then(c=>c.addAll([
   "./",
   "index.html",
   "manifest.json",
   "assets/usp.png",
   "assets/foto.jpg",
   "assets/qr.png",
   "assets/icon.png"
  ]))
 );
 self.skipWaiting();
});

self.addEventListener("activate",e=>{
 e.waitUntil(clients.claim());
});

self.addEventListener("fetch",e=>{
 e.respondWith(
  caches.match(e.request).then(r=>r || fetch(e.request))
 );
});
