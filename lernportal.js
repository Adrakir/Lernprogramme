'use strict';
const grades = [...document.querySelectorAll('.grade')];
const normalize = text => text.toLocaleLowerCase('de').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss');
for (const grade of grades) {
  const finder = grade.querySelector('.finder');
  const input = finder.querySelector('input');
  const cards = [...grade.querySelectorAll('.subject')];
  const status = finder.querySelector('[role=status]');
  finder.hidden = false;
  function filter() {
    const words = normalize(input.value.trim()).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const card of cards) {
      const text = normalize(card.textContent);
      card.hidden = !words.every(word => text.includes(word));
      if (!card.hidden) count++;
      for (const details of card.querySelectorAll(':scope > details, .apps li > details')) {
        if (words.length && !card.hidden && words.some(word => normalize(details.textContent).includes(word))) {
          if (!details.open) { details.open = true; details.dataset.auto = 'yes'; }
        } else if (details.dataset.auto) {
          details.open = false; delete details.dataset.auto;
        }
      }
    }
    status.textContent = !words.length ? '' : count ? count + (count === 1 ? ' Bereich gefunden.' : ' Bereiche gefunden.') : 'Kein Treffer. Versuche einen Fachnamen oder lösche die Suche.';
  }
  input.addEventListener('input', filter);
  finder.querySelector('button').onclick = () => { input.value = ''; filter(); input.focus(); };
}
function selectGrade() {
  const anchor = document.getElementById(location.hash.slice(1));
  const active = anchor?.closest('.grade');
  for (const grade of grades) {
    grade.hidden = Boolean(active && grade !== active);
    if (grade === active && anchor.closest('.subject')?.hidden) grade.querySelector('.finder button').click();
  }
  if (active) anchor.scrollIntoView();
}
window.addEventListener('hashchange', selectGrade);
selectGrade();
const meter = document.querySelector('#meter');
const meterInput = meter.querySelector('input');
const checkMeter = meter.querySelector('[type=submit]');
const nextMeter = document.querySelector('#meter-weiter');
const meterQuestion = document.querySelector('#meterfrage');
const meterStatus = meter.querySelector('[role=status]');
const ruler = document.querySelector('.ruler');
const meterTasks = [
  ['Ein Seil', 2, 4], ['Ein Band', 3, 7],
  ['Eine Schnur', 1, 6], ['Ein Stoffstreifen', 2, 8],
  ['Ein Kabel', 3, 2], ['Eine Leine', 4, 5]
];
let meterIndex = 0;
function showMeterTask() {
  const [item, whole, tenths] = meterTasks[meterIndex];
  meterQuestion.textContent = item + ' ist ' + whole + ',' + tenths + ' m lang. Wie viele Zentimeter sind das?';
  ruler.replaceChildren();
  for (let row = 0; row <= whole; row++) ruler.append(document.createElement('i'));
  ruler.style.setProperty('--rest', tenths * 10 + '%');
  ruler.style.setProperty('--raster', 1000 / tenths + '%');
  ruler.setAttribute('role', 'img');
  ruler.setAttribute('aria-label', whole + ' ganze Meter und ' + tenths + ' Zehntel eines Meters');
  ruler.parentElement.open = false;
  meter.reset();
  meterStatus.textContent = '';
  nextMeter.hidden = true;
  checkMeter.hidden = false;
  meterInput.readOnly = false;
}
meter.onsubmit = event => {
  event.preventDefault();
  if (meterInput.readOnly) return;
  const [, whole, tenths] = meterTasks[meterIndex];
  const target = 100 * whole + 10 * tenths;
  const raw = meterInput.value.trim();
  const answer = Number(raw.replace(',', '.'));
  if (!/^\d+(?:[.,]\d+)?$/.test(raw)) {
    meterStatus.textContent = 'Gib deine Antwort als Zahl in Zentimetern ein.';
  } else if (answer === target) {
    meterStatus.textContent = 'Richtig! ' + whole + ' m sind ' + (whole * 100) + ' cm. Dazu kommen ' + (tenths * 10) + ' cm. Zusammen sind das ' + target + ' cm.';
    meterInput.readOnly = true;
    checkMeter.hidden = true;
    nextMeter.textContent = meterIndex % 2 === 0 ? 'Zweite Aufgabe' : 'Neue Runde starten';
    nextMeter.hidden = false;
    nextMeter.focus();
  } else if (answer === target / 10) {
    meterStatus.textContent = 'Du hast Dezimeter gezählt. Jeder davon enthält zehn Zentimeter. Wie viele Zentimeter sind es insgesamt?';
  } else {
    meterStatus.textContent = 'Öffne das Metermodell. Zähle pro ganzem Streifen 100 cm und pro einzelnem Feld 10 cm.';
  }
};
nextMeter.onclick = () => {
  meterIndex = (meterIndex + 1) % meterTasks.length;
  showMeterTask();
  meterInput.focus();
};
showMeterTask();
function openMeterLink() {
  if (location.hash === '#meteruebung') {
    meter.closest('details').open = true;
    meterQuestion.scrollIntoView();
  }
}
window.addEventListener('hashchange', openMeterLink);
openMeterLink();
const voice = document.querySelector('#stimme');
if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
  voice.hidden = false;
  const [start, stop] = voice.querySelectorAll('button');
  const status = voice.querySelector('[role=status]');
  let current;
  function cancel() { current = null; speechSynthesis.cancel(); status.textContent = ''; }
  start.onclick = () => {
    cancel();
    const msg = new SpeechSynthesisUtterance(document.querySelector('#lesetext').textContent);
    current = msg; msg.lang = 'de-DE'; msg.rate = 0.88;
    msg.onend = () => { if (current === msg) status.textContent = 'Geschichte zu Ende.'; };
    msg.onerror = () => { if (current === msg) status.textContent = 'Vorlesen ist auf diesem Gerät gerade nicht verfügbar.'; };
    speechSynthesis.speak(msg);
  };
  stop.onclick = cancel;
  voice.closest('details').addEventListener('toggle', e => { if (!e.target.open) cancel(); });
  window.addEventListener('hashchange', cancel);
  window.addEventListener('pagehide', cancel);
}
const draft = document.getElementById('satz');
const draftKey = 'lernportal.mondwald.uebergang';
try { draft.value = localStorage.getItem(draftKey) || ''; } catch {}
draft.addEventListener('input', () => {
  try { localStorage.setItem(draftKey, draft.value); } catch {}
});

