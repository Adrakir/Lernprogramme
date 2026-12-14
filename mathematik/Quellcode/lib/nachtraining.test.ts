import test from 'node:test';
import assert from 'node:assert/strict';
import {blank,paperTasks,restorePaper} from './pruefung.ts';
import {groups,type Entry} from './lernwege.ts';
import {followUps,separateAnswers,practiceSheet} from './nachtraining.ts';
import {routes} from './lernpfad.ts';
for(let variant=0;variant<5;variant++)test('Nachtraining mit voller und leerer Abgabe · Variante '+(variant+1),()=>{
 const paper=blank(variant);paper.deadline=3000;
 assert.deepEqual(followUps(paper,[]),[]);
 const submitted=restorePaper(JSON.stringify(paper),3001);
 assert.deepEqual(separateAnswers(submitted),{correct:0,wrong:0,missing:27});
 const all=followUps(submitted,[]);
 assert.equal(all.length,27);
 assert.ok(all.every(x=>x.kind==='missing'&&routes.includes('nachtraining-'+x.row)));
 const parallel=practiceSheet(all,true);
 const original=practiceSheet(all,false);
 assert.equal(new Set(parallel).size,27);
 all.forEach(({g,i,row},n)=>{
  assert.equal(original[n],paperTasks(variant)[row].task);
  assert.ok(!original.includes(parallel[n]));
  if(g===5)assert.equal(groups[g].tasks.indexOf(parallel[n])%4,i%4);
  submitted.answers[row]=original[n].a
 });
 assert.deepEqual(followUps(submitted,[]),[]);
 submitted.workCredit[0]=1;
 submitted.answers[16]='falsch';submitted.answers[2]='  ';
 assert.deepEqual(separateAnswers(submitted),{correct:25,wrong:1,missing:1});
 assert.deepEqual(followUps(submitted,[]).map(v=>v.kind),['wrong','method','missing']);
});
test('Nachtraining unterscheidet frühere Versuche, Hilfen und selbstständige Lösungen',()=>{
 const p={...blank(),deadline:999,submittedAt:500,finished:true};
 const {g,i}=followUps(p,[])[0];
 const row:Entry={g,i,ok:true,help:false,time:400,seconds:0,answer:'40',tip:'',note:''};
 assert.equal(followUps(p,[row])[0].done,false);
 row.time=600;row.help=true;
 assert.equal(followUps(p,[row])[0].helped,true);
 assert.equal(followUps(p,[row])[0].done,false);
 row.help=false;
 assert.equal(followUps(p,[row])[0].done,true);
});
