import {exam2Generated,evaluateTask} from './ka2.ts';
export const mockKey='mathe-kompass-ka2-probe-v1';
export const defaultLimits=[92,81,67,50,25];
export type Paper={variant:number,submittedAt?:number,deadline:number,finished:boolean,answers:Record<number,string>,workAnswers:Record<number,string>,workCredit:Record<number,number>,limits:number[],cursor:number};
export function blank(variant=0,limits=defaultLimits):Paper{
 return {variant,limits,deadline:0,finished:false,answers:{},workAnswers:{},workCredit:{},cursor:0}
}
export function validLimits(n:number[]){
 return Array.isArray(n)&&n.length===5&&n.every((x,i)=>Number.isInteger(x)&&x>0&&x<=100&&(!i||x<n[i-1]))
}
export function paperTasks(variant:number){
 return exam2Generated.flatMap((g,gi)=>Array.from({length:3},(_,j)=>({task:g.tasks[(variant*3+j+gi)%g.tasks.length],group:g.name,gi})))
}
export function restorePaper(data:string,now=Date.now()):Paper{
 const p:Paper=JSON.parse(data);
 const index=(n:number,max=27)=>Number.isInteger(n)&&n>=0&&n<max;
 if(!p||!index(p.variant,5)||!index(p.cursor)||typeof p.finished!=='boolean'||!Number.isSafeInteger(p.deadline)||p.deadline<0||!validLimits(p.limits))throw Error('Ungültiger Prüfungsstand');
 for(const record of [p.answers,p.workAnswers,p.workCredit]){
  if(!record||typeof record!=='object'||Array.isArray(record)||Object.entries(record).some(([i,v])=>!index(+i)||(record===p.workCredit?!index(+v,3)||typeof v!=='number':typeof v!=='string')))throw Error('Ungültige Eingaben')
 }
 if(p.submittedAt!==undefined&&(!Number.isSafeInteger(p.submittedAt)||p.submittedAt<=0||p.submittedAt>p.deadline))throw Error('Ungültige Abgabezeit');
 if(p.deadline&&p.deadline<=now)p.finished=true;
 if(p.finished&&p.deadline&&!p.submittedAt)p.submittedAt=Math.min(now,p.deadline);
 return p;
}
export function results(p:Paper){
 const tasks=paperTasks(p.variant);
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

 const norm=(v:string)=>v.trim().replace(/\s/g,'').replace(/×|\*/g,'·').replace(/\//g,':').replace(/−/g,'-');
 export function checkSteps(work:string){const lines=work.split(/[\n;]/).filter(v=>v.trim());let priorWrong=false;return lines.map(line=>{const normalized=norm(line).replace(/(\d)\.(?=\d{3}(?:\D|$))/g,'$1').replace(/,/g,'.');const parts=normalized.split('=');if(parts.length<2)return {line,status:'Manuell prüfen'};const calc=(v:string):number|null=>{const src=v.replace(/\[/g,'(').replace(/\]/g,')');if(src.length>300)return null;let p=0;function atom():number{if(src[p]==='+'){p++;return atom()}if(src[p]==='-'){p++;return -atom()}if(src[p]==='('){p++;const n=sum();if(src[p++]!==')')throw Error('Klammer');return n}const m=src.slice(p).match(/^\d+(?:\.\d+)?/);if(!m)throw Error('Zahl');p+=m[0].length;return Number(m[0])}function product():number{let n=atom();while(src[p]==='·'||src[p]===':'){const op=src[p++],b=atom();if(op===':'&&b===0)throw Error('Division durch null');n=op==='·'?n*b:n/b}return n}function sum():number{let n=product();while(src[p]==='+'||src[p]==='-'){const op=src[p++],b=product();n=op==='+'?n+b:n-b}return n}try{const n=sum();return p===src.length&&Number.isFinite(n)?n:null}catch{return null}};const values=parts.map(calc),x=values[0];if(x===null||values.some(v=>v===null))return {line,status:'Manuell prüfen'};const valid=values.every(v=>v!==null&&Math.abs(x-v)<1e-8);const status=valid?(priorWrong?'Rechnung richtig – möglicher Folgefehler, Zusammenhang prüfen':'Rechnung richtig'):'Rechenfehler';if(!valid)priorWrong=true;return {line,status}})};
