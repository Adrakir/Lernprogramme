'use strict';
const by=id=>document.getElementById(id),stage=by('stage');
const options=(values,i)=>values.map((name,j)=>'<option value="'+j+'" '+(j===i?'selected':'')+'>'+name+'</option>').join('');
document.body.classList.toggle('dark',read('theme')==='dark');
function exerciseFeedback(el,state){if(el)el.dataset.feedback=state;}
function exerciseChoice(el,state){if(el)el.dataset.answerState=state;}
function themeState(){by('theme').setAttribute('aria-pressed',String(document.body.classList.contains('dark')))}
themeState();by('theme').onclick=()=>{document.body.classList.toggle('dark');themeState();save('theme',document.body.classList.contains('dark')?'dark':'light')};
let chosen=2;
let highlighted=0;
function chooseColor(i){
 wheelMessage=names[i]+' gehört zur Gruppe '+familyNames[order(i)]+'.';
 chosen=i;
 if(highlighted) highlighted=order(i);
 wheel();
}
function point(r,angle){const a=angle*Math.PI/180;return [180+r*Math.cos(a),180+r*Math.sin(a)].join(' ')}
function wheel(){
 const openPanels=new Set([...stage.querySelectorAll("details[open] > summary")].map(el=>el.textContent));
 const segments=names.map((name,i)=>{
   const a=-105+30*i,b=a+30,active=!highlighted||highlighted===order(i);
   const [x,y]=point(126,-90+30*i).split(' ');
   return `<g opacity="${active?1:0.27}"><path data-color="${i}" fill="${hex[i]}" stroke="#151c45" stroke-width="3" d="M ${point(163,a)} A 163 163 0 0 1 ${point(163,b)} L ${point(88,b)} A 88 88 0 0 0 ${point(88,a)} Z"><title>${name} · ${group(i)}</title></path><g pointer-events="none"><circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="#182044" stroke-width="${i===chosen?3:0}"/><text x="${x}" y="${y}" dy=".35em" text-anchor="middle" font-size="14" font-weight="700" fill="#182044">${order(i)}</text></g></g>`;
 }).join('');
 const legend=familyNames.map((name,i)=>`<button type="button" data-family="${i}" aria-pressed="${highlighted===i}">${i?i+' · ':''}${name}</button>`).join('');
 const opp=opposite(chosen);
 const colorExample=(indices,label)=>'<div class="color-example" aria-label="'+label+'">'+indices.map(i=>'<figure><span style="background:'+hex[i]+'"></span><figcaption>'+names[i]+'</figcaption></figure>').join('')+'</div>';
 stage.innerHTML='<div class="wheelpanel"><div><div class="eyebrow">INTERAKTIVER FARBKREIS</div><h2>Der Farbkreis<br>nach Itten</h2><p>Tippe auf einen Farbton oder hebe eine ganze Farbgruppe hervor.</p><div class="wheel-legend" role="group" aria-label="Farbgruppen hervorheben">'+legend+'</div><p class="family-hint">'+familyHints[highlighted]+'</p><select aria-label="Farbe im Farbkreis wählen" id="pick">'+options(names,chosen)+'</select></div><svg class="wheel" viewBox="0 0 360 360" role="img" aria-label="Zwölfteiliger Farbkreis, ausgewählt: '+names[chosen]+'">'+segments+'<g id="oppositeLayer" pointer-events="none"></g><text x="180" y="183" fill="white" text-anchor="middle" font-size="23" font-weight="750">'+names[chosen]+'</text><text x="180" y="206" fill="#cbcde6" text-anchor="middle" font-size="14">'+group(chosen)+'</text></svg></div><figure style="margin:1.2rem 0"><h3>Kreis im Kreis</h3><a href="kreis-im-kreis.svg"><img src="kreis-im-kreis.svg" alt="Drei konzentrische Farbringe. Innen drei Grundfarben, in der Mitte sechs und außen zwölf beschriftete Farbtöne. Bild vergrößern." style="display:block;width:100%;max-width:640px;height:auto;margin:auto"></a><figcaption>Lies von innen nach außen: Orange liegt an der Grenze zwischen Gelb und Rot. Im äußeren Ring findest du auf der gelben Seite Gelb-Orange und auf der roten Seite Rot-Orange.</figcaption></figure><details class="surface"><summary>Die drei Farbkreise nebeneinander vergleichen</summary><figure style="margin:1.2rem 0"><a href="drei-farbkreise.svg" aria-label="Schaubild mit allen drei Farbkreisen vergrößern"><img src="drei-farbkreise.svg" alt="Ittens Farbkreis im Aufbau: drei Primärfarben, ergänzt auf sechs und schließlich zwölf Farbtöne." style="width:100%;height:auto;display:block"></a><figcaption>Gelb bleibt oben. Im zweiten Kreis liegt Orange zwischen Gelb und Rot. Im dritten kommt zwischen Gelb und Orange noch Gelb-Orange hinzu. Tippe zum Vergrößern auf das Bild.</figcaption></figure></details><div class="cards"><article class="tile"><div class="eyebrow">MISCHREZEPT</div><h3>'+names[chosen]+'</h3><p>'+(order(chosen)===3?'<b>Nur mit Grundfarben:</b> ':'')+recipes[chosen]+'</p>'+selectedGraphic(chosen)+'</article><article class="tile"><div class="eyebrow">GEGENFARBE</div><h3><b class="sw" style="background:'+hex[opp]+'"></b>'+names[opp]+'</h3><p>Genau sechs Felder entfernt. Nebeneinander können die beiden Farben besonders kräftig wirken.</p>'+colorExample([chosen,opp],'Ausgangsfarbe und Gegenfarbe')+'</article><article class="tile"><div class="eyebrow">NACHBARFARBEN</div><h3>'+names[(chosen+11)%12]+' und '+names[(chosen+1)%12]+'</h3><p>Sie liegen direkt neben '+names[chosen]+' und bilden sanfte Übergänge.</p>'+colorExample([(chosen+11)%12,chosen,(chosen+1)%12],'Nachbarfarben mit Ausgangsfarbe in der Mitte')+'</article></div>';
 stage.insertAdjacentHTML('beforeend','<details class="surface"><summary>Farbgruppen und Mischrezepte nachlesen</summary>'+familyLessons()+'</details>');
 stage.insertAdjacentHTML('beforeend','<details class="surface"><summary>Farbhilfe: Namen und Positionen</summary><ol>'+names.map((n,i)=>'<li>'+n+' · '+(i||12)+' Uhr</li>').join('')+'</ol></details>');
 farbspur(stage.querySelector('a[href="drei-farbkreise.svg"]').closest('figure').parentNode);
 stage.querySelectorAll('a[href="kreis-im-kreis.svg"],a[href="drei-farbkreise.svg"]').forEach(link=>{
  link.setAttribute('aria-haspopup','dialog');
  link.onclick=e=>{
   if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
   e.preventDefault();
   const dlg=document.createElement('dialog');dlg.className='image-zoom';dlg.setAttribute('aria-label','Farbkreis-Schaubild vergrößert');
   const title=document.createElement('h2');title.textContent=link.getAttribute('href')==='kreis-im-kreis.svg'?'Kreis im Kreis':'Die drei Farbkreise';
   const close=document.createElement('button');close.type='button';close.textContent='Schließen · zurück zur Lernseite';close.autofocus=true;close.className='dialog-close-button';
   const img=link.querySelector('img').cloneNode(true);img.removeAttribute('style');
   dlg.append(close,title,img);document.body.append(dlg);close.onclick=()=>dlg.close();
   dlg.addEventListener('close',()=>{dlg.remove();link.focus({preventScroll:true})},{once:true});dlg.showModal();
  };
 });
 enhanceWheel();
 wheelExtras();stage.querySelector('.wheelpanel').insertAdjacentHTML('afterend','<p class="family-next"><a href="#kreisstudio">Den Farbkreis aufbauen und Gegenfarben verbinden</a></p>');
 stage.querySelectorAll('details > summary').forEach(el=>{if(openPanels.has(el.textContent))el.parentElement.open=true});
 if(location.hash==="#farbkreis")guideBanner();
 by('pick').onchange=e=>{chooseColor(+e.target.value);by('pick').focus()};
 stage.querySelectorAll('[data-color]').forEach(el=>el.onclick=()=>chooseColor(+el.dataset.color));
 stage.querySelectorAll('[data-family]').forEach(button=>button.onclick=()=>{
   highlighted=Number(button.dataset.family);
   if(highlighted&&order(chosen)!==highlighted) chosen=names.findIndex((_,i)=>order(i)===highlighted);
   wheelMessage=names[chosen]+' gehört zur Gruppe '+familyNames[order(chosen)]+'.';
   wheel();
   stage.querySelector('[data-family="'+highlighted+'"]').focus();
 });
}
let mode=0,pair=0,amount=50;

