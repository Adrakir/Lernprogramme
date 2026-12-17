import {currentMix} from './mixbericht';
import {mixCounts} from '../lib/groessenmix';
import {AnswerField} from './rechenhilfe';
import {useEffect,useState} from 'react';
import {groups,storage,summary,validLog,reviewQueue} from '../lib/lernwege';
import {evaluateTask,targetUnit} from '../lib/ka2';
import {checkKey,checkLog,history,intro,read,goals,link,pool,unitNames} from '../lib/lernpfad';
import {emptyBook,practiceKey,validBook} from '../lib/alltag';
import {fresh,mountainKey,isHistory} from '../lib/berge';
import {lastPaper,followUps} from '../lib/nachtraining';

export function Einstieg(){
 const [scores,save]=useState(checkLog),[answer,edit]=useState(''),[error,warn]=useState(false);
 const i=scores.length,current=intro[i],finished=i===intro.length;
 function record(data:boolean[]){
  save(data);edit('');
  try{localStorage.setItem(checkKey,JSON.stringify(data))}catch{warn(true)}
 }
 return <section className="lw lw-box path">
 <a href="#ka2">← Lernpfad</a><h2>Einstiegscheck · Klasse 5</h2>
 <progress aria-label="Einstieg" value={i} max={intro.length}/>{error&&<p role="alert">Dieser Stand gilt nur auf dieser Seite.</p>}
 {finished?<><h3>{scores.filter(Boolean).length} von {intro.length} richtig</h3>
 <p>{scores.every(Boolean)?'Gut vorbereitet. Probiere die gemischte Runde.':'Übe zuerst die Themen aus dieser Liste.'}</p>
 {intro.map(([q,a,g,why],j)=>scores[j]?null:<article key={j} className="lw-line"><b>{q}</b><p>{why} Ergebnis · {a} {targetUnit(q)}</p><a href={link(g,j-5)}>{g===5?unitNames[j-5]:groups[g].name} üben →</a></article>)}
 <div className="lw-row"><a href="#mix">Gemischt üben</a><button onClick={()=>record([])}>Check wiederholen</button></div></>:
 <form key={i} onSubmit={e=>{e.preventDefault();if(answer.trim())record([...scores,evaluateTask({q:current[0],a:current[1],steps:[],hint:''},answer).ok])}}>
 <p>Aufgabe {i+1} von {intro.length} · Die Auswertung kommt am Ende. Es gibt keine Note.</p>
 <AnswerField label={current[0]} value={answer} group={current[2]} edit={edit}/>
 <div className="lw-row"><button className="lw-primary" disabled={!answer.trim()}>{i===11?'Auswerten':'Weiter'}</button>
 <button type="button" onClick={()=>record([...scores,false])}>Weiß ich noch nicht</button></div></form>}
 </section>
}

