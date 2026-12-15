
const prefix='m60:'+self.registration.scope+':',name=prefix+'v8-1797349173994'
const assets=["192.png","512.png","app.webmanifest","drag-measure-l1jDTlps.js","index-Cp4Z1c46.css","index-jKzrb3r8.js","index.html","layout-fetched-CCpnVaEn.js","measure-D6X7VvGa.js","rolldown-runtime-Dl_DZoUm.js"]
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(name)
 await c.addAll(assets.map(f=>new Request(f,{cache:'reload'})))
 const html=await (await c.match('index.html')).text()
 if(!assets.filter(f=>/^index-/.test(f)).every(f=>html.includes(f))){
   await caches.delete(name)
   throw Error('Inconsistent release')
 }
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 const old=(await caches.keys()).filter(k=>k.startsWith(prefix)&&k!==name)
 await clients.claim()
 if(!old.length)return
 const tabs=await clients.matchAll({type:'window'})
 await Promise.allSettled(tabs.filter(tab=>tab.url.startsWith(self.registration.scope)).map(async tab=>{
   // Older releases cannot acknowledge an update and must be navigated once.
   const channel=new MessageChannel()
   const ack=new Promise(resolve=>{
     const timer=setTimeout(()=>resolve(false),1800)
     channel.port1.onmessage=()=>{clearTimeout(timer);resolve(true)}
   })
   tab.postMessage('release',[channel.port2])
   if(!await ack) void tab.navigate(tab.url).catch(()=>{})
 }))
 await Promise.all(old.map(k=>caches.delete(k)))
})())
self.onfetch=e=>{
 const req=e.request
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
 e.respondWith((async()=>{
   const c=await caches.open(name)
   const cached=await c.match(req.mode==='navigate'?'index.html':req,{ignoreVary:true})
   return cached||fetch(req)
 })())
}

