import {splitUnit} from './einheiten.ts';
import {checkAnswer,readNumber} from './ka2.ts';

export const mixKey='mathe-kompass-ka2-groessenmix-v1';
export const topics=['Länge','Gewicht','Zeit'];
export const skills=['Zusammensetzen','Zurückrechnen','Kommazahlen','Im Alltag'];
export const variants=5;
export type Measure={
 question:string; result:string; unit:string; hint:string; steps:string[];
 trap?:[number,string];
};
const fmt=(n:number)=>n.toLocaleString('de-DE',{maximumFractionDigits:4});
const factors=[100,1000,60],large=['m','kg','h'],small=['cm','g','min'];

export function pieces(topic:number,whole:number,rest:number){
 const factor=factors[topic],u=large[topic],v=small[topic],parts=whole*factor;
 return {whole,rest,factor,u,v,parts,total:parts+rest,
  label:whole+' '+u+' '+rest+' '+v,
  steps:[`1 ${u} = ${fmt(factor)} ${v}`,`${whole} · ${fmt(factor)} ${v} = ${fmt(parts)} ${v}`,
   `${fmt(parts)} ${v} + ${rest} ${v} = ${fmt(parts+rest)} ${v}`]}
}

// Each set alternates the three topics. Only the numbers change between sets.
export function measureTask(index:number,set:number):Measure{
 const topic=index%3,skill=Math.floor(index/3);
 const n=set+2;
 const {u,v,factor,parts,total,label,rest,steps}=pieces(topic,n,[8+set*7,45+set*60,25+set*5][topic]);
 if(skill===0)return {
  question:label+' = ? '+v,result:String(total),unit:v,
  hint:'Rechne nur die ganzen '+['Meter','Kilogramm','Stunden'][topic]+' um. Was kommt noch dazu?',steps,
  trap:topic===2?[n*100+rest,'Eine Stunde hat 60 Minuten. Rechne die Stunden mit 60 um.']:[parts,'Die ganzen Einheiten stimmen. Addiere noch den Rest.']
 };
 if(skill===1){
  const count=n+3,extra=[25,750,30][topic],base=count*factor,all=base+extra;
  return {question:`${fmt(all)} ${v} = ? ${u}`,unit:u,result:fmt(all/factor),
   hint:`Wie viele ganze ${u} stecken darin? Schreibe den Rest als Anteil von 1 ${u}.`,
   steps:[`${fmt(all)} ${v} = ${fmt(base)} ${v} + ${extra} ${v}`,
    `${fmt(base)} ${v} = ${count} ${u} und ${extra} ${v} = ${fmt(extra/factor)} ${u}`,
    `${count} ${u} + ${fmt(extra/factor)} ${u} = ${fmt(all/factor)} ${u}`],
   trap:topic===2?[count+.3,'30 Minuten sind eine halbe Stunde. Wie schreibst du die Hälfte als Kommazahl?']:[count,'Die ganzen Einheiten stimmen. Wie viel kommt hinter das Komma?']};
 }
 if(skill===2){
  const a=['km','g','min'][topic],b=['m','mg','s'][topic],f=topic===2?60:1000;
  const fraction=[50+10*set,6+set,15][topic],value=n+fraction/f;
  return {question:`${fmt(value)} ${a} = ? ${b}`,unit:b,result:String(n*f+fraction),
   hint:`Zerlege die Zahl in ganze ${a} und den Teil nach dem Komma.`,
   steps:[`1 ${a} = ${fmt(f)} ${b}`,`${n} ${a} = ${fmt(n*f)} ${b} und ${fmt(fraction/f)} ${a} = ${fraction} ${b}`,
    `${fmt(n*f)} ${b} + ${fraction} ${b} = ${fmt(n*f+fraction)} ${b}`],
   trap:topic===2?[n*60+25,'0,25 min ist eine Viertelminute. Teile 60 Sekunden durch 4.']:[n*f,'Es fehlt noch der Anteil hinter dem Komma.']};
 }
 if(topic===0){
  const m=3+n,cut=65+5*set;
  return {question:`Maja hat ${m} m Band. Für jede von drei Schleifen braucht sie ${cut} cm. Wie viele Zentimeter bleiben übrig?`,
   unit:'cm',result:String(m*100-3*cut),hint:'Wie viel Band verbraucht Maja insgesamt? Rechne alles in Zentimetern.',
   steps:[`${m} m = ${m*100} cm`,`3 · ${cut} cm = ${3*cut} cm`,`${m*100} cm − ${3*cut} cm = ${m*100-3*cut} cm`],
   trap:[3*cut,'Das ist die Länge für die drei Schleifen. Gesucht ist der Rest.']};
 }
 if(topic===1){
  const bag=125+25*set,box=80+set*10;
  return {question:`Eine leere Kiste wiegt ${box} g. Maja legt ${n} Beutel Äpfel zu je ${bag} g hinein. Wie viel wiegt die volle Kiste in Gramm?`,
   unit:'g',result:String(n*bag+box),hint:'Berechne zuerst das Gewicht aller Beutel. Was wiegt die Kiste selbst?',
   steps:[`${n} · ${bag} g = ${n*bag} g`,`${n*bag} g + ${box} g = ${n*bag+box} g`],
   trap:[n*bag,'Die Beutel stimmen. Denke auch an die leere Kiste.']};
 }
 const start=35+set*5,end=10+set*3,h=9+set;
 return {question:`Der Zug fährt um ${h}:${start} Uhr los und kommt um ${h+2}:${end} Uhr an. Wie viele Minuten dauert die Fahrt?`,
  unit:'min',result:String(60-start+60+end),hint:'Zähle bis zur nächsten vollen Stunde. Wie geht es dann weiter?',
  steps:[`Bis ${h+1}:00 Uhr sind es 60 − ${start} = ${60-start} min.`,`Bis ${h+2}:00 Uhr kommt eine Stunde hinzu.`,`${60-start} min + 60 min + ${end} min = ${60-start+60+end} min`],
  trap:[60-start+end,'Zwischen den beiden Teilstrecken liegt noch eine volle Stunde.']};
}

