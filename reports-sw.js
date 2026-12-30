// Only for the owner of My Post: tells when a new report comes.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('New report in My Post',{body:'Tap to open and check it.',icon:'mypost-192.png',badge:'badge.png',tag:'report',renotify:true})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil((async()=>{const a=await self.clients.matchAll({type:'window'}),c=a.find(x=>x.url.startsWith(self.registration.scope));return c?c.focus():self.clients.openWindow(self.registration.scope)})())});
