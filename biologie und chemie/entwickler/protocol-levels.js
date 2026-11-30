(function(){
'use strict';
const KEY='chemie8-protocol-writing-v1',el=id=>document.getElementById(id),root=el('page-protocoltrainer');
let data={level:1,cases:chemistryErrorProtocols.map(()=>({chosen:[],repairs:{},checked:{},text:{},fullChecks:[],compared:false,fullCompared:false,done2:false,done3:false}))};
try{const saved=JSON.parse(localStorage.getItem(KEY)||'null');if(saved&&Array.isArray(saved.cases))data={...data,...saved,cases:data.cases.map((c,i)=>({...c,...saved.cases[i]}))};}catch(e){}
if(![1,2,3].includes(Number(data.level)))data.level=1;data.level=Number(data.level);
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data))}catch(e){}};
const index=()=>Number(el('peCase').value)||0,current=()=>data.cases[index()],task=()=>chemistryErrorProtocols[index()];
const contexts=[
 'Zwei gleich große Stäbe aus Metall und Glas tragen gleichartige Teelichter mit anfangs festem Wachs. Die Stäbe werden unter vergleichbaren Bedingungen von der Lehrkraft erwärmt. An einer entfernten Stelle des Metallstabs wird das Wachs früher flüssig als am Glasstab.',
 'Reines Wasser wird unter Aufsicht bei gleichbleibendem normalem Luftdruck erwärmt. Die protokollierten Temperaturen sind nacheinander 20 °C, 60 °C, 100 °C und während des weiteren Siedens ungefähr 100 °C.',
 'Der vorgegebene Modellwert lautet: Bei 20 °C lösen sich in 200 g Wasser etwa 72 g Kochsalz. Im Übungsversuch werden 80 g Kochsalz zugegeben. Nach genügend Zeit und Rühren bleibt bei gleicher Temperatur ein Bodensatz.',
 'Eine Wasserprobe wird mit einem geeigneten Messzylinder mit Skala untersucht. Die Skala wird auf Augenhöhe abgelesen. Abgelesen werden 50 ml. Weitere Stoffprüfungen wurden nicht durchgeführt.',
 'Es werden ausschließlich virtuelle Flammenbilder verglichen. Die gelbe Flamme ist gut sichtbar; im Modell ist eine Rußbildung dargestellt. Die blaue Flamme besitzt einen erkennbaren inneren Kegel. Das Modell misst keine Temperaturen.',
 'Salz und Zucker werden bei gleicher Temperatur mit jeweils gleicher Wassermasse und gewogenen Stoffportionen verglichen. Mengen und Bodensatz werden dokumentiert. Eine genaue Zeitmessung wurde nicht durchgeführt.'
];
const fields=['Fragestellung','Material / Aufbau','Durchführung','Beobachtung','Auswertung'];
const criteria=['Meine Fragestellung passt zum beschriebenen Versuch.','Material und Aufbau sind passend und enthalten keine erfundenen Geräte.','Die Durchführung ist nachvollziehbar und berücksichtigt die Aufsicht; ich ergänze keine erfundenen Messwerte.','Die Beobachtung enthält nur vorgegebene sichtbare Veränderungen und Messwerte mit Einheiten.','Die Auswertung erklärt die Beobachtungen fachlich passend und beantwortet die Frage.'];
const levelLabel=document.createElement('label');levelLabel.textContent='Schwierigkeitsstufe';const select=document.createElement('select');select.id='peLevel';select.setAttribute('aria-label','Schwierigkeitsstufe');['1 · Fehler finden und Verbesserungen auswählen','2 · Fehlerzahl unbekannt und selbst verbessern','3 · Ein vollständiges Protokoll schreiben'].forEach((t,i)=>{const o=document.createElement('option');o.value=String(i+1);o.textContent=t;select.appendChild(o)});levelLabel.appendChild(select);el('peCase').before(levelLabel);const progress=document.createElement('p');progress.id='paProgress';progress.className='small';el('peTotal').after(progress);
const writing=document.createElement('section');writing.id='peWritingFields';writing.hidden=true;el('peSentences').after(writing);
root.querySelector('.page-head p').textContent='Sechs fiktive Übungsprotokolle mit richtigen und fehlerhaften Aussagen. Wähle deine Stufe: zuerst Fehler finden, dann selbst verbessern, schließlich ein vollständiges Protokoll verfassen.';
const instruction=el('peCaseTitle').nextElementSibling;
function status(){progress.textContent=`Aufbaustufe: ${data.cases.filter(c=>c.done2).length}/6 bearbeitet · Schreibstufe: ${data.cases.filter(c=>c.done3).length}/6 selbst geprüft.`}
function checkLabel(text,checked,onChange){const label=document.createElement('label');label.className='lu-check';const box=document.createElement('input');box.type='checkbox';box.checked=checked;box.addEventListener('change',()=>onChange(box.checked));label.append(box,document.createTextNode(text));return label}
function show(){
 select.value=String(data.level);const l=data.level,s=current(),q=task();el('peSentences').hidden=l===3;writing.hidden=l!==3;el('peCheck').hidden=l===3;el('peHint').hidden=l===3;el('peRepairs').hidden=true;el('peSolution').hidden=true;el('peHintText').hidden=true;el('peFeedback').hidden=l===3;
 if(l===1){let basic={};try{basic=JSON.parse(localStorage.getItem('chemie5-protocol-errors-v1')||'{}').cases?.[index()]||{}}catch(e){}el('peRepairs').hidden=!basic.unlocked;el('peSolution').hidden=!basic.done;el('peRepairTitle').textContent='Schritt 2: Verbessere die Fehler';el('peRepairCheck').textContent='Verbesserungen prüfen';instruction.textContent='Schritt 1: Markiere genau die drei fehlerhaften Aussagen. Tippe erneut, um eine Markierung zurückzunehmen.';status();return}
 if(l===2){instruction.textContent='Markiere die fehlerhaften Aussagen. In dieser Stufe wird die Fehlerzahl vorher nicht genannt. Anschließend formulierst du eigene Verbesserungen.';el('peSentences').replaceChildren();q.lines.forEach((line,i)=>{const label=document.createElement('label');label.className='pe-line';const box=document.createElement('input');box.type='checkbox';box.dataset.paLine=String(i);box.checked=s.chosen.includes(i);box.addEventListener('change',()=>{s.chosen=box.checked?[...new Set([...s.chosen,i])]:s.chosen.filter(n=>n!==i);save()});label.append(box,document.createTextNode(`${i+1}. ${line.text}`));el('peSentences').appendChild(label)});el('peFeedback').textContent='Markiere die Aussagen, die du fachlich verbessern würdest.';if(s.unlocked)freeRepairs();}
 if(l===3){instruction.textContent='Schreibe ein vollständiges Protokoll aus den vorgegebenen Angaben. Vergleiche es danach mit Kriterien. Deine Texte werden nicht automatisch benotet.';renderWriting()}
 status();
}
function freeRepairs(){const s=current(),q=task();el('peRepairs').hidden=false;el('peRepairTitle').textContent='Eigene Verbesserungen formulieren';el('peRepairInputs').replaceChildren();q.lines.forEach((line,i)=>{if(!line.fix)return;const box=document.createElement('div');box.className='pe-repair';const label=document.createElement('label');label.textContent=`Verbessere Satz ${i+1}: ${line.text}`;const input=document.createElement('textarea');input.className='pe-free-repair';input.rows=3;input.dataset.paRepair=String(i);input.value=typeof s.repairs[i]==='string'?s.repairs[i]:'';input.addEventListener('input',()=>{s.repairs[i]=input.value;save()});label.appendChild(input);box.appendChild(label);if(s.compared){const model=document.createElement('p');model.textContent='Mögliche Verbesserung: '+line.fix;const why=document.createElement('p');why.textContent='Erklärung: '+line.why;box.append(model,why,checkLabel('Meine Formulierung sagt fachlich dasselbe, auch wenn die Wörter anders sind.',!!s.checked[i],value=>{s.checked[i]=value;save()}))}el('peRepairInputs').appendChild(box)});el('peRepairCheck').textContent=s.compared?'Eigene Prüfung speichern':'Mit Musterformulierungen vergleichen';el('peRepairFeedback').textContent=s.compared?'Vergleiche die Bedeutung, nicht nur einzelne Wörter. Die Häkchen sind deine Selbsteinschätzung.':'Schreibe zuerst deine eigenen Verbesserungen.';}
function renderWriting(){const s=current();writing.replaceChildren();const context=document.createElement('div');context.className='notebox';context.textContent='Vorgegebene Angaben: '+contexts[index()];writing.appendChild(context);fields.forEach((field,i)=>{const label=document.createElement('label');label.textContent=field;const input=document.createElement('textarea');input.rows=i===4?5:3;input.dataset.paField=String(i);input.setAttribute('aria-label',field+' im eigenen Protokoll');input.value=typeof s.text[i]==='string'?s.text[i]:'';input.addEventListener('input',()=>{s.text[i]=input.value;save()});label.appendChild(input);writing.appendChild(label)});const button=document.createElement('button');button.type='button';button.className='btn primary';button.textContent='Mein Protokoll mit Kriterien vergleichen';button.addEventListener('click',()=>{s.fullCompared=true;save();renderWriting()});writing.appendChild(button);if(s.fullCompared){const rubric=document.createElement('div');rubric.className='lu-rubric';const note=document.createElement('p');note.textContent='Selbstprüfung – keine automatische Textnote. Besprich unklare Punkte mit der Lehrkraft.';rubric.appendChild(note);criteria.forEach((text,i)=>rubric.appendChild(checkLabel(text,!!s.fullChecks[i],value=>{s.fullChecks[i]=value;save()})));const examples=document.createElement('details');const summary=document.createElement('summary');summary.textContent='Fachlich passende Aussagen zum Vergleichen';examples.appendChild(summary);task().lines.forEach(line=>{const p=document.createElement('p');p.textContent=line.fix||line.text;examples.appendChild(p)});rubric.appendChild(examples);const done=document.createElement('button');done.className='btn';done.textContent='Protokoll als selbst geprüft speichern';const result=document.createElement('p');result.setAttribute('role','status');done.addEventListener('click',()=>{const ok=fields.every((f,i)=>(s.text[i]||'').trim().length>0)&&criteria.every((c,i)=>s.fullChecks[i]);result.textContent=ok?'Alle Abschnitte sind geschrieben und anhand der Kriterien selbst geprüft. Eine Lehrkraft kann deine fachliche Bewertung bestätigen.':'Schreibe alle Abschnitte und vergleiche jeden mit den Kriterien.';if(ok)s.done3=true;save();status()});rubric.append(done,result);writing.appendChild(rubric)}}
root.addEventListener('click',e=>{if(data.level===1)return;const id=e.target.closest('button')?.id;if(!['peCheck','peRepairCheck','peHint','peReset','peNext','pePrint'].includes(id))return;e.preventDefault();e.stopImmediatePropagation();const s=current(),q=task();
 if(id==='peCheck'){const errors=q.lines.map((l,i)=>l.fix?i:-1).filter(i=>i>=0),ok=errors.every(i=>s.chosen.includes(i))&&s.chosen.every(i=>errors.includes(i));el('peFeedback').textContent=ok?'Alle fehlerhaften Aussagen gefunden. Formuliere jetzt eigene Verbesserungen.':'Die Auswahl passt noch nicht vollständig. Prüfe auch, ob du richtige Aussagen markiert hast.';if(ok){s.unlocked=true;freeRepairs()}save()}
 if(id==='peRepairCheck'){const errors=q.lines.map((l,i)=>l.fix?i:-1).filter(i=>i>=0);if(!errors.every(i=>(s.repairs[i]||'').trim())){el('peRepairFeedback').textContent='Schreibe zuerst zu jedem gefundenen Fehler eine eigene Verbesserung.';return}if(!s.compared){s.compared=true;freeRepairs()}else{const ok=errors.every(i=>s.checked[i]);el('peRepairFeedback').textContent=ok?'Die eigenen Verbesserungen wurden mit den Musterformulierungen verglichen. Deine Selbsteinschätzung ist gespeichert.':'Vergleiche jede eigene Formulierung mit der fachlichen Bedeutung der Musterlösung.';if(ok)s.done2=true;status()}save()}
 if(id==='peHint'){el('peHintText').textContent=q.hint;el('peHintText').hidden=false}
 if(id==='peReset'){data.cases[index()]={chosen:[],repairs:{},checked:{},text:{},fullChecks:[],compared:false,fullCompared:false,done2:false,done3:false};save();show()}
 if(id==='peNext'){el('peCase').value=String((index()+1)%6);el('peCase').dispatchEvent(new Event('change',{bubbles:true}))}
 if(id==='pePrint')printAdvanced();
},true);
function printAdvanced(){let doc=el('cePrintDocument');if(!doc){doc=document.createElement('div');doc.id='cePrintDocument';document.body.appendChild(doc)}doc.replaceChildren();chemistryErrorProtocols.forEach((q,i)=>{const section=document.createElement('section');section.className='pe-print-case';const title=document.createElement('h1');title.textContent=`Stufe ${data.level}: ${q.title}`;section.appendChild(title);if(data.level===2){const p=document.createElement('p');p.textContent='Finde die fehlerhaften Aussagen und schreibe eigene Verbesserungen. Die Fehlerzahl ist nicht vorgegeben.';const list=document.createElement('ol');q.lines.forEach(line=>{const li=document.createElement('li');li.textContent=line.text;list.appendChild(li)});section.append(p,list);for(let j=0;j<8;j++){const line=document.createElement('div');line.className='ce-print-line';section.appendChild(line)}}else{const context=document.createElement('p');context.textContent='Vorgegebene Angaben: '+contexts[i];section.appendChild(context);fields.forEach(field=>{const h=document.createElement('h3');h.textContent=field;const space=document.createElement('div');space.className='lu-print-space';space.style.height='85px';section.append(h,space)})}doc.appendChild(section)});document.body.classList.add('ce-printing');window.print()}
select.addEventListener('change',()=>{data.level=Number(select.value);save();el('peCase').dispatchEvent(new Event('change',{bubbles:true}))});el('peCase').addEventListener('change',show);
select.value=String(data.level);show();
})();

