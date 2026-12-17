import {Zeitmodell} from './zeitmodell';
import {useEffect,useRef,useState} from 'react';
import {archiveRound,assess,measureTask,mixKey,newMix,pieces,skills,topics,validMix,variants,type MixState} from '../lib/groessenmix';
import {ReadTask} from './rechenhilfe';
import {gridPath} from './probe';
import './groessenmix.css';

function Example({topic,close}:{topic:number;close:()=>void}){
 const [step,move]=useState(0),[auto,play]=useState(false);
 const {factor,u,v,rest,label,steps}=pieces(topic,3,[50,250,15][topic]);
 useEffect(()=>{
  if(!auto)return;
  if(step===2){play(false);return}
  const id=setTimeout(()=>move(step+1),4300);
  return ()=>clearTimeout(id)
 },[step,auto]);
 const why=['Finde zuerst heraus, wie viel eine ganze Einheit zählt.',
  'Rechne die drei ganzen Einheiten um. Lass den Rest noch liegen.',
  'Jetzt passt die Einheit. Addiere den Rest aus dem letzten Feld.'];
 return <div className="lw-box gm-example">
  <small>Beispiel · {topics[topic]} · Schritt {step+1} von 3</small>
  <h2>{label} = ? {v}</h2>
  <svg viewBox="0 0 320 102" role="img" aria-label={'Drei ganze Einheiten und '+rest+' '+v+'. '+steps[step]}>
   {[0,1,2,3].map(j=>{
    const active=j===0||j<3&&step>0||step===2;
    const share=j===3?rest/factor:1;
    return <g key={j} transform={'translate('+(j*80+3)+' 0)'}>
     <text x="37" y="18" fontSize="16" fill="currentColor" textAnchor="middle">{j===3?rest+' '+v:'1 '+u}</text>
     {topic===2?<><circle cx="37" cy="50" r="23" fill="var(--paper)" stroke="var(--line)"/>
      {active&&<circle className="gm-clock" cx="37" cy="50" r="12" stroke="var(--sea)" fill="none" strokeWidth="22" pathLength="100" strokeDasharray={100*share+' 100'} transform="rotate(-90 37 50)"/>}
      {[0,90,180,270].map(x=><line key={x} x1="37" x2="37" y1="27" y2="32" transform={'rotate('+x+' 37 50)'} stroke="currentColor" strokeWidth="2"/>)}</>:
      <><rect x="1" y="30" width="72" height="40" rx="5" stroke="var(--line)" fill="var(--paper)"/>
       {active&&<rect className="gm-bar" x="1" y="30" width={72*share} height="40" rx="4" fill="var(--sea)"/>}
       {[1,2,3].map(k=><path key={k} d={'M'+(1+18*k)+' 30v40'} stroke="var(--paper)" strokeWidth="2"/>)}</>}
     <text x="37" y="94" textAnchor="middle" fill="currentColor" fontWeight="bold" fontSize="15">{active?(j===3?rest:factor)+' '+v:'?'}</text>
    </g>
   })}
  </svg>
  <div aria-live="polite" aria-atomic="true" key={step} className="lw-in"><strong>{steps[step]}</strong>
   <p>{step===0?['Ein Meter hat 100 Zentimeter.','Ein Kilogramm hat 1.000 Gramm.','Eine volle Runde des Minutenzeigers dauert 60 Minuten.'][topic]:why[step]}</p></div>
  <div className="lw-row">
   <button disabled={!step} onClick={()=>{play(false);move(step-1)}}>Zurück</button>
   <button className="lw-primary" onClick={()=>{play(false);move((step+1)%3)}}>{step===2?'Wiederholen':'Schritt weiter'}</button>
   <button onClick={()=>{if(step===2)move(0);play(!auto)}}>{auto?'Pause':'Abspielen'}</button>
  </div>
  <button className={step===2?'lw-primary':''} onClick={close}>Jetzt selbst rechnen</button>
 </div>
}

