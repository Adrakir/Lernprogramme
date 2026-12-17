import {groups,summary,type Entry} from './lernwege.ts';
import {mockKey,paperTasks,restorePaper,results,type Paper} from './pruefung.ts';
import {pool,unitNames} from './lernpfad.ts';

export function lastPaper(){
 try{
  const raw=localStorage.getItem(mockKey);
  return raw?restorePaper(raw):null
 }catch{return null}
}
export const reasons={wrong:'Ergebnis prüfen',missing:'Noch unbeantwortet',method:'Rechenweg verbessern'} as const;
export type FollowUp={g:number,i:number,row:number,kind:keyof typeof reasons,title:string,done:boolean,helped:boolean};
export function followUps(p:Paper|null,log:Entry[]):FollowUp[]{
 if(!p?.finished||!p.deadline)return [];
 const {rows}=results(p),tasks=paperTasks(p.variant,p.edition),start=p.submittedAt??p.deadline;
 const reports=groups.map((_,g)=>summary(log,g));
 const items:FollowUp[]=[];
 rows.forEach((v,row)=>{
  const {task,gi:g,group}=tasks[row],i=groups[g].tasks.indexOf(task);
  if(v.ok&&(v.credit===undefined||v.credit===v.max))return;
  const last=reports[g].latest.get(i),recent=!!last&&last.time>=start&&last.ok;
  const kind=v.ok?'method':p.answers[row]?.trim()?'wrong':'missing';
  items.push({g,i,row,kind,title:g===5?unitNames[i%4]:group,done:recent&&!last.help&&(kind!=='method'||!!last.note.trim()),helped:recent&&last.help})
 });
 const rank={wrong:0,method:1,missing:2};
 return items.sort((a,b)=>rank[a.kind]-rank[b.kind]||a.row-b.row)
}
export function related(g:number,i:number,avoid:number[]){
 const tasks=groups[g].tasks;
 function kind(j:number){
  const q=tasks[j].q;
  switch(g){
   case 0:case 3:return q.includes(':');
   case 4:return !!tasks[j].tree;
   case 5:return j<20?'alt'+j%4:(j-20)%16;
   case 6:return q.match(/kg|min|€|cm/)?.[0];
   case 7:return (/größ/i.test(q)?'max':'min')+(/kg/.test(q)?'g':'cm');
   case 8:return q.match(/Runden|Eintrittskarten|Turm|Leiste|Teebeutel|Wanderung/)?.[0];
   default:return g
  }
 }
 const candidates=pool(g,g===5?i%4:-1).filter(j=>!avoid.includes(j)&&j!==i&&tasks[j].q!==tasks[i].q);
 return candidates.find(j=>kind(j)===kind(i))??candidates[0]??i
}
export function practiceSheet(items:FollowUp[],parallel:boolean){
 const used=groups.map((_,g)=>items.filter(x=>x.g===g).map(x=>x.i));
 return items.map(({g,i})=>{
  const j=parallel?related(g,i,used[g]):i;
  used[g].push(j);
  return groups[g].tasks[j]
 })
}
export function separateAnswers(p:Paper){
 const {rows,correct}=results(p);
 const missing=rows.filter((_,i)=>!p.answers[i]?.trim()).length;
 return {missing,wrong:rows.length-correct-missing,correct}
}
