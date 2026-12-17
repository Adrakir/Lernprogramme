import {useEffect,useState} from 'react';
import {CalendarDays,CheckCircle2,BookOpen,ClipboardCheck,RotateCcw,Star} from 'lucide-react';
import {checkLog,link} from '../lib/lernpfad';
import {summary,groups,type Entry} from '../lib/lernwege';
import {plan,topicName,levels,weekly,type PickTask} from '../lib/tagesrunde';
import './tagesrunde.css';

export function QuickStart(){
 return <nav className="lw ka-start" aria-label="Klassenarbeit 2">
  <a href="#heute-ka2"><CalendarDays aria-hidden="true"/><span>Heute üben<small>Deine Tagesrunde</small></span></a>
  <a href="#ka2" aria-label="Lernpfad zur Klassenarbeit 2"><BookOpen aria-hidden="true"/><span>Lernpfad<small>Klassenarbeit 2</small></span></a>
  <a href="#wiederholen-ka2"><RotateCcw aria-hidden="true"/><span>Wiederholen<small>Fällige Aufgaben</small></span></a>
  <a href="#probe-ka2"><ClipboardCheck aria-hidden="true"/><span>Prüfung<small>45 Minuten</small></span></a>
 </nav>
}
export function Wochenbericht({log}:{log:Entry[]}){
 const dt=(d:Date)=>d.toLocaleDateString('de-DE',{day:'2-digit',month:'2-digit'});
 const weeks=weekly(log);
 return <section className="lw lw-box"><h2>Vier Wochen im Lernstudio</h2>
  <p>Für jede Aufgabe zählt der letzte Versuch im jeweiligen Zeitraum. Grundlage sind die letzten {log.length} gespeicherten Antworten.</p>
  {weeks.map(({start,end,own,help,open})=><div key={+start} className="lw-report">
   <b>{dt(start)} – {dt(end)}</b>
   {own+help+open?<><p>{own} selbstständig · {help} mit Hilfe · {open} offen</p>
   <div aria-hidden="true" className="ka-week"><i style={{flex:own}}/><i style={{flex:help}}/><i style={{flex:open}}/></div></>:<small>Keine Antworten gespeichert</small>}
  </div>)}
  <div className="lw-row lw-hide"><a href="#heute-ka2">Heute üben →</a><button onClick={()=>window.print()}>Bericht drucken</button></div>
 </section>
}

type Props={log:Entry[];only:boolean;warn:boolean;render:(v:PickTask,next:()=>void,key:number)=>React.ReactNode};
export function Tagesrunde({log,only,warn,render}:Props){
 const [length,size]=useState(5),[level,set]=useState(1);
 const [session,start]=useState<{list:PickTask[];time:number}|null>(null),[index,move]=useState(0);
 const [check]=useState(checkLog);
 const list=session?.list??plan(log,check,Date.now(),length,level,only);
 const current=list[index],name=only?'Wiederholen':'Heute üben';
 useEffect(()=>{window.scrollTo(0,0)},[index,session]);
 const scored=list.map(item=>{
  const last=summary(log,item.g).latest.get(item.i);
  return {...item,last:last&&session&&last.time>=session.time?last:null}
 });
 const own=scored.filter(t=>t.last?.ok&&!t.last.help).length;
 const assisted=scored.filter(t=>t.last?.ok&&t.last.help).length;
 const open=scored.filter(t=>!t.last?.ok);
 function begin(tasks:PickTask[]){move(0);start({list:tasks,time:Date.now()})}
 return <section className="lw lw-studio ka-day">
  <nav className="lw-row path-links"><a href="#ka2">← Lernpfad</a><a href="#fehler-ka2">Fehlerheft</a></nav>
  {warn&&<p role="alert">Dieser Browser kann gerade nicht speichern. Bleibe bis zum Ende in dieser Runde.</p>}
  {!session?<><h1>{name} · Klassenarbeit 2</h1>
   <div className="lw-box">
    <p>{only?'Hier übst du frühere Fehler und Aufgaben, die nach 1, 3 oder 7 Tagen wieder an der Reihe sind.':'Deine Runde berücksichtigt den Einstiegscheck, frühere Fehler und fällige Wiederholungen.'}</p>
    {!only&&<div className="lw-row">
     <label>Ungefährer Zeitbedarf<select value={length} onChange={e=>size(+e.target.value)}>
      {[5,7,10].map((n,j)=><option key={n} value={n}>{[10,15,20][j]} Minuten · {n} Aufgaben</option>)}</select></label>
     <label>Neue Aufgaben<select value={level} onChange={e=>set(+e.target.value)}>{levels.map((s,k)=><option key={s} value={k}>{s}</option>)}</select></label>
    </div>}
    {list.length?<><button className="lw-primary" onClick={()=>begin(list)}>{only?'Wiederholung starten':'Tagesrunde starten'}</button>
     <ol>{list.map(v=><li key={v.g+'-'+v.i}><b>{topicName(v)}</b> · {v.why}</li>)}</ol>
     {only&&<small>Bis zu fünf fällige Aufgaben pro Runde.</small>}</>:<><h2>Heute ist nichts fällig.</h2><div className="lw-row"><a href="#heute-ka2">Neue Aufgaben üben →</a></div></>}
   </div></>:current?<><h1>{name} · {index+1} von {list.length}</h1>
    <progress max={list.length} value={index} aria-label="Rundenfortschritt"/>
    <small>{current.why}</small>
    {render(current,()=>move(index+1),index)}
   </>:<div className="lw-box"><h1>{open.length?'Dein Ergebnis':'Runde geschafft!'}</h1>
    <div className="ka-stars">{scored.map((v,j)=>v.last?.ok&&!v.last.help?<Star key={j} fill="currentColor"/>:v.last?.ok?<CheckCircle2 key={j}/>:<span key={j}>○</span>)}</div>
    <p role="status">{own} selbstständig · {assisted} mit Hilfe · {open.length} offen</p>
    {!!open.length&&<button className="lw-primary" onClick={()=>begin(open)}>Offene Aufgaben wiederholen</button>}
    {scored.map((v,j)=><div className="lw-report" key={j}><b>{j+1}. {topicName(v)}</b><p>{groups[v.g].tasks[v.i].q}</p>
     <p>{v.last?.ok?v.last.help?'Mit Hilfe gelöst':'Selbstständig gelöst':v.last?.tip||'Für später zurückgestellt'}</p>
     {(!v.last?.ok||v.last.help)&&<div className="lw-row"><a href={link(v.g,v.g===5?v.i%4:-1)}>Beispiel ansehen →</a></div>}</div>)}
    <div className="lw-row"><button onClick={()=>{start(null);move(0)}}>Neue Runde planen</button><a href="#ka2">Zurück zum Lernpfad</a></div>
   </div>}
 </section>
}
