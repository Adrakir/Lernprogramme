// Gipfelhöhen in ganzen Metern über dem Meeresspiegel. Quellen in der Tabellenlegende.
export const peaks = [
 {name:'Brocken',area:'Harz',m:1141,article:'der'},
 {name:'Feldberg',area:'Schwarzwald',m:1493,article:'der'},
 {name:'Wasserkuppe',area:'Rhön',m:950,article:'die'},
 {name:'Zugspitze',area:'Alpen',m:2962,article:'die'},
 {name:'Wurmberg',area:'Harz',m:971,article:'der'},
 {name:'Fichtelberg',area:'Erzgebirge',m:1215,article:'der'}
] as const;
export const modes=['Höhenunterschied','Höherer Gipfel','Niedrigerer Gipfel'];
export const meters=(n:number)=>n.toLocaleString('de-DE')+' m';
const start=(s:string)=>s[0].toUpperCase()+s.slice(1);
const tasks:[number,number,string][][]=[
 [
  [0,4,'Maja besucht den Harz. Auf einer Postkarte sieht sie den Brocken und den Wurmberg. Um wie viele Meter ist der Brocken höher als der Wurmberg?'],
  [3,1,'Beim Vergleich zweier Wanderkarten entdeckt Ben die Zugspitze und den Feldberg. Wie groß ist der Höhenunterschied zwischen ihren Gipfeln?'],
  [5,0,'Die Klasse 5 vergleicht den Fichtelberg mit dem Brocken. Um wie viele Meter liegt der Brocken tiefer?'],
  [4,2,'Nora sortiert Gipfelfotos. Der Wurmberg und die Wasserkuppe sehen fast gleich hoch aus. Wie viele Meter liegen ihre Gipfel in der Höhe auseinander?'],
  [1,5,'Bei einem Quiz soll Amir sagen, um wie viele Meter der Feldberg den Fichtelberg überragt. Was trägt er ein?'],
  [3,2,'Für ein Plakat vergleicht Lea den höchsten und den niedrigsten Berg der Tabelle. Wie groß ist der Höhenunterschied?']
 ],
 [
  [1,0,'Auf Majas Karte fehlt die Höhe des Feldbergs. Er ist # höher als der Brocken. Wie hoch ist der Feldberg?'],
  [0,2,'Bei einer Schulrallye erfährt Emil, dass der Brocken # höher ist als die Wasserkuppe. Welche Gipfelhöhe schreibt er für den Brocken auf?'],
  [3,5,'Die Zugspitze überragt den Fichtelberg um #. Sam möchte die Zugspitze in sein Höhenbild eintragen. Welche Höhe braucht er?'],
  [4,2,'Auf dem Foto vom Wurmberg ist die Zahl auf dem Schild verwischt. Die Wasserkuppe ist # niedriger als der Wurmberg. Wie hoch ist der Wurmberg?'],
  [5,4,'Für die Klassenzeitung vergleicht Nila zwei Gipfel. Der Fichtelberg liegt # über der Gipfelhöhe des Wurmbergs. Wie hoch ist der Fichtelberg?'],
  [3,0,'Der Brocken ist # niedriger als die Zugspitze. Welche Höhenangabe fehlt auf der Postkarte von der Zugspitze?']
 ],
 [
  [5,2,'Im Reisetagebuch steht, dass die Wasserkuppe # niedriger ist als der Fichtelberg. Auf welcher Höhe liegt der Gipfel der Wasserkuppe?'],
  [1,4,'Der Feldberg ist # höher als der Wurmberg. Für ein Rätsel braucht Oskar die Höhe des Wurmbergs. Wie hoch ist er?'],
  [3,1,'Das Schild auf dem Feldberg ist zugeschneit. Sein Gipfel liegt # unter dem Gipfel der Zugspitze. Welche Höhe steht auf dem Schild?'],
  [3,0,'Die Zugspitze überragt den Brocken um #. Welche Höhe muss Maja beim Brocken in der Tabelle ergänzen?'],
  [1,5,'Mia hat die Höhe des Fichtelbergs vergessen. Zum Feldberg fehlen ihm # an Höhe. Wie hoch ist der Fichtelberg?'],
  [0,4,'Auf einem Plakat über den Harz steht nur noch die Höhe des Brockens. Der Wurmberg ist # niedriger. Wie hoch ist der Wurmberg?']
 ]
];
export const stories=tasks.flatMap((rows,mode)=>rows.map(([hi,lo,story],i)=>{
 const high=peaks[hi],low=peaks[lo],gap=high.m-low.m;
 const top=high.article+' '+high.name, bottom=low.article+' '+low.name;
 const missing=[-1,hi,lo][mode],answer=[gap,high.m,low.m][mode];
 const a=mode===1?low.m:high.m,b=mode===0?low.m:gap,sign=mode===1?'+':'−';
 const equation=meters(a)+' '+sign+' '+meters(b);
 const sentence=mode===0?start(top)+' ist '+meters(gap)+' höher als '+bottom+'.':
  start(mode===1?top:bottom)+' ist '+meters(answer)+' hoch.';
 const focus=mode===0?(i===5?'Suche den größten und den kleinsten Tabellenwert.':'Suche in der Tabelle die Höhen von '+high.name+' und '+low.name+'.'):
  'Suche die Höhe von '+(mode===1?low.name:high.name)+' in der Tabelle. Im Text findest du den Unterschied.';
 const strategy=mode===0?'Beide Gipfelhöhen sind bekannt. Ziehe die kleinere von der größeren ab.':
  mode===1?'Du suchst den höheren Gipfel. Gehe von der bekannten Höhe um den Unterschied nach oben.':
  'Du suchst den niedrigeren Gipfel. Gehe von der bekannten Höhe um den Unterschied nach unten.';
 const check=mode===1?meters(answer)+' − '+meters(low.m)+' = '+meters(gap):
  meters(answer)+' + '+meters(b)+' = '+meters(a);
 return {hi,lo,mode,missing,answer,gap,a,b,sign,question:story.replace('#',meters(gap)),sentence,
   hints:[focus,strategy,equation+' = ?'],equation,check};
}));
export type Story=typeof stories[number];
export function readMeters(input:string){
 const s=input.trim().replace(/\s*m$/i,'');
 if(!/^(?:\d{1,5}|\d{1,2}[. \u00a0\u202f]\d{3})$/.test(s))return null;
 return Number(s.replace(/[.\s]/g,''));
}
export function advice(t:Story,n:number){
 if(n===(t.sign==='+'?Math.abs(t.a-t.b):t.a+t.b))return t.hints[1];
 if(t.mode!==0&&n===t.gap)return 'Das ist der Höhenunterschied. Gesucht ist die Höhe über dem Meeresspiegel.';
 if(n===t.a||n===t.b)return 'Du hast eine gegebene Zahl übernommen. Welche Rechnung verbindet die beiden Angaben?';
 if(t.mode===1&&n<=t.a)return 'Der gesuchte Gipfel muss höher liegen als '+meters(t.a)+'.';
 if(t.mode===2&&n>=t.a)return 'Der gesuchte Gipfel muss niedriger liegen als '+meters(t.a)+'.';
 if(Math.abs(t.answer-n)===1)return 'Du bist nur einen Meter vom Ergebnis entfernt. Prüfe die Einerstelle.';
 return 'Prüfe die Zahlen aus Text und Tabelle. Rechne dann Stelle für Stelle und achte auf den Übertrag.';
}
export const mountainKey='mathe-kompass-berge-v1';
export type History={current:number;results:number[];support:boolean[]};
export function fresh():History{return {current:0,results:stories.map(()=>0),support:stories.map(()=>false)}}
export function isHistory(x:unknown):x is History{
 if(!x||typeof x!=='object')return false;
 const s=x as History;
 return Number.isInteger(s.current)&&!!stories[s.current]&&Array.isArray(s.results)&&s.results.length===stories.length&&
  s.results.every(v=>[0,1,2].includes(v))&&Array.isArray(s.support)&&s.support.length===stories.length&&s.support.every(v=>typeof v==='boolean');
}
