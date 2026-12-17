import test from 'node:test';
import assert from 'node:assert/strict';
import {catalogue} from './aufgabenpool.ts';
import {checkSteps,restorePaper,paperTasks,blank,results} from './pruefung.ts';
import {exam2Generated,evaluateTask,targetUnit} from './ka2.ts';
import {assess,measureTask} from './groessenmix.ts';
import {followUps,practiceSheet} from './nachtraining.ts';

test('Navigation und Nachtraining · frühere Arbeiten behalten alle alten Aufgaben',()=>{
 for(let variant=0;variant<5;variant++){
  const p=blank(variant);
  delete p.edition;p.deadline=300;p.finished=true;
  const old=exam2Generated.flatMap((g,k)=>[0,1,2].map(j=>g.tasks[(variant*3+j+k)%20]));
  old.forEach((v,j)=>p.answers[j]=v.a);
  const restored=restorePaper(JSON.stringify(p),301);
  assert.equal(restored.edition,1);assert.equal(results(restored).correct,27);
  delete restored.answers[15];
  assert.equal(practiceSheet(followUps(restored,[]),false)[0],old[15]);
  assert.throws(()=>restorePaper(JSON.stringify({...p,edition:3})));
 }
});
test('15 verschiedene Umrechnungen, jeweils Länge, Gewicht und Zeit, beide Richtungen',()=>{
 const questions=new Set<string>();
 for(let v=0;v<5;v++){
  const tasks=paperTasks(v).slice(15,18).map(t=>t.task);
  tasks.forEach(({q},i)=>{questions.add(q);assert.match(q,[/km/,/kg/,/ h/][i])});
  assert.ok(tasks.some(t=>['km','kg','h'].includes(targetUnit(t.q))));
  assert.ok(tasks.some(t=>['m','g','min'].includes(targetUnit(t.q))));
 }
 assert.equal(questions.size,15)
});
test('Einheiten im Ergebnis und in Rechenwegen',()=>{
 for(const s of ['145 Minuten','145 min','145'])assert.ok(assess(measureTask(2,0),s).ok);
 assert.ok(!assess(measureTask(2,0),'145 Sekunden').ok);
 assert.ok(evaluateTask(catalogue[5].tasks[0],'6 400 Dezimeter').ok);
 assert.ok(!evaluateTask(catalogue[5].tasks[0],'6400 Metern').ok);
 for(const line of ['2 h = 120 min','2 · 60 Minuten + 25 min = 145 min','3 kg − 250 g = 2,75 kg','2,5 m : 50 cm = 5','(4 + 2) · 1,50 € = 900 ct','0,75 h = 45 min','1.200 m = 1,2 km'])assert.equal(checkSteps(line)[0].status,'Rechnung richtig',line);
 for(const line of ['2 h = 200 min','5 m = 50 g','2 kg = 2000','6 h + 8 € = 14 h','1.25 = 1,25'])assert.notEqual(checkSteps(line)[0].status,'Rechnung richtig',line)
});
test('1.320 eindeutige Aufgaben mit Lösungsweg, geprüften Termen, Größen und Geschichten',()=>{
 const seen=new Set<string>();
 for(const [g,group] of catalogue.entries()){
  assert.deepEqual(group.tasks.slice(0,20),exam2Generated[g].tasks);
  group.tasks.forEach((t,i)=>{
   assert.ok(!seen.has(t.q),t.q);seen.add(t.q);
   assert.ok(evaluateTask(t,t.a+' '+targetUnit(t.q)).ok&&t.hint&&t.steps.length>=2,t.q);
   if(i<20)return;
   if(g<3||g===4)assert.equal(checkSteps(t.q.replace('Berechne ','').replace(/\.$/,'')+' = '+t.a)[0].status,'Rechnung richtig',t.q);
   if(g===3){
    assert.equal(t.q.split(' —')[0].replaceAll(' ',''),t.a.replace(/[()]/g,''));
    assert.equal(checkSteps(t.a+' = '+t.steps.at(-1)?.split(' = ')[1])[0].status,'Rechnung richtig',t.q)
   }
   if(g===5||g===6){
    const value=(s:string)=>Array.from(s.matchAll(/([\d,]+) (km|kg|min|cm|m|g|ct|h|€)/g)).reduce((acc,m)=>acc+Math.round(Number(m[1].replace(',','.'))*({km:100000,cm:1,m:100,kg:100000,g:100,h:6000,min:100,'€':10000,ct:100} as Record<string,number>)[m[2]]),0);
    const [l,r]=t.q.split(g===5?' = ? ':' … ');
    if(g===5)assert.equal(value(l),value(t.a+' '+r),t.q);
    else assert.equal(t.a,value(l)>value(r)?'>':value(l)===value(r)?'=':'<',t.q)
   }
   if(g===7){
    const f=t.q.includes('kg')?1000:100,v=Number(t.q.match(/\d+/)?.[0]),n=Number(t.a);
    assert.equal(Math.round(n/f),v);
    assert.notEqual(Math.round((n+(t.q.includes('Größter')?1:-1))/f),v)
   }
   if(g===8){
    const n=Array.from(t.q.matchAll(/\d+(?:,\d+)?/g),m=>Number(m[0].replace(',','.')));
    const [a,b,c,d,e]=n;
    const answer=[c-a*b/1000,b-c/a,(a-b)/c,a*100/b,2*(a-b)/c,(c-a)*60+d-b-e][(i-20)%6];
    assert.ok(Math.abs(Number(t.a.replace(',','.'))-answer)<1e-8,t.q)
   }
  })
 }
 assert.equal(seen.size,1320)
});

