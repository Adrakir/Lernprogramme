'use strict';
const werkThemen=['Farbdetektiv im Bild','Gleiche Farbe auf zwei Hintergründen','Farbkreis aus dem Gedächtnis','Aufhellen und Trüben','Ein Wald in zwei Stimmungen','Drei Farben für einen Herbstweg','Wasser und Deckweiß','Partnerkritik am Werk','Mischblatt zum Ausdrucken','Idas Orange überprüfen','Ein Rezept verdoppeln','Ein stumpfes Orange retten','Wie groß soll der Farbfleck sein?','Drei Hügel in der Ferne','Schulfestplakat mit Blicktest'];
const bildstellen=['Himmel','Baumkronen','Weg','Blätter'];
const morgen=['#f6ce87','#45765b','#d1a275','#d85c35'];
function waldbild(farben){
 return `<svg viewBox="0 0 400 210" role="img" aria-label="Waldweg unter einem offenen Himmel, Baumkronen auf beiden Seiten und eine Gruppe Blätter am Weg"><rect width="400" height="210" fill="${farben[0]}"/><circle cx="280" cy="43" r="20" fill="#fff0bc"/><path fill="${farben[1]}" d="M0 15Q30 -10 52 36Q76 3 98 52Q133 20 149 72Q176 54 192 104L213 123Q232 74 256 86Q276 39 303 55Q317 13 350 37Q371 -4 400 9V210H0Z"/><path fill="${farben[2]}" d="M203 105Q173 127 208 144Q228 155 124 210H361Q315 174 248 151Q193 133 215 105Z"/><g fill="${farben[3]}"><path d="M88 145q24 -30 44 -18q-8 23 -44 18Zm19 20q20 -19 37 -8q-14 16 -37 8Zm-36 -6q-18 -21 -40 -12q8 19 40 12Z"/></g></svg>`;
}
function farbwerkstatt(){
 const wanted=new URLSearchParams(location.hash.split('?')[1]).get('thema');
 const nr=wanted!==null&&/^\d+$/.test(wanted)&&Number(wanted)<werkThemen.length?Number(wanted):0;
 const raw=stored('werkstatt.'+nr,{}),daten=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
 const validList=(value,max,limit)=>Array.isArray(value)?[...new Set(value.filter(n=>Number.isInteger(n)&&n>=0&&n<max))].slice(0,limit):[];
 daten.markiert=validList(daten.markiert,4,2);daten.gelegt=validList(daten.gelegt,12,12);daten.palette=validList(daten.palette,12,3);
 if(daten.freieFelder&&(!Array.isArray(daten.freieFelder)||daten.freieFelder.length!==12||daten.freieFelder.some(n=>n!==null&&(!Number.isInteger(n)||n<0||n>11))||new Set(daten.freieFelder.filter(n=>n!==null)).size!==daten.freieFelder.filter(n=>n!==null).length))delete daten.freieFelder;
 for(let j=0;j<2;j++){const key='variante'+j;if(daten[key]&&(!Array.isArray(daten[key])||daten[key].length!==4||daten[key].some(n=>!Number.isInteger(n)||n<0||n>=10)))delete daten[key];for(let q=0;q<4;q++){const key='wald'+j+q;if(daten[key]!==undefined&&(!Number.isInteger(daten[key])||daten[key]<0||daten[key]>=10))delete daten[key]}}
 const merken=(k,v)=>{daten[k]=v;save('werkstatt.'+nr,JSON.stringify(daten));};
 stage.innerHTML='<article class="surface werkstatt"><h2>Farbwerkstatt</h2><label>Station wählen<select id="werkWahl"></select></label><p id="werkPosition" class="station-position"></p><h3 id="werkTitel" tabindex="-1"></h3><div id="werkInhalt"></div></article>';
 werkThemen.forEach((t,i)=>by('werkWahl').add(new Option(t,String(i))));by('werkWahl').value=String(nr);
 by('werkWahl').onchange=e=>{location.hash='farbwerkstatt?thema='+e.target.value;};
 by('werkTitel').textContent=werkThemen[nr];by('werkPosition').textContent='Station '+(nr+1)+' von '+werkThemen.length;
 const box=by('werkInhalt');qualityStation(nr,box);
 function absatz(text){const p=document.createElement('p');p.textContent=text;box.append(p);return p;}
 function notiz(key,label){
  const l=document.createElement('label'),t=document.createElement('textarea');l.append(label,t);t.value=daten[key]||'';t.oninput=()=>merken(key,t.value);box.append(l);
 }
 function wahl(key,label,opts,change){
  const l=document.createElement('label'),s=document.createElement('select');l.append(label,s);
  opts.forEach((v,i)=>s.add(new Option(v,String(i))));s.value=String(daten[key]??0);s.onchange=()=>{merken(key,+s.value);change?.();};box.append(l);return s;
 }
 function hilfe(text){
  const d=document.createElement('details'),t=document.createElement('summary'),p=document.createElement('p');
  t.textContent='Farbhilfe einblenden';p.textContent=text;d.append(t,p);box.append(d);
 }
 const foto=(farben)=>{const div=document.createElement('div');div.innerHTML=waldbild(farben);box.append(div);return div;};
 if(nr===0){
  absatz('Tippe auf zwei Bildstellen. Welche zieht deinen Blick zuerst an? Du kannst deine Auswahl wieder ändern.');
  const motiv=foto(morgen);motiv.className='detektiv-bild';
  const status=absatz('');status.setAttribute('role','status');
  let markiert=Array.isArray(daten.markiert)?daten.markiert:[];
  function aktualisieren(){motiv.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(markiert.includes(i))));
   status.textContent='Markiert: '+(markiert.map(i=>bildstellen[i]).join(' und ')||'noch keine Bildstelle');}
  [[48,15],[18,40],[59,80],[22,69]].forEach(([x,y],i)=>{const b=document.createElement('button');b.textContent=String(i+1);b.setAttribute('aria-label','Bildstelle '+(i+1)+': '+bildstellen[i]);b.style.left=x+'%';b.style.top=y+'%';b.onclick=()=>{
   if(!markiert.includes(i)&&markiert.length===2){status.textContent='Zwei Stellen sind markiert. Tippe eine davon an, um sie auszutauschen.';return;}
   markiert=markiert.includes(i)?markiert.filter(k=>k!==i):[...markiert,i];merken('markiert',markiert);aktualisieren();
  };motiv.append(b);});aktualisieren();hilfe('1 Himmel oben, 2 Baumkronen links, 3 Weg unten, 4 Blätter am linken Wegrand.');
  notiz('blick','Mein Blick fällt zuerst auf …, weil …');
 }else if(nr===1){
  absatz('Sieh dir beide Innenflächen an. Sind ihre Farben gleich? Halte deine Vermutung fest und schiebe die Flächen zur Mitte.');
  notiz('vermutung','Meine Vermutung');box.insertAdjacentHTML('beforeend','<div class="kontrastfeld" aria-label="Zwei orange Flächen auf blauem und gelbem Grund"><i></i><i></i></div><label>Flächen zusammenführen<input type="range" id="naehe" min="0" max="100" value="0"></label><p role="status" id="vergleichInfo"></p>');
  const regler=by('naehe');regler.value=daten.naehe||0;
  function schieben(){const n=+regler.value;box.querySelector('.kontrastfeld').style.setProperty('--mitte',(12+20*n/100)+'%');by('vergleichInfo').textContent=n===100?'Die Innenflächen berühren sich. Beide haben genau dasselbe Orange.':'Abstand verändert: '+n+' von 100.';}
  regler.oninput=()=>{merken('naehe',regler.value);schieben();};schieben();hilfe('Links ist der Hintergrund blau, rechts gelb. Beide Vergleichsflächen liegen waagerecht auf derselben Höhe.');
  absatz('Auf Papier: Schneide zwei Stücke aus demselben orangefarbenen Bogen und lege sie auf zwei verschiedene Hintergründe.');
 }else if(nr===2){
  absatz('Gelb gehört nach oben. Wähle einen Farbstein und tippe seine Position an. Lege zuerst die Grundfarben, dann die Mischfarben und zuletzt die Zwischenfarben.');
  box.insertAdjacentHTML('beforeend','<label>Farbstein<select id="farbstein" aria-label="Farbstein"></select></label><div class="legekreis" role="group" aria-label="Zwölf Positionen wie auf einer Uhr"></div><p id="legeMeldung" role="status"></p>');
  const kreis=box.querySelector('.legekreis'),pick=by('farbstein');let gelegt=Array.isArray(daten.gelegt)?daten.gelegt:[];
  function zeichnen(){
   const rest=names.map((_,i)=>i).filter(i=>!gelegt.includes(i)).sort((a,b)=>order(a)-order(b)||a-b);
   pick.replaceChildren();rest.filter(i=>order(i)===order(rest[0])).forEach(i=>pick.add(new Option(names[i],String(i))));pick.disabled=!rest.length;
   kreis.replaceChildren();names.forEach((name,i)=>{const b=document.createElement('button'),ok=gelegt.includes(i),pos=i||12;
    b.style.left=(50+39*Math.sin(i*Math.PI/6))+'%';b.style.top=(50-39*Math.cos(i*Math.PI/6))+'%';b.textContent=String(pos);b.setAttribute('aria-label',pos+' Uhr'+(ok?' · '+name:''));b.disabled=ok;
    if(ok)b.style.border='5px solid '+hex[i];b.onclick=()=>{if(pick.value!==String(i)){by('legeMeldung').textContent='Prüfe die Nachbarn und versuche es erneut.';return;}
     gelegt=[...gelegt,i];merken('gelegt',gelegt);zeichnen();by('legeMeldung').textContent=gelegt.length===12?'Alle zwölf Farben liegen richtig.':name+' liegt richtig. Wähle den nächsten Farbstein.';if(!pick.disabled)pick.focus();};kreis.append(b);});
  }zeichnen();hilfe('Drehe im Uhrzeigersinn: Gelb liegt bei 12 Uhr, Rot bei 4, Blau bei 8. Orange liegt zwischen Gelb und Rot. Zwischenfarben stehen zwischen den Farben ihres Namens.');
  const reset=document.createElement('button');reset.textContent='Neu legen';reset.onclick=()=>{gelegt=[];merken('gelegt',[]);zeichnen();by('legeMeldung').textContent='Der Kreis ist wieder leer.';};box.append(reset);
  freieFelder(box,daten,merken);
 }else if(nr===3||nr===6){
  const deck=nr===6;
  absatz(deck?'Ziehe auf festem Papier einen dunklen, wasserfesten Strich und lass ihn trocknen. Teile dein Blatt in zwei Felder. Male mit derselben Farbe jeweils quer über den Strich.':'Lege zwei Reihen mit je drei Malfeldern an. Beginne beide mit gleich viel Orange. Halte Papier, Pinsel und Wassermenge gleich.');
  if(!deck){
   absatz('Dein Ziel: Unterscheide heller und weniger bunt. Du kannst erst am Bildschirm üben und danach auf Papier malen.');
   const demo=document.createElement('section');demo.className='workshop-help';demo.innerHTML='<h4>Digitaler Vergleich: Was passiert mit Orange?</h4><label>Wie viel wird hinzugefügt?<input type="range" id="aufhellMenge" min="0" max="100" step="5" value="'+(daten.aufhellMenge??25)+'"></label><div class="color-example"><figure><span style="background:#ff902b"></span><figcaption>Original: Orange</figcaption></figure><figure><span id="weissProbe"></span><figcaption>Orange + Weiß</figcaption></figure><figure><span id="blauProbe"></span><figcaption>Orange + Blau</figcaption></figure></div><p id="aufhellInfo" role="status"></p><details><summary>Hilfe: So geht es auf Papier</summary><p>Male zunächst in beiden Reihen reines Orange. Gib in Reihe A zu jeder neuen Probe etwas mehr Weiß, in Reihe B etwas mehr Blau. Vergleiche die getrockneten Proben. Weiß macht Orange heller; Blau kann seine Buntheit dämpfen.</p></details>';
   box.append(demo);const slider=by('aufhellMenge');function malen(){const t=+slider.value/100;by('weissProbe').style.background=interp(hex[2],'#ffffff',t);by('blauProbe').style.background=pigmentPreview(hex[2],hex[8],t/2);by('aufhellInfo').textContent=slider.value+' % Weiß im linken Versuch · '+(+slider.value/2)+' % Blau im rechten Versuch. Digitales Modell, echte Pigmente können anders aussehen.';}slider.oninput=()=>{merken('aufhellMenge',+slider.value);malen()};malen();
  }
  const rezepte=deck?['A · Verdünne deine Malfarbe mit Wasser.','B · Mische die Malfarbe mit Deckweiß.']:['A · Gib von Feld zu Feld etwas mehr Weiß hinzu.','B · Gib von Feld zu Feld eine kleine Portion Blau als Gegenfarbe hinzu.'];
  rezepte.forEach((t,i)=>{absatz(t);notiz('probe'+i,deck?'Wie sichtbar bleibt der Strich nach dem Trocknen?':'Wie verändern sich Helligkeit und Leuchtkraft in Reihe '+('AB'[i])+'?');});
  notiz('vergleich',deck?'Woran erkennst du bei deinen Proben den Unterschied zwischen heller und deckender?':'Welche Probe ist am hellsten, welche wirkt am stumpfsten? Begründe am Blatt.');
  absatz('Für das Malen am Tisch:');box.insertAdjacentHTML('beforeend','<a href="mischblatt.pdf">A4-Mischblatt öffnen</a>');
 }else if(nr===4){
  absatz('Gestalte denselben Wald zweimal. Wähle für jede Bildstelle einen Farbton und vergleiche die Wirkung.');
  waldAtelier(box,daten,merken);notiz('stimmung','An dieser Stelle verändert meine Farbe die Stimmung, weil …');
 }else if(nr===5){
  absatz('Gestalte einen Herbstweg auf Papier. Wähle bis zu drei verschiedene Ausgangsfarben für deine Palette.');
  const gruppe=document.createElement('div');box.append(gruppe);const status=absatz('');status.setAttribute('role','status');let w=Array.isArray(daten.palette)?daten.palette:[];
  function anzeigen(){gruppe.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(w.includes(i))));status.textContent='Meine Palette: '+(w.map(i=>names[i]).join(', ')||'noch leer');}
  names.forEach((name,i)=>{const b=document.createElement('button');b.textContent=name;b.style.borderBottom='5px solid '+hex[i];b.onclick=()=>{if(!w.includes(i)&&w.length===3){status.textContent='Drei Farben sind gewählt. Entferne zuerst eine Farbe.';return;}w=w.includes(i)?w.filter(k=>k!==i):[...w,i];merken('palette',w);anzeigen();};gruppe.append(b);});anzeigen();
  const pruefen=document.createElement('button');pruefen.type='button';pruefen.textContent='Meine Palette prüfen';box.append(pruefen);
  const rueck=absatz('');rueck.setAttribute('role','status');
  pruefen.onclick=()=>{rueck.textContent=w.length!==3?'Wähle für diese Aufgabe drei verschiedene Farben.':w.includes(0)&&w.includes(4)?'Eine mögliche Herbstpalette! Mit Gelb und Rot kannst du Orange mischen. Erkläre, wofür du deine dritte Farbe nutzt.':'Deine drei Farben sind erlaubt. Prüfe, ob sie zu deiner gewünschten Herbststimmung passen. Wenn du Orange mischen möchtest, brauchst du im Itten-Modell Gelb und Rot.'};
  hilfe('Beispiel: Gelb, Rot und Blau. Mische Gelb und Rot zu Orange für die Blätter. Mit wenig Blau kannst du Orange für Schatten trüben. Andere Paletten sind ebenfalls möglich, wenn du deine Farbwahl begründest.');
  notiz('mischung','Welche weitere Farbe hast du aus deiner Palette gemischt? Wofür hast du sie im Bild verwendet?');
 }else if(nr===7){
  absatz('Legt das Bild zwischen euch. Ein Kind beschreibt es, das andere hört zu und antwortet. Tauscht dann die Rollen.');
  bildkommentar(box,daten,merken);
  notiz('stelle','1. Beschreiben: An welcher Bildstelle siehst du welche Farben?');notiz('wirkung','2. Wirkung: Wohin wandert dein Blick? Was löst das aus?');notiz('frage','3. Nachfragen: Was möchtest du das Kind zu seiner Farbentscheidung fragen?');notiz('antwort','Antwort des Kindes, das gemalt hat');
 }else if(nr===8){
  absatz('Zwei große Felder zum Malen, Platz für die Rezepte und eine Vergleichsfrage. Fülle das Blatt digital aus oder drucke es in Schwarz-Weiß auf A4.');box.insertAdjacentHTML('beforeend','<a href="mischblatt.pdf">Mischblatt als PDF öffnen</a>');
 }else{
  neueWerkstation(nr,box,daten,merken,notiz);
 }
 box.querySelectorAll('a[href="mischblatt.pdf"]').forEach(link=>{link.setAttribute('aria-haspopup','dialog');link.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();openMixSheet(nr,link)}});
 stationTeilen(box,nr);
 const nav=document.createElement('nav');nav.className='learning-bottom';nav.id='werkNavigation';nav.setAttribute('aria-label','Werkstattstationen am Seitenende');
 const prev=nr>0?'#farbwerkstatt?thema='+(nr-1):'#start';
 const next=nr<werkThemen.length-1?'#farbwerkstatt?thema='+(nr+1):'#lernpass';
 nav.innerHTML='<a href="'+prev+'">← Zurück: '+(nr>0?werkThemen[nr-1]:'Startseite')+'</a><span class="station-position">Station '+(nr+1)+' von '+werkThemen.length+'</span><a class="action-link" href="'+next+'">Weiter: '+(nr<werkThemen.length-1?werkThemen[nr+1]:'Lernpass')+' →</a>';
 box.after(nav);
}