export function Lernpfad(){
 useEffect(()=>{window.scrollTo(0,0)},[]);
 const log=read(storage,validLog,[]),mountains=read(mountainKey,isHistory,fresh()),day=read(practiceKey,validBook,emptyBook()),scores=checkLog();
 const due=reviewQueue(log,Date.now()),attempts=history();
 let exam='Prüfung auswählen';
 const paper=lastPaper(),pending=followUps(paper,log).filter(x=>!x.done);
 if(paper?.deadline)exam=paper.finished?'Auswertung öffnen':'Prüfung fortsetzen'
 const date=new Date().toDateString();
 const mix=currentMix(),counts=mix?mixCounts(mix):null;
 const today=(counts?.today??0)+new Set(log.filter(e=>new Date(e.time).toDateString()===date&&e.ok&&!e.help).map(e=>e.g+'-'+e.i)).size;
 const cards=intro.map(([, ,g],j)=>{
  const unit=g===5?j-5:-1,s=summary(log,g),indices=pool(g,unit);
  const own=indices.filter(i=>{const e=s.latest.get(i);return e?.ok&&!e.help}).length;
  return {title:g===5?unitNames[unit]:groups[g].name,text:goals[g],url:link(g,unit),own,total:indices.length,practice:scores[j]===false&&own<3}
 });
 const tip=cards.find(v=>v.practice)||(scores.length===12&&scores.every(Boolean)?undefined:cards.find(v=>v.own<3));
 const route=[{title:'Einstiegscheck',text:'Finde heraus, wo du beginnen kannst.',url:'#einstieg',own:scores.length,total:12,practice:false},
 ...cards.slice(0,11),
 {title:'Sechs Berge',text:'Höhen aus Tabellen ablesen und Unterschiede berechnen',url:'#berge',own:mountains.results.filter(x=>x===2).length,total:18,practice:false},
 {title:'Mathe im Alltag',text:'Länge, Gewicht, Zeit und Geld anwenden',url:'#alltag',own:day.scores.filter(x=>x===2).length,total:48,practice:false},
 cards[11]];
 return <section className="lw path"><header className="lw-entry"><div><small>MatheKompass · Klasse 5</small><h1>Dein Weg zur Klassenarbeit 2</h1>
 <p>{today>=5?'★ Tagesziel erreicht':today+' von 5 Aufgaben heute selbstständig im Lernstudio und Größenmix gelöst'}</p></div>
 <a href={exam==='Prüfung fortsetzen'?'#probe-ka2':scores.length<12?'#einstieg':tip?.url||'#mix'}>{exam==='Prüfung fortsetzen'?exam:scores.length<12?scores.length?'Check fortsetzen':'Mit dem Check starten':tip?'Weiter mit '+tip.title:'Gemischt üben'} →</a></header>
 {!!pending.length&&<div className="lw-entry"><div><b>Aus deiner letzten Probeklassenarbeit</b><p>{pending.length} Aufgaben sind noch offen. Starte mit {pending[0].title}.</p></div>
 <a href="#nachtraining">Gezielt nachüben →</a><a href="#nachuebungsblatt">Übungsblatt erstellen</a></div>}
 <nav className="lw-row"><a href="#heute-ka2">Heute üben · 10 bis 20 Minuten</a><a href="#wiederholen-ka2">Wiederholen ({due.length})</a><a href="#lernstudio">Lernstudio</a><a href="#groessenmix">Größenmix · Länge, Gewicht und Zeit</a><a href="#mix">Gemischte Runde</a><a href="#fehler-ka2">Fehlerheft</a><a href="#probe-ka2">{exam}</a><a href="#unterricht-ka2">Arbeitsblatt erstellen</a></nav>
 {mix&&counts&&<div className="lw-entry"><div><b>Größenmix · Runde {mix.set+1}</b>
  <p>{counts.done} von 12 gelöst · {mix.marks.filter(x=>x===3).length} selbstständig</p>
  {counts.first>=0&&<small>Noch einmal versuchen · Aufgabe {counts.first+1} zur {['Länge','Masse','Zeit'][counts.first%3]}</small>}</div>
  <a href="#groessenmix">{counts.done===12?'Ergebnisse ansehen':'Runde fortsetzen'} →</a></div>}
 <p>Dein erstes Ziel sind drei selbstständig gelöste Aufgaben pro Thema. Du kannst jede Station direkt öffnen.</p>
 <div className="lw-grid">{route.map((v,i)=><article key={i} className="lw-box">
 <small>{String(i+1).padStart(2,'0')} {v.practice?'· Übung empfohlen':i&&v.own>=3?'· ★ Etappenziel erreicht':''}</small>
 <h3>{v.title}</h3><p>{v.text}</p>
 <progress value={i?Math.min(v.own,3):v.own} max={i?3:v.total} aria-label={v.title}/>
 <small>{i?Math.min(v.own,3)+' / 3 für das Etappenziel · '+v.own+' insgesamt selbstständig':v.own+' / '+v.total+' bearbeitet'}</small><a href={v.url}>{v.title} öffnen →</a>
 </article>)}
 <article className="lw-box"><small>16 · Abschluss</small><h3>Probeklassenarbeit</h3><p>Eine von fünf Varianten. Plane 45 Minuten ein und halte kariertes Papier bereit.</p><a href="#probe-ka2">{exam} →</a></article></div>
 <section className="lw-box"><h2>Auswertung und Wiederholung</h2>
 {due.length>0&&<a href="#wiederholen-ka2">Fällige Aufgaben wiederholen →</a>}
 {attempts.length===0?<p>Nach deiner ersten Abgabe erscheint hier der Verlauf.</p>:<>
 <p>Die letzten zehn Abgaben auf diesem Gerät. Die Balken im Lernpfad zeigen deinen Übungsstand getrennt von den Prüfungen.</p>
 {attempts.map(v=><details key={v.id}><summary>Variante {v.variant+1} · {v.correct}/27 richtig · {v.grade?'Übungsnote '+v.grade:'Bewertung offen'}</summary>
 {v.groups.map((n,g)=><p key={g}>{groups[g].name} · {n}/3 {n<3&&<a href={link(g)}>Thema üben</a>}</p>)}</details>)}</>}
 </section></section>
}