(() => {
  const box = document.getElementById('schulwegdiagramm');
  const chart = box.querySelector('#chart-form');
  const proof = box.querySelector('#chart-proof');
  const fields = [...chart.querySelectorAll('select')];
  const bars = [...chart.querySelectorAll('rect')];
  const target = [8, 5, 3];
  const names = ['Rad', 'Bus', 'zu Fuß'];
  const feedback = chart.querySelector('[role=status]');
  const result = proof.querySelector('[role=status]');
  function draw() {
    fields.forEach((field, i) => {
      const height = 10 * Number(field.value);
      bars[i].setAttribute('y', 130 - height);
      bars[i].setAttribute('height', height);
    });
    box.querySelector('#chart-desc').textContent = fields.map((f,i) => names[i] + ': ' + (f.value || 'noch offen')).join(', ');
  }
  chart.onchange = () => {
    draw();
    feedback.textContent = '';
    proof.hidden = true;
    result.textContent = '';
    proof.reset();
  };
  chart.onsubmit = event => {
    event.preventDefault();
    const wrong = fields.findIndex((f,i) => f.value !== String(target[i]));
    if (wrong >= 0) {
      feedback.textContent = 'Schau noch einmal auf „' + names[wrong] + '“. ' + ['Zähle zuerst das Fünferbündel und dann die einzelnen Striche.', 'Der schräge Strich zählt mit. Wo endet diese Säule zwischen 4 und 6?', 'Hier siehst du nur einzelne Striche. Zähle jeden einmal.'][wrong];
      return;
    }
    feedback.textContent = 'Alle Säulen stimmen. Nutze jetzt zwei davon, um den Unterschied zu bestimmen.';
    proof.hidden = false;
    proof.querySelector('input').focus();
  };
  proof.onsubmit = event => {
    event.preventDefault();
    result.textContent = Number(proof.querySelector('input').value) === 5 ? 'Genau. 8 − 3 = 5. Fünf Kinder mehr kommen mit dem Rad als zu Fuß.' : 'Lies die Säulen für Rad und zu Fuß ab. Ziehe die kleinere Anzahl von der größeren ab.';
  };
  proof.oninput = () => { result.textContent = ''; };
  function openLinked() {
    if (location.hash === '#schulwegdiagramm') { box.open = true; box.scrollIntoView(); }
  }
  draw();
  window.addEventListener('hashchange', openLinked);
  openLinked();
})();

