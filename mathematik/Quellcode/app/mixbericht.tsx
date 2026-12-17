import {mixKey,validMix,topics,mixCounts,measureTask,skills,type MixState} from '../lib/groessenmix';
import {read} from '../lib/lernpfad';
export function currentMix(){return read<MixState|null>(mixKey,validMix,null)}
export function MixReport({state=currentMix()}:{state?:MixState|null}){
 if(!state)return null;
 const {byTopic,done}=mixCounts(state);
 const retry=state.marks.findIndex(m=>m===1||m===2);
 return <section className="lw lw-box gm-report">
  <h2>Größenmix · Runde {state.set+1}</h2>
  <progress max={12} value={done} aria-label="Gelöste Aufgaben im Größenmix"/>
  {byTopic.map(({own,help,open},k)=><div className="lw-report" key={k}>
   <b>{topics[k]}</b> · {own} selbstständig · {help} mit Hilfe · {open} offen
  </div>)}
  {retry>=0&&<p>Weiter üben mit Nr. {retry+1} · {topics[retry%3]} · {skills[Math.floor(retry/3)]}</p>}
  <div className="lw-row"><a href="#groessenmix">Größenmix öffnen →</a></div>
  {!!state.archive?.length&&<details><summary>Frühere Runden ansehen ({state.archive.length})</summary>
   {state.archive.map((item,k)=><details key={k}><summary>{new Date(item.date).toLocaleDateString('de-DE')} · Runde {item.set+1} · {item.marks.filter(m=>m===3).length} von 12 selbstständig</summary>
    {item.marks.map((m,j)=><p key={j}><b>{j+1}. {measureTask(j,item.set).question}</b><br/>
     Antwort · {item.drafts[j]||'—'} · {['offen','begonnen','mit Hilfe','selbstständig'][m]}</p>)}
   </details>)}
  </details>}
 </section>
}
