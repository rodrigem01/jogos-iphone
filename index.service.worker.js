// guarda os jogos no aparelho para abrir sem internet. Troque V a cada versão nova.
const V="jogos-2",GRANDES=/\.(wasm|pck)$/;
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==V)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!=="GET"||new URL(q.url).origin!==location.origin)return;e.respondWith((async()=>{const c=await caches.open(V);
if(GRANDES.test(new URL(q.url).pathname)){const g=await c.match(q);if(g)return g}
try{const r=await fetch(q);if(r.status===200)e.waitUntil(c.put(q,r.clone()).catch(()=>{}));return r}catch(x){const g=await c.match(q,{ignoreSearch:true});if(g)return g;throw x}})())});
