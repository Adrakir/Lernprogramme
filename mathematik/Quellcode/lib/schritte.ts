import {lookupUnit,numberDE} from './einheiten.ts';
type Quantity={value:number;kind:string};
function calc(raw:string):Quantity|null{
 if(raw.length>300)return null;
 const src=raw.replace(/×|\*/g,'·').replace(/\//g,':').replace(/−/g,'-').replace(/\[/g,'(').replace(/\]/g,')');
 let p=0;
 function space(){while(p<src.length&&/\s/.test(src[p]))p++}
 function atom():Quantity{
  space();
  if(src[p]==='+'||src[p]==='-'){
   const sign=src[p++]==='-'?-1:1,term=atom();return {...term,value:sign*term.value}
  }
  let term:Quantity;
  if(src[p]==='('){
   p++;term=sum();space();if(src[p++]!==')')throw Error()
  }else{
   const m=src.slice(p).match(/^\d+(?:[.\u00a0\u202f ]\d{3})*(?:,\d+)?/);
   if(!m)throw Error();
   const n=numberDE(m[0]);if(n===null)throw Error();
   p+=m[0].length;term={value:n,kind:''};
  }
  space();
  const suffix=src.slice(p).match(/^[a-zäöüß€]+\.?/i);
  if(suffix){
   const u=lookupUnit(suffix[0]);if(!u||term.kind)throw Error();
   term={kind:u.kind,value:term.value*u.factor};p+=suffix[0].length;space()
  }
  return term;
 }
 function product(){
  let a=atom();
  while(src[p]==='·'||src[p]===':'){
   const op=src[p++],b=atom();
   if(op==='·'){
    if(a.kind&&b.kind)throw Error();
    a={value:a.value*b.value,kind:a.kind||b.kind}
   }else{
    if(!b.value||b.kind&&b.kind!==a.kind)throw Error();
    a={value:a.value/b.value,kind:b.kind?'':a.kind}
   }
  }
  return a
 }
 function sum(){
  let a=product();
  while(src[p]==='+'||src[p]==='-'){
   const sign=src[p++]==='+'?1:-1,b=product();
   if(a.kind!==b.kind)throw Error();
   a={kind:a.kind,value:a.value+sign*b.value}
  }
  return a
 }
 try{const a=sum();return p===src.length&&Number.isFinite(a.value)&&Math.abs(a.value)<=Number.MAX_SAFE_INTEGER?a:null}catch{return null}
}
export function checkSteps(work:string){
 let priorWrong=false;
 return work.split(/[\n;]/).filter(v=>v.trim()).map(line=>{
  const parts=line.split('='),values=parts.map(calc),a=values[0];
  if(parts.length<2||!a||values.some(v=>!v))return {line,status:'Manuell prüfen'};
  if(values.some(v=>v?.kind!==a.kind))return {line,status:'Einheiten prüfen – auf beiden Seiten dieselbe Größenart verwenden.'};
  const valid=values.every(v=>v&&Math.abs(v.value-a.value)<=Math.max(1e-9,Number.EPSILON*4*Math.abs(a.value)));
  const status=valid?(priorWrong?'Rechnung richtig – möglicher Folgefehler, Zusammenhang prüfen':'Rechnung richtig'):'Rechenfehler';
  if(!valid)priorWrong=true;
  return {line,status}
 })
}
