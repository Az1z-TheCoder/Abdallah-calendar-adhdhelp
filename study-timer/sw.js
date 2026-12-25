var V='study-timer-bf6602c216',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(V).then(function(c){return c.addAll(F.map(function(f){return new Request(f,{cache:'reload'})}))}).then(function(){return self.skipWaiting()}))});
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(n){return n.indexOf('study-timer-')===0&&n!==V}).map(function(n){return caches.delete(n)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener('fetch',function(e){
  if(e.request.method!=='GET')return;
  e.respondWith(caches.open(V).then(function(c){return c.match(e.request.mode==='navigate'?'./':e.request,{ignoreSearch:true})}).then(function(r){return r||fetch(e.request).then(function(n){if(n.ok&&e.request.url.indexOf(self.registration.scope)===0){var k=n.clone();caches.open(V).then(function(c){c.put(e.request.mode==='navigate'?'./':e.request,k)})}return n})}));
});
