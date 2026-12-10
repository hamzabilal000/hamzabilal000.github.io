const CACHE='bhabhi-thulla-v7';
const CORE=['./','./index.html','./manifest.webmanifest','./privacy-policy.html','./icon-192.png','./icon-512.png','./icon-maskable-512.png','./apple-touch-icon.png','./fonts/mukta-latin-400-normal.woff2','./fonts/mukta-latin-600-normal.woff2','./fonts/mukta-latin-800-normal.woff2','./fonts/yatra-one-latin-400-normal.woff2','./fonts/noto-nastaliq-urdu-arabic-400-normal.woff2','./fonts/noto-nastaliq-urdu-arabic-600-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    if(res&&(res.ok||res.type==='opaque')){const copy=res.clone();caches.open(CACHE).then(c=>c.put(e.request,copy))}
    return res;
  }).catch(()=>e.request.mode==='navigate'?caches.match('./index.html'):undefined)));
});
