import {Tagesrunde,Wochenbericht} from './tagesrunde';
import {splitUnit} from '../lib/einheiten';
import {Groessenmix} from './groessenmix';
import {Einheitenbild} from './einheitenbild';
import {Nacharbeit} from './nacharbeit';
import {useEffect,useState,useRef,useMemo} from 'react';
import {ReadTask,Workbook,Model} from './rechenhilfe';
import {gridPath} from './probe';
import {conversions,worksheet,recommend,pool,unitNames,goals} from '../lib/lernpfad';
import {assisted,markHelp,targetUnit,evaluateTask,checkAnswer} from '../lib/ka2';
import {groups,examples,storage,summary,reviewQueue,diagnose,validLog,nextIndex,type Entry} from '../lib/lernwege';
import type {Problem} from '../lib/math';
import {LernstandSicherung} from './module-extras';
import './lernstudio.css';

type Lines=string[][];
function Film({lines,group=-1,unit=-1}:{lines:Lines;group?:number;unit?:number}){
 const [step,move]=useState(0),[auto,play]=useState(false),[detail,level]=useState(2);
 const [slow,pace]=useState(false),end=step===lines.length-1;
 const [part,result,why]=lines[step];
 useEffect(()=>{if(end)play(false)},[end]);
 useEffect(()=>{
   if(!auto||end||document.hidden)return;
   const timer=setTimeout(()=>move(v=>Math.min(lines.length-1,v+1)),slow?9000:4800);
   const stop=()=>play(false);
   document.addEventListener('visibilitychange',stop);
   return ()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',stop)};
 },[auto,end,step,slow,lines.length]);
 function jump(n:number){play(false);move(n)}
 return <section className="lw-film" aria-label="Animierte Musteraufgabe">
  <div className="lw-row lw-film-head"><b>Schritt {step+1} von {lines.length}</b><label>Erklärung <select value={detail} onChange={e=>level(+e.target.value)}>{['Kurz','Mit Rechenweg','Ausführlich'].map((name,i)=><option key={i} value={i}>{name}</option>)}</select></label></div>
  <div className="lw-track">{lines.map((_,j)=><i key={j} className={j<=step?'lw-on':''}/>)}</div>
  {unit>=0&&<Einheitenbild unit={unit} step={step} pause={()=>play(false)}/>}
  {group>=0&&![1,4,5,7].includes(group)&&<div className="lw-steps" aria-hidden="true">
   {[
    ['28 − 7','21 + 24','45 − 6'],[],['18 + 4','25 − 22','40 − 3'],['Mal zuletzt','12 + 22','34 · 5'],[],
    ['km → m','· 1000','m → dm · 10'],['kg → g','3240 > 3200'],[],['1 Tag','7 Tage','m → km']
   ][group].map((v,i)=><span className={i===step?'lw-hot lw-in':''} key={i}>{i<=step?v:'?'}</span>)}
  </div>}
  {group===4&&<Tree step={step}/>}
  {group===7&&<svg role="img" aria-label={['Mitte bei 200 cm','Ab 150 cm','Von 150 bis 249 cm einschließlich'][step]} viewBox="0 0 330 64">
   <path d="M12 30H318" stroke="currentColor" strokeWidth="2"/>
   <path key={step} className="lw-draw" d={['M164 30h2','M165 30H40','M40 30H287.5'][step]} stroke="var(--sea)" strokeWidth="7"/>
   {[150,200,250].map((n,j)=><g key={n} transform={'translate('+(40+125*j)+' 30)'}><circle r="5" stroke="currentColor" strokeWidth="2" fill={j===2?'var(--paper)':'currentColor'}/><text textAnchor="middle" fill="currentColor" y={25}>{n} cm</text></g>)}</svg>}
  {group===1&&<svg viewBox="0 0 300 94" role="img" aria-label="36 einzelne Punkte und acht Gruppen mit je vier Punkten">
   {Array.from({length:36},(_,j)=><circle key={j} cx={14+j%6*13} cy={12+Math.floor(j/6)*13} r="4.3" fill={step?'var(--sea)':'currentColor'}/>)}
   <text x="94" y="52" fontSize="24" fill="currentColor">+</text>
   {Array.from({length:8},(_,j)=><g key={j} transform={'translate('+(125+j%4*43)+' '+(5+Math.floor(j/4)*43)+')'}><rect width="37" height="37" rx="8" fill="none" stroke="var(--sea)" strokeWidth="2"/>{[0,1,2,3].map(k=><circle key={k} className="lw-in" style={{animationDelay:j*90+'ms'}} cx={12+k%2*13} cy={12+Math.floor(k/2)*13} r="4.3" fill="var(--sea)"/>)}</g>)}</svg>}
  <div aria-live="polite" aria-atomic="true">
   <div key={step} className="lw-in">
    {detail>0&&<div className="lw-formula">{part} <span aria-hidden="true">→</span></div>}
    <strong className="lw-result">{result}</strong>
    {detail===2&&<p>{why}</p>}
   </div>
  </div>
  <div className="lw-row lw-playback"><button type="button" disabled={!step} onClick={()=>jump(step-1)}>Zurück</button>
   <button type="button" className="lw-primary" onClick={()=>jump(end?0:step+1)}>{end?'Wiederholen':'Schritt weiter'}</button>
   <button type="button" onClick={()=>{if(end)move(0);play(!auto||end)}}>{auto&&!end?'Pause':'Abspielen'}</button>
   <label><input type="checkbox" checked={slow} onChange={()=>pace(!slow)}/> Langsam</label></div>
  {detail>0&&step>0&&<details><summary>Bisherige Schritte</summary><ol>{lines.slice(0,step+1).map((l,i)=><li key={i}>{l[1]}</li>)}</ol></details>}
 </section>
}

