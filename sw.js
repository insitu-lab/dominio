// DOMÍNIO: network-first navigation; never cache large game resources.
const CACHE='dominio-shell-v1';
const ROOT=self.registration.scope;
self.addEventListener('install',event=>{event.waitUntil(self.skipWaiting())});
self.addEventListener('activate',event=>{event.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('dominio-shell-')&&k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url);
 if(req.method!=='GET'||!u.href.startsWith(ROOT)||u.searchParams.has('buildcheck')||u.searchParams.has('refresh'))return;
 if(req.mode!=='navigate')return;
 event.respondWith((async()=>{try{const res=await fetch(req,{cache:'no-store'});if(res.ok){const cache=await caches.open(CACHE);await cache.put(new URL('index.html',ROOT).href,res.clone())}return res}catch(e){return (await caches.match(new URL('index.html',ROOT).href))||new Response('DOMÍNIO precisa de conexão para carregar os recursos.',{status:503,headers:{'Content-Type':'text/plain; charset=utf-8'}})}})());
});
