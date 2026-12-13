import {useEffect,useId,useRef,useState} from 'react';
import {peaks,modes,meters,stories,mountainKey,readMeters,advice,fresh,isHistory,type History,type Story} from '../lib/berge';
import './bergtour.css';

function Panorama({t,visible,reveal}:{t:Story;visible:number[];reveal:boolean}){
 const uid=useId().replace(/:/g,'');
 const a=peaks[t.hi],b=peaks[t.lo],known=t.missing===-1||reveal;
 const bottom=172,highY=39,lowY=known?bottom-(bottom-highY)*b.m/a.m:93;
 const label=(idx:number)=>idx===t.missing&&!reveal?'? m':visible.includes(idx)||reveal?meters(peaks[idx].m):'Höhe suchen';
 const top=label(t.hi),low=label(t.lo),diff=t.mode===0&&!reveal?'? m':meters(t.gap);
 const name=(idx:number)=>t===stories[5]&&!visible.includes(idx)&&!reveal?(idx===t.hi?'Höchster':'Niedrigster'):peaks[idx].name;
 return <figure className="berg-plot">
 <svg viewBox="0 0 360 202" role="img" aria-label={name(t.hi)+' '+top+', '+name(t.lo)+' '+low+'. Unterschied '+diff+'. '+(known?'Gemeinsame Höhenskala.':'Skizze ohne Maßstab.')}>
  <defs>
   <linearGradient id={uid+'sky'} x2="0" y2="1"><stop stopColor="#c6e7ff"/><stop offset="1" stopColor="#fff5ce"/></linearGradient>
   <linearGradient id={uid+'rock'} x2="0" y2="1"><stop stopColor="#46739a"/><stop offset="1" stopColor="#19385b"/></linearGradient>
   <linearGradient id={uid+'wood'} x2="0" y2="1"><stop stopColor="#229887"/><stop offset="1" stopColor="#095557"/></linearGradient>
  </defs>
  <rect width="360" height="202" fill={'url(#'+uid+'sky)'}/>
  <circle cx="181" cy="31" r="15" fill="#ffce71"/>
  <path d="M0 119L32 87L53 110L120 81L161 98L194 71L239 104L334 86L360 112V172H0Z" fill="#aac8c5"/>
  <path d="M0 148L48 127L105 143L149 116L202 136L265 94L340 132L360 118V172H0Z" fill="#79a59e"/>
  <path d="M0 143L43 91L55 87L84 39L120 84L132 83L202 172H0Z" fill={'url(#'+uid+'rock)'}/>
  <path d="M84 39L81 85L97 118L84 132L108 172H202L132 83L120 84Z" fill="#1e4164"/>
  <path d="M55 87L84 39L120 84L101 75L97 85L83 67L71 88L69 77Z" fill="#fff"/>
  <g transform={'translate(0 '+lowY+') scale(1 '+((bottom-lowY)/100)+')'}>
   <path d="M120 100L212 42L226 39L276 0L295 17L313 23L360 73V100Z" fill={'url(#'+uid+'wood)'}/>
   <path d="M276 0L263 41L280 64L248 100H360V73L313 23L295 17Z" fill="#12555a"/>
   <path d="M226 39L276 0L295 17L313 23L294 27L277 17L266 30L261 22Z" fill="#cfedd2"/>
  </g>
  {[8,29,44,138,313,327,349].map((x,i)=><path key={x} transform={'translate('+x+' 172) scale('+(i%2?.62:1)+')'} d="M-10 0L-3 -12H-8L0 -29L8 -12H3L10 0Z" fill="#103f46"/>)}
  <g stroke="#122d46" strokeWidth="1.5" strokeDasharray="4 3">
   <path d="M84 39H180"/><path d={'M180 '+lowY+'H276'}/>
  </g>
  <g fill="#132f4c" stroke="white" strokeWidth="1.5"><circle cx="84" cy="39" r="4"/><circle cx="276" cy={lowY} r="4"/></g>
  <path key={diff} className="berg-rise" d={'M173 39H187M180 39V'+lowY+'M173 '+lowY+'H187'} fill="none" stroke="#812e10" strokeWidth="3" strokeLinecap="round"/>
  <g textAnchor="middle" fontSize="14" fontWeight="700">
   {[[84,highY],[276,lowY]].map(([x,y],j)=><g key={j} transform={'translate('+x+' '+(y-36)+')'}>
    <rect x="-58" width="116" height="31" rx="7" fill="#ffffff" opacity=".96"/>
    <text y="13" fill="#17344d" fontSize="12">{name(j?t.lo:t.hi)}</text><text y="27" fill="#17344d">{j?low:top}</text>
   </g>)}
   <rect x="139" y="115" width="82" height="39" rx="9" fill="#fff0cb" stroke="#812e10"/>
   <text x="180" y="130" fontSize="12" fill="#74290f">Abstand</text><text x="180" y="146" fill="#74290f">{diff}</text>
   <path d="M0 172H360" stroke="#195982" strokeWidth="3"/>
   <text x="180" y="191" fontSize="13" fill="#153d55">Meeresspiegel · 0 m</text>
  </g>
 </svg>
 <figcaption>{known?'Gipfelhöhen im gleichen Maßstab':'Skizze ohne Maßstab'} · Der Abstand meint den Höhenunterschied, nicht die Länge des Wanderwegs.</figcaption>
 </figure>
}

