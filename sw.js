
const prefix='m60:'+self.registration.scope+':',name=prefix+'1797330389868'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["192.png","512.png","app.webmanifest","drag-measure-DppKRXbP.js","index-6tQjPR1y.css","index-Cpe_OqWD.js","index.html","layout-fetched-CIxcb7UG.js","measure-CeBkUZnY.js","rolldown-runtime-Dl_DZoUm.js"])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(name).then(async c=>(await c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreVary:true}))||fetch(e.request)))}
