/* 앱 파일은 기기에 저장해 둔 것을 바로 보여주고(즉시 실행), 뒤에서 최신 파일로 갱신.
   Firebase 라이브러리(버전 고정 주소)도 한 번 받으면 기기에서 바로 읽음. Firebase 데이터 통신은 건드리지 않음. */
const C='gb-v67',A=['./','index.html','config.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x!=='gb-lib').map(x=>caches.delete(x)))).then(()=>clients.claim()))});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const u=new URL(req.url);
  if(u.origin===location.origin){
    const key=req.mode==='navigate'?'index.html':req;
    const net=fetch(req).then(r=>{if(r.ok){const c2=r.clone();caches.open(C).then(c=>c.put(key,c2))}return r});
    e.respondWith(caches.match(key,{ignoreSearch:true}).then(m=>m||net).catch(()=>net));
    e.waitUntil(net.catch(()=>{}));
    return;
  }
  if(u.hostname==='www.gstatic.com'&&u.pathname.startsWith('/firebasejs/')){
    e.respondWith(caches.match(req).then(m=>m||fetch(req).then(r=>{if(r.ok){const c2=r.clone();caches.open('gb-lib').then(c=>c.put(req,c2))}return r})));
  }
});