function Tree({step}:{step:number}){
 const nodes=['3','7','23','14','+','−','10','9','·','90'];
 const points=[[32,19],[109,19],[211,19],[288,19],[70,60],[250,60],[70,101],[250,101],[160,142],[160,183]];
 return <svg viewBox="0 0 320 204" role="img" aria-label={['Linker Ast ergibt 10','Rechter Ast ergibt 9','10 mal 9 ergibt 90'][step]}>
 {[[0,4],[1,4],[2,5],[3,5],[4,6],[5,7],[6,8],[7,8],[8,9]].map(([a,b],j)=><path key={j+'-'+step} className={[[4,6],[5,7],[8,9]][step].includes(b)?'lw-draw':''} d={'M'+points[a].join(' ')+'L'+points[b].join(' ')} stroke="currentColor" strokeWidth="2"/>)}
 {points.map(([x,y],j)=>{const active=[[0,1,4,6],[2,3,5,7],[6,7,8,9]][step].includes(j);
 return <g key={j}><rect x={x-21} y={y-15} width="42" height="30" rx="9" stroke="currentColor" fill={active?'var(--sea)':'var(--paper)'}/><text textAnchor="middle" x={x} y={y+6} fontSize="18" fontWeight="bold" fill={active?'var(--reverse)':'currentColor'}>{j===7&&step<1||j===9&&step<2?'?':nodes[j]}</text></g>})}</svg>
}