function Example({mode}:{mode:number}){
 const [step,move]=useState(0);
 const parts=[
  ['Eine Hütte liegt auf 800 m, der Aussichtspunkt auf 1.100 m. Wie groß ist der Höhenunterschied?',
   'Markiere beide Höhen. Gesucht ist nur das Stück zwischen den beiden Markierungen.',
   'Ziehe die untere Höhe von der oberen ab.','1.100 m − 800 m = 300 m','Der Aussichtspunkt liegt 300 m über der Hütte.'],
  ['Eine Hütte liegt auf 800 m. Ein Aussichtspunkt liegt 300 m höher. Wie hoch liegt er?',
   'Starte bei 800 m. Die 300 m sind der Abstand nach oben.',
   'Für den höheren Punkt addierst du den Abstand.','800 m + 300 m = 1.100 m','Der Aussichtspunkt liegt auf 1.100 m.'],
  ['Ein Aussichtspunkt liegt auf 1.100 m. Eine Hütte liegt 300 m tiefer. Wie hoch liegt die Hütte?',
   'Starte bei 1.100 m. Der Abstand von 300 m führt nach unten.',
   'Ziehe den Höhenunterschied von der höheren Lage ab.','1.100 m − 300 m = 800 m','Die Hütte liegt auf 800 m.']
 ][mode];
 return <details className="berg-example" open>
  <summary>Beispiel mit Hütte und Aussichtspunkt</summary>
  <p>{parts[0]}</p>
  <div className="berg-example-grid">
   <svg viewBox="0 0 300 114" aria-hidden="true">
    <path d="M16 99L79 80L118 80L184 18H280" fill="none" stroke="var(--sea)" strokeWidth="5" strokeLinejoin="round"/>
    <path d="M80 77V60H104V77M75 61L92 48L109 61" stroke="currentColor" fill="none" strokeWidth="3" strokeLinejoin="round"/>
    <g stroke="currentColor" strokeDasharray="4 4"><path d="M15 18H185M15 80H280"/></g>
    <g fill="currentColor" fontWeight="bold" fontSize="15"><text x="9" y="14">{mode===1&&step<2?'? m':'1.100 m'}</text>
     <text x="8" y="75">{mode===2&&step<2?'? m':'800 m'}</text><text x="206" y="55">{mode===0&&step<2?'? m':'300 m'}</text></g>
    {step>0&&<g className="berg-rise" stroke="var(--blue)" strokeWidth="4" fill="none" strokeLinecap="round"><path d={mode===1?'M191 80V22L183 30M191 22L199 30':'M191 18V76L183 68M191 76L199 68'}/></g>}
   </svg>
   <div aria-live="polite"><b>Schritt {step+1} von 3</b><p key={step} className="berg-fade">{parts[step+1]}</p>{step===2&&<p>{parts[4]}</p>}</div>
  </div>
  <div className="lw-row"><button type="button" disabled={!step} onClick={()=>move(step-1)}>Zurück</button><button type="button" onClick={()=>move((step+1)%3)}>{step===2?'Wiederholen':'Beispiel weiter'}</button></div>
 </details>
}

