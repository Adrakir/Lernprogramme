// Automatisches Barrierefreiheits-Audit (axe-core, WCAG 2.0/2.1 A+AA).
// Prüft die wichtigsten Seiten der Lernapp und meldet kritische und schwere Verstöße.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),browsers=require('playwright');
const engine=process.env.CHEMIE_BROWSER||'chromium';
const app=path.resolve(__dirname,'../Chemie_Entdeckerlabor_V7_2.html');
const axeSource=fs.readFileSync(require.resolve('axe-core/axe.min.js'),'utf8');
(async()=>{
 const browser=await browsers[engine].launch({headless:true});
 const p=await browser.newPage({viewport:{width:1280,height:900}});
 const errors=[];p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{const s=document.createElement('style');s.textContent='*{scroll-behavior:auto!important}';document.addEventListener('DOMContentLoaded',()=>document.head.appendChild(s))});
 await p.goto(pathToFileURL(app).href);
 await p.evaluate(axeSource);
 const offenders=[];
 for(const route of ['home','quiz','solubility','probearbeit','sheet','learningpath']){
  await p.evaluate(r=>navigate(r),route);
  await p.waitForTimeout(300);
  const res=await p.evaluate(async r=>{
   const target=document.getElementById('page-'+r)||document;
   const out=await axe.run(target,{resultTypes:['violations'],runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});
   return out.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length,help:v.help}));
  },route);
  for(const v of res)if(v.impact==='critical'||v.impact==='serious')offenders.push(`${route}: ${v.id} (${v.impact}, ${v.nodes} Stellen) – ${v.help}`);
 }
 assert.deepEqual(errors,[],'Browser JS errors');
 assert.deepEqual(offenders,[],'axe-Verstöße (critical/serious):\n'+offenders.join('\n'));
 await browser.close();
 console.log('PASS '+engine+': axe-Audit ohne kritische oder schwere Verstöße auf 6 Hauptseiten');
})().catch(e=>{console.error(e);process.exit(1)});
