'use strict';
/*
 * Browser-engine compatibility audit. Tests simulate screen size and touch events.
 * They DO NOT claim verification of real device speakers, Safari on iOS, or Bluetooth.
 */
const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const path=require('node:path');
const AxeBuilder=require('@axe-core/playwright').default;
const url=hash=>'/majas-wortwerkstatt/'+(hash?'#'+hash:'');
const screenshot=async(page,info,subject)=>{
  const directory=path.resolve(__dirname,'../qa-device-shots');
  fs.mkdirSync(directory,{recursive:true});
  await page.screenshot({path:path.join(directory,info.project.name+'-'+subject+'.png'),animations:'disabled'});
};
const errors=[];
test.beforeEach(async({page})=>{
  page.on('pageerror',err=>errors.push(err.message));
});
test.afterEach(async()=>{
  expect(errors.splice(0),'Unerwartete JavaScript-Ausnahmen').toEqual([]);
});

test('Start, Hören, Comics, Schrank, Baumhaus und Advent ohne horizontales Scrollen',async({page},info)=>{
 const samples=[
  ['', '.maja-advent-highlight','start'],
  ['stern', '.stern-story-idea','stern'],
  ['pruefung/hoeren/ueben/1','#prep-play','hoeren'],
  ['tagescomic/melody-und-die-hausaufgaben/1','.kino-controls','comic'],
  ['baerli/schrank/saison','.bw-category-grid','saison'],
  ['baerli/schrank/weihnachten/saison-weihnachtsmuetze','.bw-figure','muetze'],
  ['baumhaus','.bh-shell','baumhaus'],
  ['advent','.adv-calendar','advent']
 ];
 for(const [hash,selector,key] of samples){
   await page.goto(url(hash),{waitUntil:'domcontentloaded'});
   await expect(page.locator(selector).first(),key+' fehlt').toBeVisible();
   const result=await page.evaluate(()=>{
     const width=document.documentElement.clientWidth;
     return {client:width,scroll:document.documentElement.scrollWidth,broken:[...document.images]
       .filter(img=>img.complete&&img.currentSrc&&img.naturalWidth===0)
       .map(img=>({src:img.currentSrc,alt:img.alt}))};
   });
   const overflowing=await page.evaluate(()=>[...document.querySelectorAll('body *')].filter(e=>e.getBoundingClientRect().right>document.documentElement.clientWidth+2).slice(0,20).map(e=>({tag:e.tagName,cls:e.getAttribute('class'),parent:e.parentElement?.outerHTML.slice(0,600),right:e.getBoundingClientRect().right})));
   expect(result.scroll-result.client,key+' ragt horizontal aus dem Bildschirm: '+JSON.stringify(overflowing)).toBeLessThanOrEqual(2);
   expect(result.broken,key+' enthält defekte Bilder').toEqual([]);
   if(['comic','muetze','baumhaus','advent'].includes(key))await screenshot(page,info,key);
 }
});