// A separate problem of the same type leaves the actual round unscored.
export function PracticeFilm({sample,first,visual}:{sample:Problem;first:boolean;visual:React.ReactNode}){
 const lines=[['Aufgabe lesen',sample.expression||sample.prompt,sample.hints[0]||'Was wird gesucht?'],
 ...sample.solution.map((s,i)=>['Schritt '+(i+1),s,sample.hints[Math.min(i+1,sample.hints.length-1)]||'Prüfe die Rechnung.'])];
 return <details className="lw lw-demo" open={first}><summary>Beispiel mit Rechenweg · {sample.title}</summary>
 <p>{sample.prompt} {sample.expression}</p>{visual}<Film lines={lines}/></details>
}
// Keep a calculation separate from its instructions. Stored questions and scoring stay unchanged.
function TaskText({text,g,demo=false}:{text:string;g:number;demo?:boolean}){
 const split=g===3?text.split(' — '):g===6?text.split(' ('):[text];
 const isTree=g===4&&text.startsWith('Berechne ');
 const formula=isTree?text.slice('Berechne '.length).replace(/\.$/,''):split[0];
 const prose=g>=7;
 const explanation=g===6&&split[1]?'Wähle <, > oder =':split[1];
 const unitSafe=(value:string)=>value.replace(/(\d) (km|dm|cm|mm|m|kg|mg|g|min|h|ct|€)(?![a-z])/gi,'$1\u00a0$2');
 const Tag=demo?'p':'h2';
 return <Tag className={'lw-task '+(prose?'lw-prose':'lw-calculation')}>
  {isTree&&<span className="lw-instruction">Berechne</span>}
  <span className={prose?undefined:'lw-expression'}>{unitSafe(formula)}</span>
  {explanation&&<span className="lw-instruction">{explanation[0].toUpperCase()+explanation.slice(1)}</span>}
 </Tag>
}
type Start=(g:number,i:number,demo?:boolean,assist?:boolean)=>void;
function Practice({g,i,demo,assist,log,record,start,board,method=false,followUp=false,daily=false}:{daily?:boolean;method?:boolean;followUp?:boolean;g:number;i:number;demo:boolean;assist:boolean;log:Entry[];record:(e:Entry)=>void;start:Start;board:boolean}){
 const t=groups[g].tasks[i],specific=g===5?conversions[i%4]:null,ex=specific??examples[g],stats=summary(log,g);
 const [answer,set]=useState(''),[note,write]=useState(''),[tip,hint]=useState(assist?1:0),[checked,mark]=useState(false);
 const [help,remember]=useState(()=>assist||assisted(t)||stats.latest.get(i)?.ok===false),[base,put]=useState(''),[showBase,offer]=useState(assist),[solved,finish]=useState(false);
 const [feedback,say]=useState(''),[baseMsg,tell]=useState('');
 function used(v:boolean){remember(v);markHelp(t,v)}
 useEffect(()=>{if(assist&&!demo)markHelp(t)},[assist,demo,t]);
 const clock=useRef(0);
 useEffect(()=>{
  let last=performance.now();
  function tick(){const now=performance.now();if(!document.hidden&&document.hasFocus())clock.current+=Math.min(now-last,2000);last=now}
  const timer=setInterval(tick,1000);return ()=>clearInterval(timer);
 },[]);
 if(demo)return <div className="lw-box lw-practice">
  <h2>{g===5?unitNames[i%4]:groups[g].name}</h2><TaskText g={g} text={ex.term} demo/>
  <Film unit={g===5?i%4:-1} group={g} lines={ex.lines}/>
  <details><summary>Zwei Wege vergleichen</summary><div className="lw-pair"><p><b>Schrittweise</b><br/>{ex.lines.map(l=>l[1]).join(' → ')}</p><p><b>Anders gerechnet</b><br/>{ex.alternative}</p></div><p>{ex.compare}</p><p>{ex.reason}</p></details>
  <button className="lw-primary" onClick={()=>start(g,i,false,assist)}>Jetzt selbst rechnen</button>
 </div>;
 const next=nextIndex(log,g,i);
 function fill(v:string){set(v);mark(false);say('')}
 function submit(){
  if(!answer.trim()||checked||solved||(method&&!note.trim()))return;
  const {ok,reason}=evaluateTask(t,answer),message=ok?(help?'Geschafft mit Unterstützung. Versuche die nächste Aufgabe mit weniger Hilfe.':'Richtig beim ersten Versuch ohne Hilfe. Erkläre deinen Weg.') :reason||diagnose(g,t,splitUnit(answer,targetUnit(t.q)||'').value);
  record({g,i,time:Date.now(),answer,note,ok,help,tip:message,seconds:Math.round(Math.min(clock.current/1000,7200))});
  clock.current=0;mark(true);say(message);finish(ok);
  if(ok)markHelp(t,false);else{used(true);if(stats.rows.at(-1)?.ok===false)offer(true)}
 }
 return <div className="lw-box lw-practice">
  <div className="lw-row lw-caption"><b>{g===5?unitNames[i%4]:groups[g].name} {!followUp&&!daily&&<span>· {g===5?(Math.floor(i/4)+1)+'/'+pool(5,i%4).length:(i+1)+'/'+groups[g].tasks.length}</span>}</b><span>{assist?'Fördermodus':stats.streak>=2?'Selbstständig':'Üben'}</span></div>
  <TaskText text={t.q} g={g}/>
  {!board&&<form onSubmit={e=>{e.preventDefault();submit()}}>
   <label>{g===3?'Term mit Klammern':g===6?'Vergleichszeichen':targetUnit(t.q)?'Antwort in '+targetUnit(t.q)+' (Einheit optional)':'Deine Antwort'}
   <input autoComplete="off" maxLength={100} disabled={solved} inputMode={g===3||g===6?'text':'decimal'} aria-invalid={checked&&!solved} aria-describedby="lw-feedback" value={answer} onChange={e=>{set(e.target.value);mark(false);say('')}}/></label>
   {(g===3||g===6)&&!solved&&<div className={g===3?"lw-row lw-symbols lw-brackets":"lw-row lw-symbols"}>{(g===6?['<','=','>']:['(',')','+','−','·',':','Zurücksetzen']).map(v=><button type="button" key={v} onClick={()=>{set(g===6?v:v==='Zurücksetzen'?'':answer.slice(0,99)+v);mark(false);say('')}}>{v}</button>)}</div>}
   {!solved&&<><Model t={t} g={g} i={i} fill={fill} help={()=>used(true)}/><Workbook expanded={method} note={note} write={write} help={()=>used(true)}/></>}
   <div className="lw-row lw-actions">{!solved&&<button className="lw-primary" disabled={checked||!answer.trim()||(method&&!note.trim())}>Antwort prüfen</button>}
    {!solved&&tip<3&&<button type="button" onClick={()=>{hint(tip+1);used(true)}}>{['Tipp','Erster Schritt','Lösungsweg'][tip]}</button>}
    <button type="button" className={solved?'lw-primary':''} onClick={()=>start(g,next,false,stats.weak&&!solved)}>{daily?(solved?'Weiter in der Runde':'Für später lassen'):followUp?(solved?'Weiter im Nachtraining':'Für später lassen'):'Nächste Übung'}</button></div>
   <p id="lw-feedback" role="status" className={feedback?'lw-feedback':''}>{feedback}</p>
  </form>}
  {board&&<div className="lw-row"><button onClick={()=>{used(true);hint(tip===3?0:3)}}>{tip===3?'Weg verdecken':'Weg zeigen'}</button><button onClick={()=>start(g,next)}>Andere Aufgabe</button></div>}
  {tip>=1&&<><p>{t.hint}</p><ReadTask q={t.hint} label="Tipp vorlesen"/></>}{tip===2&&<p>{t.steps[0]}</p>}
  {(tip===3||solved)&&<><Film lines={t.steps.map((line,j)=>['Rechenschritt '+(j+1),line,j===0?t.hint:j===t.steps.length-1?'Prüfe dein Ergebnis durch Rückwärtsrechnen oder einen Überschlag.':'Welches Zwischenergebnis verwendest du weiter?'])}/><ReadTask label="Lösungsweg vorlesen" q={t.steps.join(". ")}/>{!board&&note&&<p className="saved-work"><b>Dein Weg</b><br/>{note}</p>}</>}
  {!board&&!solved&&<>
    <ReadTask q={t.q}/>
    <details onToggle={e=>{if(e.currentTarget.open)used(true)}}><summary>Beispiel noch einmal ansehen</summary><p>{ex.term}</p><Film unit={g===5?i%4:-1} group={g} lines={ex.lines}/></details>
    <button onClick={()=>{offer(!showBase);used(true)}}>{showBase?'Zur Hauptaufgabe':'Grundlagen üben'}</button>
    {showBase&&<div className="lw-film"><label>Zwischenübung · {ex.check[0]}<input maxLength={100} value={base} onChange={e=>{put(e.target.value);tell('')}}/></label><button disabled={!base.trim()} onClick={()=>tell(checkAnswer(base,ex.check[1])?'Das sitzt. Versuche die Hauptaufgabe jetzt noch einmal.':ex.check[2])}>Grundlage prüfen</button><p role="status">{baseMsg}</p></div>}
  </>}
 </div>
}

