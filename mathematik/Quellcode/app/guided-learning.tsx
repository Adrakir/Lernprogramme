'use client';
import {useEffect,useState} from 'react';
import type {Problem,Topic} from '@/lib/math';
import {correct,isComplete} from '@/lib/math';
import {guidedProblem,learningGoals,lessonInquiry,specificFeedback} from '@/lib/guidance';
import {Chart,Tally,PlaceTable} from './widgets';
import {ExtraVisual} from './extended-widgets';
import {Shape,WrittenWork,MarthaGuide} from './curriculum-visuals';
import {TopicLab} from './topic-labs';
import './guided-learning.css';

export function GuidedVisual({p}:{p:Problem}){
 return <>{p.shape&&<Shape shape={p.shape}/ >}{p.work&&<WrittenWork key={p.id} work={p.work}/>}
 {p.type==='tally'&&p.n!==undefined&&<Tally n={p.n}/>}
 {p.type==='place'&&p.n!==undefined&&<PlaceTable n={p.n}/>}
 {p.values&&p.labels&&<Chart values={p.values} labels={p.labels} scale={p.scale??1} unit={p.unit}/>}
 <ExtraVisual p={p}/></>;
}

function AdditionModel({work:w}:{work:NonNullable<Problem['work']>}){
 const [step,setStep]=useState(0);
 if(w.op!=='+'||!Number.isSafeInteger(w.a)||!Number.isSafeInteger(w.b)||w.a<0||w.b<0||!Number.isSafeInteger(w.a+w.b))return null;
 const width=String(w.a+w.b).length;
 const a=String(w.a).padStart(width,'0').split('').reverse().map(Number),b=String(w.b).padStart(width,'0').split('').reverse().map(Number);
 let carry=0;
 const columns=a.map((digit,i)=>{const incoming=carry,total=digit+b[i]+incoming;carry=Math.floor(total/10);return {digit,other:b[i],incoming,total,result:total%10,outgoing:carry};});
 const active=columns[step],order=columns.map((_,i)=>i).reverse();
 return <div className="topic-lab"><h4>Stellenwerttafel: Überträge verstehen</h4><p>Rechne von rechts nach links.</p><div className="algorithm-scroll"><table className="algorithm-table"><thead><tr><th scope="col">Stelle</th>{order.map(i=><th key={i} scope="col" className={i===step?'active-place':undefined}>{(10**i).toLocaleString('de-DE')}</th>)}</tr></thead><tbody><tr><th scope="row">Übertrag</th>{order.map(i=><td key={i}>{i<=step&&columns[i].incoming?columns[i].incoming:'–'}</td>)}</tr><tr><th scope="row">Erste Zahl</th>{order.map(i=><td key={i}>{columns[i].digit}</td>)}</tr><tr><th scope="row">+ Zweite Zahl</th>{order.map(i=><td key={i}>{columns[i].other}</td>)}</tr><tr><th scope="row">Ergebnis</th>{order.map(i=><td key={i} className={i===step?'active-place':undefined}>{i<=step?columns[i].result:'·'}</td>)}</tr></tbody></table></div><p aria-live="polite"><strong>{active.digit} + {active.other}{active.incoming?' + '+active.incoming:''} = {active.total}.</strong> Schreibe {active.result} in diese Spalte. {active.outgoing?'Übertrage 1 in die nächste Spalte.':'Kein weiterer Übertrag.'}</p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Vorherige Stelle</button><button type="button" className="btn" disabled={step===width-1} onClick={()=>setStep(v=>Math.min(width-1,v+1))}>Nächste Stelle</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div>{step===width-1&&<p><strong>Ergebnis: {(w.a+w.b).toLocaleString('de-DE')}</strong></p>}</div>;
}

function SubtractionModel({work:w}:{work:NonNullable<Problem['work']>}){
 const [step,setStep]=useState(0);
 if(w.op!=='−'||!Number.isSafeInteger(w.a)||!Number.isSafeInteger(w.b)||w.b<0||w.a<w.b)return null;
 const width=String(w.a).length;
 const digits=String(w.a).split('').reverse().map(Number),other=String(w.b).padStart(width,'0').split('').reverse().map(Number);
 const frames=digits.map((_,i)=>i);
 const current=[...digits],results:number[]=[];
 const states=frames.map(i=>{const before=[...current];let donor=i;
 if(current[i]<other[i]){donor=i+1;while(donor<width&&current[donor]===0)donor++;if(donor<width){current[donor]--;for(let j=donor-1;j>i;j--)current[j]+=9;current[i]+=10;}}
 const value=current[i]-other[i];results.push(value);return {before,after:[...current],donor,value,results:[...results]};});
 const frame=states[step],order=[...frames].reverse();
 return <div className="topic-lab"><h4>Stellenwerttafel: Entbündeln verstehen</h4><p>Rechne von rechts nach links. Beim Entbündeln bleibt der Gesamtwert der oberen Zahl gleich.</p><div className="algorithm-scroll"><table className="algorithm-table"><thead><tr><th scope="col">Stelle</th>{order.map(i=><th key={i} scope="col" className={i===step?'active-place':undefined}>{(10**i).toLocaleString('de-DE')}</th>)}</tr></thead><tbody><tr><th scope="row">Vorher</th>{order.map(i=><td key={i}>{frame.before[i]}</td>)}</tr><tr><th scope="row">Nach Entbündeln</th>{order.map(i=><td key={i} className={frame.before[i]!==frame.after[i]?'active-place':undefined}>{frame.after[i]}</td>)}</tr><tr><th scope="row">− Zweite Zahl</th>{order.map(i=><td key={i}>{other[i]}</td>)}</tr><tr><th scope="row">Ergebnis</th>{order.map(i=><td key={i} className={i===step?'active-place':undefined}>{frame.results[i]??'·'}</td>)}</tr></tbody></table></div><div key={step} aria-live="polite">{frame.donor>step&&<p>Entbündle eine Einheit der Stelle {(10**frame.donor).toLocaleString('de-DE')}. {frame.donor>step+1?'Gib jeweils eine Einheit an die nächste kleinere Stelle weiter. Die Zwischenstellen behalten je 9 Einheiten.':''} In der aktuellen Spalte stehen jetzt {frame.after[step]} Einheiten.</p>}<p><strong>{frame.after[step]} − {other[step]} = {frame.value}.</strong> Schreibe {frame.value} in die Ergebnisspalte.</p></div><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Vorherige Stelle</button><button type="button" className="btn" disabled={step===width-1} onClick={()=>setStep(v=>Math.min(width-1,v+1))}>Nächste Stelle</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div>{step===width-1&&<p><strong>Ergebnis: {(w.a-w.b).toLocaleString('de-DE')}</strong> · Probe: {(w.a-w.b).toLocaleString('de-DE')} + {w.b.toLocaleString('de-DE')} = {w.a.toLocaleString('de-DE')}</p>}</div>;
}