function Sheets({set,solutions}:{set:number;solutions:boolean}){
 const tasks=Array.from({length:12},(_,i)=>measureTask(i,set));
 return <div className="gm-paper">
  {[0,6].map(start=><section key={start}>
   <h2>Größenmix · Runde {set+1} · Blatt {start/6+1} von 2</h2>
   <p>Name ______________________　 Datum ______________</p>
   <p>Schreibe den Rechenweg auf. Denke an die Einheit und bei Sachaufgaben an den Antwortsatz.</p>
   {tasks.slice(start,start+6).map((t,j)=><article key={j}>
    <b>{start+j+1}. </b>{t.question}
    <svg aria-hidden="true" viewBox="0 0 160 25" width="160mm" height="25mm"><path d={gridPath(160,25)} stroke="currentColor" strokeWidth=".15" opacity=".6"/></svg>
   </article>)}
  </section>)}
  {solutions&&<section><h2>Größenmix · Runde {set+1} · Lösungswege</h2>
   {tasks.map((t,j)=><article key={j}><b>{j+1}. {topics[j%3]} · {t.result} {t.unit}</b><br/>{t.steps.join(' → ')}</article>)}</section>}
 </div>
}

function restore(){
 try{
  const raw=localStorage.getItem(mixKey);
  if(!raw)return newMix();
  const data=JSON.parse(raw);
  if(validMix(data))return data;
 }catch{}
 return null
}

