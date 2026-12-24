const C='chinatown-v1',A=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  const put=res=>{if(res.ok||res.type==='opaque'){const x=res.clone();caches.open(C).then(c=>c.put(r,x))}return res};
  e.respondWith(new URL(r.url).origin===location.origin
    ?fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true}))
    :caches.match(r).then(h=>h||fetch(r).then(put)))});
