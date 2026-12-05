'use strict';
/*
 * Real Chromium interaction tests for the November exam journeys and comic display.
 * Emulated mobile viewport is NOT a real iOS/Android/audio test.
 */
const {test,expect}=require('@playwright/test');
const fs=require('node:fs');
const path=require('node:path');
const route=hash=>'/majas-wortwerkstatt/#'+hash;
const mobile=testInfo=>testInfo.project.name.includes('mobile');
const hearingTracks=['der-falsche-kuchen','rettung-fuer-eine-schnecke','der-koffer-mit-dem-loch','das-fenster-voller-sterne','die-letzte-kastanie'];

// Fixed reference answers, deliberately independent of prepTasks at runtime.
const reference={
 hoeren:[
 ['Oma','Eine Tasse Mehl','Am Etikett mit dem Wort Salz','Er wäre salzig statt süß geworden.','Süß. Ganz sicher.'],
 ['Nach dem Regen','Ben','Ins Gras am Wegrand','Sie wartet, bis die Schnecke darauf kriecht.','Damit die Schnecke sicher weiterkommt.'],
 ['Ins Wohnzimmer','Ein Hase','In der letzten Kurve vor dem Sofa','Der Reißverschluss ist teilweise offen.','Sie schließt den Koffer richtig.'],
 ['Mit dem Finger','Er verschwindet später.','Der mit vier Zacken','In der Mitte des Fensters','Es gibt Sterne draußen und Papiersterne an den Fenstern.'],
 ['In der Jackentasche','Ein Tier basteln','Der Kopf','Unter der Bank und zwischen den Steinen','Sie gibt ihre Kastanie als neuen Kopf her.']],
 nomen:[
 ['die Landung','die Krankheit','die Höflichkeit','die Verwandtschaft','die Erlaubnis','Bäder','Gräber','Klänge','Schritte','Blöcke','d','b','g','t','k'],
 ['die Heizung','die Wahrheit','die Ehrlichkeit','die Bekanntschaft','das Ergebnis','Funde','Leiber','Ringe','Blätter','Gelenke','d','b','g','t','k'],
 ['die Sammlung','die Blindheit','die Langsamkeit','die Partnerschaft','das Versäumnis','Pferde','Schübe','Teige','Nester','Flecken','d','b','g','t','k'],
 ['die Packung','die Gleichheit','die Tapferkeit','die Mitgliedschaft','das Verständnis','Helden','Triebe','Stege','Fahrten','Stücke','d','b','g','t','k'],
 ['die Lieferung','die Gewohnheit','die Aufmerksamkeit','die Meisterschaft','das Begräbnis','Lieder','Betriebe','Siege','Orte','Säcke','d','b','g','t','k']]
};
async function completeExam(page,topic,n){
  await page.goto(route('pruefung/'+topic+'/test/'+n),{waitUntil:'domcontentloaded'});
  await expect(page.locator('#app h1')).toContainText('Abschlusstest '+n);
  const questions=await page.evaluate(({topic,n})=>prepTasks(topic,'test',n).map(q=>({type:q.type,answer:q.answer})),{topic,n});
  expect(questions).toHaveLength(topic==='hoeren'?5:15);
  expect(questions.map(q=>q.answer)).toEqual(reference[topic][n-1]);
  await expect(page.locator('#prep-help')).toHaveCount(0);
  if(topic==='hoeren'){
    await expect(page.locator('#prep-reading')).toHaveCount(0);
    await expect(page.locator('.prep-exam-note')).toContainText('Hörtext nicht sichtbar');
    await expect(page.locator('#prep-audio')).toHaveAttribute('src',new RegExp(hearingTracks[n-1]+'.mp3'));
    await expect(page.locator('#prep-play')).toBeVisible();
    await expect(page.locator('#prep-slow')).toBeVisible();
  }
  for(const [index,q] of questions.entries()){
    const answer=reference[topic][n-1][index];
    await expect(page.locator('#prep-result')).toBeHidden();
    await expect(page.locator('#prep-question .kicker')).toContainText('Aufgabe '+(index+1));
    if(q.type==='write')await page.locator('#prep-answer').fill(answer);
    else await page.locator('[data-prep-option]').filter({hasText:new RegExp('^'+answer.replace(/[.*+?^${}()|[\]\\]/g,'\\filter({hasText:q.answer}).first().click()')+';
    await page.locator('#prep-check').click();
  }
  await expect(page.locator('#prep-result')).toBeVisible();
  await expect(page.locator('#prep-result .prep-score')).toContainText(questions.length+' / '+questions.length+' richtig');
  await expect(page.locator('#prep-result .prep-review li')).toHaveCount(questions.length);
  await expect(page.locator('#prep-result .prep-review .prep-wrong')).toHaveCount(0);
  // Completed result survives reload and never invents uncompleted answers.
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('#prep-result .prep-review li')).toHaveCount(questions.length);
}
for(let n=1;n<=5;n++){
  test('Hörverständnistest '+n+' – fünf Fragen, ohne Textspoiler, korrekte Bewertung',async ({page})=>{
    await completeExam(page,'hoeren',n);
  });
  test('Rechtschreibtest '+n+' – 15 Aufgaben, richtige Erklärungen nach Abgabe',async ({page})=>{
    await completeExam(page,'nomen',n);
  });
}
test('Hörtest auf Mobilemulation, ohne Textvorlage und Lösungsspoiler',async ({page},testInfo)=>{
  test.skip(!mobile(testInfo),'ein mobiler Prüfdurchlauf');
  await completeExam(page,'hoeren',1);
});
test('Rechtschreibtest auf Mobilemulation, Eingaben und Abschluss',async ({page},testInfo)=>{
  test.skip(!mobile(testInfo),'ein mobiler Prüfdurchlauf');
  await completeExam(page,'nomen',5);
});
const comicSamples=[
 'schulgeschichten/lesezeichen/1',
 'schulgeschichten/wortkarten/1',
 'schulgeschichten/papierboot/1',
 'tagescomic/melody-und-die-hausaufgaben/1',
 'tagescomic/tom-und-der-schulhund/1',
 'tagescomic/buecherkiste/1',
 'tagescomic/blaue-punkte/1',
 'tagescomic/lesefenster/1'
];
test('Acht Comic-Einstiege – Bilder, Vergrößern, keine Querscroller',async ({page},testInfo)=>{
  test.skip(testInfo.project.name.includes('tablet'),'Desktop und Mobile reichen hier');
  for(const hash of comicSamples){
    await page.goto(route(hash),{waitUntil:'domcontentloaded'});
    const school=hash.startsWith('schulgeschichten/');
    const artwork=page.locator(school?'.comic-art':'.detective-art').first();
    await expect(artwork).toBeVisible();
    await expect(page.locator('.kino-panel-wrap')).toHaveCount(school?2:4);
    if(mobile(testInfo)){
      await expect(page.locator('.kino-step-controls')).toBeVisible();
      await expect(page.locator('.kino-panel-wrap:visible')).toHaveCount(1);
      await expect(page.locator('.kino-step-count')).toContainText('Bild 1 von '+(school?2:4));
      await page.locator('[data-kino-next]').click();
      await expect(page.locator('.kino-step-count')).toContainText('Bild 2 von '+(school?2:4));
      await expect(page.locator('.kino-panel-wrap:visible')).toHaveCount(1);
      await page.locator('[data-kino-prev]').click();
      await expect(page.locator('.kino-step-count')).toContainText('Bild 1 von '+(school?2:4));
    }else{
      await expect(page.locator('.kino-step-controls')).toHaveCount(0);
    }
    await expect(page.locator('.kino-dialog')).toHaveCount(1);
    // Reproduzierbare Bildprüfung: je drei Comicseiten in Desktop und Mobile.
    if(['schulgeschichten/lesezeichen/1','tagescomic/melody-und-die-hausaufgaben/1','tagescomic/tom-und-der-schulhund/1'].includes(hash)){
      const folder=path.join(__dirname,'..','qa-comic-shots');
      fs.mkdirSync(folder,{recursive:true});
      const safe=hash.split('/')[1];
      await page.locator(school?'.comic-panels':'.detective-panels').screenshot({
        path:path.join(folder,testInfo.project.name+'-'+safe+'.png'),
        animations:'disabled'
      });
    }
    await page.locator('[data-kino-zoom="0"]').click();
    await expect(page.locator('.kino-dialog')).toHaveAttribute('open','');
    await expect(page.locator('.kino-zoom-art .comic-art,.kino-zoom-art .detective-art')).toHaveCount(1);
    await page.locator('.kino-close').click();
    await expect(page.locator('.kino-dialog')).not.toHaveAttribute('open','');
    const overshoot=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
    expect(overshoot,hash+' must fit viewport').toBeLessThanOrEqual(2);
  }
});
test('Detektivcomic: Sprechblasenstellung bleibt manuell wählbar',async ({page},testInfo)=>{
  test.skip(testInfo.project.name.includes('tablet'),'Desktop und Mobilansicht');
  await page.goto(route('tagescomic/melody-und-die-hausaufgaben/1'),{waitUntil:'domcontentloaded'});
  const setting=page.locator('#kino-separate');
  await expect(setting).toBeVisible();
  await expect(setting).toBeChecked({checked:mobile(testInfo)});
  await setting.setChecked(true);
  await expect(page.locator('.detective-panels')).toHaveClass(/kino-separated/);
  await setting.setChecked(false);
  await expect(page.locator('.detective-panels')).not.toHaveClass(/kino-separated/);
});

test('Mobil: Einzelschritte führen direkt zur nächsten Comicseite',async ({page},testInfo)=>{
  test.skip(!mobile(testInfo),'Handy-Navigation');
  await page.goto(route('tagescomic/melody-und-die-hausaufgaben/1'),{waitUntil:'domcontentloaded'});
  for(let i=0;i<3;i++)await page.locator('[data-kino-next]').click();
  await expect(page.locator('.kino-step-count')).toContainText('Bild 4 von 4');
  await page.locator('[data-kino-next]').click();
  await expect(page).toHaveURL(/#tagescomic\/melody-und-die-hausaufgaben\/2$/);
  await expect(page.locator('.kino-step-count')).toContainText('Bild 1 von 4');
  await page.goto(route('schulgeschichten/lesezeichen/1'),{waitUntil:'domcontentloaded'});
  await page.locator('[data-kino-next]').click();
  await expect(page.locator('.kino-step-count')).toContainText('Bild 2 von 2');
  await page.locator('[data-kino-next]').click();
  await expect(page).toHaveURL(/#schulgeschichten\/lesezeichen\/2$/);
});

test('Hörtest führt von einer falschen Antwort zum passenden Hörabschnitt und einer zweiten Übung',async ({page})=>{
  await page.goto(route('pruefung/hoeren/test/1'),{waitUntil:'domcontentloaded'});
  const questions=await page.evaluate(()=>prepTasks('hoeren','test',1));
  for(const [i,q] of questions.entries()){
    await page.locator('[data-prep-option]').filter({hasText:i===0?'Ben':q.answer}).first().click();
    await page.locator('#prep-check').click();
  }
  await expect(page.locator('.prep-score')).toContainText('4 / 5');
  await page.getByRole('link',{name:'Personen üben'}).click();
  await expect(page).toHaveURL(/#fehlertraining\/hoeren\/person$/);
  await expect(page.locator('.plus-error')).toHaveCount(2);
  const first=page.locator('.plus-error').first();
  await expect(first.getByRole('heading')).toHaveText('Wem hilft Anna beim Backen?');
  await first.getByRole('button',{name:'Passenden Abschnitt anhören'}).click();
  await expect.poll(()=>first.locator('audio').evaluate(audio=>audio.currentTime)).toBeGreaterThan(0);
  await first.getByRole('radio',{name:'Oma'}).check();
  await first.getByRole('button',{name:'Prüfen'}).click();
  await expect(first.getByRole('status')).toContainText('Richtig!');
});
)}).first().click();
    await page.locator('#prep-check').click();
  }
  await expect(page.locator('#prep-result')).toBeVisible();
  await expect(page.locator('#prep-result .prep-score')).toContainText(questions.length+' / '+questions.length+' richtig');
  await expect(page.locator('#prep-result .prep-review li')).toHaveCount(questions.length);
  await expect(page.locator('#prep-result .prep-review .prep-wrong')).toHaveCount(0);
  // Completed result survives reload and never invents uncompleted answers.
  await page.reload({waitUntil:'domcontentloaded'});
  await expect(page.locator('#prep-result .prep-review li')).toHaveCount(questions.length);
}
for(let n=1;n<=5;n++){
  test('Hörverständnistest '+n+' – fünf Fragen, ohne Textspoiler, korrekte Bewertung',async ({page})=>{
    await completeExam(page,'hoeren',n);
  });
  test('Rechtschreibtest '+n+' – 15 Aufgaben, richtige Erklärungen nach Abgabe',async ({page})=>{
    await completeExam(page,'nomen',n);
  });
}
test('Hörtest auf Mobilemulation, ohne Textvorlage und Lösungsspoiler',async ({page},testInfo)=>{
  test.skip(!mobile(testInfo),'ein mobiler Prüfdurchlauf');
  await completeExam(page,'hoeren',1);
});
test('Rechtschreibtest auf Mobilemulation, Eingaben und Abschluss',async ({page},testInfo)=>{
  test.skip(!mobile(testInfo),'ein mobiler Prüfdurchlauf');
  await completeExam(page,'nomen',5);
});
const comicSamples=[
 'schulgeschichten/lesezeichen/1',
 'schulgeschichten/wortkarten/1',
 'schulgeschichten/papierboot/1',
 'tagescomic/melody-und-die-hausaufgaben/1',
 'tagescomic/tom-und-der-schulhund/1',
 'tagescomic/buecherkiste/1',
 'tagescomic/blaue-punkte/1',
 'tagescomic/lesefenster/1'
];
test('Acht Comic-Einstiege – Bilder, Vergrößern, keine Querscroller',async ({page},testInfo)=>{
  test.skip(testInfo.project.name.includes('tablet'),'Desktop und Mobile reichen hier');
  for(const hash of comicSamples){
    await page.goto(route(hash),{waitUntil:'domcontentloaded'});
    const school=hash.startsWith('schulgeschichten/');
    const artwork=page.locator(school?'.comic-art':'.detective-art').first();
    await expect(artwork).toBeVisible();
    await expect(page.locator('.kino-panel-wrap')).toHaveCount(school?2:4);
    if(mobile(testInfo)){
      await expect(page.locator('.kino-step-controls')).toBeVisible();
      await expect(page.locator('.kino-panel-wrap:visible')).toHaveCount(1);
      await expect(page.locator('.kino-step-count')).toContainText('Bild 1 von '+(school?2:4));
      await page.locator('[data-kino-next]').click();
      await expect(page.locator('.kino-step-count')).toContainText('Bild 2 von '+(school?2:4));
      await expect(page.locator('.kino-panel-wrap:visible')).toHaveCount(1);
      await page.locator('[data-kino-prev]').click();
      await expect(page.locator('.kino-step-count')).toContainText('Bild 1 von '+(school?2:4));
    }else{
      await expect(page.locator('.kino-step-controls')).toHaveCount(0);
    }
    await expect(page.locator('.kino-dialog')).toHaveCount(1);
    // Reproduzierbare Bildprüfung: je drei Comicseiten in Desktop und Mobile.
    if(['schulgeschichten/lesezeichen/1','tagescomic/melody-und-die-hausaufgaben/1','tagescomic/tom-und-der-schulhund/1'].includes(hash)){
      const folder=path.join(__dirname,'..','qa-comic-shots');
      fs.mkdirSync(folder,{recursive:true});
      const safe=hash.split('/')[1];
      await page.locator(school?'.comic-panels':'.detective-panels').screenshot({
        path:path.join(folder,testInfo.project.name+'-'+safe+'.png'),
        animations:'disabled'
      });
    }
    await page.locator('[data-kino-zoom="0"]').click();
    await expect(page.locator('.kino-dialog')).toHaveAttribute('open','');
    await expect(page.locator('.kino-zoom-art .comic-art,.kino-zoom-art .detective-art')).toHaveCount(1);
    await page.locator('.kino-close').click();
    await expect(page.locator('.kino-dialog')).not.toHaveAttribute('open','');
    const overshoot=await page.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
    expect(overshoot,hash+' must fit viewport').toBeLessThanOrEqual(2);
  }
});
test('Detektivcomic: Sprechblasenstellung bleibt manuell wählbar',async ({page},testInfo)=>{
  test.skip(testInfo.project.name.includes('tablet'),'Desktop und Mobilansicht');
  await page.goto(route('tagescomic/melody-und-die-hausaufgaben/1'),{waitUntil:'domcontentloaded'});
  const setting=page.locator('#kino-separate');
  await expect(setting).toBeVisible();
  await expect(setting).toBeChecked({checked:mobile(testInfo)});
  await setting.setChecked(true);
  await expect(page.locator('.detective-panels')).toHaveClass(/kino-separated/);
  await setting.setChecked(false);
  await expect(page.locator('.detective-panels')).not.toHaveClass(/kino-separated/);
});

