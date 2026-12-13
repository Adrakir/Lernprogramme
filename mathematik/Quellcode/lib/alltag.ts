export const topics=['Längen','Zeit','Gewicht','Geld'];
export const levels=['Einstieg','Umrechnen & vergleichen','Mehrere Schritte'];
export type Unit='m'|'cm'|'mm'|'min'|'Uhr'|'g'|'kg'|'€';
type Op='+'|'−'|'·'|'÷';
type Value=[label:string, display:string, amount:number];
type Row=[title:string,story:string,unit:Unit,first:Value,op:Op,second:Value,tip:string,reply:string,then?:Op,last?:Value];
const lengths:Row[]=[
 ['Zum See','Maja geht 450 m bis zur Brücke. Von dort sind es noch 320 m bis zum See. Wie lang ist der gesamte Weg?','m',['Bis zur Brücke','450 m',450],'+',['Zum See','320 m',320],'Beide Strecken liegen hintereinander. Lege sie in Gedanken aneinander.','Der Weg zum See ist # lang.'],
 ['Die Wimpelkette','Eine Schnur ist 180 cm lang. Lin schneidet 65 cm ab. Wie viel Schnur bleibt übrig?','cm',['Ganze Schnur','180 cm',180],'−',['Abschnitt','65 cm',65],'Der Abschnitt fehlt am Ende der Schnur. Ziehe ihn von der ganzen Länge ab.','Es bleiben # Schnur übrig.'],
 ['Sportfest','Eine Runde auf dem Sportplatz ist 400 m lang. Ben läuft 4 Runden. Welche Strecke läuft er insgesamt?','m',['Eine Runde','400 m',400],'·',['Runden','4',4],'Jede Runde ist gleich lang. Nimm die Länge einer Runde viermal.','Ben läuft insgesamt #.'],
 ['Vier Armbänder','Zoé teilt 96 cm Band in 4 gleich lange Stücke. Wie lang ist jedes Stück?','cm',['Band','96 cm',96],'÷',['Stücke','4',4],'Verteile die ganze Länge gleichmäßig auf alle Stücke.','Jedes Stück ist # lang.'],
 ['Zwei Schulwege','Emils Schulweg ist 1 km 250 m lang. Lina geht 875 m zur Schule. Um wie viele Meter ist Emils Weg länger?','m',['Emil','1 km 250 m',1250],'−',['Lina','875 m',875],'Vergleiche beide Wege in Metern. Gesucht ist nur der Teil, den Emil mehr geht.','Emils Weg ist # länger.'],
 ['Am Bücherregal','Ein Regal ist 1,20 m breit. Daneben passt noch eine 75 cm breite Kiste. Wie viel Platz brauchen beide nebeneinander?','cm',['Regal','1,20 m',120],'+',['Kiste','75 cm',75],'Schreibe die Regalbreite in Zentimetern und füge die Kistenbreite hinzu.','Beide brauchen zusammen # Platz.'],
 ['Modellbau','Ein Bauteil soll 8 cm lang sein. Es misst erst 63 mm. Wie viele Millimeter fehlen?','mm',['Ziel','8 cm',80],'−',['Schon erreicht','63 mm',63],'Vergleiche die Ziellänge mit der jetzigen Länge in Millimetern.','Es fehlen noch #.'],
 ['Staffellauf','Eine Staffelstrecke von 2,4 km wird gleichmäßig auf 6 Kinder verteilt. Wie viele Meter läuft jedes Kind?','m',['Gesamtstrecke','2,4 km',2400],'÷',['Kinder','6',6],'Rechne die gesamte Strecke in Meter um und teile sie dann gerecht auf.','Jedes Kind läuft #.'],
 ['Radtour am Deich','Vom Start bis zum Hafen sind es 2,5 km, danach fährt Maja noch 750 m zum Leuchtturm. Sie fährt auf demselben Weg zurück. Wie viele Meter fährt sie insgesamt?','m',['Zum Hafen','2,5 km',2500],'+',['Zum Leuchtturm','750 m',750],'Berechne zuerst den Hinweg. Auf dem Rückweg fährt Maja dieselbe Strecke nochmals.','Maja fährt insgesamt #.','·',['Strecken','2',2]],
 ['Seil für das Zelt','Für ein Zelt braucht Sam 3 Seile von je 125 cm. Er hat 6 m Seil. Wie viele Zentimeter bleiben nach dem Zuschneiden übrig?','cm',['Vorrat','6 m',600],'−',['Pro Seil','125 cm',125],'Berechne zuerst die Länge aller drei Seile. Ziehe sie vom Vorrat in Zentimetern ab.','Es bleiben # Seil übrig.','·',['Seile','3',3]],
 ['Der Wandertag','Die Klasse plant eine 6 km lange Wanderung. Vor der Pause läuft sie 1 km 800 m, danach weitere 2 km 350 m. Wie viele Meter fehlen noch bis zum Ziel?','m',['Ziel','6 km',6000],'−',['Vor der Pause','1 km 800 m',1800],'Ziehe die beiden zurückgelegten Etappen nacheinander von der gesamten Strecke ab.','Zum Ziel fehlen noch #.','−',['Nach der Pause','2 km 350 m',2350]],
 ['Rahmen für ein Bild','Ein rechteckiges Bild ist 45 cm breit und 3 dm hoch. Wie viele Zentimeter Rahmenleiste brauchst du für alle vier Seiten ohne Verschnitt?','cm',['Breite','45 cm',45],'+',['Höhe','3 dm',30],'Am Rechteck gibt es jede Seitenlänge zweimal. Nimm die Summe aus Breite und Höhe doppelt.','Für den Rahmen brauchst du # Leiste.','·',['Seitenpaare','2',2]]
];
const times:Row[]=[
 ['Der Schulbus','Der Bus fährt um 07:45 Uhr los und kommt um 08:10 Uhr an. Wie viele Minuten dauert die Fahrt?','min',['Ankunft','08:10 Uhr',490],'−',['Abfahrt','07:45 Uhr',465],'Gehe zuerst bis 08:00 Uhr. Zähle dann die Minuten bis zur Ankunft dazu.','Die Fahrt dauert #.'],
 ['In der Bücherei','Lea beginnt um 14:35 Uhr zu lesen. Sie liest 40 Minuten. Um wie viel Uhr hört sie auf?','Uhr',['Beginn','14:35 Uhr',875],'+',['Lesezeit','40 min',40],'Gehe auf der Uhr vorwärts. Nach 60 Minuten beginnt die nächste Stunde.','Lea hört um # auf.'],
 ['Zum Training','Das Training beginnt um 16:15 Uhr. Der Weg dauert 25 Minuten. Wann muss Jan spätestens losgehen, um pünktlich zu sein?','Uhr',['Training','16:15 Uhr',975],'−',['Weg','25 min',25],'Gehe von der Startzeit des Trainings um die Wegdauer zurück.','Jan muss spätestens um # losgehen.'],
 ['Musikprobe','Der Chor probt 3 Lieder jeweils 12 Minuten lang ohne Pause. Wie viele Minuten probt er insgesamt?','min',['Je Lied','12 min',12],'·',['Lieder','3',3],'Alle drei Lieder brauchen gleich viel Zeit. Nimm die Dauer dreimal.','Der Chor probt #.'],
 ['Im Kino','Ein Film dauert 1 h 35 min, ein anderer 78 min. Um wie viele Minuten ist der erste Film länger?','min',['Erster Film','1 h 35 min',95],'−',['Zweiter Film','78 min',78],'Wandle eine Stunde in 60 Minuten um. Vergleiche die Filmlängen.','Der erste Film ist # länger.'],
 ['Im Schwimmbad','Noah geht um 09:50 Uhr ins Schwimmbad und verlässt es um 12:05 Uhr. Wie viele Minuten war er dort?','min',['Ende','12:05 Uhr',725],'−',['Beginn','09:50 Uhr',590],'Zähle bis 10 Uhr, dann die vollen Stunden bis 12 Uhr und zuletzt die restlichen Minuten.','Noah war # im Schwimmbad.'],
 ['Der Nachtzug','Ein Zug fährt um 23:40 Uhr los und erreicht den nächsten Bahnhof um 00:25 Uhr am Folgetag. Wie lange dauert dieser Abschnitt in Minuten?','min',['Ankunft','00:25 Uhr',1465],'−',['Abfahrt','23:40 Uhr',1420],'Teile die Reise an Mitternacht. Rechne zuerst bis 24:00 Uhr, dann ab 00:00 Uhr weiter.','Der Abschnitt dauert #.'],
 ['Sternschnuppen','Die Beobachtung beginnt um 22:55 Uhr und dauert 1 h 20 min. Um wie viel Uhr ist sie vorbei?','Uhr',['Beginn','22:55 Uhr',1375],'+',['Dauer','1 h 20 min',80],'Gehe erst eine Stunde vor und danach 20 Minuten. Nach 23:59 Uhr folgt 00:00 Uhr.','Die Beobachtung endet am Folgetag um #.'],
 ['Fahrt mit Umstieg','Maja startet um 08:20 Uhr. Sie fährt 45 Minuten mit dem Bus und geht anschließend 18 Minuten zu Fuß. Wann ist sie am Ziel?','Uhr',['Start','08:20 Uhr',500],'+',['Bus','45 min',45],'Ermittle die Ankunft an der Haltestelle. Rechne von dort die Gehzeit weiter.','Maja ist um # am Ziel.','+',['Fußweg','18 min',18]],
 ['Zeit zum Spielen','Die Klasse ist von 10:15 Uhr bis 12:00 Uhr auf dem Spielplatz. Davon verbringt sie 25 Minuten mit Frühstücken. Wie viele Minuten bleiben zum Spielen?','min',['Ende','12:00 Uhr',720],'−',['Anfang','10:15 Uhr',615],'Berechne zuerst die gesamte Zeit vor Ort. Nimm die Frühstückspause heraus.','Zum Spielen bleiben #.','−',['Frühstück','25 min',25]],
 ['Theaterbesuch','Um 19:00 Uhr beginnt die Aufführung. Die Klasse möchte 15 Minuten vorher dort sein. Die Fahrt dauert 1 h 10 min. Wann muss sie losfahren?','Uhr',['Beginn','19:00 Uhr',1140],'−',['Vorlauf','15 min',15],'Rechne rückwärts. Ziehe erst die Wartezeit und dann die Fahrtzeit ab.','Die Klasse muss um # losfahren.','−',['Fahrt','1 h 10 min',70]],
 ['Lernstationen','Für einen Projekttag stehen 2 Stunden zur Verfügung. 20 Minuten sind für die Begrüßung reserviert. Die restliche Zeit verteilt sich gleichmäßig auf 4 Stationen. Wie viele Minuten bleiben je Station?','min',['Gesamt','2 h',120],'−',['Begrüßung','20 min',20],'Ziehe die Begrüßung von der Gesamtzeit in Minuten ab. Teile den Rest gleichmäßig auf.','Jede Station dauert #.','÷',['Stationen','4',4]]
];
const weights:Row[]=[
 ['Obstsalat','Maja mischt 350 g Apfelstücke und 275 g Birnenstücke. Wie viel wiegt ihr Obstsalat?','g',['Äpfel','350 g',350],'+',['Birnen','275 g',275],'Beide Obstsorten kommen zusammen in die Schüssel.','Der Obstsalat wiegt #.'],
 ['Auf der Waage','Eine Schale mit Kirschen wiegt 920 g. Die leere Schale wiegt 180 g. Wie viel wiegen nur die Kirschen?','g',['Mit Schale','920 g',920],'−',['Leere Schale','180 g',180],'Die Schale liegt mit auf der Waage. Rechne ihr Gewicht heraus.','Die Kirschen wiegen #.'],
 ['Päckchen für die Klasse','Jedes Päckchen wiegt 125 g. Wie viel wiegen 6 solche Päckchen zusammen?','g',['Je Päckchen','125 g',125],'·',['Päckchen','6',6],'Nimm das Gewicht eines Päckchens sechsmal.','Die Päckchen wiegen zusammen #.'],
 ['Vogelfutter','Jonas verteilt 840 g Vogelfutter gleichmäßig auf 4 Futterhäuser. Wie viel kommt in jedes Haus?','g',['Futter','840 g',840],'÷',['Häuser','4',4],'In jedes Haus kommt die gleiche Menge. Teile das Gesamtgewicht durch die Anzahl.','In jedes Haus kommen # Futter.'],
 ['Der Rucksack','Ein Rucksack wiegt 2 kg 300 g. Eine volle Trinkflasche mit 650 g kommt dazu. Wie viel wiegt der Rucksack jetzt in Gramm?','g',['Rucksack','2 kg 300 g',2300],'+',['Flasche','650 g',650],'Wandle erst beide Gewichte in Gramm um. Die Flasche kommt hinzu.','Der Rucksack wiegt jetzt #.'],
 ['Zwei Kürbisse','Ein Kürbis wiegt 3,2 kg, der andere 2 kg 750 g. Um wie viel Gramm ist der erste schwerer?','g',['Erster Kürbis','3,2 kg',3200],'−',['Zweiter Kürbis','2 kg 750 g',2750],'Vergleiche beide Kürbisse in Gramm und bestimme den Unterschied.','Der erste Kürbis ist # schwerer.'],
 ['Heu für den Hof','Auf einen Anhänger passen 2 t Heu. Schon geladen sind 1.350 kg. Wie viele Kilogramm Heu passen noch darauf?','kg',['Höchstlast','2 t',2000],'−',['Geladen','1.350 kg',1350],'Eine Tonne entspricht 1.000 Kilogramm. Ziehe die Ladung von der Höchstlast ab.','Es passen noch # Heu darauf.'],
 ['Mehl abfüllen','Eine Bäckerei füllt 1,5 kg Mehl gleichmäßig in 5 Beutel. Wie viel Gramm Mehl enthält jeder Beutel?','g',['Mehl','1,5 kg',1500],'÷',['Beutel','5',5],'Schreibe das Gewicht in Gramm. Teile es dann durch die Anzahl der Beutel.','Jeder Beutel enthält # Mehl.'],
 ['Für den Kuchenbasar','Für einen Kuchen braucht Amira 350 g Mehl. Sie hat 2 kg Mehl und backt 4 Kuchen. Wie viele Gramm bleiben übrig?','g',['Vorrat','2 kg',2000],'−',['Pro Kuchen','350 g',350],'Berechne den ganzen Verbrauch, bevor du ihn vom Vorrat in Gramm abziehst.','Es bleiben # Mehl übrig.','·',['Kuchen','4',4]],
 ['Das Paket','Ein leerer Karton wiegt 240 g. Hinein kommen ein Buch mit 1,2 kg und ein Spiel mit 475 g. Wie schwer ist das fertige Paket in Gramm?','g',['Karton','240 g',240],'+',['Buch','1,2 kg',1200],'Für das Versandgewicht zählen der Karton und beide Gegenstände. Rechne in Gramm.','Das Paket wiegt #.','+',['Spiel','475 g',475]],
 ['Die Ernte','Mit Kiste wiegen die Möhren 5 kg. Die Kiste selbst wiegt 500 g. Die Möhren werden gleichmäßig auf 6 Tüten verteilt. Wie viel Gramm kommen in jede Tüte?','g',['Volle Kiste','5 kg',5000],'−',['Kiste','500 g',500],'Entferne zuerst das Gewicht der Kiste. Verteile nur die Möhren.','In jede Tüte kommen # Möhren.','÷',['Tüten','6',6]],
 ['Gepäck am Flughafen','Ein Koffer darf höchstens 20 kg wiegen. Der leere Koffer wiegt 3,5 kg, die Kleidung 12 kg 800 g. Wie viele Gramm dürfen noch hinein?','g',['Grenze','20 kg',20000],'−',['Koffer','3,5 kg',3500],'Rechne alles in Gramm. Ziehe beide bereits verplanten Gewichte nacheinander ab.','Es dürfen noch # hinein.','−',['Kleidung','12 kg 800 g',12800]]
];
const money:Row[]=[
 ['Am Kiosk','Maja kauft ein belegtes Brötchen für 2,35 € und einen Apfel für 0,80 €. Wie viel bezahlt sie insgesamt?','€',['Brötchen','2,35 €',235],'+',['Apfel','0,80 €',80],'Beide Preise stehen auf demselben Bon. Rechne in Cent und zähle sie zusammen.','Maja bezahlt #.'],
 ['An der Kasse','Paul bezahlt ein Buch für 6,75 € mit einem 10-Euro-Schein. Wie viel Geld bekommt er zurück?','€',['Gegeben','10 €',1000],'−',['Buch','6,75 €',675],'Das Rückgeld ist der Unterschied zwischen dem gegebenen Betrag und dem Preis.','Paul bekommt # zurück.'],
 ['Vier Hefte','Ein Heft kostet 1,25 €. Was kosten 4 gleiche Hefte?','€',['Pro Heft','1,25 €',125],'·',['Hefte','4',4],'Nimm den Preis für ein Heft viermal.','Die vier Hefte kosten #.'],
 ['Ein Geschenk','Drei Freunde teilen sich die Kosten für ein Geschenk zu 13,50 € gleichmäßig. Wie viel bezahlt jeder?','€',['Geschenk','13,50 €',1350],'÷',['Freunde','3',3],'Teile den Gesamtpreis in Cent durch die Zahl der Freunde.','Jeder bezahlt #.'],
 ['Auf dem Markt','Eine Brezel kostet 95 ct. Ein Saft kostet 1,40 €. Wie viel kosten beide zusammen in Euro?','€',['Brezel','95 ct',95],'+',['Saft','1,40 €',140],'100 Cent ergeben einen Euro. Addiere erst beide Beträge in Cent.','Beides zusammen kostet #.'],
 ['Zwei Angebote','Ein Ball kostet im Sportladen 14,90 € und im Kaufhaus 12,95 €. Wie viel spart Lin beim Kauf im Kaufhaus?','€',['Sportladen','14,90 €',1490],'−',['Kaufhaus','12,95 €',1295],'Vergleiche die Preise. Die Ersparnis ist der Abstand zwischen ihnen.','Lin spart #.'],
 ['Für die Post','Eine Postkarte kostet 85 ct. Wie viel kosten 7 Postkarten in Euro?','€',['Pro Karte','85 ct',85],'·',['Karten','7',7],'Multipliziere in Cent. Trenne dann die letzten zwei Stellen für die Cent ab.','Die sieben Karten kosten #.'],
 ['Sparziel','Eine Fahrradlampe kostet 18 €. Tom hat schon 1.275 ct gespart. Wie viel fehlt ihm noch in Euro?','€',['Lampe','18 €',1800],'−',['Ersparnisse','1.275 ct',1275],'Wandle den Preis in Cent um. Ziehe ab, was Tom schon hat.','Tom fehlen noch #.'],
 ['Eintritt ins Museum','Drei Kinder zahlen je 4,50 € Eintritt. Sie bezahlen zusammen mit einem 20-Euro-Schein. Wie viel bekommen sie zurück?','€',['Gegeben','20 €',2000],'−',['Je Kind','4,50 €',450],'Berechne zuerst den Eintritt für alle drei Kinder. Ziehe diesen Betrag vom Geldschein ab.','Die Kinder erhalten # zurück.','·',['Kinder','3',3]],
 ['Im Schreibwarenladen','Lea hat 10 €. Sie kauft einen Block für 3,75 € und einen Stift für 85 ct. Wie viel bleibt ihr?','€',['Startgeld','10 €',1000],'−',['Block','3,75 €',375],'Ziehe beide Preise nacheinander vom Startgeld ab. Beachte die Cent.','Lea hat noch #.','−',['Stift','85 ct',85]],
 ['Zwei Kinokarten','Zwei gleich teure Kinokarten und eine Portion Popcorn kosten zusammen 19,80 €. Das Popcorn kostet 3,40 €. Wie viel kostet eine Kinokarte?','€',['Gesamt','19,80 €',1980],'−',['Popcorn','3,40 €',340],'Rechne zuerst das Popcorn heraus. Teile nur den Preis der Karten durch zwei.','Eine Kinokarte kostet #.','÷',['Karten','2',2]],
 ['Beim Bäcker','Maja kauft 5 Brötchen für je 65 ct und dazu ein Brot für 3,40 €. Wie viel muss sie insgesamt bezahlen?','€',['Je Brötchen','65 ct',65],'·',['Brötchen','5',5],'Berechne die Kosten aller Brötchen in Cent. Addiere dann den Brotpreis in Cent.','Maja bezahlt insgesamt #.','+',['Brot','3,40 €',340]]
];
const calc=(a:number,op:Op,b:number)=>op==='+'?a+b:op==='−'?a-b:op==='·'?a*b:a/b;
const pad=(n:number)=>String(n).padStart(2,'0');
export const clock=(n:number)=>pad(Math.floor(n/60)%24)+':'+pad(n%60);
export function format(n:number,u:Unit){
 if(u==='€')return Math.floor(n/100)+','+pad(n%100)+' €';
 if(u==='Uhr')return clock(n)+' Uhr';
 return n.toLocaleString('de-DE')+' '+u;
}
export function build(row:Row,topic:number){
 const [title,story,unit,a,op,b,tip,reply,then,c]=row;
 const right=then==='·'&&op==='−';
 const first=right?calc(b[2],'·',c![2]):calc(a[2],op,b[2]);
 const total=right?a[2]-first:then?calc(first,then,c![2]):first;
 const answer=unit==='Uhr'?total%1440:total;
 const base=unit==='€'?'ct':unit==='Uhr'?'min':unit;
 const values=c?[a,b,c]:[a,b];
 const raw=values.map(v=>String(v[2]));
 const normalized=values.map(([label,display,n])=>{
  if(/^\d+$/.test(display))return display;
  if(display.includes('Uhr'))return n+' min'+(n>=1440?' ab Vortag':' ab 0 Uhr');
  return n+' '+base;
 });
 const [x,y,z]=raw;
 const start=right?y+' · '+z:x+' '+op+' '+y;
 const formula=!then?start:right?x+' − ('+start+')':'('+start+') '+then+' '+z;
 const line=then?(right?x+' − '+first:first+' '+then+' '+z):start;
 const result=format(answer,unit);
 const steps=then?[start+' = '+first+' '+base]:[];
 steps.push(line+' = '+total+' '+base);
 if(unit==='Uhr')steps.push((total>=1440?'Nach 24 Stunden beginnt der neue Tag. '+total+' − 1440 = '+answer+' min. ':'')+answer+' min nach Mitternacht ergeben '+result+'.');
 if(unit==='€')steps.push(total+' ct = '+result);
 if(unit==='min'&&total>=60)steps.push(total+' min = '+Math.floor(total/60)+' h '+(total%60)+' min');
 if(a[1].includes('Uhr')&&b[1].includes('Uhr')){
  const toHour=60-b[2]%60;
  steps.unshift('Von '+clock(b[2])+' Uhr bis '+clock(b[2]+toHour)+' Uhr sind es '+toHour+' min. Danach kommen noch '+(total+(c?c[2]:0)-toHour)+' min bis '+clock(a[2])+' Uhr dazu.');
 }
 if(unit==='Uhr'){
  const shifted=op==='+'?a[2]+b[2]:a[2]-b[2];
  const jump=(from:number,sign:Op,amount:number)=>clock(from)+' Uhr '+sign+' '+amount+' min → '+clock(from+(sign==='+'?amount:-amount))+' Uhr';
  steps.unshift(...[jump(a[2],op,b[2]),...(then&&c?[jump(shifted,then,c[2])]:[])]);
 }
 const hints=[tip,values.map((v,i)=>v[0]+' → '+normalized[i]).join(' · '),
   'Rechne in '+(base==='ct'?'Cent':base==='min'?'Minuten':base)+'. '+formula+' = ?'+(unit==='€'?' Wandle die Cent am Ende in Euro um.':unit==='Uhr'?' Wandle die Minuten wieder in eine Uhrzeit um.':'')];
 return {topic,title,story,unit,values,normalized,op,then,first,right,base,answer,result,hints,steps,sentence:reply.replace('#',result)};
}
export type Problem=ReturnType<typeof build>;
export const problems=[lengths,times,weights,money].flatMap((rows,i)=>rows.map(row=>build(row,i)));
export function parse(input:string,u:Unit):number|null{
 const s=input.trim().toLowerCase().replace(/\s+/g,' ');
 if(u==='Uhr'){
  const time=/^(\d{1,2})[:.](\d\d)(?: ?uhr)?$/.exec(s)??/^(\d{1,2})(\d\d)(?: ?uhr)?$/.exec(s);
  return time&&+time[1]<24&&+time[2]<60?+time[1]*60 + +time[2]:null;
 }
 if(u==='€'){
  const cent=/^(\d{1,7}) ?(?:ct|cent)$/.exec(s);
  if(cent)return +cent[1];
  const m=/^(\d{1,5})(?:[,.](\d{1,2}))? ?(?:€|euro)?$/.exec(s);
  return m?Number(m[1])*100+Number((m[2]??'').padEnd(2,'0')):null;
 }
 if(u==='min'){
  const duration=/^(\d{1,3}) ?h(?: ?(\d{1,2}) ?min)?$/.exec(s);
  if(duration&&Number(duration[2]??0)<60)return +duration[1]*60+Number(duration[2]??0);
 }
 const stripped=s.endsWith(u)?s.slice(0,-u.length).trim():s;
 if(!/^(?:\d{1,7}|\d{1,3}(?:[. ]\d{3}){1,2})$/.test(stripped))return null;
 return Number(stripped.replace(/[. ]/g,''));
}
export function feedback(t:Problem,n:number|null){
 const [a,b]=t.values.map(v=>v[2]);
 if(n===null)return t.unit==='Uhr'?'Schreibe die Uhrzeit mit Stunden und Minuten, zum Beispiel 08:05 oder 0805.':t.unit==='€'?'Gib einen Eurobetrag mit höchstens zwei Nachkommastellen ein, zum Beispiel 2,50.':'Gib eine ganze Zahl in '+t.unit+' ein. Prüfe auch die Einheit.';
 if(t.then&&n===t.first)return 'Das erste Zwischenergebnis stimmt. '+t.hints[0];
 if(t.unit==='€'&&n===t.answer*100)return 'Du hast den Betrag in Cent gefunden. 100 Cent ergeben 1 Euro. Setze das Komma zwei Stellen von rechts.';
 if(t.topic===1&&t.unit==='min'&&t.values[1][1].includes('Uhr')&&n===Number(clock(a).replace(':',''))-Number(clock(b).replace(':','')))return 'Eine Stunde hat 60 Minuten. Gehe bis zur nächsten vollen Stunde und zähle von dort weiter.';
 if(n>0&&[10,100,1000].some(f=>n===t.answer*f||n*f===t.answer))return 'Prüfe deine Einheit. '+rules[t.topic];
 if(!t.then&&[a+b,Math.abs(a-b),a*b,a/b].includes(n))return 'Überprüfe die Rechenart. '+t.hints[0];
 if(n===a||n===b)return 'Diese Zahl steht schon im Text. Was musst du damit berechnen?';
 return 'Noch nicht ganz. '+t.hints[0];
}
export const rules=['1 km = 1.000 m · 1 m = 10 dm = 100 cm · 1 cm = 10 mm','1 h = 60 min · 1 Tag = 24 h = 1.440 min','1 t = 1.000 kg · 1 kg = 1.000 g','1 € = 100 ct · 5 ct = 0,05 €'];
export const practiceKey='mathe-kompass-alltag-v1';
export type RecordBook={index:number,scores:number[],help:boolean[]};
export const emptyBook=():RecordBook=>({index:0,scores:problems.map(()=>0),help:problems.map(()=>false)});
export function validBook(input:unknown):input is RecordBook{
 const s=input as RecordBook;
 return !!s&&Number.isInteger(s.index)&&!!problems[s.index]&&Array.isArray(s.scores)&&s.scores.length===problems.length&&s.scores.every(n=>[0,1,2].includes(n))&&Array.isArray(s.help)&&s.help.length===problems.length&&s.help.every(h=>typeof h==='boolean');
}