function Exercise({index,done,save,next}:{index:number;done:number;save:(result:number)=>void;next:()=>void}){
 const t=stories[index], [marked,mark]=useState<number[]>([]),[hint,setHint]=useState(0);
 const [raw,setRaw]=useState(''),[feedback,tell]=useState(''),[verdict,setVerdict]=useState(''),[checked,setChecked]=useState(false);
 const solved=verdict==='ok',revealed=verdict==='shown',finished=solved||revealed;
 const relevant=[t.hi,t.lo].filter(k=>k!==t.missing);
 const shown=hint||finished?[t.hi,t.lo]:marked;
 const answer=useRef<HTMLInputElement>(null),table=useRef<HTMLTableElement>(null),example=useRef<HTMLDivElement>(null);
 function jump(target:HTMLElement|null){
  target?.focus({preventScroll:true});
  target?.scrollIntoView({block:'center'});
 }
 function toggle(k:number){
  mark(old=>old.includes(k)?old.filter(n=>n!==k):[...old,k]);
 }
 function check(){
  if(checked||finished)return;
  const n=readMeters(raw);
  if(n===null){tell('Gib ganze Meter ein, zum Beispiel 850 oder 850 m.');return}
  if(n===t.answer){
   setVerdict('ok');save(2);tell('Richtig! '+t.sentence);
  }else{
   setChecked(true);save(0);tell(advice(t,n));
  }
 }
 function more(){
  save(0);
  if(hint<3){setHint(hint+1);return}
  tell('Lösung angesehen. Probiere es anschließend noch einmal.');setVerdict('shown');
 }
 const markedRight=marked.length===relevant.length&&marked.every(n=>relevant.includes(n));
 return <div className="berg-layout">
  <article className="berg-panel berg-story">
   <div className="berg-caption">Aufgabe {index%6+1} von 6 {done>0?' · schon gelöst':''}</div>
   <h2>{t.question}</h2>
   <div className="berg-jump"><button type="button" onClick={()=>jump(table.current)}>Zur Tabelle</button><button type="button" onClick={()=>jump(example.current)}>Zum Beispiel</button></div>
   <Panorama t={t} visible={shown} reveal={finished}/>
   <form onSubmit={e=>{e.preventDefault();check()}}>
    <label htmlFor="berg-value">{t.mode?'Gesuchte Gipfelhöhe':'Höhenunterschied'} in Metern</label>
    <div className="berg-answer">
     <input id="berg-value" inputMode="numeric" autoComplete="off" ref={answer} maxLength={14} value={raw} disabled={finished} aria-invalid={checked} aria-describedby="berg-feedback" onChange={e=>{setRaw(e.target.value);tell('');setChecked(false)}}/>
     {!finished&&<button type="submit" className="lw-primary" disabled={checked||!raw.trim()}>Prüfen</button>}
    </div>
   </form>
   <div role="status" id="berg-feedback" className={feedback?'lw-feedback':''}>{feedback}</div>
   {!finished&&<div className="lw-row"><button type="button" onClick={more}>{['Tipp 1 von 3','Tipp 2 von 3','Tipp 3 von 3','Lösung zeigen'][hint]}</button>
    <button type="button" onClick={next}>Überspringen</button></div>}
   {hint>0&&!finished&&<ol className="berg-hints" aria-live="polite">{t.hints.slice(0,hint).map(s=><li key={s}>{s}</li>)}</ol>}
   {finished&&<div className="berg-solution"><strong>{t.equation} = {meters(t.answer)}</strong>
    {revealed&&<p>{t.sentence}</p>}<p>Probe mit der Umkehraufgabe</p>{t.check}
    <div className="lw-row">
     {revealed&&<button type="button" onClick={()=>{setRaw('');setChecked(false);tell('');setVerdict('');setHint(0);mark([]);requestAnimationFrame(()=>answer.current?.focus())}}>Selbst versuchen</button>}
     <button type="button" className="lw-primary" onClick={next}>{index===stories.length-1?'Zur Auswertung':'Weiter'}</button>
    </div></div>}
  </article>
  <aside className="berg-panel berg-table">
   <table tabIndex={-1} ref={table}><caption>Sechs Berge in Deutschland</caption>
    <thead><tr><th scope="col">Berg und Gebirge</th><th scope="col">Höhe</th></tr></thead>
    <tbody>{peaks.map((p,k)=>{
     const hidden=k===t.missing&&!finished,selected=marked.includes(k),flag=(hint>0||finished)&&[t.hi,t.lo].includes(k);
     return <tr key={p.name} className={hidden?'berg-missing':flag||selected?'berg-selected':''}>
      <th scope="row"><button type="button" aria-pressed={selected} disabled={hidden||finished} onClick={()=>toggle(k)}>
       <span className="berg-tick" aria-hidden="true">{hidden?'?':selected?'✓':flag?'→':''}</span>
       <span>{p.name}<small>{p.area}</small></span></button></th>
      <td>{hidden?'? m':meters(p.m)}{!hidden&&<div aria-hidden="true" className="berg-scale"><i style={{width:(100*p.m/3000)+'%'}}/></div>}</td>
     </tr>
    })}</tbody>
   </table>
   <small>Ganze Meter über dem Meeresspiegel. Die Balken reichen von 0 bis 3.000 m.</small>
   {!finished&&<div className="berg-instruction"><b>Spurensuche</b><p>Tippe auf {t.mode?'den Berg mit der bekannten Höhe':'die beiden passenden Berge'}. {t.mode?'Die Höhe erscheint':'Die Höhen erscheinen'} in der Grafik.</p>
    <div role="status">{marked.length>0&&(markedRight?'Die Markierung stimmt. Jetzt kannst du rechnen.':marked.some(n=>!relevant.includes(n))?'Prüfe deine Auswahl. Tippe noch einmal, um eine Markierung zu entfernen.':'Ein Berg fehlt noch.')}</div>
    <button className="berg-back" type="button" onClick={()=>jump(answer.current)}>Zur Eingabe</button></div>}
   <details className="berg-sources"><summary>Quellen der Höhen</summary>
    <a target="_blank" rel="noreferrer" href="https://www.deutschland123.net/berge">Berge nach Bundesland</a><br/>
    <a target="_blank" rel="noreferrer" href="https://www.braunlage.de/poi/wurmbergseilbahn">Braunlage · Wurmberg</a></details>
  </aside>
  <div className="berg-model" tabIndex={-1} ref={example}><Example mode={t.mode} key={t.mode}/>{!finished&&<button type="button" className="berg-back" onClick={()=>jump(answer.current)}>Zur Eingabe</button>}</div>
 </div>
}

