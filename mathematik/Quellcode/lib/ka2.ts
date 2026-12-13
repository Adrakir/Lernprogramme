export type Exam2Task={q:string,a:string,steps:string[],hint:string,tree?:string[]};
export const exam2Groups:{name:string,tasks:Exam2Task[]}[]=[
{name:'Von links nach rechts',tasks:[{q:'35 − 8 + 19 − 6',a:'40',steps:['35 − 8 = 27','27 + 19 = 46','46 − 6 = 40'],hint:'Addition und Subtraktion sind gleichrangig.'},{q:'96 : 4 · 3 : 6',a:'12',steps:['96 : 4 = 24','24 · 3 = 72','72 : 6 = 12'],hint:'Multiplikation und Division sind gleichrangig.'}]},
{name:'Punkt vor Strich',tasks:[{q:'42 + 7 · 6',a:'84',steps:['7 · 6 = 42','42 + 42 = 84'],hint:'Berechne zuerst das Produkt.'},{q:'8 · 9 − 36 : 6',a:'66',steps:['8 · 9 = 72','36 : 6 = 6','72 − 6 = 66'],hint:'Berechne beide Punktrechnungen zuerst.'}]},
{name:'Klammern und verschachtelte Terme',tasks:[{q:'50 − [30 − (12 + 9)]',a:'41',steps:['12 + 9 = 21','30 − 21 = 9','50 − 9 = 41'],hint:'Beginne mit der innersten Klammer.'},{q:'[(21 − 13) + 12] · 4',a:'80',steps:['21 − 13 = 8','8 + 12 = 20','20 · 4 = 80'],hint:'Erst runde, dann äußere Klammer.'}]},
{name:'Klammern setzen',tasks:[{q:'18 + 12 · 3 — welche Schreibweise führt die Multiplikation zuletzt aus?',a:'(18+12)·3',steps:['Die Addition soll zuerst erfolgen.','(18 + 12) · 3','30 · 3 = 90'],hint:'Klammern um die Addition setzen.'},{q:'48 : 4 + 8 — setze Klammern, sodass die Division zuletzt erfolgt.',a:'48:(4+8)',steps:['4 + 8 muss zuerst berechnet werden.','48 : (4 + 8)','48 : 12 = 4'],hint:'Der gesamte Divisor muss in Klammern stehen.'}]},
{name:'Term und Rechenbaum',tasks:[{q:'Berechne (8 + 4) · (19 − 14).',a:'60',tree:['8','4','19','14','+','−','12','5','·','60'],steps:['Linker Ast: 8 + 4 = 12','Rechter Ast: 19 − 14 = 5','Wurzel: 12 · 5 = 60'],hint:'Berechne die beiden Äste getrennt.'},{q:'Berechne 84 : (3 · 7).',a:'4',steps:['3 · 7 = 21','84 : 21 = 4'],hint:'Der rechte Ast wird zuerst berechnet.'}]},
{name:'Größen umrechnen',tasks:[{q:'0,64 km = ? dm',a:'6400',steps:['1 km = 1000 m','0,64 km = 640 m','640 m = 6400 dm'],hint:'Von km über m zu dm.'},{q:'4 g 280 mg = ? g',a:'4,28',steps:['1000 mg = 1 g','280 mg = 0,28 g','4 + 0,28 = 4,28 g'],hint:'Teile die Milligramm durch 1000.'},{q:'2 h 35 min = ? min',a:'155',steps:['2 · 60 = 120 min','120 + 35 = 155 min'],hint:'Eine Stunde hat 60 Minuten.'},{q:'8,09 € = ? ct',a:'809',steps:['8 € = 800 ct','0,09 € = 9 ct','800 + 9 = 809 ct'],hint:'Ein Euro hat 100 Cent.'}]},
{name:'Größen vergleichen',tasks:[{q:'3,45 kg … 3500 g ( <, > oder = )',a:'<',steps:['3,45 kg = 3450 g','3450 < 3500'],hint:'Rechne beide Werte in Gramm um.'},{q:'2 h 15 min … 135 min',a:'=',steps:['2 h = 120 min','120 + 15 = 135 min'],hint:'Vergleiche in Minuten.'},{q:'7,20 € … 702 ct',a:'>',steps:['7,20 € = 720 ct','720 > 702'],hint:'Vergleiche in Cent.'}]},
{name:'Rundungsgrenzen',tasks:[{q:'Auf ganze Meter gerundet: 3 m. Kleinste mögliche Länge in ganzen cm?',a:'250',steps:['3 m = 300 cm','Halber Meter = 50 cm','300 − 50 = 250 cm'],hint:'Ab 250 cm wird auf 3 m aufgerundet.'},{q:'Auf ganze kg gerundet: 6 kg. Größtes mögliches Gewicht in ganzen g?',a:'6499',steps:['6 kg = 6000 g','6,5 kg = 6500 g würde auf 7 kg gerundet.','6500 − 1 = 6499 g'],hint:'Ein Gramm unter der oberen Rundungsgrenze.'}]},
{name:'Sachaufgaben',tasks:[{q:'Lina läuft täglich 6 Runden zu je 400 m. Wie viele km läuft sie in 7 Tagen?',a:'16,8',steps:['6 · 400 = 2400 m pro Tag','7 · 2400 = 16800 m','16800 : 1000 = 16,8 km'],hint:'Berechne zuerst die Tagesstrecke.'},{q:'Vier Eintrittskarten kosten einzeln je 2,50 €. Eine Gruppenkarte kostet 9 €. Wie viel Euro spart jedes Kind?',a:'0,25',steps:['4 · 2,50 = 10 €','10 − 9 = 1 €','1 : 4 = 0,25 €'],hint:'Teile die gesamte Ersparnis durch vier.'},{q:'Ein 45 m hoher Turm ist im Modell 15 cm hoch. Maßstab 1 : ?',a:'300',steps:['45 m = 4500 cm','4500 : 15 = 300','Maßstab 1 : 300'],hint:'Beide Höhen in cm umrechnen.'},{q:'Eine 3,60 m lange Leiste wird in 40 cm lange Stücke geteilt. Wie viele Stücke?',a:'9',steps:['3,60 m = 360 cm','360 : 40 = 9'],hint:'Rechne in cm.'},{q:'Eine Packung wiegt 120 g, davon 12 g Verpackung. Ein Teebeutel enthält 1,5 g Tee. Wie viele Beutel?',a:'72',steps:['120 − 12 = 108 g Tee','108 : 1,5 = 72'],hint:'Ziehe zuerst das Verpackungsgewicht ab.'}]}
];

