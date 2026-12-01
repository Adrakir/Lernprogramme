/* PWA-Anbindung: macht die Lernapp auf Tablet und Smartphone installierbar und
   über einen Service Worker offline verfügbar. Wird die Datei direkt von der
   Festplatte geöffnet (file://), passiert nichts – alles funktioniert wie bisher. */
(function(){
'use strict';
if(!/^https?:$/.test(location.protocol))return;
try{
 const head=document.head;
 if(!head.querySelector('link[rel="manifest"]')){
  const link=document.createElement('link');link.rel='manifest';link.href='chemie-app.webmanifest';head.appendChild(link);
 }
 const metas=[['apple-mobile-web-app-capable','yes'],['apple-mobile-web-app-status-bar-style','default'],['apple-mobile-web-app-title','Chemie-Labor']];
 metas.forEach(([name,content])=>{
  if(!head.querySelector('meta[name="'+name+'"]')){
   const m=document.createElement('meta');m.name=name;m.content=content;head.appendChild(m);
  }
 });
 if(!head.querySelector('link[rel="apple-touch-icon"]')){
  const icon=document.createElement('link');icon.rel='apple-touch-icon';icon.href='chemie-icon-180.png';head.appendChild(icon);
 }
}catch(e){}
if('serviceWorker' in navigator){
 window.addEventListener('load',()=>{
  navigator.serviceWorker.register('chemie-sw.js').catch(e=>console.warn('Service Worker nicht verfügbar:',e.message));
 });
}
})();
