(() => {
  const box = document.getElementById('hoerdetektive');
  const player = box.querySelector('audio');
  const form = box.querySelector('form');
  const answers = ['Lily', 'on Saturday', 'at Ben’s place'];
  const evidence = ['„Lily sends“ nennt die Absenderin. Ben bekommt die Nachricht.', '„On Saturday“ nennt den Tag.', '„At Ben’s place“ bedeutet: bei Ben zu Hause.'];
  const hints = ['Achte auf den Namen vor „sends“.', 'Höre auf das Wort direkt nach „on“.', 'Wessen Name steht vor „place“?'];
  form.onsubmit = event => {
    event.preventDefault();
    let score = 0;
    answers.forEach((answer, i) => {
      const correct = form.elements['q' + i].value === answer;
      if (correct) score++;
      box.querySelector('[data-feedback="' + i + '"]').textContent = correct ? 'Richtig. ' + evidence[i] : 'Höre noch einmal. ' + hints[i];
    });
    box.querySelector('#listen-result').textContent = score + ' von 3 richtig.';
  };
  form.onchange = event => {
    box.querySelector('[data-feedback="' + event.target.name.slice(1) + '"]').textContent = '';
    box.querySelector('#listen-result').textContent = '';
  };
  const status = box.querySelector('#clip-status');
  for (const button of box.querySelectorAll('[data-clip]')) {
    button.onclick = () => {
      player.src = 'audio/' + button.dataset.clip + '.mp3';
      status.textContent = button.textContent;
      player.play().catch(error => {
        if (error.name !== 'AbortError') status.textContent = 'Die Wiedergabe konnte nicht starten. Nutze die Audiosteuerung oder öffne den Mitlesetext.';
      });
    };
  }
  box.addEventListener('toggle', () => { if (!box.open) player.pause(); });
  function openLinked() {
    if (location.hash === '#hoerdetektive') { box.open = true; box.scrollIntoView(); }
  }
  window.addEventListener('hashchange', openLinked);
  openLinked();
})();