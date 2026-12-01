// Erzeugt die PWA-Icons (192/512/180 px) aus einer SVG-Zeichnung per Playwright.
// Aufruf: node make-icons.cjs  (NODE_PATH muss auf entwickler/node_modules zeigen)
const path=require('node:path');
const browsers=require('playwright');
const outDir=path.resolve(__dirname,'..');
const svg=size=>`<!DOCTYPE html><html><body style="margin:0"><svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 512 512">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#1d5564"/><stop offset="1" stop-color="#117d80"/></linearGradient>
 <linearGradient id="liq" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#68e7c9"/><stop offset="1" stop-color="#0b8f9c"/></linearGradient>
</defs>
<rect width="512" height="512" rx="96" fill="url(#bg)"/>
<path d="M216 120h80v24h-12v96l78 142q14 26-14 26H164q-28 0-14-26l78-142v-96h-12z" fill="#eafcff" fill-opacity=".92" stroke="#d2faff" stroke-width="10"/>
<path d="M205 310q51-22 102 0l32 58q8 16-12 16H185q-20 0-12-16z" fill="url(#liq)"/>
<circle cx="236" cy="340" r="12" fill="#d8fff1" opacity=".85"/>
<circle cx="284" cy="356" r="8" fill="#f7eab0" opacity=".9"/>
<circle cx="262" cy="320" r="7" fill="#e4fff4" opacity=".8"/>
<circle cx="350" cy="130" r="26" fill="#70dab9" opacity=".5"/>
<circle cx="390" cy="170" r="12" fill="#ffd98f" opacity=".85"/>
</svg></body></html>`;
(async()=>{
 const browser=await browsers.chromium.launch({headless:true});
 for(const [size,name] of [[192,'chemie-icon-192.png'],[512,'chemie-icon-512.png'],[180,'chemie-icon-180.png']]){
  const p=await browser.newPage({viewport:{width:size,height:size}});
  await p.setContent(svg(size));
  await p.screenshot({path:path.join(outDir,name),clip:{x:0,y:0,width:size,height:size},omitBackground:true});
  await p.close();
  console.log('OK',name);
 }
 await browser.close();
})().catch(e=>{console.error(e);process.exit(1)});
