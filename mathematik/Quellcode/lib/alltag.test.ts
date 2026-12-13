import {test} from 'node:test';
import assert from 'node:assert/strict';
import {problems,format,parse,feedback,emptyBook,validBook} from './alltag.ts';

const expected=[
 [770,115,1600,24,375,195,17,400,6500,225,1850,150],
 [25,915,950,36,17,135,45,15,563,80,1055,25],
 [625,740,750,210,2950,450,650,300,600,1915,750,3700],
 [315,325,500,450,235,195,595,525,650,540,820,665]
];
for(const [topic,answers] of expected.entries())test('Alltagsaufgaben '+topic+' – zwölf unabhängig berechnete Lösungen',()=>{
 const group=problems.filter(p=>p.topic===topic);
 assert.deepEqual(group.map(t=>t.answer),answers);
 for(const [i,t] of group.entries()){
  assert.equal(parse(t.result,t.unit),t.answer);
  assert.equal(t.hints.length,3);
  assert.ok(t.sentence.includes(t.result)&&!t.sentence.includes('#'));
  assert.ok(t.steps.length>=1&&![...t.steps,...t.hints].some(s=>/undefined|NaN/.test(s)));
  assert.equal(t.values.length,i>=8?3:2);
 }
});
test('Uhrzeit und Dauer unterscheiden, Mitternacht und Schultag',()=>{
 for(const v of ['00:15','0:15 Uhr','0015','0.15'])assert.equal(parse(v,'Uhr'),15);
 for(const v of ['23:60','24:05','23:7','15 min','7'])assert.equal(parse(v,'Uhr'),null);
 assert.equal(parse('2 h 15 min','min'),135);
 assert.equal(parse('1 h 60 min','min'),null);
 assert.equal(format(1440,'Uhr'),'00:00 Uhr');
 assert.match(problems[18].steps[0],/20 min.*25 min/);
 assert.match(feedback(problems[12],65),/60 Minuten/);
});
test('Euro und Cent, Umrechnung und Fehlerdiagnose',()=>{
 for(const s of ['3,15','3,15 €','3.15','315 ct','315 Cent'])assert.equal(parse(s,'€'),315);
 assert.equal(parse('3,5','€'),350);
 for(const v of ['0,001','3,,1','3,','-3','3,15 ct','3+1','1e2','€'])assert.equal(parse(v,'€'),null);
 assert.match(feedback(problems[36],31500),/Cent/);
 assert.match(feedback(problems[44],1350),/Zwischenergebnis/);
});
test('Einheiten und Tausendergruppen',()=>{
 assert.equal(parse('1.600 m','m'),1600);
 assert.equal(parse('1 600','m'),1600);
 for(const v of ['25 cm','3,4','4.5','2m2','1 0','1000 g','4.',''])assert.equal(parse(v,'m'),null);
 assert.equal(parse('250 mm','cm'),null);
});
test('Aufgabenstand und Sicherungen',()=>{
 const book=emptyBook();
 assert.equal(new Set(problems.map(p=>p.story)).size,48);
 assert.ok(validBook(JSON.parse(JSON.stringify(book))));
 for(const delta of [{scores:[1]},{index:48},{index:-1},{help:{}},{scores:problems.map(()=>3)},{help:problems.map(()=>1)}])assert.ok(!validBook({...book,...delta}));
});
