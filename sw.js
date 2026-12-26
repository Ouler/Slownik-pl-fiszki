// Trzyma całą aplikację w telefonie, żeby działała bez internetu. Nowa wersja pliku = nowy numer niżej.
const V='fiszki-0d61664837',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png','icon-maska.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('fiszki-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  const nav=e.request.mode==='navigate';
  e.respondWith(caches.match(nav?'./':e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
