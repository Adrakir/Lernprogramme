import {AnswerField} from './rechenhilfe';
import {followUps,separateAnswers,reasons} from '../lib/nachtraining';
import {storage,validLog,diagnose} from '../lib/lernwege';
import {read} from '../lib/lernpfad';
import {useEffect,useRef,useState} from 'react';
import {history,historyKey} from '../lib/lernpfad';
import {blank,checkSteps,defaultLimits,mockKey,paperTasks,restorePaper,results,validLimits,type Paper} from '../lib/pruefung';
import {exam2Generated,targetUnit} from '../lib/ka2';
import './probe.css';

export function gridPath(width:number,height:number){
 return Array.from({length:width/5+1},(_,i)=>'M'+5*i+' 0v'+height).join('')+
  Array.from({length:height/5+1},(_,i)=>'M0 '+5*i+'h'+width).join('')
}
function load(){
 try{const data=localStorage.getItem(mockKey);return {p:data?restorePaper(data):blank(),error:false}}
 catch{return {p:blank(),error:true}}
}
export function Exam2MockExams({standalone=false}:{standalone?:boolean}){
 const [log]=useState(()=>read(storage,validLog,[]));
 const [initial]=useState(load),[p,set]=useState(initial.p),[error,warn]=useState(initial.error);
 const [now,tick]=useState(Date.now),[all,expand]=useState(false),[send,confirm]=useState(false);
 const [scale,edit]=useState(p.limits);
 const title=useRef<HTMLHeadingElement>(null);
 const {variant,finished,deadline,answers,workAnswers,workCredit,limits,cursor}=p;
 const active=!!deadline&&!finished,remaining=Math.max(0,Math.ceil((deadline-now)/1000));
 const tasks=paperTasks(variant,p.edition),total=tasks.length;
 const {rows,correct,maximum,points,grade,open}=results(p);
 const items=followUps(p,log),pending=items.filter(v=>!v.done);
 const counts=finished?separateAnswers(p):null;
 const maxWork=(i:number)=>rows[i].max;
 useEffect(()=>{
  if(!finished||!deadline||!standalone)return;
  const entry={id:deadline,variant,correct,grade,groups:exam2Generated.map((_,k)=>rows.slice(3*k,3*k+3).filter(r=>r.ok).length)};
  try{localStorage.setItem(historyKey,JSON.stringify([entry,...history().filter(v=>v.id!==deadline)].slice(0,10)))}catch{warn(true)}
 },[finished,deadline,variant,correct,grade,standalone]);
 const done=tasks.filter((_,i)=>answers[i]?.trim()).length;
 useEffect(()=>{
  if(initial.error)return;
  try{localStorage.setItem(mockKey,JSON.stringify(p));warn(false)}catch{warn(true)}
 },[p]);
 useEffect(()=>{
  if(!active)return;
  function refresh(){const n=Date.now();tick(n);if(n>=deadline)set(v=>({...v,finished:true,submittedAt:v.deadline}))}
  refresh();const id=setInterval(refresh,500);
  document.addEventListener('visibilitychange',refresh);
  return ()=>{clearInterval(id);document.removeEventListener('visibilitychange',refresh)}
 },[active,deadline]);
 function change(patch:Partial<Paper>){
  set(v=>v.deadline&&!v.finished&&Date.now()>=v.deadline?{...v,finished:true,submittedAt:v.deadline}:{...v,...patch})
 }
 function jump(i:number){
  change({cursor:i});expand(false);
  requestAnimationFrame(()=>{title.current?.focus({preventScroll:true});title.current?.scrollIntoView({block:'start'})})
 }
 if(!standalone)return <section className="lw lw-box"><h3>Fünf Probeklassenarbeiten – KA 2</h3>
  <p>27 Aufgaben · 45 Minuten · eigene Prüfungsansicht mit Auswertung und Druckvorlagen</p>
  <a href="#probe-ka2">{active?'Prüfung fortsetzen':finished?'Auswertung öffnen':'Zur Probeklassenarbeit'}</a></section>;
 return <section className="lw mock lw-box">
 <div className="lw-row"><a href="#ka2">← Lernpfad</a>{!active&&<a href="#preparation">Zum Vorbereitungskurs</a>}</div>
 <h2>Fünf Probeklassenarbeiten – KA 2</h2>
 {p.edition===1&&<p>Diese Arbeit stammt aus der früheren Ausgabe. Ihre Aufgaben bleiben beim Fortsetzen unverändert.</p>}
 {error&&<p role="alert">Speichern nicht möglich. Vorhandene Daten bleiben erhalten. Bitte bleibe während der Prüfung auf dieser Seite.</p>}
 {!active&&<>
 <p>27 Aufgaben · {maximum} Punkte · 45 Minuten. Pro Ergebnis gibt es einen Punkt. Bewerte die Rechenwege nach der Abgabe selbst oder zusammen mit einer Lehrkraft.</p>
 <div className="lw-row">{[false,true].map(solution=><button key={String(solution)} className="btn ghost" onClick={()=>{const w=window.open('','_blank');if(!w){window.alert('Bitte erlaube Pop-ups für die Druckansicht.');return}const d=w.document;d.title='KA 2 – Variante '+(variant+1)+(solution?' – Lösungen':'');const style=d.createElement('style');style.textContent='@page{size:A4;margin:16mm}body{font:12pt Arial,sans-serif;color:#111}h1{font-size:20pt}h2{font-size:14pt}article{break-inside:avoid;margin:0 0 12px}p{margin:5px 0}.work{height:36mm;background:none}@media print{button{display:none}}';d.head.appendChild(style);const add=(tag:string,value:string,parent:HTMLElement=d.body)=>{const el=d.createElement(tag);el.textContent=value;parent.appendChild(el);return el};add('h1','MatheKompass – Klassenarbeit Nr. 2');add('h2','Variante '+(variant+1)+(solution?' – Lösungsblatt':' – Aufgabenblatt'));add('p',solution?maximum+' Punkte insgesamt · Übungsnotenschlüssel':'Name:                         Datum:');add('p','45 Minuten · 27 Aufgaben · '+maximum+' Punkte');let last='';tasks.forEach(({task,group},i)=>{if(group!==last){add('h2',group);last=group}const a=d.createElement('article');d.body.appendChild(a);add('p',(i+1)+'. '+task.q+' ('+(1+maxWork(i))+' P.)',a);if(/gerundet/i.test(task.q)){const m=task.q.match(/(\d+)\s*(kg|m)\b/);if(m){const factor=m[2]==='kg'?1000:100,center=Number(m[1])*factor;const ns='http://www.w3.org/2000/svg',svg=d.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 85');svg.setAttribute('width','145mm');svg.setAttribute('height','39mm');a.appendChild(svg);const line=(x1:number,y1:number,x2:number,y2:number,width=1)=>{const l=d.createElementNS(ns,'line');Object.entries({x1,y1,x2,y2,stroke:'#222','stroke-width':width}).forEach(([k,v])=>l.setAttribute(k,String(v)));svg.appendChild(l)};line(20,35,300,35);for(let j=0;j<5;j++){const x=20+j*70;line(x,29,x,41);const t=d.createElementNS(ns,'text');t.setAttribute('x',String(x));t.setAttribute('y','57');t.setAttribute('font-size','11');t.setAttribute('text-anchor','middle');t.textContent=j%2===0||solution?String(center+(j-2)*factor/2):'?';svg.appendChild(t)}if(solution){line(90,35,230,35,4);const t=d.createElementNS(ns,'text');t.setAttribute('x','160');t.setAttribute('y','78');t.setAttribute('text-anchor','middle');t.setAttribute('font-size','11');t.textContent=(center-factor/2)+' bis '+(center+factor/2-1)+' '+(factor===1000?'g':'cm');svg.appendChild(t)}}}if(/Runden zu je/i.test(task.q)){const ns='http://www.w3.org/2000/svg',svg=d.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 100');svg.setAttribute('width','100mm');svg.setAttribute('height','32mm');a.appendChild(svg);[0,1,2].forEach(i=>{const el=d.createElementNS(ns,'rect');Object.entries({x:20+i*9,y:8+i*9,width:280-i*18,height:80-i*18,rx:40-i*9,fill:'none',stroke:'#222'}).forEach(([k,v])=>el.setAttribute(k,String(v)));svg.appendChild(el)});const t=d.createElementNS(ns,'text');t.setAttribute('x','160');t.setAttribute('y','53');t.setAttribute('text-anchor','middle');t.setAttribute('font-size','12');t.textContent='Laufbahn – eine Runde';svg.appendChild(t)}if(/Eintrittskarten|Teebeutel|Turm|Leiste/.test(task.q)){const ns='http://www.w3.org/2000/svg',svg=d.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 320 100');svg.setAttribute('width','120mm');svg.setAttribute('height','38mm');a.appendChild(svg);const rect=(x:number,y:number,width:number,height:number)=>{const el=d.createElementNS(ns,'rect');Object.entries({x,y,width,height,fill:'white',stroke:'#222'}).forEach(([k,v])=>el.setAttribute(k,String(v)));svg.appendChild(el)};const label=(x:number,y:number,v:string)=>{const el=d.createElementNS(ns,'text');el.setAttribute('x',String(x));el.setAttribute('y',String(y));el.setAttribute('text-anchor','middle');el.setAttribute('font-size','12');el.textContent=v;svg.appendChild(el)};if(/Eintrittskarten/.test(task.q)){for(let j=0;j<4;j++){rect(8+j*78,8,70,30);label(43+j*78,27,'Einzelkarte')}rect(80,55,160,30);label(160,74,'Gruppenkarte')}else if(/Teebeutel/.test(task.q)){rect(35,8,110,80);label(90,35,'Packung');label(90,55,'Brutto');rect(205,25,55,45);label(232,52,'Tee');label(232,85,'je Beutel')}else if(/Turm/.test(task.q)){rect(55,8,45,75);rect(220,48,25,35);label(77,96,'Original');label(232,96,'Modell (Skizze)')}else{rect(15,25,290,25);label(160,18,'Gesamtlänge');label(160,75,'Gleich lange Stücke')}}if(task.tree){const ns='http://www.w3.org/2000/svg',svg=d.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 300 180');svg.setAttribute('width','95mm');svg.setAttribute('height','57mm');svg.setAttribute('role','img');svg.setAttribute('aria-label','Rechenbaum');a.appendChild(svg);const coords=[[35,18],[115,18],[185,18],[265,18],[75,55],[225,55],[75,95],[225,95],[150,130],[150,165]];[[0,4],[1,4],[2,5],[3,5],[4,6],[5,7],[6,8],[7,8],[8,9]].forEach(([i,j])=>{const l=d.createElementNS(ns,'line');[['x1',coords[i][0]],['y1',coords[i][1]],['x2',coords[j][0]],['y2',coords[j][1]]].forEach(([k,v])=>l.setAttribute(String(k),String(v)));l.setAttribute('stroke','#222');svg.appendChild(l)});coords.forEach(([x,y],i)=>{const box=d.createElementNS(ns,'rect');box.setAttribute('x',String(x-19));box.setAttribute('y',String(y-11));box.setAttribute('width','38');box.setAttribute('height','22');box.setAttribute('fill','white');box.setAttribute('stroke','#222');svg.appendChild(box);const txt=d.createElementNS(ns,'text');txt.setAttribute('x',String(x));txt.setAttribute('y',String(y+4));txt.setAttribute('text-anchor','middle');txt.setAttribute('font-size','12');txt.textContent=solution||i<6||i===8?task.tree![i]:'';svg.appendChild(txt)})}if(solution){task.steps.forEach(v=>add('p',v,a));add('p','Ergebnis: '+task.a+' '+targetUnit(task.q),a);add('p','Bewertung: '+maxWork(i)+' P. Rechenweg, 1 P. Endergebnis.',a)}else{const work=d.createElement('div');work.className='work';a.appendChild(work);
const ns='http://www.w3.org/2000/svg',grid=d.createElementNS(ns,'svg'),path=d.createElementNS(ns,'path');
grid.setAttribute('width','165mm');grid.setAttribute('height','35mm');grid.setAttribute('viewBox','0 0 165 35');
path.setAttribute('d',gridPath(165,35));path.setAttribute('stroke','#94a4b5');path.setAttribute('stroke-width','.18');grid.appendChild(path);work.appendChild(grid);
add('p','Antwort:',a)}});if(solution)add('p',limits.map((v,i)=>'Note '+(i+1)+' ab '+v+' %').join(' · ')+' · darunter 6');const b=add('button','Drucken / als PDF speichern');b.onclick=()=>w.print();w.focus()}}>{solution?'Lösungsblatt drucken / PDF':'Aufgabenblatt drucken / PDF'}</button>)}</div>
 <details><summary>Notenschlüssel anpassen</summary>
 <p>Mindestanteil der Punkte in Prozent. Unterhalb der letzten Grenze gilt Note 6.</p>
 <div className="lw-row">{scale.map((v,i)=><label key={i}>Note {i+1} ab %<input type="number" min={1} max={100} value={v||''} onChange={e=>edit(scale.map((x,j)=>j===i?+e.target.value:x))}/></label>)}</div>
 {!validLimits(scale)&&<p role="alert">Wähle absteigende Grenzen zwischen 100 und 1.</p>}
 <button disabled={!validLimits(scale)} onClick={()=>change({limits:scale})}>Übernehmen</button> <button onClick={()=>{edit(defaultLimits);change({limits:defaultLimits})}}>Standard</button>
 <p>Gültige Grenzen · {limits.join(' / ')} %</p></details></>}
 {!deadline?<><label>Variante<select value={variant} onChange={e=>set(blank(+e.target.value,limits))}>{[1,2,3,4,5].map((v,i)=><option key={v} value={i}>Probeklassenarbeit {v}</option>)}</select></label>
 <p>In jeder Variante übst du Länge, Gewicht und Zeit. Achte auf die gesuchte Einheit und schreibe deine Zwischenschritte auf.</p>
 <p>Die Uhr läuft auch bei einer Pause weiter. Du kannst im selben Browser wieder einsteigen.</p>
 <button className="lw-primary" onClick={()=>{const n=Date.now();tick(n);change({deadline:n+2700000})}}>Prüfung starten</button></>:<>
 <h3 ref={title} tabIndex={-1}>Variante {variant+1} · {finished?'Auswertung':done+' / '+total+' bearbeitet'}</h3>
 {finished?<div className="lw-film" role="status"><b>{correct} von {total} Ergebnissen richtig</b>
 <p>{counts?.wrong} falsch · {counts?.missing} unbeantwortet</p>
 {pending.length>0&&<div className="lw-row"><a href="#nachtraining">Gezielt nachüben · {pending.length} offen</a><a href="#nachuebungsblatt">Übungsblatt erstellen</a></div>}
 {items.length>0&&!pending.length&&<p>Alle Aufgaben aus deinem Nachtraining sind selbstständig gelöst.</p>}
 <p>{grade?'Gesamtpunktzahl '+points+' / '+maximum+' · Übungsnote '+grade:open+' Rechenwege noch offen. Erst nach der Bewertung aller Rechenwege erscheinen Gesamtpunktzahl und Übungsnote.'}</p>
 {!!open&&<button onClick={()=>jump(rows.findIndex(r=>r.credit===undefined))}>Zum ersten offenen Rechenweg</button>}</div>:
 <><progress aria-label="Bearbeitet" value={done} max={total}/><strong role="timer"> Restzeit {Math.floor(remaining/60)}:{String(remaining%60).padStart(2,'0')}</strong></>}
 <div className="lw-row"><label>Aufgabe <select value={cursor} onChange={e=>jump(+e.target.value)}>{tasks.map(({group},i)=><option key={i} value={i}>{i+1} · {group} {finished?rows[i].credit===undefined?'· offen':'✓':answers[i]?.trim()?'✓':''}</option>)}</select></label>
 <button onClick={()=>expand(!all)}>{all?'Einzelansicht':'Alle anzeigen'}</button></div>
 {tasks.map(({task,group},i)=>!all&&i!==cursor?null:<article key={i} className="lw-line">
 <h3>{i+1}. {group}</h3><p className="mock-question">{task.q}</p>
 <label>Rechenweg<textarea className="squared" rows={5} maxLength={1500} readOnly={finished} value={workAnswers[i]||''} onChange={e=>change({workAnswers:{...workAnswers,[i]:e.target.value}})}/></label>
 {finished?<label>Deine Antwort<input readOnly value={answers[i]||''}/></label>:
  <AnswerField label={targetUnit(task.q)?'Antwort in '+targetUnit(task.q):'Antwort'} value={answers[i]||''} group={tasks[i].gi} edit={value=>change({answers:{...answers,[i]:value}})}/>}
 {finished&&<><p><b>{rows[i].ok?'Richtig · 1 Punkt':'0 Punkte'}</b> {rows[i].reason} · Lösung {task.a} {targetUnit(task.q)}</p>
 {!rows[i].ok&&(!answers[i]?.trim()?<p>Diese Aufgabe blieb leer. Beginne beim nächsten Versuch mit dem ersten Schritt.</p>:!rows[i].reason&&<p>{diagnose(tasks[i].gi,task,answers[i])}</p>)}
 {items.some(x=>x.row===i)&&<a href={'#nachtraining-'+i}>Aufgabe {i+1} noch einmal rechnen</a>}
 <ol>{task.steps.map((v,j)=><li key={j}>{v}</li>)}</ol>
 <ul>{checkSteps(workAnswers[i]||'').map((v,j)=><li key={j}>{v.line} – {v.status}</li>)}</ul>
 <label>Rechenweg bewerten<select value={workCredit[i]??''} onChange={e=>{const c={...workCredit};if(e.target.value==='')delete c[i];else c[i]=Number(e.target.value);change({workCredit:c})}}>
 <option value="">Noch offen</option>{Array.from({length:maxWork(i)+1},(_,j)=><option key={j} value={j}>{j} / {maxWork(i)} Punkte</option>)}</select></label>
 <small>1 Punkt für den passenden Ansatz, 1 weiterer für die richtige Durchführung. Gleichwertige Wege zählen ebenfalls.</small></>}
 </article>)}
 {!all&&<div className="lw-row"><button disabled={cursor===0} onClick={()=>jump(cursor-1)}>Zurück</button><button className="lw-primary" disabled={cursor===total-1} onClick={()=>jump(cursor+1)}>Weiter</button></div>}
 {active?send?<div className="lw-film"><p>{total-done} Antworten fehlen. Nach der Abgabe kannst du keine Eingaben mehr ändern.</p><button onClick={()=>confirm(false)}>Weiterrechnen</button> <button onClick={()=>{change({finished:true,submittedAt:Math.min(deadline,Date.now())});confirm(false);jump(0)}}>Jetzt abgeben</button></div>:<button onClick={()=>confirm(true)}>Arbeit abgeben und auswerten</button>:
 <><h3>Ergebnisse je Thema</h3>{exam2Generated.map((g,k)=>{
 const subset=rows.slice(k*3,k*3+3),ok=subset.filter(v=>v.ok).length;
 return <p key={g.name}>{g.name} · {ok} / 3 richtig {grade&&' · '+subset.reduce((n,r)=>n+Number(r.ok)+r.credit,0)+' / 9 Punkte'} {pending.filter(x=>x.g===k).map(x=><a key={x.row} href={'#nachtraining-'+x.row}>Nr. {x.row+1} · {k===5?x.title+' · ':''}{reasons[x.kind]}</a>)}</p>})}
 <button onClick={()=>{if(window.confirm('Diese Auswertung durch eine neue Prüfung ersetzen?')){set(blank((variant+1)%5,limits));expand(false);confirm(false);window.scrollTo(0,0)}}}>Neue Prüfung auswählen</button></>}
 </>}
 </section>
}
