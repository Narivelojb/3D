const CACHE='fusion5-shell-v1';
self.addEventListener('install',e=>{ e.waitUntil(caches.open(CACHE).then(c=>c.addAll(['./','./index.html','./manifest.json','./icon.png','./icon-192.png','./icon-512.png']))); self.skipWaiting(); });
self.addEventListener('activate',e=>{ e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch',e=>{ if(e.request.url.includes('/releve/')||e.request.url.includes('/stock/')||e.request.url.includes('/maintenance/')||e.request.url.includes('/PMS/')||e.request.url.includes('/sonde/')) return; e.respondWith(fetch(e.request).catch(()=>caches.match(e.request))); });
