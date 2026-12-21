const C='pokerclock-v10',F=['./','index.html','fonts/barlow-condensed-500.woff2','fonts/barlow-condensed-600.woff2','fonts/barlow-condensed-700.woff2','fonts/instrument-serif-400.woff2','fonts/instrument-serif-400-italic.woff2','fonts/inter-400-700.woff2','sounds/shuffle-up.mp3','firebase-config.js','vendor/firebase-app-compat.js','vendor/firebase-auth-compat.js','vendor/firebase-database-compat.js','manifest.webmanifest','app-192.png','app-512.png','app-mask-512.png','apple-touch-icon.png','tab-16.png','tab-32.png','tab-64.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// Network first, always revalidating with the server so a new version shows up at once; the cache is only for offline use.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  if(u.pathname.endsWith('version.json'))return;
  e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