function MultiplicationModel({work:w}:{work:NonNullable<Problem['work']>}){
 const [step,setStep]=useState(0);
 if(!['·','×','*'].includes(w.op)||!Number.isSafeInteger(w.a)||!Number.isSafeInteger(w.b)||w.a<0||w.b<0||!Number.isSafeInteger(w.a*w.b))return null;
 const parts=String(w.b).split('').reverse().map((digit,i)=>({digit:Number(digit),place:10**i,factor:Number(digit)*10**i})),count=parts.length;
 const fmt=(n:number)=>n.toLocaleString('de-DE');
 return <div className="topic-lab"><h4>Multiplikation: Teilprodukte verstehen</h4><p>{fmt(w.a)} · ({parts.slice().reverse().map(p=>fmt(p.factor)).join(' + ')})</p><div className="algorithm-scroll"><table className="algorithm-table"><thead><tr><th>Stellenwert</th><th>Zerlegung</th><th>Teilprodukt</th></tr></thead><tbody>{parts.map((p,i)=><tr key={i}><th scope="row">{fmt(p.place)}</th><td className={i===step?'active-place':undefined}>{fmt(w.a)} · {fmt(p.factor)}</td><td>{i<=step?fmt(w.a*p.factor):'·'}</td></tr>)}<tr><th scope="row" colSpan={2}>Summe</th><td>{step===count?fmt(w.a*w.b):'·'}</td></tr></tbody></table></div>{step<count?<div key={step} aria-live="polite"><p>Die Ziffer {parts[step].digit} steht an der Stelle {fmt(parts[step].place)}. Deshalb rechnen wir mit {fmt(parts[step].factor)}.</p><p><strong>{fmt(w.a)} · {fmt(parts[step].digit)} = {fmt(w.a*parts[step].digit)}</strong>{step>0?' ; anschließend '+fmt(w.a*parts[step].digit)+' · '+fmt(parts[step].place)+' = '+fmt(w.a*parts[step].factor):''}</p></div>:<p aria-live="polite"><strong>{parts.map(p=>fmt(w.a*p.factor)).join(' + ')} = {fmt(w.a*w.b)}</strong></p>}<div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Zurück</button><button type="button" className="btn" disabled={step===count} onClick={()=>setStep(v=>Math.min(count,v+1))}>{step===count-1?'Teilprodukte addieren':'Nächstes Teilprodukt'}</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

function DivisionModel({work:w}:{work:NonNullable<Problem['work']>}){
 const [step,setStep]=useState(0);
 if(w.op!==':'||!Number.isSafeInteger(w.a)||!Number.isSafeInteger(w.b)||w.a<0||w.b<=0)return null;
 let rest=0;
 const frames=String(w.a).split('').map(d=>{const digit=Number(d),before=rest,partial=before*10+digit,q=Math.floor(partial/w.b),product=q*w.b;rest=partial-product;return {digit,before,partial,q,product,rest};});
 const count=frames.length,index=Math.floor(step/4),phase=step%4,finished=index>=count,frame=frames[Math.min(index,count-1)];
 const quotient=Math.floor(w.a/w.b),fmt=(n:number)=>n.toLocaleString('de-DE');
 return <div className="topic-lab"><h4>Division: Schritt für Schritt</h4><p><strong>{fmt(w.a)} : {fmt(w.b)}</strong></p><div className="algorithm-scroll"><table className="algorithm-table"><thead><tr><th>Teilzahl</th><th>Quotientenziffer</th><th>Abziehen</th><th>Rest</th></tr></thead><tbody>{frames.slice(0,Math.min(index+1,count)).map((f,i)=><tr key={i}><td className={i===index&&phase===0?'active-place':undefined}>{fmt(f.partial)}</td><td className={i===index&&phase===1?'active-place':undefined}>{i<index||phase>=1?f.q:'·'}</td><td className={i===index&&phase===2?'active-place':undefined}>{i<index||phase>=2?fmt(f.product):'·'}</td><td className={i===index&&phase===3?'active-place':undefined}>{i<index||phase>=3?fmt(f.rest):'·'}</td></tr>)}</tbody></table></div><p key={step} aria-live="polite">{finished?<strong>Ergebnis: {fmt(quotient)}{rest?' Rest '+fmt(rest):''}. Probe: {fmt(quotient)} · {fmt(w.b)} + {fmt(rest)} = {fmt(w.a)}.</strong>:phase===0?index===0?'Beginne mit der ersten Ziffer '+frame.digit+'.':'Hole die nächste Ziffer '+frame.digit+' herunter: '+fmt(frame.before)+' · 10 + '+frame.digit+' = '+fmt(frame.partial)+'.':phase===1?fmt(w.b)+' passt '+frame.q+'-mal in '+fmt(frame.partial)+'. '+(frame.q===0?(frames.slice(0,index).some(f=>f.q!==0)?'Diese Null gehört in den Quotienten und darf nicht weggelassen werden.':index===count-1?'Der ganzzahlige Quotient ist 0.':'Diese führende Null darf entfallen.'):'Notiere die Quotientenziffer '+frame.q+'.'):phase===2?frame.q+' · '+fmt(w.b)+' = '+fmt(frame.product)+'.':fmt(frame.partial)+' − '+fmt(frame.product)+' = '+fmt(frame.rest)+'. Der Rest ist kleiner als der Divisor.'}</p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Zurück</button><button type="button" className="btn" disabled={finished} onClick={()=>setStep(v=>Math.min(count*4,v+1))}>{['Teilen','Multiplizieren','Abziehen',index===count-1?'Probe':'Ziffer herunterholen'][phase]}</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

const LENGTH_UNITS=['km','m','dm','cm','mm'] as const;
const LENGTH_FACTORS=[1000,10,10,10];
function LengthModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 const match=p.prompt.match(/^Wandle ([\d.,]+) (km|m|dm|cm|mm) in (km|m|dm|cm|mm) um\.$/);
 if(p.topic!=='units'||!match)return null;
 const start=LENGTH_UNITS.findIndex(u=>u===match[2]),end=LENGTH_UNITS.findIndex(u=>u===match[3]),direction=end>start?1:-1,count=Math.abs(end-start);
 const initial=Number(match[1].replace(/\./g,'').replace(',','.'));
 if(!Number.isFinite(initial)||count===0)return null;
 const values=[initial];for(let i=0;i<count;i++){const pos=start+i*direction,f=LENGTH_FACTORS[Math.min(pos,pos+direction)];values.push(direction===1?values[i]*f:values[i]/f);}
 const fmt=(n:number)=>n.toLocaleString('de-DE',{maximumFractionDigits:12});
 const pos=start+step*direction;
 return <div className="topic-lab"><h4>Längeneinheiten: Umrechnungsweg</h4><p>Die Länge bleibt gleich. Nur Maßzahl und Einheit ändern sich.</p><div className="algorithm-scroll"><table className="algorithm-table"><thead><tr>{LENGTH_UNITS.map((u,i)=><th key={u} className={i===pos?'active-place':undefined}>{u}</th>)}</tr></thead><tbody><tr>{LENGTH_UNITS.map((u,i)=>{const j=(i-start)*direction;return <td key={u} className={i===pos?'active-place':undefined}>{j>=0&&j<=step?fmt(values[j]):'–'}</td>;})}</tr></tbody></table></div><p>km ↔ m: Faktor 1.000 · m ↔ dm ↔ cm ↔ mm: jeweils Faktor 10.</p><p key={step} aria-live="polite"><strong>{step===0?fmt(initial)+' '+LENGTH_UNITS[start]:fmt(values[step-1])+' '+LENGTH_UNITS[pos-direction]+' '+(direction===1?'·':':')+' '+fmt(LENGTH_FACTORS[Math.min(pos,pos-direction)])+' = '+fmt(values[step])+' '+LENGTH_UNITS[pos]}</strong></p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Zurück</button><button type="button" className="btn" disabled={step===count} onClick={()=>setStep(v=>Math.min(count,v+1))}>Nächste Einheit</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div>{step===count&&<p><strong>Ergebnis: {fmt(values[count])} {LENGTH_UNITS[end]}</strong></p>}</div>;
}

const MASS_UNITS=['t','kg','g','mg'] as const;
const MASS_FACTORS=[1000,1000,1000];
function MassModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 const match=p.prompt.match(/^Wandle ([\d.,]+) (t|kg|g|mg) in (t|kg|g|mg) um\.$/);
 if(p.topic!=='units'||!match)return null;
 const start=MASS_UNITS.findIndex(u=>u===match[2]),end=MASS_UNITS.findIndex(u=>u===match[3]),direction=end>start?1:-1,count=Math.abs(end-start);
 const initial=Number(match[1].replace(/\./g,'').replace(',','.'));
 if(!Number.isFinite(initial)||count===0)return null;
 const values=[initial];for(let i=0;i<count;i++){const pos=start+i*direction,f=MASS_FACTORS[Math.min(pos,pos+direction)];values.push(direction===1?values[i]*f:values[i]/f);}
 const fmt=(n:number)=>n.toLocaleString('de-DE',{maximumFractionDigits:12});
 const pos=start+step*direction;
 return <div className="topic-lab"><h4>Masseneinheiten: Umrechnungsweg</h4><p>Die Masse bleibt gleich. Nur Maßzahl und Einheit ändern sich.</p><div className="algorithm-scroll"><table className="algorithm-table"><thead><tr>{MASS_UNITS.map((u,i)=><th key={u} className={i===pos?'active-place':undefined}>{u}</th>)}</tr></thead><tbody><tr>{MASS_UNITS.map((u,i)=>{const j=(i-start)*direction;return <td key={u} className={i===pos?'active-place':undefined}>{j>=0&&j<=step?fmt(values[j]):'–'}</td>;})}</tr></tbody></table></div><p>t ↔ kg ↔ g ↔ mg: jeweils Faktor 1.000.</p><svg viewBox="0 0 300 110" role="img" aria-label="Waage im Gleichgewicht: beide Angaben bezeichnen dieselbe Masse"><path d="M150 28V92 M120 92H180 M45 40H255 M65 40L40 80H90Z M235 40L210 80H260Z" fill="none" stroke="currentColor" strokeWidth="2"/><circle cx="150" cy="40" r="5" fill="currentColor"/><text x="65" y="24" textAnchor="middle" fill="currentColor" fontSize="12">{fmt(initial)} {MASS_UNITS[start]}</text><text x="235" y="24" textAnchor="middle" fill="currentColor" fontSize="12">{fmt(values[step])} {MASS_UNITS[pos]}</text><text x="150" y="105" textAnchor="middle" fill="currentColor" fontSize="10">Gleiche Masse</text></svg><p key={step} aria-live="polite"><strong>{step===0?fmt(initial)+' '+MASS_UNITS[start]:fmt(values[step-1])+' '+MASS_UNITS[pos-direction]+' '+(direction===1?'·':':')+' '+fmt(MASS_FACTORS[Math.min(pos,pos-direction)])+' = '+fmt(values[step])+' '+MASS_UNITS[pos]}</strong></p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Zurück</button><button type="button" className="btn" disabled={step===count} onClick={()=>setStep(v=>Math.min(count,v+1))}>Nächste Einheit</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div>{step===count&&<p><strong>Ergebnis: {fmt(values[count])} {MASS_UNITS[end]}</strong></p>}</div>;
}

function TimeModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 const match=p.prompt.match(/^Wie viele Minuten sind (\d+) h (\d+) min\?$/);
 if(p.topic!=='units'||!match)return null;
 const h=Number(match[1]),m=Number(match[2]);
 if(!Number.isInteger(h)||h<0||h>24||m<0||m>=60)return null;
 const total=h*60+m,fmt=(n:number)=>n.toLocaleString('de-DE'),count=h+1,elapsed=step<=h?step*60:total;
 const angle=elapsed%60*Math.PI/30,ha=elapsed/60*Math.PI/6;
 return <div className="topic-lab"><h4>Zeit umrechnen: Stunden und Minuten</h4><p>Eine Stunde hat 60 Minuten. Wir beginnen bei 12 Uhr, um die verstrichene Zeit zu zeigen.</p><svg viewBox="0 0 300 180" role="img" aria-label={fmt(elapsed)+' Minuten verstrichen'}><circle cx="150" cy="82" r="67" fill="none" stroke="currentColor" strokeWidth="2"/>{Array.from({length:60},(_,i)=>{const a=i*Math.PI/30;return <line key={i} x1={150+Math.sin(a)*61} y1={82-Math.cos(a)*61} x2={150+Math.sin(a)*(i%5===0?53:58)} y2={82-Math.cos(a)*(i%5===0?53:58)} stroke="currentColor"/>;})}{Array.from({length:12},(_,i)=>{const a=i*Math.PI/6;return <text key={i} x={150+Math.sin(a)*44} y={86-Math.cos(a)*44} textAnchor="middle" fill="currentColor" fontSize="11">{i||12}</text>;})}<line x1="150" y1="82" x2={150+Math.sin(ha)*29} y2={82-Math.cos(ha)*29} stroke="currentColor" strokeWidth="5" strokeLinecap="round"/><line x1="150" y1="82" x2={150+Math.sin(angle)*49} y2={82-Math.cos(angle)*49} stroke="#168575" strokeWidth="3" strokeLinecap="round"/><circle cx="150" cy="82" r="4" fill="currentColor"/><text x="150" y="169" textAnchor="middle" fill="currentColor" fontSize="13">{fmt(elapsed)} min vergangen</text></svg><div className="algorithm-scroll"><table className="algorithm-table"><thead><tr>{Array.from({length:h},(_,i)=><th key={i}>{i+1}. h</th>)}<th>Restminuten</th></tr></thead><tbody><tr>{Array.from({length:h},(_,i)=><td key={i} className={step===i+1?'active-place':undefined}>{step>i?'60':'·'}</td>)}<td className={step===count?'active-place':undefined}>{step===count?m:'·'}</td></tr></tbody></table></div><p aria-live="polite" key={step}>{step===0?'Starte bei 0 Minuten.':step<=h?step+' · 60 = '+fmt(elapsed)+' min':h+' · 60 + '+m+' = '+fmt(total)+' min'}</p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Zurück</button><button type="button" className="btn" disabled={step===count} onClick={()=>setStep(v=>Math.min(count,v+1))}>{step<h?'Eine Stunde hinzufügen':'Restminuten hinzufügen'}</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div><p>Merke: 1 h = 60 min, 1 min = 60 s, 1 Tag = 24 h.</p></div>;
}

function GeometryModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 const shape=p.shape;
 if(!shape)return null;
 const a=shape.a,b=shape.b??0;
 const mode=p.title==='Umfang'?'perimeter':p.title==='Flächeninhalt'?'area':shape.kind==='angle'?'angle':p.title==='Koordinaten lesen'?'grid':p.title==='Symmetrieachsen'?'symmetry':'';
 if(!mode||!Number.isFinite(a)||a<=0)return null;
 const count=mode==='perimeter'?4:mode==='area'?2:mode==='symmetry'?4:2;
 const scale=mode==='area'||mode==='perimeter'?Math.min(220/a,110/Math.max(1,b)):1,w=a*scale,h=b*scale;
 const rad=a*Math.PI/180,ex=150+100*Math.cos(rad),ey=130-100*Math.sin(rad);
 const edges=[[40,30,40+w,30],[40+w,30,40+w,30+h],[40+w,30+h,40,30+h],[40,30+h,40,30]];
 const axes=[[150,20,150,140],[90,80,210,80],[90,20,210,140],[90,140,210,20]];
 const explanation=mode==='perimeter'?step===0?'Der Umfang ist die Länge des gesamten Randes.':step===4?'U = 2 · ('+a+' + '+b+') = '+2*(a+b)+' cm.':'Addiere die nächste Seite: '+(step%2?a:b)+' cm.':mode==='area'?step===0?'Wir zählen Einheitsquadrate.':step===1?'Jede Reihe enthält '+a+' Quadrate.':'A = '+a+' · '+b+' = '+a*b+' cm².':mode==='angle'?step===0?'Der Winkel beginnt am waagerechten Schenkel.':step===1?'Vergleiche den Winkel mit 90°.':a+'°: '+String(p.answer):mode==='grid'?step===0?'Beginne am Ursprung.':step===1?'Gehe '+a+' Einheiten nach rechts.':'Gehe '+b+' Einheiten nach oben: P('+a+'|'+b+').':step===0?'Eine Spiegelachse teilt die Figur in spiegelgleiche Hälften.':step+' von 4 Spiegelachsen sichtbar.';
 return <div className="topic-lab"><h4>Geometrie Schritt für Schritt</h4><svg viewBox="0 0 300 180" role="img" aria-label={explanation}>
 {(mode==='area'||mode==='perimeter')&&<><rect x="40" y="30" width={w} height={h} fill={mode==='area'&&step>0?'#168575':'none'} fillOpacity=".18" stroke="currentColor"/>{mode==='area'&&step>0&&Number.isInteger(a)&&Number.isInteger(b)&&a<=30&&b<=30&&<>{Array.from({length:a-1},(_,i)=><line key={'x'+i} x1={40+(i+1)*scale} x2={40+(i+1)*scale} y1="30" y2={30+h} stroke="currentColor" opacity=".5"/>)}{Array.from({length:b-1},(_,i)=><line key={'y'+i} x1="40" x2={40+w} y1={30+(i+1)*scale} y2={30+(i+1)*scale} stroke="currentColor" opacity=".5"/>)}</>}{mode==='perimeter'&&edges.slice(0,step).map((e,i)=><line key={i} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} stroke="#168575" strokeWidth="4"/>)}<text x={40+w/2} y="22" textAnchor="middle" fill="currentColor">{a} cm</text><text x="35" y={35+h/2} textAnchor="end" fill="currentColor" fontSize="11">{b} cm</text></>}
 {mode==='angle'&&<><path d="M150 130H250" stroke="currentColor" strokeWidth="2"/>{step>0&&<><path d="M150 130V30" stroke="currentColor" strokeDasharray="4 4"/><line x1="150" y1="130" x2={ex} y2={ey} stroke="#168575" strokeWidth="3"/><path d={'M180 130 A30 30 0 0 0 '+(150+30*Math.cos(rad))+' '+(130-30*Math.sin(rad))} fill="none" stroke="#168575" strokeWidth="2"/></>}<text x="150" y="155" fill="currentColor">{step>0?a+'°':''}</text></>}
 {mode==='grid'&&<>{Array.from({length:10},(_,i)=><g key={i}><path d={'M'+(40+i*15)+' 15V150 M40 '+(150-i*15)+'H175'} stroke="currentColor" opacity=".2"/><text x={40+i*15} y="164" fontSize="9" textAnchor="middle" fill="currentColor">{i}</text><text x="30" y={153-i*15} fontSize="9" textAnchor="end" fill="currentColor">{i}</text></g>)}<path d="M40 15V150H180" fill="none" stroke="currentColor"/>{step>0&&<path d={'M40 150H'+(40+a*15)} stroke="#168575" strokeWidth="3"/>}{step>1&&<><path d={'M'+(40+a*15)+' 150V'+(150-b*15)} stroke="#168575" strokeWidth="3"/><circle cx={40+a*15} cy={150-b*15} r="4" fill="#168575"/></>}</>}
 {mode==='symmetry'&&<><rect x="90" y="20" width="120" height="120" fill="none" stroke="currentColor" strokeWidth="2"/>{axes.slice(0,step).map((e,i)=><line key={i} x1={e[0]} y1={e[1]} x2={e[2]} y2={e[3]} stroke="#168575" strokeWidth="2" strokeDasharray="5 3"/>)}</>}
 </svg><p key={step} aria-live="polite">{explanation}</p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Zurück</button><button type="button" className="btn" disabled={step===count} onClick={()=>setStep(v=>Math.min(count,v+1))}>Nächster Schritt</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

function FractionModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 if(p.topic!=='fractions')return null;
 const matches=Array.from(p.prompt.matchAll(/(\d+)\/(\d+)/g));
 const first=p.shape?.kind==='fraction'?[p.shape.a,p.shape.b??0]:matches[0]?[Number(matches[0][1]),Number(matches[0][2])]:null;
 if(!first)return null;
 const [n,d]=first;
 const factor=Number(p.prompt.match(/(?:mit|durch) (\d+)/)?.[1]??0);
 const second=matches[1]?[Number(matches[1][1]),Number(matches[1][2])]:p.title==='Erweitern'&&factor?[n*factor,d*factor]:p.title==='Kürzen'&&factor?[n/factor,d/factor]:null;
 const arithmetic=p.title==='Brüche addieren'||p.title==='Brüche subtrahieren';
 const result=arithmetic&&second&&second[1]===d?[n+(p.title==='Brüche addieren'?1:-1)*second[0],d]:null;
 const valid=(v:number[])=>Number.isInteger(v[0])&&Number.isInteger(v[1])&&v[1]>0&&v[1]<=120&&v[0]>=0&&v[0]<=3*v[1];
 if(!valid(first)||second&&!valid(second)||result&&!valid(result))return null;
 const rows=[first,...(second?[second]:[]),...(result?[result]:[])],count=Math.max(2,rows.length),wholeCount=Math.max(1,...rows.map(([num,den])=>Math.ceil(num/den)));
 return <div className="topic-lab"><h4>Brüche mit gleich großen Teilen verstehen</h4><svg viewBox="0 0 300 180" role="img" aria-label="Bruchstreifen mit gleich großen Teilen">{rows.slice(0,Math.max(1,step)).map(([num,den],j)=><g key={j}><text x="8" y={32+j*52} fill="currentColor" fontSize="12">{step===0?'?':num+'/'+den}</text>{Array.from({length:den*wholeCount},(_,i)=><rect key={i} x={55+i*230/(den*wholeCount)} y={12+j*52} width={230/(den*wholeCount)} height="32" fill={step>0&&i<num?'#168575':'none'} fillOpacity=".65" stroke="currentColor" strokeWidth=".7"/>)}{Array.from({length:wholeCount},(_,i)=><rect key={i} x={55+i*230/wholeCount} y={12+j*52} width={230/wholeCount} height="32" fill="none" stroke="currentColor" strokeWidth="1.8"/>)}</g>)}</svg><p key={step} aria-live="polite">{step===0?'Der Nenner gibt an, in wie viele gleich große Teile das Ganze zerlegt wird: '+d+'.':step===1?'Der Zähler gibt an, wie viele Teile ausgewählt werden: '+n+'.':p.solution[Math.min(step-2,p.solution.length-1)]??'Vergleiche die eingefärbten Anteile.'}</p>{step===count&&p.solution.map((line,i)=><p key={i}>{line}</p>)}<div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Zurück</button><button type="button" className="btn" disabled={step===count} onClick={()=>setStep(v=>Math.min(count,v+1))}>Nächster Schritt</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

function RoundingModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 if(p.topic!=='round'||p.n===undefined||p.place===undefined||!Number.isSafeInteger(p.n)||p.n<0||!Number.isInteger(p.place)||p.place<1||p.place>9)return null;
 const n=p.n,unit=10**p.place,lo=Math.floor(n/unit)*unit,hi=lo+unit,mid=lo+unit/2,answer=n<mid?lo:hi,check=Math.floor(n/(unit/10))%10;
 const fmt=(v:number)=>v.toLocaleString('de-DE'),x=25+250*(n-lo)/unit;
 const digits=String(n).padStart(Math.max(p.place+1,String(answer).length),'0').split('');
 const target=digits.length-1-p.place;
 const explanation=['Bestimme die Rundungsstelle: '+fmt(unit)+'.','Die Prüfziffer direkt rechts daneben ist '+check+'.',(n===lo?'Die Zahl ist bereits ein Vielfaches der Rundungseinheit und bleibt unverändert.':'Die Zahl liegt '+(n===mid?'genau in der Mitte. Ab der Mitte wird aufgerundet.':n<mid?'unterhalb der Mitte. Wir runden ab.':'oberhalb der Mitte. Wir runden auf.')),'Ergebnis: '+fmt(n)+' ≈ '+fmt(answer)+'.'][step];
 return <div className="topic-lab"><h4>Runden am Zahlenstrahl</h4><div className="algorithm-scroll"><table className="algorithm-table"><tbody><tr><th scope="row">Ausgangszahl</th>{digits.map((d,i)=><td key={i} className={i===target||step>0&&i===target+1?'active-place':undefined}>{d}</td>)}</tr>{step===3&&<tr><th scope="row">Gerundet</th>{String(answer).padStart(digits.length,'0').split('').map((d,i)=><td key={i} className={d!==digits[i]?'active-place':undefined}>{d}</td>)}</tr>}</tbody></table></div><svg viewBox="0 0 300 130" role="img" aria-label={explanation}><path d="M25 65H275" stroke="currentColor" strokeWidth="2"/>{[25,150,275].map((v,i)=><g key={i}><path d={'M'+v+' 57V73'} stroke="currentColor"/><text x={v} y="89" textAnchor={i===0?'start':i===2?'end':'middle'} fontSize="10" fill="currentColor">{fmt([lo,mid,hi][i])}</text></g>)}{step>=1&&<><circle cx={x} cy="65" r="5" fill="#168575"/><text x={Math.max(35,Math.min(265,x))} y="42" textAnchor="middle" fontSize="11" fill="currentColor">{fmt(n)}</text></>}{step>=2&&n!==answer&&<path d={'M'+x+' 60 Q'+((x+(answer===lo?25:275))/2)+' 5 '+(answer===lo?25:275)+' 55'} stroke="#168575" strokeWidth="2" fill="none"/>}{step===3&&<text x="150" y="115" textAnchor="middle" fill="currentColor" fontSize="12">{fmt(answer)}</text>}</svg><p key={step} aria-live="polite">{explanation}</p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>Math.max(0,v-1))}>Zurück</button><button type="button" className="btn" disabled={step===3} onClick={()=>setStep(v=>Math.min(3,v+1))}>Nächster Schritt</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

function AreaUnitModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 const match=p.prompt.match(/^Wie viele Quadratzentimeter sind (\d+) dm²\?$/);
 if(p.topic!=='units'||!match)return null;
 const n=Number(match[1]);
 return <div className="topic-lab"><h4>Flächeneinheiten: aus einem Quadrat werden 100</h4><svg viewBox="0 0 300 180" role="img" aria-label="Ein Quadratdezimeter mit zehn Reihen zu zehn Quadratzentimetern"><rect x="75" y="20" width="140" height="140" fill="none" stroke="currentColor" strokeWidth="2"/>{Array.from({length:100},(_,i)=><rect key={i} x={75+i%10*14} y={20+Math.floor(i/10)*14} width="14" height="14" fill={step>=2||step===1&&i<10?'#168575':'none'} fillOpacity=".55" stroke={step>0?'currentColor':'none'} strokeWidth=".5"/>)}<text x="145" y="14" textAnchor="middle" fill="currentColor" fontSize="12">10 cm</text><text x="65" y="90" textAnchor="middle" transform="rotate(-90 65 90)" fill="currentColor" fontSize="12">10 cm</text></svg><p key={step} aria-live="polite">{['1 dm = 10 cm. Das Quadrat ist in beiden Richtungen 10 cm groß.','Eine Reihe enthält 10 Quadrate mit je 1 cm².','10 Reihen mit je 10 Quadraten ergeben 100 cm².','Jetzt multipliziere: '+n+' · 100 = '+n*100+' cm².'][step]}</p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>v-1)}>Zurück</button><button type="button" className="btn" disabled={step===3} onClick={()=>setStep(v=>v+1)}>Nächster Schritt</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

function MoneyModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 const m=p.prompt.match(/^Wandle ([\d.,]+) (€|ct) in (€|ct) um\.$/);
 if(p.topic!=='units'||!m||m[2]===m[3])return null;
 const n=Number(m[1].replaceAll('.','').replace(',','.')),cents=Math.round(m[2]==='€'?n*100:n);
 if(!Number.isSafeInteger(cents)||cents<0)return null;
 const euros=Math.floor(cents/100),rest=cents%100,fmt=(v:number)=>v.toLocaleString('de-DE',{maximumFractionDigits:2});
 const coins=[50,20,10,5,2,1].flatMap((v,i,all)=>{const remaining=all.slice(0,i).reduce((a,k)=>a%k,rest);return Array(Math.floor(remaining/v)).fill(v) as number[];});
 return <div className="topic-lab"><h4>Geld umrechnen: Euro und Cent</h4><svg viewBox="0 0 300 145" role="img" aria-label="Euro und Cent als Münzgruppen"><g><circle cx="48" cy="48" r="30" fill="#d9b45c" stroke="currentColor"/><circle cx="48" cy="48" r="21" fill="#eee2b8"/><text x="48" y="53" textAnchor="middle" fill="#302b20" fontSize="16">1 €</text><text x="90" y="52" fill="currentColor" fontSize="14">= 100 ct</text></g>{step>=1&&<g><text x="12" y="98" fill="currentColor" fontSize="13">{euros} €</text>{coins.map((v,i)=><g key={i}><circle cx={72+i*35} cy="112" r="15" fill="#d6a86a" stroke="currentColor"/><text x={72+i*35} y="116" textAnchor="middle" fill="#302b20" fontSize="10">{v} ct</text></g>)}</g>}</svg><p key={step} aria-live="polite">{['Ein Euro entspricht genau 100 Cent.',euros+' ganze Euro und '+rest+' Cent ergeben '+fmt(cents)+' Cent.',m[2]==='€'?fmt(n)+' · 100 = '+fmt(cents)+' ct.':fmt(n)+' : 100 = '+fmt(cents/100)+' €.'][step]}</p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>v-1)}>Zurück</button><button type="button" className="btn" disabled={step===2} onClick={()=>setStep(v=>v+1)}>Nächster Schritt</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

function SizeCompareModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 const m=p.prompt.match(/^(?:Welches Zeichen passt\? )?(\d+) m … (\d+) cm$/);
 if(p.topic!=='units'||!m)return null;
 const a=Number(m[1]),b=Number(m[2]),cm=a*100,max=Math.max(cm,b),sign=cm<b?'<':cm>b?'>':'=';
 if(max<=0)return null;
 return <div className="topic-lab"><h4>Größen vergleichen: gleiche Einheit, gleicher Maßstab</h4><svg viewBox="0 0 320 150" role="img" aria-label="Zwei Längenbalken mit gemeinsamem Nullpunkt und Maßstab"><text x="15" y="18" fill="currentColor" fontSize="13">{a} m {step>=1?'= '+cm+' cm':''}</text><rect x="15" y="25" width={280*cm/max} height="28" rx="3" fill="#397fba"/><text x="15" y="77" fill="currentColor" fontSize="13">{b} cm</text><rect x="15" y="84" width={280*b/max} height="28" rx="3" fill="#168575"/>{step>=2&&<><path d={'M'+(15+280*Math.min(cm,b)/max)+' 25V120'} stroke="currentColor" strokeDasharray="4 3"/><text x="15" y="140" fill="currentColor" fontSize="12">Unterschied: {Math.abs(cm-b)} cm</text></>}</svg><p key={step} aria-live="polite">{['Beide Balken beginnen am gleichen Punkt. Ihre Längen sind maßstabsgetreu.','Rechne Meter in Zentimeter um: '+a+' · 100 = '+cm+' cm.','Vergleiche die Zahlen in derselben Einheit: '+cm+' cm '+sign+' '+b+' cm.','Ergebnis: '+a+' m '+sign+' '+b+' cm.'][step]}</p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>v-1)}>Zurück</button><button type="button" className="btn" disabled={step===3} onClick={()=>setStep(v=>v+1)}>Nächster Schritt</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

function CuboidVolumeModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 if(p.title!=='Quader: Volumen'||p.shape?.kind!=='cuboid')return null;
 const {a,b,c}=p.shape;
 if(!b||!c||![a,b,c].every(v=>Number.isInteger(v)&&v>0&&v<=20))return null;
 const scale=Math.min(24,240/(a+b),150/(c+(a+b)*.35)),layers=Math.min(step,c);
 const point=(x:number,y:number,z:number)=>[150+(x-y)*scale,175-(x+y)*scale*.35-z*scale].join(',');
 const poly=(pts:number[][])=>pts.map(v=>point(v[0],v[1],v[2])).join(' ');
 return <div className="topic-lab"><h4>Volumen: Einheitswürfel schichtweise zählen</h4><svg viewBox="0 0 300 190" role="img" aria-label={layers+' von '+c+' Schichten mit jeweils '+a*b+' Einheitswürfeln'}>{Array.from({length:layers},(_,z)=><g key={z}>{Array.from({length:a*b},(_,i)=>{const x=a-1-i%a,y=b-1-Math.floor(i/a);return <g key={i}><polygon points={poly([[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]])} fill="#b4ded4" stroke="#326b65" strokeWidth=".7"/><polygon points={poly([[x,y,z],[x+1,y,z],[x+1,y,z+1],[x,y,z+1]])} fill="#70b5a5" stroke="#326b65" strokeWidth=".7"/><polygon points={poly([[x,y,z],[x,y+1,z],[x,y+1,z+1],[x,y,z+1]])} fill="#479887" stroke="#326b65" strokeWidth=".7"/></g>})}</g>)}{layers===0&&<polygon points={poly([[0,0,0],[a,0,0],[a,b,0],[0,b,0]])} fill="none" stroke="currentColor" strokeDasharray="4 3"/>}</svg><p aria-live="polite">{step===0?'Grundfläche: '+a+' · '+b+' = '+a*b+' Einheitsquadrate.':layers+' Schichten mit je '+a*b+' Würfeln: '+layers*a*b+' cm³.'}</p>{step===c&&<p><strong>V = {a} · {b} · {c} = {a*b*c} cm³.</strong></p>}<div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>v-1)}>Schicht entfernen</button><button type="button" className="btn" disabled={step===c} onClick={()=>setStep(v=>v+1)}>Schicht hinzufügen</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

function CuboidSurfaceModel({p}:{p:Problem}){
 const [step,setStep]=useState(0);
 if(p.title!=='Quader: Oberfläche'||p.shape?.kind!=='cuboid')return null;
 const {a,b,c}=p.shape;
 if(!b||!c||![a,b,c].every(v=>Number.isFinite(v)&&v>0))return null;
 const scale=Math.min(270/(2*a+2*c),150/(b+2*c)),x=15+c*scale,y=15+c*scale;
 const faces=[{x,y,w:a,h:b,label:'Vorne',area:a*b},{x:x+(a+c)*scale,y,w:a,h:b,label:'Hinten',area:a*b},{x,y:y-c*scale,w:a,h:c,label:'Oben',area:a*c},{x,y:y+b*scale,w:a,h:c,label:'Unten',area:a*c},{x:x-c*scale,y,w:c,h:b,label:'Links',area:b*c},{x:x+a*scale,y,w:c,h:b,label:'Rechts',area:b*c}];
 const total=faces.slice(0,step).reduce((sum,f)=>sum+f.area,0);
 return <div className="topic-lab"><h4>Oberfläche: sechs Rechtecke zählen</h4><svg viewBox="0 0 300 180" role="img" aria-label="Quadernetz mit sechs Rechtecken und drei gleich großen Flächenpaaren">{faces.map((f,i)=><g key={i}><rect x={f.x} y={f.y} width={f.w*scale} height={f.h*scale} fill={i<step?['#397fba','#168575','#b77928'][Math.floor(i/2)]:'none'} fillOpacity=".45" stroke="currentColor" strokeWidth={i===step-1?2:1}/><text x={f.x+f.w*scale/2} y={f.y+f.h*scale/2} textAnchor="middle" dominantBaseline="middle" fontSize={Math.min(11,f.w*scale/5,f.h*scale/2)} fill="currentColor">{i<step?f.area+' cm²':f.label}</text></g>)}</svg><p aria-live="polite">{step===0?'Ein geschlossener Quader hat sechs Rechtecke. Gegenüberliegende Flächen sind gleich groß.':faces[step-1].label+': '+faces[step-1].w+' · '+faces[step-1].h+' = '+faces[step-1].area+' cm². Bisher: '+total+' cm².'}</p>{step===6&&<p><strong>O = 2 · ({a*b} + {a*c} + {b*c}) = {total} cm².</strong></p>}<div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>setStep(v=>v-1)}>Zurück</button><button type="button" className="btn" disabled={step===6} onClick={()=>setStep(v=>v+1)}>Nächste Fläche</button><button type="button" className="btn ghost" onClick={()=>setStep(0)}>Neu starten</button></div></div>;
}

function CubeNetModel({p}:{p:Problem}){
 const [fold,setFold]=useState(0),[valid,setValid]=useState(true);
 if(p.shape?.kind!=='net')return null;
 const cells=valid?[[1,1],[0,1],[2,1],[3,1],[1,0],[1,2]]:[[0,1],[1,1],[2,1],[3,1],[4,1],[1,0]];
 const t=fold*Math.PI/180,project=(x:number,y:number,z:number)=>[150+35*(x-.35*z),95+35*(y-.55*z)].join(',');
 const faces=valid?[
 [[0,0,0],[1,0,0],[1,1,0],[0,1,0]],
 [[0,0,0],[-Math.cos(t),0,Math.sin(t)],[-Math.cos(t),1,Math.sin(t)],[0,1,0]],
 [[1,0,0],[1+Math.cos(t),0,Math.sin(t)],[1+Math.cos(t),1,Math.sin(t)],[1,1,0]],
 [[1+Math.cos(t),0,Math.sin(t)],[1+Math.cos(t)+Math.cos(2*t),0,Math.sin(t)+Math.sin(2*t)],[1+Math.cos(t)+Math.cos(2*t),1,Math.sin(t)+Math.sin(2*t)],[1+Math.cos(t),1,Math.sin(t)]],
 [[0,0,0],[1,0,0],[1,-Math.cos(t),Math.sin(t)],[0,-Math.cos(t),Math.sin(t)]],
 [[0,1,0],[1,1,0],[1,1+Math.cos(t),Math.sin(t)],[0,1+Math.cos(t),Math.sin(t)]]
 ]:[];
 return <div className="topic-lab"><h4>Würfelnetz untersuchen</h4><div className="guided-actions"><button type="button" className="btn ghost" aria-pressed={valid} onClick={()=>{setValid(true);setFold(0)}}>Gültiges Netz</button><button type="button" className="btn ghost" aria-pressed={!valid} onClick={()=>{setValid(false);setFold(0)}}>Ungültiges Beispiel</button></div><svg viewBox="0 0 300 200" role="img" aria-label={valid?'Sechs Würfelflächen beim Falten':'Fünf Quadrate in einer Reihe, kein Würfelnetz'}>{valid?faces.map((f,i)=><polygon key={i} points={f.map(v=>project(v[0],v[1],v[2])).join(' ')} fill={['#397fba','#168575','#b77928','#8664ad','#d38b46','#538bba'][i]} fillOpacity=".45" stroke="currentColor" strokeWidth="1.5"/>):cells.map(([x,y],i)=><rect key={i} x={45+x*40} y={35+y*40} width="40" height="40" fill="#b77928" fillOpacity=".25" stroke="currentColor"/>)}</svg>{valid?<><label>Faltwinkel: {fold}°<input type="range" min="0" max="90" step="1" value={fold} onChange={e=>setFold(Number(e.target.value))}/></label><div className="guided-actions"><button type="button" className="btn ghost" onClick={()=>setFold(0)}>Entfalten</button><button type="button" className="btn" onClick={()=>setFold(90)}>Zusammenfalten</button></div><p aria-live="polite">{fold===90?'Alle sechs Flächen schließen den Würfel.': 'Die Seitenflächen drehen sich um ihre gemeinsamen Kanten. Die sechste Fläche schließt den Würfel.'}</p></>:<p>Fünf Quadrate in einer geraden Reihe sind zu viel: Beim Falten würden sich die erste und fünfte Fläche überdecken. Sechs Quadrate allein reichen also nicht.</p>}</div>;
}