/* Printable HTML fallback: no PDF viewer or new window is required. */
function mixSheetMarkup(nr){
 const deck=nr===6,light=nr===3;
 const title=deck?'Wasser und Deckweiß':light?'Aufhellen und Trüben':'Meine Farb-Mischproben';
 const rows=light?[['A · Orange mit Weiß','Reines Orange','Wenig Weiß','Mehr Weiß'],['B · Orange mit Blau','Reines Orange','Wenig Blau','Mehr Blau']]:deck?[['A · Mit Wasser verdünnt','Farbprobe A'],['B · Mit Deckweiß gemischt','Farbprobe B']]:[['A · Erste Mischung','Farbprobe A'],['B · Zweite Mischung','Farbprobe B']];
 return '<div class="mixsheet-paper"><h2>'+title+'</h2><p>Name: _______________________ Datum: _____________</p><p>'+(deck?'Ziehe eine dunkle wasserfeste Linie durch beide Felder. Lass sie trocknen und male darüber.':light?'Male die Proben von links nach rechts. Verändere nur die Menge der Zugabe.':'Male die beiden Mischproben in die Felder und notiere deine Rezepte.')+'</p>'+rows.map(([label,...cells])=>'<section><h3>'+label+'</h3><div class="mixsheet-grid" style="--cells:'+cells.length+'">'+cells.map(x=>'<div><div class="mixsheet-cell"></div><p>'+x+'</p></div>').join('')+'</div><p>Rezept / Mengen: __________________________________________</p></section>').join('')+'<h3>Mein Vergleich</h3><p>Was hat sich verändert? Welche Probe passt zu meinem Ziel?</p><p class="mixsheet-line"></p><p class="mixsheet-line"></p><p class="mixsheet-line"></p></div>';
}
function openMixSheet(nr,trigger){
 const dlg=document.createElement('dialog');dlg.className='mixsheet-dialog';dlg.setAttribute('aria-label','A4-Mischblatt');
 dlg.innerHTML='<div class="dialog-closebar"><button type="button" autofocus>Schließen · zurück zur Station</button></div><div class="tools"><button id="mixsheetPrint" type="button">A4 drucken / als PDF speichern</button><a href="mischblatt.pdf" download="Mischblatt.pdf">Original-Mischblatt als PDF herunterladen</a></div><p>Fülle das Mischblatt digital aus oder nutze die leere Druckvorlage. Das Original-PDF bleibt zusätzlich verfügbar.</p><div class="tools"><button id="mixsheetEdit" type="button" aria-expanded="false">Interaktiv ausfüllen</button><button id="mixsheetFilledPrint" type="button" hidden>Ausgefülltes Blatt drucken / als PDF speichern</button></div><div id="mixsheetBlank">'+mixSheetMarkup(nr)+'</div><div id="mixsheetEditor" hidden></div>';
 const close=()=>dlg.close();
 dlg.querySelector('.dialog-closebar button').onclick=close;
 dlg.onclose=()=>{dlg.remove();if(trigger.isConnected)trigger.focus({preventScroll:true})};
 const editor=dlg.querySelector('#mixsheetEditor'),edit=dlg.querySelector('#mixsheetEdit'),filled=dlg.querySelector('#mixsheetFilledPrint');
 edit.onclick=()=>{const open=editor.hidden;editor.hidden=!open;dlg.querySelector('#mixsheetBlank').hidden=open;filled.hidden=!open;edit.setAttribute('aria-expanded',String(open));edit.textContent=open?'Leere Vorlage anzeigen':'Interaktiv ausfüllen';if(open&&!editor.firstChild)mountInteractiveMixSheet(nr,editor);if(open)editor.querySelector('input')?.focus({preventScroll:true})};
 function printSheet(markup){
  document.querySelector('.print-sheet')?.remove();
  const sheet=document.createElement('article');sheet.className='print-sheet mixsheet-print';if(typeof markup==='string')sheet.innerHTML=markup;else sheet.append(markup);document.body.append(sheet);
  // A modal dialog belongs to the top layer; close it before printing.
  close();window.addEventListener('afterprint',()=>sheet.remove(),{once:true});window.print();
 };
 dlg.querySelector('#mixsheetPrint').onclick=()=>printSheet(mixSheetMarkup(nr));
 filled.onclick=()=>printSheet(filledMixSheet(nr));
 document.body.append(dlg);dlg.showModal();
}

