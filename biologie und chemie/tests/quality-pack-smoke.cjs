// Smoke-Test für das Qualitätspaket: Leitner-Wiederholung, Ernstfall-Timer,
// Sitzungs-Verlinkung und PWA-Dateien. Läuft wie die übrigen Tests offline (file://).
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {pathToFileURL}=require('node:url'),browsers=require('playwright');
const engine=process.env.CHEMIE_BROWSER||'chromium';
const dir=path.resolve(__dirname,'..');
const app=path.join(dir,'Chemie_Entdeckerlabor_V7_2.html');
(async()=>{
 // PWA-Dateien vorhanden und Manifest gültig
 for(const f of ['chemie-sw.js','chemie-app.webmanifest','chemie-icon-192.png','chemie-icon-512.png','chemie-icon-180.png'])
  assert(fs.existsSync(path.join(dir,f)),'PWA-Datei fehlt: '+f);
 const manifest=JSON.parse(fs.readFileSync(path.join(dir,'chemie-app.webmanifest'),'utf8'));
 assert.equal(manifest.start_url,'./Chemie_Entdeckerlabor_V7_2.html');
 assert(manifest.icons.length>=3,'Manifest braucht Icons');
 // Sitzung 1 trägt den Banner zur Sitzung 2
 assert(fs.readFileSync(path.join(dir,'Chemie_Entdeckerlabor_V7_1_Geprueft.html'),'utf8').includes('href="Chemie_Entdeckerlabor_V7_2.html"'),'V7_1-Banner fehlt');

 const browser=await browsers[engine].launch({headless:true});
 const p=await browser.newPage({viewport:{width:1280,height:900}}),errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(()=>{const apply=()=>{const s=document.createElement('style');s.textContent='*{scroll-behavior:auto!important}';document.head.appendChild(s)};document.readyState==='loading'?document.addEventListener('DOMContentLoaded',apply):apply()});
 await p.goto(pathToFileURL(app).href);

 // Seitenleiste verlinkt Sitzung 1; bei file:// wird kein Service Worker registriert
 assert.equal(await p.locator('.side-extlink').getAttribute('href'),'Chemie_Entdeckerlabor_V7_1_Geprueft.html');
 assert.equal(await p.locator('link[rel="manifest"]').count(),0,'Manifest-Link darf bei file:// nicht gesetzt sein');

 // Leitner: ohne Fehler keine Karte
 assert.equal(await p.locator('#leitnerHome').isVisible(),false,'Briefkasten erst nach Fehlern zeigen');

 // Eine Frage absichtlich falsch beantworten
 await p.evaluate(()=>navigate('quiz'));
 await p.evaluate(()=>startQuiz());
 const wrong=await p.evaluate(()=>{const q=state.quiz.questions[0];return [...document.querySelectorAll('[data-qopt]')].find(b=>Number(b.dataset.qopt)!==q.correct).dataset.qopt});
 await p.locator('[data-qopt="'+wrong+'"]').click();
 const stored=await p.evaluate(()=>JSON.parse(localStorage.getItem('chemie5-leitner-v1')));
 assert.equal(Object.values(stored.items).length,1,'Fehler landet im Leitner-Speicher');
 assert.equal(Object.values(stored.items)[0].b,1,'Neue Fehler starten in Fach 1');

 // Fälligkeit auf heute setzen → Karte bietet Wiederholung an
 await p.evaluate(()=>{const d=JSON.parse(localStorage.getItem('chemie5-leitner-v1'));Object.values(d.items).forEach(i=>i.due=Math.floor(Date.now()/86400000));localStorage.setItem('chemie5-leitner-v1',JSON.stringify(d))});
 await p.evaluate(()=>navigate('home'));
 await p.waitForTimeout(150);
 assert.equal(await p.locator('#leitnerHome').isVisible(),true,'Briefkasten sichtbar');
 await p.locator('[data-leitner-start]').click();
 assert.equal(await p.locator('#page-quiz').isVisible(),true,'Wiederholung öffnet den Wissenscheck');
 assert.equal(await p.evaluate(()=>state.quiz.mode),'leitner');
 // Richtig antworten → Frage steigt in Fach 2 auf
 const right=await p.evaluate(()=>state.quiz.questions[0].correct);
 await p.locator('[data-qopt="'+right+'"]').click();
 const after=await p.evaluate(()=>JSON.parse(localStorage.getItem('chemie5-leitner-v1')));
 assert.equal(Object.values(after.items)[0].b,2,'Richtige Wiederholung steigt auf');

 // Ernstfall-Modus: Timer läuft, Wortspeicher zu, Beenden stellt alles wieder her
 await p.evaluate(()=>navigate('probearbeit'));
 const banks=await p.locator('#cpForm .cp-bank').count();
 assert(banks>0,'Probearbeit hat Wortspeicher');
 await p.locator('#cpTimerStart').click();
 assert.equal(await p.locator('#cpTimerDisplay').isVisible(),true,'Timeranzeige sichtbar');
 assert.match(await p.locator('#cpTimerDisplay').textContent(),/45:00|44:5\d/,'Timer startet bei 45 Minuten');
 assert.equal(await p.locator('#cpForm .cp-bank:visible').count(),0,'Hilfen im Ernstfall-Modus zu');
 await p.locator('#cpTimerStop').click();
 assert.equal(await p.locator('#cpForm .cp-bank:visible').count(),banks,'Hilfen nach dem Beenden wieder da');
 assert.equal(await p.locator('#cpTimerDisplay').isVisible(),false);

 assert.deepEqual(errors,[],'Browser JS errors');
 await browser.close();
 console.log('PASS '+engine+': PWA-Dateien, Sitzungs-Links, Leitner-Briefkasten (Fach 1→2) und Ernstfall-Timer');
})().catch(e=>{console.error(e);process.exit(1)});