(() => {
  const box = document.getElementById('muenzdetektive');
  const form = box.querySelector('form');
  const writing = box.querySelector('#coin-writing');
  const output = form.querySelector('[role=status]');
  const note = box.querySelector('textarea');
  const key = 'lernportal.muenzdetektive.schild';
  try { note.value = localStorage.getItem(key) || ''; } catch {}
  note.oninput = () => { try { localStorage.setItem(key, note.value); } catch {} };
  form.onchange = () => { output.textContent = ''; writing.hidden = true; };
  form.onsubmit = event => {
    event.preventDefault();
    const detail = form.elements.detail.value;
    const source = form.elements.source.value;
    const seen = detail === 'date';
    const linked = source === 'record';
    const observation = seen ? 'Die Jahreszahl kannst du direkt ablesen.' : detail === 'lost' ? 'Ein Verlustdatum kannst du auf der Münze nicht ablesen. Welche Zahl siehst du tatsächlich?' : 'Suche Linas Namen auf der Münze. Welcher Teil der Behauptung ist dort wirklich zu sehen?';
    const documentHint = linked ? 'Das Verzeichnis nennt Lina und beschreibt sogar die Kerbe am rechten Rand.' : source === 'catalog' ? 'Der Katalog beschreibt die Sorte. Nennt er eine Besitzerin dieses einzelnen Stücks?' : 'Der Brief nennt Lina, aber viele Münzen passen zu ihrem Satz. Suche eine Beschreibung, an der du dieses Stück wiedererkennst.';
    output.textContent = 'Zur Münze: ' + observation + ' Zum Schriftstück: ' + documentHint;
    writing.hidden = !(seen && linked);
  };
  function openLinked() {
    if (location.hash === '#muenzdetektive') { box.open = true; box.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openLinked);
  openLinked();
})();

(() => {
  const box = document.getElementById('gradnetzkarte');
  const form = box.querySelector('form');
  const {lat, lon} = form.elements;
  const guide = box.querySelector('.guide');
  const next = box.querySelector('#grad-next');
  const status = form.querySelector('[role=status]');
  const stations = [['A',20,30], ['B',-10,-20], ['C',0,10]];
  let index = 0;
  function reset() {
    form.reset();
    guide.setAttribute('d','');
    next.hidden = true;
    status.textContent = '';
    box.querySelector('#grad-prompt').textContent = 'Wo liegt Station ' + stations[index][0] + '?';
  }
  form.onchange = () => { guide.setAttribute('d',''); status.textContent = ''; next.hidden = true; };
  form.onsubmit = event => {
    event.preventDefault();
    const [name, a, b] = stations[index];
    const y = 150 - a * 3.6, x = 188 + b * 4;
    const correctLat = lat.value === String(a), correctLon = lon.value === String(b);
    const horizontal = 'M' + x + ' ' + y + 'H60';
    const vertical = 'M' + x + ' ' + y + 'V264';
    if (correctLat && correctLon) {
      guide.setAttribute('d', horizontal + ' ' + vertical);
      status.textContent = 'Richtig. Station ' + name + ' liegt bei ' + lat.selectedOptions[0].text + ' Breite und ' + lon.selectedOptions[0].text + ' Länge.' + (a === 0 ? ' Auf dem Äquator hat die Breite keine Nord- oder Südrichtung.' : '');
      next.textContent = index === 2 ? 'Noch einmal üben' : 'Zur Station ' + stations[index + 1][0];
      next.hidden = false;
    } else {
      const swapped = Math.abs(Number(lat.value)) === Math.abs(b) && Math.abs(Number(lon.value)) === Math.abs(a);
      guide.setAttribute('d', correctLat ? vertical : horizontal);
      status.textContent = (swapped ? 'Du hast die beiden Gradzahlen vertauscht. ' : '') +
        (correctLat ? 'Die Breite stimmt. Folge der gestrichelten Linie nach unten. Liegt die Station westlich oder östlich des Nullmeridians?' : 'Prüfe zuerst die Breite. Folge der gestrichelten Linie nach links und lies dort Gradzahl und gegebenenfalls Richtung ab.');
    }
  };
  next.onclick = () => { index = (index + 1) % stations.length; reset(); lat.focus(); };
  function openLinked() {
    if (location.hash === '#gradnetzkarte') { box.open = true; box.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openLinked);
  openLinked();
})();

(() => {
  const box = document.getElementById('glockenvergleich');
  const tasks = [...box.querySelectorAll('.tone-task')];
  for (const [index, task] of tasks.entries()) {
    const player = task.querySelector('audio');
    const bars = [...task.querySelectorAll('svg g')];
    const form = task.querySelector('form');
    const status = form.querySelector('[role=status]');
    let frame = 0;
    function stopMark() {
      cancelAnimationFrame(frame);
      bars.forEach(bar => bar.classList.remove('sounding'));
    }
    function mark() {
      const beat = player.currentTime * 2;
      for (const bar of bars) bar.classList.toggle('sounding', beat >= Number(bar.dataset.start) && beat < Number(bar.dataset.end));
      if (!player.paused && !player.ended) frame = requestAnimationFrame(mark);
    }
    player.onplay = () => {
      for (const other of tasks) if (other !== task) other.querySelector('audio').pause();
      stopMark(); mark();
    };
    player.onpause = player.onended = stopMark;
    box.addEventListener('toggle', () => { if (!box.open) player.pause(); });
    form.onchange = () => { status.textContent = ''; };
    form.onsubmit = event => {
      event.preventDefault();
      const pitchOK = form.elements.pitch.value === (index === 0 ? 'anders' : 'gleich');
      const lengthOK = form.elements.lengthChoice.value === (index === 0 ? 'gleich' : 'anders');
      const pitch = pitchOK ? (index === 0 ? 'Tonhöhe stimmt: C – D – E – D steigt und fällt.' : 'Tonhöhe stimmt: Alle drei Töne sind C.') : 'Prüfe die Tonhöhe: Summe die Töne mit. Musst du höher oder tiefer singen?';
      const length = lengthOK ? (index === 0 ? 'Tondauer stimmt: Jeder Ton dauert einen Schlag.' : 'Tondauer stimmt: Der erste Ton dauert zwei Schläge, die anderen je einen.') : 'Prüfe die Tondauer: Zähle 1, 2, 3, 4 mit. Auf welchen Schlägen beginnt ein neuer Ton?';
      status.textContent = pitch + ' ' + length;
    };
  }
  function openLinked() {
    if (location.hash === '#glockenvergleich') { box.open = true; box.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openLinked);
  openLinked();
})();

(() => {
  const box = document.getElementById('wort-verlaengern');
  const tasks = [
    ['Wal_', 'mit vielen Bäumen', 'Wald', 'Wälder', 'ä', 'er'],
    ['Bro_', 'frisch vom Bäcker', 'Brot', 'Brote', 'o', 'e'],
    ['Bil_', 'in einem Rahmen', 'Bild', 'Bilder', 'i', 'er'],
    ['Hu_', 'für den Kopf', 'Hut', 'Hüte', 'ü', 'e']
  ];
  const pluralForm = box.querySelector('#wort-form'), letterForm = box.querySelector('#laut-form');
  const plural = pluralForm.elements.plural, letter = letterForm.elements.laut;
  const notice = box.querySelector('#wort-meldung'), result = box.querySelector('#laut-meldung');
  const hint = box.querySelector('#wort-hilfe'), next = box.querySelector('#wort-weiter');
  let index = 0;
  function resetLetter() {
    letterForm.hidden = true;
    letter.value = '';
    result.textContent = '';
    next.hidden = true;
  }
  function showTask() {
    const [gap, clue] = tasks[index];
    box.querySelector('#wort-auftrag').textContent = 'Ein ' + gap + ' ' + clue + '. Wie heißt die Mehrzahl?';
    plural.value = '';
    notice.textContent = '';
    resetLetter();
  }
  plural.oninput = () => { notice.textContent = ''; resetLetter(); };
  letter.onchange = () => { result.textContent = ''; next.hidden = true; };
  hint.onclick = () => {
    const [, , , , vowel, end] = tasks[index];
    notice.textContent = 'In der Mehrzahl steht im Wort ein ' + vowel + '. Das Wort endet auf „' + end + '“. Sprich es langsam.';
  };
  pluralForm.onsubmit = event => {
    event.preventDefault();
    const [,, short, long] = tasks[index];
    const raw = plural.value.trim().normalize('NFC').replace(/^(viele|die)\s+/i, '');
    if (raw.toLocaleLowerCase('de') !== long.toLocaleLowerCase('de')) {
      resetLetter();
      notice.textContent = raw.toLocaleLowerCase('de') === short.toLocaleLowerCase('de') ? 'Das ist die Einzahl. Wie sagst du es, wenn du mehrere meinst?' : 'Sprich erst „ein …“, dann „viele …“. Brauchst du Hilfe? Tippe auf „Tipp“.';
      return;
    }
    plural.value = long;
    notice.textContent = 'Die Mehrzahl stimmt: ' + long + '. Sprich das Wort in Silben und höre auf den Laut vor der Endung.';
    letterForm.hidden = false;
    letter.focus();
  };
  letterForm.onsubmit = event => {
    event.preventDefault();
    const [,, short, long,, ending] = tasks[index];
    const key = short.slice(-1);
    if (letter.value !== key) {
      result.textContent = 'Sprich „' + long + '“ noch einmal langsam. Welchen Buchstaben siehst du direkt vor „' + ending + '“?';
      return;
    }
    const at = long.length - ending.length - 1;
    const mark = document.createElement('mark');
    mark.textContent = key;
    result.replaceChildren('Richtig: ' + long.slice(0,at), mark, long.slice(at+1) + ' → ' + short + '. Du übernimmst das ' + key + ' aus der Mehrzahl.');
    next.textContent = index === tasks.length - 1 ? 'Noch einmal üben' : 'Zum nächsten Wort';
    next.hidden = false;
    next.focus();
  };
  next.onclick = () => { index = (index + 1) % tasks.length; showTask(); plural.focus(); };
  function openLinked() {
    if (location.hash === '#wort-verlaengern') { box.open = true; box.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openLinked);
  showTask(); openLinked();
})();

(() => {
  const box = document.getElementById('ellenbogenmodell');
  const get = id => box.querySelector('#' + id);
  const prediction = get('gelenk-tipp'), trial = get('gelenk-versuch'), evidence = get('gelenk-beleg');
  const slider = get('arm-regler'), feedback = get('arm-feedback'), transfer = get('arm-transfer');
  function draw() {
    const bend = Number(slider.value);
    get('arm-hebel').setAttribute('transform', 'rotate(' + (-bend) + ' 92 114)');
    get('arm-winkel').textContent = bend + '°';
    slider.setAttribute('aria-valuetext', bend + ' Grad Beugung');
    get('arm-desc').textContent = bend ? 'Der Oberarm steht fest. Der Unterarm ist um ' + bend + ' Grad gebeugt.' : 'Der Modellarm ist gestreckt.';
  }
  function reset() {
    prediction.elements.idee.disabled = false;
    prediction.querySelector('button').hidden = false;
    trial.hidden = evidence.hidden = transfer.hidden = true;
    evidence.reset();
    slider.value = '0'; draw(); feedback.textContent = '';
  }
  prediction.onsubmit = event => {
    event.preventDefault();
    prediction.elements.idee.disabled = true;
    prediction.querySelector('button').hidden = true;
    trial.hidden = false;
    slider.focus();
  };
  slider.oninput = () => { draw(); if (Number(slider.value) > 0) evidence.hidden = false; };
  evidence.onchange = () => { feedback.textContent = ''; transfer.hidden = true; };
  evidence.onsubmit = event => {
    event.preventDefault();
    if (evidence.elements.beleg.value !== 'bogen') {
      feedback.textContent = 'Bewege den Regler noch einmal. Bleibt der Kreis am Gelenk an derselben Stelle? Verfolge dann den hellen Punkt.';
      return;
    }
    const explanations = {
      beugen: 'Deine Vermutung passt: Der Unterarm klappt zum Oberarm hin.',
      drehen: 'Bei einer Drehung um die Längsachse bliebe der Arm gestreckt. Hier bewegt sich sein Ende auf einem Bogen: Der Arm wird gebeugt.',
      schieben: 'Beim geraden Verschieben würde auch das Gelenkende mitwandern. Hier bleibt es fest: Der Arm wird gebeugt.'
    };
    feedback.textContent = explanations[prediction.elements.idee.value] + ' Der Kreis markiert den Drehpunkt.';
    transfer.hidden = false;
  };
  get('arm-neu').onclick = () => { prediction.reset(); reset(); prediction.elements.idee.focus(); };
  function openLinked() {
    if (location.hash === '#ellenbogenmodell') { box.open = true; box.scrollIntoView(); }
  }
  reset(); window.addEventListener('hashchange', openLinked); openLinked();
})();

(() => {
  const box = document.getElementById('reisszahnpaar');
  const get = selector => box.querySelector(selector);
  const slider = get('#zahn-regler'), evidence = get('#zahn-spuren'), effect = get('#zahn-funktion');
  const feedback = evidence.querySelector('[role=status]'), result = effect.querySelector('[role=status]');
  const names = ['Offen', 'Etwas geschlossen', 'Halb geschlossen', 'Fast geschlossen', 'Geschlossen'];
  function draw() {
    const step = Number(slider.value);
    get('#zahn-unten').setAttribute('transform', 'translate(0 ' + (-12 * step) + ')');
    get('#zahn-stellung').textContent = names[step];
    slider.setAttribute('aria-valuetext', names[step]);
  }
  slider.oninput = draw;
  evidence.onchange = () => { feedback.textContent = ''; effect.hidden = true; effect.reset(); result.textContent = ''; };
  evidence.onsubmit = event => {
    event.preventDefault();
    const picked = [...evidence.querySelectorAll('input:checked')].map(input => input.value);
    if (picked.length !== 2) feedback.textContent = 'Wähle genau zwei Beobachtungen: eine zur Form und eine zur Bewegung.';
    else if (picked.includes('futter')) feedback.textContent = 'Am Zahn kannst du Form und Bewegung untersuchen. Was der Hund heute gefressen hat, ist im Bild nicht zu sehen.';
    else if (picked.includes('flaeche')) feedback.textContent = 'Schließe den Kiefer ganz. Treffen breite Flächen aufeinander oder schiebt sich eine Kante hinter die andere?';
    else {
      feedback.textContent = 'Beides ist sichtbar: schräge Schneidkanten und ihre Bewegung aneinander vorbei.';
      effect.hidden = false;
      effect.elements.wirkung.focus();
    }
  };
  effect.onchange = () => { result.textContent = ''; };
  effect.onsubmit = event => {
    event.preventDefault();
    const hints = {
      schneiden: 'Richtig. Ein oberer und ein unterer Backenzahn bilden das Reißzahnpaar. Ihre Kanten gleiten wie Scherenblätter aneinander vorbei und zerteilen Fleisch.',
      mahlen: 'Mahlsteine haben breite Reibflächen. Schau auf die schmalen Kanten: Welches Werkzeug arbeitet so?',
      halten: 'Lange, spitze Eckzähne eignen sich zum Festhalten. Hier arbeiten zwei Backenzähne mit Schneidkanten zusammen. Was bewirken sie?'
    };
    result.textContent = hints[effect.elements.wirkung.value];
  };
  function openLinked() {
    if (location.hash === '#reisszahnpaar') { box.open = true; box.scrollIntoView(); }
  }
  draw(); window.addEventListener('hashchange', openLinked); openLinked();
})();

(() => {
  const box = document.getElementById('zoo-spurensuche');
  const cards = [...box.querySelectorAll('.zoo-card')];
  const finish = box.querySelector('#zoo-erzaehlen');
  const note = box.querySelector('textarea');
  const key = 'lernportal.zoo.lesespuren';
  function refresh() {
    finish.hidden = !cards.every(card => !card.querySelector('figure').hidden);
  }
  function save() {
    const pages = cards.map(card => card.querySelector('figure').hidden ? '' : card.dataset.page);
    try { localStorage.setItem(key,JSON.stringify({pages,text:note.value})); } catch {}
  }
  let saved;
  try { saved = JSON.parse(localStorage.getItem(key)); } catch {}
  if (typeof saved?.text === 'string') note.value = saved.text.slice(0,1200);
  note.oninput = save;
  cards.forEach((card,i) => {
    const field = card.querySelector('select'), picture = card.querySelector('figure'), status = card.querySelector('[role=status]');
    if (saved?.pages?.[i] === card.dataset.page) { field.value = card.dataset.page; picture.hidden = false; }
    field.onchange = () => { picture.hidden = true; status.textContent = ''; refresh(); save(); };
    card.onsubmit = event => {
      event.preventDefault();
      picture.hidden = field.value !== card.dataset.page;
      status.textContent = picture.hidden ? 'Schau noch einmal ins Buch. Nutze den Suchhinweis und prüfe die gedruckte Zahl unter dem Text.' : 'Gefunden! Vergleiche deinen Beleg mit dem Bild.';
      refresh(); save();
    };
  });
  refresh();
  function openLinked() {
    if (location.hash === '#zoo-spurensuche') { box.open = true; box.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openLinked); openLinked();
})();

(() => {
  const box = document.getElementById('wort-zum-satz');
  const area = box.querySelector('#vokabelrunde');
  const words = [["Bleistift","pencil",["pen","pencil","ruler"],"Mit einem ruler misst du. Ein pen schreibt mit Tinte. Gesucht ist ein Bleistift.","In deiner Federtasche liegt ein neuer Bleistift. Beschreibe ihn oder sage, wem er gehört.","My new pencil is yellow."],["Fenster","window",["window","door","wall"],"Eine door öffnet den Eingang. Eine wall ist eine Wand. Wodurch schaust du nach draußen?","Du willst im Klassenzimmer frische Luft haben. Bitte jemanden auf Englisch, das Fenster zu öffnen.","Can you open the window, please?"],["Garten","garden",["garage","kitchen","garden"],"In der kitchen kochst du. In der garage steht oft ein Auto. Wo wachsen draußen Blumen?","Dein Freund sucht dich. Sag ihm auf Englisch, dass du im Garten bist.","I am in the garden."]];
  let index = 0, phase = 'match';
  function render(focus = true) {
    const [de, en, choices, hint, prompt, example] = words[index];
    const matching = phase === 'match', spelling = phase === 'spell';
    const title = matching ? 'Erkennen' : spelling ? 'Aus dem Kopf schreiben' : 'Im Satz verwenden';
    area.innerHTML = '<h4 tabindex="-1"></h4><form><label></label><button type="submit">Prüfen</button><p role="status"></p></form><div class="word-model" hidden></div><button type="button" class="word-next" hidden>Weiter</button>';
    const heading = area.querySelector('h4'), form = area.querySelector('form'), label = form.querySelector('label');
    const status = form.querySelector('[role=status]'), submit = form.querySelector('button');
    const model = area.querySelector('.word-model'), next = area.querySelector('.word-next');
    heading.textContent = title + ' · Wort ' + (index + 1) + ' von 3';
    label.textContent = matching ? 'Was heißt „' + de + '“ auf Englisch? ' : spelling ? 'Schreibe „' + de + '“ auf Englisch. ' : prompt + ' Verwende „' + en + '“. ';
    const field = document.createElement(matching ? 'select' : spelling ? 'input' : 'textarea');
    field.required = true;
    if (matching) {
      field.add(new Option('Wählen', ''));
      for (const choice of choices) field.add(new Option(choice, choice));
    } else {
      field.lang = 'en'; field.autocomplete = 'off'; field.spellcheck = false;
      field.setAttribute('autocapitalize', spelling ? 'none' : 'sentences');
      field.maxLength = spelling ? 40 : 350;
    }
    label.append(field);
    if (!matching && !spelling) submit.textContent = 'Satz vergleichen';
    field.oninput = () => { status.textContent = ''; model.hidden = next.hidden = true; };
    form.onsubmit = event => {
      event.preventDefault();
      const answer = field.value.trim();
      if (matching && answer !== en) { status.textContent = hint; return; }
      if (spelling && answer !== en) {
        status.textContent = answer.toLowerCase() === en ? 'Fast! Dieses englische Nomen schreibt man als einzelnes Lernwort klein.' : 'Versuche es noch einmal. Das Wort beginnt mit ' + en[0] + ' und hat ' + en.length + ' Buchstaben.';
        return;
      }
      if (!matching && !spelling) {
        const tokens = answer.toLowerCase().match(/[a-z]+/g) || [];
        if (!tokens.includes(en) || tokens.length < 2) { status.textContent = 'Schreibe einen ganzen Satz mit dem Wort „' + en + '“. '; return; }
        model.textContent = 'Ein möglicher Satz: ' + example + ' Lies deinen Satz laut. Passt er zur Situation? Prüfe den Satzanfang und das Satzzeichen.';
        model.hidden = false;
        status.textContent = 'Dein Lernwort kommt im Satz vor. Vergleiche jetzt selbst.';
      } else status.textContent = matching ? 'Richtig zugeordnet.' : 'Richtig geschrieben!';
      next.textContent = matching && index === 2 ? 'Ohne Wortliste schreiben' : spelling ? 'Zum eigenen Satz' : !matching && index === 2 ? 'Neue Runde starten' : 'Weiter';
      next.hidden = false;
      next.focus();
    };
    next.onclick = () => {
      if (matching) { index++; if (index === words.length) { index = 0; phase = 'spell'; } }
      else if (spelling) phase = 'sentence';
      else { index++; phase = 'spell'; if (index === words.length) { index = 0; phase = 'match'; } }
      render();
    };
    if (focus) heading.focus();
  }
  function openLinked() {
    if (location.hash === '#wort-zum-satz') { box.open = true; box.scrollIntoView(); }
  }
  render(false); window.addEventListener('hashchange', openLinked); openLinked();
})();

(() => {
  const box = document.getElementById('stundenplan-check');
  const repair = box.querySelector('#plan-korrektur'), writing = box.querySelector('#plan-eigen');
  const transfer = box.querySelector('#plan-transfer');
  const firstStatus = repair.querySelector('[role=status]'), secondStatus = writing.querySelector('[role=status]');
  const {day, colour} = repair.elements, {entry, sentence} = writing.elements;
  const entries = [['Tuesday','green'], ['Thursday','blue'], ['Friday','red']];
  for (const field of [day, colour, sentence]) {
    field.autocomplete = 'off'; field.spellcheck = false;
    field.setAttribute('autocapitalize', 'none');
  }
  repair.oninput = () => { firstStatus.textContent = ''; transfer.hidden = true; };
  repair.onsubmit = event => {
    event.preventDefault();
    const d = day.value.trim(), c = colour.value.trim();
    const hints = [];
    if (d !== 'Monday') hints.push(d.toLowerCase() === 'monday' ? 'Wochentage beginnen im Englischen mit einem Großbuchstaben.' : 'Das erste Wort bedeutet Montag. Überprüfe auch die Buchstaben nach dem M.');
    if (c !== 'orange') hints.push(c.toLowerCase() === 'orange' ? 'Das Farbwort steht hier mitten im Satz. Beginne es klein.' : 'Gesucht ist die Farbe Orange. Prüfe ihre Schreibweise im Ausgangssatz.');
    transfer.hidden = hints.length > 0;
    firstStatus.textContent = hints.length ? hints.join(' ') : 'Richtig: On Monday my pencil case is orange. Monday ist ein Wochentag, orange beschreibt die Farbe.';
    if (!transfer.hidden) entry.focus();
  };
  const drafts = ['', '', ''];
  entry.onchange = () => { sentence.value = drafts[Number(entry.value)]; secondStatus.textContent = ''; };
  sentence.oninput = () => { drafts[Number(entry.value)] = sentence.value; secondStatus.textContent = ''; };
  writing.onsubmit = event => {
    event.preventDefault();
    const [weekday, color] = entries[Number(entry.value)];
    const answer = sentence.value.trim().replace(/\s+/g,' ');
    const words = answer.replace(/[,!.?]/g,'').split(' ');
    const dayWord = words.find(w => w.toLowerCase() === weekday.toLowerCase());
    const colorWord = words.find(w => w.toLowerCase() === color);
    const expected = 'On ' + weekday + ' I need my ' + color + ' folder.';
    const hints = [];
    if (!dayWord) hints.push('Prüfe, welcher Wochentag zu deinem Eintrag gehört.');
    else if (dayWord !== weekday) hints.push('Schreibe den Wochentag am Anfang groß.');
    if (!colorWord) hints.push('Prüfe, welche Farbe deine Mappe an diesem Tag hat.');
    else if (colorWord !== color) hints.push('Schreibe das Farbwort vor folder klein.');
    if (words.includes('i')) hints.push('Das Wort für „ich“ ist immer ein großes I.');
    if (!hints.length && answer !== expected && answer !== expected.replace(weekday, weekday + ',')) {
      if (!/[.!?]$/.test(answer)) hints.push('Setze einen Punkt ans Satzende.');
      else hints.push('Vergleiche Wortfolge und Satzanfang mit dem Muster: On … I need my … folder.');
    }
    secondStatus.textContent = hints.length ? hints.join(' ') : 'Richtig! ' + expected + ' Wähle einen anderen Eintrag für die nächste Runde.';
  };
  function openLinked() {
    if (location.hash === '#stundenplan-check') { box.open = true; box.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openLinked); openLinked();
})();

(() => {
  const box = document.getElementById('gelenkvergleich');
  const get = id => box.querySelector('#' + id);
  const motion = get('joint-motion'), form = get('joint-case'), next = get('joint-next');
  const status = form.querySelector('[role=status]');
  const cases = [
    ['Beim Aufwärmen kreist du mit dem ganzen Arm aus der Schulter. Welches Modell lässt die nötigen Richtungswechsel zu?', 'b', 'Das Schultergelenk ist ein Kugelgelenk. Modell B kann nach vorn und zur Seite schwenken. Bewegungen in mehreren Richtungen lassen sich zu einem Kreis verbinden.'],
    ['Du beugst und streckst den Ellenbogen, während dein Oberarm still bleibt. Welches Modell zeigt genau diese Bewegung in einer Ebene?', 'a', 'Modell A klappt um eine feste Achse. So lassen sich Beugen und Strecken am Ellenbogen darstellen.']
  ];
  let index = 0;
  function showMotion() {
    const forward = motion.value === 'front', sideways = motion.value === 'side';
    for (const id of ['joint-a','joint-b']) {
      const side = sideways && id === 'joint-b';
      const moved = forward || side;
      for (let view = 0; view < 2; view++) {
        const x = view ? 128 : 42;
        const line = get(id + '-' + view);
        line.setAttribute('x2', x + ((view === 0 && forward) || (view === 1 && side) ? 35 : 0));
        line.setAttribute('y2', moved ? 92 : 104);
      }
      get(id + '-desc').textContent = forward ? 'Der Stab schwenkt nach vorn.' : side ? 'Der Stab schwenkt seitlich aus.' : 'Der Stab hängt senkrecht.';
    }
    get('joint-note').textContent = forward ? 'Beide Modelle schwenken nach vorn. In der Seitenansicht erkennst du den Ausschlag.' : sideways ? 'Das Scharnier bleibt stehen. Nur der Stab in der Pfanne schwenkt seitlich aus. Schau auf die Vorderansicht.' : 'Beide Stäbe hängen nach unten.';
  }
  function showCase() {
    form.reset(); next.hidden = true; status.textContent = '';
    get('joint-question').textContent = cases[index][0];
  }
  motion.onchange = showMotion;
  form.oninput = () => { status.textContent = ''; next.hidden = true; };
  form.onsubmit = event => {
    event.preventDefault();
    if (!form.elements.reason.value.trim()) { status.textContent = 'Beschreibe kurz, in welche Richtung sich der Stab bewegen lässt.'; return; }
    if (form.elements.model.value !== cases[index][1]) {
      status.textContent = index === 0 ? 'Versuche beide Richtungen. Reicht das Scharnier für einen ganzen Kreis?' : 'Suche das Modell mit nur einer Bewegungsachse. Probiere den seitlichen Schwenk.';
      return;
    }
    status.textContent = cases[index][2] + ' Vergleiche deine eigene Begründung damit.';
    next.hidden = false; next.textContent = index === 0 ? 'Zum Ellenbogen-Fall' : 'Noch einmal vergleichen';
  };
  next.onclick = () => { index = 1 - index; motion.value = 'rest'; showMotion(); showCase(); get('joint-question').tabIndex = -1; get('joint-question').focus(); };
  function openLinked() { if (location.hash === '#gelenkvergleich') { box.open = true; box.scrollIntoView(); } }
  showMotion(); showCase(); window.addEventListener('hashchange', openLinked); openLinked();
})();
