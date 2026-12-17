import {useEffect,useState} from 'react';
import {type Entry} from '../lib/lernwege';
import {targetUnit} from '../lib/ka2';
import {gridPath} from './probe';
import {followUps,lastPaper,practiceSheet,reasons,type FollowUp} from '../lib/nachtraining';

function PrintPractice({items}:{items:FollowUp[]}){
 const [parallel,change]=useState(true),[solutions,show]=useState(false),[count,size]=useState(6),[offset,shift]=useState(0);
 const selected=items.slice(offset,offset+count);
 const tasks=practiceSheet(items,parallel).slice(offset,offset+count);
 return <>
  <div className="lw-box lw-hide"><h2>Dein Übungsblatt</h2>
  <p>Wähle die Aufgaben aus der letzten abgegebenen Arbeit oder übe mit anderen Zahlen. Auf dem Blatt stehen keine persönlichen Ergebnisse.</p>
  <div className="lw-row">
   <label>Aufgabentyp <select value={Number(parallel)} onChange={e=>change(e.target.value==='1')}><option value="1">Ähnliche Aufgaben</option><option value="0">Originalaufgaben</option></select></label>
   <label>Pro Blatt höchstens <select value={count} onChange={e=>{size(+e.target.value);shift(0)}}>{[3,6,9,12,27].map(v=><option key={v}>{v}</option>)}</select></label>
   <label><input type="checkbox" checked={solutions} onChange={e=>show(e.target.checked)}/> Lösungsseite</label>
  </div>
  <p>Aufgaben {offset+1} bis {offset+tasks.length} von {items.length} offenen Übungen</p>
  <div className="lw-row">
   {items.length>count&&<><button disabled={offset===0} onClick={()=>shift(offset-count)}>Vorheriges Blatt</button><button disabled={offset+count>=items.length} onClick={()=>shift(offset+count)}>Nächstes Blatt</button></>}
   <button className="lw-primary" onClick={()=>window.print()}>Drucken / PDF</button>
  </div></div>
  <div className="lw-box lw-sheet">
   <h2>Mathe · Fit für die Klassenarbeit 2</h2>
   <p>Name ____________________　 Datum __________</p>
   <p>Schreibe jeden Schritt in eine neue Zeile. Prüfe bei Größen die Einheit und antworte bei Textaufgaben mit einem Satz.</p>
   {tasks.map((v,j)=><div className="lw-line" key={j}>
    <b>{j+1}. {selected[j].title}</b><p>{v.q}</p>
    <svg aria-hidden="true" className="work-grid" viewBox="0 0 160 50" width="160mm" height="50mm"><path d={gridPath(160,50)} stroke="currentColor" strokeWidth=".15" opacity=".58"/></svg>
   </div>)}
   {solutions&&<div className="lw-key"><h2>Lösungen · Rechenwege</h2>
    {tasks.map((v,j)=><div key={j} className="lw-line"><b>{j+1}. {selected[j].title}</b>
     <ol>{v.steps.map((line,k)=><li key={k}>{line}</li>)}</ol>
     <p><b>Antwort</b> {v.a} {targetUnit(v.q)}</p><p>{v.hint}</p></div>)}
    </div>}
  </div>
 </>
}
type Props={route:string;log:Entry[];render:(v:FollowUp,next:()=>void,key:number)=>React.ReactNode};
export function Nacharbeit({route,log,render}:Props){
 const [paper]=useState(lastPaper),all=followUps(paper,log);
 const pending=all.filter(x=>!x.done);
 const [row,select]=useState(()=>route.startsWith('nachtraining-')?Number(route.split('-')[1]):pending[0]?.row);
 const [seq,reset]=useState(0);
 const current=all.find(x=>x.row===row)??pending[0];
 const printing=route==='nachuebungsblatt';
 useEffect(()=>{window.scrollTo(0,0)},[seq]);
 function go(n:number){select(n);reset(seq+1)}
 function next(){
  const index=all.findIndex(v=>v.row===current?.row);
  const target=[...all.slice(index+1),...all.slice(0,index+1)].find(v=>!v.done);
  if(target)go(target.row);else go(-1)
 }
 return <section className="lw lw-studio retry">
  <nav className="lw-row lw-hide path-links"><a href="#ka2">← Lernpfad</a><a href="#probe-ka2">{paper?.finished?'Zur Auswertung':'Zur Prüfung'}</a>
   {!!pending.length&&<a href={printing?'#nachtraining':'#nachuebungsblatt'}>{printing?'Online üben':'Übungsblatt erstellen'}</a>}
  </nav>
  {!paper?.finished?<section className="lw-box"><h2>Nachtraining</h2><p>Nach der Abgabe kannst du hier gezielt nachüben.</p></section>:
   printing&&pending.length?<PrintPractice items={pending}/>:
   !current||printing?<section className="lw-box"><h2>Keine offenen Aufgaben</h2><p>Du kannst jetzt mit neuen Aufgaben überprüfen, ob du das Gelernte auch übertragen kannst.</p><a href="#mix">Themenmix starten →</a></section>:
   <>
    <h1>Nachtraining · Variante {paper.variant+1}</h1>
    <progress aria-label="Selbstständig nachgerechnet" value={all.length-pending.length} max={all.length}/>
    <p>{all.length-pending.length} von {all.length} selbstständig nachgerechnet · Die Bewertung der Arbeit bleibt erhalten.</p>
    <label>Aufgabe aus der Arbeit <select value={current.row} onChange={e=>go(+e.target.value)}>{all.map(x=><option key={x.row} value={x.row}>Nr. {x.row+1} · {x.title} · {x.done?'erledigt':x.helped?'mit Hilfe':reasons[x.kind]}</option>)}</select></label>
    {current.kind==='method'&&<p>Dein Ergebnis war richtig. Schreibe auch den Weg ins Kästchenfeld und vergleiche ihn anschließend mit den Lösungsschritten.</p>}
    {current.helped&&<p>Mit Hilfe geschafft. Probiere es später noch einmal ohne Tipp.</p>}
    {render(current,next,seq)}
    {(current.done||current.helped)&&<details><summary>Meine Abgabe vergleichen</summary>
     <p>Meine Antwort · {paper.answers[current.row]?.trim()||'leer'}</p>
     <p className="saved-work">{paper.workAnswers[current.row]||'Kein Rechenweg eingetragen.'}</p>
    </details>}
   </>}
 </section>
}