test('Hörtext: fünf vorhandene MP3-Dateien und Aufnahmesteuerung mit drei Geschwindigkeiten',async({page},info)=>{
 const audioNames=['der-falsche-kuchen','rettung-fuer-eine-schnecke','der-koffer-mit-dem-loch','das-fenster-voller-sterne','die-letzte-kastanie'];
 for(let n=1;n<=5;n++){
   await page.goto(url('pruefung/hoeren/test/'+n),{waitUntil:'domcontentloaded'});
   await expect(page.locator('#prep-audio')).toHaveAttribute('src',new RegExp(audioNames[n-1]+'.mp3'));
   const src=await page.locator('#prep-audio').getAttribute('src');
   const response=await page.request.get(new URL(src,page.url()).href);
   expect(response.ok(),'MP3 nicht erreichbar: '+src).toBeTruthy();
   const bytes=await response.body();
   expect(bytes.length,'MP3 leer oder zu kurz: '+src).toBeGreaterThan(3000);
   expect(bytes.subarray(0,3).toString('latin1')==='ID3'||bytes[0]===255,'kein MP3-Signal: '+src).toBeTruthy();
   await expect(page.locator('#prep-reading')).toHaveCount(0);
 }
 await page.goto(url('pruefung/hoeren/ueben/1'),{waitUntil:'domcontentloaded'});
 await expect(page.locator('#prep-reading')).toHaveCount(1);
 await expect(page.locator('.fs-mini')).toHaveCount(0);
 await expect(page.locator('.fs-mini-link')).toBeVisible();
 const isAfter=await page.evaluate(()=>{const player=document.querySelector('.prep-audio'),link=document.querySelector('.fs-mini-link');return !!player&&!!link&&!!(player.compareDocumentPosition(link)&Node.DOCUMENT_POSITION_FOLLOWING);});
 expect(isAfter,'Der Hörtext muss vor dem optionalen Figurenstimmen-Link stehen').toBeTruthy();
 await page.locator('.prep-audio-details summary').click();
 const mode=page.locator('#prep-playback-mode'),rate=page.locator('#prep-playback-speed');
 await expect(mode).toBeVisible();
 await expect(rate).toBeVisible();
 for(const speed of ['1','0.85','0.7']){
   await rate.selectOption(speed);
   await page.locator('#prep-play').click();
   await expect.poll(()=>page.locator('#prep-audio').evaluate(a=>a.playbackRate)).toBe(Number(speed));
   await expect.poll(()=>page.locator('#prep-audio').evaluate(a=>!a.paused&&a.currentTime>0)).toBeTruthy();
   await page.locator('#prep-stop').click();
   await expect.poll(()=>page.locator('#prep-audio').evaluate(a=>a.paused)).toBeTruthy();
   await expect(page.locator('#prep-audio-message')).toContainText('Gestoppt');
 }
 await page.locator('#prep-slow').click();
 await expect(rate).toHaveValue('1');
 await page.locator('#prep-slow').click();
 await expect(rate).toHaveValue('0.85');
 await rate.selectOption('0.7');
 await page.locator('#prep-play').click();
 await expect.poll(()=>page.locator('#prep-audio').evaluate(a=>!a.paused)).toBeTruthy();
 await page.evaluate(()=>Object.defineProperty(document,'hidden',{configurable:true,value:true}));
 await page.evaluate(()=>document.dispatchEvent(new Event('visibilitychange')));
 await expect.poll(()=>page.locator('#prep-audio').evaluate(a=>a.paused)).toBeTruthy();
 await page.evaluate(()=>Reflect.deleteProperty(document,'hidden'));
 await page.locator('#prep-play').click();
 await expect.poll(()=>page.locator('#prep-audio').evaluate(a=>!a.paused)).toBeTruthy();
 await page.locator('#prep-stop').click();
 await mode.selectOption('computer');
 await expect(page.locator('#prep-voice-row')).toBeVisible();
 await expect(page.locator('#prep-playback-speed')).toHaveValue('0.7');
 if(page.viewportSize()?.width<=360){
  await expect(page.locator('#prep-playback-mode option[value="computer"]')).toHaveText('Computer');
 }
 await page.reload({waitUntil:'domcontentloaded'});
 await expect(page.locator('#prep-playback-mode')).toHaveValue('computer');
 await expect(page.locator('#prep-playback-speed')).toHaveValue('0.7');
 await screenshot(page,info,'hoeren-steuerung');
});

test('Comic: Zoom, Blasen, Bildwechsel und Tastatur-/Touch-Bedienung',async({page},info)=>{
 await page.goto(url('tagescomic/melody-und-die-hausaufgaben/1'),{waitUntil:'domcontentloaded'});
 await expect(page.locator('.kino-controls')).toBeVisible();
 await expect(page.locator('#kino-speed')).toBeVisible();
 await page.locator('#kino-speed').selectOption('0.8');
 await expect(page.locator('#kino-speed')).toHaveValue('0.8');
 const separated=page.locator('#kino-separate');
 await separated.setChecked(true);
 await expect(page.locator('.detective-panels')).toHaveClass(/kino-separated/);
 await page.locator('[data-kino-zoom="0"]').click();
 await expect(page.locator('.kino-dialog')).toHaveAttribute('open','');
 await expect(page.locator('.kino-zoom-art')).toBeVisible();
 await page.locator('.kino-close').click();
 await expect(page.locator('.kino-dialog')).not.toHaveAttribute('open','');
 const steps=page.locator('.kino-step-controls');
 if(await steps.count()){
  await expect(page.locator('.kino-panel-wrap:visible')).toHaveCount(1);
  await page.locator('[data-kino-next]').click();
  await expect(page.locator('.kino-step-count')).toContainText('Bild 2');
  await page.locator('[data-kino-prev]').click();
  await expect(page.locator('.kino-step-count')).toContainText('Bild 1');
 }
 await page.reload({waitUntil:'domcontentloaded'});
 await expect(page.locator('#kino-speed')).toHaveValue('0.8');
 await expect(page.locator('#kino-separate')).toBeChecked();
 await screenshot(page,info,'comic-zoom');
});