const palettes = [{pair:0, amount:50}, {pair:0, amount:0}];
let taskPalette=false;
let initialMixRoute=true;
function showPalette(nextMode){
 if(!taskPalette)palettes[mode] = {pair, amount};
 mode = nextMode;
 taskPalette=location.hash.includes('?auftrag=')||sessionStorageSafe('guiding')===String(nextMode+1);
 ({pair, amount} = taskPalette?{pair:0,amount:0}:palettes[mode]);
 if(location.hash.includes('?fortsetzen') || (initialMixRoute && !taskPalette)){
  const last=stored('lastMix',null);
  if(last&&last.mode===mode&&Number.isInteger(last.pair)&&(mode?comps:bases)[last.pair]&&Number.isInteger(last.amount)&&last.amount>=0&&last.amount<=100)({pair,amount}=last);
 }
 initialMixRoute=false;
 mix();
}
function mix(){
 const pairs=mode?comps:bases,[a,b]=pairs[pair];
 stage.innerHTML='<article class="surface"><div class="eyebrow">MISCHLABOR</div><h2>'+(mode?'Komplementärfarben mischen':'Grundfarben mischen')+'</h2><p>'+(mode?'Wähle zwei Gegenfarben. Schiebe den Regler und beobachte, wie sich ihr Mischton verändert.':'Mische zwei Grundfarben oder <a href="#komplementaerfarben">probiere Komplementärfarben aus</a>.')+'</p><div class="tools"><label>Farbpaar<select id="pair">'+options(pairs.map(([x,y])=>names[x]+' und '+names[y]),pair)+'</select></label></div><section class="ratio-visual" aria-labelledby="ratioVisualTitle"><h3 id="ratioVisualTitle">So viel Farbe brauchst du</h3><p>Je größer ein Feld, desto mehr von dieser Farbe kommt in die Mischung. Beide Felder zusammen ergeben 100 %.</p><div id="ratioBar" class="ratio-bar" role="img"><span id="ratioLeft" style="background:'+hex[a]+'"></span><span id="ratioRight" style="background:'+hex[b]+'"></span></div><div class="ratio-legend"><span><i style="background:'+hex[a]+'"></i><strong id="ratioLeftText"></strong></span><span><i style="background:'+hex[b]+'"></i><strong id="ratioRightText"></strong></span></div><div id="ratioPortionVisual"></div><div class="tools"><button type="button" id="ratioCompare" aria-expanded="false" aria-controls="ratioComparison">Mit 50 : 50 vergleichen</button><span id="ratioVoice"></span></div><div id="ratioComparison" hidden><div class="color-example"><figure><span id="ratioCurrent"></span><figcaption id="ratioCurrentText"></figcaption></figure><figure><span id="ratioEqual"></span><figcaption>Gleich große Mengen (50 : 50)</figcaption></figure></div></div></section><label for="ratio"><strong id="ratioText"></strong></label><input class="range" type="range" min="0" max="100" step="1" id="ratio" value="'+amount+'"><div class="sample" id="sample"><strong id="result"></strong></div>'+'<div class="tools presets" aria-label="Mischverhältnis auswählen">'+[0,10,25,30,50,70,75,90,100].map(n=>'<button type="button" data-preset="'+n+'">'+(100-n)+' : '+n+'</button>').join('')+'</div>'+'<p class="note" id="observe"></p><p>Das Modell zeigt ungefähre Farbtöne. Echte Malfarben haben je nach Pigment eine andere Färbekraft.</p></article>';
 const aufgaben=document.createElement('details');aufgaben.className='surface';
 aufgaben.innerHTML='<summary>Mischaufträge ausprobieren</summary><ul>'+[9,10,11].map(i=>'<li><a href="#farbwerkstatt?thema='+i+'">'+werkThemen[i]+'</a></li>').join('')+'</ul>';
 stage.firstElementChild.append(aufgaben);
 setupLab(a,b);
 setupExperiments(a,b);
 setupStudentLab(a,b);
 const station=stage.querySelector('.mix-station');
 const ratioHelp=document.createElement('p');ratioHelp.className='mix-ratio-help';ratioHelp.textContent='Mischverhältnis ändern: Ziehe den Regler oder tippe auf ein Rezept. Links steht der Anteil '+names[a]+', rechts der Anteil '+names[b]+'.';
 station.prepend(ratioHelp);by('ratio').after(stage.querySelector('.presets'));
 station.insertBefore(stage.querySelector('.ratio-visual'),by('sample'));
 by('ratioCompare').onclick=()=>{const open=by('ratioComparison').hidden;by('ratioComparison').hidden=!open;by('ratioCompare').setAttribute('aria-expanded',String(open));by('ratioCompare').textContent=open?'Vergleich schließen':'Mit 50 : 50 vergleichen'};
 by('ratioEqual').style.background=mode?pigmentPreview(hex[a],hex[b],.5):grundMischton(a,50);
 const paint=document.createElement('button');paint.type='button';paint.id='mixToPaint';paint.textContent='Diese Mischung als Pinselfarbe verwenden';paint.onclick=()=>{qualityRememberMix(by('sample').style.backgroundColor,by('ratioText').textContent);location.hash='malstudio'};by('sample').after(paint);const feedback=document.createElement('section');feedback.className='mix-explain quality-goal';feedback.innerHTML='<h3>Dein Mischversuch erklärt</h3><p id="mixExplanation" role="status" aria-live="polite"></p><h4>Welchen Farbton möchtest du erreichen?</h4><div id="mixTargets" class="mix-targets"></div>';paint.after(feedback);qualityMixTargets(a,b,mode);
 if(!mode)stage.insertAdjacentHTML('beforeend','<p><a href="#gruenversuch">Mit dem Farbkasten: Mein Grün in zwei Versuchen</a></p>');
 function update(){const t=amount/100;
 stage.querySelectorAll('[data-preset]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.preset)===amount)));
 by('sample').style.background=mode?pigmentPreview(hex[a],hex[b],t):grundMischton(a,amount);
 by('ratioText').textContent=(100-amount)+' % '+names[a]+' + '+amount+' % '+names[b];
 by('ratio').setAttribute('aria-valuetext',by('ratioText').textContent);
 const left=100-amount,right=amount;
 by('ratioLeft').style.width=left+'%';by('ratioRight').style.width=right+'%';
 by('ratioLeft').textContent=left>=20?left+' %':'';by('ratioRight').textContent=right>=20?right+' %':'';
 by('ratioLeftText').textContent=left+' % '+names[a];by('ratioRightText').textContent=right+' % '+names[b];
 by('ratioBar').setAttribute('aria-label',by('ratioText').textContent);
 const gcd=(x,y)=>y?gcd(y,x%y):x,d=gcd(left,right),l=left/d,r=right/d;
 const dots=(n,i)=>'<span class="ratio-dots" aria-hidden="true">'+Array.from({length:n},()=>'<i style="background:'+hex[i]+'"></i>').join('')+'</span>';
 by('ratioPortionVisual').innerHTML='<p><strong>Genaues Verhältnis '+l+' : '+r+'</strong> · '+l+' gleich große Portionen '+names[a]+' und '+r+' '+names[b]+'.</p>'+(l+r<=20?'<div class="ratio-dot-pair">'+dots(l,a)+dots(r,b)+'</div>':'');
 by('ratioVoice').innerHTML=reader(by('ratioText').textContent+'. Verhältnis '+l+' zu '+r+'.');
 by('ratioCurrent').style.background=by('sample').style.backgroundColor;
 by('ratioCurrentText').textContent='Deine Mischung: '+left+' : '+right;
 by('result').textContent=mode?(amount===0?names[a]:amount===100?names[b]:'Mischung aus '+names[a]+' und '+names[b]):names[(a+Math.round(t*4))%12];
 by('observe').textContent=mode?'Vergleiche deine Mischung mit beiden Ausgangsfarben darüber. Welche wirkt am leuchtendsten? Beschreibe, wie sich die Buntheit beim Weiterdrehen verändert.':'Probiere 25 %, 50 % und 75 % aus. Bei 25 % kommen auf drei Portionen der ersten Farbe eine Portion der zweiten.';
 updateLab(a,b);
 if(!mode&&amount%25){const near=Math.round(amount/25),other=amount>25*near?near+1:near-1;by('result').textContent='Überwiegend '+names[(a+near)%12]+', mit einem Stich in Richtung '+names[(a+other)%12];}
 updateStrip(a,b);showMixView(a,b);rememberMix();by('mixExplanation').textContent=qualityMixFeedback(a,b,amount,mode);stage.querySelectorAll('[data-mix-target]').forEach(el=>el.setAttribute('aria-pressed',String(+el.dataset.mixTarget===amount)));}
 update();by('ratio').oninput=e=>{amount=+e.target.value;update()};by('pair').onchange=e=>{pair=+e.target.value;mix();by('pair').focus()};stage.querySelectorAll('[data-preset]').forEach(button=>button.onclick=()=>{
   amount=Number(button.dataset.preset);by('ratio').value=amount;update();
 });
 digitalTaskReturn(stage.lastElementChild);
 guideBanner();
}
const tasks=[
['Ein Orange in drei Stufen','Mische Gelb mit etwas Rot. Male eine Probe und lege etwas Orange für später beiseite. Gib in den Rest eine Pinselspitze Blau. Male die zweite Probe. Gib noch etwas Blau hinzu und male die dritte.','Vergleiche die erste und dritte Probe. Das Orange verliert an Buntheit und kann bräunlich wirken.'],
['Eine leuchtende Farbkante','Male ein Feld mit deinem übrigen Orange. Lass es trocknen. Setze mit sauberem Pinsel ein blaues Feld direkt daneben. Vergleiche das Farbpaar mit der gemischten Probe.','An der Kante hebt sich Orange kräftig von Blau ab. Das ist der Komplementärkontrast.'],
['Ein warmer und ein kühler Himmel','Male dieselbe kleine Landschaft zweimal. Verwende für den ersten Himmel Gelb, Orange und Rot, für den zweiten Blau und Blau-Grün. Beschreibe die Stimmung.','Der erste Himmel kann an Abendsonne erinnern, der zweite an Kälte. Auch die Nachbarfarben und das Motiv beeinflussen die Wirkung.'],
['Drei Grundfarben auf einer Palette','Mische Rot und Gelb zu Orange. Rühre wenig Blau ein. Vergleiche anschließend Mischungen mit unterschiedlichen Anteilen aller drei Grundfarben.','Es können Braun-, Grau- oder dunkle Töne entstehen. Das genaue Ergebnis hängt von Mengen und Pigmenten ab.']];
function atelier(){stage.innerHTML='<article class="surface"><div class="eyebrow">MIT PINSEL UND PAPIER</div><h2>Deine Malaufträge</h2><p>Du brauchst Gelb, Rot und Blau, Wasser, Pinsel, Papier und eine saubere Palette.</p>'+tasks.map(([title,task,check],i)=>'<details><summary>'+title+'</summary><p>'+task+'</p><details><summary>Beobachtung vergleichen</summary><p>'+check+'</p></details><label><input type="checkbox" data-done="'+i+'" '+(read('done'+i)==='1'?'checked':'')+'> Ausprobiert</label></details>').join('')+'<p class="note">Die passenden Malfelder findest du auf Seite 14 im <a href="lernheft.pdf#page=14">Lernheft zum Ausdrucken</a>.</p></article>';stage.querySelectorAll('[data-done]').forEach(el=>el.onchange=()=>save('done'+el.dataset.done,el.checked?'1':'0'))}
const questions=[
['Welche Grundfarben verwendet Ittens Farbkreis?',['Gelb, Rot und Blau','Orange, Grün und Violett','Rot, Grün und Blau'],0,'Aus Gelb, Rot und Blau werden in diesem Modell die weiteren Farbtöne gemischt.'],
['Wie mischst du Grün?',['Rot und Gelb','Gelb und Blau','Blau und Rot'],1,'Gelb und Blau ergeben Grün. Grün gehört zu den Sekundärfarben.'],
['Wie erhältst du ein Rot-Violett?',['Mehr Blau als Rot','Gelb und Violett zu gleichen Teilen','Mehr Rot als Blau'],2,'Rot-Violett liegt zwischen Rot und Violett. Beginne etwa mit drei Portionen Rot und einer Portion Blau.'],
['Welches Farbpaar liegt im Farbkreis gegenüber?',['Orange und Blau','Grün und Gelb','Violett und Rot'],0,'Orange und Blau sind sechs Felder voneinander entfernt. Sie sind Komplementärfarben.'],
['Wie malst du ein besonders kräftig wirkendes gelbes Sternmotiv?',['Etwas Violett ins Gelb rühren','Das Gelb mit viel Wasser verdünnen','Den gelben Stern auf violetten Grund malen'],2,'Gelb und Violett bilden nebeneinander einen Komplementärkontrast.'],
['Dein Rot soll gedämpfter werden. Was gibst du hinzu?',['Ein wenig Grün','Mehr Rot','Nur Wasser'],0,'Grün ist die Gegenfarbe zu Rot. In kleinen Mengen trübt es den roten Farbton.'],
['Was bedeutet ein Mischverhältnis von 3 zu 1?',['Gleich viel von beiden Farben','Drei gleich große Portionen der ersten und eine der zweiten Farbe','Drei verschiedene Grundfarben'],1,'Ein Viertel der Gesamtmenge stammt von der zweiten Farbe.'],
['Warum sieht dein Mischton anders aus als auf dem Bildschirm?',['Nur bei Dunkelheit stimmen die Farben','Alle Malkästen enthalten exakt dieselben Pigmente','Pigmente und Mischmengen beeinflussen das Ergebnis'],2,'Der Bildschirm zeigt ein vereinfachtes Modell. Im Malkasten kannst du die Mengen anpassen.'],
['Welche Farbgruppe eignet sich für einen eher warmen Sonnenhimmel?',['Blau und Blau-Grün','Gelb, Orange und Rot','Blau und Violett'],1,'Gelb, Orange und Rot erinnern häufig an Feuer oder Sonne. Die Umgebung beeinflusst die Wirkung.'],
['Was kann beim Mischen aller drei Grundfarben entstehen?',['Immer reines Weiß','Immer leuchtendes Gelb','Ein brauner, grauer oder dunkler Ton'],2,'Die Grundfarben können sich gegenseitig dämpfen. Die Anteile entscheiden mit über das Ergebnis.']];
function dot(i){return `<span class="paint-chip"><i style="background:${hex[i]}"></i>${names[i]}</span>`;}
function selectedGraphic(i){
 if(order(i)===1)return `<div class="single-paint">${dot(i)}</div>`;
 return (order(i)===3?'<p><b>Mit fertiger Sekundärfarbe:</b></p>':'')+recipe(mischPartner(i));
}
  function recipe([a,b,c]) {
    return `<div class="paint-recipe">${dot(a)}<span>+</span>${dot(b)}<span>=</span>${dot(c)}</div>`;
  }

function familyLessons() {
  function ring(indices, label) {
    const slices = names.map((name, i) => {
      const start = i * 30 - 105, end = start + 30;
      const color = indices.includes(i) ? hex[i] : 'var(--tint)';
      return `<path fill="${color}" stroke="var(--card)" stroke-width="4" d="M ${point(156,start)} A 156 156 0 0 1 ${point(156,end)} L ${point(97,end)} A 97 97 0 0 0 ${point(97,start)} Z"/>`;
    }).join('');
    return `<svg viewBox="0 0 360 360" role="img" aria-label="${label} im Farbkreis hervorgehoben: ${indices.map(i=>names[i]).join(', ')}">${slices}<text x="180" y="190" text-anchor="middle" fill="var(--ink)" font-size="44" font-weight="750">${indices.length}</text><text x="180" y="223" text-anchor="middle" fill="var(--sub)" font-size="23">Farben</text></svg>`;
  }
  function lesson(title, indices, explanation, graphic) {
    return `<article class="surface family"><div class="family-head">${ring(indices,title)}<div><h3>${title}</h3><p>${explanation}</p></div></div>${graphic}</article>`;
  }
  return `<header class="family-intro"><h2>Die drei Farbgruppen nach Itten</h2><p>Die kleinen Farbkreise zeigen dir, wo jede Gruppe liegt. In den Mischbildern siehst du, welche Farben zusammengehören.</p></header>`
    + lesson('Primärfarben', [0,4,8], 'Gelb, Rot und Blau sind die drei Grundfarben in Ittens Modell. Du beginnst mit diesen Farben aus dem Malkasten. Im Farbkreis liegen sie gleich weit auseinander.', `<div class="primaries">${[0,4,8].map(dot).join('')}</div>`)
    + lesson('Sekundärfarben', [2,6,10], 'Mischst du zwei verschiedene Grundfarben, entsteht eine Farbe zweiter Ordnung. Beginne mit etwa gleich großen Portionen. Im Kreis liegt die Mischfarbe genau zwischen ihren beiden Grundfarben.', farbgruppeMitglieder(2).map(i=>recipe(mischPartner(i))).join(''))
    + lesson('Tertiärfarben', [1,3,5,7,9,11], 'Mische eine Grundfarbe mit der benachbarten Sekundärfarbe. So entstehen die sechs Zwischenfarben im zwölfteiligen Farbkreis. Ihr Name verrät die beiden Nachbarn.', farbgruppeMitglieder(3).map(i=>recipe(mischPartner(i))).join('') + '<p class="note"><strong>Auch direkt aus Grundfarben:</strong> Für Gelb-Orange kannst du mit drei Portionen Gelb und einer Portion Rot beginnen. Für Rot-Orange vertauschst du die Mengen. Je nach Malfarbe brauchst du etwas mehr oder weniger.</p>')
    + '<p class="family-next"><a href="#mischlabor">Mischrezepte im Mischlabor ausprobieren</a></p>';
}


/* Fehlerdetektiv: visuelle Diagnoseaufgaben, ohne Änderungen am Lernstand. */
function farbDetektiv(){
 const cases=[
 {claim:'„Orange ist eine Grundfarbe.“',colors:[2],answers:['Orange ist eine Primärfarbe.','Orange ist eine Sekundärfarbe.','Orange ist eine Tertiärfarbe.'],correct:1,hint:'Welche zwei Grundfarben ergeben Orange?',why:'Gelb und Rot ergeben Orange. Deshalb gehört Orange zu den Sekundärfarben.',visual:[0,4,2]},
 {claim:'„Gelb-Orange gehört zu den Sekundärfarben.“',colors:[1],answers:['Richtig, es ist eine Sekundärfarbe.','Es ist eine Grundfarbe.','Es ist eine Tertiärfarbe.'],correct:2,hint:'Gelb-Orange liegt zwischen Gelb und Orange.',why:'Eine Grundfarbe und ihre benachbarte Sekundärfarbe ergeben eine Tertiärfarbe.',visual:[0,2,1]},
 {claim:'„Die Gegenfarbe von Orange ist Grün.“',colors:[2,10],answers:['Die Gegenfarbe ist Blau.','Die Gegenfarbe ist Grün.','Die Gegenfarbe ist Gelb.'],correct:0,hint:'Zähle im zwölfteiligen Farbkreis sechs Felder weiter.',why:'Orange und Blau liegen einander genau gegenüber. Grün ist die Gegenfarbe von Rot.',opposites:[2,8]},
 {claim:'„Blau neben Orange wirkt genauso wie Blau in Orange.“',colors:[8,2],answers:['Beides ergibt eine neue Grundfarbe.','Nebeneinander entsteht Kontrast; gemischt wird Orange meist weniger bunt.','Orange wird in beiden Fällen heller.'],correct:1,hint:'Unterscheide zwei getrennte Farbflächen von einer Mischung auf der Palette.',why:'Nebeneinander bleiben beide Farben erhalten. Beim Mischen mit der Gegenfarbe kann die Buntheit abnehmen. Das Ergebnis hängt von den Pigmenten ab.',compare:true},
 {claim:'„Weiß und Wasser hellen Malfarbe auf genau dieselbe Weise auf.“',colors:[8],answers:['Wasser verdünnt; Weiß verändert den Farbton und meist die Deckkraft.','Wasser ist eine weiße Grundfarbe.','Weiß und Wasser sind immer austauschbar.'],correct:0,hint:'Denke an lasierende Farbe auf weißem Papier und an Deckweiß.',why:'Verdünnte Farbe kann den hellen Papiergrund stärker durchscheinen lassen. Weißpigment verändert die Mischung selbst. Bei unterschiedlichen Malfarben kann die Wirkung variieren.',white:true},
 {claim:'„Ein warmes und ein kaltes Blau sind unmöglich.“',colors:[7,9],answers:['Jedes Blau wirkt immer gleich warm.','Blau-Grün und Blau-Violett sind dieselbe Farbe.','Die Wirkung hängt auch von benachbarten Farben ab.'],correct:2,hint:'Vergleiche die Farbtöne und ihre Umgebung; Wärme ist keine gemessene Temperatur.',why:'Kalt und warm beschreiben die wahrgenommene Wirkung von Farben. Ein Blau kann neben einem anderen Blau vergleichsweise wärmer oder kühler wirken.',context:true}
 ];
 let n=0,first=0,wrong=false,solved=false;
 stage.innerHTML='<article class="surface" id="fdPanel"><div class="eyebrow">VERSTEHEN STATT RATEN</div><h2>Farb-Fehlerdetektiv</h2><p>Sechs Aussagen aus dem Kunstunterricht. Entdecke den Denkfehler, prüfe deine Antwort und lies die Begründung.</p><div id="fdTask"></div><p id="fdFeedback" role="status" aria-live="polite"></p><div class="tools"><button type="button" id="fdHint">Tipp anzeigen</button><button type="button" id="fdNext" hidden>Weiter</button></div><p><a href="#farbgruppen">Farbgruppen nachlesen</a> · <a href="#farbkreis">Farbkreis öffnen</a> · <a href="#mischlabor">Im Mischlabor ausprobieren</a></p></article>';
 const task=by('fdTask'), feedback=by('fdFeedback'), next=by('fdNext'), hint=by('fdHint');
 function show(){
  solved=false;wrong=false;feedback.textContent='';hint.hidden=false;next.hidden=true;
  const c=cases[n];
  task.innerHTML='<p><strong>Fall '+(n+1)+' von '+cases.length+'</strong></p><progress max="'+cases.length+'" value="'+n+'" aria-label="Gelöste Fälle"></progress><h3 id="fdClaim" tabindex="-1">'+c.claim+'</h3><div class="primaries">'+c.colors.map(dot).join('')+'</div><p class="answer-instruction">Wähle deine Antwort:</p><div class="tools exercise-answers" role="group" aria-labelledby="fdClaim" style="display:grid;grid-template-columns:minmax(0,1fr);gap:.5rem">'+c.answers.map((a,i)=>'<button type="button" data-fd-answer="'+i+'" style="white-space:normal;text-align:left">'+a+'</button>').join('')+'</div><div id="fdVisual"></div>';
  task.querySelectorAll('[data-fd-answer]').forEach(button=>button.onclick=()=>{
   if(solved)return;
   if(Number(button.dataset.fdAnswer)!==c.correct){wrong=true;button.disabled=true;exerciseChoice(button,'wrong');exerciseFeedback(feedback,'wrong');feedback.textContent='Noch nicht richtig. '+c.hint;return;}
   solved=true;if(!wrong)first++;exerciseChoice(button,'correct');exerciseFeedback(feedback,'correct');feedback.textContent='Richtig! '+c.why;hint.hidden=true;next.hidden=false;next.textContent=n===cases.length-1?'Auswertung':'Nächster Fall';
   task.querySelector('progress').value=n+1;
   task.querySelectorAll('[data-fd-answer]').forEach(b=>b.disabled=true);
   const v=by('fdVisual');
   if(c.visual)v.innerHTML='<div class="primaries" aria-label="Mischrezept">'+dot(c.visual[0])+' + '+dot(c.visual[1])+' = '+dot(c.visual[2])+'</div>';
   if(c.opposites){const slices=names.map((name,i)=>{const a=-105+30*i,b=a+30;return '<path fill="'+hex[i]+'" opacity="'+(c.opposites.includes(i)?1:.28)+'" stroke="var(--card)" stroke-width="3" d="M '+point(156,a)+' A 156 156 0 0 1 '+point(156,b)+' L '+point(85,b)+' A 85 85 0 0 0 '+point(85,a)+' Z"/>'}).join('');v.innerHTML='<svg viewBox="0 0 360 360" role="img" aria-label="Orange und Blau liegen sechs Felder auseinander" style="display:block;width:100%;max-width:16rem">'+slices+'<line x1="'+point(120,-30).split(' ')[0]+'" y1="'+point(120,-30).split(' ')[1]+'" x2="'+point(120,150).split(' ')[0]+'" y2="'+point(120,150).split(' ')[1]+'" stroke="var(--ink)" stroke-width="5"/></svg>';}
   if(c.compare)v.innerHTML='<div class="swatch-grid" style="grid-template-columns:repeat(2,minmax(0,1fr))"><figure><i style="background:linear-gradient(90deg,'+hex[8]+' 50%,'+hex[2]+' 50%)"></i><figcaption>Blau neben Orange</figcaption></figure><figure><i style="background:#a48469"></i><figcaption>Beispiel für einen getrübten Mischton</figcaption></figure></div>';
   if(c.white)v.innerHTML='<p class="note">Papierexperiment: Male eine verdünnte blaue Fläche und daneben Blau mit Deckweiß. Vergleiche nach dem Trocknen.</p>';
   if(c.context)v.innerHTML='<div class="star-pair">'+[hex[0],hex[6]].map(bg=>'<figure><svg viewBox="0 0 160 90" role="img" aria-label="Identisches Blau auf '+(bg===hex[0]?'gelbem':'violettem')+' Grund"><rect width="160" height="90" fill="'+bg+'"/><rect x="50" y="20" width="60" height="50" fill="'+hex[8]+'"/></svg><figcaption>Dasselbe Blau</figcaption></figure>').join('')+'</div>';
   next.focus();
  });
 }
 hint.onclick=()=>{wrong=true;exerciseFeedback(feedback,'hint');feedback.textContent='Tipp: '+cases[n].hint;};
 next.onclick=()=>{if(!solved)return;n++;if(n<cases.length){show();by('fdClaim').focus();return;}task.innerHTML='<h3 tabindex="-1" id="fdFinish">Alle sechs Denkfehler gelöst!</h3><p>Ohne Tipp und beim ersten Versuch: '+first+' von '+cases.length+'.</p><p>Erkläre einen Fall mit eigenen Worten oder probiere ihn mit dem Malkasten aus.</p><button type="button" id="fdRestart">Noch einmal üben</button>';feedback.textContent='';next.hidden=true;hint.hidden=true;by('fdRestart').onclick=farbDetektiv;by('fdFinish').focus();};
 show();
}

const views={klassenauswertung:()=>qualityClassroom(),portfolio:()=>qualityPortfolio(),lehrerplan:()=>qualityTeacher(),lernstudio:()=>studioOverview(),lerntraining:()=>studioTraining(false),probekunst:()=>studioTraining(true),farbexperimente:()=>studioExperiments(),malstudio:()=>studioPainting(),kreistraining:()=>studioCircleTraining(),farbdetektiv:farbDetektiv,orangeprobe,farbwerkstatt,gruentafel:grueneTafel,gruenversuch:()=>gruenversuch(),beobachten:()=>beobachtungsbogen(),unterricht:()=>{unterricht();stage.insertAdjacentHTML('beforeend','<article class="surface"><h2>Farben im Unterricht vergleichen</h2><p><a href="#gruentafel">Zwei Grünrezepte an der Tafel</a></p><a href="#beobachten">Beobachtungsbogen öffnen</a></article>')},familie:()=>familie(),kreisstudio:()=>kreisStudio(),lernpass:()=>learningPass(),farbkreis:wheel,farbgruppen:()=>{stage.innerHTML=familyLessons()},mischlabor:()=>showPalette(0),komplementaerfarben:()=>showPalette(1),atelier:()=>{atelier();extendTasks()},quiz:()=>quiz(),lernweg:()=>guided(),praxis:()=>practice(),bildaufgabe:()=>picture()};
function route(){const key=location.hash.slice(1).split("?")[0],selected=Object.hasOwn(views,key)?key:key==='start'||!key?'start':'farbkreis';
 const home=selected==='start';by('startHub').hidden=!home;by('backHome').hidden=home;by('areaMenu').open=false;stage.hidden=home;
document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+selected)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});document.body.classList.toggle('at-home',home||selected==='farbkreis');refreshResume();window.speechSynthesis?.cancel();if(home){stage.replaceChildren()}else{try{views[selected]();attachReaders();guideBanner();focusDigitalTask()}catch(error){console.error(error);stage.innerHTML='<article class="surface"><h2>Dieser Bereich konnte nicht geöffnet werden</h2><p role="alert">Deine bisherigen Einträge bleiben erhalten. Versuche es erneut oder kehre zur Startseite zurück.</p><div class="tools"><button id="retryArea">Erneut versuchen</button><a href="#start">Zur Startseite</a></div></article>';by('retryArea').onclick=route;return}}qualityRoute(selected)}
window.addEventListener('hashchange',route);

window.addEventListener('hashchange',()=>{if(focusDigitalTask())return;const target=stage.hidden?by('startTitle'):stage;target.setAttribute('tabindex','-1');target.focus({preventScroll:true});if(!location.hash.startsWith('#unterricht?teil='))window.scrollTo(0,0)});
