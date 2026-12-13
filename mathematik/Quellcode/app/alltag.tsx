import {useEffect,useRef,useState} from 'react';
import {topics,levels,problems,parse,feedback,rules,practiceKey,emptyBook,validBook,type RecordBook,type Problem} from '../lib/alltag';
import './alltag.css';

// Three checkpoints in each film, using different numbers from the exercise.
type Film=[string,string,string,string,string,string,string,number,number,number];
const films:Film[]=[
 ['Zum Spielplatz sind es 300 m bis zum Park und dann 200 m.','300 m','200 m','500 m','Der erste Abschnitt reicht bis zum Park.','Hänge den zweiten Abschnitt direkt an den ersten.','300 m + 200 m = 500 m. Der ganze Weg ist 500 m lang.',300,200,500],
 ['Ein Weg ist 1,2 km lang, ein anderer 900 m.','1.200 m','900 m','300 m','1 km sind 1.000 m. Deshalb sind 1,2 km genau 1.200 m.','Lege beide Strecken am selben Startpunkt an.','1.200 m − 900 m = 300 m. So lang ist das überstehende Stück.',1200,900,300],
 ['Du gehst 400 m und 150 m hin und denselben Weg zurück.','400 m','550 m','1.100 m','Bis zur Kurve sind es 400 m.','400 m + 150 m = 550 m für den ganzen Hinweg.','550 m · 2 = 1.100 m für Hin- und Rückweg.',400,550,1100],
 ['Eine Fahrt beginnt um 08:50 Uhr und endet um 09:20 Uhr.','10 min','20 min','30 min','Bis zur vollen Stunde fehlen 60 − 50 = 10 Minuten.','Von 09:00 bis 09:20 Uhr sind es weitere 20 Minuten.','10 min + 20 min = 30 min. So lange dauert die Fahrt.',10,20,30],
 ['Eine Folge dauert 1 h 10 min, die andere 55 min.','70 min','55 min','15 min','Eine Stunde hat 60 Minuten. 60 + 10 = 70.','Vergleiche die zweite Dauer mit den 70 Minuten.','70 min − 55 min = 15 min. Die erste Folge ist 15 Minuten länger.',70,55,15],
 ['Du startest um 09:40 Uhr, fährst 30 Minuten und gehst 10 Minuten.','20 min','30 min','40 min','Nach 20 Minuten ist es 10:00 Uhr.','Noch 10 Minuten Fahrt führen bis 10:10 Uhr.','10:10 Uhr + 10 min = 10:20 Uhr. Insgesamt warst du 40 Minuten unterwegs.',20,30,40],
 ['In eine Schale kommen 200 g Beeren und 150 g Joghurt.','200 g','150 g','350 g','Die Beeren wiegen 200 g. Die leere Schale zählt hier nicht mit.','Der Joghurt kommt zu den Beeren.','200 g + 150 g = 350 g. Das ist der Inhalt der Schale.',200,150,350],
 ['Ein Paket wiegt 1 kg 200 g. Ein Buch mit 300 g kommt dazu.','1.200 g','300 g','1.500 g','1 kg = 1.000 g. Rechne die 200 g hinzu.','Das Buch wiegt 300 g. Beide Angaben stehen jetzt in Gramm.','1.200 g + 300 g = 1.500 g. Das entspricht 1 kg 500 g.',1200,300,1500],
 ['Von 1 kg Reis brauchst du 3 Portionen zu je 200 g.','1.000 g','600 g','400 g','Rechne den Vorrat in Gramm um.','3 · 200 g = 600 g. Das ist der Verbrauch.','1.000 g − 600 g = 400 g. So viel bleibt übrig.',1000,600,400],
 ['Ein Stift kostet 1,20 €, ein Radiergummi 50 Cent.','120 ct','50 ct','1,70 €','Ein Euro hat 100 Cent. Der Stift kostet also 120 Cent.','Der Radiergummi kostet weitere 50 Cent.','120 ct + 50 ct = 170 ct. Das sind 1 Euro und 70 Cent.',120,50,170],
 ['Ein Heft kostet 90 ct, ein Block 2,10 €.','90 ct','210 ct','3,00 €','Der erste Preis steht schon in Cent.','2 € sind 200 ct. Mit 10 ct dazu sind es 210 ct.','90 ct + 210 ct = 300 ct. Das sind genau 3,00 €.',90,210,300],
 ['Du bezahlst zwei Säfte zu je 1,30 € mit 5 €.','500 ct','260 ct','2,40 €','Der Schein ist 500 Cent wert.','2 · 130 ct = 260 ct für beide Säfte.','500 ct − 260 ct = 240 ct. Du bekommst 2,40 € zurück.',500,260,240]
];
function Example({id,open}:{id:number,open:boolean}){
 const [step,move]=useState(0);
 const [story,x,y,z,one,two,three,a,b,c]=films[id];
 const max=Math.max(a,b,c);
 return <details className="day-example" open={open}>
  <summary>Beispiel mit anderen Zahlen</summary>
  <div className="day-demo"><b>{story}</b>
   <div role="img" aria-label={[x,y,z].slice(0,step+1).join(', ')}>
    {[a,b,c].map((v,i)=><div className="day-scale" key={i}>
     <span>{i===2?'Ergebnis':'Schritt '+(i+1)}</span><div>{step>=i&&<i style={{width:100*v/max+'%'}}/>}</div><b>{step>=i?[x,y,z][i]:'?'}</b>
    </div>)}
   </div>
   <div aria-live="polite"><p className="lw-in" key={step}>{[one,two,three][step]}</p></div>
   <div className="lw-row"><button disabled={!step} onClick={()=>move(step-1)}>Zurück</button><span>{step+1} / 3</span>
    <button onClick={()=>move((step+1)%3)}>{step===2?'Wiederholen':'Schritt weiter'}</button></div>
  </div>
 </details>
}

