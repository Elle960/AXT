const CACHE='axt-v542-offline-complete';
const FILES=['./', './index.html', './manifest.webmanifest', './assets/dt-1-1.jpg', './assets/dt-1-2.jpg', './assets/dt-2-1.jpg', './assets/dt-2-2.jpg', './assets/dt-3-1.jpg', './assets/dt-3-2.jpg', './assets/dt-4-1.jpg', './assets/dt-4-2.jpg', './assets/memory-1.jpg', './assets/memory-2.jpg'];
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith('axt-')&&key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 if(event.request.method!=='GET')return;
 event.respondWith(caches.match(event.request).then(cached=>cached||fetch(event.request).then(response=>{
  if(response&&response.ok&&new URL(event.request.url).origin===self.location.origin){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(event.request,copy));}
  return response;
 }).catch(()=>{
  if(event.request.mode==='navigate')return caches.match('./index.html');
  return new Response('Offline – Ressource nicht verfügbar.',{status:503,statusText:'Offline'});
 })));
});
