// Always tries the internet first, so a new upload shows immediately.
const C='my-post-v38',FILES=['./','index.html','manifest.json','people-192.png','people-512.png','group.jpg','abode-card.jpg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('my-post-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const x=r.clone();caches.open(C).then(c=>c.put(u.pathname,x))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||Response.error())))});
// Alert from the helper. It carries no post text.
self.addEventListener('push',e=>e.waitUntil((async()=>{
  const seen=(await self.clients.matchAll({type:'window'})).some(c=>c.visibilityState==='visible');
  const o={body:'Tap to open and read it.',icon:'people-192.png',badge:'badge.png',tag:'my-post',renotify:!seen,silent:seen};
  if(!seen)o.vibrate=[200,100,200];
  await self.registration.showNotification('You have a new post',o)})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{
  const all=await self.clients.matchAll({type:'window',includeUncontrolled:true}),c=all.find(x=>x.url.startsWith(self.registration.scope));
  if(c){c.postMessage('note');return c.focus()}return self.clients.openWindow(self.registration.scope+'?n=1')})())});
