import {test} from 'node:test';
import assert from 'node:assert/strict';
import {peaks,stories,readMeters,advice,fresh,isHistory,meters} from './berge.ts';
test('Sechs Berge und 18 unabhängige Ergebnisse der Textaufgaben',()=>{
 assert.deepEqual(peaks.map(p=>[p.name,p.m]),[['Brocken',1141],['Feldberg',1493],['Wasserkuppe',950],['Zugspitze',2962],['Wurmberg',971],['Fichtelberg',1215]]);
 assert.deepEqual(stories.map(t=>t.answer),[170,1469,74,21,278,2012,1493,1141,2962,971,1215,2962,950,971,1493,1141,1215,971]);
 assert.equal(new Set(stories.map(t=>t.question)).size,18);
 for(const [i,t] of stories.entries()){
  assert.equal(t.mode,Math.floor(i/6));
  assert.ok(t.gap>0&&t.hints.length===3&&t.sentence.includes(meters(t.answer)));
  assert.equal(t.sign==='+'?t.a+t.b:t.a-t.b,t.answer);
  assert.ok(!t.question.includes('#'));
  if(t.mode){
   assert.equal(peaks[t.missing].m,t.answer);
   assert.ok(t.question.includes(meters(t.gap)));
   assert.ok(!t.question.includes(meters(t.answer)));
   assert.ok(!t.hints.join(' ').includes(meters(t.answer)));
  }else assert.equal(t.missing,-1);
 }
});
test('Meter mit und ohne Gruppierung, korrekte Einheit, keine halben Eingaben',()=>{
 for(const s of ['1.493','1493 m','1 493 m','1 493','1493m'])assert.equal(readMeters(s),1493);
 for(const s of ['','m','1.4','-2','1.23.4','1493 cm','1,493 km','2 + 5','12m3'])assert.equal(readMeters(s),null);
 assert.match(advice(stories[0],2112),/kleinere/);
 assert.match(advice(stories[6],352),/Höhenunterschied/);
 assert.match(advice(stories[12],1480),/niedrigeren/);
});
test('Der Bergpass akzeptiert nur ein gültiges Aufgabenprofil',()=>{
 const state=fresh();
 assert.ok(isHistory(JSON.parse(JSON.stringify(state))));
 for(const change of [{current:-1},{current:18},{results:[]},{support:[true]},{results:stories.map(()=>9)}]){
   assert.ok(!isHistory({...state,...change}));
 }
});