import {plan,weekly} from './tagesrunde.ts';
import {newMix,archiveRound,mixCounts,validMix,type MixState} from './groessenmix.ts';
import {groups} from './lernwege.ts';
import {worksheet} from './lernpfad.ts';

test('Tagesrunde · Prioritäten, Dauer, Niveaus und Wochenrückblick',()=>{
 const stamp=+new Date(2026,11,17,14);
 const e={g:2,i:3,time:stamp-20,answer:'0',note:'',ok:false,help:false,tip:'',seconds:5};
 assert.deepEqual(plan([],[],stamp,5,0,true),[]);
 assert.deepEqual(plan([e],[],stamp,5,2,true).map(x=>x.i),[3]);
 for(const n of [5,7,10])for(const l of [0,1,2,3]){
  const list=plan([e],[true,true,true,true,true,true,true,false],stamp,n,l);
  assert.equal(new Set(list.map(x=>x.g+'-'+x.i)).size,n);
  assert.equal(list[0].i,3);assert.equal(list[1].g,5);assert.equal(list[1].i%4,2);
  assert.ok(list.every(v=>groups[v.g].tasks[v.i]))
 }
 const pass={...e,ok:true,help:true,time:stamp-10};
 const history=weekly([{...e,time:stamp-8*86400000},e,pass],new Date(stamp));
 assert.equal(history[0].help,1);assert.equal(history[0].open,0);assert.equal(history[1].open,1);
 assert.equal(plan([e,pass],[],stamp,5,1,true).length,0);
 assert.equal(plan([e,pass],[],stamp+2*86400000,5,1,true).length,1)
});
test('Arbeitsblätter · drei getrennte Anforderungsbereiche und keine Dopplungen',()=>{
 for(let g=0;g<9;g++)assert.equal(new Set([1,2,3].flatMap(level=>worksheet(g,level,12,22,false))).size,36)
});
test('Größenmix · alte Spielstände, lokale Tagesgrenze, Rundenarchiv',()=>{
 const stamp=+new Date(2026,11,17,14);
 let s:MixState=newMix();
 delete s.times;
 assert.ok(validMix(s));
 assert.equal(archiveRound(s,stamp).archive?.length,0);
 s.times=s.marks.map(()=>stamp);
 s.marks[0]=3;s.marks[1]=2;s.marks[2]=1;
 assert.equal(mixCounts(s,new Date(stamp)).today,1);
 assert.equal(mixCounts(s,new Date(stamp)).byTopic[1].help,1);
 s=archiveRound(s,stamp);
 assert.equal(mixCounts(s,new Date(stamp)).today,1);
 assert.equal(mixCounts(s,new Date(stamp+86400000)).today,0);
 for(let j=0;j<12;j++){s.marks[3]=3;s=archiveRound(s,stamp+j)}
 assert.ok(validMix(s));assert.equal(s.archive?.length,10);
 assert.ok(!validMix({...s,archive:[{...newMix(),date:-2}]}));
 assert.ok(!validMix({...s,times:[0,1]}))
})