function read(){
 try{
  const raw=localStorage.getItem(mountainKey);
  if(raw===null)return fresh();
  const data=JSON.parse(raw);
  if(isHistory(data))return data;
 }catch{}
 return null;
}

export function Bergtour(){
 const [initial]=useState(read),[state,setState]=useState<History>(initial??fresh());
 const [warning,warn]=useState(!initial),[report,finish]=useState(false);
 const index=state.current,mode=stories[index].mode;
 const solved=state.results.filter(Boolean).length,independent=state.results.filter(n=>n===2).length;
 const heading=useRef<HTMLHeadingElement>(null);
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[]);
 function save(data:History){
  setState(data);
  if(!initial)return;
  try{localStorage.setItem(mountainKey,JSON.stringify(data));warn(false)}catch{warn(true)}
 }
 function result(score:number){
  const results=[...state.results],support=[...state.support];
  if(score===0)support[index]=true;
  else{
   results[index]=Math.max(results[index],support[index]?1:2);
   support[index]=false;
  }
  save({current:index,results,support});
 }
 function navigate(n:number){
  finish(n>=stories.length);
  if(n<stories.length)save({...state,current:n});
  requestAnimationFrame(()=>{heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({block:'start'})});
 }
 return <section className="lw berg">
  <header className="berg-head">
   <div><div className="berg-caption">Textaufgaben · Klasse 5</div><h1 ref={heading} tabIndex={-1}>Sechs Gipfel im Vergleich</h1></div>
   <button type="button" onClick={()=>navigate(report?index:stories.length)}>{report?'Zur Aufgabe':solved+' / 18 gelöst'}</button>
  </header>
  {warning&&<p role="alert">Der Übungsstand kann gerade nicht gespeichert werden. Du kannst hier weiterüben.</p>}
  {report?<div className="berg-panel"><h2>Dein Bergpass</h2>
   <p>{independent} selbstständig gelöst · {solved-independent} mit Hilfe gelöst · {18-solved} noch offen</p>
   <p>Dein bestes Ergebnis pro Aufgabe zählt. Eine angesehene Lösung zählt erst, wenn du die Aufgabe selbst beantwortest.</p>
   {modes.map((m,i)=><div key={m}><h3>{m}</h3><div className="lw-row">{state.results.slice(i*6,i*6+6).map((score,j)=><button type="button" key={j} onClick={()=>navigate(i*6+j)}>{j+1} · {['Offen','Mit Hilfe','Selbstständig'][score]}</button>)}</div></div>)}
   {solved<18&&<button type="button" className="lw-primary" onClick={()=>navigate(state.results.indexOf(0))}>Nächste offene Aufgabe</button>}
  </div>:<>
   <nav className="berg-modes" aria-label="Aufgabenart">{modes.map((m,i)=><button type="button" key={m} aria-current={mode===i?'page':undefined} onClick={()=>navigate(i*6)}>{m}</button>)}</nav>
   <nav className="berg-numbers" aria-label="Aufgabe wählen">
    {state.results.slice(mode*6,mode*6+6).map((v,j)=><button key={j} type="button" aria-current={index%6===j?'step':undefined} aria-label={'Aufgabe '+(j+1)+(v?' gelöst':'')} onClick={()=>navigate(mode*6+j)}>{j+1}{v?' ✓':''}</button>)}
   </nav>
   <Exercise key={index} index={index} done={state.results[index]} save={result} next={()=>navigate(index+1)}/>
  </>}
  <footer className="lw-row"><a href="#alltag">Textaufgaben · Alltag</a><a href="#lernstudio">Zum Lernstudio</a><a href="#home">Zur Startseite</a></footer>
 </section>
}
