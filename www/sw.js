/* Para Todos service worker. Bump VERSION on every release. */
const VERSION='pt-v11',CORE=VERSION+'-core',FONTS='pt-fonts';
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-180.png','./icon-192.png','./icon-512.png','./privacy.html'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CORE).then(c=>c.addAll(ASSETS)))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k!==CORE&&k!==FONTS)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message',e=>{if(e.data==='SKIP_WAITING')self.skipWaiting()});
const isFont=u=>u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com';
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(r.headers.has('range'))return; /* let the browser handle audio/video range requests */
  /* page: network first so updates show up, cached copy when offline */
  if(r.mode==='navigate'){
    e.respondWith(fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(CORE).then(x=>x.put(r,c))}return n}).catch(()=>caches.match(r,{ignoreSearch:true}).then(h=>h||caches.match('./index.html'))));
    return;
  }
  /* fonts: stale-while-revalidate so they work offline after first visit */
  if(isFont(u)){
    e.respondWith(caches.open(FONTS).then(async c=>{const hit=await c.match(r);const net=fetch(r).then(n=>{if(n.ok||n.type==='opaque')c.put(r,n.clone());return n}).catch(()=>hit);return hit||net}));
    return;
  }
  /* same-origin files: cache first, refresh in background */
  if(u.origin===location.origin){
    e.respondWith(caches.match(r).then(hit=>{const net=fetch(r).then(n=>{if(n.ok){const c=n.clone();caches.open(CORE).then(x=>x.put(r,c))}return n}).catch(()=>hit);return hit||net}));
  }
});
