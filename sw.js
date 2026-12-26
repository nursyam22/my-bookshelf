const C='mybookshelf-v3';
const F=['./','./index.html','./manifest.json','./icon-180.png','./icon-192.png','./icon-512.png','./fonts/caveat-latin-500-normal.woff2','./fonts/caveat-latin-700-normal.woff2','./fonts/lora-latin-400-normal.woff2','./fonts/lora-latin-400-italic.woff2','./fonts/lora-latin-600-normal.woff2','./fonts/special-elite-latin-400-normal.woff2','./fonts/patrick-hand-latin-400-normal.woff2','./fonts/tinos-latin-400-normal.woff2','./fonts/tinos-latin-700-normal.woff2','./fonts/arimo-latin-400-normal.woff2','./fonts/arimo-latin-700-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 if(u.pathname.includes('/fonts/')){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(C).then(c=>c.put(e.request,cp));return n})));return}
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('./index.html'))))});
