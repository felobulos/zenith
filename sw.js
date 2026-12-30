// Opens the newest page when there is internet, and the saved one when there is none
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!=='GET'||q.headers.get('x-page'))return;if(q.mode==='navigate')return e.respondWith((async()=>{const s=await(await caches.open('zenith-page')).match('./');if(!s)return fetch(q);const n=fetch(q).then(r=>r.ok?r:s.clone()).catch(()=>s.clone());return Promise.race([n,new Promise(y=>setTimeout(()=>y(s.clone()),navigator.onLine===false?300:12000))])})());
 e.respondWith((async()=>(await(await caches.open('zenith-page')).match(q,{ignoreVary:true}))||fetch(q))())});
