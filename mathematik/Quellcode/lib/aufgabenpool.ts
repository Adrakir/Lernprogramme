import {exam2Generated,type Exam2Task} from './ka2.ts';

// Append-only order: the first 20 indices in each group belong to the original log.
const sizes=[60,80,180,60,80,400,80,80,120];
const decimal=(n:number)=>String(Number(n.toFixed(5))).replace('.',',');
function problem(q:string,a:string|number,hint:string,...steps:string[]):Exam2Task{
 return {q,a:typeof a==='number'?decimal(a):a,hint,steps}
}
function conversion(i:number){
 const kind=i%4,round=Math.floor(i/4),mode=round%4,block=Math.floor(round/4);
 const [u,v,f]=([['km','m',1000],['kg','g',1000],['h','min',60],['€','ct',100]] as const)[kind];
 const count=block+2,part=[85+block*13,35+block*17,15*(block%3+1),8+block*3][kind];
 const total=count*f+part,mixed=count+' '+u+' '+part+' '+v;
 const rule='1 '+u+' = '+f+' '+v;
 const hint='Stelle dir eine ganze Einheit vor. '+rule+'.';
 if(mode===0)return problem(mixed+' = ? '+v,total,hint,
  count+' · '+f+' '+v+' = '+count*f+' '+v,count*f+' '+v+' + '+part+' '+v+' = '+total+' '+v);
 if(mode===1)return problem(total+' '+v+' = ? '+u,total/f,'Bestimme erst die ganzen Einheiten. Was bleibt übrig?',
   total+' '+v+' = '+mixed,part+' '+v+' = '+decimal(part/f)+' '+u,mixed+' = '+decimal(total/f)+' '+u);
 if(mode===2){
  const n=count+2,extra=kind===2?30:part+3;
  return problem(decimal(n+extra/f)+' '+u+' = ? '+v,n*f+extra,'Zerlege die Kommazahl in Ganze und den Rest.',
   n+' '+u+' = '+n*f+' '+v,decimal(extra/f)+' '+u+' = '+extra+' '+v,
   n*f+' '+v+' + '+extra+' '+v+' = '+(n*f+extra)+' '+v)
 }
 const n=count+4,remainder=[76+block,9+block,15*(block%3+1),15+block*2][kind];
 const text=n+' '+u+' '+remainder+' '+v;
 return problem(text+' = ? '+u,n+remainder/f,'Wie groß ist der Rest als Anteil einer ganzen Einheit?',
  rule,remainder+' '+v+' = '+decimal(remainder/f)+' '+u,text+' = '+decimal(n+remainder/f)+' '+u)
}
function story(i:number){
 const n=Math.floor(i/6),a=3+n%5,b=25+5*n;
 switch(i%6){
  case 0:{
   const length=350+n*25;
   return problem(`Maja läuft ${a} Runden zu je ${length} m. Wie viele km fehlen ihr noch bis 6 km?`,(6000-a*length)/1000,
    'Berechne die bisherige Strecke und ziehe sie vom Ziel ab.',`${a} · ${length} m = ${a*length} m`,
    `6 000 m − ${a*length} m = ${6000-a*length} m`,`Es fehlen ${decimal((6000-a*length)/1000)} km.`)
  }
  case 1:{
   const price=275+25*n,saving=25*(1+n%4),group=a*(price-saving);
   return problem(`${a} Eintrittskarten kosten einzeln je ${decimal(price/100)} €. Eine Gruppenkarte kostet ${decimal(group/100)} €. Wie viel Euro spart jedes Kind?`,saving/100,
    'Ermittle zuerst den Preis pro Kind mit der Gruppenkarte.',`${group} ct : ${a} = ${price-saving} ct`,
    `${price} ct − ${price-saving} ct = ${saving} ct`,`Jedes Kind spart ${decimal(saving/100)} €.`)
  }
  case 2:{
   const length=b*a+17;
   return problem(`Eine Leiste ist ${length} cm lang. Ein Rest von 17 cm bleibt übrig. Wie viele Stücke zu je ${b} cm wurden abgeschnitten?`,a,
    'Ziehe zuerst den Rest ab.',`${length} cm − 17 cm = ${length-17} cm`,`${length-17} cm : ${b} cm = ${a}`,`Es sind ${a} Stücke.`)
  }
  case 3:{
   const model=6+n,scale=(n%6+2)*100,tower=model*scale/100;
   return problem(`Ein Turm ist ${tower} m hoch, sein Modell ${model} cm. Welcher Maßstab passt? 1 : ?`,scale,
    'Teile die echte Höhe durch die Modellhöhe in derselben Einheit.',`${tower} m = ${tower*100} cm`,
    `${tower*100} cm : ${model} cm = ${scale}`,`Maßstab 1 : ${scale}`)
  }
  case 4:{
   const each=2+n%3,num=12+n,pack=8+n;
   return problem(`Zwei gleiche Packungen wiegen je ${num*each+pack} g. Jeweils ${pack} g entfallen auf die Verpackung. Ein Teebeutel enthält ${each} g Tee. Wie viele Beutel sind es zusammen?`,2*num,
    'Berechne die Menge Tee pro Packung. Denke an beide Packungen.',`${num*each+pack} g − ${pack} g = ${num*each} g`,
    `${num*each} g : ${each} g = ${num}`,`2 · ${num} = ${num*2}. Es sind ${num*2} Beutel.`)
  }
  default:{
   const start=32+n,end=12+n%7,pause=5+n%4*5,duration=120-start+end-pause;
   return problem(`Eine Wanderung beginnt um 9:${start} Uhr und endet um 11:${end} Uhr. Es gab ${pause} Minuten Pause. Wie viele Minuten war die Gruppe in Bewegung?`,duration,
    'Zähle bis 10 Uhr, dann bis 11 Uhr. Ziehe am Ende die Pause ab.',`Bis 10 Uhr sind es ${60-start} min.`,
    `${60-start} min + 60 min + ${end} min = ${duration+pause} min`,`${duration+pause} min − ${pause} min = ${duration} min`)
  }
 }
}
function create(g:number,i:number){
 const a=35+i,b=3+(i%7),c=2+i%5,d=2+i%3;
 switch(g){
 case 0:return i%2
  ?problem(`${a*b} : ${b} · ${c}`,a*c,'Teilen und Malnehmen sind gleichrangig.',`${a*b} : ${b} = ${a}`,`${a} · ${c} = ${a*c}`)
  :problem(`${a} + ${b} − ${c} + ${d}`,a+b-c+d,'Beginne links.',`${a} + ${b} = ${a+b}`,`${a+b} − ${c} = ${a+b-c}`,`${a+b-c} + ${d} = ${a+b-c+d}`);
 case 1:return i%2
  ?problem(`${a} − ${b*c} : ${b} + ${d} · ${c}`,a-c+d*c,'Berechne zuerst die beiden Punktrechnungen.',`${b*c} : ${b} = ${c}`,`${d} · ${c} = ${d*c}`,`${a} − ${c} + ${d*c} = ${a-c+d*c}`)
  :problem(`${a} + ${b} · ${c} + ${d}`,a+b*c+d,'Multipliziere vor dem Addieren.',`${b} · ${c} = ${b*c}`,`${a} + ${b*c} + ${d} = ${a+b*c+d}`);
 case 2:
  if(i>=100)return problem(`[${a} − (${b} + ${c})] · ${d}`,(a-b-c)*d,'Beginne in der runden Klammer.',`${b} + ${c} = ${b+c}`,`${a} − ${b+c} = ${a-b-c}`,`${a-b-c} · ${d} = ${(a-b-c)*d}`);
  return i%2?problem(`(${a} − ${b}) · ${c}`,(a-b)*c,'Ersetze die Klammer durch eine Zahl.',`${a} − ${b} = ${a-b}`,`${a-b} · ${c} = ${(a-b)*c}`):
   problem(`${a} − (${b} + ${d} · ${c})`,a-b-d*c,'Auch innerhalb der Klammer gilt Punkt vor Strich.',`${d} · ${c} = ${d*c}`,`${b} + ${d*c} = ${b+d*c}`,`${a} − ${b+d*c} = ${a-b-d*c}`);
 case 3:return i%2
  ?problem(`${a*(b+c)} : ${b} + ${c} — teile zuletzt.`,`${a*(b+c)}:(${b}+${c})`,'Die Summe ist der Divisor.',`${b} + ${c} = ${b+c}`,`${a*(b+c)} : ${b+c} = ${a}`)
  :problem(`${a} − ${b} · ${c} — multipliziere zuletzt.`,`(${a}−${b})·${c}`,'Die Differenz soll ein Faktor sein.',`${a} − ${b} = ${a-b}`,`${a-b} · ${c} = ${(a-b)*c}`);
 case 4:{
  const divide=i%2===1,op=divide?':':'·',left=divide?a*c:a+b,number=left-b,answer=divide?a:left*c;
  return {...problem(`Berechne (${number} + ${b}) ${op} (${c+d} − ${d}).`,answer,'Bestimme zuerst die beiden Astwerte.',
   `${number} + ${b} = ${left}`,`${c+d} − ${d} = ${c}`,`${left} ${op} ${c} = ${answer}`),
   tree:[number,b,c+d,d,'+','−',left,c,op,answer].map(String)}
 }
 case 5:return conversion(i);
 case 6:{
  const kind=i%4,unit=['m','kg','h','€'][kind],small=['cm','g','min','ct'][kind],factor=[100,1000,60,100][kind];
  const value=2+Math.floor(i/4)+[.09,.025,.75,.05][kind],count=Math.round(value*factor),other=count+(i%3-1)*d;
  const sign=count===other?'=':count<other?'<':'>';
  return problem(`${decimal(value)} ${unit} … ${other} ${small} ( <, > oder = )`,sign,'Vergleiche in '+small+'.',`${decimal(value)} ${unit} = ${count} ${small}`,`${count} ${small} ${sign} ${other} ${small}`)
 }
 case 7:{
  const upper=i%2===0,mass=i%4<2,unit=mass?'kg':'m',small=mass?'g':'cm',f=mass?1000:100,center=f*a,half=f/2;
  const result=upper?center+half-1:center-half;
  return problem(`Auf ganze ${unit} gerundet: ${a} ${unit}. ${upper?'Größter':'Kleinster'} möglicher Wert in ganzen ${small}?`,result,
   upper?'Ein Schritt vor der nächsten Rundungsgrenze.':'Eine halbe Einheit unter der gerundeten Zahl.',
   `${a} ${unit} = ${center} ${small}`,`${center} ${upper?'+ '+half+' − 1':'− '+half} = ${result}`,`Gesucht sind ${result} ${small}.`)
 }
 default:return story(i)
 }
}
export const catalogue=exam2Generated.map((group,g)=>({...group,tasks:[
 ...group.tasks,...Array.from({length:sizes[g]},(_,i)=>create(g,i))
]}));
