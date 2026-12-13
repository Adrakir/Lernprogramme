import test from 'node:test';
import assert from 'node:assert/strict';
import {blank,paperTasks,results,restorePaper,validLimits} from './pruefung.ts';
import {exam2Generated,evaluateTask,targetUnit,assisted,markHelp} from './ka2.ts';
import {examples} from './lernwege.ts';
for(let n=0;n<5;n++)test('KA 2 · Abgabe, Teilbewertung und Note '+(n+1),()=>{
 const p=blank(n);
 p.finished=true;
 paperTasks(n).forEach(({task},i)=>{p.answers[i]=task.a+' '+targetUnit(task.q)});
 assert.equal(results(p).correct,27);
 assert.equal(results(p).grade,null);
 assert.equal(results(p).points,null);
 for(let i=0;i<26;i++)p.workCredit[i]=2;
 assert.equal(results(p).open,1);
 assert.equal(results(p).grade,null);
 p.workCredit[26]=0;
 assert.equal(results(p).points,79);
 p.workCredit[26]=2;
 assert.equal(results(p).points,81);
 assert.equal(results(p).grade,1);
 for(let i=0;i<27;i++)p.workCredit[i]=0;
 assert.equal(results(p).grade,5);
 p.limits=[90,80,60,30,20];
 assert.equal(results(p).grade,4);
});
test('KA 2 · Fortsetzen mit absoluter Frist und Eingaben',()=>{
 const p=blank(3);p.deadline=3000;p.answers[3]='3';p.workAnswers[3]='1+2=3';p.cursor=3;
 assert.deepEqual(restorePaper(JSON.stringify(p),2999),p);
 assert.equal(restorePaper(JSON.stringify(p),3000).finished,true);
 assert.throws(()=>restorePaper('{}'));
 assert.equal(validLimits([80,90,60,40,30]),false)
});
test('KA 2 · Einheiten, Hilfestatus und obere Grenze',()=>{
 for(const t of exam2Generated.flatMap(g=>g.tasks)){
  const u=targetUnit(t.q);
  assert.ok(evaluateTask(t,t.a).ok);
  if(u){assert.ok(evaluateTask(t,t.a+' '+u).ok);assert.ok(evaluateTask(t,t.a+' s').reason)}
 }
 const t=exam2Generated[5].tasks[0];
 assert.ok(evaluateTask(t,'6.400 dm').ok);
 assert.ok(!evaluateTask(t,'6400 m').ok);
 markHelp(t);assert.ok(assisted({...t}));markHelp(t,false);assert.ok(!assisted(t));
 assert.equal(examples[7].lines[2][0],'200 + 50 − 1')
})
