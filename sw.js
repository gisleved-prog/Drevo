// приложение открывается и при плохой связи; новая версия берётся сразу, как только есть сеть
const C='drevo-1';
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(['./','leaf1.webp','icon192.png'])).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const put=r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(C).then(x=>x.put(e.request,c)))}return r};
 e.respondWith(u.pathname.endsWith('.webp')||u.pathname.endsWith('.png')?caches.match(e.request).then(r=>r||fetch(e.request).then(put)):fetch(e.request).then(put).catch(()=>caches.match(e.request).then(r=>r||caches.match('./'))))});
