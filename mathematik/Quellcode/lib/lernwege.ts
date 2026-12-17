import {catalogue} from './aufgabenpool.ts';
import {readNumber,type Exam2Task} from './ka2.ts';

export const storage='mathe-kompass-lernwege-v1';
export const groups=catalogue;
export type Example={
  term:string; lines:string[][]; alternative:string; compare:string; reason:string;
  check:[string,string,string]; parent:string; base:number; kc:string;
};
const numbers='Zahlen und Operationen', measure='Größen und Messen';
export const examples:Example[]=[
 {term:'28 − 7 + 24 − 6', lines:[
 ['28 − 7','21 + 24 − 6','Plus und Minus sind gleich stark. Starte ganz links und schreibe den Rest unverändert ab.'],
 ['21 + 24','45 − 6','Schiebe die 21 an die Stelle von 28 − 7. Jetzt steht das Plus links.'],
 ['45 − 6','39','Ziehe die letzten sechs ab. Prüfe rückwärts mit 39 + 6 = 45.']],
 alternative:'28 + 24 − (7 + 6) = 52 − 13 = 39',compare:'Du kannst alle Beträge, die du abziehst, sammeln. Beide Minuszeichen müssen erhalten bleiben.',
 reason:'Warum darfst du hier die 7 und die 6 gemeinsam abziehen?',check:['20 − 3 + 2','19','Ziehe erst 3 von 20 ab. Addiere dann 2.'],parent:'Lass dein Kind mit dem Finger jeweils das nächste Zeichen zeigen.',base:0,kc:numbers},
 {term:'36 + 8 · 4',lines:[
 ['8 · 4','36 + 32','Acht Vierergruppen gehören zusammen. Rechne zuerst die Malaufgabe, auch wenn sie rechts steht.'],
 ['36 + 32','68','Die 36 gehört nur einmal dazu. Zähle 30 und dann 2 weiter.']],
 alternative:'36 + 4 · 4 + 4 · 4 = 36 + 16 + 16 = 68',compare:'Zerlege die acht Vierer in zweimal vier Vierer. Die 36 bleibt außen.',
 reason:'Was würde die Klammer in (36 + 8) · 4 verändern?',check:['5 + 2 · 3','11','Zuerst 2 · 3, dann 5 dazu.'],parent:'Lege drei Paare und fünf einzelne Knöpfe. Was wird vervielfacht?',base:0,kc:numbers},
 {term:'40 − [25 − (18 + 4)]',lines:[
 ['18 + 4','40 − [25 − 22]','Die runde Klammer liegt hier ganz innen. Ersetze nur ihren Inhalt durch 22.'],
 ['25 − 22','40 − 3','Die eckige Klammer steht für einen einzigen Wert. Die 40 wartet noch.'],
 ['40 − 3','37','Ziehe genau diesen Wert ab. Die Probe 37 + 3 ergibt 40.']],
 alternative:'40 − 25 + 22 = 15 + 22 = 37',compare:'Von 40 ziehst du zunächst 25 ab. Weil du 22 zu viel abgezogen hast, gibst du 22 zurück.',
 reason:'Weshalb steht nach dem Auflösen der äußeren Klammer ein Plus vor der 22?',check:['16 − (3 + 2)','11','Ziehe die ganze Summe ab.'],parent:'Decke alles außerhalb der innersten Klammer mit zwei Zetteln ab.',base:1,kc:numbers},
 {term:'12 + 22 · 5',lines:[
 ['· 5','(12 + 22) · 5','Ziel ist, zuletzt zu multiplizieren. Packe die Rechnung, die vorher fertig sein muss, in eine Klammer.'],
 ['12 + 22','34 · 5','Die Klammer macht aus 12 und 22 gemeinsam einen Faktor.'],
 ['34 · 5','170','Fünf Gruppen mit je 34 ergeben 170. Gefragt ist die Schreibweise (12 + 22) · 5.']],
 alternative:'12 · 5 + 22 · 5 = 60 + 110 = 170',compare:'Beim Verteilen der 5 erhalten beide Summanden den Faktor. Ohne Klammer ergäbe der Ausgangsterm nur 122.',
 reason:'Welche Rechnung muss fertig sein, bevor du die letzte Rechenart ausführst?',check:['Setze die Klammer für „Mal zuletzt“ in 2 + 3 · 4.','(2+3)·4','Setze die Klammer um die Summe.'],parent:'Frage zuerst nach der letzten Rechenart und erst danach nach dem ersten Schritt.',base:2,kc:numbers},
 {term:'(3 + 7) · (23 − 14)',lines:[
 ['3 + 7','10 · (23 − 14)','Die beiden Zahlen links treffen sich beim Pluszeichen. Schreibe 10 unter diesen Ast.'],
 ['23 − 14','10 · 9','Rechne auf dem rechten Ast unabhängig davon die Differenz aus.'],
 ['10 · 9','90','Erst unten treffen sich die beiden Ergebnisse. Das Malzeichen verbindet die Äste.']],
 alternative:'(3 + 7) · 9 = 10 · 9 = 90',compare:'Du darfst mit dem rechten Ast anfangen. Für die Wurzel brauchst du in beiden Fällen zwei fertige Ergebnisse.',
 reason:'Warum darfst du die Äste in anderer Reihenfolge berechnen?',check:['(4 + 2) · (7 − 5)','12','Schreibe die beiden Astwerte 6 und 2 nebeneinander.'],parent:'Zeichnet zwei Äste und tauscht die Rollen beim Ausrechnen.',base:2,kc:numbers},
 {term:'0,85 km = ? dm',lines:[
 ['1 km','1000 m','Eine kleinere Einheit passt öfter in dieselbe Strecke. Von Kilometern zu Metern multiplizierst du mit 1000.'],
 ['0,85 km','850 m','85 Hundertstel von 1000 m sind 850 m. Das ist etwas weniger als ein Kilometer.'],
 ['850 m','8500 dm','Jeder Meter hat zehn Dezimeter. Multipliziere die 850 noch mit 10.']],
 alternative:'0,85 · 10 000 dm = 8 500 dm',compare:'Der direkte Faktor ist 1000 · 10. Die Strecke bleibt gleich, nur die Maßzahl verändert sich.',
 reason:'Woran siehst du vor dem Rechnen, ob die Maßzahl wachsen muss?',check:['1 m = ? dm','10','Ein Dezimeter ist ein Zehntel Meter.'],parent:'Messt dieselbe Tischkante in Metern und Zentimetern und vergleicht die Zahlen.',base:5,kc:measure},
 {term:'3,24 kg … 3200 g',lines:[
 ['3,24 kg','3240 g … 3200 g','Wähle Gramm auf beiden Seiten. Ein Kilogramm entspricht 1000 Gramm.'],
 ['3240 g','3240 g > 3200 g','Links sind es 40 Gramm mehr. Die offene Seite des Zeichens zeigt zur größeren Menge.']],
 alternative:'3,24 kg > 3,20 kg',compare:'Du kannst auch rechts durch 1000 teilen. Bei gleicher Einheit entscheidet die Zahl.',
 reason:'Warum kann eine kleinere Zahl zur größeren Menge gehören?',check:['2 kg … 1900 g','>','Schreibe 2 kg als 2000 g.'],parent:'Stellt zwei verschieden beschriftete Packungen nebeneinander und vergleicht erst nach dem Umrechnen.',base:5,kc:measure},
 {term:'Gerundet 2 m · Welche ganzen cm sind möglich?',lines:[
 ['2 m','200 cm','Der gerundete Wert liegt in der Mitte. Ein halber Meter sind 50 cm.'],
 ['200 − 50','150 cm','Bei genau 150 cm wird schon auf 2 m aufgerundet. Die untere Grenze zählt mit.'],
 ['200 + 50 − 1','249 cm','250 cm würden bereits 3 m ergeben. Gehe einen ganzen Zentimeter zurück. Möglich sind 150 bis 249 cm.']],
 alternative:'149 → 1 m, 150 → 2 m, 249 → 2 m, 250 → 3 m',compare:'Statt nur Grenzen zu berechnen, runde die beiden Nachbarwerte zur Kontrolle selbst.',
 reason:'Warum gehört die untere Grenze dazu und die obere nicht?',check:['Auf ganze Meter gerundet sind 250 cm wie viele m?','3','Bei genau einem halben Meter rundest du auf.'],parent:'Markiert auf einem Maßband den ersten und letzten passenden Zentimeter.',base:5,kc:measure},
 {term:'Täglich 8 Runden zu je 400 m. Wie viele km sind es in 7 Tagen?',lines:[
 ['8 · 400','3200 m pro Tag','Verbinde Runden pro Tag und Meter pro Runde. Das ergibt die Strecke für einen Tag.'],
 ['7 · 3200','22 400 m','Die Frage gilt für eine Woche. Nimm die Tagesstrecke siebenmal.'],
 ['22 400 : 1000','22,4 km','Teile durch 1000. In einer Woche sind es 22,4 km. Das passt zum Überschlag von rund 7 · 3 km.']],
 alternative:'7 · 8 = 56 Runden. 56 · 0,4 km = 22,4 km.',compare:'Hier zählst du zuerst alle Runden und rechnest die Rundenlänge schon am Anfang in Kilometer um.',
 reason:'Welche Zwischenzahl beschreibt einen Tag und welche die ganze Woche?',check:['3 Runden zu 500 m. Wie viele Meter sind das?','1500','Addiere dreimal 500 m.'],parent:'Lasst die Frage zuerst in eigenen Worten erzählen. Welche Einheit gehört in den Antwortsatz?',base:5,kc:'Modellieren · '+measure}
];
export type Entry={g:number;i:number;time:number;answer:string;note:string;ok:boolean;help:boolean;tip:string;seconds:number};
export function validLog(x:unknown):x is Entry[]{
 return Array.isArray(x)&&x.every(e=>e&&Number.isInteger(e.g)&&Number.isInteger(e.i)&&groups[e.g]?.tasks[e.i]&&[e.answer,e.tip,e.note].every(s=>typeof s==='string'&&s.length<=1000)&&typeof e.ok==='boolean'&&typeof e.help==='boolean'&&Number.isFinite(e.time)&&e.time>0&&e.time<8.64e15&&Number.isFinite(e.seconds)&&e.seconds>=0&&e.seconds<=7200);
}
export function summary(log:Entry[],g:number){
 const rows=log.filter(e=>e.g===g),latest=new Map<number,Entry>();
 for(const e of rows)latest.set(e.i,e);
 const independent=[...latest.values()].filter(e=>e.ok&&!e.help).length;
 const errors=[...latest.values()].filter(e=>!e.ok);
 const last=rows.at(-1),weak=rows.slice(-3).filter(e=>!e.ok).length>=2;
 let streak=0;
 for(let j=rows.length-1;j>=0&&rows[j].ok&&!rows[j].help;j--)streak++;
 const delay=streak>=3?7:streak===2?3:1;
 const due=new Date(last?.time??0);
 due.setDate(due.getDate()+delay);
 return {independent,errors,last,weak,streak,due:+due,delay,rows,latest};
}
export function diagnose(g:number,t:Exam2Task,input:string){
 const value=readNumber(input),right=readNumber(t.a);
 if(g===3)return 'Gesucht ist ein Term mit Klammern. Welche Rechnung muss vor der letzten Rechenart fertig sein?';
 if(g===6)return ['>','<','='].includes(input.trim())?'Prüfe die Einheit auf beiden Seiten. Die Spitze zeigt zur kleineren Größe. Bei gleichem Wert wählst du =.':'Antworte nur mit <, > oder =.';
 if(value===null||right===null)return 'Gib nur die Zahl ein. Trenne Nachkommastellen mit einem Komma, zum Beispiel 2,50.';
 const n=(t.q.match(/\d+/g)||[]).map(Number);
 if(g===1&&/^\d+ \+ \d+ ·/.test(t.q)&&value===(n[0]+n[1])*n[2]+(/ − \d+$/.test(t.q)?-1:1)*(n[3]||0))return 'Das ergibt sich, wenn du zuerst addierst. Markiere das Malzeichen und berechne zunächst nur das Produkt.';
 if(g===0&&/^\d+ −/.test(t.q)&&value===n[0]-(n[1]+n[2])-n[3])return 'Du hast offenbar eine ganze Summe abgezogen. Ohne Klammer wird zuerst nur die zweite Zahl abgezogen.';
 if(g===2&&t.q.includes('− [')&&value===n[0]-n[1]-(n[2]+n[3]))return 'Das Minus vor der eckigen Klammer gilt für die ganze Differenz. Ersetze die Klammer durch eine einzige Zahl.';
 if(g===4&&t.tree&&t.tree.slice(6,8).includes(String(value)))return 'Das ist ein Astwert. Verbinde beide Astwerte mit dem Rechenzeichen unten im Baum.';
 if(g===5&&/^\d+ h/.test(t.q)&&t.q.endsWith('? min')&&value===n[0]*100+(n[1]||0))return 'Du hast mit 100 gerechnet. Eine Stunde hat 60 Minuten. Addiere die übrigen Minuten erst danach.';
 if(g===7&&value===right+1&&/größt/i.test(t.q))return 'Dieser Wert rundet schon zur nächsten Einheit auf. Gehe einen einzigen Schritt zurück.';
 if(g===8&&t.q.includes('Eintritt')&&value===right*(t.q.startsWith('Vier')?4:n[0]))return 'Du hast die Ersparnis für alle '+(t.q.startsWith('Vier')?'vier':n[0])+' Kinder. Wie viel entfällt auf ein Kind?';
 if(g===8&&t.q.includes('Runden')&&value===right*1000)return 'Das ist die Strecke in Metern. Gefragt sind Kilometer.';
 if(g===5&&[10,100,1000,10000].some(f=>value*f===right||right*f===value))return 'Prüfe die Anzahl der Stellen. Schreibe erst auf, wie viel eine ganze Ausgangseinheit in der Zieleinheit ist.';
 if(t.steps.slice(0,-1).some(s=>s.includes('=')&&readNumber(s.split('=').pop()!.trim().split(' ')[0])===value))return 'Du hast ein Zwischenergebnis gefunden. Welche Rechnung fehlt noch? '+t.hint;
 return t.hint+' Vergleiche deinen ersten Schritt mit dem Beispiel.';
}
export function reviewQueue(log:Entry[],now:number){
 const queue:{g:number;i:number;due:number}[]=[];
 groups.forEach((g,k)=>{
  const s=summary(log,k);
  for(const [i,e] of s.latest){
   let count=0;
   for(let j=s.rows.length-1;j>=0;j--){
    const r=s.rows[j];if(r.i!==i)continue;
    if(!r.ok||r.help)break;
    count++;
   }
   const date=new Date(e.time);
   date.setDate(date.getDate()+(!e.ok?0:count>=3?7:count===2?3:1));
   if(+date<=now)queue.push({g:k,i,due:+date});
  }
 });
 return queue.sort((a,b)=>a.due-b.due);
}
export function nextIndex(log:Entry[],g:number,i:number){
 const s=summary(log,g),tasks=groups[g].tasks;
 for(let step=1;step<tasks.length;step++){
  const j=(i+step)%tasks.length;
  if(!s.latest.has(j))return j;
 }
 return s.errors.find(e=>e.i!==i)?.i??(i+1)%tasks.length;
}