test('Mobil: Einzelschritte führen direkt zur nächsten Comicseite',async ({page},testInfo)=>{
  test.skip(!mobile(testInfo),'Handy-Navigation');
  await page.goto(route('tagescomic/melody-und-die-hausaufgaben/1'),{waitUntil:'domcontentloaded'});
  for(let i=0;i<3;i++)await page.locator('[data-kino-next]').click();
  await expect(page.locator('.kino-step-count')).toContainText('Bild 4 von 4');
  await page.locator('[data-kino-next]').click();
  await expect(page).toHaveURL(/#tagescomic\/melody-und-die-hausaufgaben\/2$/);
  await expect(page.locator('.kino-step-count')).toContainText('Bild 1 von 4');
  await page.goto(route('schulgeschichten/lesezeichen/1'),{waitUntil:'domcontentloaded'});
  await page.locator('[data-kino-next]').click();
  await expect(page.locator('.kino-step-count')).toContainText('Bild 2 von 2');
  await page.locator('[data-kino-next]').click();
  await expect(page).toHaveURL(/#schulgeschichten\/lesezeichen\/2$/);
});

test('Hörtest führt von einer falschen Antwort zum passenden Hörabschnitt und einer zweiten Übung',async ({page})=>{
  await page.goto(route('pruefung/hoeren/test/1'),{waitUntil:'domcontentloaded'});
  const questions=await page.evaluate(()=>prepTasks('hoeren','test',1));
  for(const [i,q] of questions.entries()){
    await page.locator('[data-prep-option]').filter({hasText:i===0?'Ben':q.answer}).first().click();
    await page.locator('#prep-check').click();
  }
  await expect(page.locator('.prep-score')).toContainText('4 / 5');
  await page.getByRole('link',{name:'Personen üben'}).click();
  await expect(page).toHaveURL(/#fehlertraining\/hoeren\/person$/);
  await expect(page.locator('.plus-error')).toHaveCount(2);
  const first=page.locator('.plus-error').first();
  await expect(first.getByRole('heading')).toHaveText('Wem hilft Anna beim Backen?');
  await first.getByRole('button',{name:'Passenden Abschnitt anhören'}).click();
  await expect.poll(()=>first.locator('audio').evaluate(audio=>audio.currentTime)).toBeGreaterThan(0);
  await first.getByRole('radio',{name:'Oma'}).check();
  await first.getByRole('button',{name:'Prüfen'}).click();
  await expect(first.getByRole('status')).toContainText('Richtig!');
});
