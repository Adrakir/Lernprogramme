'use strict';
(function(){
 const button=document.getElementById('offlinePrepare'),status=document.getElementById('offlineStatus');
 if(!button||!status)return;
 if(!('serviceWorker' in navigator)){button.disabled=true;status.textContent='Dieser Browser unterstützt den Offline-Modus nicht.';return}
 async function prepare(){
  button.disabled=true;status.textContent='Lerninhalte werden im Browser gespeichert …';
  try{
   const reg=await navigator.serviceWorker.register('./sw.js');const worker=reg.active||reg.waiting||reg.installing;
   if(worker?.state!=='activated')await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Zeitüberschreitung')),45000);worker.addEventListener('statechange',()=>{if(worker.state==='activated'){clearTimeout(timer);resolve()}else if(worker.state==='redundant'){clearTimeout(timer);reject(Error('Installation fehlgeschlagen'))}})});
   if(!reg.active)throw Error('Offline-Speicher nicht aktiv');
   status.textContent='Offline-Inhalte gespeichert. Öffne die App bei Bedarf erneut ohne WLAN. Vorlesestimmen und externe Links hängen vom Gerät ab.';save('offlinePreparedV1','1');
  }catch(e){status.textContent='Offline-Speicherung nicht vollständig. Stelle eine Verbindung her und versuche es erneut.'}
  finally{button.disabled=false}
 }
 button.onclick=prepare;
 if(read('offlinePreparedV1')==='1')navigator.serviceWorker.getRegistration().then(r=>{if(r?.active)status.textContent='Offline-Modus vorbereitet. Bei neuen Versionen erneut vorbereiten.'}).catch(()=>{});
})();