export function Groessenmix(){
 const [initial]=useState(restore);
 const [s,update]=useState(()=>initial??newMix()),[warn,warning]=useState(!initial);
 const [demo,show]=useState(()=>s.cursor<3&&!s.marks[s.cursor]&&!s.drafts[s.cursor]);
 const [message,tell]=useState(''),[hint,help]=useState(0),[solutions,include]=useState(false);
 const [confirm,ask]=useState(false);
 const heading=useRef<HTMLHeadingElement>(null);
 const i=s.cursor,g=i%3,summary=i===12;
 const mark=s.marks[i],solved=mark>=2,value=s.drafts[i];
 const independent=s.marks.filter(x=>x===3).length,done=s.marks.filter(x=>x>=2).length;
 const task=measureTask(summary?0:i,s.set);
 useEffect(()=>{
  if(!initial)return;
  try{localStorage.setItem(mixKey,JSON.stringify(s));warning(false)}catch{warning(true)}
 },[s,initial]);
 useEffect(()=>{heading.current?.focus({preventScroll:true});window.scrollTo(0,0)},[i,s.set,demo]);
 function go(j:number,next=s){
  ask(false);tell('');help(0);show(j<3&&!next.marks[j]&&!next.drafts[j]);update({...next,cursor:j})
 }
 function setMark(n:number){update({...s,times:s.marks.map((_,j)=>j===i?Date.now():s.times?.[j]??0),marks:s.marks.map((m,j)=>j===i?n:m)})}
 function check(){
  if(!value.trim()||solved)return;
  const result=assess(task,value);
  setMark(result.ok?(mark===0?3:2):1);tell(result.text)
 }
 function next(){
  const target=Array.from({length:11},(_,j)=>(i+1+j)%12).find(j=>s.marks[j]<2);
  go(target??12)
 }
 return <section className="lw lw-studio gm">
  <div className="lw-hide">
   <nav className="lw-row path-links"><a href="#ka2">← Lernpfad KA 2</a><a href="#lernstudio">Lernstudio</a></nav>
   <h1 tabIndex={-1} ref={heading}>Größenmix · Runde {s.set+1}</h1>
   <progress value={done} max={12} aria-label="Gelöste Aufgaben"/>
   <small>{done} von 12 gelöst · {independent} selbstständig · {done-independent} mit Hilfe</small>
   {warn&&<p role="alert">Diese Runde kann gerade nicht gespeichert werden. Du kannst hier weiterüben.</p>}
   {summary?<div className="lw-box">
    <h2>{done===12?'Runde geschafft!':'Dein Zwischenstand'}</h2>
    <p>Als selbstständig zählt ein richtiger erster Versuch ohne Tipp oder Lösungsweg. Die Beispiele vor den Aufgaben darfst du in Ruhe ansehen.</p>
    {topics.map((name,k)=>{
     const results=s.marks.filter((_,j)=>j%3===k);
     return <div key={name} className="lw-report"><b>{name}</b>
      <p>{results.filter(m=>m===3).length} selbstständig · {results.filter(m=>m===2).length} mit Hilfe · {results.filter(m=>m<2).length} offen</p>
      <a href={'#einheit-'+k}>{name} im Lernstudio vertiefen →</a></div>
    })}
    {done<12&&<button className="lw-primary" onClick={()=>go(s.marks.findIndex(m=>m<2))}>Offene Aufgaben lösen</button>}
    <div className="lw-row">{!confirm?<button onClick={()=>ask(true)}>Neue Runde</button>:<>
     <p>Weiter zu Runde {(s.set+1)%variants+1}? Im Familienbereich bleiben die letzten zehn bearbeiteten Runden mit deinen Antworten erhalten.</p>
     <button className="lw-primary" onClick={()=>go(0,archiveRound(s,Date.now()))}>Runde wechseln</button><button onClick={()=>ask(false)}>Abbrechen</button></>}</div>
   </div>:demo?<Example key={g} topic={g} close={()=>show(false)}/>:<div className="lw-box" key={i}>
    <small>Aufgabe {i+1} von 12 · {topics[g]} · {skills[Math.floor(i/3)]}</small>
    <h2 id="gm-q" className={i>=9?'gm-story':''}>{task.question}</h2>
    <form onSubmit={e=>{e.preventDefault();check()}}>
     <label>Ergebnis in {task.unit}
      <input inputMode="decimal" autoComplete="off" maxLength={40} aria-describedby="gm-q gm-msg" aria-invalid={!!message&&!solved} readOnly={solved} value={value}
       onChange={e=>{const text=e.target.value;tell('');update({...s,drafts:s.drafts.map((d,j)=>i===j?text:d)})}}/>
     </label>
     <div id="gm-msg" role="status">{(message||solved)&&<p className="lw-feedback">{message||'Richtig! '+task.result+' '+task.unit} {solved&&(mark===3?'Selbstständig gelöst.':'Mit Hilfe gelöst.')}</p>}</div>
     {!solved&&<div className="lw-row">
      <button className="lw-primary" disabled={!value.trim()||!!message}>Antwort prüfen</button>
      {hint<2&&<button type="button" onClick={()=>{help(hint+1);setMark(1)}}>{hint?'Lösungsweg':'Tipp'}</button>}
      <ReadTask q={task.question}/>
     </div>}
    </form>
    {hint>0&&!solved&&<><p role="status">{task.hint}</p><ReadTask q={task.hint} label="Tipp vorlesen"/>{g===2&&<Zeitmodell/>}</>}
    {(solved||hint===2)&&<><ol className="lw-in">{task.steps.map(step=><li key={step}>{step}</li>)}</ol><ReadTask label="Lösungsweg vorlesen" q={task.steps.join('. ')}/></>}
    {mark===1&&!solved&&<small>Du kannst weiterrechnen. Mit einem Tipp oder einem zweiten Versuch zählt die Aufgabe als „mit Hilfe“.</small>}
    <div className="lw-row">
     <button className={solved?'lw-primary':''} onClick={next}>{done===12?'Auswertung ansehen':solved?'Nächste Aufgabe':'Für später lassen'}</button>
     <button onClick={()=>show(true)}>Beispiel ansehen</button>
    </div>
   </div>}
   <div className="gm-map" role="group" aria-label="Aufgabe auswählen">
    {s.marks.map((m,j)=><button key={j} className={'gm-m'+m} aria-current={j===i?'step':undefined}
     aria-label={`Aufgabe ${j+1} · ${topics[j%3]} · ${['offen','begonnen','mit Hilfe','selbstständig'][m]}`} onClick={()=>go(j)}>
     {j+1} {['','…','+','✓'][m]}</button>)}
   </div>
   <small>… mit Hilfe begonnen　 + mit Hilfe gelöst　 ✓ selbstständig</small>
   {!summary&&<button onClick={()=>go(12)}>Zur Übersicht</button>}
   {summary&&!!s.archive?.length&&<div className="lw-row"><a href="#familie">Frühere Runden im Familienbereich →</a></div>}
   <details><summary>Arbeitsblatt für diese Runde</summary>
    <p>Zwei A4-Seiten mit Kästchen, ohne deine Eingaben und Ergebnisse.</p>
    <label><input type="checkbox" checked={solutions} onChange={e=>include(e.target.checked)}/> Extra Lösungsseite</label>
    <div className="lw-row"><button onClick={()=>window.print()}>Drucken / PDF</button></div>
   </details>
  </div>
  <Sheets set={s.set} solutions={solutions}/>
 </section>
}