document.addEventListener("DOMContentLoaded", () => {
  const box = document.getElementById("salzprotokoll");
  const form = box.querySelector("form");
  const transfer = box.querySelector("#salz-transfer");
  const feedback = form.querySelector("[role=status]");
  const hints = {
    lassen: "Schau auf den zweiten Satz. Eine Kamera könnte zeigen, dass keine Körner mehr zu sehen sind. Welche Überschrift passt dazu?",
    beide: "Eine Kamera kann Körner zeigen. Dass sich das Salz gelöst hat, erschließt Maja aus dem Ergebnis. Prüfe die erste Überschrift noch einmal.",
    tauschen: "Genau. Unter Beobachtung gehört, dass keine Körner mehr zu sehen sind. Das Lösen ist Majas Erklärung dafür."
  };
  form.onchange = () => { feedback.textContent = ""; };
  form.onsubmit = event => {
    event.preventDefault();
    const choice = form.elements.ordnung.value;
    feedback.textContent = hints[choice];
    if (choice === "tauschen") transfer.hidden = false;
  };
  for (const field of transfer.querySelectorAll("textarea")) {
    const key = "chemie.salzprotokoll." + field.name;
    try { field.value = localStorage.getItem(key) || ""; } catch {}
    field.oninput = () => { try { localStorage.setItem(key, field.value); } catch {} };
  }
  function openLinkedTask() {
    if (location.hash === "#salzprotokoll") { box.open = true; box.scrollIntoView(); }
  }
  openLinkedTask();
  window.addEventListener("hashchange", openLinkedTask);
});
