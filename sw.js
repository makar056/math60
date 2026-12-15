
const prefix='m60:'+self.registration.scope+':',name=prefix+'1797316054561'
self.oninstall=e=>e.waitUntil(caches.open(name).then(c=>c.addAll(["192.png","512.png","app.webmanifest","drag-measure-DACC6gA_.js","index-ihHL1hYF.css","index-NULD2L4_.js","index.html","layout-fetched-D-EfrwVi.js","measure-DDKIj8Gl.js","rolldown-runtime-Dl_DZoUm.js"])))
self.onactivate=e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(prefix)&&k!==name).map(k=>caches.delete(k)))).then(()=>clients.claim()))
self.onfetch=e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(name).then(async c=>(await c.match(e.request.mode==='navigate'?'index.html':e.request,{ignoreVary:true}))||fetch(e.request)))}
