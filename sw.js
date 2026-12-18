// Offline-Unterstützung: immer zuerst die neueste Version aus dem Netz holen
// (am HTTP-Zwischenspeicher vorbei), bei Funkloch die gespeicherte Kopie nehmen.
const C='provi-v4';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.json','apple-touch-icon.png','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 const req=e.request.mode==='navigate'||e.request.url.endsWith('.html')||e.request.url.endsWith('/')?new Request(e.request.url,{cache:'no-store'}):e.request;
 e.respondWith(fetch(req).then(r=>{const k=r.clone();caches.open(C).then(c=>c.put(e.request,k));return r}).catch(()=>caches.match(e.request)))});
