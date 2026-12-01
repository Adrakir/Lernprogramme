"use strict";
/* Browser regression checks for the NeuroKompass adult educational site.
 * The tests are not clinical validation or cross-device manual testing.
 * Run: npm install --no-save playwright && npx playwright install chromium && node qa-browser.cjs
 */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { chromium } = require("playwright");
const BASE = __dirname;
const URLS = ["index.html", "uebungstest.html", "visualisieren.html", "falltrainer.html", "vertiefung.html", "arztgespraech.html", "alltag.html"];
const url = name => pathToFileURL(path.join(BASE, name)).href;
let passed = 0, failed = 0;
async function run(name, fn) {
 try { await fn(); console.log("PASS "+name); passed++; }
 catch (err) { failed++; console.error("FAIL "+name+"\n  "+(err.stack||err)); }
}
async function open(browser, filename, mobile=false) {
 const context = await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1280,height:900}, reducedMotion:"reduce",acceptDownloads:true});
 const page = await context.newPage();const errors=[];
 page.on("pageerror", e=>errors.push(e.message));
 await page.goto(url(filename),{waitUntil:"load"});
 return {page,context,errors};
}
async function close(x){await x.context.close()}
async function main(){
 const browser=await chromium.launch({headless:true,args:["--no-sandbox"]});
 try {
 await run("Hauptseite ohne JS-Fehler, alle 9 Menüpunkte",async()=>{
  const x=await open(browser,"index.html");try{
   assert.equal(x.errors.length,0,x.errors.join(" "));
   assert.equal(await x.page.locator("main > section").count(),9);
   assert.match(await x.page.locator("#home").innerText(),/ADHS und AuDHS/);
   assert.equal(await x.page.locator("#nav .navgroup").count(),4);
   assert.match(await x.page.locator("#nav").innerText(),/Start & Selbstcheck[\s\S]*Diagnostik verstehen[\s\S]*Alltag & Fallarbeit[\s\S]*Wissen & Quellen/i);
   assert.match(await x.page.locator("#home .hero [data-go=\"asrs\"]").innerText(),/ASRS-6-Screening starten/);
   assert.equal(await x.page.locator("#home .hero .btn").count(),1);
   assert.match(await x.page.locator("#moduleProgress").innerText(),/Dein Fortschritt[\s\S]*ca\. 3 Minuten[\s\S]*ca\. 20 Minuten[\s\S]*30–45 Minuten/);
   assert.equal(await x.page.locator("#moduleProgress progress").count(),3);
   assert.match(await x.page.locator("#moduleProgress").innerText(),/nur angezeigt, wenn du.*lokale Speicherung aktiviert hast/i);
   assert.match(await x.page.locator("#home").innerText(),/localStorage/);
   assert.match(await x.page.locator("#home").innerText(),/Website-Daten[\s\S]*Browser-Caches/);
   assert.equal(await x.page.locator("#saveToggle").getAttribute("aria-label"),"Antworten nur in diesem Browser speichern");
   assert.equal(await x.page.locator('#home a[href*="license.tov.med.nyu.edu"]').count(),1);
   assert.equal(await x.page.locator("#home a[href*='divacenter.eu']").count(),2);
   assert.equal(await x.page.locator("#home a[href='https://www.divacenter.eu/faq/']").count(),1);
   assert.equal(await x.page.locator("#home a[href*='psychiatry.org/psychiatrists/practice/dsm']").count(),1);
   assert.equal(await x.page.locator("#nav [data-view=\"home\"]").getAttribute("aria-current"),"page");
   assert.equal(await x.page.locator("#nav [data-view=\"asrs\"]").getAttribute("aria-current"),null);
   await x.page.keyboard.press("Tab");
   assert.equal(await x.page.evaluate(()=>document.activeElement.classList.contains("skip-link")),true);
   await x.page.keyboard.press("Enter");
   assert.equal(await x.page.evaluate(()=>document.activeElement.id),"main");
  }finally{await close(x)}
 });
 await run("Startseite: gesicherten ASRS-Fortschritt und Fortsetzen anzeigen",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator("#saveToggle").click();
   await p.locator('.nav[data-view="asrs"]').click();
   await p.locator('label[for="asrs_0_2"]').click();
   await p.locator('.nav[data-view="home"]').click();
   assert.equal(await p.locator("#asrsSavedProgress").innerText(),"1 von 6 beantwortet");
   assert.equal(await p.locator("#asrsSavedBar").getAttribute("value"),"1");
   assert.match(await p.locator("#resumeSuggestion").innerText(),/ASRS-6-Screening \(1 von 6\)[\s\S]*Fortsetzen/);
   await p.locator("#resumeSuggestion button").click();
   assert.equal(await p.locator("#asrs").isVisible(),true);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Startseite: freiwillig gesicherte Fortschritte aller Module und neuestes zuerst",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.evaluate(()=>{
    const answers=Array(18).fill(null),notizen=Array(18).fill("");
    localStorage.setItem("neurokompass.exercise.v1",JSON.stringify({active:true,updatedAt:10,data:{heute:answers,kindheit:answers,lebensbereiche:Array(5).fill(null),notizen}}));
    localStorage.setItem("neurokompass.vertiefung100.v1",JSON.stringify({format:"neurokompass-vertiefung",version:1,updatedAt:20,answers:{q1:3,q2:2}}));
   });
   await p.reload();
   assert.equal(await p.locator("#exerciseSavedProgress").innerText(),"0 von 41 beantwortet");
   assert.equal(await p.locator("#deepSavedProgress").innerText(),"2 von 100 beantwortet");
   assert.match(await p.locator("#resumeSuggestion").innerText(),/100-Fragen-Vertiefung \(2 von 100\)/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("41-Fragen-Seite klar als nicht-diagnostische Selbstreflexion benannt",async()=>{
  const x=await open(browser,"uebungstest.html");try{
   assert.match(await x.page.title(),/ADHS-Selbstreflexion · 41 Fragen/);
   assert.match(await x.page.locator("h1").innerText(),/41 Fragen, keine Diagnose/);
   assert.match(await x.page.locator(".warning").first().innerText(),/klinisch validierter Test/);
   assert.match(await x.page.locator("main").innerText(),/ca\. 20 Minuten/i);
   assert.match(await x.page.locator('nav[aria-label="Brotkrumennavigation"]').innerText(),/Start.*Selbsttests.*ADHS-Selbstreflexion/);
   assert.match(await x.page.locator("#exerciseGuide").innerText(),/ersetzt aber keine validierte klinische Auswertung/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("ASRS-6: 4/6 Schwelle und untere Schwelle",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="asrs"]').click();
   for(let i=0;i<6;i++){let v=[2,2,2,3,0,0][i];await p.locator('label[for="asrs_'+i+'_'+v+'"]').click();}
   assert.match(await p.locator("#asrsResult").innerText(),/4 von 6 nach Auswertungsregel/);
   assert.match(await p.locator("#asrsResult").innerText(),/Hinweis auf weiteres Abklärungsbedürfnis/);
   for(let i=0;i<6;i++){let v=[1,1,1,2,2,2][i];await p.locator('label[for="asrs_'+i+'_'+v+'"]').click();}
   assert.match(await p.locator("#asrsResult").innerText(),/0 von 6 nach Auswertungsregel/);
   assert.match(await p.locator("#asrsResult").innerText(),/Richtwert für weitere Abklärung wurde nicht erreicht/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("18 DSM-5-Lernkriterien: Kindheit, Erwachsen, Vor/Zurück",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="criteria"]').click();
   await p.locator('label[for="critA_0_1"]').click();
   await p.locator('label[for="critC_0_1"]').click();
   assert.match(await p.locator("#critProgressText").innerText(),/2\/36/);
   await p.locator("#critNext").click();
   assert.match(await p.locator("#critCurrent").innerText(),/Aufmerksamkeit halten/);
   await p.locator("#critPrev").click();
   assert.match(await p.locator("#critCurrent").innerText(),/Details und Flüchtigkeitsfehler/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("AQ10: externer Originalwert 6/10 und ungültige Eingabe",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="autism"]').click();
   await p.locator('label[for="aut_0_3"]').click();
   await p.locator("#aqScore").fill("6");
   await p.locator("#aqNote").selectOption("yes");
   assert.match(await p.locator("#aqResult").innerText(),/6\/10/);
   await p.locator("#aqScore").fill("11");
   assert.match(await p.locator("#aqResult").innerText(),/0 bis 10/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("AuDHS: ASRS und Original-AQ10 getrennt",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="asrs"]').click();
   for(let i=0;i<6;i++)await p.locator('label[for="asrs_'+i+'_4"]').click();
   await p.locator('.nav[data-view="autism"]').click();
   await p.locator("#aqScore").fill("6");
   await p.locator("#aqNote").selectOption("yes");
   await p.locator('.nav[data-view="audhd"]').click();
   const text=await p.locator("#audhdResult").innerText();
   assert.match(text,/6\/6/);assert.match(text,/6\/10/);assert.match(text,/kein AuDHS-Nachweis/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Fallwerkstatt: alle 8 Fälle und Lösung öffnen",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="cases"]').click();
   assert.equal(await p.locator("[data-case]").count(),8);
   await p.locator('[data-case="2"]').click();
   assert.match(await p.locator("#caseDetail").innerText(),/Mira/);
   await p.locator("#showSolution").click();
   assert.equal(await p.locator("#caseAnswer").isVisible(),true);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Zusammenführung: beide Fragebögen setzen an gespeicherter Stelle fort",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   await p.locator("#next").click();
   await p.locator("#next").click();
   await p.locator("#pauseHere").click();
   assert.match(await p.locator("#pauseNote").innerText(),/Gesichert/);
   assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem("neurokompass.exercise.v1")).data.index),2);
   assert.equal(await p.evaluate(()=>Number.isFinite(JSON.parse(localStorage.getItem("neurokompass.exercise.v1")).updatedAt)),true);
   await p.reload();
   assert.match(await p.locator("#qLabel").innerText(),/3 VON 18/);
   await p.goto(url("vertiefung.html"));
   await p.locator("#start").click();
   await p.locator("#next").click();
   await p.locator("#pauseHere").click();
   assert.match(await p.locator("#question-status").innerText(),/Frage 2 von 100 gesichert/);
   assert.equal(await p.evaluate(()=>Number.isFinite(JSON.parse(localStorage.getItem("neurokompass.vertiefung100.v1")).updatedAt)),true);
   await p.reload();
   assert.match(await p.locator("#progress-number").innerText(),/Frage 2 von 100/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Zusammenführung: ausgewählte Angaben in Gesprächshilfe übernehmen",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="asrs"]').click();
   for(let i=0;i<6;i++)await p.locator('label[for="asrs_'+i+'_4"]').click();
   await p.locator('.nav[data-view="results"]').click();
   assert.equal(await p.locator("#shortResult li").count(),3);
   await p.locator("#results details").first().locator("summary").click();
   await p.locator("#takeScore").check();
   await p.locator("#visitExample").fill("Termine werden oft vergessen.");
   await p.locator("#takeQuestion").fill("Welche Abklärung ist sinnvoll?");
   await p.locator("#toVisit").click();
   await p.waitForURL("**/arztgespraech.html#auswahl");
   assert.match(await p.locator("#adhd").inputValue(),/ASRS v1\.1: 6 von 6/);
   assert.match(await p.locator("#daily").inputValue(),/Termine werden oft vergessen/);
   assert.match(await p.locator("#request").inputValue(),/Welche Abklärung ist sinnvoll/);
   assert.equal(await p.locator("#memorySelf").count(),1);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Alltag: Kurzfragen, Tagebuch und freiwilliges Speichern",async()=>{
  const x=await open(browser,"alltag.html");const p=x.page;try{
   assert.equal(await p.locator("#shortQuestions select").count(),10);
   assert.match(await p.locator("#kurz").innerText(),/kein Ersatz|keine Kurzversion/);
   await p.locator("#short0").selectOption("Oft");
   await p.locator("#dayFocus").fill('Bei Aufgaben hilft eine Pause. <img src=x onerror=alert(1)>');
   await p.locator("#dayDate").fill("2026-12-01");
   assert.match(await p.locator("#shortProgress").innerText(),/1 von 10/);
   assert.match(await p.locator("#diaryProgress").innerText(),/1 von 14/);
   assert.equal(await p.locator("#reportContent img").count(),0);
   assert.match(await p.locator("#reportContent").innerText(),/<img src=x/);
   assert.equal(await p.evaluate(()=>localStorage.getItem("neurokompass.alltag.v1")),null);
   await p.reload();
   assert.match(await p.locator("#shortProgress").innerText(),/0 von 10/);
   await p.locator("#saveToggle").click();
   await p.locator("#short1").selectOption("Manchmal");
   await p.locator("#dayFocus").fill("Aufgabe beendet");
   await p.locator("#nextDay").click();
   await p.locator("#daySleep").fill("Unruhige Nacht");
   await p.reload();
   assert.match(await p.locator("#diaryProgress").innerText(),/2 von 14/);
   assert.equal(await p.locator("#daySleep").inputValue(),"Unruhige Nacht");
   assert.match(await p.locator("#reportContent").innerText(),/Aufgabe beendet[\s\S]*Unruhige Nacht/);
   await p.locator("#saveToggle").click();
   assert.equal(await p.evaluate(()=>localStorage.getItem("neurokompass.alltag.v1")),null);
   await p.reload();
   assert.match(await p.locator("#diaryProgress").innerText(),/0 von 14/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Alltag: JSON, Importvalidierung, Bericht und Erklärgrafik",async()=>{
  const x=await open(browser,"alltag.html");const p=x.page;try{
   await p.locator("#short0").selectOption("Manchmal");
   await p.locator("#dayMood").fill("Stimmung schwankt");
   const [file]=await Promise.all([p.waitForEvent("download"),p.locator("#downloadReport").click()]);
   const buffer=fs.readFileSync(await file.path());
   const exported=JSON.parse(buffer.toString("utf8"));
   assert.equal(exported.answers[0],"Manchmal");
   assert.equal(exported.days[0].mood,"Stimmung schwankt");
   p.once("dialog", dialog=>dialog.accept());
   await p.locator("#clearAll").click();
   await p.locator("#importFile").setInputFiles({name:"alltag.json",mimeType:"application/json",buffer:Buffer.from("{}")});
   await p.waitForFunction(()=>document.querySelector("#importStatus").textContent.includes("Import fehlgeschlagen"));
   assert.match(await p.locator("#importStatus").innerText(),/Import fehlgeschlagen/);
   p.once("dialog", dialog=>dialog.accept());
   await p.locator("#importFile").setInputFiles({name:"alltag.json",mimeType:"application/json",buffer});
   await p.waitForFunction(()=>document.querySelector("#importStatus").textContent.includes("Sicherung eingelesen"));
   assert.match(await p.locator("#reportContent").innerText(),/Stimmung schwankt/);
   await p.locator('[data-step="1"]').focus();
   await p.keyboard.press("Enter");
   assert.equal(await p.locator('[data-step="1"]').getAttribute("aria-pressed"),"true");
   assert.match(await p.locator("#stepExplanation").innerText(),/keines dieser Ergebnisse/i);
   assert.equal(await p.locator('img[alt]').count(),4);
   await p.locator(".causes-diagram img").scrollIntoViewIfNeeded();
   await p.waitForFunction(()=>{const image=document.querySelector(".causes-diagram img");return image.complete&&image.naturalWidth>0});
   await p.locator("#themeToggle").click();
   assert.equal(await p.locator("html").getAttribute("data-theme"),"dark");
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Direktlinks und globale Bewegungsreduktion",async()=>{
  const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:"no-preference"});
  const p=await context.newPage();const errors=[];p.on("pageerror",error=>errors.push(error.message));
  try{
   await p.goto(url("index.html")+"#tools");
   assert.equal(await p.locator("#tools").isVisible(),true);
   await p.locator("#globalMotionControl").click();
   assert.equal(await p.locator("#globalMotionControl").getAttribute("aria-pressed"),"true");
   for(const name of URLS){
    await p.goto(url(name));
    assert.equal(await p.locator("#globalMotionControl").getAttribute("aria-pressed"),"true",name);
    assert.equal(await p.evaluate(()=>window.neurokompassScrollBehavior()),"instant",name);
    if(name==="visualisieren.html")assert.equal(await p.locator(".bubble").first().evaluate(el=>getComputedStyle(el).animationName),"none");
   }
   await p.goto(url("index.html")+"#asrs");
   assert.equal(await p.locator("#asrs").isVisible(),true);
   await p.locator("#globalMotionControl").click();
   await p.goto(url("visualisieren.html"));
   assert.equal(await p.locator("#globalMotionControl").getAttribute("aria-pressed"),"false");
   assert.equal(await p.evaluate(()=>window.neurokompassScrollBehavior()),"smooth");
   assert.deepEqual(errors,[]);
  }finally{await context.close()}
 });
 await run("Bewegungssystemeinstellung bleibt unabhängig aktiv",async()=>{
  const x=await open(browser,"vertiefung.html");try{
   assert.equal(await x.page.locator("#globalMotionControl").getAttribute("aria-pressed"),"false");
   assert.equal(await x.page.evaluate(()=>window.neurokompassScrollBehavior()),"instant");
   assert.equal(await x.page.locator("#progress-bar").evaluate(el=>getComputedStyle(el).transitionDuration),"0s");
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Alltag: Kontrastprüfung zentraler Text- und Schaltflächenzustände",async()=>{
  const x=await open(browser,"alltag.html");const p=x.page;try{
   const selectors=[".hero h1",".hero p",".notice","#kurz h2","#shortQuestions label","#short0",".cards article p",".cards article a",".steps button[aria-pressed=true]","#globalMotionControl","#themeToggle",".explanation"];
   for(const dark of [false,true]){
    if(dark)await p.locator("#themeToggle").click();
    const results=await p.evaluate(selectors=>selectors.map(selector=>{
     const el=document.querySelector(selector);
     const parse=color=>color.match(/[\d.]+/g).slice(0,4).map(Number);
     const fg=parse(getComputedStyle(el).color);
     let parent=el,bg;
     while(parent){const current=parse(getComputedStyle(parent).backgroundColor);if(current.length<4||current[3]===1){bg=current;break}parent=parent.parentElement;}
     const lum=rgb=>rgb.slice(0,3).map(v=>{v/=255;return v<=0.04045?v/12.92:Math.pow((v+0.055)/1.055,2.4)}).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
     const a=lum(fg),b=lum(bg);return {selector,ratio:(Math.max(a,b)+.05)/(Math.min(a,b)+.05)};
    }),selectors);
    for(const result of results)assert(result.ratio>=4.5,`${dark?"dunkel":"hell"}: ${result.selector} = ${result.ratio.toFixed(2)}:1`);
   }
  }finally{await close(x)}
 });
 await run("Hauptseite: JSON-Export, Druckaufruf und Reset",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.addInitScript(()=>{window.__printTest=false;window.print=()=>{window.__printTest=true}});
   await p.reload();
   await p.locator('.nav[data-view="asrs"]').click();
   await p.locator('label[for="asrs_0_2"]').click();
   await p.locator('.nav[data-view="results"]').click();
   const [file]=await Promise.all([p.waitForEvent("download"),p.locator("#exportBtn").click()]);
   const data=JSON.parse(fs.readFileSync(await file.path(),"utf8"));
   assert.equal(data.asrs.antworten[0],2);
   await p.locator("#printBtn").click();
   assert.equal(await p.evaluate(()=>window.__printTest),true);
   p.once("dialog", d=>d.accept());
   await p.locator("#resetBtn").click();
   await p.locator('.nav[data-view="asrs"]').click();
   assert.match(await p.locator("#asrsResult").innerText(),/0 von 6/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Übungstest: 41 Angaben, Resultate, JSON-Ausgabe",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   for(let i=0;i<18;i++){
    await p.locator('label[for="r_adult_'+i+'_3"]').click();
    await p.locator('label[for="r_child_'+i+'_4"]').click();
    await p.locator("#next").click();
   }
   for(let i=0;i<5;i++){
    await p.locator('label[for="r_impact_'+i+'_2"]').click();
    if(i<4)await p.locator("#next").click();
   }
   assert.match(await p.locator("#progressNumber").innerText(),/41 von 41/);
   const res=await p.locator("#report").innerText();
   assert.match(res,/18 von 9|9 von 9/);assert.match(res,/Alle Fragen wurden bearbeitet/);
   const [file]=await Promise.all([p.waitForEvent("download"),p.locator("#export").click()]);
   const data=JSON.parse(fs.readFileSync(await file.path(),"utf8"));
   assert.equal(data.heute.length,18);assert.equal(data.kindheit.length,18);assert.equal(data.lebensbereiche.length,5);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Übungstest: Demofall und Löschen",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   p.on("dialog",d=>d.accept());
   await p.locator("#demo").click();
   assert.match(await p.locator("#report").innerText(),/Fiktiver Übungsfall/);
   await p.locator("#clear").click();
   assert.match(await p.locator("#progressNumber").innerText(),/0 von 41/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Visuelles Lernstudio: 5 Bilder geladen, 8 Stationen",async()=>{
  const x=await open(browser,"visualisieren.html");const p=x.page;try{
   assert.equal(await p.locator('main > section.card').count(),8);
   assert.equal(await p.locator('img.visual').count(),5);
   const images=p.locator('img.visual');
   for(let i=0;i<5;i++){
    await images.nth(i).scrollIntoViewIfNeeded();
    await p.waitForFunction(index=>{const img=document.querySelectorAll('img.visual')[index];return img.complete&&img.naturalWidth>0},i,{timeout:7000});
   }
   const imageStates=await images.evaluateAll(nodes=>nodes.map(el=>({ok:el.complete&&el.naturalWidth>0,alt:!!el.getAttribute("alt")})));
   assert(imageStates.every(o=>o.ok&&o.alt),JSON.stringify(imageStates));
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Lernstudio: Schalter für Fokus, Plan, Impulse, AuDHS und Quiz",async()=>{
  const x=await open(browser,"visualisieren.html");const p=x.page;try{
   await p.locator("#focusFewer").click();assert.equal(await p.locator("#focusScene").evaluate(el=>el.classList.contains("focus-mode")),true);
   await p.locator("#planNext").click();assert.match(await p.locator("#planExplain").innerText(),/Einstieg erleichtern/);
   await p.locator("#impulseNext").click();assert.match(await p.locator("#impulseInfo").innerText(),/kurze Pause/);
   await p.locator('[data-venn="a"]').click();assert.match(await p.locator("#vennInfo").innerText(),/ADHS als eigener Bereich/);
   await p.locator('[data-chart="b"]').click();assert.equal(await p.locator("#chartAv").innerText(),"7/9");
   await p.locator('[data-opt="1"]').click();assert.match(await p.locator("#quizFeedback").innerText(),/Richtig/);
   await p.locator("#motionBtn").click();assert.equal(await p.locator("#motionBtn").getAttribute("aria-pressed"),"true");
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });

 await run("Übungstest: lokale Sicherung ist freiwillig und nach Ausschalten gelöscht",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   assert.equal(await p.locator("#saveToggle").getAttribute("aria-pressed"),"false");
   await p.locator('label[for="r_adult_0_3"]').click();
   await p.reload();
   assert.match(await p.locator("#progressNumber").innerText(),/0 von 41/);
   await p.locator("#saveToggle").click();
   await p.locator('label[for="r_adult_0_3"]').click();
   assert.equal(await p.evaluate(()=>Number.isFinite(JSON.parse(localStorage.getItem("neurokompass.exercise.v1")).updatedAt)),true);
   await p.reload();
   assert.match(await p.locator("#progressNumber").innerText(),/1 von 41/);
   assert.equal(await p.locator("#saveToggle").getAttribute("aria-pressed"),"true");
   await p.locator("#saveToggle").click();
   await p.reload();
   assert.match(await p.locator("#progressNumber").innerText(),/0 von 41/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Haupt-App: Speicherung aktivieren, ASRS-Antwort wiederherstellen, lokale Kopie entfernen",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator("#saveToggle").click();
   await p.locator('.nav[data-view="asrs"]').click();
   await p.locator('label[for="asrs_0_2"]').click();
   await p.reload();
   await p.locator('.nav[data-view="asrs"]').click();
   assert.match(await p.locator("#asrsResult").innerText(),/1 von 6/);
   assert.equal(await p.locator("#saveToggle").getAttribute("aria-pressed"),"true");
   await p.locator("#saveToggle").click();
   await p.reload();
   await p.locator('.nav[data-view="asrs"]').click();
   assert.match(await p.locator("#asrsResult").innerText(),/0 von 6/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("JSON-Übungstest exportieren, in Haupt-App importieren und getrennt anzeigen",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   await p.locator('label[for="r_adult_0_3"]').click();
   const [dl]=await Promise.all([p.waitForEvent("download"),p.locator("#export").click()]);
   const buffer=fs.readFileSync(await dl.path());
   await p.goto(url("index.html"));
   await p.locator('.nav[data-view="results"]').click();
   await p.locator("#importPractice").setInputFiles({name:"lerntest.json",mimeType:"application/json",buffer});
   await p.waitForFunction(()=>document.querySelector("#practiceImportStatus").textContent.includes("erfolgreich"));
   assert.match(await p.locator("#practiceReport").innerText(),/Aufmerksamkeit \/ Organisation/);
   assert.match(await p.locator("#practiceReport").innerText(),/1 von 1/);
   await p.locator("#clearPracticeImport").click();
   assert.match(await p.locator("#practiceImportStatus").innerText(),/entfernt/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Übungstest: JSON importiert frühere Antworten wieder, ungültige Datei wird abgelehnt",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   await p.locator('label[for="r_adult_0_3"]').click();
   const [dl]=await Promise.all([p.waitForEvent("download"),p.locator("#export").click()]);
   const buffer=fs.readFileSync(await dl.path());
   p.once("dialog", d=>d.accept());
   await p.locator("#clear").click();
   await p.locator("#importAnswers").setInputFiles({name:"test.json",mimeType:"application/json",buffer});
   await p.waitForFunction(()=>document.querySelector("#importStatus").textContent.includes("importiert"));
   assert.match(await p.locator("#progressNumber").innerText(),/1 von 41/);
   await p.locator("#importAnswers").setInputFiles({name:"invalid.json",mimeType:"application/json",buffer:Buffer.from("{}")});
   await p.waitForFunction(()=>document.querySelector("#importStatus").textContent.includes("Import abgelehnt"));
   assert.match(await p.locator("#progressNumber").innerText(),/1 von 41/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Fallwerkstatt Plus: 6 Fälle und 18 didaktische Entscheidungen",async()=>{
  const x=await open(browser,"falltrainer.html");const p=x.page;try{
   assert.equal(await p.locator(".case-tab").count(),6);assert.match(await p.locator("#teacherArea").innerText(),/Beurteilungsraster/);
   const choices=[[1,0,1],[0,1,0],[0,1,0],[1,1,0],[0,0,1],[1,1,1]];
   for(let i=0;i<choices.length;i++){
    await p.locator('[data-case="'+i+'"]').click();
    for(let j=0;j<3;j++){
     await p.locator('[data-choice="'+choices[i][j]+'"]').click();
     assert.match(await p.locator("#feedback").innerText(),/Richtig beurteilt/);
     if(j<2)await p.locator("#next").click();
    }
   }
   assert.match(await p.locator("#answeredTotal").innerText(),/18\/18/);
   assert.equal(await p.locator("#correctTotal").innerText(),"18");
   assert.match(await p.locator("#caseTotal").innerText(),/6\/6/);
   p.once("dialog",d=>d.accept());
   await p.locator("#resetCases").click();
   assert.match(await p.locator("#answeredTotal").innerText(),/0\/18/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });

 await run("Haupt-App: JSON-Export und Import erhält ASRS und bestätigten AQ-10-Wert",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="asrs"]').click();
   await p.locator('label[for="asrs_0_2"]').click();
   await p.locator('.nav[data-view="autism"]').click();
   await p.locator("#aqScore").fill("7");
   await p.locator("#aqNote").selectOption("yes");
   await p.locator('.nav[data-view="results"]').click();
   const [dl]=await Promise.all([p.waitForEvent("download"),p.locator("#exportBtn").click()]);
   const buffer=fs.readFileSync(await dl.path());
   p.once("dialog",d=>d.accept());
   await p.locator("#resetBtn").click();
   await p.locator('.nav[data-view="results"]').click();
   await p.locator("#importMain").setInputFiles({name:"hauptergebnis.json",mimeType:"application/json",buffer});
   await p.waitForFunction(()=>document.querySelector("#mainImportStatus").textContent.includes("importiert"));
   await p.locator('.nav[data-view="autism"]').click();
   assert.equal(await p.locator("#aqScore").inputValue(),"7");
   assert.equal(await p.locator("#aqNote").inputValue(),"yes");
   await p.locator('.nav[data-view="asrs"]').click();
   assert.match(await p.locator("#asrsResult").innerText(),/1 von 6/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });

 await run("Klare Auswertung: unvollständige, positive und getrennte Ergebnisse in Alltagssprache",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="results"]').click();
   let text=await p.locator("#resultCards").innerText();
   assert.match(text,/Noch nicht ausgewertet/);
   assert.match(text,/Was bedeutet es nicht/);
   assert.match(text,/Nächster Schritt/);
   assert.equal(await p.locator("#results .result-visuals img").count(),3);
   assert.match(await p.locator("#results .result-visuals").innerText(),/Aufmerksamkeit und Ablenkung/);
   assert.equal(await p.locator("#clinicalOrientation .next-step-list li").count(),4);
   assert.match(await p.locator("#clinicalOrientation").innerText(),/Gesprächsgrundlage/);
   assert.match(await p.locator("#clinicalOrientation").innerText(),/nicht als Beweis oder Diagnose/);
   assert.match(await p.locator("#clinicalOrientation").innerText(),/Psychotherapie/);
   await p.locator('.nav[data-view="asrs"]').click();
   for(let i=0;i<6;i++){const v=[2,2,2,3,0,0][i];await p.locator('label[for="asrs_'+i+'_'+v+'"]').click();}
   await p.locator('.nav[data-view="results"]').click();
   text=await p.locator("#resultCards").innerText();
   assert.match(text,/Hinweis auf weiteres Abklärungsbedürfnis/);
   assert.match(text,/4 von 6/);
   assert.match(text,/keine Diagnose/);
   assert.match(text,/keine Wahrscheinlichkeit/);
   await p.locator('.nav[data-view="autism"]').click();
   await p.locator('label[for="aut_0_3"]').click();
   assert.match(await p.locator("#autResult").innerText(),/Das bedeutet nicht/);
   await p.locator('.nav[data-view="audhd"]').click();
   assert.match(await p.locator("#audhdResult").innerText(),/kein AuDHS-Nachweis/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("41-Fragen-Bogen: Ergebnis erklärt Beispiele, Lebensphasen und Grenzen",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   let text=await p.locator("#report").innerText();
   assert.match(text,/0 von 41 Fragen/);
   assert.match(text,/noch offen/);
   await p.locator('label[for="r_adult_0_3"]').click();
   await p.locator('label[for="r_child_0_4"]').click();
   text=await p.locator("#report").innerText();
   assert.match(text,/Im Erwachsenenalter wurden 1 von 18 Alltagsthemen/);
   assert.match(text,/Einzelheiten überblicken/);
   assert.match(text,/Kindheit – rückblickend/);
   assert.match(text,/keine Diagnosegrenze/);
   assert.match(text,/Was wäre als Nächstes sinnvoll/);
   assert.equal(await p.locator("#report .eval-illustrations img").count(),3);
   assert.equal(await p.locator("#report .consultation-steps li").count(),4);
   assert.match(await p.locator("#report .consultation-guide").innerText(),/ASRS-6/);
   assert.match(await p.locator("#report .consultation-guide").innerText(),/Impulskäufe/);
   assert.match(await p.locator("#report .consultation-guide").innerText(),/nicht als Beweis oder Diagnose/);
   assert.ok(await p.locator('#report [role="img"][aria-label^="Grafik:"]').count()>0);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });

 await run("Haupt-App: Download, sichtbarer JSON-Text, Wiederholung und Fallback",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="asrs"]').click();
   await p.locator('label[for="asrs_0_2"]').click();
   await p.locator('.nav[data-view="results"]').click();
   const [dl]=await Promise.all([p.waitForEvent("download"),p.locator("#exportBtn").click()]);
   assert.equal(dl.suggestedFilename(),"neurokompass-lernauswertung.json");
   const raw=await p.locator("#exportJsonText").inputValue();
   assert.equal(JSON.parse(raw).asrs.antworten[0],2);
   assert.equal(await p.locator("#exportPanel").isVisible(),true);
   const [again]=await Promise.all([p.waitForEvent("download"),p.locator("#saveFile").click()]);
   assert.equal(again.suggestedFilename(),"neurokompass-lernauswertung.json");
   await p.locator("#shareFile").click();
   assert.match(await p.locator("#exportStatus").innerText(),/Teilen nicht möglich|nicht verfügbar|nicht unterstützt/);
   await p.locator("#closeExport").click();
   assert.equal(await p.locator("#exportPanel").isVisible(),false);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Übungsbogen: Download plus sichtbarer JSON-Text für iOS/Android",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   await p.locator('label[for="r_adult_0_3"]').click();
   const [dl]=await Promise.all([p.waitForEvent("download"),p.locator("#export").click()]);
   assert.equal(dl.suggestedFilename(),"adhs-uebungstest-ergebnis.json");
   const raw=await p.locator("#exerciseJsonText").inputValue();
   assert.equal(JSON.parse(raw).heute[0],3);
   assert.equal(await p.locator("#exerciseExportPanel").isVisible(),true);
   const [again]=await Promise.all([p.waitForEvent("download"),p.locator("#downloadAgain").click()]);
   assert.equal(again.suggestedFilename(),"adhs-uebungstest-ergebnis.json");
   await p.locator("#shareExercise").click();
   assert.match(await p.locator("#exerciseExportStatus").innerText(),/Teilen nicht möglich|nicht verfügbar/);
   await p.locator("#closeExerciseExport").click();
   assert.equal(await p.locator("#exerciseExportPanel").isVisible(),false);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Ältere lokal gespeicherte Übungsantworten erhalten neuen Erzählbericht",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   const fixture={
     active:true,data:{
       typ:"NeuroKompass selbst formulierter ADHS-Übungstest",stand:"2026-11-10",hinweis:"kein diagnostischer Test",fiktiverFall:false,
       heute:[3,...Array(17).fill(null)],kindheit:[4,...Array(17).fill(null)],
       lebensbereiche:[2,null,null,null,null],notizen:Array(18).fill("")
     }
   };
   await p.evaluate(v=>localStorage.setItem("neurokompass.exercise.v1",JSON.stringify(v)),fixture);
   await p.reload();
   assert.match(await p.locator("#progressNumber").innerText(),/3 von 41/);
   const report=await p.locator("#narrativeReport").innerText();
   assert.match(report,/Ausführlicher Auswertungstext/);
   assert.match(report,/Einzelheiten überblicken/);
   assert.match(report,/Auswirkungen im Alltag/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Ältere lokal gespeicherte Haupt-App-Antworten erhalten neuen Bericht",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   const fixture={
    active:true,
    data:{
      version:1,
      answers:{asrs:[2,2,2,3,0,0],critA:Array(18).fill(null),critC:Array(18).fill(null),aut:Array(12).fill(null),notes:Array(18).fill(""),domains:[]},
      ui:{onset:"",duration:"",contexts:"",alternatives:"",aqNote:"",aqScore:"",evidence:""},
      practice:null
    }
   };
   await p.evaluate(v=>localStorage.setItem("neurokompass.main.v1",JSON.stringify(v)),fixture);
   await p.reload();
   await p.locator('.nav[data-view="results"]').click();
   const report=await p.locator("#mainNarrativeReport").innerText();
   assert.match(report,/Ausführlicher Auswertungstext/);
   assert.match(report,/4 von 6 Antworten/);
   assert.match(report,/keine ADHS-, Autismus- oder AuDHS-Diagnose/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });

 await run("Autismusfragen: zwölf Einzelschritte mit Alltagserklärung und Zurück/Weiter",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="autism"]').click();
   assert.equal(await p.locator("#autQuestions .question").count(),1);
   assert.match(await p.locator("#autStepProgress").innerText(),/Frage 1 von 12/);
   assert.match(await p.locator("#autQuestions").innerText(),/Konkretes Beispiel/);
   await p.locator('label[for="aut_0_3"]').click();
   await p.locator("#autNext").click();
   assert.match(await p.locator("#autStepProgress").innerText(),/Frage 2 von 12/);
   assert.equal(await p.locator("#autQuestions .question").count(),1);
   await p.locator('label[for="aut_1_4"]').click();
   await p.locator("#autPrev").click();
   assert.equal(await p.locator('input[id="aut_0_3"]').isChecked(),true);
   await p.locator("#autNext").click();
   assert.equal(await p.locator('input[id="aut_1_4"]').isChecked(),true);
   assert.match(await p.locator("#autResult").innerText(),/1 von 4 mit „oft“ oder „sehr oft“/);
   assert.match(await p.locator("#autResult").innerText(),/alternative oder zurückhaltende Antworten/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Autismusantworten: unklar, situationsabhängig und übersprungen sind kein Ja",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="autism"]').click();
   await p.locator('label[for="aut_0_8"]').click();
   await p.locator("#autNext").click();
   await p.locator('label[for="aut_1_5"]').click();
   await p.locator("#autNext").click();
   await p.locator('label[for="aut_2_6"]').click();
   await p.locator("#autNext").click();
   await p.locator('label[for="aut_3_7"]').click();
   let text=await p.locator("#autResult").innerText();
   assert.match(text,/0 von 4 mit „oft“ oder „sehr oft“/);
   assert.match(text,/3 alternative oder zurückhaltende Antworten/);
   await p.locator("#autNext").click();
   await p.locator("#autSkip").click();
   assert.match(await p.locator("#autStepProgress").innerText(),/Frage 6 von 12/);
   await p.locator('.nav[data-view="results"]').click();
   assert.match(await p.locator("#resultCards").innerText(),/0 von 4/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Alte gespeicherte Autismusantworten 0–3 bleiben gleich",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   const fixture={active:true,data:{version:1,
     answers:{asrs:Array(6).fill(null),critA:Array(18).fill(null),critC:Array(18).fill(null),
       aut:[3,2,1,0,...Array(8).fill(null)],notes:Array(18).fill(""),domains:[]},
     ui:{onset:"",duration:"",contexts:"",alternatives:"",aqNote:"",aqScore:"",evidence:""},
     practice:null}};
   await p.evaluate(v=>localStorage.setItem("neurokompass.main.v1",JSON.stringify(v)),fixture);
   await p.reload();await p.locator('.nav[data-view="autism"]').click();
   assert.equal(await p.locator("#aut_0_3").isChecked(),true);
   assert.match(await p.locator("#autResult").innerText(),/2 von 4 mit „oft“ oder „sehr oft“/);
   await p.locator("#autNext").click();assert.equal(await p.locator("#aut_1_2").isChecked(),true);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Ruhemodus bleibt auf der jeweiligen Seite beim Neuladen aktiv",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator("#calmModeBtn").click();
   assert.equal(await p.locator("#calmModeBtn").getAttribute("aria-pressed"),"true");
   assert.equal(await p.locator("html").getAttribute("data-calm"),"true");
   await p.reload();
   assert.equal(await p.locator("html").getAttribute("data-calm"),"true");
   await p.locator("#calmModeBtn").click();
   assert.equal(await p.locator("html").getAttribute("data-calm"),"false");
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Erweiterte Übung: situationsabhängig / nicht anwendbar korrekt gespeichert und importiert",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   await p.locator('label[for="r_adult_0_6"]').click();
   await p.locator('label[for="r_child_0_7"]').click();
   assert.match(await p.locator("#report").innerText(),/2 von 41/);
   const [dl]=await Promise.all([p.waitForEvent("download"),p.locator("#export").click()]);
   const buffer=fs.readFileSync(await dl.path());
   const obj=JSON.parse(buffer.toString("utf8"));
   assert.equal(obj.heute[0],6);assert.equal(obj.kindheit[0],7);
   await p.locator("#importAnswers").setInputFiles({name:"antworten.json",mimeType:"application/json",buffer});
   await p.waitForFunction(()=>document.querySelector("#importStatus").textContent.includes("importiert"));
   assert.match(await p.locator("#report").innerText(),/2 von 41/);
   assert.match(await p.locator("#narrativeReport").innerText(),/Ausführlicher Auswertungstext/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Autismus: freiwillige Ressourcen im Bericht, Altdatei ohne Ressourcen weiterhin gültig",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="autism"]').click();
   await p.locator("#strengthsNote").fill("Genaue Beobachtung und Interesse an Karten");
   await p.locator("#supportsNote").fill("Schriftliche Absprachen helfen");
   await p.locator('.nav[data-view="results"]').click();
   const report=await p.locator("#mainNarrativeReport").innerText();
   assert.match(report,/Genaue Beobachtung und Interesse an Karten/);
   assert.match(report,/Schriftliche Absprachen helfen/);
   assert.match(report,/nicht diagnostisch bewertet/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });

 await run("100-Fragen-Vertiefung: Antwort, Navigation, Auswertung und Bericht",async()=>{
  const x=await open(browser,"vertiefung.html");const p=x.page;try{
   assert.match(await p.locator("main").innerText(),/ca\. 30–45 Minuten/);
   assert.match(await p.locator('nav[aria-label="Brotkrumennavigation"]').innerText(),/Start.*Selbsttests.*Vertiefung/);
   assert.match(await p.locator("#onboarding").innerText(),/ersetzen aber keine validierte klinische Auswertung/);
   await p.locator("#save").check();
   await p.locator("#start").click();
   assert.match(await p.locator("#progress-number").innerText(),/Frage 1 von 100/);
   await p.locator('#options [data-answer="3"]').click();
   assert.equal(await p.evaluate(()=>Number.isFinite(JSON.parse(localStorage.getItem("neurokompass.vertiefung100.v1")).updatedAt)),true);
   await p.locator("#next").click();
   assert.match(await p.locator("#progress-number").innerText(),/Frage 2 von 100/);
   await p.locator("#finish").click();
   assert.match(await p.locator("#summary").innerText(),/36|32/);
   const txt=await p.locator("#report-copy").inputValue();
   assert.match(txt,/Anamnesevertiefung|ANAMNESEVERTIEFUNG/);
   assert.match(txt,/Oft/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Arztgespräch: anonyme Vorlage, Brudervorgeschichte und HTML-Sicherheit",async()=>{
  const x=await open(browser,"arztgespraech.html");const p=x.page;try{
   await p.locator("#fillCase").click();
   assert.match(await p.locator("#family").inputValue(),/Bruder.*ADHS.*Autismus/);
   assert.match(await p.locator("#work").inputValue(),/Systemadministrator/);
   await p.locator("#family").fill('<b>Privat</b>');
   const report=await p.locator("#report-body").innerText();
   assert.match(report,/<b>Privat<\/b>/);
   assert.equal(await p.locator("#report-body b").filter({hasText:"Privat"}).count(),0);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });


 await run("Abklärungsorientierung: ASRS und AQ-10 getrennt, gemeinsame Fragestellung",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="asrs"]').click();
   for(let i=0;i<6;i++)await p.locator('label[for="asrs_'+i+'_'+[2,2,2,3,0,0][i]+'"]').click();
   await p.locator('.nav[data-view="autism"]').click();
   await p.locator("#aqScore").fill("6");
   await p.locator("#aqNote").selectOption("yes");
   await p.locator('.nav[data-view="results"]').click();
   const body=await p.locator("#clinicalOrientation").innerText();
   assert.match(body,/ASRS-Screening-Richtwert erreicht/);
   assert.match(body,/Original-AQ-10: NICE-Richtwert erreicht/);
   assert.match(body,/ADHS und Autismus gemeinsam \(AuDHS\)/);
   assert.match(body,/keine Diagnose/i);
   assert.match(await p.locator("#mainNarrativeReport").innerText(),/Diagnostische Möglichkeiten und nächste Schritte/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("Vertiefungsbogen: getrennte häufige Themen und Entwicklungslücken in Orientierung",async()=>{
  const x=await open(browser,"vertiefung.html");const p=x.page;try{
   await p.locator("#start").click();
   await p.locator('#options [data-answer="4"]').click();
   await p.locator("#jump").selectOption("1");
   await p.locator('#options [data-answer="3"]').click();
   await p.locator("#finish").click();
   const body=await p.locator("#orientation").innerText();
   assert.match(body,/ADHS-Fachabklärung/);
   assert.match(body,/Autismus-Fachabklärung/);
   assert.match(body,/AuDHS/);
   assert.match(body,/Kindheit/);
   assert.match(body,/keine.*Diagnose|keine automatische.*Diagnose|nicht validiert/i);
   assert.match(await p.locator("#report-copy").inputValue(),/DIAGNOSTISCHE ORIENTIERUNG/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });
 await run("41-Fragen-Übungstest: separat begründete Orientierung ohne Autismusdiagnose",async()=>{
  const x=await open(browser,"uebungstest.html");const p=x.page;try{
   p.once("dialog",d=>d.accept());
   await p.locator("#demo").click();
   const body=await p.locator("#report").innerText();
   assert.match(body,/Diagnostische Orientierung/i);
   assert.match(body,/ADHS als Gesprächsfrage/);
   assert.match(body,/Autismus \/ AuDHS/);
   assert.match(body,/keine.*Diagnose|keine.*Wahrscheinlichkeit/i);
   assert.match(await p.locator("#narrativeReport").innerText(),/Diagnostische Orientierung für das Gespräch/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });


 await run("41er JSON-Import: Abklärungsorientierung aktualisiert sich ohne Neuladen",async()=>{
  const x=await open(browser,"index.html");const p=x.page;try{
   await p.locator('.nav[data-view="results"]').click();
   assert.match(await p.locator("#clinicalOrientation").innerText(),/Noch nicht beurteilbar/);
   const example={heute:Array(18).fill(null),kindheit:Array(18).fill(null),lebensbereiche:Array(5).fill(null),notizen:Array(18).fill("")};
   example.heute[0]=4;
   example.kindheit[0]=1;
   await p.locator("#importPractice").setInputFiles({name:"anonym-uebungstest.json",mimeType:"application/json",buffer:Buffer.from(JSON.stringify(example),"utf8")});
   await p.waitForFunction(()=>document.getElementById("practiceImportStatus").textContent.includes("erfolgreich"));
   const after=await p.locator("#clinicalOrientation").innerText();
   assert.match(after,/ADHS-bezogene Lernangaben vorhanden/);
   assert.match(after,/Kindheitsangaben/);
   assert.doesNotMatch(after,/Für mindestens.*fehlen.*Kindheitsangaben/);
   await p.locator("#clearPracticeImport").click();
   assert.match(await p.locator("#clinicalOrientation").innerText(),/Noch nicht beurteilbar/);
   assert.deepEqual(x.errors,[]);
  }finally{await close(x)}
 });

 await run("PDF-Ausgabe enthält ausgeklappte Berichte auch nach vorherigem Einklappen",async()=>{
  for(const [file,section,printButton] of [["index.html","mainNarrativeDetails","printBtn"],["uebungstest.html","exerciseNarrativeDetails","print"]]){
   const x=await open(browser,file);const p=x.page;try{
    if(file==="index.html")await p.locator('.nav[data-view="results"]').click();
    await p.locator("#"+section+" summary").click();
    assert.equal(await p.locator("#"+section).evaluate(el=>el.open),false);
    await p.evaluate(()=>{window.__testPrinted=false;window.print=()=>{window.__testPrinted=true;}});
    await p.locator("#"+printButton).click();
    assert.equal(await p.locator("#"+section).evaluate(el=>el.open),true);
    assert.equal(await p.evaluate(()=>window.__testPrinted),true);
    assert.deepEqual(x.errors,[]);
   }finally{await close(x)}
  }
 });
 await run("Mobilansicht 390px: keine ungewollte horizontale Seitenüberbreite",async()=>{
  for(const filename of URLS){const x=await open(browser,filename,true);try{
   const dims=await x.page.evaluate(()=>({page:document.documentElement.scrollWidth,window:window.innerWidth}));
   assert(dims.page<=dims.window+2,filename+" "+JSON.stringify(dims));
   assert.deepEqual(x.errors,[],filename+" "+x.errors.join(" "));
  }finally{await close(x)}}
 });
 }finally{await browser.close()}
 console.log("\nBrowser QA: "+passed+" bestanden, "+failed+" fehlgeschlagen.");
 if(failed)process.exitCode=1;
}
main().catch(e=>{console.error(e);process.exitCode=1});
