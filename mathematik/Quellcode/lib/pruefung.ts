import {catalogue} from './aufgabenpool.ts';
import {exam2Generated,evaluateTask} from './ka2.ts';
export const mockKey='mathe-kompass-ka2-probe-v1';
export const defaultLimits=[92,81,67,50,25];
export type Paper={edition?:1|2,variant:number,submittedAt?:number,deadline:number,finished:boolean,answers:Record<number,string>,workAnswers:Record<number,string>,workCredit:Record<number,number>,limits:number[],cursor:number};
export function blank(variant=0,limits=defaultLimits):Paper{
 return {edition:2,variant,limits,deadline:0,finished:false,answers:{},workAnswers:{},workCredit:{},cursor:0}
}
export function validLimits(n:number[]){
 return Array.isArray(n)&&n.length===5&&n.every((x,i)=>Number.isInteger(x)&&x>0&&x<=100&&(!i||x<n[i-1]))
}
// Earlier papers keep their exact indices, including after a reload or backup import.
export function paperTasks(variant:number,edition=2){
 return exam2Generated.flatMap((g,gi)=>Array.from({length:3},(_,j)=>{
  let index=(variant*3+j+gi)%g.tasks.length;
  if(edition===2){
   if(gi===5)index=20+16*variant+4*((variant+j)%4)+j;
   else if(gi===8)index=20+6*variant+((variant+2*j)%6);
   else if(gi===2)index=[20+2*variant,21+2*variant,120+variant][j];
   else if(j===2||gi===3&&j===1||gi===4&&j===1)index=20+4*variant+j;
  }
  return {task:catalogue[gi].tasks[index],group:g.name,gi}
 }))
}
export function restorePaper(data:string,now=Date.now()):Paper{
 const p:Paper=JSON.parse(data);
 const index=(n:number,max=27)=>Number.isInteger(n)&&n>=0&&n<max;
 if(!p||!index(p.variant,5)||!index(p.cursor)||typeof p.finished!=='boolean'||!Number.isSafeInteger(p.deadline)||p.deadline<0||!validLimits(p.limits))throw Error('Ungültiger Prüfungsstand');
 if(p.edition===undefined)p.edition=p.deadline?1:2;
 if(p.edition!==1&&p.edition!==2)throw Error('Unbekannte Aufgabenausgabe');
 for(const record of [p.answers,p.workAnswers,p.workCredit]){
  if(!record||typeof record!=='object'||Array.isArray(record)||Object.entries(record).some(([i,v])=>!index(+i)||(record===p.workCredit?!index(+v,3)||typeof v!=='number':typeof v!=='string')))throw Error('Ungültige Eingaben')
 }
 if(p.submittedAt!==undefined&&(!Number.isSafeInteger(p.submittedAt)||p.submittedAt<=0||p.submittedAt>p.deadline))throw Error('Ungültige Abgabezeit');
 if(p.deadline&&p.deadline<=now)p.finished=true;
 if(p.finished&&p.deadline&&!p.submittedAt)p.submittedAt=Math.min(now,p.deadline);
 return p;
}
export function results(p:Paper){
 const tasks=paperTasks(p.variant,p.edition);
 const rows=tasks.map(({task},i)=>{
  const checked=evaluateTask(task,p.answers[i]||'');
  return {...checked,credit:p.workCredit[i],max:task.steps.length>1?2:1}
 });
 const correct=rows.filter(v=>v.ok).length,open=rows.filter(v=>v.credit===undefined).length;
 const maximum=rows.reduce((n,r)=>n+1+r.max,0);
 const points=correct+rows.reduce((n,r)=>n+Math.min(r.credit??0,r.max),0);
 const grade=p.finished&&!open?[...p.limits,0].findIndex(x=>points*100>=x*maximum)+1:null;
 return {rows,correct,open,maximum,points:grade?points:null,grade}
}

export {checkSteps} from './schritte.ts';