export function assess(task:Measure,answer:string){
 const {value,wrong}=splitUnit(answer,task.unit);
 if(wrong)return {ok:false,text:'Achte auf die gesuchte Einheit '+task.unit+'.'};
 if(checkAnswer(value,task.result))return {ok:true,text:'Richtig! '+task.result+' '+task.unit};
 const n=readNumber(value);
 if(n===null)return {ok:false,text:'Schreibe eine Zahl, zum Beispiel 2,5. Nutze das Komma für Dezimalzahlen.'};
 if(task.trap&&n===task.trap[0])return {ok:false,text:task.trap[1]};
 return {ok:false,text:task.hint};
}

// 0 untouched, 1 help or incorrect, 2 solved with help, 3 independent
type Round={set:number;cursor:number;marks:number[];drafts:string[];times?:number[]};
export type Archive=Round & {date:number};
export type MixState=Round & {archive?:Archive[]};
export function newMix(set=0):MixState{
 return {set,cursor:0,marks:Array(12).fill(0),drafts:Array(12).fill('')};
}
function validRound(v:unknown):v is Round{
 if(!v||typeof v!=='object')return false;
 const s=v as MixState;
 return (s.times===undefined||Array.isArray(s.times)&&s.times.length===12&&s.times.every(n=>Number.isSafeInteger(n)&&n>=0&&n<8.64e15))&&Number.isInteger(s.set)&&s.set>=0&&s.set<variants&&Number.isInteger(s.cursor)&&s.cursor>=0&&s.cursor<=12&&
  Array.isArray(s.marks)&&s.marks.length===12&&s.marks.every(x=>Number.isInteger(x)&&x>=0&&x<=3)&&
  Array.isArray(s.drafts)&&s.drafts.length===12&&s.drafts.every(x=>typeof x==='string'&&x.length<=40);
}

export function validMix(v:unknown):v is MixState{
 if(!validRound(v))return false;
 const a=(v as MixState).archive;
 return a===undefined||Array.isArray(a)&&a.length<=10&&a.every(r=>validRound(r)&&Number.isSafeInteger(r.date)&&r.date>0&&r.date<8.64e15)
}
export function archiveRound(current:MixState,date:number){
 const {archive=[],...snapshot}=current;
 const keep=current.marks.some(Boolean)||current.drafts.some(Boolean);
 return {...newMix((current.set+1)%variants),archive:keep?[{...snapshot,date},...archive].slice(0,10):archive}
}
export function mixCounts(s:MixState,now=new Date()){
 const recent=new Set<string>(),byTopic=topics.map(()=>({own:0,help:0,open:0}));
 for(const row of [s,...s.archive??[]]){
  row.marks.forEach((m,j)=>{
   if(m===3&&row.times?.[j]&&new Date(row.times[j]).toDateString()===now.toDateString())recent.add(row.set+'-'+j);
   if(row===s)byTopic[j%3][m===3?'own':m===2?'help':'open']++
  })
 }
 return {today:recent.size,byTopic,done:s.marks.filter(m=>m>=2).length,first:s.marks.findIndex(m=>m===1)}
}
