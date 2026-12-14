import test from 'node:test';
import assert from 'node:assert/strict';
import {assess,measureTask,newMix,pieces,validMix,variants} from './groessenmix.ts';
import {routes} from './lernpfad.ts';

test('Größenmix · alle 60 Aufgaben und die zugehörigen Einheiten',()=>{
 const keys=[
  ['208','2045','145','5,25','5,75','5,5','2050','2006','135','305','330','95'],
  ['315','3105','210','6,25','6,75','6,5','3060','3007','195','390','540','93'],
  ['422','4165','275','7,25','7,75','7,5','4070','4008','255','475','800','91'],
  ['529','5225','340','8,25','8,75','8,5','5080','5009','315','560','1110','89'],
  ['636','6285','405','9,25','9,75','9,5','6090','6010','375','645','1470','87']
 ];
 const questions=new Set<string>();
 const units=['cm','g','min','m','kg','h','m','mg','s','cm','g','min'];
 assert.equal(variants,keys.length);
 keys.forEach((answers,set)=>answers.forEach((answer,i)=>{
  const task=measureTask(i,set);
  questions.add(task.question);
  assert.equal(task.unit,units[i]);
  assert.equal(task.result,answer);
  assert.ok(assess(task,answer+' '+units[i]).ok);
  assert.ok(assess(task,answer).ok);
  for(const input of ['',answer+' dm','-1','1,2,3','3.5','NaN'])assert.equal(assess(task,input).ok,false);
  assert.ok(task.steps.length>=2&&task.hint&&task.steps.at(-1)?.includes(task.unit));
  if(task.trap){
   const feedback=assess(task,String(task.trap[0]).replace('.',','));
   assert.ok(!feedback.ok);assert.equal(feedback.text,task.trap[1])
  }
 }));
 assert.equal(questions.size,60);
 assert.deepEqual([0,1,2].map((k)=>pieces(k,3,[50,250,15][k]).total),[350,3250,195]);
 assert.ok(assess(measureTask(1,0),'2.045 g').ok);
 assert.ok(assess(measureTask(5,0),'5,50 h').ok)
});

test('Größenmix · nur vollständige und gültige Sitzungen fortsetzen',()=>{
 assert.ok(routes.includes('groessenmix'));
 const s=newMix();
 assert.ok(validMix(s));
 for(const bad of [{drafts:[]},{marks:[]},{set:5},{cursor:-1},{cursor:13},{cursor:1.2},{marks:Array(12).fill(-1)},{drafts:Array(12).fill('x'.repeat(41))}]){
  assert.ok(!validMix({...s,...bad}))
 }
 assert.ok(!validMix(null));
});
