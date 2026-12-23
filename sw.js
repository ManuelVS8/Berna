/* Service worker de Berna Díaz: permite instalar la app y abrirla aunque falle la red.
   Las páginas se piden siempre primero a internet (así ves los cambios al momento);
   la copia guardada solo se usa si no hay conexión. Los datos de las citas van por Firebase, no por aquí. */
const CACHE='berna-app-4';
const PRE=['./index.html','./admin.html','./img/logo.png','./img/icon-192.png','./img/admin-192.png'];
const HOSTS=['www.gstatic.com','fonts.googleapis.com','fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(PRE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('berna-app-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET')return;
  if(u.searchParams.has('chk')||u.pathname.endsWith('.pdf'))return; // comprobar versión y la guía: siempre a la red
  const mine=u.origin===location.origin;
  if(!mine&&!(HOSTS.includes(u.hostname)&&(u.pathname.startsWith('/firebasejs/')||u.hostname!=='www.gstatic.com')))return;
  if(r.mode==='navigate'||(mine&&u.pathname.endsWith('.html'))){
    e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
    return;
  }
  e.respondWith(caches.match(r).then(m=>{
    const net=fetch(r).then(res=>{if(res&&(res.ok||res.type==='opaque')){const cp=res.clone();caches.open(CACHE).then(c=>c.put(r,cp))}return res}).catch(()=>m);
    return m||net;
  }));
});
