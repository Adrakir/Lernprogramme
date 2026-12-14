import {useEffect,useRef,useState} from 'react';
const descriptions=[
 ['Ein Kilometer wird in zehn Abschnitte zu je 100 Metern geteilt.','850 Meter füllen acht ganze Abschnitte und die Hälfte des neunten.','Die Strecke ist dieselbe. Jeder Meter enthält zehn Dezimeter.'],
 ['Ein Gramm besteht aus 1.000 Milligramm.','Sieben von zwanzig Feldern zu je 50 Milligramm ergeben 350 Milligramm.','Zu sechs Gramm kommt ein Anteil von 0,35 Gramm hinzu.'],
 ['Eine volle Runde des Minutenzeigers ergibt sechzig Minuten.','Drei ganze Runden ergeben 180 Minuten.','Eine Viertelrunde ergänzt 15 Minuten. Zusammen sind es 195 Minuten.'],
 ['Eine Euromünze entspricht 100 Cent.','Fünf Euromünzen entsprechen 500 Cent.','Eine Fünfcentmünze, eine Zweicentmünze und eine Eincentmünze ergänzen 8 Cent.']
];
function Drawing({unit,step}:{unit:number,step:number}){
 const ink='currentColor',paper='var(--paper)',accent='var(--sea)',light='var(--wash)';
 const partial=step>0,final=step===2;
 return <svg key={step} className="lw-in unit-figure" viewBox="0 0 320 144" role="img" aria-label={descriptions[unit][step]} fill={ink} textAnchor="middle" fontSize="16" fontWeight="650">
 {unit===0&&<>
  <text x="160" y="21">{partial?'0,85 km':'1 km'}</text>
  <rect x="20" y="36" width="280" height="31" rx="3" fill={light} stroke={ink}/>
  <rect x="20" y="36" width={partial?238:280} height="31" rx="3" fill={accent}/>
  {Array.from({length:11},(_,n)=><path key={n} d={'M'+(20+n*28)+' 36v31'} stroke={n===10?ink:paper}/>)}
  <path d={'M20 78h'+(partial?238:280)} stroke={accent} strokeWidth="3" className="lw-draw"/>
  <text x="20" y="100">0</text><text x="160" y="100">{partial?'850 m':'1.000 m'}</text>
  <text x="160" y="132" fill={accent}>{final?'850 · 10 = 8.500 dm':partial?'800 m + 50 m':'10 Abschnitte zu je 100 m'}</text>
 </>}
 {unit===1&&<>
  <text x="160" y="20">{final?'6 g + 0,35 g':partial?'350 mg':'1 g = 1.000 mg'}</text>
  {Array.from({length:20},(_,n)=><rect key={n} x={21+n%10*28} y={31+Math.floor(n/10)*29} width="25" height="25" rx="3" stroke={accent} fill={!partial||n<7?accent:paper}/>)}
  <text x="160" y="108">{partial?'7 · 50 mg = 350 mg':'20 Felder zu je 50 mg'}</text>
  <text x="160" y="133" fill={accent}>{final?'6,35 g':partial?'350 : 1.000 = 0,35':'Ein Feld entspricht 0,05 g'}</text>
 </>}
 {unit===2&&<>
  {Array.from({length:final?4:partial?3:1},(_,n)=>{
   const x=!partial?160:final?44+n*77:72+n*88;
   return <g key={n} transform={'translate('+x+' 54)'}>
   <circle r="33" fill={n===3?paper:light} stroke={accent} strokeWidth="2"/>
   {n===3&&<path d="M0 0V-32A32 32 0 0 1 32 0Z" fill={accent} opacity=".35"/>}
   {Array.from({length:12},(_,k)=><path key={k} transform={'rotate('+k*30+')'} stroke={ink} strokeWidth="1.5" d="M0 -31v5"/>)}
   <path d="M0 -22V0" transform={n===3?'rotate(90)':undefined} stroke={ink} strokeWidth="3" strokeLinecap="round"/>
   <circle r="3" fill={ink}/>
   <circle r="23" fill="none" stroke={accent} strokeWidth="3" pathLength="100" strokeDasharray={n===3?'25 100':'100 100'} transform="rotate(-90)"/>
   <text y="54" fontSize="15">{n===3?'15 min':'60 min'}</text></g>
  })}
  <text x="160" y="135" fill={accent}>{final?'180 + 15 = 195 min':partial?'3 · 60 = 180 min':'1 h = 60 min'}</text>
 </>}
 {unit===3&&<>
  {Array.from({length:partial?5:1},(_,n)=><g key={n} transform={'translate('+(partial?48+n*56:160)+' 35)'}>
   <circle r="24" fill="#ffdb78" stroke="#755018" strokeWidth="1.4"/><circle r="18" fill="#f3f5f8" stroke="#755018"/>
   <text y="5" fill="#3c341b">1 €</text></g>)}
  {final&&[5,2,1].map((n,j)=><g key={j} transform={'translate('+(102+58*j)+' 87)'}>
   <circle r={18+n*.8} fill="#f8b595" stroke="#783110"/><text y="5" fill="#532009" fontSize="14">{n} ct</text></g>)}
  <text x="160" y={final?134:103} fill={accent}>{final?'500 + 5 + 2 + 1 = 508 ct':partial?'5 · 100 = 500 ct':'1 € = 100 ct'}</text>
 </>}
 </svg>
}
function LargeImage({unit,initial,close}:{unit:number,initial:number,close:()=>void}){
 const ref=useRef<HTMLDialogElement>(null),[step,jump]=useState(initial);
 useEffect(()=>{const dialog=ref.current;if(dialog&&!dialog.open)dialog.showModal()},[]);
 return <dialog ref={ref} className="unit-zoom" aria-label="Vergrößerte Erklärung" onClose={close}>
  <div className="lw-row"><strong>Schritt {step+1} von 3</strong><button type="button" onClick={()=>ref.current?.close()}>Schließen</button></div>
  <Drawing unit={unit} step={step}/><p aria-live="polite">{descriptions[unit][step]}</p>
  <div className="lw-row"><button type="button" disabled={!step} onClick={()=>jump(step-1)}>Zurück</button><button type="button" className="lw-primary" onClick={()=>jump((step+1)%3)}>{step===2?'Wiederholen':'Weiter'}</button></div>
 </dialog>
}
export function Einheitenbild({unit,step,pause}:{unit:number,step:number,pause:()=>void}){
 const [large,zoom]=useState(false);
 return <><Drawing unit={unit} step={step}/>
 <button className="zoom-action" type="button" onClick={()=>{pause();zoom(true)}}>Bild vergrößern</button>
 {large&&<LargeImage unit={unit} initial={step} close={()=>zoom(false)}/>}</>
}
