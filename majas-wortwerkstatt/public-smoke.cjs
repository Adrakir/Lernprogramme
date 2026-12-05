'use strict';
const {chromium}=require('@playwright/test');
const assert=require('node:assert/strict');
(async()=>{
 const browser=await chromium.launch();
 try{
  for(const width of [320,390,810,1280]){
   const page=await browser.newPage({viewport:{width,height:850}});
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   for(const route of ['start','lernen','abenteuer','pruefung/hoeren/test/1','pruefung/nomen/test/1','comics','spiele','baerli/schrank','baumhaus','einstellungen']){
    const response=await page.goto('https://adrakir.github.io/Lernprogramme/majas-wortwerkstatt/#'+route,{waitUntil:'domcontentloaded'});
    if(response)assert(response.ok(),route+' HTTP '+response.status());
    await page.locator('#app h1').first().waitFor({state:'visible'});
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth);
    assert(overflow<=2,route+' at '+width+'px overflow '+overflow);
   }
   assert.deepEqual(errors,[]);
   await page.close();
  }
  console.log('Public smoke: 40 route/viewport checks passed.');
 }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