/* Editable worksheets use a separate storage key for each station and guest mode. */
function mixSheetData(nr){
 const raw=stored('mixsheet.edit.v1.'+nr,{});
 const s=raw&&typeof raw==='object'&&!Array.isArray(raw)?raw:{};
 const count=nr===3?6:2,valid=n=>Number.isInteger(n)&&n>=0&&n<14;
 const text=(x,max)=>typeof x==='string'?x.slice(0,max):'';
 return {name:text(s.name,60),date:text(s.date,20),observation:text(s.observation,360),
 recipes:[0,1].map(j=>text(s.recipes?.[j],100)),
 cells:Array.from({length:count},(_,j)=>{
  const p=s.cells?.[j]||{},fixed=nr===3;
  return {a:fixed?2:valid(p.a)&&p.a<12?p.a:0,b:fixed?(j<3?12:8):nr===6?(j===0?14:12):valid(p.b)?p.b:4,n:Number.isFinite(p.n)?Math.min(100,Math.max(0,Math.round(p.n))):fixed?[0,15,30,0,10,25][j]:nr===6?30:50,used:p.used===true};
 })};
}
function mixSheetColor(p){
 const palette=[...hex,'#ffffff','#161616'];
 if(p.b===14)return interp(palette[p.a],'#ffffff',p.n/100);
 if(p.a===p.b)return palette[p.a];
 const forward=bases.find(([a,b])=>a===p.a&&b===p.b),reverse=bases.find(([a,b])=>a===p.b&&b===p.a);
 if(forward)return grundMischton(p.a,p.n);
 if(reverse)return grundMischton(p.b,100-p.n);
 if(p.b===12||p.b===13)return interp(palette[p.a],palette[p.b],p.n/100);
 return pigmentPreview(palette[p.a],palette[p.b],p.n/100);
}
function mixSheetRecipe(p){
 const labels=[...names,'Weiß','Schwarz','Wasser'];
 return (100-p.n)+' % '+labels[p.a]+' + '+p.n+' % '+labels[p.b];
}
function mixSheetPaint(cell,p,nr){
 cell.style.background='';cell.style.backgroundImage='';cell.style.removeProperty('--sheet-tone');
 cell.classList.toggle('sheet-water',nr===6&&p.used);
 if(!p.used)return;
 const tone=mixSheetColor(p);
 if(nr===6){
  const rgb=hex[p.a].match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16));
  // Water reveals the dark line underneath; added white is modelled as opaque paint.
  const alpha=(100-p.n)/100;
  cell.style.setProperty('--sheet-tone',p.b===14?'rgba('+rgb.join(',')+','+alpha+')':tone);
 }else cell.style.background=tone;
}
function mountInteractiveMixSheet(nr,root){
 let data=mixSheetData(nr);
 const persist=()=>save('mixsheet.edit.v1.'+nr,JSON.stringify(data));
 const labels=[...names,'Weiß','Schwarz'];
 root.innerHTML=mixSheetMarkup(nr);
 const paper=root.querySelector('.mixsheet-paper');
 paper.querySelectorAll('p')[0].remove();
 const meta=document.createElement('div');meta.className='sheet-meta';
 meta.innerHTML='<label>Name<input id="sheetName" maxlength="60" autocomplete="off"></label><label>Datum<input id="sheetDate" type="date"></label>';
 paper.querySelector('h2').after(meta);
 function bind(el,key){el.value=data[key];el.oninput=()=>{data[key]=el.value;persist()}}
 bind(meta.querySelector('#sheetName'),'name');bind(meta.querySelector('#sheetDate'),'date');
 const cells=[...paper.querySelectorAll('.mixsheet-cell')];
 const controls=[];
 cells.forEach((cell,j)=>{
  const p=data.cells[j],group=document.createElement('div');group.className='sheet-cell-controls';
  group.innerHTML=(nr!==3?'<label>Ausgangsfarbe<select aria-label="Ausgangsfarbe Feld '+(j+1)+'">'+options(names,p.a)+'</select></label>':'')+(nr===8?'<label>Zweite Farbe<select aria-label="Zweite Farbe Feld '+(j+1)+'">'+options(labels,p.b)+'</select></label>':'')+'<label>'+(nr===6&&j===0?'Wasseranteil':nr===6?'Weißanteil':'Anteil der Zugabe')+'<input type="range" min="0" max="100" step="5" aria-label="Mischverhältnis Feld '+(j+1)+'"></label><div class="sheet-ratio" aria-hidden="true"><i></i><i></i></div><p class="sheet-recipe" aria-live="polite"></p><button type="button" data-sheet-fill="'+j+'">Feld ausmalen</button><button type="button" data-sheet-clear="'+j+'">Feld leeren</button>';
  cell.after(group);
  const selects=group.querySelectorAll('select'),slider=group.querySelector('input'),recipe=group.querySelector('.sheet-recipe'),fill=group.querySelector('[data-sheet-fill]'),clear=group.querySelector('[data-sheet-clear]');
  const draw=()=>{slider.value=p.n;recipe.textContent=mixSheetRecipe(p);const bars=group.querySelectorAll('.sheet-ratio i');bars[0].style.cssText='width:'+(100-p.n)+'%;background:'+hex[p.a];bars[1].style.cssText='width:'+p.n+'%;background:'+(p.b===14?'#e4f3fc':p.b===12?'#fff':p.b===13?'#161616':hex[p.b]);slider.setAttribute('aria-valuetext',recipe.textContent);mixSheetPaint(cell,p,nr);fill.textContent=p.used?'Farbe aktualisieren':'Feld ausmalen';clear.disabled=!p.used};
  const change=()=>{if(selects[0])p.a=+selects[0].value;if(selects[1])p.b=+selects[1].value;p.n=+slider.value;persist();draw()};
  selects.forEach(s=>s.onchange=change);slider.oninput=change;fill.onclick=()=>{p.used=true;persist();draw()};clear.onclick=()=>{p.used=false;persist();draw()};
  // The actual field is also a large touch target.
  cell.tabIndex=0;cell.setAttribute('role','button');cell.setAttribute('aria-label','Farbprobe '+(j+1)+' ausmalen');cell.onclick=fill.onclick;cell.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();fill.onclick()}};
  draw();controls.push(group);
 });
 paper.querySelectorAll('section').forEach((section,j)=>{
  const old=section.lastElementChild,lab=document.createElement('label');
  lab.textContent='Meine Rezepte und Mengen für Reihe '+('AB'[j]);const input=document.createElement('textarea');input.rows=2;input.maxLength=100;input.value=data.recipes[j];input.oninput=()=>{data.recipes[j]=input.value;persist()};lab.append(input);old.replaceWith(lab);
 });
 paper.querySelectorAll('.mixsheet-line').forEach(el=>el.remove());
 const label=document.createElement('label');label.textContent='Meine Beobachtung und Erklärung';const obs=document.createElement('textarea');obs.id='sheetObservation';obs.rows=4;obs.maxLength=360;label.append(obs);paper.append(label);bind(obs,'observation');
 const note=document.createElement('p');note.className='note';note.textContent='Die Farben sind ein Bildschirmmodell. Echte Pigmente, Wasser und Papier können anders wirken. Deine Eingaben werden automatisch auf diesem Gerät gespeichert.';paper.append(note);
 const reset=document.createElement('button');reset.type='button';reset.textContent='Alle Eingaben zurücksetzen';reset.onclick=()=>{if(confirm('Dieses digitale Mischblatt leeren? Andere Stationen bleiben erhalten.')){save('mixsheet.edit.v1.'+nr,'{}');mountInteractiveMixSheet(nr,root)}};paper.append(reset);
}
function filledMixSheet(nr){
 const data=mixSheetData(nr),wrap=document.createElement('div');wrap.innerHTML=mixSheetMarkup(nr);
 const paper=wrap.firstElementChild;
 paper.querySelector('p').textContent='Name: '+(data.name||'________________')+' · Datum: '+(data.date||'____________');
 paper.querySelectorAll('.mixsheet-cell').forEach((cell,j)=>{
  const p=data.cells[j];mixSheetPaint(cell,p,nr);
  const recipe=document.createElement('p');recipe.className='sheet-printed-recipe';recipe.textContent=p.used?mixSheetRecipe(p):'Noch nicht ausgemalt';cell.parentElement.append(recipe);
 });
 paper.querySelectorAll('section').forEach((row,j)=>row.lastElementChild.textContent='Meine Rezepte / Mengen: '+(data.recipes[j]||'________________________'));
 const lines=[...paper.querySelectorAll('.mixsheet-line')];const obs=document.createElement('p');obs.className='sheet-printed-observation';obs.textContent=data.observation||'Noch keine Beobachtung eingetragen.';lines[0].replaceWith(obs);lines.slice(1).forEach(n=>n.remove());
 return paper;
}