test('Schrank und Baumhaus: Anprobe ohne Käufe, Laptop-Shop bedienbar',async({page},info)=>{
 await page.goto(url('baerli/schrank/weihnachten/saison-weihnachtsmuetze'),{waitUntil:'domcontentloaded'});
 const before=await page.evaluate(()=>({outfit:localStorage.getItem('majas-wortwerkstatt-baerli-auswahl-v1'),wallet:localStorage.getItem('majas-wortwerkstatt-sternenbeutel-v1')}));
 await expect(page.locator('.bw-figure')).toHaveAttribute('data-preview-id','saison-weihnachtsmuetze');
 await page.locator('[data-bw-move="1"]').click();
 const after=await page.evaluate(()=>({outfit:localStorage.getItem('majas-wortwerkstatt-baerli-auswahl-v1'),wallet:localStorage.getItem('majas-wortwerkstatt-sternenbeutel-v1')}));
 expect(after).toEqual(before);
 await page.goto(url('baumhaus'),{waitUntil:'domcontentloaded'});
 await expect(page.locator('.bh-locked')).toBeVisible();
 await page.evaluate(()=>{
   localStorage.setItem('majas-wortwerkstatt-klassenarbeiten-nov2026-v1',JSON.stringify({
     'hoeren:test:1':{done:true,assisted:false,answers:Array.from({length:5},(_,i)=>({id:'h'+i,correct:true,given:'x'}))}
   }));
 });
 await page.reload({waitUntil:'domcontentloaded'});
 await expect(page.locator('.bh-room-stage')).toBeVisible();
 await expect(page.locator('[data-bh-select="start-sitzsack"]')).toBeVisible();
 await page.locator('[data-bh-select="start-laptop"]').click();
 await expect(page).toHaveURL(/#baumhaus\/shop$/);
 await expect(page.locator('.bh-shop-brand')).toContainText('Bärli AG Osnabrück');
 await screenshot(page,info,'baumhaus-shop');
});

test('Basis-Barrierefreiheit von neuen interaktiven Bereichen',async({page})=>{
 test.setTimeout(120000);
 for(const hash of ['','lernen','abenteuer','einstellungen','pruefung/hoeren/ueben/1','pruefung/hoeren/test/1','baumhaus','advent','baerli/schrank/saison']){
   await page.goto(url(hash),{waitUntil:'domcontentloaded'});
   const results=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze();
   const serious=results.violations.filter(v=>['serious','critical'].includes(v.impact));
   expect(serious.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.map(n=>n.target)})),
     hash+' enthält schwere Barrieren').toEqual([]);
 }
});

