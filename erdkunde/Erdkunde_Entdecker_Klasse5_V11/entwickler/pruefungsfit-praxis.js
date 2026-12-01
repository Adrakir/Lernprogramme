/* Praktische Geowerkstatt: ergänzt Prüfungsfit, ohne die vorhandene Klassenarbeit zu ersetzen. */
(function(){
'use strict';
const main=document.getElementById('main');
if(!main)return;
const STORE='erdkunde-pruefungsfit-praxis-v1';
const names=['N','NO','O','SO','S','SW','W','NW'];
const compassTasks=[
 {north:0,target:7,why:'Norden zeigt nach oben. Der See liegt oben links: Nordwest.'},
 {north:6,target:0,why:'Norden zeigt nach links. Rechts davon im Uhrzeigersinn liegt Osten oben.'},
 {north:4,target:2,why:'Norden zeigt nach unten. Der See rechts auf dem Blatt liegt deshalb im Westen.'},
 {north:2,target:3,why:'Norden zeigt nach rechts. Der See rechts unten liegt damit im Nordosten.'},
 {north:0,target:5,why:'Bei Norden oben liegt der See links unten: Südwest.'},
 {north:6,target:3,why:'Norden zeigt nach links. Die Richtung rechts unten ist Südwest.'}
];
const coordTasks=[
 {lat:60,lon:-30},{lat:-30,lon:120},{lat:30,lon:90},
 {lat:-60,lon:-60},{lat:0,lon:0},{lat:30,lon:-120}
];
const entries=[
 {place:'Frankfurt am Main',region:'Hessen',map:'D',cell:'B3'},
 {place:'Frankfurt (Oder)',region:'Brandenburg',map:'F',cell:'C2'},
 {place:'Neustadt (Holstein)',region:'Schleswig-Holstein',map:'A',cell:'D1'},
 {place:'Neustadt an der Weinstraße',region:'Rheinland-Pfalz',map:'E',cell:'A4'},
 {place:'Oldenburg (Oldb)',region:'Niedersachsen',map:'G',cell:'B2'},
 {place:'Oldenburg in Holstein',region:'Schleswig-Holstein',map:'H',cell:'D4'}
];
const atlasTasks=[1,0,3,2,4,5];
const heightTasks=[
 {q:'Wie hoch liegt Punkt A?',mark:'A',opts:['unter 100 m','zwischen 100 und 200 m','zwischen 200 und 300 m','über 400 m'],answer:0,
  why:'Punkt A liegt außerhalb der 100-m-Linie, also im grünen Tiefland unter 100 m.',
  diag:{reason:'Suche zuerst die Höhenlinie, die dem Punkt am nächsten liegt, und lies ihre Zahl ab.',question:'Was verbindet eine Höhenlinie?',choices:['Punkte gleicher Höhe','Orte gleicher Einwohnerzahl'],correct:0,explain:'Eine Höhenlinie verbindet alle Punkte mit derselben Höhe über dem Meeresspiegel.'},
  steps:['Suche Punkt A auf der Karte.','Prüfe, ob A innerhalb oder außerhalb der 100-m-Linie liegt.','A liegt außerhalb der 100-m-Linie: Seine Höhe ist kleiner als 100 m.']},
 {q:'Wie hoch liegt Punkt B?',mark:'B',opts:['unter 100 m','zwischen 100 und 200 m','zwischen 200 und 300 m','zwischen 300 und 400 m'],answer:1,
  why:'Punkt B liegt zwischen der 100-m-Linie und der 200-m-Linie.',
  diag:{reason:'Zwischen zwei Höhenlinien liegt die Höhe immer zwischen den beiden Linienwerten.',question:'Ein Punkt liegt zwischen der 200- und der 300-m-Linie. Wie hoch liegt er?',choices:['zwischen 200 und 300 m','immer genau bei 250 m'],correct:0,explain:'Sicher ablesen lässt sich nur der Bereich zwischen den beiden Linienwerten.'},
  steps:['Finde die beiden Höhenlinien, zwischen denen B liegt.','Lies die Zahlen der beiden Linien ab: 100 und 200.','B liegt also zwischen 100 und 200 m.']},
 {q:'Auf welcher Seite des Berges ist der Hang steiler?',opts:['im Westen (links)','im Osten (rechts)','auf beiden Seiten gleich','das zeigt die Karte nicht'],answer:1,
  why:'Im Osten liegen die Höhenlinien dicht beieinander: Auf kurzer Strecke geht es weit hinauf.',
  diag:{reason:'Vergleiche den Abstand der Höhenlinien: eng bedeutet steil, weit bedeutet flach.',question:'Was bedeuten eng beieinander liegende Höhenlinien?',choices:['einen steilen Hang','flaches Gelände'],correct:0,explain:'Je enger die Höhenlinien liegen, desto steiler ist das Gelände.'},
  steps:['Vergleiche die Abstände der Höhenlinien links und rechts vom Gipfel.','Im Westen (links) sind die Abstände groß: flacher Hang.','Im Osten (rechts) liegen die Linien eng beieinander: Dort ist es steiler.']},
 {q:'Der Gipfel ist 438 m hoch, Punkt B liegt auf etwa 150 m. Wie groß ist der Höhenunterschied ungefähr?',mark:'B',opts:['etwa 290 m','etwa 590 m','etwa 150 m','etwa 440 m'],answer:0,
  why:'438 m − 150 m = 288 m, also rund 290 m Höhenunterschied.',
  diag:{reason:'Höhenunterschied heißt: große Höhe minus kleine Höhe – die Zahlen werden nicht addiert.',question:'Wie berechnest du einen Höhenunterschied?',choices:['obere Höhe minus untere Höhe','beide Höhen zusammenzählen'],correct:0,explain:'Der Höhenunterschied ist die Differenz der beiden Höhenangaben.'},
  steps:['Lies beide Höhen ab: Gipfel 438 m, Punkt B etwa 150 m.','Rechne 438 − 150.','Das Ergebnis ist 288 m, also rund 290 m Höhenunterschied.']},
 {q:'Welche Farbe zeigt auf Karten mit Höhenschichten meist das Tiefland?',opts:['Grün','Dunkelbraun','Blau','Weiß'],answer:0,
  why:'Tiefland wird grün dargestellt. Je höher das Land, desto mehr wechselt die Farbe über Gelb nach Braun.',
  diag:{reason:'Die Höhenschichtfarben folgen einer festen Reihenfolge: Grün (tief) – Gelb – Braun (hoch). Blau steht für Wasser.',question:'Was zeigt die Farbe Blau auf solchen Karten?',choices:['Wasser wie Meere und Seen','besonders tiefes Land'],correct:0,explain:'Blau steht für Meere, Seen und Flüsse – nicht für Landhöhen.'},
  steps:['Erinnere dich an die Reihenfolge der Höhenschichtfarben.','Grün steht für tiefes Land, Gelb für Hügelland, Braun für Gebirge.','Das Tiefland ist also grün.']},
 {q:'Wie hoch liegt Punkt C?',mark:'C',opts:['zwischen 100 und 200 m','zwischen 200 und 300 m','zwischen 300 und 400 m','über 438 m'],answer:2,
  why:'Punkt C liegt innerhalb der 300-m-Linie, aber außerhalb der 400-m-Linie.',
  diag:{reason:'Prüfe beide Nachbarlinien: Innerhalb welcher Linie liegt der Punkt, und außerhalb welcher bleibt er?',question:'Punkt C liegt innerhalb der 300-m-Linie und außerhalb der 400-m-Linie. Was stimmt?',choices:['C liegt zwischen 300 und 400 m','C liegt über 400 m'],correct:0,explain:'Innerhalb der 300er-Linie und außerhalb der 400er-Linie bedeutet: zwischen 300 und 400 m.'},
  steps:['Suche Punkt C in der Nähe des Gipfels.','C liegt innerhalb der 300-m-Linie, aber außerhalb der 400-m-Linie.','Also liegt C zwischen 300 und 400 m.']}
];
const scaleTasks=[
 {q:'Karte im Maßstab 1 : 50.000: Von der Kirche zum Bahnhof misst du 4 cm. Wie weit ist das in Wirklichkeit?',cm:'4 cm',scale:'1 : 50.000',opts:['2 km','4 km','20 km','500 m'],answer:0,
  why:'4 cm × 50.000 = 200.000 cm = 2.000 m = 2 km.',
  diag:{reason:'Multipliziere die Kartenstrecke mit der Maßstabszahl und verwandle danach: 100 cm = 1 m, 1.000 m = 1 km.',question:'Was bedeutet der Maßstab 1 : 50.000?',choices:['1 cm auf der Karte sind 50.000 cm in Wirklichkeit','die Karte zeigt 50.000 Straßen'],correct:0,explain:'Die Maßstabszahl sagt, wie oft die Wirklichkeit für die Karte verkleinert wurde.'},
  steps:['Rechne 4 cm × 50.000 = 200.000 cm.','Verwandle in Meter: 200.000 ÷ 100 = 2.000 m.','Verwandle in Kilometer: 2.000 ÷ 1.000 = 2 km.']},
 {q:'Karte im Maßstab 1 : 10.000: Die Strecke misst 5 cm. Wie weit ist das in Wirklichkeit?',cm:'5 cm',scale:'1 : 10.000',opts:['50 m','500 m','5 km','1 km'],answer:1,
  why:'5 cm × 10.000 = 50.000 cm = 500 m.',
  diag:{reason:'Nach dem Multiplizieren musst du Zentimeter in Meter verwandeln: 100 cm sind 1 m.',question:'Wie viele Zentimeter sind 1 m?',choices:['100 cm','1.000 cm'],correct:0,explain:'1 m hat 100 cm. Deshalb teilst du das Zwischenergebnis durch 100.'},
  steps:['Rechne 5 cm × 10.000 = 50.000 cm.','Verwandle in Meter: 50.000 ÷ 100 = 500 m.','500 m sind ein halber Kilometer.']},
 {q:'Karte im Maßstab 1 : 100.000: Die Strecke misst 3 cm. Wie weit ist das in Wirklichkeit?',cm:'3 cm',scale:'1 : 100.000',opts:['300 m','30 km','3 km','1 km'],answer:2,
  why:'Bei 1 : 100.000 entspricht 1 cm genau 1 km. 3 cm sind also 3 km.',
  diag:{reason:'Merksatz: Bei 1 : 100.000 ist 1 cm auf der Karte 1 km in Wirklichkeit.',question:'Wie weit ist 1 cm bei 1 : 100.000 in Wirklichkeit?',choices:['1 km','10 km'],correct:0,explain:'100.000 cm sind 1.000 m, also genau 1 km.'},
  steps:['1 cm × 100.000 = 100.000 cm.','100.000 cm = 1.000 m = 1 km. 1 cm entspricht also 1 km.','3 cm × 1 km = 3 km.']},
 {q:'Karte im Maßstab 1 : 25.000: Die Strecke misst 8 cm. Wie weit ist das in Wirklichkeit?',cm:'8 cm',scale:'1 : 25.000',opts:['800 m','20 km','2 km','8 km'],answer:2,
  why:'8 cm × 25.000 = 200.000 cm = 2.000 m = 2 km.',
  diag:{reason:'Rechne Schritt für Schritt und kontrolliere die Einheiten: erst cm, dann m, dann km.',question:'Was rechnest du zuerst?',choices:['Kartenstrecke × Maßstabszahl','Kartenstrecke ÷ Maßstabszahl'],correct:0,explain:'Die Wirklichkeit ist größer als die Karte – deshalb wird multipliziert.'},
  steps:['Rechne 8 cm × 25.000 = 200.000 cm.','Verwandle in Meter: 200.000 ÷ 100 = 2.000 m.','Verwandle in Kilometer: 2.000 ÷ 1.000 = 2 km.']},
 {q:'In Wirklichkeit sind Kirche und Bahnhof 6 km voneinander entfernt. Wie lang ist die Strecke auf einer Karte im Maßstab 1 : 200.000?',cm:'? cm',scale:'1 : 200.000',opts:['3 cm','6 cm','12 cm','30 cm'],answer:0,
  why:'6 km = 600.000 cm. 600.000 ÷ 200.000 = 3 cm auf der Karte.',
  diag:{reason:'Von der Wirklichkeit zur Karte rechnest du rückwärts: erst km in cm verwandeln, dann durch die Maßstabszahl teilen.',question:'Wie kommst du von der Wirklichkeit zur Kartenstrecke?',choices:['durch die Maßstabszahl teilen','mit der Maßstabszahl malnehmen'],correct:0,explain:'Die Karte ist kleiner als die Wirklichkeit – deshalb wird geteilt.'},
  steps:['Verwandle 6 km in Zentimeter: 6 × 100.000 = 600.000 cm.','Teile durch die Maßstabszahl: 600.000 ÷ 200.000 = 3.','Die Strecke ist auf der Karte 3 cm lang.']},
 {q:'Karte im Maßstab 1 : 50.000: Die Strecke misst 7 cm. Wie weit ist das in Wirklichkeit?',cm:'7 cm',scale:'1 : 50.000',opts:['7 km','3,5 km','35 km','350 m'],answer:1,
  why:'7 cm × 50.000 = 350.000 cm = 3.500 m = 3,5 km.',
  diag:{reason:'Bei 1 : 50.000 entspricht 1 cm genau 500 m, also einem halben Kilometer.',question:'Wie weit ist 1 cm bei 1 : 50.000 in Wirklichkeit?',choices:['500 m','5 km'],correct:0,explain:'50.000 cm sind 500 m. 7 × 500 m ergeben 3.500 m, also 3,5 km.'},
  steps:['Rechne 7 cm × 50.000 = 350.000 cm.','Verwandle in Meter: 350.000 ÷ 100 = 3.500 m.','Verwandle in Kilometer: 3.500 ÷ 1.000 = 3,5 km.']}
];
const profileTasks=[
 {q:'Die rote Linie führt von W (Westen) nach O (Osten) über den Berg. Welches Höhenprofil passt zu dieser Linie?',opts:['Profil 1','Profil 2','Profil 3','keines davon'],answer:1,
  why:'Der Westhang steigt flach an, der Osthang ist steil. Das zeigt Profil 2: links flach, rechts steil, Gipfel rechts der Mitte.',
  diag:{reason:'Vergleiche die Linienabstände auf der Karte mit den Hängen im Profil: weite Abstände bedeuten flach, enge Abstände bedeuten steil.',question:'Was bedeutet ein flacher Anstieg im Höhenprofil?',choices:['weit auseinanderliegende Höhenlinien','eng beieinanderliegende Höhenlinien'],correct:0,explain:'Weite Abstände zwischen den Höhenlinien bedeuten flaches Gelände.'},
  steps:['Verfolge die rote Linie von W nach O über den Berg.','Im Westen sind die Abstände der Höhenlinien groß: Das Profil steigt flach an.','Im Osten liegen die Linien eng: Das Profil fällt steil ab – das passt zu Profil 2.']},
 {q:'Was zeigt ein Höhenprofil?',opts:['einen seitlichen Schnitt durch das Gelände','die Landschaft von oben','ein Foto der Landschaft','die Temperatur entlang des Weges'],answer:0,
  why:'Ein Höhenprofil ist ein seitlicher Schnitt: Es zeigt, wie hoch das Gelände entlang einer Linie ist.',
  diag:{reason:'Karte und Profil zeigen dasselbe Gelände aus verschiedenen Blickrichtungen.',question:'Aus welcher Blickrichtung zeigt das Höhenprofil das Gelände?',choices:['von der Seite','von oben'],correct:0,explain:'Das Höhenprofil zeigt den Höhenverlauf wie von der Seite; die Karte zeigt ihn von oben.'},
  steps:['Die Karte zeigt das Gelände von oben.','Das Höhenprofil schneidet das Gelände entlang der roten Linie durch.','Du siehst den Höhenverlauf wie von der Seite.']},
 {q:'Warum ist das passende Profil auf der Ostseite so steil?',opts:['weil dort die Höhenlinien eng beieinander liegen','weil dort ein Fluss fließt','weil die Karte dort zu Ende ist','weil Profile rechts immer steil sind'],answer:0,
  why:'Auf der Ostseite liegen die Höhenlinien eng beieinander: Auf kurzer Strecke ändert sich die Höhe stark.',
  diag:{reason:'Der Abstand der Höhenlinien verrät die Steilheit – nicht die Lage auf dem Blatt.',question:'Was bedeuten enge Höhenlinien?',choices:['steiles Gelände','flaches Gelände'],correct:0,explain:'Je enger die Höhenlinien, desto steiler das Gelände.'},
  steps:['Schau auf die Ostseite der Karte.','Dort liegen die Höhenlinien eng beieinander.','Enge Abstände bedeuten steiles Gelände – das Profil ist dort steil.']},
 {q:'Wo liegt der Gipfel im passenden Höhenprofil?',opts:['genau in der Mitte','rechts der Mitte','ganz am linken Rand','ganz am rechten Rand'],answer:1,
  why:'Die höchste Höhenlinie (400 m) liegt östlich der Kartenmitte. Deshalb liegt der Gipfel im Profil rechts der Mitte.',
  diag:{reason:'Der Gipfel liegt im Profil dort, wo die Linie die höchste Höhenlinie der Karte kreuzt.',question:'Wo findest du den Gipfel auf der Karte?',choices:['innerhalb der höchsten Höhenlinie','am Rand der Karte'],correct:0,explain:'Der Gipfel liegt innerhalb der höchsten geschlossenen Höhenlinie.'},
  steps:['Suche die höchste Höhenlinie (400 m) auf der Karte.','Sie liegt östlich der Kartenmitte.','Im Profil von W nach O liegt der Gipfel deshalb rechts der Mitte.']},
 {q:'Wie hoch ist der höchste Punkt des Profils?',opts:['438 m','400 m','300 m','500 m'],answer:0,
  why:'Die Gipfelhöhe ist auf der Karte mit 438 m angegeben. Die 400-m-Linie ist nur die letzte Höhenlinie darunter.',
  diag:{reason:'Die Höhenzahl am Gipfelzeichen gibt die genaue Höhe an – Höhenlinien zeigen nur volle 100-m-Stufen.',question:'Was zeigt die Zahl 438 m neben dem Gipfelzeichen?',choices:['die genaue Höhe des Gipfels','die Länge des Weges'],correct:0,explain:'Die Zahl am Gipfelzeichen ist die genaue Gipfelhöhe.'},
  steps:['Suche das Gipfelzeichen ▲ auf der Karte.','Daneben steht die genaue Höhe: 438 m.','Das Profil steigt also bis auf 438 m an.']},
 {q:'Du wanderst im passenden Profil von O (rechts) über den Gipfel nach W (links). Wie verläuft dein Weg?',opts:['erst steil hinauf, dann flach hinunter','erst flach hinauf, dann steil hinunter','die ganze Zeit gleich steil','nur bergab'],answer:0,
  why:'Von Osten geht es steil hinauf zum Gipfel, danach im Westen flach hinunter.',
  diag:{reason:'Lies das Profil in Gehrichtung: rechts beginnt der steile Osthang, links folgt der flache Westhang.',question:'Welcher Hang des Berges ist steiler?',choices:['der Osthang','der Westhang'],correct:0,explain:'Im Osten liegen die Höhenlinien eng: Der Osthang ist steiler.'},
  steps:['Starte rechts im Profil (Osten): Der Hang ist steil.','Über den Gipfel geht es weiter nach Westen.','Der Westhang ist flach: Du gehst gemütlich hinunter.']}
];
const choiceSets={hoehe:heightTasks,scale:scaleTasks,profil:profileTasks};
const totals={grid:coordTasks.length,compass:compassTasks.length,atlas:atlasTasks.length,hoehe:heightTasks.length,scale:scaleTasks.length,profil:profileTasks.length};
const titles={grid:'Koordinaten am Schnittpunkt setzen',compass:'Nordpfeil und Himmelsrichtungen',atlas:'Atlasregister und Planquadrat',hoehe:'Höhenlinien und Höhen lesen',scale:'Maßstab und Entfernung',profil:'Höhenprofil erkennen'};
let results={};try{results=JSON.parse(localStorage.getItem(STORE)||'{}')||{}}catch(e){}
let s={view:'home',station:'grid',index:0,score:0,checked:false,hint:false,feedback:'',selected:false,lat:0,lon:0,direction:null,entry:null,cell:null,mistakes:[],diagnosis:null,currentCorrect:false,reflectChoice:null,reflectDone:false,reflectMessage:''};
function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','"':'&quot;',"'":'&#39;'}[c]));}
function btn(label,action,cls){return '<button type="button" class="'+(cls||'pf-quiet')+'" data-praxis="'+esc(action)+'">'+esc(label)+'</button>';}
function coord(lat,lon){
 const c=(v,p,n)=>v===0?'0°':Math.abs(v)+'° '+(v>0?p:n);
 return c(lat,'N','S')+' / '+c(lon,'O','W');
}
function gridX(lon){return 360+lon*5/3;}
function gridY(lat){return 210-lat*5/3;}
function gridPicture(){
 let svg='<svg data-praxis-map="grid" viewBox="0 0 720 430" role="img" tabindex="0" aria-label="Gradnetz-Modell. Tippe den Schnittpunkt an oder verwende die Richtungstasten. Längengrade von 180 Grad West bis 180 Grad Ost, Breitengrade von 90 Grad Nord bis 90 Grad Süd." xmlns="http://www.w3.org/2000/svg">';
 svg+='<rect x="60" y="60" width="600" height="300" fill="#f3f8fa" stroke="#274b62" stroke-width="3"/>';
 for(let lon=-180;lon<=180;lon+=30){
  const x=gridX(lon);svg+='<path d="M'+x+' 60V360" stroke="'+(lon===0?'#9b4a7b':'#afcbd7')+'" stroke-width="'+(lon===0?3:1.5)+'"/>';
  if(lon%60===0)svg+='<text x="'+x+'" y="389" text-anchor="middle" font-size="15" fill="#18394b">'+(lon===0?'0°':Math.abs(lon)+'°'+(lon>0?'O':'W'))+'</text>';
 }
 for(let lat=-90;lat<=90;lat+=30){
  const y=gridY(lat);svg+='<path d="M60 '+y+' H660" stroke="'+(lat===0?'#146d9a':'#afcbd7')+'" stroke-width="'+(lat===0?3:1.5)+'"/>';
  svg+='<text x="49" y="'+(y+5)+'" text-anchor="end" font-size="15" fill="#18394b">'+(lat===0?'0°':Math.abs(lat)+'°'+(lat>0?'N':'S'))+'</text>';
 }
 if(s.selected)svg+='<circle cx="'+gridX(s.lon)+'" cy="'+gridY(s.lat)+'" r="12" fill="#d65b21" stroke="#fff" stroke-width="3"/><circle cx="'+gridX(s.lon)+'" cy="'+gridY(s.lat)+'" r="17" fill="none" stroke="#a64116" stroke-width="2"/>';
 if(s.checked){
  const t=coordTasks[s.index],x=gridX(t.lon),y=gridY(t.lat);
  svg+='<path class="praxis-solution" d="M60 '+y+' H'+x+' V360" fill="none" stroke="#13845e" stroke-width="5" stroke-dasharray="8 6"/>';
  svg+='<circle cx="'+x+'" cy="'+y+'" r="10" fill="#13845e" stroke="#fff" stroke-width="3"/>';
 }
 svg+='</svg>';
 return '<figure class="praxis-map">'+svg+'<figcaption>Modell des Gradnetzes ohne Ländergrenzen, nicht flächentreu. Die Punkte liegen auf 30°-Schritten. <b>Orange</b> ist deine Markierung; <b>Grün</b> zeigt nach dem Prüfen die Lösung.</figcaption></figure>';
}
function point(dir,r){const a=(dir*45-90)*Math.PI/180;return [Math.round(360+Math.cos(a)*r),Math.round(207+Math.sin(a)*r)];}
function compassPicture(){
 const t=compassTasks[s.index],n=point(t.north,111),m=point(t.target,113);
 let svg='<svg viewBox="0 0 720 420" role="img" aria-label="Gedrehter Kartenplan. Der rote Nordpfeil zeigt in eine andere Richtung als die Bildschirmoberkante. Der blaue Punkt ist der See." xmlns="http://www.w3.org/2000/svg">';
 svg+='<rect width="720" height="420" rx="16" fill="#f2f7f8"/><circle cx="360" cy="207" r="149" fill="#e4f0e5" stroke="#456877" stroke-width="3"/>';
 for(let i=0;i<8;i++){const a=point(i,145);svg+='<path d="M360 207 L'+a[0]+' '+a[1]+'" stroke="#aabec2" stroke-width="1.5"/>';}
 svg+='<circle cx="360" cy="207" r="18" fill="#735444" stroke="#fff" stroke-width="3"/><text x="360" y="215" text-anchor="middle" fill="white" font-size="22">H</text>';
 svg+='<path d="M360 207 L'+n[0]+' '+n[1]+'" stroke="#bb352c" stroke-width="9" stroke-linecap="round"/><circle cx="'+n[0]+'" cy="'+n[1]+'" r="20" fill="#a52d25"/><text x="'+n[0]+'" y="'+(n[1]+7)+'" text-anchor="middle" font-size="22" font-weight="800" fill="white">N</text>';
 svg+='<circle cx="'+m[0]+'" cy="'+m[1]+'" r="16" fill="#1766a1" stroke="#fff" stroke-width="4"/>';
 svg+='<text x="'+m[0]+'" y="'+(m[1]+37)+'" text-anchor="middle" font-size="17" font-weight="700" fill="#17445c">See</text>';
 svg+='<text x="360" y="401" text-anchor="middle" font-size="17" fill="#274b62">H = Haus · rot = Nordpfeil · blau = See</text></svg>';
 return '<figure class="praxis-map">'+svg+'<figcaption>Eine Karte darf gedreht sein. Richte deine Entscheidung immer nach dem roten Nordpfeil, nicht nach dem Bildschirmrand.</figcaption></figure>';
}
function atlasPicture(){
 let h='<div class="praxis-register" aria-label="Modell eines Atlasregisters"><h3>Register (Modell)</h3><p class="pf-small">Das Register enthält mehrere gleichnamige Orte. Vergleiche deshalb immer Bundesland und Ort.</p><div class="praxis-register-list">';
 entries.forEach((e,i)=>{h+=btn(e.place+' · '+e.region+' · Karte '+e.map+' · '+e.cell,'entry:'+i,s.entry===i?'praxis-active':'pf-quiet');});
 h+='</div></div><h3>Auf der gewählten Karte: Welches Planquadrat?</h3><div class="praxis-plan" role="group" aria-label="Vier mal vier Felder. Buchstabe bezeichnet die Spalte, Zahl die Zeile.">';
 h+='<div aria-hidden="true"></div>';for(const l of 'ABCD')h+='<span class="praxis-axis">'+l+'</span>';
 for(let row=1;row<=4;row++){h+='<span class="praxis-axis">'+row+'</span>';for(const col of 'ABCD'){let val=col+row;h+=btn(val,'cell:'+val,s.cell===val?'praxis-active':'praxis-cell');}}
 return h+'</div><p class="pf-small">Dies ist ein eigens erstelltes Übungsregister – die Seitenzahlen und Kartenverweise eines echten Schulatlas können anders sein.</p>';
}
function heightPicture(t){
 const pts={A:[150,340],B:[230,305],C:[390,258]};
 let svg='<svg viewBox="0 0 720 430" role="img" aria-label="Modellkarte eines Berges mit Höhenlinien bei 100, 200, 300 und 400 Metern. Im Westen liegen die Linien weit auseinander, im Osten eng. Die Punkte A, B und C sind markiert; der Gipfel ist 438 Meter hoch." xmlns="http://www.w3.org/2000/svg">';
 svg+='<rect width="720" height="430" rx="16" fill="#bedca6"/>';
 const rings=[[380,255,150,'#e3ecab','100'],[410,180,105,'#f1dc96','200'],[435,130,80,'#e2b377','300'],[455,52,33,'#c98f5f','400']];
 for(const ring of rings){
  const cx=ring[0],rx=ring[1],ry=ring[2];
  svg+='<ellipse cx="'+cx+'" cy="215" rx="'+rx+'" ry="'+ry+'" fill="'+ring[3]+'" stroke="#7c4f2a" stroke-width="2.5"/>';
  svg+='<text x="'+(cx-rx+8)+'" y="210" font-size="15" font-weight="700" fill="#5d3a1c">'+ring[4]+'</text>';
 }
 svg+='<path d="M447 222 L455 206 L463 222 Z" fill="#6b4423"/><text x="455" y="243" text-anchor="middle" font-size="15" font-weight="700" fill="#4c2f14">438 m</text>';
 svg+='<text x="96" y="400" font-size="16" font-weight="700" fill="#2d4a22">Westen</text><text x="624" y="400" text-anchor="end" font-size="16" font-weight="700" fill="#2d4a22">Osten</text>';
 for(const k in pts){
  const x=pts[k][0],y=pts[k][1];
  svg+='<circle cx="'+x+'" cy="'+y+'" r="11" fill="#1766a1" stroke="#fff" stroke-width="3"/><text x="'+x+'" y="'+(y-18)+'" text-anchor="middle" font-size="18" font-weight="800" fill="#123c57">'+k+'</text>';
  if(s.checked&&t.mark===k)svg+='<circle class="praxis-solution" cx="'+x+'" cy="'+y+'" r="19" fill="none" stroke="#13845e" stroke-width="4" stroke-dasharray="7 5"/>';
 }
 svg+='</svg>';
 return '<figure class="praxis-map">'+svg+'<figcaption>Modellkarte eines Berges, nicht maßstabsgetreu. Braune Linien sind Höhenlinien im Abstand von 100 m. <b>Grün</b> ist tiefes Land, über <b>Gelb</b> wird es nach <b>Braun</b> immer höher. Nach dem Prüfen wird der gefragte Punkt grün umrandet.</figcaption></figure>';
}
function scalePicture(t){
 let svg='<svg viewBox="0 0 720 300" role="img" aria-label="Übungskarte mit Kirche links und Bahnhof rechts. Dazwischen ist die gemessene Strecke rot eingezeichnet. Unten steht der Maßstab '+t.scale+'." xmlns="http://www.w3.org/2000/svg">';
 svg+='<rect width="720" height="300" rx="16" fill="#eef5ec"/>';
 svg+='<path d="M0 210 H720" stroke="#d7dfd3" stroke-width="26"/><path d="M240 0 V300" stroke="#d7dfd3" stroke-width="20"/>';
 svg+='<text x="140" y="140" text-anchor="middle" font-size="42">⛪</text><text x="140" y="178" text-anchor="middle" font-size="16" font-weight="700" fill="#173549">Kirche</text>';
 svg+='<text x="580" y="140" text-anchor="middle" font-size="42">🚉</text><text x="580" y="178" text-anchor="middle" font-size="16" font-weight="700" fill="#173549">Bahnhof</text>';
 svg+='<path d="M178 96 V124 M542 96 V124" stroke="#bb352c" stroke-width="3"/><path d="M178 110 H542" stroke="#bb352c" stroke-width="3" stroke-dasharray="10 6"/>';
 svg+='<text x="360" y="92" text-anchor="middle" font-size="19" font-weight="800" fill="#8f2a22">'+esc(t.cm)+' auf der Karte</text>';
 svg+='<rect x="190" y="238" width="340" height="46" rx="9" fill="#ffffff" stroke="#456877" stroke-width="2"/><text x="360" y="268" text-anchor="middle" font-size="20" font-weight="800" fill="#173549">Maßstab '+esc(t.scale)+'</text>';
 svg+='</svg>';
 return '<figure class="praxis-map">'+svg+'<figcaption>Übungskarte (Modell). Die rote Strecke ist bereits gemessen. Rechne mit der Maßstabszahl: 1 cm auf der Karte entspricht der Maßstabszahl in Zentimetern in Wirklichkeit.</figcaption></figure>';
}
function profilePicture(t){
 let svg='<svg viewBox="0 0 720 480" role="img" aria-label="Oben eine Modellkarte des Berges mit einer roten Schnittlinie von W im Westen nach O im Osten. Darunter drei Höhenprofile zur Auswahl: Profil 1 ist symmetrisch, Profil 2 steigt links flach an und fällt rechts steil ab, Profil 3 ist links steil und rechts flach." xmlns="http://www.w3.org/2000/svg">';
 svg+='<rect x="0" y="0" width="720" height="295" rx="16" fill="#bedca6"/>';
 const rings=[[380,230,108,'#e3ecab','100'],[405,160,78,'#f1dc96','200'],[428,115,57,'#e2b377','300'],[448,46,24,'#c98f5f','400']];
 for(const ring of rings){
  const cx=ring[0],rx=ring[1],ry=ring[2];
  svg+='<ellipse cx="'+cx+'" cy="150" rx="'+rx+'" ry="'+ry+'" fill="'+ring[3]+'" stroke="#7c4f2a" stroke-width="2.5"/>';
  svg+='<text x="'+(cx-rx+8)+'" y="132" font-size="15" font-weight="700" fill="#5d3a1c">'+ring[4]+'</text>';
 }
 svg+='<path d="M442 156 L448 143 L454 156 Z" fill="#6b4423"/><text x="448" y="175" text-anchor="middle" font-size="14" font-weight="700" fill="#4c2f14">438 m</text>';
 svg+='<path d="M70 150 H650" stroke="#bb352c" stroke-width="4" stroke-dasharray="12 7"/>';
 svg+='<circle cx="70" cy="150" r="13" fill="#bb352c"/><text x="70" y="156" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">W</text>';
 svg+='<circle cx="650" cy="150" r="13" fill="#bb352c"/><text x="650" y="156" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">O</text>';
 const shapes=['M8 135 L106 30 L205 135','M8 135 L150 35 L205 135','M8 135 L60 35 L205 135'];
 for(let i=0;i<3;i++){
  const ox=20+i*233,oy=310;
  const correct=s.checked&&t.opts[t.answer]==='Profil '+(i+1);
  svg+='<rect x="'+ox+'" y="'+oy+'" width="213" height="150" rx="10" fill="#ffffff" stroke="'+(correct?'#13845e':'#456877')+'" stroke-width="'+(correct?5:2)+'"'+(correct?' class="praxis-solution"':'')+'/>';
  svg+='<text x="'+(ox+106)+'" y="'+(oy+22)+'" text-anchor="middle" font-size="16" font-weight="800" fill="#173549">Profil '+(i+1)+'</text>';
  svg+='<path d="'+shapes[i].replace(/([ML])(\d+) (\d+)/g,(m,c,x,y)=>c+(ox+Number(x))+' '+(oy+Number(y)))+' Z" fill="#e2b377" stroke="#7c4f2a" stroke-width="2.5"/>';
  svg+='<path d="M'+(ox+8)+' '+(oy+135)+' H'+(ox+205)+'" stroke="#456877" stroke-width="2"/>';
  svg+='<text x="'+(ox+14)+'" y="'+(oy+131)+'" font-size="13" font-weight="700" fill="#17445c">W</text><text x="'+(ox+199)+'" y="'+(oy+131)+'" text-anchor="end" font-size="13" font-weight="700" fill="#17445c">O</text>';
 }
 svg+='</svg>';
 return '<figure class="praxis-map">'+svg+'<figcaption>Oben die Modellkarte mit der roten Schnittlinie von <b>W</b> nach <b>O</b>, darunter drei mögliche Höhenprofile. Nach dem Prüfen wird das passende Profil grün umrandet.</figcaption></figure>';
}
function task(){
 let h='<div class="pf-top">'+btn('← Praxisübersicht','home')+'<span>Station '+(s.index+1)+' / '+totals[s.station]+'</span></div><h1>'+esc(titles[s.station])+'</h1>';
 h+='<div class="pf-progress" aria-label="Fortschritt"><span style="width:'+Math.round((s.index+1)/totals[s.station]*100)+'%"></span></div>';
 if(s.station==='grid'){
  const t=coordTasks[s.index];h+='<p class="praxis-instruction"><b>Auftrag:</b> Setze den Punkt <strong>'+coord(t.lat,t.lon)+'</strong> ins Gradnetz.</p>';
  h+=gridPicture()+'<p>Deine Markierung: <b>'+esc(s.selected?coord(s.lat,s.lon):'noch keine')+'</b>.</p>';
  if(!s.checked)h+='<div class="praxis-arrows" aria-label="Markierung in 30-Grad-Schritten bewegen">'+btn('← 30° W','move:west')+btn('30° N ↑','move:north')+btn('30° S ↓','move:south')+btn('30° O →','move:east')+'</div>';
 }else if(s.station==='compass'){
  h+='<p class="praxis-instruction"><b>Auftrag:</b> In welcher Himmelsrichtung liegt der See vom Haus aus?</p>'+compassPicture();
  if(!s.checked)h+='<div class="praxis-directions" role="group" aria-label="Himmelsrichtung wählen">'+names.map((name,i)=>btn(name,'answer:'+i,s.direction===i?'praxis-active':'pf-quiet')).join('')+'</div>';
  else h+='<p>Deine Wahl: <b>'+esc(s.direction===null?'keine':names[s.direction])+'</b>.</p>';
 }else if(choiceSets[s.station]){
  const t=choiceSets[s.station][s.index];
  h+='<p class="praxis-instruction"><b>Auftrag:</b> '+esc(t.q)+'</p>'+(s.station==='hoehe'?heightPicture(t):s.station==='scale'?scalePicture(t):profilePicture(t));
  if(!s.checked)h+='<div class="praxis-options" role="group" aria-label="Antwort wählen">'+t.opts.map((o,i)=>btn(o,'answer:'+i,s.direction===i?'praxis-active':'pf-quiet')).join('')+'</div>';
  else h+='<p>Deine Wahl: <b>'+esc(s.direction===null?'keine':t.opts[s.direction])+'</b>.</p>';
 }else{
  const e=entries[atlasTasks[s.index]];
  h+='<p class="praxis-instruction"><b>Auftrag:</b> Finde <strong>'+esc(e.place)+'</strong> in <strong>'+esc(e.region)+'</strong>. Wähle den richtigen Registereintrag und das dazugehörige Planquadrat.</p>';
  h+=atlasPicture()+'<p>Auswahl: <b>'+esc(s.entry===null?'kein Registereintrag':entries[s.entry].place+' – Karte '+entries[s.entry].map)+'</b> · Feld <b>'+esc(s.cell||'offen')+'</b>.</p>';
 }
 if(s.hint&&!s.checked){
  const hints={grid:'Breite zuerst: Vom Äquator (0°) nach Norden (+) oder Süden (−). Danach vom Nullmeridian (0°) nach Osten (+) oder Westen (−).',compass:'Stell dir vor, du drehst das Blatt so, dass der Nordpfeil nach oben zeigt. Wo liegt dann der See?',atlas:'Lies den Ortsnamen und die Region genau. Im Register steht die Karte mit dem Suchfeld; Buchstaben sind Spalten, Zahlen sind Zeilen.',hoehe:'Verfolge die Höhenlinie bis zu ihrer Zahl. Zwischen zwei Linien liegt die Höhe zwischen beiden Werten. Enge Linien bedeuten steiles Gelände.',scale:'1 cm auf der Karte entspricht der Maßstabszahl in Zentimetern. Verwandle danach: 100 cm = 1 m und 1.000 m = 1 km.',profil:'Gehe die rote Linie auf der Karte entlang: Wo die Höhenlinien weit auseinanderliegen, steigt das Profil flach an; wo sie eng liegen, wird es steil.'};
  h+='<div class="pf-hint" role="note"><b>Gustavs Tipp:</b> '+esc(hints[s.station])+'</div>';
 }
 if(s.feedback)h+='<div class="praxis-feedback" role="status">'+s.feedback+'</div>';
 if(s.checked&&!s.currentCorrect)h+=understandingCheck();
 if(!s.checked)h+='<div class="pf-controls">'+btn('Gustavs Tipp','hint')+btn('Meine Lösung prüfen','check','pf-main')+'</div>';
 else h+='<div class="pf-controls">'+btn(s.index===totals[s.station]-1?'Ergebnis ansehen':'Nächste Aufgabe →','next','pf-main')+'</div>';
 return h;
}
function home(){
 let h='<div class="pf-top"><button type="button" class="pf-quiet" data-pf="overview">← Prüfungsfit</button><span>Aktives Lernen · Klasse 5</span></div>';
 h+='<h1>🌍 Gustavs Geowerkstatt</h1><p>Hier schaust du nicht nur zu: Du setzt Punkte, orientierst dich auf einer gedrehten Karte, findest Planquadrate, liest Höhenlinien, erkennst Höhenprofile und rechnest mit dem Maßstab. Jede Station hat sechs Aufgaben und erklärt Fehler unmittelbar.</p>';
 h+='<div class="pf-grid">';
 for(const key of ['grid','compass','atlas','hoehe','scale','profil']){
  const intro={grid:'Koordinaten auf einem Gradnetz selbst markieren – mit Fingertipp oder Richtungstasten.',compass:'Den Nordpfeil lesen, selbst wenn die Karte auf dem Kopf steht.',atlas:'Gleichnamige Orte auseinanderhalten und das richtige Suchfeld finden.',hoehe:'Höhenlinien lesen, steile Hänge erkennen und Höhenunterschiede berechnen.',scale:'Mit dem Maßstab echte Entfernungen aus der Karte berechnen.',profil:'Zur Schnittlinie auf der Karte das passende Höhenprofil finden.'}[key];
  const score=results[key];h+='<article class="pf-tile"><h2>'+esc(titles[key])+'</h2><p>'+esc(intro)+'</p><p class="pf-small">'+(score?'Letzter Durchgang: '+score.score+'/'+score.total+' korrekt'+(score.errors?' · '+score.errors+' Aufgabe(n) wiederholen':''):'Noch nicht ausprobiert')+'</p>'+btn('Station üben','start:'+key,'pf-main')+'</article>';
 }
 h+='</div><div class="pf-end"><h2>Danach die komplette Klassenarbeit</h2><p>Die vorhandene interaktive Klassenarbeit mit 18 Aufgaben, Zeichnungen und bebilderten Lösungswegen bleibt erhalten.</p><button type="button" data-pf="classwork" class="pf-main">Zur interaktiven Klassenarbeit</button></div>';
 return h;
}
function summary(){
 let h='<div class="pf-top">'+btn('← Praxisübersicht','home')+'<span>Auswertung</span></div><h1>'+esc(titles[s.station])+' geschafft!</h1>';
 h+='<p class="pf-goal"><b>'+s.score+' von '+totals[s.station]+' Aufgaben</b> richtig. Das ist eine Lernrückmeldung, keine Note.</p>';
 h+='<p>'+(s.score===totals[s.station]?'Sehr gut: Du kannst die Aufgabe jetzt auch im Schulatlas probieren.':'Übe die Station erneut. Lies bei einer falschen Antwort erst die Begründung und probiere es danach ohne Tipp.')+'</p>';
 if(s.mistakes.length){const understood=s.mistakes.filter(m=>m.understood).length;
 h+='<section class="praxis-review" aria-label="Übungen zum Wiederholen"><h2>Diese Aufgaben übe ich noch einmal</h2><p><strong>'+understood+' von '+s.mistakes.length+' Verstehensfragen</strong> richtig beantwortet. Die Prüfungswertung bleibt unverändert.</p><ol>'+s.mistakes.map(m=>'<li>Aufgabe '+(m.index+1)+': <strong>'+esc(m.expected)+'</strong> – '+esc(m.reason)+' <span class="praxis-learning-status">'+(m.understood?'✓ Denkfehler erklärt':'○ Erklärung noch offen')+'</span></li>').join('')+'</ol><p>Übe den passenden Lernweg mit Gustav und versuche anschließend die Station noch einmal ohne Hilfe.</p>'+btn('Passenden Lernweg mit Gustav öffnen','train','pf-main')+'</section>';}
 h+='<div class="pf-controls">'+btn('Noch einmal üben','start:'+s.station,'pf-main')+btn('Andere Station','home')+'<button type="button" class="pf-quiet" data-pf="classwork">Zur Klassenarbeit</button></div>';
 return h;
}
function render(){
 const content=s.view==='home'?home():s.view==='task'?task():summary();
 main.innerHTML='<section id="pf-root" class="pf-panel praxis-root">'+content+'</section>';
 const heading=main.querySelector('h1');if(heading)heading.setAttribute('tabindex','-1');const restore=s.restoreAction&&main.querySelector('[data-praxis="'+s.restoreAction+'"]');if(restore&&typeof restore.focus==='function')restore.focus({preventScroll:true});else if(s.focusHeading&&heading&&typeof heading.focus==='function')heading.focus({preventScroll:true});s.restoreAction=null;s.focusHeading=false;
}
function start(station){
 if(!Object.prototype.hasOwnProperty.call(totals,station))return;
 s={view:'task',station,index:0,score:0,checked:false,hint:false,feedback:'',selected:false,lat:0,lon:0,direction:null,entry:null,cell:null,mistakes:[],diagnosis:null,currentCorrect:false,reflectChoice:null,reflectDone:false,reflectMessage:''};
 s.focusHeading=true;render();
}

function diagnoseMistake(){
 const q=(question,choices,correct,explain)=>({question,choices,correct,explain});
 if(choiceSets[s.station]){
  const d=choiceSets[s.station][s.index].diag;
  return {reason:d.reason,...q(d.question,d.choices,d.correct,d.explain)};
 }
 if(s.station==='grid'){
  const t=coordTasks[s.index],latOK=s.lat===t.lat,lonOK=s.lon===t.lon;
  if(s.lat===t.lon&&s.lon===t.lat&&!latOK&&!lonOK)
   return {reason:'Du hast Breite und Länge vertauscht. Lies zuerst den Wert mit N/S und danach den mit O/W.',...q('Welche Angabe liest du zuerst?',['Breite (N/S)','Länge (O/W)'],0,'Erst geografische Breite, dann geografische Länge.')};
  if(latOK&&!lonOK)
   return {reason:'Die Breite stimmt schon! Prüfe die Länge: W bedeutet links vom Nullmeridian und O rechts.',...q('Welche Angabe führt nach Osten oder Westen?',['Breite (N/S)','Länge (O/W)'],1,'Ost und West gehören zur geografischen Länge.')};
  if(!latOK&&lonOK)
   return {reason:'Die Länge stimmt schon! Prüfe die Breite: N führt vom Äquator nach Norden, S nach Süden.',...q('Welche Angabe führt nach Norden oder Süden?',['Breite (N/S)','Länge (O/W)'],0,'Nord und Süd gehören zur geografischen Breite.')};
  return {reason:'Beide Koordinaten müssen stimmen. Suche erst die Breitenlinie und dann die Längenlinie.',...q('Wie findest du einen Schnittpunkt?',['Erst Breite, dann Länge','Erst Farbe, dann Himmelsrichtung'],0,'Breite und Länge ergeben zusammen einen Schnittpunkt.')};
 }
 if(s.station==='compass'){
  const t=compassTasks[s.index],byScreen=s.direction===t.target&&t.north!==0;
  return {reason:byScreen?'Du hast vermutlich den Bildschirmrand als Norden verwendet. Die Karte ist aber gedreht.':'Beziehe die Richtung vom Haus zum See auf den roten Nordpfeil. Drehe die Karte gedanklich, bis Norden oben liegt.',...q('Was zeigt auf einer gedrehten Karte nach Norden?',['Der rote Nordpfeil','Immer der obere Bildschirmrand'],0,'Nur der Nordpfeil gibt auf dieser Karte Norden an.')};
 }
 const i=atlasTasks[s.index];
 if(s.entry===i)
  return {reason:'Den Ort hast du richtig gefunden! Kontrolliere beim Planquadrat zuerst den Spaltenbuchstaben und dann die Zeilenzahl.',...q('Was bedeutet das Planquadrat C2?',['Spalte C, Zeile 2','Zeile C, Spalte 2'],0,'Die Buchstaben stehen für die Spalten; die Zahlen für die Zeilen.')};
 return {reason:'Prüfe den ganzen Ortsnamen und das Bundesland. Gleichnamige Orte können in verschiedenen Regionen liegen.',...q('Wie unterscheidest du gleichnamige Orte im Atlasregister?',['Ortsname und Bundesland vergleichen','Nur den ersten Namen wählen'],0,'Suche erst den eindeutigen Ort, danach Karte und Planquadrat.')};
}
function understandingCheck(){
 const d=s.diagnosis;if(!d)return '';
 let h='<section class="praxis-understand" aria-label="Verstehenscheck"><h3>🧠 Kannst du den Denkfehler jetzt erklären?</h3><p>'+esc(d.question)+'</p>';
 if(!s.reflectDone){
  h+='<div class="praxis-reflect-options" role="group" aria-label="Verstehensfrage">'+d.choices.map((v,i)=>'<button type="button" class="'+(s.reflectChoice===i?'praxis-active':'pf-quiet')+'" aria-pressed="'+(s.reflectChoice===i)+'" data-praxis="reflect:'+i+'">'+esc(v)+'</button>').join('')+'</div>';
  h+=btn('Meine Erklärung prüfen','reflect-check','pf-main');
 }else h+='<p role="status" class="praxis-reflect-result"><strong>✓ Verstanden!</strong> '+esc(d.explain)+'</p>';
 if(s.reflectMessage)h+='<p role="status" class="praxis-reflect-result">'+esc(s.reflectMessage)+'</p>';
 return h+'<p class="pf-small">Zusätzliche Lernfrage – keine weitere Note und kein Punktabzug.</p></section>';
}
function learningSteps(){
 if(choiceSets[s.station]){
  const steps=choiceSets[s.station][s.index].steps;
  return '<section class="praxis-steps" aria-label="Gustavs Lösungsweg"><h3>🌍 Gustavs Lösungsweg – Schritt für Schritt</h3><ol>'+steps.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol></section>';
 }
 const t=s.station==='grid'?coordTasks[s.index]:s.station==='compass'?compassTasks[s.index]:entries[atlasTasks[s.index]];
 const steps=s.station==='grid'?
 ['Suche zuerst den Äquator: Dort ist die geografische Breite 0°.',
  'Gehe vom Äquator zur Breite '+coord(t.lat,0).split(' / ')[0]+'. Norden liegt oben, Süden unten.',
  'Suche den Nullmeridian bei 0° Länge und gehe bis '+coord(0,t.lon).split(' / ')[1]+'. Westen liegt links, Osten rechts.',
  'Der gesuchte Ort liegt genau dort, wo sich beide Linien schneiden.']:
 s.station==='compass'?
 ['Zeige mit dem Finger entlang des roten Nordpfeils: In diese Richtung ist Norden.',
  'Stelle dir vor, du drehst die gesamte Karte, bis der Nordpfeil nach oben zeigt.',
  'Gehe gedanklich vom Haus zum See und benenne die Richtung: '+names[(t.target-t.north+8)%8]+'.']:
 ['Lies Ortsnamen und Bundesland vollständig. Gleichnamige Orte darfst du nicht verwechseln.',
  'Nimm den Registereintrag zu '+t.place+' in '+t.region+' und finde Karte '+t.map+'.',
  'Suche im Planquadrat zuerst die Spalte '+t.cell[0]+' und danach die Zeile '+t.cell[1]+'. Ihr Schnitt ist '+t.cell+'.'];
 return '<section class="praxis-steps" aria-label="Gustavs Lösungsweg"><h3>🌍 Gustavs Lösungsweg – Schritt für Schritt</h3><ol>'+steps.map(v=>'<li>'+esc(v)+'</li>').join('')+'</ol></section>';
}
function check(){
 if(s.checked)return;
 let good=false,details='';
 if(s.station==='grid'){
  if(!s.selected){s.feedback='<b>Markiere zuerst einen Schnittpunkt.</b> Tippe ins Gradnetz oder verwende die Richtungstasten.';render();return;}
  const t=coordTasks[s.index];good=s.lat===t.lat&&s.lon===t.lon;
  details='Dein Punkt: <b>'+coord(s.lat,s.lon)+'</b>. Gesucht: <b>'+coord(t.lat,t.lon)+'</b>. Breite wird vom Äquator, Länge vom Nullmeridian gemessen.';
 }else if(s.station==='compass'){
  if(s.direction===null){s.feedback='<b>Wähle zuerst eine Himmelsrichtung.</b>';render();return;}
  const t=compassTasks[s.index],ans=(t.target-t.north+8)%8;good=s.direction===ans;
  details='Richtig: <b>'+names[ans]+'</b>. '+esc(t.why);
 }else if(choiceSets[s.station]){
  if(s.direction===null){s.feedback='<b>Wähle zuerst eine Antwort aus.</b>';render();return;}
  const t=choiceSets[s.station][s.index];good=s.direction===t.answer;
  details='Richtig ist: <b>'+esc(t.opts[t.answer])+'</b>. '+esc(t.why);
 }else{
  if(s.entry===null||s.cell===null){s.feedback='<b>Wähle zuerst Registereintrag und Planquadrat.</b>';render();return;}
  const correct=atlasTasks[s.index],e=entries[correct];good=s.entry===correct&&s.cell===e.cell;
  details='Gesucht ist <b>'+esc(e.place)+' ('+esc(e.region)+')</b>, Karte <b>'+esc(e.map)+'</b>, Feld <b>'+esc(e.cell)+'</b>. Überprüfe Namen, Region und Registerverweis.';
 }
 s.checked=true;s.currentCorrect=good;if(good)s.score++;
 else{ s.diagnosis=diagnoseMistake();s.mistakes.push({index:s.index,expected:s.station==='grid'?coord(coordTasks[s.index].lat,coordTasks[s.index].lon):s.station==='compass'?names[(compassTasks[s.index].target-compassTasks[s.index].north+8)%8]:choiceSets[s.station]?choiceSets[s.station][s.index].opts[choiceSets[s.station][s.index].answer]:entries[atlasTasks[s.index]].place+' – '+entries[atlasTasks[s.index]].cell,reason:s.diagnosis.reason,understood:false}); }
 s.feedback='<strong>'+(good?'✓ Richtig – gut angewendet!':'Noch nicht richtig – so findest du die Lösung:')+'</strong><p>'+details+'</p>'+(good?'':'<p class="praxis-diagnosis"><b>Gustavs Hinweis:</b> '+esc(s.diagnosis.reason)+'</p>'+learningSteps());
 render();
}
function next(){
 if(!s.checked)return;
 s.index++;s.checked=false;s.hint=false;s.feedback='';s.selected=false;s.lat=0;s.lon=0;s.direction=null;s.entry=null;s.cell=null;s.diagnosis=null;s.currentCorrect=false;s.reflectChoice=null;s.reflectDone=false;s.reflectMessage='';
 if(s.index>=totals[s.station]){
  s.view='summary';results[s.station]={score:s.score,total:totals[s.station],errors:s.mistakes.length};
  try{localStorage.setItem(STORE,JSON.stringify(results))}catch(e){}
 }
 s.restoreAction=null;s.focusHeading=true;render();
}
document.addEventListener('click',function(e){
 const a=e.target.closest('[data-praxis]');
 if(a){
  e.preventDefault();e.stopPropagation();const cmd=a.dataset.praxis;s.restoreAction=cmd;
  if(cmd==='open'||cmd==='home'){s.view='home';s.restoreAction=null;s.focusHeading=true;render();return;}
  if(cmd.startsWith('start:')){start(cmd.slice(6));return;}
  if(cmd==='train'){
   const topic={grid:'koordinaten',compass:'karte',atlas:'atlas',hoehe:'karte',scale:'karte',profil:'ansichten'}[s.station];
   const ix=window.Pruefungsfit?.topics.findIndex(t=>t.id===topic)??-1;
   if(ix>=0&&typeof switchTab==='function'){switchTab('pruefung');window.Pruefungsfit.startUnit(ix);}
   return;
  }
  if(s.view!=='task')return;
  if(cmd==='hint'){s.hint=!s.hint;render();return;}
  if(cmd==='check'){check();return;}
  if(cmd==='next'){next();return;}
  if(cmd.startsWith('reflect:')&&s.checked&&s.diagnosis&&!s.reflectDone){
   const choice=Number(cmd.slice(8));if(choice===0||choice===1){s.reflectChoice=choice;s.reflectMessage='';render();}
   return;
  }
  if(cmd==='reflect-check'&&s.checked&&s.diagnosis&&!s.reflectDone){
   if(s.reflectChoice===null)s.reflectMessage='Wähle zuerst eine Antwort aus.';
   else if(s.reflectChoice===s.diagnosis.correct){s.reflectDone=true;s.mistakes[s.mistakes.length-1].understood=true;s.reflectMessage='';}
   else{s.reflectChoice=null;s.reflectMessage='Noch nicht ganz. Lies Gustavs Schritte erneut und versuche es noch einmal.';}
   render();return;
  }
  if(s.checked)return;
  if(cmd.startsWith('entry:')){s.entry=Number(cmd.slice(6));render();return;}
  if(cmd.startsWith('cell:')){s.cell=cmd.slice(5);render();return;}
  if(cmd.startsWith('answer:')){s.direction=Number(cmd.slice(7));render();return;}
  if(cmd.startsWith('move:')){
   s.selected=true;
   if(cmd==='move:north')s.lat=Math.min(90,s.lat+30);
   if(cmd==='move:south')s.lat=Math.max(-90,s.lat-30);
   if(cmd==='move:east')s.lon=Math.min(180,s.lon+30);
   if(cmd==='move:west')s.lon=Math.max(-180,s.lon-30);
   render();return;
  }
  return;
 }
 const svg=e.target.closest('[data-praxis-map]');
 if(!svg||s.view!=='task'||s.station!=='grid'||s.checked)return;
 const b=svg.getBoundingClientRect(),ratioX=720/b.width,ratioY=430/b.height;
 const x=(e.clientX-b.left)*ratioX,y=(e.clientY-b.top)*ratioY;
 if(x<60||x>660||y<60||y>360)return;
 s.lon=Math.max(-180,Math.min(180,Math.round((x-360)/50)*30));
 s.lat=Math.max(-90,Math.min(90,Math.round((210-y)/50)*30));
 s.selected=true;render();
});
window.PruefungsPraxis=Object.freeze({coord,entries,coordTasks,compassTasks,atlasTasks,heightTasks,scaleTasks,profileTasks,start,check});
})();