export const exam2Generated=exam2Groups.map((g,k)=>({...g,tasks:[...g.tasks,...Array.from({length:20-g.tasks.length},(_,i):Exam2Task=>{
 const a=12+i,b=3+i%7,c=2+i%5,d=1+i%3,f=(n:number)=>n.toLocaleString('de-DE',{useGrouping:false,maximumFractionDigits:4});
 switch(k){
 case 0:return i%2?{q:`${a*b} : ${b} · ${c} : ${c}`,a:String(a),steps:[`${a*b} : ${b} = ${a}`,`${a} · ${c} = ${a*c}`,`${a*c} : ${c} = ${a}`],hint:'Gleichrangige Rechenarten von links nach rechts.'}:{q:`${a} − ${b} + ${c} − ${d}`,a:String(a-b+c-d),steps:[`${a} − ${b} = ${a-b}`,`${a-b} + ${c} = ${a-b+c}`,`${a-b+c} − ${d} = ${a-b+c-d}`],hint:'Beginne links.'};
 case 1:return {q:`${a} + ${b} · ${c} − ${d}`,a:String(a+b*c-d),steps:[`${b} · ${c} = ${b*c}`,`${a} + ${b*c} = ${a+b*c}`,`${a+b*c} − ${d} = ${a+b*c-d}`],hint:'Zuerst multiplizieren.'};
 case 2:return {q:`${a+30} − [${a} − (${b} + ${c})]`,a:String(30+b+c),steps:[`${b} + ${c} = ${b+c}`,`${a} − ${b+c} = ${a-b-c}`,`${a+30} − ${a-b-c} = ${30+b+c}`],hint:'Von innen nach außen.'};
 case 3:return {q:`${a} + ${b} · ${c} — setze Klammern, sodass die Multiplikation zuletzt erfolgt.`,a:`(${a}+${b})·${c}`,steps:[ 'Addition zuerst ausführen.',`(${a} + ${b}) · ${c}`,`${a+b} · ${c} = ${(a+b)*c}`],hint:'Klammern um die Summe.'};
 case 4:return {q:`Berechne (${a} + ${b}) · (${c+d} − ${d}).`,a:String((a+b)*c),tree:[String(a),String(b),String(c+d),String(d),'+','−',String(a+b),String(c),'·',String((a+b)*c)],steps:[`${a} + ${b} = ${a+b}`,`${c+d} − ${d} = ${c}`,`${a+b} · ${c} = ${(a+b)*c}`],hint:'Beide Äste getrennt berechnen.'};
 case 5:{const units=[['km','m',1000],['kg','g',1000],['h','min',60],['€','ct',100]] as const;const [u,v,m]=units[i%4];return {q:`${a} ${u} = ? ${v}`,a:String(a*m),steps:[`1 ${u} = ${m} ${v}`,`${a} · ${m} = ${a*m} ${v}`],hint:'Multipliziere mit dem Umrechnungsfaktor.'};}
 case 6:{const units=[['m','cm',100],['kg','g',1000],['h','min',60],['€','ct',100]] as const;const [u,v,m]=units[i%4],n=a*m+(i%3-1)*10,sign=a*m<n?'<':a*m>n?'>':'=';return {q:`${a} ${u} … ${n} ${v}`,a:sign,steps:[`${a} ${u} = ${a*m} ${v}`,`${a*m} ${sign} ${n}`],hint:'Erst gleiche Einheiten herstellen.'};}
 case 7:{const mass=i%2===0,m=mass?1000:100,u=mass?'kg':'m',v=mass?'g':'cm',upper=i%4>=2,n=a*m+(upper?m/2-1:-m/2);return {q:`Auf ganze ${u} gerundet: ${a} ${u}. ${upper?'Größter':'Kleinster'} möglicher Wert in ganzen ${v}?`,a:String(n),steps:[`${a} ${u} = ${a*m} ${v}`,`Halbe Einheit = ${m/2} ${v}`,`${a*m} ${upper?'+ '+m/2+' − 1':'− '+m/2} = ${n} ${v}`],hint:'Die obere Grenze selbst wird bereits aufgerundet.'};}
 default:if(i%5===1)return {q:`Vier Eintrittskarten kosten einzeln je ${b+2} €. Eine Gruppenkarte kostet ${4*(b+1)} €. Wie viel Euro spart jedes Kind?`,a:'1',steps:[`4 · ${b+2} = ${4*(b+2)} €`,`${4*(b+2)} − ${4*(b+1)} = 4 €`,'4 : 4 = 1 €'],hint:'Gesamtersparnis durch vier teilen.'};if(i%5===2)return {q:`Eine Packung wiegt ${a*5+10} g, davon 10 g Verpackung. Ein Teebeutel enthält 5 g Tee. Wie viele Beutel?`,a:String(a),steps:[`${a*5+10} − 10 = ${a*5} g`,`${a*5} : 5 = ${a}`],hint:'Zuerst das Nettogewicht berechnen.'};if(i%5===3)return {q:`Ein ${a*2} m hoher Turm ist im Modell ${a} cm hoch. Maßstab 1 : ?`,a:'200',steps:[`${a*2} m = ${a*200} cm`,`${a*200} : ${a} = 200`],hint:'Gleiche Einheiten verwenden.'};if(i%5===4)return {q:`Eine ${a*25} cm lange Leiste wird in 25 cm lange Stücke geteilt. Wie viele Stücke?`,a:String(a),steps:[`Wie oft passen 25 cm in ${a*25} cm?`,`${a*25} : 25 = ${a}`,`Probe: ${a} · 25 cm = ${a*25} cm`],hint:'Gesamtlänge durch Stücklänge teilen.'};return {q:`Ein Kind läuft ${b} Runden zu je ${a*100} m. Wie viele km sind das?`,a:f(a*b/10),steps:[`${b} · ${a*100} = ${a*b*100} m`,`${a*b*100} : 1000 = ${f(a*b/10)} km`],hint:'Zuerst Gesamtstrecke in Metern berechnen.'};
 }
})]}));

