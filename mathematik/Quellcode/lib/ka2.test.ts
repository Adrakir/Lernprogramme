import test from 'node:test';
import assert from 'node:assert/strict';
import {checkAnswer,exam2Generated} from './ka2.ts';

test('KA 2 erkennt Dezimalkomma, Tausendergruppen und Rechenzeichen',()=>{
  for(const s of ['falsch','9,81','0,3','4.28','4,2,8','', '4 28','Infinity']) assert.equal(checkAnswer(s,'4,28'),false,s);
  for(const [a,b] of [['4,280','4,28'],['6.400','6400'],['(18 + 12) × 3','(18+12)·3'],['48 / (4+8)','48:(4+8)']]) assert.ok(checkAnswer(a,b));
});
test('KA 2 erhält alle neun Stationen und 180 auswertbare Aufgaben',()=>{
  assert.equal(exam2Generated.length,9);
  for(const g of exam2Generated){
    assert.equal(g.tasks.length,20);
    for(const t of g.tasks){
      assert.ok(t.steps.length>=2&&t.hint);
      assert.ok(checkAnswer(t.a,t.a));
      assert.ok(!checkAnswer('?',t.a));
    }
  }
});