const cubeNets:number[][][]=[[[0,0],[0,1],[1,1],[1,2],[1,3],[2,2]],[[0,1],[1,0],[1,1],[1,2],[1,3],[2,2]],[[0,0],[0,1],[1,1],[1,2],[1,3],[2,1]],[[0,0],[0,1],[1,1],[1,2],[2,1],[3,1]],[[0,1],[1,0],[1,1],[1,2],[1,3],[2,1]],[[0,0],[0,1],[1,1],[2,1],[2,2],[3,1]],[[0,0],[0,1],[0,2],[1,1],[2,1],[3,1]],[[0,0],[0,1],[1,1],[1,2],[2,2],[2,3]],[[0,0],[0,1],[1,1],[1,2],[1,3],[2,3]],[[0,0],[0,1],[0,2],[1,2],[1,3],[1,4]],[[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]]];
function CubeNetGallery(){
 const [selected,setSelected]=useState(0),[angle,setAngle]=useState(0),[playing,setPlaying]=useState(false),[speed,setSpeed]=useState(1);
 useEffect(()=>{if(!playing)return;const timer=window.setInterval(()=>setAngle(v=>Math.min(90,v+speed)),35);return ()=>window.clearInterval(timer);},[playing,speed]);
 useEffect(()=>{if(angle===90)setPlaying(false);},[angle]);
 type V=[number,number,number];
 const add=(a:V,b:V):V=>[a[0]+b[0],a[1]+b[1],a[2]+b[2]],mul=(a:V,k:number):V=>[a[0]*k,a[1]*k,a[2]*k];
 const cells=cubeNets[selected],t=angle*Math.PI/180,C=Math.cos(t),S=Math.sin(t);
 type Face={o:V;u:V;v:V;n:V};
 const placed=new Map<string,Face>(),root=cells[0],queue=[root];
 placed.set(root.join(','),{o:[0,0,0],u:[1,0,0],v:[0,1,0],n:[0,0,1]});
 while(queue.length){const [x,y]=queue.shift()!,f=placed.get(x+','+y)!;
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const next=[x+dx,y+dy],key=next.join(',');if(placed.has(key)||!cells.some(p=>p[0]===next[0]&&p[1]===next[1]))continue;
 let g:Face;
 if(dx===1){const u=add(mul(f.u,C),mul(f.n,S));g={o:add(f.o,f.u),u,v:f.v,n:add(mul(f.n,C),mul(f.u,-S))};}
 else if(dx===-1){const u=add(mul(f.u,C),mul(f.n,-S));g={o:add(f.o,mul(u,-1)),u,v:f.v,n:add(mul(f.n,C),mul(f.u,S))};}
 else if(dy===1){const v=add(mul(f.v,C),mul(f.n,S));g={o:add(f.o,f.v),u:f.u,v,n:add(mul(f.n,C),mul(f.v,-S))};}
 else {const v=add(mul(f.v,C),mul(f.n,-S));g={o:add(f.o,mul(v,-1)),u:f.u,v,n:add(mul(f.n,C),mul(f.v,S))};}
 placed.set(key,g);queue.push(next);
 }}
 const polygons=cells.map((p,i)=>{const f=placed.get(p.join(','))!;const points=[f.o,add(f.o,f.u),add(add(f.o,f.u),f.v),add(f.o,f.v)];return {i,points:points.map(([x,y,z])=>[x-.4*z,y-.6*z]),depth:points.reduce((s,p)=>s+p[2],0)/4};}).sort((a,b)=>a.depth-b.depth);
 const xs=polygons.flatMap(p=>p.points.map(v=>v[0])),ys=polygons.flatMap(p=>p.points.map(v=>v[1])),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
 return <section className="topic-lab"><h4>Alle elf Würfelnetze falten</h4><p>Drehungen und Spiegelungen zählen nicht als neue Netze.</p><div className="guided-actions">{cubeNets.map((_,i)=><button type="button" className="btn ghost" key={i} aria-pressed={selected===i} onClick={()=>{setPlaying(false);setSelected(i);setAngle(0)}}>Netz {i+1}</button>)}</div><svg viewBox="0 0 300 230" role="img" aria-label={'Würfelnetz '+(selected+1)+', Faltwinkel '+angle+' Grad'}>{polygons.map(p=><polygon key={p.i} points={p.points.map(([x,y])=>[150+(x-cx)*32,115+(y-cy)*32].join(',')).join(' ')} fill={['#397fba','#168575','#b77928','#8664ad','#d38b46','#538bba'][p.i]} fillOpacity=".55" stroke="currentColor" strokeWidth="1.5"/>)}</svg><label>Faltwinkel: {angle}°<input type="range" min="0" max="90" value={angle} onChange={e=>{setPlaying(false);setAngle(Number(e.target.value))}}/></label><div className="guided-actions"><button type="button" className="btn ghost" onClick={()=>{setPlaying(false);setAngle(0)}}>Entfalten</button><button type="button" className="btn" onClick={()=>{setPlaying(false);setAngle(90)}}>Zusammenfalten</button></div><div className="guided-actions"><button type="button" className="btn" onClick={()=>{if(playing){setPlaying(false);return;}if(angle===90)setAngle(0);setPlaying(true)}}>{playing?'Pause':angle===90?'Wiederholen':angle===0?'Animation starten':'Fortsetzen'}</button><label>Geschwindigkeit <select value={speed} onChange={e=>setSpeed(Number(e.target.value))}><option value={0.5}>Langsam</option><option value={1}>Normal</option><option value={2}>Schnell</option></select></label></div><p>Netz {selected+1} von 11. {angle===90?'Die sechs Flächen bilden einen Würfel.':'Beobachte die Drehung um die gemeinsamen Kanten.'}</p></section>;
}
function ObliqueDrawingModel({p}:{p:Problem}){
 const [step,setStep]=useState(0),[playing,setPlaying]=useState(false);
 useEffect(()=>{if(!playing)return;const id=window.setInterval(()=>setStep(v=>Math.min(5,v+1)),1600);return ()=>window.clearInterval(id)},[playing]);
 useEffect(()=>{if(step===5)setPlaying(false)},[step]);
 if(p.shape?.kind!=='cuboid')return null;
 const {a,b,c}=p.shape;if(!b||!c||![a,b,c].every(v=>Number.isFinite(v)&&v>0))return null;
 const k=Math.min(24,240/(a+b*.354),145/(c+b*.354)),x=25,y=175,w=a*k,h=c*k,d=b*k*Math.SQRT1_2/2;
 const A=[x,y],B=[x+w,y],C=[x+w,y-h],D=[x,y-h],E=[x+d,y-d],F=[x+w+d,y-d],G=[x+w+d,y-h-d],H=[x+d,y-h-d];
 const edges=[{a:A,b:B,s:1},{a:B,b:C,s:1},{a:C,b:D,s:1},{a:D,b:A,s:1},{a:B,b:F,s:2},{a:C,b:G,s:2},{a:D,b:H,s:2},{a:F,b:G,s:3},{a:G,b:H,s:3},{a:A,b:E,s:4,hidden:true},{a:E,b:F,s:4,hidden:true},{a:E,b:H,s:4,hidden:true}];
 const explanations=['Beginne mit dem vorderen Rechteck.','Zeichne die Vorderfläche: Länge '+a+' cm, Höhe '+c+' cm.','Zeichne die sichtbaren Tiefenkanten im Winkel von 45°. Verkürze die Tiefe auf '+b/2+' cm.','Verbinde die Endpunkte parallel zu den Vorderkanten.','Ergänze die drei verdeckten Kanten gestrichelt.','Das Schrägbild ist fertig: parallele Kanten bleiben parallel.'];
 return <section className="topic-lab"><h4>Schrägbild eines Quaders zeichnen</h4><svg viewBox="0 0 300 200" role="img" aria-label={'Schrägbild, Schritt '+(step+1)+' von 6'}>{Array.from({length:31},(_,i)=><path key={'v'+i} d={'M'+i*10+' 0V200'} stroke="currentColor" opacity=".09"/>)}{Array.from({length:21},(_,i)=><path key={'h'+i} d={'M0 '+i*10+'H300'} stroke="currentColor" opacity=".09"/>)}{edges.filter(e=>e.s<=step).map((e,i)=><line key={i} x1={e.a[0]} y1={e.a[1]} x2={e.b[0]} y2={e.b[1]} stroke="currentColor" strokeWidth={e.s===step?2.8:1.6} strokeDasharray={e.hidden?'5 4':undefined}/>)}{step>=1&&<><text x={x+w/2} y={y+14} textAnchor="middle" fill="currentColor" fontSize="11">{a} cm</text><text x={x-5} y={y-h/2} textAnchor="end" fill="currentColor" fontSize="10">{c}</text></>}{step>=2&&<text x={x+w+d/2+4} y={y-d/2+10} fill="currentColor" fontSize="10">{b/2} cm</text>}</svg><p aria-live="polite">{explanations[step]}</p><div className="guided-actions"><button type="button" className="btn ghost" disabled={step===0} onClick={()=>{setPlaying(false);setStep(v=>v-1)}}>Zurück</button><button type="button" className="btn" disabled={step===5} onClick={()=>{setPlaying(false);setStep(v=>v+1)}}>Weiterzeichnen</button><button type="button" className="btn ghost" onClick={()=>{if(playing){setPlaying(false);return}if(step===5)setStep(0);setPlaying(true)}}>{playing?'Pause':'Animation starten'}</button><button type="button" className="btn ghost" onClick={()=>{setPlaying(false);setStep(0)}}>Neu starten</button></div></section>;
}

