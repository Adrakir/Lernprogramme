import {groups,summary,type Entry} from './lernwege.ts';
import {type Exam2Task} from './ka2.ts';
export const unitNames=['Längen','Gewicht','Zeit','Geld'];
export const unitRules=['1 km = 1.000 m · 1 m = 10 dm = 100 cm','1 kg = 1.000 g · 1 g = 1.000 mg','1 h = 60 min · 1 min = 60 s','1 € = 100 ct'];
export const routes=['ka2','heute-ka2','wiederholen-ka2','groessenmix','nachtraining','nachuebungsblatt',...Array.from({length:27},(_,j)=>'nachtraining-'+j),'einstieg','mix','fehler-ka2','unterricht-ka2',...groups.map((_,g)=>'ka2-'+g),...unitNames.map((_,j)=>'einheit-'+j)];
export const goals=['Gleichrangige Rechnungen der Reihe nach lösen','Die Punktrechnung zuerst erkennen','Von innen nach außen rechnen','Den letzten Rechenschritt bestimmen','Beide Äste verbinden','In die Zieleinheit umrechnen','Beide Größen in derselben Einheit vergleichen','Kleinsten und größten Wert finden','Angaben auswählen, rechnen und überprüfen'];
export const checkKey='mathe-kompass-ka2-einstieg-v1',historyKey='mathe-kompass-ka2-verlauf-v1';
export type Attempt={id:number,variant:number,correct:number,grade:number|null,groups:number[]};
export function read<T>(key:string,guard:(v:unknown)=>v is T,fallback:T):T{
 try{const x=JSON.parse(localStorage.getItem(key)||'null');if(guard(x))return x}catch{}
 return fallback
}
export function history(){
 return read(historyKey,(v):v is Attempt[]=>Array.isArray(v)&&v.every(item=>item&&Number.isFinite(item.id)&&Number.isInteger(item.variant)&&Number.isInteger(item.correct)&&(item.grade===null||Number.isInteger(item.grade))&&Array.isArray(item.groups)&&item.groups.length===9&&item.groups.every(Number.isInteger)),[])
}
export const intro=[
 ['56 : 7 · 3','24',0,'56 : 7 ergibt 8. Multipliziere dann mit 3.'],
 ['24 + 3 · 8','48',1,'3 · 8 ergibt 24. Addiere 24.'],
 ['60 − [20 − (8 + 5)]','53',2,'Innen ergibt sich 13. Dann bleiben 20 − 13 = 7 und 60 − 7.'],
 ['Setze Klammern für das Ergebnis 40. Schreibe den Term 6 + 4 · 4 mit Klammern.','(6+4)·4',3,'Die Summe 6 + 4 muss zuerst berechnet werden.'],
 ['(9 + 3) · (8 − 5)','36',4,'Die Äste ergeben 12 und 3. Multipliziere beide Werte.'],
 ['1,25 km = ? m','1250',5,'Ein Kilometer sind 1.000 Meter.'],
 ['3 kg 40 g = ? g','3040',5,'Rechne erst 3 kg in Gramm um. Addiere dann 40 g.'],
 ['1 h 35 min = ? min','95',5,'Eine Stunde hat 60 Minuten.'],
 ['4,05 € = ? ct','405',5,'Vier Euro und fünf Cent.'],
 ['2,4 kg … 2.040 g ( <, > oder = )','>',6,'2.400 g sind mehr als 2.040 g.'],
 ['Auf ganze Meter gerundet sind es 5 m. Größter möglicher Wert in ganzen cm?','549',7,'550 cm werden schon auf 6 m gerundet.'],
 ['Eine 80 cm lange Leiste wird in 20 cm lange Stücke geteilt. Wie viele Stücke?','4',8,'Teile 80 cm durch 20 cm.']
] as const;
export function checkLog(){
 return read(checkKey,(v):v is boolean[]=>Array.isArray(v)&&v.length<=intro.length&&v.every(x=>typeof x==='boolean'),[])
}
export function link(g:number,unit=-1){return g===5&&unit>=0?'#einheit-'+unit:'#ka2-'+g}
export function pool(g:number,unit=-1){
 return groups[g].tasks.map((_,i)=>i).filter(i=>g!==5||unit<0||i%4===unit)
}
export function recommend(log:Entry[],g:number,unit=-1){
 const s=summary(log,g),indices=pool(g,unit);
 return indices.find(i=>s.latest.get(i)?.ok===false)??indices.find(i=>!s.latest.has(i))??indices.find(i=>s.latest.get(i)?.help)??indices[0]
}
export function complexity(t:Exam2Task){
 return t.steps.length*3+(t.q.match(/[([·:]/g)||[]).length*2+(t.q.match(/\d+(?:,\d+)?/g)||[]).reduce((n,v)=>n+(v.includes(',')?4:Math.min(3,v.length)),0)+(t.q.length>90?4:0)
}
export function worksheet(g:number,level:number,count:number,offset:number,mixed:boolean){
 return Array.from({length:count},(_,j)=>{
  const k=mixed?(g+j)%groups.length:g;
  const ranked=[...groups[k].tasks].sort((a,b)=>complexity(a)-complexity(b));
  const start=Math.floor(ranked.length*(level-1)/3),end=Math.floor(ranked.length*level/3);
  const index=(offset+(mixed?Math.floor(j/groups.length):j))%(end-start);
  return ranked[start+index]
 })
}

export const conversions=[
 null,
 {term:'6 g 350 mg = ? g',lines:[
  ['1 g','1.000 mg','Ein Gramm besteht aus tausend Milligramm.'],
  ['350 : 1.000','0,35 g','Wenn du Milligramm in Gramm umwandelst, wird die Maßzahl kleiner.'],
  ['6 g + 0,35 g','6,35 g','Jetzt stehen beide Angaben in Gramm. Addiere sie.']],
 alternative:'6.350 mg = 6,35 g',compare:'Du kannst auch erst alles in Milligramm umrechnen und anschließend durch 1.000 teilen.',reason:'Warum steht die 3 an der Zehntelstelle?',check:['2 g = ? mg','2000','Multipliziere mit 1.000.']},
 {term:'3 h 15 min = ? min',lines:[
  ['1 h','60 min','Eine Stunde hat 60 Minuten.'],
  ['3 · 60 min','180 min','Drei ganze Stunden ergeben drei volle Runden auf der Uhr.'],
  ['180 min + 15 min','195 min','Zähle die übrigen 15 Minuten dazu.']],
 alternative:'60 + 60 + 60 + 15 = 195',compare:'Jede volle Stunde bringt genau 60 Minuten dazu.',reason:'Weshalb ergeben drei Stunden und 15 Minuten keine 315 Minuten?',check:['2 h = ? min','120','Rechne 60 + 60.']},
 {term:'5,08 € = ? ct',lines:[
  ['1 €','100 ct','Ein Euro hat 100 Cent.'],
  ['5 · 100 ct','500 ct','Rechne zuerst die ganzen Euro um.'],
  ['500 ct + 8 ct','508 ct','Die Null hinter dem Komma hält die Zehnerstelle der Cent frei.']],
 alternative:'5,08 · 100 = 508',compare:'Du kannst den ganzen Betrag mit 100 multiplizieren.',reason:'Wie würdest du 5 Euro und 80 Cent schreiben?',check:['3 € = ? ct','300','Hundert Cent ergeben einen Euro.']}
];
