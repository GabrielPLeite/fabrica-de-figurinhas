// Fábrica de Figurinhas: guarda o app pra abrir offline e recebe vídeos do menu Compartilhar.
const APP='app-v3';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','lib/webp/encode.js','lib/webp/webp_enc.js','lib/webp/webp_enc.wasm','lib/mp4/mp4-muxer.mjs'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(APP).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==APP&&k!=='shared').map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  const url=new URL(e.request.url);
  if(e.request.method==='POST' && url.pathname.endsWith('/share')){
    e.respondWith((async()=>{
      const form=await e.request.formData();
      const f=form.getAll('media').find(x=>x instanceof File);
      if(f){
        const c=await caches.open('shared');
        await c.put(new URL('shared-file',self.registration.scope).href,new Response(f,{headers:{'content-type':f.type||'video/mp4','x-name':encodeURIComponent(f.name||'video.mp4')}}));
      }
      if(!f){
        const link=[form.get('url'),form.get('text'),form.get('title')].filter(Boolean).join(' ');
        return Response.redirect(new URL('./?link='+encodeURIComponent(link),self.registration.scope).href,303);
      }
      return Response.redirect(new URL('./?shared=1',self.registration.scope).href,303);
    })());
    return;
  }
  if(e.request.method!=='GET'||url.origin!==location.origin) return;
  e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(APP).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request)));
});