function answerUnit(q:string){
 const unit=q.match(/=\s*\?\s*(\S+)$/)?.[1]??q.match(/in ganzen (cm|g)\?$/)?.[1];
 if(unit)return ' '+unit;
 if(q.includes('in Bewegung?'))return ' min';
 if(q.includes('Runden'))return ' km';
 if(q.includes('Eintrittskarten'))return ' € pro Kind';
 if(q.includes('Beutel'))return ' Beutel';
 if(q.includes('Leiste'))return ' Stücke';
 return '';
}
function Teaching({initial,start}:{initial:number;start:Start}){
 const [g,choose]=useState(initial),[minutes,duration]=useState(45),[level,set]=useState(1);
 const [count,size]=useState(4),[offset,shift]=useState(0),[solutions,show]=useState(false);
 const ex=examples[g],group=groups[g];
 const phases:Record<number,number[]>={15:[3,4,5,3],30:[5,8,12,5],45:[5,12,20,8],90:[10,25,40,15]};
 const [mixed,mix]=useState(false),[points,score]=useState(3);
 const tasks=worksheet(g,level,count,offset,mixed);
 const sheetTitle=mixed?'Klassenarbeit 2 · Themenmix':group.name;
 return <>
 <section className="lw-box lw-hide"><h2>Unterricht planen</h2>
  <div className="lw-row"><label>Thema <select value={g} onChange={e=>choose(+e.target.value)}>{groups.map((v,k)=><option key={k} value={k}>{v.name}</option>)}</select></label>
  <label>Dauer <select value={minutes} onChange={e=>duration(+e.target.value)}>{[15,30,45,90].map(n=><option key={n} value={n}>{n} Minuten</option>)}</select></label></div>
  <p>KC Niedersachsen · Gymnasium 5/6 · {ex.kc} · {['Rechenregeln anwenden','Reihenfolge begründen','Klammerstruktur erläutern','Terme darstellen','Darstellungen wechseln','Größen umrechnen','Größen ordnen','Grenzwerte prüfen','Sachsituationen übersetzen'][g]}</p>
  <a href="https://cuvo.nibis.de/cuvo.php?p=download&upload=411" target="_blank" rel="noreferrer">Kerncurriculum öffnen (PDF)</a>
  <ol>{['Einstieg – '+ex.check[0],'Gemeinsam – '+ex.term+' – zuerst den nächsten Schritt vorhersagen.', 'Partnerarbeit · Ein Kind rechnet, das andere prüft. Nach jeder Aufgabe wechseln.', 'Abschluss · '+ex.reason].map((v,i)=><li key={i}><b>{phases[minutes][i]} min</b> · {v}</li>)}</ol>
  <button onClick={()=>start(g,0,true)}>Beispiel öffnen</button>
  <h3>Arbeitsblatt zusammenstellen</h3>
  <div className="lw-row"><label>Anforderung <select value={level} onChange={e=>set(+e.target.value)}><option value="1">I · ausführen</option><option value="2">II · verknüpfen</option><option value="3">III · begründen und beurteilen</option></select></label>
  <label>Aufgaben <select value={count} onChange={e=>size(+e.target.value)}>{[2,4,6,8,9,12].map(n=><option key={n}>{n}</option>)}</select></label>
  <label><input type="checkbox" checked={mixed} onChange={()=>mix(!mixed)}/> Themen mischen</label>
  <label>Punkte je Aufgabe <select value={points} onChange={e=>score(+e.target.value)}>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select></label>
  <button onClick={()=>shift(offset+(mixed?2:count))}>Andere Aufgaben</button>
  <label><input type="checkbox" checked={solutions} onChange={()=>show(!solutions)}/> Lösungsseite</label>
  <button className="lw-primary" onClick={()=>window.print()}>Drucken / PDF</button></div>
 </section>
 <div className="lw-box lw-sheet"><h2>{sheetTitle}</h2><p>{count} Aufgaben · je {points} P. · insgesamt {points*count} P.</p><p>Name ____________________　 Datum __________</p>
 <p>{['','Löse die Aufgaben und notiere die Ergebnisse.','Markiere zunächst die entscheidende Stelle. Erkläre die Regel und prüfe dein Ergebnis.','Entwickle zwei Lösungswege oder Darstellungen. Beurteile, welcher Weg leichter zu prüfen ist. Begründe deine Wahl.'][level]}</p>
 {tasks.map((v,j)=><div key={j} className="lw-line"><b>{j+1}. </b>{v.q}<svg aria-hidden="true" className="work-grid" viewBox={'0 0 160 '+(30+level*10)} width="160mm" height={(30+level*10)+'mm'}><path d={gridPath(160,30+level*10)} stroke="currentColor" strokeWidth=".15" opacity=".58"/></svg></div>)}
 {solutions&&<div className="lw-key"><h2>Lösungen · {sheetTitle}</h2>{tasks.map((v,j)=><p key={j}>{j+1}. {v.steps.join(' → ')}<br/><b>Antwort</b> {v.a}{answerUnit(v.q)}</p>)}
 {level>1&&<p>Bewertung · Achte auf die passende Regel, vollständige Zwischenwerte und eine nachvollziehbare Kontrolle.</p>}{level===3&&<p>Eine mögliche Strategie zum Vergleichen am Beispiel {ex.term}<br/>{ex.alternative} {ex.compare}</p>}</div>}
 </div></>
}
function loadLog(){
 try{const rows=JSON.parse(localStorage.getItem(storage)??'[]');if(validLog(rows))return rows}catch{}
 return null;
}
function oldProgress(){
 try{const p=JSON.parse(localStorage.getItem('mathe-kompass-ka2-progress-v1')||'{}');
 return groups.map(g=>g.tasks.filter(t=>p?.[t.q]?.mastered===true).length)}catch{return groups.map(()=>0)}
}
type View='Landkarte'|'Übung'|'Fehlerheft'|'Familie'|'Unterricht';
export function Lernstudio({route='lernstudio'}:{route?:string}){
 const [initial]=useState(loadLog),[log,update]=useState<Entry[]>(initial??[]),[warn,error]=useState(initial===null);
 const unit=route.startsWith('einheit-')?Number(route.slice(8)):-1;
 const direct=route.startsWith('ka2-')||unit>=0||route==='mix';
 const first=unit>=0?5:route.startsWith('ka2-')?+route.slice(4):0;
 const [page,view]=useState<View>(route==='fehler-ka2'?'Fehlerheft':route==='unterricht-ka2'?'Unterricht':direct?'Übung':'Landkarte'),[mode,change]=useState('Normal');
 const [task,open]=useState(()=>({g:first,i:recommend(log,first,unit),demo:route!=='mix',assist:false,seq:0})),[minutes,duration]=useState(10);
 const title=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[]);
 const data=useMemo(()=>groups.map((_,g)=>summary(log,g)),[log]);
 const [old]=useState(oldProgress),[clock,refresh]=useState(Date.now);
 useEffect(()=>{const id=setInterval(()=>refresh(Date.now()),60000);return ()=>clearInterval(id)},[]);
 const due=useMemo(()=>reviewQueue(log,Date.now()),[log,page,clock]);
 const weak=data.findIndex(x=>x.weak),latest=log.at(-1);
 const order=groups.map((_,j)=>j).sort((a,b)=>Number(data[b].weak)-Number(data[a].weak)||data[b].errors.length-data[a].errors.length||data[a].independent-data[b].independent||old[a]-old[b]);
 const now=new Date();
 function go(v:View){view(v);requestAnimationFrame(()=>{if(document.activeElement?.matches('.lw-studio :is(input,textarea,select)'))return;title.current?.focus({preventScroll:true});title.current?.scrollIntoView({block:'start'})})}
 function start(g:number,i:number,demo=false,assist=false){open(p=>({g,i,demo,assist,seq:p.seq+1}));go('Übung')}
 const [guided,guide]=useState(direct);
 const [round,stepRound]=useState(0),[wins,win]=useState(0);
 function follow(g:number,i:number,demo=false,assist=false){
  if(guided&&unit>=0){
   const indices=pool(5,unit);
   start(5,i===task.i?i:indices[(indices.indexOf(task.i)+1)%indices.length],demo,assist);
  }else if(guided&&route==='mix'&&i!==task.i){
   stepRound(round+1);const next=(g+1)%groups.length;start(next,recommend(log,next),false,false)
  }else start(g,i,demo,assist)
 }
 function save(e:Entry){
  if(guided&&route==='mix'&&e.ok&&!e.help)win(n=>n+1);
  const next=[...log,e].slice(-3000);update(next);
  if(initial===null)return;
  try{localStorage.setItem(storage,JSON.stringify(next));error(false)}catch{error(true)}
 }
 const [unsolved,filter]=useState(false),[limit,extend]=useState(15);
 const errors=log.filter(e=>!e.ok&&(!unsolved||data[e.g].latest.get(e.i)===e)).reverse();
 const board=mode==='Tafel';
 if(route==='heute-ka2'||route==='wiederholen-ka2')return <Tagesrunde log={log} only={route==='wiederholen-ka2'} warn={warn}
  render={(v,next,key)=><Practice key={key} g={v.g} i={v.i} demo={false} assist={false} log={log} record={save} start={next} board={false} daily/>}/>;
 if(route==='groessenmix')return <Groessenmix/>;
 if(route.startsWith('nachtraining')||route==='nachuebungsblatt')return <>
  {warn&&<p role="alert">Dieser Lernstand kann gerade nicht gespeichert werden.</p>}
  <Nacharbeit route={route} log={log} render={(v,next,key)=>
    <Practice key={key} g={v.g} i={v.i} demo={false} assist={false} log={log} record={save} start={next} board={false} method={v.kind==='method'} followUp/>}/>
 </>;
 return <section className={'lw lw-studio '+(mode==='Normal'?'':'lw-focus ')+(board?'lw-board':'')} onKeyDown={e=>{if(e.key==='Escape')change('Normal')}}>
  <div className="lw-hide">
   <div className="lw-row lw-head"><h1 tabIndex={-1} ref={title}>Lernstudio · KA 2</h1>
   <label>Ansicht <select value={mode} onChange={e=>{if(e.target.value!=='Normal'&&(['Familie','Fehlerheft'].includes(page)||page==='Unterricht'&&e.target.value==='Fokus'))go('Landkarte');change(e.target.value)}}>{['Normal','Fokus','Tafel'].map(v=><option key={v}>{v}</option>)}</select></label></div>
   <nav className="lw-row lw-navigation" aria-label="Lernstudio">
    {(['Landkarte','Übung','Fehlerheft','Familie','Unterricht'] as View[]).filter(v=>!board||!['Fehlerheft','Familie'].includes(v)).filter(v=>mode!=='Fokus'||['Landkarte','Übung'].includes(v)).map(v=><button key={v} aria-current={v===page?'page':undefined} onClick={()=>{guide(false);go(v)}}>{v}</button>)}
   </nav>
   {!board&&mode!=='Fokus'&&<div className="lw-row path-links"><a href="#ka2">Lernpfad KA 2</a><a href="#probe-ka2">Probeklassenarbeit</a></div>}
   {warn&&<p role="alert">Speichern ist nicht möglich. Vorhandene Daten bleiben erhalten. Neue Einträge gelten nur bis zum Verlassen des Lernstudios.</p>}
  </div>
  {(page==='Landkarte'||(board&&['Fehlerheft','Familie'].includes(page)))&&<>
    <div className="lw-box lw-intro"><h2>{board?'Gemeinsam rechnen':'Was übst du heute?'}</h2>
    <p>Öffne ein Beispiel, gehe Schritt für Schritt mit und rechne anschließend selbst.</p>
    {!board&&<div className="lw-row">
     {due.length>0&&<button className="lw-primary" onClick={()=>start(due[0].g,due[0].i)}>Wiederholen · {due.length} fällig</button>}
     {weak>=0&&<button onClick={()=>start(weak,data[weak].errors[0]?.i??0,false,true)}>Fördermodus · {groups[weak].name}</button>}
     {latest&&<button onClick={()=>start(latest.g,latest.ok?nextIndex(log,latest.g,latest.i):latest.i)}>Weiterüben · {groups[latest.g].name}</button>}
    </div>}</div>
    <div className="lw-entry"><b>Längen, Zeit, Gewicht und Geld</b><a href="#groessenmix">Größenmix · 12 Aufgaben</a><a href="#alltag">Textaufgaben · Alltag</a></div>
    <div className="lw-entry"><b>Sechs Gipfel im Vergleich</b><a href="#berge">Textaufgaben · Berge</a></div>
    <div className="lw-grid">{groups.map((group,g)=>{
     const s=data[g],idx=s.last?nextIndex(log,g,s.last.i):0;
     return <article className="lw-box lw-topic" aria-labelledby={"lw-group-"+g} key={g}>
     <span aria-hidden="true" className="lw-kicker"><span>{String(g+1).padStart(2,'0')}</span> <span>{['+ −','· :','( )','[ ]','⑂','↔','< >','≈','?'][g]}</span></span>
     <h3 id={"lw-group-"+g}>{group.name}</h3>
     {!board&&<><progress max={group.tasks.length} value={s.independent} aria-label={group.name+' selbstständig'}/><small>{s.independent} von {group.tasks.length} selbstständig{old[g]?' · '+old[g]+' zuletzt richtig im Prüfungstraining':''}</small></>}
     <div className="lw-row lw-choices"><button aria-describedby={"lw-group-"+g} className="lw-primary" onClick={()=>start(g,idx,true)}>Beispiel</button><button aria-describedby={"lw-group-"+g} onClick={()=>start(g,idx,false,!board&&s.weak)}>Üben</button></div>
     </article>})}</div>
    <div className="lw-row"><a href="#preparation">Zum bisherigen Prüfungstraining und zu den Modellen</a><a href="#home">Startseite</a></div>
  </>}
  {page==='Übung'&&<>
   {guided&&route==='mix'&&round>=9?<div className="lw-box"><h2>Runde geschafft</h2><p>{wins} von 9 Aufgaben selbstständig gelöst.</p><a href="#fehler-ka2">Fehlerheft öffnen</a> · <a href="#ka2">Zurück zum Lernpfad</a></div>:<>
   {guided&&<p>{unit>=0?unitNames[unit]+' · '+(Math.floor(task.i/4)+1)+'/'+pool(5,unit).length:route==='mix'?'Themenmix · '+(round+1)+'/9':goals[task.g]}</p>}
   <Practice key={task.seq} {...task} log={log} record={save} start={follow} board={board}/>
   {guided&&<a href="#ka2">← Zurück zum Lernpfad</a>}</>}
  </>}
  {page==='Fehlerheft'&&!board&&<><h2>Dein Fehlerheft</h2><p>Hier findest du deine letzten Versuche aus dem Lernstudio. Nach einer Korrektur bleibt der frühere Weg zum Vergleichen erhalten.</p>
   <div className="lw-row"><label><input type="checkbox" checked={unsolved} onChange={e=>{filter(e.target.checked);extend(15)}}/> Nur noch offene Aufgaben</label><a href="#wiederholen-ka2">Wiederholung planen</a></div>
   {!errors.length&&<p>{unsolved?'Alles korrigiert.':'Noch keine Fehler eingetragen.'}</p>}
   {errors.slice(0,limit).map((e,j)=><article className="lw-box" key={j}><b>{groups[e.g].tasks[e.i].q}</b>
    <p><b>Deine Antwort</b> {e.answer} {data[e.g].latest.get(e.i)?.ok?' · inzwischen gelöst':''}</p>
    {e.note&&<p>{e.note}</p>}<p>{e.tip}</p><div className="lw-row"><button onClick={()=>start(e.g,e.i)}>Erneut versuchen</button>
    <button onClick={()=>start(e.g,e.i,false,true)}>Mit Unterstützung</button></div></article>)}
   {errors.length>limit&&<button onClick={()=>extend(limit+15)}>Ältere Versuche anzeigen</button>}
  </>}
  {page==='Familie'&&!board&&<>
   <div className="lw-box"><h2>Kompetenzbericht · {now.toLocaleDateString('de-DE')}</h2>
    <p>{log.length} Antworten im Lernstudio · rund {Math.round(log.reduce((n,e)=>n+e.seconds,0)/60)} Minuten bis zur Abgabe · {due.length} Wiederholungen fällig.</p>
    <p>Pro Aufgabe zählt der letzte Versuch. Ein Tipp oder ein zweiter Versuch wird als Unterstützung vermerkt. Der Bericht umfasst die letzten 3.000 Abgaben im Lernstudio.</p>
    {data.map((s,g)=><div key={g} className="lw-report"><b>{groups[g].name}</b>
    <p>{s.last?s.independent+' selbstständig · '+([...s.latest.values()].filter(e=>e.ok&&e.help).length)+' mit Hilfe · '+s.errors.length+' offen':'Noch nicht geübt'}{old[g]?' · Prüfungstraining separat '+old[g]+'/20':''}</p>
    {s.rows.length>0&&<p>{s.rows.length} Versuche · {s.rows.filter(e=>!e.ok).length} Fehlversuche · {s.rows.filter(e=>e.ok&&e.help).length} mit Hilfe gelöst · {s.rows.filter(e=>e.ok&&!e.help).length} selbstständig gelöst</p>}
    {s.weak&&<p>Mehrere Fehler in den letzten drei Antworten. Grundlage prüfen · {groups[examples[g].base].name}. {s.errors.at(-1)?.tip}</p>}
    {s.last&&<p>{examples[g].parent}</p>}</div>)}
   </div>
   <div className="lw-box"><h2>Die nächsten sieben Tage</h2>
   <label className="lw-hide">Zeit pro Tag <select value={minutes} onChange={e=>duration(+e.target.value)}>{[5,10,15,20].map(n=><option key={n} value={n}>{n} Minuten</option>)}</select></label>
   <p>{minutes} Minuten täglich · {Math.ceil(minutes/3)} Minuten gemeinsam erklären, {minutes-Math.ceil(minutes/3)} Minuten selbst üben. Fehler sind sofort fällig, sichere Lösungen nach 1, 3 und 7 Tagen.</p>
   {Array.from({length:7},(_,j)=>{
     const day=new Date(now);day.setDate(now.getDate()+j);day.setHours(23,59,59,999);
     const previous=new Date(day);previous.setDate(day.getDate()-1);
     const queue=reviewQueue(log,+day).filter(e=>j===0||e.due>+previous);
     const g=queue[0]?.g??order[j],i=queue[0]?.i??(data[g].last?nextIndex(log,g,data[g].last!.i):0);
     return <div key={j} className="lw-report"><b>{day.toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short'})} · {groups[g].name}</b><p>{examples[g].parent}</p>
     <button className="lw-hide" onClick={()=>start(g,i,!queue.length,data[g].weak)}>{queue.length?'Wiederholen':'Beispiel öffnen'}</button></div>
   })}
   <button className="lw-hide lw-primary" onClick={()=>window.print()}>Bericht und Plan drucken</button></div>
   <Wochenbericht log={log}/><div className="lw-hide"><LernstandSicherung/><a href="#familie">Alle Lernbereiche der Familie ansehen</a></div>
  </>}
  {page==='Unterricht'&&<Teaching initial={task.g} start={start}/>}
 </section>
}
