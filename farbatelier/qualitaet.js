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
 const last=read('qualityLastRoute');const label=qualityRouteLabel(last);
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
 const hash=location.hash,label=qualityRouteLabel(hash);if(label&&!['unterricht','lehrerplan','familie','portfolio'].includes(selected))save('qualityLastRoute',hash);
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
function qualityGallery(){const raw=stored('qualityGalleryV1',[]);return Array.isArray(raw)?raw.filter(x=>x&&typeof x.title==='string'&&typeof x.image==='string'&&/^data:image\/png;base64,[A-Za-z0-9+/=]+$/.test(x.image)&&x.image.length<350000).slice(0,6):[]}
function qualitySavePicture(canvas,title){
 const thumb=document.createElement('canvas');thumb.width=640;thumb.height=384;thumb.getContext('2d').drawImage(canvas,0,0,640,384);
 const image=thumb.toDataURL('image/png');if(image.length>=350000)return 'Das Bild ist für die Galerie zu groß. Speichere es bitte als PNG.';
 const items=qualityGallery();if(items.length>=6)return 'Die Galerie enthält sechs Bilder. Lade ein Bild herunter und entferne es bewusst, bevor du ein weiteres speicherst.';
 items.push({title:(title||'Mein Bild '+(items.length+1)).slice(0,70),image});save('qualityGalleryV1',JSON.stringify(items));return 'Bild in der Galerie gespeichert.';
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
 qualityGallery().forEach((item,index)=>{const row=document.createElement('div');row.className='tools';const name=document.createElement('strong');name.textContent=item.title;const dl=document.createElement('a');dl.textContent='PNG speichern';dl.download='Farbatelier-'+(index+1)+'.png';dl.href=item.image;const del=document.createElement('button');del.textContent='Entfernen';del.onclick=()=>{if(confirm('Dieses Bild aus der Galerie entfernen?')){const list=qualityGallery();list.splice(index,1);save('qualityGalleryV1',JSON.stringify(list));qualityPortfolio()}};row.append(name,dl,del);by('qualityGalleryManage').append(row)});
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
 stage.innerHTML='<article class="surface studio"><h2>Unterricht planen und projizieren</h2><p>Sechs 45-Minuten-Vorschläge mit Lernziel, Material, Erarbeitung, Sicherung und Differenzierung. Die bisherige Unterrichtswerkstatt bleibt erhalten.</p><label>Unterrichtseinheit<select id="qualityLesson">'+options(qualityLessons.map(x=>x[0]),0)+'</select></label><div id="qualityLessonContent"></div><div class="tools"><button id="qualityLessonPrint">Unterrichtsplan drucken</button><button id="qualityLessonProject">Tafelansicht öffnen</button><a href="#unterricht">Bisherige Unterrichtswerkstatt</a></div></article>';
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
