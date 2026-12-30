// Recebe os lembretes dos questionarios e mostra-os no telemovel.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.t||'GD Sesimbra',{body:d.c||'Tens um questionário por preencher.',icon:'icone-192.png',badge:'icone-192.png',lang:'pt-PT',tag:d.q||'aviso'}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(c=>c.length?c[0].focus():self.clients.openWindow('./')))});
