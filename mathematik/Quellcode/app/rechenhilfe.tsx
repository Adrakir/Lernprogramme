import {Zeitmodell} from './zeitmodell';
import {useEffect,useRef,useState} from 'react';
import {checkSteps} from '../lib/pruefung';
import {checkAnswer,type Exam2Task} from '../lib/ka2';
import {unitRules} from '../lib/lernpfad';

export function ReadTask({q,label='Vorlesen'}:{q:string;label?:string}){
 const [on,set]=useState(false),[error,warn]=useState(false);
 const ref=useRef<SpeechSynthesisUtterance|null>(null);
 useEffect(()=>()=>{if(ref.current)window.speechSynthesis?.cancel()},[]);
 if(!('speechSynthesis' in window)||!('SpeechSynthesisUtterance' in window))return null;
 function play(){
  window.speechSynthesis.cancel();
  if(on){set(false);return}
  const text=q.replace(/ \( <, > oder = \)/,'').replace(/…/g,' verglichen mit ').replace(/−/g,' minus ').replace(/·/g,' mal ').replace(/(\d) : /g,'$1 geteilt durch ').replace(/[(\[]/g,' Klammer auf ').replace(/[)\]]/g,' Klammer zu ').replace(/= \?/g,' ist gleich wie viele ');
  const voice=new SpeechSynthesisUtterance(text);
  ref.current=voice;voice.lang='de-DE';voice.rate=.85;
  voice.onend=()=>{if(voice===ref.current)set(false)};
  voice.onerror=e=>{if(voice===ref.current){set(false);warn(!['canceled','interrupted'].includes(e.error))}};
  set(true);window.speechSynthesis.speak(voice)
 }
 return <><button type="button" onClick={play}>{on?'Vorlesen stoppen':label}</button>{error&&<small>Auf diesem Gerät ist die Sprachausgabe gerade nicht verfügbar.</small>}</>
}
export function Workbook({note,write,help,expanded=false}:{expanded?:boolean;note:string,write:(v:string)=>void,help:()=>void}){
 const ref=useRef<HTMLTextAreaElement>(null),[checked,show]=useState(false);
 function change(v:string){show(false);write(v.slice(0,600))}
 function insert(s:string){
  const el=ref.current;if(!el)return;
  const a=el.selectionStart,b=el.selectionEnd;
  change(note.slice(0,a)+s+note.slice(b));
  requestAnimationFrame(()=>{el.focus();el.setSelectionRange(a+s.length,a+s.length)})
 }
 return <details open={expanded||undefined}><summary>Rechenweg auf Kästchen</summary>
 <label>Schreibe die Schritte untereinander.<textarea ref={ref} className="squared" maxLength={600} rows={5} value={note} onChange={e=>change(e.target.value)}/></label>
 <div className="math-keys">{['+','−','·',':','(',')','[',']','=',',','↵'].map(c=><button type="button" key={c} onClick={()=>insert(c==='↵'?'\n':c)}>{c}</button>)}</div>
 <small>Pro Zeile eine Gleichung, z. B. 12 + 4 = 16. Geprüft wird die Rechnung mit oder ohne Einheiten. Erkläre selbst, warum sie zur Aufgabe passt.</small>
 <button type="button" disabled={!note.trim()} onClick={()=>{help();show(true)}}>Schritte prüfen (Hilfe)</button>
 {checked&&<ul aria-live="polite">{checkSteps(note).map((s,i)=><li key={i}>{s.line} · {s.status}</li>)}</ul>}
 </details>
}
export function Model({t,g,i,fill,help}:{t:Exam2Task,g:number,i:number,fill:(s:string)=>void,help:()=>void}){
 const [left,L]=useState(''),[right,R]=useState(g===5?String([0,3,5,7][i%4]):''),[check,C]=useState(false);
 const v=t.tree;
 if(g===3){
  const p=t.q.split(' — ')[0].split(' ');
  return <details><summary>Klammerpaar einsetzen</summary><p>Tippe den Teil an, der zuerst gerechnet werden soll.</p>
  <div className="lw-row">{[0,2].map(n=><button type="button" key={n} onClick={()=>fill(p.map((c,j)=>(j===n?'(':'')+c+(j===n+2?')':'')).join(' '))}>( {p.slice(n,n+3).join(' ')} )</button>)}</div></details>
 }
 if(g===4&&v)return <details><summary>Rechenbaum ausfüllen</summary>
 <div className="branch-grid">{[0,1].map(n=><label key={n}>{v[n*2]} {v[n+4]} {v[n*2+1]}<input inputMode="decimal" maxLength={12} value={n?right:left} onChange={e=>{(n?R:L)(e.target.value);C(false)}}/></label>)}</div>
 <svg role="img" aria-label="Verbinde beide Äste" viewBox="0 0 240 52" style={{width:'100%',maxHeight:75}}><path d="M60 1L120 35L180 1" stroke="currentColor" fill="none" strokeWidth="2"/><circle fill="var(--sea)" cx="120" cy="35" r="16"/><text textAnchor="middle" x="120" y="41" fill="var(--reverse)" fontSize="22">{v[8]}</text></svg>
 <button type="button" disabled={!left||!right} onClick={()=>{help();C(true)}}>Äste prüfen (Hilfe)</button>
 {check&&<p aria-live="polite">{!checkAnswer(left,v[6])?'Prüfe den linken Ast.':!checkAnswer(right,v[7])?'Prüfe den rechten Ast.':'Beide stimmen. Rechne jetzt '+left+' '+v[8]+' und trage das Ergebnis oben ein.'}</p>}</details>;
 if(g===5)return <details onToggle={e=>{if(e.currentTarget.open)help()}}><summary>Einheiten ausprobieren (Hilfe)</summary>
 {i%4===2&&<Zeitmodell/>}
 <p>{unitRules[i%4]}</p><label>Umrechnung wählen<select value={right||'0'} onChange={e=>R(e.target.value)}>{['km → m','m → dm','m → cm','kg → g','g → mg','h → min','min → s','€ → ct'].map((x,k)=><option key={x} value={k}>{x}</option>)}</select></label>
 <label>Ausgangswert<input inputMode="decimal" maxLength={10} value={left} onChange={e=>L(e.target.value)}/></label>
 <p aria-live="polite">{/^\d+(,\d+)?$/.test(left)?left+' · '+[1000,10,100,1000,1000,60,60,100][+right]+' = '+(Number(left.replace(',','.'))*[1000,10,100,1000,1000,60,60,100][+right]).toLocaleString('de-DE',{maximumFractionDigits:9})+' '+['m','dm','cm','g','mg','min','s','ct'][+right]:'Gib eine Zahl mit oder ohne Komma ein.'}</p>
 </details>
 return null
}

export function AnswerField({label,value,edit,group}:{label:string;value:string;edit:(v:string)=>void;group:number}){
 const ref=useRef<HTMLInputElement>(null);
 function insert(symbol:string){
  const field=ref.current;if(!field)return;
  if(group===6){edit(symbol);return}
  const a=field.selectionStart??value.length,b=field.selectionEnd??value.length;
  const next=value.slice(0,a)+symbol+value.slice(b);
  if(next.length>100)return;
  edit(next);requestAnimationFrame(()=>{field.focus();field.setSelectionRange(a+1,a+1)})
 }
 return <>
 <label>{label}<input ref={ref} inputMode={group===3||group===6?'text':'decimal'} maxLength={100} autoComplete="off" value={value} onChange={e=>edit(e.target.value)}/></label>
 {(group===3||group===6)&&<div className="exam-symbols">{(group===6?['<','=','>']:['(',')','+','−','·',':']).map(s=><button type="button" key={s} onClick={()=>insert(s)}>{s}</button>)}</div>}
 </>
}
