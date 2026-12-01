/* Service Worker des Chemie-Entdeckerlabors.
   Seitenaufrufe: erst Netz (damit Updates sofort ankommen), ohne Netz aus dem Cache.
   Übrige Dateien: erst Cache (schnell), im Hintergrund aktualisieren. */
'use strict';
const CACHE='chemie-entdeckerlabor-v1';
const APP='Chemie_Entdeckerlabor_V7_2.html';
const PRECACHE=[APP,'chemie-app.webmanifest','chemie-icon-192.png','chemie-icon-512.png','chemie-icon-180.png'];
const EXTRA=['Chemie_Entdeckerlabor_V7_1_Geprueft.html','Lernheft_Chemiearbeit.pdf','Chemie_Probearbeit.pdf'];

self.addEventListener('install',e=>{
 e.waitUntil(caches.open(CACHE).then(async cache=>{
  await cache.addAll(PRECACHE);
  await Promise.all(EXTRA.map(u=>cache.add(u).catch(()=>null)));
  return self.skipWaiting();
 }));
});

self.addEventListener('activate',e=>{
 e.waitUntil(caches.keys().then(keys=>Promise.all(
  keys.filter(k=>k.indexOf('chemie-entdeckerlabor-')===0&&k!==CACHE).map(k=>caches.delete(k))
 )).then(()=>self.clients.claim()));
});

self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET')return;
 const url=new URL(req.url);
 if(url.origin!==self.location.origin)return;
 if(req.mode==='navigate'){
  e.respondWith(
   fetch(req).then(res=>{
    if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}
    return res;
   }).catch(()=>caches.match(req).then(hit=>hit||caches.match(APP)))
  );
  return;
 }
 e.respondWith(caches.match(req).then(hit=>{
  const refresh=fetch(req).then(res=>{
   if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}
   return res;
  }).catch(()=>hit);
  return hit||refresh;
 }));
});
