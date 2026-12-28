const V='centre-v1',SDK='https://www.gstatic.com/firebasejs/12.19.0/';
const FICHIERS=['./','index.html','config.js','manifest.webmanifest','icon-192.png','icon-512.png',SDK+'firebase-app.js',SDK+'firebase-auth.js',SDK+'firebase-firestore.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FICHIERS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=e.request.url;if(e.request.method!=='GET'||!(u.startsWith(self.location.origin)||u.startsWith(SDK)))return;
const cache=caches.open(V),reseau=fetch(e.request,{cache:'no-cache'}).then(async r=>{if(r.ok)await (await cache).put(e.request,r.clone());return r});
e.waitUntil(reseau.catch(()=>{}));
e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(h=>h||reseau))});