test('Datensicherung: Export, abgebrochener Import, ungültige Datei und Wiederherstellung',async({page,browser})=>{
 await page.goto(url('einstellungen'));
 await expect(page.locator('#plus-export')).toBeVisible();
 const fixture=await page.evaluate(()=>{
   const domain={
     'majas-wortwerkstatt-sternenbeutel-v1':{version:1,rewards:{qa:{amount:4,day:'2026-11-14'}},purchases:{'item:muetze':{cost:2,day:'2026-11-14',label:'Blaue Bommelmütze'}},migrated:true},
     'majas-wortwerkstatt-baerli-auswahl-v1':{huete:'muetze'},
     'majas-wortwerkstatt-klassenarbeiten-nov2026-v1':{'nomen:test:1':{answers:[{id:'n1-s0',given:'die Zeichnung',correct:true}],done:false}}
   };
   for(const [k,v] of Object.entries(domain))localStorage.setItem(k,JSON.stringify(v));
   const values={};
   for(const suffix of ['sternenbeutel-v1','baerli-auswahl-v1','klasse3-v1','lernweg-v1','klassenarbeiten-nov2026-v1','baumhaus-v1','advent-v1']){
     const key='majas-wortwerkstatt-'+suffix;
     // Synthetic storage payload; no personal data. Tests transport, not domain schema.
     values[key]=localStorage.getItem(key)??JSON.stringify({});
     localStorage.setItem(key,values[key]);
   }
   localStorage.setItem('qa-unrelated','keep');
   return values;
 });
 const downloadPromise=page.waitForEvent('download');
 await page.locator('#plus-export').click();
 const download=await downloadPromise;
 const bytes=fs.readFileSync(await download.path());
 const exported=JSON.parse(bytes.toString('utf8'));
 expect(exported.app).toBe('majas-wortwerkstatt');
 expect(exported.version).toBe(1);
 expect(exported.values).toMatchObject(fixture);
 expect(exported.values).not.toHaveProperty('qa-unrelated');
 const context=await browser.newContext();
 try{
   const target=await context.newPage();
   await target.goto(new URL(url('einstellungen'),page.url()).href);
   await expect(target.locator('#plus-restore')).toBeVisible();
   const key='majas-wortwerkstatt-qa-transport';
   await target.evaluate(k=>{localStorage.setItem(k,'before');localStorage.setItem('qa-unrelated','keep');},key);
   const payload={...exported,values:{...exported.values,[key]:'restored'}};
   const upload=async data=>target.locator('#plus-import').setInputFiles({name:'qa.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))});
   await upload({...payload,values:{[key]:'bad','qa-unrelated':'overwrite'}});
   await target.locator('#plus-restore').click();
   await expect(target.locator('#plus-backup-status')).toContainText('Einlesen nicht möglich');
   expect(await target.evaluate(k=>localStorage.getItem(k),key)).toBe('before');
   await upload(payload);
   const dismissed=target.waitForEvent('dialog').then(d=>d.dismiss());
   await Promise.all([dismissed,target.locator('#plus-restore').click()]);
   expect(await target.evaluate(k=>localStorage.getItem(k),key)).toBe('before');
   // Simulate a quota failure after one successful write; existing values must survive.
   await target.evaluate(k=>{
     const original=Storage.prototype.setItem;
     Storage.prototype.setItem=function(name,value){
       if(name===k+'-fail')throw new DOMException('QA quota','QuotaExceededError');
       return original.call(this,name,value);
     };
   },key);
   await upload({...payload,values:{[key]:'temporary',[key+'-fail']:'failure'}});
   const quotaDialog=target.waitForEvent('dialog').then(d=>d.accept());
   await Promise.all([quotaDialog,target.locator('#plus-restore').click()]);
   await expect(target.locator('#plus-backup-status')).toContainText('Einlesen nicht möglich');
   expect(await target.evaluate(k=>localStorage.getItem(k),key)).toBe('before');
   await target.reload();
   await expect(target.locator('#plus-restore')).toBeVisible();
   await upload(payload);
   const accepted=target.waitForEvent('dialog').then(d=>d.accept());
   await Promise.all([accepted,target.waitForEvent('load'),target.locator('#plus-restore').click()]);
   await expect(target.locator('#plus-export')).toBeVisible();
   expect(await target.evaluate(k=>localStorage.getItem(k),key)).toBe('restored');
   // Check key presence after reload; domain normalization is tested separately.
   const restored=await target.evaluate(keys=>Object.fromEntries(keys.map(k=>[k,localStorage.getItem(k)])),Object.keys(fixture));
   for(const k of Object.keys(fixture))expect(restored[k],k+' fehlt nach Import').not.toBeNull();
   for(const suffix of ['sternenbeutel-v1','baerli-auswahl-v1','klassenarbeiten-nov2026-v1']){
     const k='majas-wortwerkstatt-'+suffix;
     expect(JSON.parse(restored[k])).toMatchObject(JSON.parse(fixture[k]));
   }
   expect(await target.evaluate(()=>localStorage.getItem('qa-unrelated'))).toBe('keep');
 }finally{await context.close();}
});
