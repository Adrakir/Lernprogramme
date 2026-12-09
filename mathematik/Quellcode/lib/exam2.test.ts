import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import ts from 'typescript';

const source=readFileSync(new URL('../app/preparation.tsx',import.meta.url),'utf8');
const start=source.indexOf('type Exam2Task='),end=source.indexOf('function Exam2Training',start);
assert.ok(start>=0&&end>start,'KA2 generator must exist');
const js=ts.transpileModule(source.slice(start,end)+'\nexam2Generated;', {compilerOptions:{target:ts.ScriptTarget.ES2022}}).outputText;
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