const gold='#ffc75b',navy='#163151',white='#ffffff',aqua='#77e2c6';
function Scene({p,pick}:{p:Problem,pick:number}){
 const [label,text,n]=p.values[pick];
 const count=/^\d+$/.test(text);
 const max=Math.max(...p.values.map(v=>v[2]));
 const length=260*n/max;
 const minute=n%60*6,hour=n%720/2;
 const coins:number[]=[];
 let change=n;
 if(p.topic===3&&!count)for(const coin of [2000,1000,500,200,100,50,20,10,5,2,1])while(change>=coin){coins.push(coin);change-=coin}
 return <svg viewBox="0 0 320 136" role="img" aria-label={label+' · '+text+' · '+p.normalized[pick]} className="day-picture" fill={navy}>
  <rect width="320" height="136" rx="16" fill={navy}/>
  <g key={pick} className="lw-in" fontSize="14" fontWeight="700" textAnchor="middle">
   {count?<>{Array.from({length:n},(_,i)=><g key={i} transform={'translate('+(160+(i-(n-1)/2)*41)+' 59)'}><circle r="17" fill={aqua}/><text y="5">{i+1}</text></g>)}<text x="160" y="111" fill={white}>{label+' · '+text}</text></>:
   p.topic===0?<><rect x="20" y="71" width="280" height="38" rx="5" fill={gold}/>
    {Array.from({length:21},(_,i)=><path key={i} d={'M'+(30+i*13)+' 71v'+(i%2===0?22:11)} stroke={navy} strokeWidth="2"/>)}
    <path d={'M30 46v14m0 -7h'+length+'m0 -7v14'} stroke={aqua} strokeWidth="4" strokeLinecap="round" fill="none" className="lw-draw"/>
    <text x="160" y="30" fill={white} fontSize="18">{text}</text><text x="30" y="126" fill={white}>0</text><text x="289" y="126" textAnchor="end" fill={white}>{max.toLocaleString('de-DE')+' '+p.base}</text></>:
   p.topic===1?<><circle cx="75" cy="68" r="55" fill={white} stroke={aqua} strokeWidth="5"/>
    {Array.from({length:60},(_,i)=><path key={i} d={'M75 19v'+(i%5?3:7)} transform={'rotate('+i*6+' 75 68)'} stroke={navy} strokeWidth={i%5?1:2.5}/>)}
    <g strokeLinecap="round"><path d="M75 68V42" stroke={navy} strokeWidth="6" transform={'rotate('+hour+' 75 68)'}/><path d="M75 68V30" stroke="#ba4828" strokeWidth="4" transform={'rotate('+minute+' 75 68)'}/></g>
    <circle cx="75" cy="68" r="4"/><text x="222" y="48" fill={aqua}>{label}</text><text x="222" y="79" fill={white} fontSize="21">{text}</text><text x="222" y="102" fill={white}>{text.includes('Uhr')?(n>=1440?'Folgetag':'Uhrzeit'):'Dauer ab 0 Uhr'}</text></>:
   p.topic===2?<><rect x="96" y="16" width="128" height="46" rx="5" fill={gold}/><path d="M149 16h22v24l-11-6-11 6" fill={white}/>
    <path d="M62 64H258L236 77H84Z" fill={aqua}/><rect x="79" y="80" width="162" height="46" rx="12" fill={white}/><rect x="91" y="88" width="138" height="30" rx="6" fill={aqua}/><text x="160" y="110" fontSize="19">{text}</text></>:
   <><text x="160" y="25" fill={white} fontSize="17">{label+' · '+text}</text>
    {coins.map((v,i)=>{const line=Math.floor(i/6),num=Math.min(6,coins.length-line*6);return <g key={i} transform={'translate('+(160+(i%6-(num-1)/2)*49)+' '+(coins.length>6?55+line*48:80)+')'}>
     {v>=500?<rect x="-23" y="-16" width="46" height="32" fill={aqua} rx="4"/>:<circle r="21" fill={v>=100?white:v>=10?gold:'#f4b39b'} stroke={v>=100?gold:white} strokeWidth="2"/>}<text y="4" fontSize="12">{v>=100?v/100+' €':v+' ct'}</text>
    </g>})}</>}
  </g>
 </svg>;
}

