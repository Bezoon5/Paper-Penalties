/* Paper Penalties: offline support.
   The page is fetched fresh whenever there's a connection (so updates arrive straight away),
   and the last copy is used when there isn't. Fonts, icons and the two-phone library are kept once seen.
   Bump CACHE with each release. */
const CACHE='paperpen-v1.1';
const CORE=['./','./index.html','./manifest.webmanifest','./icons/icon.svg','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>Promise.all(CORE.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
function fresh(req,ms){return new Promise((ok,no)=>{const t=setTimeout(()=>no(new Error('slow')),ms);
  fetch(req).then(r=>{clearTimeout(t);ok(r)},err=>{clearTimeout(t);no(err)})})}
self.addEventListener('fetch',e=>{const req=e.request;if(req.method!=='GET')return;const url=new URL(req.url);
  // the update check always goes to the network
  if(url.origin===location.origin&&/version\.json$/.test(url.pathname))return;
  // older versions kept under versions/: straight from the network, saved copy if offline
  if(url.origin===location.origin&&url.pathname.includes('/versions/')){
    e.respondWith(fetch(req).then(r=>{if(r.ok){const c=r.clone();caches.open(CACHE).then(k=>k.put(req,c))}return r}).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||Response.error())));return}
  // the game page: network first (4 s), else the saved copy
  if(req.mode==='navigate'||(url.origin===location.origin&&/\/(index\.html)?$/.test(url.pathname))){
    e.respondWith(fresh(req,4000).then(r=>{if(r&&r.ok&&url.origin===location.origin){const c=r.clone();caches.open(CACHE).then(k=>k.put('./index.html',c))}return r})
      .catch(()=>caches.match('./index.html').then(r=>r||caches.match('./')).then(r=>r||Response.error())));return}
  // fonts, icons, PeerJS and anything else from this site: saved copy first, refreshed in the background
  if(url.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname)||url.hostname==='cdn.jsdelivr.net'){
    e.respondWith(caches.match(req).then(hit=>{const net=fetch(req).then(r=>{if(r&&(r.ok||r.type==='opaque')){const c=r.clone();caches.open(CACHE).then(k=>k.put(req,c))}return r}).catch(()=>hit);return hit||net}))}});
