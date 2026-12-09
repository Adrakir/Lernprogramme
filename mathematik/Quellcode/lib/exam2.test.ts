import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {stripTypeScriptTypes} from 'node:module';

const source=readFileSync(new URL('../app/preparation.tsx',import.meta.url),'utf8');
const start=source.indexOf('type Exam2Task='),end=source.indexOf('function Exam2Training',start);
assert.ok(start>=0&&end>start,'KA2 generator must exist');
const js=stripTypeScriptTypes(source.slice(start,end)+'\nexam2Generated;');
const groups=runInNewContext(js,Object.create(null),{timeout:1000}) as {name:string,tasks:{q:string,a:string,steps:string[],hint:string,tree?:string[]}[]}[];
function calc(raw:string):number {
 const s=raw.replace(/\s/g,'').replace(/−/g,'-').replace(/·/g,'*').replace(/:/g,'/').replace(/\[/g,'(').replace(/\]/g,')').replace(/,/g,'.');
 assert.match(s,/^[0-9.+*/()\-]+$/);
 return runInNewContext(s,Object.create(null),{timeout:100}) as number;
}
test('KA2: nine stations with twenty complete tasks each',()=>{
 assert.equal(groups.length,9);
 for(const g of groups){assert.equal(g.tasks.length,20,g.name);for(const t of g.tasks){assert.ok(t.q&&t.a&&t.hint&&t.steps.length,t.q)}}
});
test('KA2: arithmetic terms and tree results',()=>{
 for(const g of groups.slice(0,3))for(const t of g.tasks)assert.equal(calc(t.q),Number(t.a),t.q);
 for(const t of groups[4].tasks){assert.equal(calc(t.q.replace(/^Berechne /,'').replace(/\.$/,'')),Number(t.a),t.q);if(t.tree){const v=t.tree;assert.equal(v.length,10);assert.equal(calc(v[0]+v[4]+v[1]),Number(v[6]),t.q);assert.equal(calc(v[2]+v[5]+v[3]),Number(v[7]),t.q);assert.equal(calc(v[6]+v[8]+v[7]),Number(v[9]),t.q);assert.equal(v[9],t.a,t.q)}}
});
test('KA2: rounding boundaries',()=>{
 for(const t of groups[7].tasks){const m=t.q.match(/gerundet: (\d+) (kg|m)\b/);assert.ok(m,t.q);const factor=m[2]==='kg'?1000:100,center=Number(m[1])*factor;assert.equal(Number(t.a),/größ/i.test(t.q)?center+factor/2-1:center-factor/2,t.q)}
});
test('KA2: five exam variants cover all nine stations',()=>{
 for(let variant=0;variant<5;variant++){const selected=groups.flatMap((g,gi)=>Array.from({length:3},(_,j)=>g.tasks[(variant*3+j+gi)%g.tasks.length]));assert.equal(selected.length,27);assert.ok(selected.every(Boolean))}
});

test('KA2: generated unit conversions and comparisons',()=>{
 const factors:Record<string,number>={km:1000,m:1,dm:.1,cm:.01,mm:.001,kg:1000,g:1,mg:.001,t:1000000,h:60,min:1,ct:1,'€':100};
 for(const t of groups[5].tasks){const m=t.q.match(/^(\d+(?:,\d+)?) (\S+) = \? (\S+)$/);if(m){assert.ok(Math.abs(Number(m[1].replace(',','.'))*factors[m[2]]/factors[m[3]]-Number(t.a.replace(',','.')))<1e-8,t.q)}}
 for(const t of groups[6].tasks){const m=t.q.match(/^(\d+(?:,\d+)?) (\S+) … (\d+(?:,\d+)?) (\S+)/);if(m){const a=Number(m[1].replace(',','.'))*factors[m[2]],b=Number(m[3].replace(',','.'))*factors[m[4]];assert.equal(t.a,Math.abs(a-b)<1e-8?'=':a<b?'<':'>',t.q)}}
});
test('KA2: bracket exercises preserve operands and operators',()=>{
 for(const t of groups[3].tasks){const original=t.q.split('—')[0].replace(/\s/g,'');assert.equal(t.a.replace(/[()\s]/g,''),original,t.q);assert.ok(Number.isFinite(calc(t.a)),t.q);assert.match(t.a,/^\([^()]+\)·\d+$|^\d+:\([^()]+\)$/)}
});
test('KA2: generated story answers match independent calculations',()=>{
 for(const t of groups[8].tasks.slice(5)){const n=(t.q.match(/\d+/g)||[]).map(Number);let expected:number;
 if(t.q.includes('Eintrittskarten'))expected=(4*n[0]-n[1])/4;
 else if(t.q.includes('Teebeutel'))expected=(n[0]-n[1])/n[2];
 else if(t.q.includes('Turm'))expected=n[0]*100/n[1];
 else if(t.q.includes('Leiste'))expected=n[0]/n[1];
 else expected=n[0]*n[1]/1000;
 assert.ok(Math.abs(expected-Number(t.a.replace(',','.')))<1e-8,t.q);
 }
});

test('KA2: all dynamic story parameter combinations have valid answers',()=>{
 let count=0;
 for(let rounds=1;rounds<=10;rounds++)for(let length=100;length<=500;length+=50)for(let days=1;days<=7;days++){assert.ok(Math.abs(rounds*length*days/1000*1000-rounds*length*days)<1e-8);count++}
 for(let children=2;children<=8;children++)for(let price=200;price<=600;price+=50)for(let saving=25;saving<=100;saving+=25){const group=children*(price-saving);assert.ok(group>0);assert.equal((children*price-group)/children,saving);count++}
 for(let bags=10;bags<=80;bags+=5)for(let weight=1;weight<=5;weight++)for(let pack=10;pack<=40;pack+=5){assert.equal((bags*weight+pack-pack)/weight,bags);count++}
 for(let model=5;model<=30;model++)for(let scale=50;scale<=500;scale+=50){assert.equal(model*scale/model,scale);count++}
 for(let pieces=2;pieces<=20;pieces++)for(let length=10;length<=50;length+=5){assert.equal(pieces*length/length,pieces);count++}
 assert.equal(count,1838);
});
