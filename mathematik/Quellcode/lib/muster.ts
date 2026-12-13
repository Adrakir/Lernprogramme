import {makeProblem,mentalProblem,type Problem} from './math.ts';

const models:Record<string,string[]>={
 'Antwortkategorien festlegen':['Wie ordnest du Schulwege nach Minuten eindeutig?','Prüfe zuerst den Grenzwert 10.','„Bis 10“ und „ab 10“ passen beide für genau 10 Minuten.','Wähle „unter 10“ und „ab 10“. Jetzt passt jeder Wert genau einmal.'],
 'Über eine Grenze springen':['Was kommt direkt vor 20.000?','Tausche einen Zehntausender in kleinere Einheiten.','20.000 − 1 = 19.999','Probe durch Weiterzählen · 19.999 + 1 = 20.000.'],
 'Rundungsgenauigkeit auswählen':['Runde 26.850 auf Tausender.','Markiere die 6 an der Tausenderstelle.','Die 8 rechts davon ist mindestens 5. Erhöhe die 6 um eins.','Die restlichen Stellen werden Nullen. Das ergibt rund 27.000.'],
 'Ungleiche Gruppen vergleichen':['Team Rot trifft 3 von 4 Schüssen, Blau 5 von 8. Wer hat die bessere Quote?','Vergleiche gleich viele Versuche.','Verdopple bei Rot Treffer und Versuche. 3 von 4 entsprechen 6 von 8.','6 von 8 ist mehr als 5 von 8. Rot hat die bessere Quote.'],
 'Passende Kenngröße':['Wie weit liegen die Temperaturen 6, 9 und 14 °C auseinander?','Gesucht ist der Abstand der Randwerte.','Der kleinste Wert ist 6, der größte 14.','Die Spannweite beträgt 14 − 6 = 8 Grad.'],
 'Ausreißer beurteilen':['Drei Lieferungen dauern 4, 5 und 21 Tage. Was ist typisch?','Vergleiche den Mittelwert mit der mittleren Zahl.','(4 + 5 + 21) : 3 = 10. Zwei Lieferungen sind deutlich schneller.','Der mittlere Wert 5 beschreibt die beiden kurzen Lieferzeiten besser.'],
 'Gerade, Strahl, Strecke':['Ein Lichtstrahl beginnt an der Lampe und läuft in eine Richtung weiter. Was zeichnest du?','Markiere den Anfang.','Zeichne eine gerade Linie von diesem Punkt aus.','Ein Strahl hat einen Anfang und in der Zeichnung eine Fortsetzungsrichtung.'],
 'Geradenlage':['Die beiden langen Kanten eines Lineals werden verlängert. Treffen sie sich?','Vergleiche ihren Abstand an mehreren Stellen.','Der Abstand bleibt überall gleich.','Die Geraden sind parallel.'],
 'Symmetrieachsen':['Wie viele Spiegelachsen hat ein Rechteck mit 6 cm und 3 cm Seitenlänge?','Falte so, dass die Hälften genau aufeinanderliegen.','Die senkrechte und die waagerechte Mittellinie passen.','An der Diagonalen passen die verschieden langen Seiten nicht aufeinander. Es bleiben zwei Achsen.'],
 'Vierecke':['Ist jedes Rechteck ein Quadrat?','Prüfe mit einem Gegenbeispiel.','Zeichne ein Rechteck mit 6 cm und 4 cm langen Seiten.','Es hat vier rechte Winkel, aber verschieden lange Seiten. Es ist kein Quadrat.'],
 'Würfelnetz':['Wie viele Seitenflächen liegen beim Würfel zwischen Boden und Deckel?','Stelle den Würfel auf eine Fläche.','Gehe einmal um ihn herum. Du siehst vorn, rechts, hinten und links eine Fläche.','Diese vier Flächen bilden beim Aufklappen einen Streifen.']
};
export function sampleFor(p:Problem,seed:number,level:number,index:number,mode:string){
 const model=models[p.title];
 if(model){
  const [prompt,tip,...solution]=model;
  const sample:Problem={id:'demo-'+p.id,topic:p.topic,title:p.title,prompt,answer:solution.at(-1)!,hints:[tip],solution};
  return sample;
 }
 const kind=p.topic==='mental'?p.id.split('-').at(-1):mode;
 for(let k=1;k<=24;k++){
  const n=seed+k*100003;
  const ex=p.topic==='mental'?mentalProblem(n,level,kind):makeProblem(p.topic,n,level,index);
  if(ex.title===p.title&&ex.solution.length&&JSON.stringify([ex.prompt,ex.expression,ex.answer])!==JSON.stringify([p.prompt,p.expression,p.answer]))return ex;
 }
 return null;
}
