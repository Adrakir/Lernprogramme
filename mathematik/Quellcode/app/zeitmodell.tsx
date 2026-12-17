import {useState} from 'react';

export function Zeitmodell(){
 const [total,change]=useState(95);
 const h=Math.floor(total/60),m=total%60;
 return <section className="ka-clock" aria-label="Zeitspannen ausprobieren">
  <h3>Wie viele Minuten sind das?</h3>
  <p>Starte bei 12 Uhr. Verschiebe den Regler oder springe in kleinen Schritten vor und zurück.</p>
  <svg viewBox="-90 -90 180 180" role="img" aria-label={h+' volle Stunden und '+m+' Minuten seit 12 Uhr'}>
   <circle r="84" fill="var(--paper)" stroke="currentColor" strokeWidth="2"/>
   <circle transform="rotate(-90)" r="71" pathLength="60" stroke="var(--sea)" strokeWidth="11" strokeDasharray={m+' 60'} fill="none"/>
   {Array.from({length:60},(_,j)=><line key={j} stroke="currentColor" strokeWidth={j%5?1:2} y1="-83" y2={j%5?-79:-75} transform={'rotate('+j*6+')'}/>)}
   {Array.from({length:12},(_,j)=><text key={j} x={55*Math.sin(j*Math.PI/6)} y={4-55*Math.cos(j*Math.PI/6)} textAnchor="middle" fill="currentColor" fontSize="12">{j||12}</text>)}
   <g strokeLinecap="round">
    <path d="M0 0V-39" stroke="var(--blue)" strokeWidth="6" transform={'rotate('+total/2+')'}/>
    <path d="M0 0V-68" stroke="var(--sea)" strokeWidth="3" transform={'rotate('+total*6+')'}/>
   </g>
   <circle r="4" fill="currentColor"/>
  </svg>
  <label>Minuten insgesamt · {total}<input type="range" min="0" max="360" value={total} onChange={e=>change(+e.target.value)}/></label>
  <div className="lw-row">{[-15,-1,1,15].map(n=><button type="button" key={n} disabled={total+n<0||total+n>360} onClick={()=>change(total+n)}>{n>0?'+':''}{n} min</button>)}</div>
  <p aria-live="polite"><b>{h} h {m} min = {total} min</b><br/>{h} · 60 min + {m} min = {total} min</p>
  <small>{m===0&&h>0?'Die letzte Runde ist voll. Der lange Zeiger steht auf der 12.':'Eine ganze Umdrehung des langen Zeigers dauert 60 Minuten.'}</small>
 </section>
}
