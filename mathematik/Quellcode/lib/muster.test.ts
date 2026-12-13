import {test} from 'node:test';
import assert from 'node:assert/strict';
import {makeProblem,type Topic} from './math.ts';
import {taskIds} from './tasks.ts';
import {sampleFor} from './muster.ts';
test('Musteraufgaben für jede Aufgabenart auf allen drei Stufen',()=>{
 let count=0;
 for(const topic of ['data','numbers','round','mental','line','units','stats','arithmetic','divisibility','geometry','measure','fractions','decimals','angles','symmetry','solids'] as Topic[]){
  for(const i of topic==='mental'?[0]:taskIds(topic)){
   for(const level of [1,2,3]){
    for(const seed of [1234,57,66551,987654]){
     const p=makeProblem(topic,seed,level,i),sample=sampleFor(p,seed,level,i,'mix');
     assert.ok(sample?.solution.length,[topic,i,level,seed,p.title].join(' '));
     assert.notDeepEqual([p.prompt,p.expression,p.answer],[sample.prompt,sample.expression,sample.answer]);
     assert.equal(sample.title,p.title);
     count++;
    }
   }
  }
 }
 assert.ok(count>=1800);
});
