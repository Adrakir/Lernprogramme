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
