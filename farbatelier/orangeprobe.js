'use strict';
function orangeprobe() {
  const tones = ['#ffc631', '#ffad28', '#f98121', '#e95c22', '#d63f20'];
  const draft = stored('orangevergleich', {});
  stage.innerHTML = `<article class="surface"><h1>Zwei Orangetöne im Vergleich</h1>
    <p>Was ändert sich, wenn du mehr Rot zum Gelb gibst? Probe A bleibt zum Vergleichen stehen. Verändere Probe B.</p>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem">
      <div><strong>Probe A</strong><div aria-hidden="true" style="height:5rem;border-radius:.5rem;background:#ffc631"></div>4 Teile Gelb + 1 Teil Rot</div>
      <div><strong>Probe B</strong><div id="orange-b" aria-hidden="true" style="height:5rem;border-radius:.5rem"></div><output id="orange-rezept" for="orange-rot"></output></div>
    </div><p><label for="orange-rot">Rote Teile in Probe B</label><br>
    <input id="orange-rot" type="range" min="1" max="5" step="1" style="width:min(100%,24rem)"></p>
    <p>Die Bildschirmfarben zeigen ein vereinfachtes Modell. Dein Rot und Gelb aus dem Farbkasten können ein anderes Orange ergeben.</p>
    <h2>Vergleiche mit deinen Deckfarben</h2><ol>
    <li>Male auf dem <a href="mischblatt.pdf">Mischblatt</a> Probe A mit vier gleich großen Pinselportionen Gelb und einer Portion Rot.</li>
    <li>Wähle für B mehr Rot am Regler. Mische das angezeigte Rezept mit demselben Pinsel und etwa gleich viel Wasser. Beschrifte beide Proben und lass sie trocknen.</li>
    <li>Lege die trockene Probe B neben die Bildschirmprobe B. Beschreibe zuerst den Farbton, dann die Helligkeit.</li></ol>
    <p><label for="orange-ton">Farbton · Wirkt dein Orange auf Papier gelblicher, rötlicher oder ähnlich?</label><br><textarea id="orange-ton" rows="2" maxlength="500" style="width:100%"></textarea></p>
    <p><label for="orange-hell">Helligkeit · Welche Probe wirkt heller oder dunkler? Was siehst du?</label><br><textarea id="orange-hell" rows="2" maxlength="500" style="width:100%"></textarea></p>
    <details><summary>Ein Beispiel für zwei Beobachtungen</summary><p>„Mein Orange auf Papier wirkt gelblicher als B am Bildschirm. Beide wirken ungefähr gleich hell.“ Schau auf deine eigenen Proben. Auch andere Beobachtungen können passen.</p></details>
    <details><summary>Für Eltern und Unterricht</summary><p>Bitte das Kind, bei jedem Vergleich auf die beiden gemeinten Proben zu zeigen. Kann es eine Veränderung des Farbtons und einen Eindruck zur Helligkeit getrennt beschreiben?</p></details></article>`;
  const slider = by('orange-rot'), tone = by('orange-ton'), light = by('orange-hell');
  slider.value = Number.isInteger(draft?.red) && draft.red >= 1 && draft.red <= 5 ? draft.red : 2;
  tone.value = typeof draft?.tone === 'string' ? draft.tone : '';
  light.value = typeof draft?.light === 'string' ? draft.light : '';
  function paint() {
    const red = Number(slider.value);
    by('orange-b').style.backgroundColor = tones[red - 1];
    const recipe = '4 Teile Gelb + ' + red + (red === 1 ? ' Teil Rot' : ' Teile Rot');
    by('orange-rezept').textContent = recipe;
    slider.setAttribute('aria-valuetext', recipe);
  }
  function remember() {
    save('orangevergleich', JSON.stringify({red:Number(slider.value), tone:tone.value, light:light.value}));
  }
  slider.oninput = () => { paint(); remember(); };
  tone.oninput = light.oninput = remember;
  paint();
}
