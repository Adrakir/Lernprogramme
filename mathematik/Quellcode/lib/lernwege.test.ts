import test from 'node:test';
import assert from 'node:assert/strict';
import {examples,summary,reviewQueue,groups,validLog,diagnose,nextIndex,type Entry} from './lernwege.ts';
const now=Date.UTC(2026,1,1,12),day=86400000;
function attempt(d:number,ok=true,help=false):Entry{return {g:0,i:0,time:now+d*day,answer:'40',tip:'',note:'',seconds:5,ok,help}}
test('Jede Station enthält Modell, Strategie, Zwischenfrage und Hilfen',()=>{
 assert.equal(groups.length,examples.length);
 examples.forEach((v,i)=>{
  assert.ok(v.lines.length>=2&&v.lines.every(x=>x.length===3&&x.every(Boolean)));
  assert.ok(v.check.every(Boolean)&&v.alternative&&v.compare&&v.reason);
  assert.ok(groups[v.base]);
  for(const t of groups[i].tasks)assert.ok(diagnose(i,t,'999999'));
 });
});
test('Konkrete Fehlvorstellungen',()=>{
 for(const [g,i,input,word] of [[1,0,'294','addierst'],[4,0,'12','Astwert'],[5,2,'235','60'],[7,1,'6500','zurück'],[8,1,'1','vier']] as const){
  assert.match(diagnose(g,groups[g].tasks[i],input),new RegExp(word));
 }
});
test('Kein doppelter Lernfortschritt, Förderbedarf und Korrekturen',()=>{
 const rows=[attempt(0,false),attempt(0,false)];
 assert.equal(summary(rows,0).weak,true);
 assert.equal(summary(rows,0).errors.length,1);
 rows.push(attempt(0,true,true));
 assert.equal(summary(rows,0).independent,0);
 assert.equal(summary(rows,0).errors.length,0);
 rows.push(attempt(1),attempt(2));
 assert.equal(summary(rows,0).independent,1);
 assert.equal(summary(rows,0).weak,false);
 assert.equal(nextIndex(rows,0,0),1);
});
test('Wiederholung taggenau nach 1, 3 und 7 Tagen, bei Fehler sofort',()=>{
 const log:Entry[]=[];
 for(const d of [0,1,4,11]){
   if(d){assert.equal(reviewQueue(log,now+d*day-1).length,0);assert.equal(reviewQueue(log,now+d*day).length,1)}
   log.push(attempt(d));
 }
 log.push(attempt(12,false));assert.equal(reviewQueue(log,now+12*day).length,1);
});
test('Sicherung erhält Antworten und verwirft ungültige Verweise',()=>{
 const row={...attempt(1),note:'21 + 19 = 40'};
 assert.ok(validLog(JSON.parse(JSON.stringify([row]))));
 for(const bad of [{i:99},{g:-1},{note:null},{time:Infinity},{seconds:-1},{ok:0}])assert.equal(validLog([{...row,...bad}]),false);
});
