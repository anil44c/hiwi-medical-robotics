/* Only the published demo files are stored, by explicit request.
   Editor data, credentials and calls to other origins never enter the cache. */
const PACK='sparc-demo-offline-v1';
const base=new URL(self.registration.scope);
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
  const request=event.request,u=new URL(request.url);
  if(u.origin!==base.origin||!u.pathname.startsWith(base.pathname)||request.method!=='GET'||request.headers.has('X-Station-Download')||request.headers.has('authorization'))return;
  event.respondWith(deliver(request,u));
});
async function deliver(request,u){
  if(u.pathname===base.pathname)u.pathname+='index.html';
  const video=u.pathname.endsWith('.mp4');
  const stored=()=>caches.match(u,{cacheName:PACK,ignoreSearch:!video});
  if(!video){
    try{
      const response=await fetch(request);
      if(response.status<500)return response;
      return (await stored())||response;
    }catch{ return (await stored())||Response.error() }
  }
  const cached=await stored();
  if(!cached)return fetch(request);
  const range=request.headers.get('range');
  if(!range)return cached;
  const blob=await cached.blob(),size=blob.size;
  const parts=/^bytes=(\d*)-(\d*)$/.exec(range);
  const invalid=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
  if(!parts||(!parts[1]&&!parts[2]))return invalid();
  const start=parts[1]?+parts[1]:Math.max(0,size-Number(parts[2]));
  const end=parts[1]&&parts[2]?Math.min(+parts[2],size-1):size-1;
  if(start>end||start>=size)return invalid();
  return new Response(blob.slice(start,end+1),{status:206,headers:{
    'Accept-Ranges':'bytes','Content-Type':'video/mp4',
    'Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size
  }});
}
