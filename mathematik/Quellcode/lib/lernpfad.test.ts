import test from 'node:test';
import assert from 'node:assert/strict';
import {groups} from './lernwege.ts';
import {checkSteps} from './pruefung.ts';
import {intro,pool,link,routes,recommend,worksheet} from './lernpfad.ts';
test('Einstieg deckt alle Ziele und vier Größen ab',()=>{
 const expected=['24','48','53','(6+4)·4','36','1250','3040','95','405','>','549','4'];
 assert.deepEqual(intro.map(v=>v[1]),expected);
 for(const [i,t] of intro.entries())assert.ok(routes.includes(link(t[2],i-5).slice(1)));
 for(let j=0;j<4;j++){
  const indices=pool(5,j);
  assert.equal(indices.length,105);
  assert.deepEqual(indices.slice(0,5),[j,4+j,8+j,12+j,16+j]);
  assert.equal(recommend([],5,j),j);
  for(const i of indices)assert.match(groups[5].tasks[i].q,[/km/,/ g|kg/,/ h/,/€/][j])
 }
});
test('Arbeitsblätter variieren Aufgaben und mischen ohne Duplikate',()=>{
 for(let g=0;g<9;g++){
  assert.notDeepEqual(worksheet(g,1,4,0,false),worksheet(g,3,4,0,false));
  for(let level=1;level<=3;level++){
   const sheet=worksheet(g,level,9,0,true);
   assert.equal(new Set(sheet).size,9);
   assert.ok(groups.every(group=>sheet.some(t=>group.tasks.includes(t))))
  }
 }
});
test('Rechenwege · korrekte Gleichungen, Fehler und manuelle Kontrolle',()=>{
 const lines=checkSteps('8 + 4 = 12\n1.000 : 4 = 250\n5 : 0 = 0\n12 · 3 = 35\n35 + 1 = 36');
 assert.deepEqual(lines.slice(0,4).map(v=>v.status),['Rechnung richtig','Rechnung richtig','Manuell prüfen','Rechenfehler']);
 assert.match(lines[4].status,/Folgefehler/)
});
