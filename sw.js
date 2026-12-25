const key='grammar-307-text-v7'
const paths=['./index.html','./manifest.webmanifest','./icon.svg']
self.oninstall=e=>e.waitUntil((async()=>{
 const cache=await caches.open(key)
 for(const path of paths){
 const res=await fetch(path+'?build='+key,{cache:'reload'})
 if(!res.ok || (path.endsWith('html')&&!(await res.clone().text()).includes('value=number')))throw Error('Incomplete update')
 await cache.put(path,res)
 }
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const n of await caches.keys())if(n.startsWith('grammar-307-')&&n!==key)await caches.delete(n)
})())
self.onfetch=e=>{
 const url=new URL(e.request.url)
 if(url.origin!==location.origin||e.request.method!=='GET')return
 const path=e.request.mode==='navigate'?'./index.html':e.request
 e.respondWith(caches.open(key).then(c=>c.match(path,{ignoreSearch:true})).then(r=>r||fetch(e.request)))
}
