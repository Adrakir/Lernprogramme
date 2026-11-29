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
let transfer = false;
meter.onsubmit = event => {
  event.preventDefault();
  const answer = Number(meter.querySelector('input').value.trim().replace(',', '.'));
  const out = meter.querySelector('[role=status]');
  if (answer === (transfer ? 370 : 240)) {
    if (transfer) out.textContent = 'Richtig! 300 cm und 70 cm ergeben 370 cm.';
    else {
      transfer = true;
      meter.previousElementSibling.textContent = 'Zweite Aufgabe: Ein Band ist 3,7 m lang. Wie viele Zentimeter sind das?';
      meter.closest('details').querySelector('.ruler').parentElement.hidden = true;
      out.textContent = 'Richtig! 200 cm + 40 cm = 240 cm. Probiere jetzt die zweite Aufgabe.';
      meter.reset(); meter.querySelector('input').focus();
    }
  } else out.textContent = answer === (transfer ? 37 : 24) ? 'Das ist die Anzahl der Dezimeter. Ein Dezimeter hat zehn Zentimeter. Rechne noch einmal.' : 'Ein ganzer Meter sind 100 cm. Rechne ganze Meter und Zehntelmeter zuerst getrennt um.';
};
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