// A decimal comma and a thousands separator have different meanings in German.
export function readNumber(raw:string):number|null {
  const s=raw.trim();
  if(!/^(?:\d+|\d{1,3}(?:[.\u00a0\u202f ]\d{3})+)(?:,\d{1,6})?$/.test(s)) return null;
  const n=Number(s.replace(/[.\s]/g,'').replace(',','.'));
  return Number.isFinite(n)&&n<=Number.MAX_SAFE_INTEGER?n:null;
}
export function checkAnswer(input:string, expected:string) {
  const target=readNumber(expected);
  if(target!==null) return readNumber(input)===target;
  const normalize=(s:string)=>s.replace(/\s/g,'').replace(/[×*]/g,'·').replace(/\//g,':').replace(/−/g,'-');
  return !!input.trim() && normalize(input)===normalize(expected);
}

// Einheiten gelten nur am Ende einer Zahl und nur in der geforderten Größe.
export function targetUnit(q:string){
 return q.match(/=\s*\?\s*(\S+)$/)?.[1]??q.match(/in ganzen (cm|g)\?$/)?.[1]??
 (q.includes('Runden')?'km':q.includes('Eintrittskarten')?'€':q.includes('Beutel')?'Beutel':q.includes('Leiste')?'Stücke':'')
}
export function evaluateTask(t:Exam2Task,input:string){
 const unit=targetUnit(t.q),raw=input.trim(),match=unit&&raw.match(/^(.+?\d|[\d])\s*([a-zäöüß€]+(?: pro Kind)?)$/i);
 let value=raw;
 if(match){
  const given=match[2].replace(/^(Euro|€)( pro Kind)?$/i,'€').replace(/^Cent$/i,'ct').replace(/^Stück(e)?$/i,'Stücke');
  if(given.toLowerCase()!==unit.toLowerCase())return {ok:false,reason:'Prüfe die Einheit. Gesucht ist die Angabe in '+unit+'.'};
  value=match[1].trim()
 }
 return {ok:checkAnswer(value,t.a),reason:''};
}

const helpKey='mathe-kompass-ka2-hilfen-v1';
const pending=new Set<string>();
export function assisted(t:Exam2Task){
 try{return pending.has(t.q)||JSON.parse(localStorage.getItem(helpKey)||'[]').includes(t.q)}catch{return pending.has(t.q)}
}
export function markHelp(t:Exam2Task,needed=true){
 if(needed)pending.add(t.q);else pending.delete(t.q);
 try{
  const list=new Set<string>(JSON.parse(localStorage.getItem(helpKey)||'[]'));
  if(needed)list.add(t.q);else list.delete(t.q);
  localStorage.setItem(helpKey,JSON.stringify([...list]));
 }catch{/* Sitzung im Speicher behalten */}
}
