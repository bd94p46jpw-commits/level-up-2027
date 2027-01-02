// Con conexión carga la última versión publicada; sin conexión, la guardada.
const CACHE='level-up-2027-v10';
const FILES=['./','./index.html','./gym.js','./cuerpo.webp','./ex-talon.webp','./ex-press-smith.webp','./ex-remo-smith.webp','./ex-laterales.webp','./ex-curl.webp','./ex-martillo.webp','./ex-triceps.webp','./ex-rumano.webp','./ex-hip-thrust.webp','./ex-prensa-una.webp','./ex-femoral.webp','./ex-aduccion.webp','./ex-abduccion.webp','./ex-prensa-horizontal.webp','./ex-extension.webp','./ex-patada.webp','./ex-piernas.webp','./ex-bicicleta.webp','./ex-plancha-alta.webp','./ex-plancha-lateral.webp','./exercises.js','./manifest.webmanifest','./icon-192.png','./icon-512.png','./montana.webp','./personaje-0.webp','./personaje-1.webp','./personaje-2.webp','./personaje-3.webp','./personaje-4.webp','./personaje-5.webp','./personaje-6.webp'];
self.addEventListener('install',event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('level-up-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const req=event.request;
 if(req.method!=='GET'||new URL(req.url).origin!==self.location.origin)return;
 event.respondWith(fetch(req.url,{cache:'no-cache'}).then(res=>{
  if(res.ok){const copy=res.clone();event.waitUntil(caches.open(CACHE).then(c=>c.put(req,copy)))}
  return res;
 }).catch(()=>caches.match(req).then(hit=>hit||caches.match('./index.html'))));
});