function Exercise({index,mark,next}:{index:number,mark:(ok:boolean)=>void,next:()=>void}){
 const p=problems[index],level=Math.floor(index%12/4);
 const [pick,show]=useState(0),[hints,tip]=useState(0),[input,edit]=useState(''),[msg,say]=useState('');
 const [status,setStatus]=useState<'open'|'shown'|'ok'>('open');
 const ref=useRef<HTMLInputElement>(null);
 const done=status!=='open';
 const unit=p.unit==='Uhr'?'Uhrzeit':p.unit==='€'?'Betrag in Euro':'Ergebnis in '+p.unit;
 function check(){
  if(done||!input.trim()||msg)return;
  const n=parse(input,p.unit);
  if(n===p.answer){mark(true);setStatus('ok');say('Richtig! '+p.sentence)}
  else{if(n!==null)mark(false);say(feedback(p,n));ref.current?.select()}
 }
 return <div className="day-layout">
  <article className="day-card">
   <div className="day-tag">{levels[level]} · Aufgabe {index%12+1} von 12</div>
   <h2>{p.title}</h2><p className="day-story">{p.story}</p>
   <div className="day-givens">{p.values.map(([label,display],i)=><button type="button" aria-pressed={pick===i} key={label} onClick={()=>show(i)}>{label}<b>{display}</b></button>)}</div>
   <Scene p={p} pick={pick}/>
   <div className="day-read" aria-live="polite"><b>{p.values[pick][0]}</b> · {p.values[pick][1]} {p.normalized[pick]!==p.values[pick][1]?'→ '+p.normalized[pick]:''}</div>
   <small>Tippe auf eine Angabe, um sie in der Grafik zu sehen.</small>
   <form onSubmit={e=>{e.preventDefault();check()}}>
    <label htmlFor="day-input">{unit}</label>
    <div className="day-answer">
     <input id="day-input" ref={ref} inputMode={p.unit==='€'?'decimal':'numeric'} placeholder={p.unit==='Uhr'?'HH:MM oder HHMM':p.unit==='€'?'0,00':'?'} autoComplete="off" disabled={done} value={input} onChange={e=>{edit(e.target.value);say('')}} aria-describedby="day-message"/>
     {!done&&<button className="lw-primary" disabled={!input.trim()||!!msg}>Prüfen</button>}
    </div>
   </form>
   <div role="status" id="day-message">{msg&&<p className="lw-feedback">{msg}</p>}</div>
   {done&&<div className="day-solution"><h3>{status==='shown'?'Lösung ansehen':'Ein möglicher Rechenweg'}</h3>
    {p.steps.map(line=><p key={line}>{line}</p>)}{status==='shown'&&<b>{p.sentence}</b>}
   </div>}
   {!done&&hints>0&&<ol className="day-tips" aria-live="polite">{p.hints.slice(0,hints).map(t=><li key={t}>{t}</li>)}</ol>}
   <div className="lw-row">
    {!done&&(hints<3?<button onClick={()=>{mark(false);tip(hints+1)}}>Tipp {hints+1} von 3</button>:<button onClick={()=>{mark(false);setStatus('shown');say('');edit('')}}>Lösung zeigen</button>)}
    {done&&<button onClick={()=>{edit('');say('');setStatus('open');tip(0);requestAnimationFrame(()=>ref.current?.focus())}}>{status==='shown'?'Selbst versuchen':'Noch einmal'}</button>}
    <button className={done?'lw-primary':''} onClick={next}>{done?(index===47?'Zum Lernstand':index%12===11?'Nächstes Thema':'Nächste Aufgabe'):'Überspringen'}</button>
   </div>
  </article>
  <aside className="day-aside">
   <div className="day-rule"><b>Merke dir</b><div>{rules[p.topic]}</div></div>
   <Example id={p.topic*3+level} open={index%4===0}/>
  </aside>
 </div>;
}

