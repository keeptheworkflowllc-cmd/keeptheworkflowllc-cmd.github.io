/* KTW Invoice service worker — offline after first load. Bump VERSION on release. */
const VERSION='ktw-invoice-v4';
const CORE=['.','index.html','style.css','app.js','manifest.json','icon.svg',
 'icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(
  caches.open(VERSION).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(
  caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k))))
  .then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;
  if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
  if(req.mode==='navigate'){ /* network-first so updates land, cache fallback offline */
    e.respondWith(fetch(req).then(r=>{const c=r.clone();
      caches.open(VERSION).then(x=>x.put('index.html',c));return r})
      .catch(()=>caches.match('index.html')));
    return;}
  /* stale-while-revalidate for static assets */
  e.respondWith(caches.match(req).then(hit=>{
    const net=fetch(req).then(r=>{if(r.ok){const c=r.clone();
      caches.open(VERSION).then(x=>x.put(req,c))}return r}).catch(()=>hit);
    return hit||net;}));
});