function CubeBuildingLab(){
 const [heights,setHeights]=useState([1,2,0,0,1,0,0,0,0]),[selected,setSelected]=useState(0),[view,setView]=useState('front');
 const [mission,setMission]=useState(0),[feedback,setFeedback]=useState('');
 const missions=[{label:'Leicht: Treppe',target:[1,2,3,0,0,0,0,0,0]},{label:'Mittel: Turmgruppe',target:[1,2,0,2,3,1,0,1,0]},{label:'Knifflig: verdeckte Würfel',target:[3,2,1,2,4,2,1,2,3]}];
 const target=missions[mission].target;
 const check=()=>{const wrong=heights.findIndex((h,i)=>h!==target[i]);setFeedback(wrong<0?'Richtig! Alle neun Stapel stimmen mit dem Bauplan überein.':'Prüfe Zeile '+(Math.floor(wrong/3)+1)+', Spalte '+(wrong%3+1)+': Dort '+(heights[wrong]<target[wrong]?'fehlen Würfel.':'stehen zu viele Würfel.'));};
 const total=heights.reduce((s,v)=>s+v,0),change=(delta:number)=>{setFeedback('');setHeights(old=>old.map((v,i)=>i===selected?Math.max(0,Math.min(4,v+delta)):v));};
 const point=(x:number,y:number,z:number)=>[150+(x-y)*25,170-(x+y)*12-z*25].join(',');
 const poly=(pts:number[][])=>pts.map(v=>point(v[0],v[1],v[2])).join(' ');
 const columns=Array.from({length:9},(_,i)=>({x:i%3,y:Math.floor(i/3),h:heights[i]})).sort((a,b)=>b.x+b.y-a.x-a.y);
 const profile=Array.from({length:3},(_,i)=>Math.max(...Array.from({length:3},(_,j)=>heights[view==='front'?j*3+i:i*3+j])));
 return <section className="topic-lab"><h4>Würfelbauwerkstatt</h4><label>Bauauftrag <select value={mission} onChange={e=>{setMission(Number(e.target.value));setFeedback('');setHeights(Array(9).fill(0));setSelected(0)}}>{missions.map((m,i)=><option key={i} value={i}>{m.label}</option>)}</select></label><p>Baue diesen Zielplan nach:</p><div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:4,maxWidth:180}}>{target.map((h,i)=><span key={i} style={{border:'1px solid currentColor',textAlign:'center',padding:8}}>{h}</span>)}</div><div className="guided-actions"><button type="button" className="btn ghost" onClick={()=>{setHeights(Array(9).fill(0));setFeedback('');setSelected(0)}}>Bauauftrag beginnen</button><button type="button" className="btn" onClick={check}>Bauauftrag prüfen</button></div><p aria-live="polite">{feedback}</p><p>Wähle ein Feld im Bauplan und füge Würfel hinzu oder entferne sie. Die Zahl zeigt die Höhe des Stapels.</p><div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:4,maxWidth:240}}>{heights.map((h,i)=><button type="button" className="btn ghost" key={i} aria-pressed={selected===i} aria-label={'Zeile '+(Math.floor(i/3)+1)+', Spalte '+(i%3+1)+', '+h+' Würfel'} style={{outline:selected===i?'2px solid currentColor':undefined}} onClick={()=>setSelected(i)}>{h}</button>)}</div><div className="guided-actions"><button type="button" className="btn ghost" disabled={heights[selected]===0} onClick={()=>change(-1)}>Würfel entfernen</button><button type="button" className="btn" disabled={heights[selected]===4} onClick={()=>change(1)}>Würfel hinzufügen</button><button type="button" className="btn ghost" onClick={()=>{setHeights(Array(9).fill(0));setFeedback('')}}>Leeren</button></div><svg viewBox="0 0 300 200" role="img" aria-label={'Würfelgebäude aus '+total+' Würfeln'}>{columns.map(({x,y,h})=><g key={x+','+y}><polygon points={poly([[x,y,0],[x+1,y,0],[x+1,y+1,0],[x,y+1,0]])} fill="none" stroke="currentColor" opacity=".35"/>{Array.from({length:h},(_,z)=><g key={z}><polygon points={poly([[x,y,z],[x+1,y,z],[x+1,y,z+1],[x,y,z+1]])} fill="#70b5a5" stroke="#326b65"/><polygon points={poly([[x,y,z],[x,y+1,z],[x,y+1,z+1],[x,y,z+1]])} fill="#479887" stroke="#326b65"/><polygon points={poly([[x,y,z+1],[x+1,y,z+1],[x+1,y+1,z+1],[x,y+1,z+1]])} fill="#b4ded4" stroke="#326b65"/></g>)}</g>)}</svg><p aria-live="polite">Insgesamt: {total} Einheitswürfel. Volumen: {total} cm³ bei 1 cm Kantenlänge.</p><div className="guided-actions">{[['front','Vorderansicht'],['side','Seitenansicht'],['top','Draufsicht']].map(([v,label])=><button type="button" className="btn ghost" key={v} aria-pressed={view===v} onClick={()=>setView(v)}>{label}</button>)}</div><svg viewBox="0 0 180 150" role="img" aria-label={view==='top'?'Draufsicht':view==='front'?'Vorderansicht':'Seitenansicht'}>{view==='top'?heights.map((h,i)=><rect key={i} x={45+i%3*30} y={20+Math.floor(i/3)*30} width="30" height="30" fill={h?'#397fba':'none'} fillOpacity=".45" stroke="currentColor"/>):profile.map((h,i)=><g key={i}>{Array.from({length:4},(_,j)=><rect key={j} x={45+i*30} y={125-(j+1)*25} width="30" height="25" fill={j<h?'#397fba':'none'} fillOpacity=".45" stroke="currentColor"/>)}</g>)}</svg><p>{view==='top'?'Von oben sieht man die belegten Grundfelder, aber nicht die Stapelhöhe.':'In dieser Ansicht zählt pro Spalte der höchste Stapel; dahinterliegende Würfel können verdeckt sein.'}</p></section>;
}

export function GuidedQuestion({p,assisted=false}:{p:Problem;assisted?:boolean}){
 const [answer,setAnswer]=useState(''),[message,setMessage]=useState(''),[hints,setHints]=useState(assisted?1:0),[shown,setShown]=useState(false),[done,setDone]=useState(false);
 const [modelStep,setModelStep]=useState(0);
 const fields=p.fields??['Ergebnis'];
 function check(){if(!isComplete(p,answer)){setMessage('Fülle zuerst alle Felder aus. Bei Dezimalzahlen bitte das Komma verwenden.');return;}const ok=correct(p,answer);setDone(ok);setMessage(specificFeedback(p,answer));}
 return <section className="guided-question"><h3>{assisted?'Gemeinsam lösen':'Jetzt selbst versuchen'}: {p.title}</h3><p>{p.prompt}</p>{p.expression&&<p className="math-expression">{p.expression}</p>}<GuidedVisual p={p}/>{assisted&&p.work?.op==='+'&&<AdditionModel key={p.id} work={p.work}/>}{assisted&&p.work?.op==='−'&&<SubtractionModel key={p.id} work={p.work}/>}{assisted&&p.work&&['·','×','*'].includes(p.work.op)&&<MultiplicationModel key={p.id} work={p.work}/>}{assisted&&p.work?.op===':'&&<DivisionModel key={p.id} work={p.work}/>}{assisted&&p.topic==='units'&&<LengthModel key={p.id} p={p}/>}{assisted&&p.topic==='units'&&<MassModel key={p.id} p={p}/>}{assisted&&p.topic==='units'&&<TimeModel key={p.id} p={p}/>}{assisted&&p.topic==='units'&&<AreaUnitModel key={p.id} p={p}/>}{assisted&&p.topic==='units'&&<MoneyModel key={p.id} p={p}/>}{assisted&&p.topic==='units'&&<SizeCompareModel key={p.id} p={p}/>}{assisted&&(p.topic==='geometry'||p.topic==='measure')&&<GeometryModel key={p.id} p={p}/>}{assisted&&p.topic==='measure'&&<CuboidVolumeModel key={p.id} p={p}/>}{assisted&&p.topic==='measure'&&<CuboidSurfaceModel key={p.id} p={p}/>}{assisted&&p.shape?.kind==='cuboid'&&<ObliqueDrawingModel key={p.id} p={p}/>}{assisted&&(p.shape?.kind==='g-building'||p.title==='Quader: Volumen')&&<CubeBuildingLab key={p.id}/>}{assisted&&p.shape?.kind==='net'&&<><CubeNetModel key={p.id} p={p}/><CubeNetGallery/></>}{assisted&&p.topic==='fractions'&&<FractionModel key={p.id} p={p}/>}{assisted&&p.topic==='round'&&<RoundingModel key={p.id} p={p}/>} {assisted&&p.solution.length>0&&<section aria-label="Musteraufgabe Schritt für Schritt"><h4>So geht es – Musteraufgabe</h4><p>Schritt {modelStep+1} von {p.solution.length}</p><progress value={modelStep+1} max={p.solution.length}/><ol aria-live="polite">{p.solution.slice(0,modelStep+1).map((s,i)=><li key={i} aria-current={i===modelStep?'step':undefined}>{s}</li>)}</ol><div className="guided-actions"><button type="button" className="btn ghost" disabled={modelStep===0} onClick={()=>setModelStep(v=>v-1)}>Zurück</button><button type="button" className="btn" disabled={modelStep>=p.solution.length-1} onClick={()=>setModelStep(v=>v+1)}>Nächster Rechenschritt</button><button type="button" className="btn ghost" onClick={()=>setModelStep(0)}>Wiederholen</button></div></section>}
 <form onSubmit={e=>{e.preventDefault();check();}}>{p.type==='choice'?<fieldset><legend>Wähle deine Antwort</legend>{p.options?.map(v=><label key={v} className="guided-option"><input type="radio" name={p.id} value={v} checked={answer===v} onChange={()=>{setAnswer(v);setDone(false);setMessage('');}}/>{v}</label>)}</fieldset>:<div className="guided-fields">{fields.map((f,i)=><label key={f}>{f}{p.unit?` (${p.unit})`:''}<input aria-label={f} inputMode={p.decimal?'decimal':'numeric'} value={p.fields?(answer.split('|')[i]??''):answer} onChange={e=>{if(p.fields){const values=fields.map((_,j)=>answer.split('|')[j]??'');values[i]=e.target.value;setAnswer(values.join('|'));}else setAnswer(e.target.value);setDone(false);setMessage('');}}/></label>)}</div>}
 <div className="guided-actions"><button className="btn" type="submit">Schritt prüfen</button><button className="btn ghost" type="button" disabled={hints>=p.hints.length||done} onClick={()=>setHints(hints+1)}>Nächste Hilfe</button><button type="button" className="btn ghost" onClick={()=>setShown(true)}>Lösungsweg ansehen</button></div></form>
 {message&&<p role="status" className={done?'feedback success':'feedback hint'}>{message}</p>}{(assisted||hints>0)&&p.hints.slice(0,Math.max(assisted?1:0,hints)).map((h,i)=><p className="hint" key={i}>Marthas Hilfe {i+1}: {h}</p>)}
 {(shown||done)&&<div className="solution"><ol>{p.solution.map((s,i)=><li key={i}>{s}</li>)}</ol><p>{shown?'Mit Musterlösung gearbeitet: Das ist Übung, kein Nachweis für selbstständiges Können.':'Erkläre: Welche Regel hat dir geholfen? Prüfe dein Können anschließend im Tagestraining.'}</p></div>}
 </section>;
}

