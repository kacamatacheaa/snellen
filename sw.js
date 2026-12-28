// Online: selalu ambil versi terbaru. Offline: pakai salinan tersimpan.
// Hanya menyentuh cache 'snellen-', karena domain ini dipakai aplikasi lain juga.
const C='snellen-v2',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('snellen-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const q=e.request;
 if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 e.respondWith(fetch(q).then(r=>{if(r.ok){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(q,k)))}return r})
  .catch(()=>caches.open(C).then(c=>c.match(q,{ignoreSearch:true})).then(r=>r||Response.error())));
});
