// Recebe os lembretes dos questionarios e mostra-os no telemovel.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch{}e.waitUntil(self.registration.showNotification(d.t||'GD Sesimbra',{body:d.c||'Tens um questionário por preencher.',icon:'icone-192.png',badge:'icone-192.png',lang:'pt-PT',tag:d.k||d.q||'aviso',data:{u:/^#[a-z0-9-]*$/.test(d.u||'')?d.u:''}}))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(async c=>{const u='./'+(e.notification.data?.u||'');if(!c.length)return self.clients.openWindow(u);if(u!='./')try{await c[0].navigate(new URL(u,self.registration.scope).href)}catch{}return c[0].focus()}))});
