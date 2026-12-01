'use strict';
const qualityGroups=[
 ['Lernen','Verstehen, bevor du übst.','book',[['Geführter Lernweg','#lernweg'],['Farbgruppen','#farbgruppen'],['Farbkreis','#farbkreis'],['Farbexperimente','#farbexperimente']]],
 ['Vertiefen','Ausprobieren und Zusammenhänge entdecken.','lab',[['Grundfarben mischen','#mischlabor'],['Komplementärfarben','#komplementaerfarben'],['Grünversuch','#gruenversuch'],['Farbwerkstatt','#farbwerkstatt']]],
 ['Üben','Prüfen, wiederholen und sicher werden.','check',[['Lerntraining','#lerntraining'],['Farbkreis-Training','#kreistraining'],['Wissenscheck','#quiz'],['Probeklassenarbeiten','#probekunst'],['Fehlerkartei','#lerntraining?fehler=1']]],
 ['Gestalten','Eigene Bilder und Farbproben entwickeln.','paint',[['Digital malen','#malstudio'],['Malaufträge','#atelier'],['Mischblatt','#farbwerkstatt?thema=8'],['Galerie und Portfolio','#portfolio']]]
];
function qualityHome(){
 const box=by('qualityGroups');if(!box)return;
 box.innerHTML=qualityGroups.map(([title,desc,kind,links])=>'<section class="quality-group"><h3>'+title+'</h3><p>'+desc+'</p><div>'+links.map(([label,href])=>'<a href="'+href+'">'+label+'</a>').join('')+'</div></section>').join('');
 by('qualityDiscovery').innerHTML=qualityProgress();const last=read('qualityLastRoute');const label=qualityRouteLabel(last);
 const link=by('qualityResume');if(label&&last&&last!=='#start'){link.hidden=false;link.href=last;link.textContent='Zuletzt geöffnet: '+label}else link.hidden=true;
}
function qualityRouteLabel(hash){
 if(typeof hash!=='string'||!/^#[a-z]+(?:\?.*)?$/.test(hash))return '';
 const key=hash.split('?')[0];if(!Object.hasOwn(views,key.slice(1)))return '';
 const direct=qualityGroups.flatMap(g=>g[3]).find(x=>x[1]===hash)||qualityGroups.flatMap(g=>g[3]).find(x=>x[1].split('?')[0]===key);
 return direct?.[0]||document.querySelector('nav a[href="'+key+'"]')?.textContent||'Lernbereich';
}
function qualityRoute(selected){
 if(selected==='start'){qualityHome();by('qualityPosition').hidden=true;return}
 qualityVisit(selected);const hash=location.hash,label=qualityRouteLabel(hash);if(label&&!['unterricht','lehrerplan','familie','portfolio','klassenauswertung'].includes(selected))save('qualityLastRoute',hash);
 const pos=by('qualityPosition');pos.hidden=false;pos.textContent='Farbatelier › '+(label||'Lernbereich');
}
const qualityStations=[
 ['Bildstellen bewusst betrachten','Markiere zwei Stellen und beschreibe, wohin dein Blick zuerst wandert.'],
 ['Simultane Farbwirkung beobachten','Bewege den Regler und vergleiche die gleichfarbigen Innenflächen.'],
 ['Die zwölf Positionen zuordnen','Wähle einen Farbstein; lege ihn an die passende Stelle.'],
 ['Aufhellen von Trüben unterscheiden','Teste Weiß und Blau im digitalen Beispiel; vergleiche dann deine Papierproben.'],
 ['Farbgestaltung und Stimmung vergleichen','Ändere eine Bildstelle nach der anderen und begründe deine Entscheidung.'],
 ['Eine begründete Palette zusammenstellen','Wähle drei Farben, prüfe sie und plane eine neue Mischung.'],
 ['Verdünnen und Deckweiß unterscheiden','Führe zwei vergleichbare Proben aus; beschreibe die Sichtbarkeit des Strichs.'],
 ['Ein Bild fachlich besprechen','Beschreibe zuerst, erkläre dann die Wirkung und stelle eine Frage.'],
 ['Farbversuche nachvollziehbar dokumentieren','Öffne das Mischblatt, fülle es digital aus oder drucke es.'],
 ['Ein Mischrezept auf seine Wirkung prüfen','Vergleiche die Mengen und entscheide, welche Mischung zum Ziel passt.'],
 ['Ein Verhältnis beibehalten','Verändere beide Portionenzahlen im selben Verhältnis.'],
 ['Eine gedämpfte Farbe gezielt korrigieren','Vergleiche schrittweise mit dem Zielton und begründe deine Wahl.'],
 ['Die Wirkung der Flächengröße untersuchen','Ändere nur die Größe des Farbflecks.'],
 ['Räumliche Wirkung durch Farbgestaltung erzeugen','Vergleiche die Hügel und gestalte eine nachvollziehbare Tiefenwirkung.'],
 ['Ein Plakat mit bewusstem Blickfang gestalten','Verändere die Gestaltung und prüfe, ob dein Blick zum Motiv wandert.']
];
function qualityStation(nr,box){
 const [goal,how]=qualityStations[nr];const el=document.createElement('aside');el.className='quality-goal';el.innerHTML='<strong>Lernziel:</strong> '+goal+'<p><strong>So gehst du vor:</strong> '+how+'</p>';box.prepend(el);
}
function qualityMixedColors(){const v=stored('qualityMixedColorsV1',[]);return Array.isArray(v)?v.filter(x=>x&&/^#[a-f0-9]{6}$/i.test(x.color)&&typeof x.label==='string').slice(0,8):[]}
function qualityRememberMix(color,label){
 const m=color.match(/\d+(?:\.\d+)?/g);const tone=m&&m.length>=3?'#'+m.slice(0,3).map(n=>Math.max(0,Math.min(255,Math.round(+n))).toString(16).padStart(2,'0')).join(''):/^#[a-f0-9]{6}$/i.test(color)?color:null;if(!tone)return;
 const list=qualityMixedColors().filter(x=>x.color!==tone);list.unshift({color:tone,label:String(label).slice(0,90)});save('qualityMixedColorsV1',JSON.stringify(list.slice(0,8)));save('qualitySelectedPaintV1',tone);
}
function qualityValidStrokes(raw){return Array.isArray(raw)?raw.filter(s=>s&&/^#[a-f0-9]{6}$/i.test(s.color)&&Number.isFinite(s.size)&&s.size>=2&&s.size<=60&&Array.isArray(s.points)&&s.points.length>0&&s.points.length<=500&&s.points.every(p=>Array.isArray(p)&&p.length===2&&p.every(Number.isFinite)&&p[0]>=0&&p[0]<=800&&p[1]>=0&&p[1]<=480)).slice(0,200):[]}
function qualityGallery(){const raw=stored('qualityGalleryV1',[]);return Array.isArray(raw)?raw.filter(x=>x&&typeof x.title==='string'&&typeof x.image==='string'&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(x.image)&&x.image.length<350000).slice(0,6):[]}
function qualitySavePicture(canvas,title,strokes){
 const thumb=document.createElement('canvas');thumb.width=640;thumb.height=384;thumb.getContext('2d').drawImage(canvas,0,0,640,384);
 const image=thumb.toDataURL('image/png');if(image.length>=350000)return 'Das Bild ist für die Galerie zu groß. Speichere es bitte als PNG.';
 const items=qualityGallery();if(items.length>=6)return 'Die Galerie enthält sechs Bilder. Lade ein Bild herunter und entferne es bewusst, bevor du ein weiteres speicherst.';
 items.push({title:(title||'Mein Bild '+(items.length+1)).slice(0,70),image,strokes:qualityValidStrokes(strokes)});const payload=JSON.stringify(items);if(payload.length>2500000)return 'Galeriespeicher ist zu groß. Sichere ein Bild als PNG und entferne es bewusst.';save('qualityGalleryV1',payload);return 'Bild in der Galerie gespeichert. Du kannst es später erneut bearbeiten.';
}
function qualityPortfolioMarkup(){
 const root=document.createElement('div');root.className='quality-portfolio';
 const title=document.createElement('h2');title.textContent='Mein Farbportfolio';root.append(title);
 const intro=document.createElement('p');intro.textContent='Lernstand, Farbproben und eigene Gestaltungen · nur Daten dieses Browsers.';root.append(intro);
 const state=studioState();
 for(const [j,[topic]] of studioTopics.entries()){const ids=studioBank.map((q,id)=>q[0]===j?id:-1).filter(id=>id>=0),secure=ids.filter(id=>state[id]?.correct&&!state[id]?.assisted).length;const p=document.createElement('p');p.textContent=topic+': '+secure+' von '+ids.length+' Aufgaben zuletzt selbstständig richtig.';root.append(p)}
 const exam=studioSavedRun(true);if(exam?.finished&&Array.isArray(exam.answers)&&Array.isArray(exam.ids)){const p=document.createElement('p');p.textContent='Letzte Probeklassenarbeit: '+exam.answers.filter(x=>x?.correct).length+' von '+exam.ids.length+' Auswahlfragen richtig. Offene Aufgaben separat bewerten.';root.append(p);const tasks=studioOpenTasks[exam.variant];if(tasks)tasks.forEach(([question,criteria],j)=>{const h=document.createElement('h4'),answer=document.createElement('p'),rubric=document.createElement('p');h.textContent=question;answer.textContent='Meine Antwort: '+(exam.open?.[j]||'Nicht beantwortet');rubric.textContent='Bewertungskriterien: '+criteria;root.append(h,answer,rubric)})}
 const h=document.createElement('h3');h.textContent='Meine Mischproben';root.append(h);const list=document.createElement('div');list.className='portfolio-swatches';root.append(list);
 for(const p of samples){const fig=document.createElement('figure'),sw=document.createElement('div'),cap=document.createElement('figcaption');sw.className='portfolio-swatch';sw.style.background=p.color;cap.textContent=sampleRecipe(p)+(p.note?' · '+p.note:'');fig.append(sw,cap);list.append(fig)}
 for(const nr of [3,6,8]){const data=mixSheetData(nr);if(data.cells.some(p=>p.used)||data.observation||data.recipes.some(Boolean)){const page=filledMixSheet(nr);page.classList.add('portfolio-sheet');root.append(page)}}
 const gallery=document.createElement('h3');gallery.textContent='Meine Bilder';root.append(gallery);
 for(const item of qualityGallery()){const fig=document.createElement('figure');fig.className='portfolio-picture';const img=document.createElement('img');img.src=item.image;img.alt=item.title;const cap=document.createElement('figcaption');cap.textContent=item.title;fig.append(img,cap);root.append(fig)}
 return root;
}
function qualityPortfolio(){
 stage.innerHTML='<article class="surface studio"><h2>Galerie und Lernportfolio</h2><p>Deine Bilder, Farbproben, Mischblätter und Lernergebnisse bleiben auf diesem Gerät. Exportiere dein Portfolio, bevor du den Browser wechselst.</p><div class="tools"><button id="qualityPortfolioPrint">Portfolio drucken / PDF</button><button id="qualityPortfolioHtml">Portfolio als HTML speichern</button><a href="#malstudio">Weiter malen</a></div><div id="qualityPortfolioContent"></div><h3>Galerie verwalten</h3><div id="qualityGalleryManage"></div></article>';
 by('qualityPortfolioContent').append(qualityPortfolioMarkup());
 qualityGallery().forEach((item,index)=>{const row=document.createElement('div');row.className='tools';const name=document.createElement('strong');name.textContent=item.title;const dl=document.createElement('a');dl.textContent='PNG speichern';dl.download='Farbatelier-'+(index+1)+'.png';dl.href=item.image;const del=document.createElement('button');del.textContent='Entfernen';del.onclick=()=>{if(confirm('Dieses Bild aus der Galerie entfernen?')){const list=qualityGallery();list.splice(index,1);save('qualityGalleryV1',JSON.stringify(list));qualityPortfolio()}};row.append(name,dl);if(Array.isArray(item.strokes)){const open=document.createElement('button');open.textContent='Weiterbearbeiten';open.onclick=()=>{if(confirm('Das gespeicherte Bild in die Malwerkstatt laden? Sichere zuvor dein aktuelles Bild in der Galerie.')){save('studioDrawingV1',JSON.stringify(qualityValidStrokes(item.strokes)));save('qualityActiveTitle',item.title);location.hash='malstudio'}};row.append(open)}else{const old=document.createElement('span');old.textContent='Älteres Bild: als PNG verfügbar';row.append(old)}row.append(del);by('qualityGalleryManage').append(row)});
 by('qualityPortfolioPrint').onclick=()=>qualityPrint(qualityPortfolioMarkup());
 by('qualityPortfolioHtml').onclick=()=>studioDownload('Mein-Farbportfolio.html','text/html;charset=utf-8','<!doctype html><html lang="de"><meta charset="utf-8"><title>Mein Farbportfolio</title><style>body{font:16px/1.5 system-ui;color:#222;max-width:900px;margin:2rem auto;padding:1rem}img{max-width:100%}figure{margin:1rem 0}section,figure{break-inside:avoid}.mixsheet-grid,.portfolio-swatches{display:flex;gap:12px}.mixsheet-grid>div{flex:1}.mixsheet-cell,.portfolio-swatch{height:80px;border:1px solid #444}.sheet-water{background:linear-gradient(var(--sheet-tone),var(--sheet-tone)),linear-gradient(transparent 46%,#222 46%,#222 54%,transparent 54%)}@media print{body{margin:0}*{print-color-adjust:exact}}</style><body>'+qualityPortfolioMarkup().outerHTML+'</body></html>');
}
function qualityPrint(content){
 document.querySelector('.print-sheet')?.remove();const sheet=document.createElement('article');sheet.className='print-sheet quality-print';sheet.append(content);document.body.append(sheet);window.addEventListener('afterprint',()=>sheet.remove(),{once:true});window.print();
}
const qualityLessons=[
 ['Farbkreis und Farbgruppen','Primär-, Sekundär- und Tertiärfarben einordnen.','Malkasten, Farbsteine, weißes Papier',[['5','Vorwissen aktivieren','Welche Farben braucht man als Ausgangsfarben?','#farbgruppen'],['10','Vormachen','Den Farbkreis schrittweise aufbauen.','#kreisstudio'],['15','Erproben','Drei Grundmischungen und Zwischenfarben anlegen.','#mischlabor'],['10','Vertiefen','Farbsteine ohne Namen zuordnen.','#kreistraining'],['5','Sichern','Eine Farbgruppe mit Beispiel erklären.','#lerntraining?thema=0']],'Drei Grundfarben, drei Sekundärfarben, sechs Tertiärfarben; Zwischenfarbe an passender Stelle.'],
 ['Mischverhältnisse','Mengenanteile sehen, beschreiben und übertragen.','Mischpalette, Pinsel, zwei Deckfarben, Mischblatt',[['5','Einstieg','Zwei gleich große Portionen vergleichen.','#mischlabor'],['10','Vormachen','30 : 70 und 70 : 30 am proportionalen Balken zeigen.','#mischlabor'],['15','Erproben','Zwei unterschiedliche Rezepte festhalten.','#farbwerkstatt?thema=8'],['10','Transfer','Ein Rezept verdoppeln und den Farbton vergleichen.','#farbwerkstatt?thema=10'],['5','Sichern','Mengenanteile in eigenen Worten erklären.','#lerntraining?thema=1']],'Beide Anteile ergeben 100 Prozent; beim Verdoppeln werden beide Mengen verdoppelt.'],
 ['Gegenfarben und Komplementärkontrast','Gegenfarben finden und Mischen von Nebeneinanderstellen unterscheiden.','Orange, Blau, Papier, Mischpalette',[['5','Einstieg','Zwei gleichfarbige Motive betrachten.','#unterricht?teil=projektion'],['10','Vormachen','Sechs Schritte zur Gegenfarbe.','#farbexperimente'],['15','Erproben','Orange und Blau nebeneinander und gemischt vergleichen.','#komplementaerfarben'],['10','Vertiefen','Einen passenden Hintergrund gestalten.','#bildaufgabe'],['5','Sichern','Eine Kontrastwirkung begründen.','#lerntraining?thema=2']],'Gegenfarben liegen gegenüber; getrennte Flächen ergeben Kontrast, beim Mischen kann die Buntheit abnehmen.'],
 ['Helligkeit, Buntheit und Deckkraft','Aufhellen, Trüben und Verdünnen gezielt unterscheiden.','Deckweiß, Wasser, Orange, Blau, wasserfester Stift',[['5','Einstieg','Hell und kräftig unterscheiden.','#unterricht?teil=helligkeit'],['10','Vormachen','Farbleitern betrachten.','#farbexperimente'],['15','Erproben','Vergleichsreihen mit Weiß und Blau anlegen.','#farbwerkstatt?thema=3'],['10','Vertiefen','Wasser und Deckweiß vergleichen.','#farbwerkstatt?thema=6'],['5','Sichern','Ergebnis mit einer Probe begründen.','#lerntraining?thema=3']],'Weiß kann aufhellen; Gegenfarben können trüben; Wasser kann den Untergrund sichtbarer machen.'],
 ['Farbwirkung und räumliche Tiefe','Farbentscheidungen für Stimmung und Bildtiefe begründen.','Papier, Deckfarben oder Tablet',[['5','Einstieg','Zwei Landschaften betrachten.','#farbexperimente'],['10','Vormachen','Nur die Farbpalette des Waldes ändern.','#farbwerkstatt?thema=4'],['15','Gestalten','Hügel durch unterschiedliche Farbtöne staffeln.','#farbwerkstatt?thema=13'],['10','Vergleichen','Partnergespräch mit konkreter Bildstelle.','#farbwerkstatt?thema=7'],['5','Sichern','Bildwirkung in eigenen Worten erläutern.','#lernpass']],'Gleiche Motive vergleichen; Farbwirkung begründen; schwächere Kontraste können räumliche Tiefe unterstützen.'],
 ['Flächenkontrast und Gestaltung','Farbflächen gezielt einsetzen und Gestaltung reflektieren.','Papier, Farbflächen, Stifte oder Tablet',[['5','Einstieg','Kleine und große Farbflächen vergleichen.','#farbwerkstatt?thema=12'],['10','Vormachen','Ein Plakat mit wechselnder Motivgröße zeigen.','#farbwerkstatt?thema=14'],['15','Gestalten','Eine eigene Plakatidee entwickeln.','#malstudio'],['10','Auswerten','Bild und Erklärung im Portfolio betrachten.','#portfolio'],['5','Sichern','Blickfang und Absicht benennen.','#unterricht?teil=raster']],'Nur die Flächengröße gezielt ändern; Wirkung an einer Stelle erklären; Gestaltungsabsicht berücksichtigen.']
];
function qualityTeacher(){
 stage.innerHTML='<article class="surface studio"><h2>Unterricht planen und projizieren</h2><p>Sechs 45-Minuten-Vorschläge mit Lernziel, Material, Erarbeitung, Sicherung und Differenzierung. Die bisherige Unterrichtswerkstatt bleibt erhalten.</p><label>Unterrichtseinheit<select id="qualityLesson">'+options(qualityLessons.map(x=>x[0]),0)+'</select></label><div id="qualityLessonContent"></div><div class="tools"><button id="qualityLessonPrint">Unterrichtsplan drucken</button><button id="qualityLessonProject">Tafelansicht öffnen</button><a href="#unterricht">Bisherige Unterrichtswerkstatt</a><a href="#klassenauswertung">Anonyme Klassenauswertung</a></div></article>';
 const pick=by('qualityLesson'),content=by('qualityLessonContent');
 function draw(){const [title,goal,material,phases,solution]=qualityLessons[+pick.value];content.innerHTML='<section><h3>'+title+'</h3><p><strong>Lernziel:</strong> '+goal+'</p><p><strong>Material:</strong> '+material+'</p><ol>'+phases.map(([min,phase,task,href])=>'<li><strong>'+min+' Min. · '+phase+'</strong><p>'+task+' <a href="'+href+'" aria-label="'+phase+': interaktiven Lernbereich öffnen">Öffnen</a></p></li>').join('')+'</ol><details><summary>Differenzierung und Erwartungshorizont</summary><p>Unterstützung: Beispiel vormachen, Farbgruppen beschriften und mit gleich großen Portionen arbeiten. Vertiefung: eigene Farbwahl begründen und eine weitere Probe planen.</p><p>'+solution+'</p></details></section>'}
 pick.onchange=draw;draw();
 by('qualityLessonPrint').onclick=()=>{const clone=content.cloneNode(true);clone.querySelectorAll('details').forEach(x=>x.open=true);qualityPrint(clone)};
 by('qualityLessonProject').onclick=()=>{
  const [title,goal,material,phases,solution]=qualityLessons[+pick.value],dlg=document.createElement('dialog');dlg.className='quality-projection';dlg.setAttribute('aria-label','Tafelansicht');
  dlg.innerHTML='<div class="dialog-closebar"><button type="button" autofocus>Schließen</button></div><h2>'+title+'</h2><p>'+goal+'</p><div id="qualityProjectStep"></div><div class="tools"><button id="qualityProjectBack">Zurück</button><button id="qualityProjectNext">Weiter</button><button id="qualityProjectReveal" aria-expanded="false">Lösung einblenden</button></div><div id="qualityProjectSolution" hidden>'+solution+'</div>';
  let step=0;
  function show(){const [time,phase,task,href]=phases[step];const svg=+pick.value===0?farbring(3):+pick.value===1?studioGraphic([0,4,70]):+pick.value===2?farbring(3):+pick.value===3?studioGraphic('light'):+pick.value===4?waldbild(morgen):studioGraphic('area');by('qualityProjectStep').innerHTML='<p><strong>Phase '+(step+1)+' von '+phases.length+' · '+time+' Min.</strong></p><h3>'+phase+'</h3><p>'+task+'</p><div class="quality-project-graphic">'+svg+'</div><a href="'+href+'">Interaktive Übung öffnen</a>';by('qualityProjectBack').disabled=step===0;by('qualityProjectNext').disabled=step===phases.length-1;by('qualityProjectStep').querySelector('a').onclick=()=>dlg.close();by('qualityProjectSolution').hidden=true;by('qualityProjectReveal').setAttribute('aria-expanded','false');by('qualityProjectReveal').textContent='Lösung einblenden'}
  document.body.append(dlg);dlg.querySelector('.dialog-closebar button').onclick=()=>dlg.close();dlg.onclose=()=>{dlg.remove();by('qualityLessonProject')?.focus()};by('qualityProjectBack').onclick=()=>{if(step)step--;show()};by('qualityProjectNext').onclick=()=>{if(step<phases.length-1)step++;show()};by('qualityProjectReveal').onclick=()=>{const el=by('qualityProjectSolution');el.hidden=!el.hidden;by('qualityProjectReveal').setAttribute('aria-expanded',String(!el.hidden));by('qualityProjectReveal').textContent=el.hidden?'Lösung einblenden':'Lösung ausblenden'};show();dlg.showModal();
 };
}

/* Worked examples use different cases from the independent exam bank. */
const qualityExamples=[
 {title:'Von der Grundfarbe zur Zwischenfarbe',steps:[['Ausgangsfarben','Die Grundfarben sind im Modell nach Itten Gelb, Rot und Blau.',()=>studioSwatches([0,4,8])],['Mischfarbe','Gelb und Blau ergeben Grün. Grün gehört zur zweiten Ordnung.',()=>studioSwatches([0,8,10])],['Zwischenfarbe','Gelb und Grün ergeben Gelb-Grün. Der Name hilft dir, die Nachbarn zu finden.',()=>studioSwatches([0,11,10])]]},
 {title:'Farbmengen vergleichen',steps:[['Gleiche Portionen','Vier gleich große Pinselportionen: drei Blau und eine Rot.',()=>studioGraphic([8,4,25])],['Anteile bestimmen','Eine von vier Portionen entspricht einem Viertel, also 25 Prozent. Blau hat 75 Prozent.',()=>studioGraphic([8,4,25])],['Rezept vergrößern','Verdopple beide Mengen: sechs Blau und zwei Rot. Das Verhältnis bleibt gleich.',()=>studioGraphic([8,4,25])]]},
 {title:'Gegenfarben finden',steps:[['Startfarbe auswählen','Wir beginnen bei Blau-Grün. Markiere gedanklich das Feld.',()=>farbring(3,[9])],['Eine halbe Runde gehen','Zähle sechs Schritte. Du landest bei Rot-Orange.',()=>farbring(3,[9,3],true)],['Wirkung unterscheiden','Nebeneinander können die Farben stark kontrastieren; beim Mischen kann die Buntheit abnehmen.',()=>'<div class="color-example"><figure><span style="background:linear-gradient(90deg,'+hex[9]+' 50%,'+hex[3]+' 50%)"></span><figcaption>Nebeneinander</figcaption></figure><figure><span style="background:'+pigmentPreview(hex[9],hex[3],.5)+'"></span><figcaption>Gemischt (Modell)</figcaption></figure></div>']]},
 {title:'Farbe und Helligkeit gezielt verändern',steps:[['Nur eine Sache ändern','Beginne mit einer Probe Violett.',()=>studioSwatches([6])],['Aufhellen','Mische ein wenig Weiß hinein. Die Probe wird heller.',()=>'<div class="color-example"><figure><span style="background:'+hex[6]+'"></span><figcaption>Violett</figcaption></figure><figure><span style="background:'+interp(hex[6],'#ffffff',.4)+'"></span><figcaption>Mit Weiß</figcaption></figure></div>'],['Wirkung beschreiben','Helligkeit ist nicht dasselbe wie Buntheit. Beobachte beide Eigenschaften und beschreibe sie getrennt.',()=>'<div class="color-example"><figure><span style="background:#bca2cc"></span><figcaption>Heller und gedämpfter</figcaption></figure><figure><span style="background:#6633a0"></span><figcaption>Dunkler und kräftiger</figcaption></figure></div>']]}
];
function qualityWorkedExample(parent,topic=0){
 const box=document.createElement('details');box.className='quality-example';
 const summary=document.createElement('summary');summary.textContent='Ein vorgemachtes Beispiel Schritt für Schritt ansehen';
 const label=document.createElement('label');label.textContent='Beispiel wählen';const pick=document.createElement('select');qualityExamples.forEach((v,j)=>pick.add(new Option(v.title,j)));pick.value=String(Math.max(0,topic));
 label.append(pick);const area=document.createElement('div');const nav=document.createElement('div');nav.className='tools';
 const prev=document.createElement('button'),next=document.createElement('button');prev.type=next.type='button';prev.textContent='← Zurück';next.textContent='Weiter →';nav.append(prev,next);
 let step=0;
 function draw(){const e=qualityExamples[+pick.value],item=e.steps[step];area.innerHTML='<p class="eyebrow">BEISPIEL · SCHRITT '+(step+1)+' VON '+e.steps.length+'</p><h4>'+item[0]+'</h4>'+item[2]()+'<p>'+item[1]+'</p>';prev.disabled=step===0;next.disabled=step===e.steps.length-1}
 pick.onchange=()=>{step=0;draw()};prev.onclick=()=>{if(step)step--;draw()};next.onclick=()=>{if(step<2)step++;draw()};draw();box.append(summary,label,area,nav);parent.append(box);return box;
}

function qualityMixFeedback(a,b,n,complement){
 const recipe=(100-n)+' % '+names[a]+' und '+n+' % '+names[b]+'. ';
 if(n===0||n===100)return recipe+'Du verwendest nur '+names[n===0?a:b]+'. Gib etwas von der anderen Farbe hinzu und beobachte die Veränderung.';
 if(complement)return recipe+(n===50?'Beide Gegenfarben sind gleich stark nach Menge vertreten. Ihre Mischung kann gedämpft wirken.':'Die Menge '+names[n<50?a:b]+' überwiegt. Vergleiche mit der reinen Ausgangsfarbe: Die Gegenfarbe kann ihre Buntheit dämpfen.')+' Echte Pigmente haben unterschiedliche Färbekraft.';
 const target=names[(a+2)%12],dominant=names[n<50?a:b];
 return recipe+names[a]+' und '+names[b]+' ergeben im Itten-Modell '+target+'. '+(n===50?'Bei gleich großen Anteilen zeigt das Modell den mittleren Mischton.':'Mehr '+dominant+' verschiebt den Farbton in Richtung '+dominant+'.'+(a===0&&n<50?' Das Orange wirkt dabei gelblicher und im Modell heller.':a===0&&n>50?' Das Orange wird rötlicher.':''))+' Probiere das Rezept auch mit echten Malfarben.';
}
function qualityMixTargets(a,b,complement){
 const root=by('mixTargets'),values=complement?[0,10,25,50,75,90,100]:[0,25,50,75,100];
 root.innerHTML=values.map(n=>'<button type="button" data-mix-target="'+n+'"><span class="mix-target-swatch" style="background:'+(complement?pigmentPreview(hex[a],hex[b],n/100):grundMischton(a,n))+'"></span><strong>'+(complement?(100-n)+' : '+n:names[(a+n/25)%12])+'</strong><span>'+(100-n)+' % '+names[a]+'<br>'+n+' % '+names[b]+'</span></button>').join('');
 root.querySelectorAll('button').forEach(el=>el.onclick=()=>{const r=by('ratio');r.value=el.dataset.mixTarget;r.dispatchEvent(new Event('input',{bubbles:true}))});
}
function qualityVisited(){
 const raw=stored('qualityVisitedV1',[]);return Array.isArray(raw)?raw.filter(x=>typeof x==='string'&&Object.hasOwn(views,x)):[];
}
function qualityVisit(selected){
 if(['start','unterricht','familie','lehrerplan','klassenauswertung','portfolio'].includes(selected))return;
 const set=new Set(qualityVisited());set.add(selected);save('qualityVisitedV1',JSON.stringify([...set]));
}
function qualityProgress(){
 const all=[...new Set(qualityGroups.flatMap(g=>g[3].map(x=>x[1].slice(1).split('?')[0])))].filter(x=>x!=='portfolio');
 const seen=qualityVisited(),n=all.filter(x=>seen.includes(x)).length;
 const stars=studioTopics.filter((_,k)=>studioBank.every((x,j)=>x[0]!==k||studioState()[j]?.correct&&!studioState()[j]?.assisted)).length;
 return '<p><strong>'+n+' von '+all.length+' Bereichen entdeckt</strong> · '+stars+' von 4 Themensternen</p><progress aria-label="Entdeckte Lernbereiche" max="'+all.length+'" value="'+n+'"></progress><p>Entdeckt bedeutet geöffnet, nicht sicher beherrscht. Sterne erhältst du für selbstständig gelöste Trainingsaufgaben.</p>';
}
function qualityClassReport(){
 const state=studioState(),code=read('qualityReportCode')||crypto.randomUUID();
 save('qualityReportCode',code);
 return {format:'farbatelier-lernbericht-v1',code,results:studioBank.map((_,j)=>state[j]?{correct:state[j].correct===true,assisted:state[j].assisted===true}:null),visited:qualityVisited(),date:new Date().toISOString().slice(0,10)};
}
function qualityClassroom(){
 stage.innerHTML='<article class="surface studio"><h2>Klassenauswertung – auf diesem Gerät</h2><p>Schüler exportieren freiwillig ihren anonymen Lernbericht aus dem Lernstudio. Importiere mehrere JSON-Dateien. Die Auswertung wird nur in dieser geöffneten Seite erstellt. Keine Namen, keine Serverübertragung, kein automatisches Klassenregister.</p><label>Lernberichte auswählen<input type="file" id="qualityClassFiles" accept=".json,application/json" multiple></label><p id="qualityClassStatus" role="status"></p><div id="qualityClassResults"></div><button id="qualityClassClear">Auswertung leeren</button><p><a href="#lehrerplan">Zu den Unterrichtsplänen</a></p></article>';
 let reports=new Map(),seq=0;
 function draw(){
  const rows=[...reports.values()],out=by('qualityClassResults');out.replaceChildren();
  const total=document.createElement('h3');total.textContent=rows.length+' unterschiedliche Lernberichte';out.append(total);
  const table=document.createElement('table');table.className='quality-class-table';table.innerHTML='<thead><tr><th>Kompetenz</th><th>Bearbeitet</th><th>Ohne Hilfe richtig</th><th>Fehler / Hilfe</th></tr></thead>';
  const body=document.createElement('tbody');studioTopics.forEach(([topic],k)=>{const ids=studioBank.map((x,j)=>x[0]===k?j:-1).filter(j=>j>=0),values=rows.flatMap(r=>ids.map(id=>r.results[id]).filter(Boolean)),correct=values.filter(x=>x.correct&&!x.assisted).length;const tr=document.createElement('tr');[topic,values.length,correct,values.length-correct].forEach((value,j)=>{const cell=document.createElement(j===0?'th':'td');cell.textContent=value;tr.append(cell)});body.append(tr)});table.append(body);out.append(table);
  const header=document.createElement('h3');header.textContent='Aufgaben mit Wiederholungsbedarf';out.append(header);
  const needs=studioBank.map((x,j)=>({x,n:rows.filter(r=>r.results[j]&&(!r.results[j].correct||r.results[j].assisted)).length})).filter(x=>x.n).sort((a,b)=>b.n-a.n).slice(0,8);
  const list=document.createElement('ol');for(const item of needs){const li=document.createElement('li');li.textContent=item.n+' Bericht(e): '+item.x[2];list.append(li)}out.append(list);
  const visited=document.createElement('details');visited.innerHTML='<summary>Geöffnete Lernbereiche (kein Nachweis der Bearbeitung)</summary>';const ul=document.createElement('ul');for(const key of [...new Set(rows.flatMap(r=>r.visited))]){const li=document.createElement('li');li.textContent=(qualityRouteLabel('#'+key)||key)+': '+rows.filter(r=>r.visited.includes(key)).length+' Bericht(e)';ul.append(li)}visited.append(ul);out.append(visited);
 }
 by('qualityClassFiles').onchange=async e=>{const token=++seq,files=[...e.target.files].slice(0,100);let accepted=0,rejected=0;for(const f of files){try{if(f.size>100000)throw Error('Datei zu groß');const r=JSON.parse(await f.text());if(token!==seq||!by('qualityClassResults'))return;if(r.format!=='farbatelier-lernbericht-v1'||typeof r.code!=='string'||!/^[a-zA-Z0-9-]{1,80}$/.test(r.code)||!Array.isArray(r.results)||r.results.length!==studioBank.length||!r.results.every(x=>x===null||x&&typeof x.correct==='boolean'&&typeof x.assisted==='boolean')||!Array.isArray(r.visited)||!r.visited.every(x=>typeof x==='string'&&Object.hasOwn(views,x)))throw Error('Format');reports.set(r.code,r);accepted++}catch{rejected++}}if(token!==seq||!by('qualityClassStatus'))return;by('qualityClassStatus').textContent=accepted+' Bericht(e) eingelesen, '+rejected+' ungültig. Mehrfach importierte Berichte werden ersetzt.';draw()};
 by('qualityClassClear').onclick=()=>{seq++;reports.clear();by('qualityClassFiles').value='';by('qualityClassStatus').textContent='Auswertung geleert.';draw()};draw();
}