export function GuidedLesson({topic,step,phase}:{topic:Topic;step:number;phase:number}){
 const inquiry=lessonInquiry(topic,step);
 const [compare,setCompare]=useState(false);
 return <>{phase===0&&<section className="guided-discovery"><h3>Erst vermuten, dann ausprobieren</h3><p>{inquiry.question}</p><label>Meine Vermutung<textarea rows={2} placeholder="Erzähle oder notiere, was du denkst."/></label><button className="btn ghost" onClick={()=>setCompare(true)}>Vermutung vergleichen</button>{compare&&<MarthaGuide message={inquiry.explanation}/>}<p>Beobachte beim Modell: Was ändert sich? Was bleibt gleich?</p><TopicLab topic={topic} step={step}/></section>}
 {phase===2&&<GuidedQuestion key={`${topic}-${step}-together`} p={guidedProblem(topic,step,0)} assisted/>}
 {phase===3&&<GuidedQuestion key={`${topic}-${step}-solo`} p={guidedProblem(topic,step,1)}/>}
 {phase===4&&<section><h3>Erklären und anwenden</h3><p>Erkläre einem anderen Kind die Regel aus diesem Lernschritt. Zeige ein Beispiel und beschreibe einen Fehler, den man dabei vermeiden sollte.</p><label>Meine Begründung<textarea rows={3} placeholder="Ich erkenne … / Ich rechne zuerst … / Ich prüfe mit …"/></label><details><summary>So prüfst du deine Erklärung</summary><ul><li>Ich nenne die passende Regel und erkläre, warum sie hilft.</li><li>Mein Beispiel passt zur Regel und hat richtige Einheiten.</li><li>Ich prüfe das Ergebnis mit einem Bild, einer Umkehraufgabe oder einem Überschlag.</li></ul><p>Offene Begründungen werden nicht automatisch benotet. Vergleiche sie selbst oder besprecht sie im Unterricht.</p></details></section>}</>;
}

export function TeachingTools({topic,step}:{topic:Topic;step:number}){
 const [projector,setProjector]=useState(false),[worksheet,setWorksheet]=useState(false),[solutions,setSolutions]=useState(false);
 return <div className={projector?'teaching-tools projector-on':'teaching-tools'}><div className="guided-actions no-print"><button className="btn ghost" aria-pressed={projector} onClick={()=>setProjector(!projector)}>Unterrichtsansicht: {projector?'an':'aus'}</button><button className="btn ghost" onClick={()=>setWorksheet(!worksheet)}>Arbeitsblatt {worksheet?'schließen':'öffnen'}</button></div>
 {worksheet&&<section className="guided-worksheet"><h2>MatheKompass · Arbeitsblatt</h2><p>{learningGoals[topic].goal}</p><p>Name: ____________________ Datum: ______________</p>{Array.from({length:4},(_,i)=>{const p=guidedProblem(topic,step,i+2);return <article key={p.id}><h3>{i+1}. {p.title}</h3><p>{p.prompt} {p.expression}</p><GuidedVisual p={p}/>{p.type==='choice'&&<ul>{p.options?.map(v=><li key={v}>☐ {v}</li>)}</ul>}<p>Rechenweg und Antwort{p.unit?` (${p.unit})`:''}: __________________________________</p><div className="writing-space"/></article>;})}<article><h3>5. Begründen</h3><p>{lessonInquiry(topic,step).question} Begründe mit einem Beispiel.</p><div className="writing-space"/></article>
 <div className="no-print guided-actions"><label><input type="checkbox" checked={solutions} onChange={e=>setSolutions(e.target.checked)}/>Separates Lösungsblatt hinzufügen</label><button className="btn" onClick={()=>window.print()}>Arbeitsblatt drucken / PDF speichern</button></div>
 {solutions&&<section className="worksheet-solutions"><h2>Lösungen · separat aufbewahren</h2>{Array.from({length:4},(_,i)=>{const p=guidedProblem(topic,step,i+2);return <div key={p.id}><h3>{i+1}. {p.title}</h3><ol>{p.solution.map((s,j)=><li key={j}>{s}</li>)}</ol></div>;})}<h3>5. Musterbegründung</h3><p>{lessonInquiry(topic,step).explanation}</p></section>}</section>}</div>;
}

const ORDER:Topic[]=['data','numbers','round','line','units','stats','arithmetic','divisibility','geometry','angles','symmetry','measure','solids','fractions','decimals'];
const TITLES:Partial<Record<Topic,string>>={data:'Daten & Diagramme',numbers:'Große Zahlen',round:'Runden & Schätzen',line:'Zahlenstrahl',units:'Größen & Einheiten',stats:'Daten auswerten',arithmetic:'Schriftlich rechnen',divisibility:'Teilbarkeit',geometry:'Geometrie',angles:'Winkel',symmetry:'Symmetrie & Vierecke',measure:'Flächen & Körper',solids:'Körper & Netze',fractions:'Brüche',decimals:'Dezimalzahlen'};
type Vorschlag={kind:'start'|'repeat'|'next'|'done';topic:Topic};
export function TodayGuide(){
 const [v,setV]=useState<Vorschlag>({kind:'start',topic:'data'});
 useEffect(()=>{try{const saved=JSON.parse(localStorage.getItem('mathe-kompass-v1')||'null');const records=Array.isArray(saved?.records)?saved.records:[];const lessons:string[]=Array.isArray(saved?.lessons)?saved.lessons:[];
  const recent=records.slice(-20).findLast((r:{topic?:string;first?:boolean})=>r.first===false&&r.topic&&r.topic in learningGoals);
  if(recent){setV({kind:'repeat',topic:recent.topic});return;}
  const open=ORDER.find(t=>!lessons.includes(t));
  if(!open){setV({kind:'done',topic:'data'});return;}
  setV({kind:records.length||lessons.length?'next':'start',topic:open});
 }catch(error){console.error('MatheKompass: Tagesempfehlung konnte nicht geladen werden.',error);}},[]);
 const name=TITLES[v.topic]??v.topic;
 if(v.kind==='done')return <section className="panel today-guide"><h2>Alle Lernmodule durchgearbeitet</h2><p>Du hast alle Verstehen-Lernwege abgeschlossen. Jetzt festigst du dein Wissen: Schreibe in jedem Modul den Modultest oder nutze die Klassenarbeiten.</p><div className="guided-actions"><a className="btn" href="#learning">Lernstand prüfen und passend üben</a><a className="btn ghost" href="#exams">Klassenarbeiten öffnen</a></div></section>;
 const head=v.kind==='start'?'Willkommen. So startest du':v.kind==='repeat'?'Dein nächster Lernschritt: wiederholen':'Dein nächster Lernschritt';
 const text=v.kind==='start'?<>Beginne mit Modul 01 <strong>{name}</strong>. Dort lernst du Schritt für Schritt, wie man Daten sammelt, zählt und in Diagrammen darstellt. Jedes Modul hat fünf Bereiche: Verstehen, Üben, Vertiefung, Test und Hilfen.</>:v.kind==='repeat'?<>Bei <strong>{name}</strong> warst du zuletzt noch unsicher. Wiederhole den Lernweg oder schau in die Hilfen. Danach geht es leichter.</>:<>Als Nächstes ist <strong>{name}</strong> dran. {learningGoals[v.topic].goal}</>;
 return <section className="panel today-guide"><h2>{head}</h2><p>{text}</p><p>Entdecken → verstehen → gemeinsam lösen → selbst versuchen → begründen. Du bestimmst das Tempo, ohne Zeitdruck.</p><div className="guided-actions"><a className="btn" href={'#'+v.topic}>{v.kind==='start'?'Mit Modul 01 beginnen':'Lernweg öffnen'}</a><a className="btn ghost" href="#learning">Lernstand prüfen und passend üben</a></div><small>{v.kind==='repeat'?'Der Vorschlag greift unsichere Aufgaben auf. ':''}Alle Themen bleiben frei wählbar.</small></section>;
}