function readBook(){
 try{
  const raw=localStorage.getItem(practiceKey);
  if(raw===null)return emptyBook();
  const data=JSON.parse(raw);
  if(validBook(data))return data;
 }catch{}
 return null;
}
export function Alltag(){
 const [initial]=useState(readBook),[book,update]=useState<RecordBook>(initial??emptyBook());
 const [warning,warn]=useState(!initial),[report,finish]=useState(false);
 const heading=useRef<HTMLHeadingElement>(null);
 const {index,scores}=book,group=problems[index].topic,solved=scores.filter(Boolean).length;
 useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[]);
 function save(data:RecordBook){
  update(data);
  if(!initial)return;
  try{localStorage.setItem(practiceKey,JSON.stringify(data));warn(false)}catch{warn(true)}
 }
 function mark(ok:boolean){
  const copy={index,scores:scores.slice(),help:book.help.slice()};
  if(ok)copy.scores[index]=Math.max(scores[index],book.help[index]?1:2);
  copy.help[index]=!ok;
  save(copy);
 }
 function go(i:number){
  finish(i>=problems.length);
  if(i<problems.length)save({...book,index:i});
  requestAnimationFrame(()=>{if(document.activeElement?.id==='day-input')return;heading.current?.focus({preventScroll:true});heading.current?.scrollIntoView({block:'start'})});
 }
 return <section className="lw day">
  <header className="lw-row lw-head">
   <div><div className="day-tag">Textaufgaben · Klasse 5</div><h1 ref={heading} tabIndex={-1}>Mathe im Alltag</h1></div>
   <button onClick={()=>go(report?index:problems.length)}>{report?'Zur Aufgabe':solved+' / '+problems.length+' gelöst'}</button>
  </header>
  {warning&&<p role="alert">Der Lernstand kann gerade nicht gespeichert werden. Du kannst hier weiterüben.</p>}
  {report?<article className="day-card">
   <h2>Dein Lernstand</h2>
   <p>{scores.filter(s=>s===2).length} selbstständig · {scores.filter(s=>s===1).length} mit Hilfe · {scores.length-solved} noch offen</p>
   <p>Dein bestes Ergebnis pro Aufgabe zählt. Nach einem Tipp, einer falschen Rechnung oder einer angezeigten Lösung zählt deine nächste richtige Antwort als „mit Hilfe“.</p>
   {solved<scores.length&&<button className="lw-primary" onClick={()=>go(scores.indexOf(0))}>Nächste offene Aufgabe</button>}
   {topics.map((title,i)=><div key={title}><h3>{title}</h3><div className="lw-row">{scores.slice(i*12,i*12+12).map((s,j)=><button key={j} onClick={()=>go(i*12+j)}>{j+1} · {['Offen','Mit Hilfe','Selbstständig'][s]}</button>)}</div></div>)}
  </article>:<>
   <nav className="day-topics" aria-label="Thema wählen">{topics.map((t,i)=><button key={t} aria-current={i===group?'page':undefined} onClick={()=>go(i*12)}>{t}<small>{scores.slice(i*12,i*12+12).filter(Boolean).length} / 12</small></button>)}</nav>
   <nav className="day-nav" aria-label="Aufgabe wählen">{levels.map((l,i)=><div key={l}><small>{l}</small><div>{[0,1,2,3].map(offset=>{
    const j=i*4+offset,k=group*12+j;
    return <button key={k} aria-label={'Aufgabe '+(j+1)+(scores[k]?' gelöst':'')} aria-current={k===index?'step':undefined} onClick={()=>go(k)}>{j+1}{scores[k]?' ✓':''}</button>
   })}</div></div>)}</nav>
   <Exercise key={index} index={index} mark={mark} next={()=>go(index+1)}/>
  </>}
  <footer className="lw-row"><a href="#berge">Textaufgaben · Berge</a><a href="#lernstudio">Zum Lernstudio</a><a href="#home">Zur Startseite</a></footer>
 </section>
}
