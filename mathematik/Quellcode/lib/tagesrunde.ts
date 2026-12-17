import {groups,summary,reviewQueue,type Entry} from './lernwege.ts';
import {intro,pool,unitNames,complexity} from './lernpfad.ts';
export const levels=['Grundlagen','Standard','Fortgeschritten','Experten'];
export type PickTask={g:number;i:number;why:string};
export function topicName({g,i}:PickTask){return g===5?unitNames[i%4]:groups[g].name}
export function plan(log:Entry[],check:boolean[],now:number,count:number,level:number,reviewOnly=false){
 const tasks:PickTask[]=[];
 const add=(g:number,i:number,why:string)=>{
  if(tasks.length<count&&!tasks.some(t=>t.g===g&&t.i===i))tasks.push({g,i,why})
 };
 const due=reviewQueue(log,now);
 for(const {g,i} of due){
  if(!reviewOnly&&tasks.length>=Math.ceil(count/2))break;
  const last=summary(log,g).latest.get(i);
  add(g,i,last?.ok?'Zum Auffrischen':'Noch einmal versuchen')
 }
 if(reviewOnly)return tasks;
 const areas=intro.map(([, ,g],j)=>{
  const unit=g===5?j-5:-1,report=summary(log,g);
  const indices=pool(g,unit),rows=indices.map(i=>report.latest.get(i)).filter((e):e is Entry=>!!e);
  const own=rows.filter(e=>e.ok&&!e.help).length;
  return {g,indices,report,own,order:[0,3,6,9,4,1,5,8,11,7,10,2][j],last:Math.max(0,...rows.map(e=>e.time)),focus:check[j]===false&&own<3,weak:rows.some(r=>!r.ok||r.help)}
 });
 areas.sort((a,b)=>Number(b.focus)-Number(a.focus)||Number(b.weak)-Number(a.weak)||a.own-b.own||a.last-b.last||a.order-b.order);
 for(const {g,indices,report,focus,weak} of areas){
  if(tasks.length>=count)break;
  const candidates=indices.filter(i=>!tasks.some(t=>t.g===g&&t.i===i))
   .map(i=>({i,score:complexity(groups[g].tasks[i])})).sort((a,b)=>a.score-b.score);
  const start=Math.floor(candidates.length*level/4),end=Math.floor(candidates.length*(level+1)/4);
  const tier=candidates.slice(start,end);
  const pick=tier.find(t=>!report.latest.has(t.i))??tier.sort((a,b)=>(report.latest.get(a.i)?.time??0)-(report.latest.get(b.i)?.time??0))[0];
  if(pick)add(g,pick.i,focus?'Aus dem Einstiegscheck':weak?'Mit neuen Zahlen üben':'Neues Beispiel')
 }
 return tasks
}
export function weekly(log:Entry[],now=new Date()){
 return Array.from({length:4},(_,j)=>{
  const start=new Date(now);start.setHours(0,0,0,0);start.setDate(start.getDate()-6-7*j);
  const end=new Date(start);end.setDate(end.getDate()+7);
  const last=new Map<string,Entry>();
  for(const e of log)if(e.time>=+start&&e.time<+end)last.set(e.g+'-'+e.i,e);
  const rows=[...last.values()];
  return {start,end:new Date(+end-1),own:rows.filter(e=>e.ok&&!e.help).length,help:rows.filter(e=>e.ok&&e.help).length,open:rows.filter(e=>!e.ok).length}
 })
}
