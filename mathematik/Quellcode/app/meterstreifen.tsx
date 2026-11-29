import {useState} from 'react';

const Aufgaben = [
  {frage:'Ein Seil misst 2,4 m. Wie viele Zentimeter sind das?', ziel:240, einheit:'cm', meter:2.4},
  {frage:'Ein Band misst 3,7 m. Wie viele Zentimeter sind das?', ziel:370, einheit:'cm', meter:3.7},
  {frage:'Ein Brett ist 180 cm lang. Wie viele Meter sind das?', ziel:1.8, einheit:'m', meter:1.8}
];
export function Meterstreifen() {
  const [index,wechsel] = useState(0);
  const [skala,setSkala] = useState(false);
  const [hilfe,setHilfe] = useState(false);
  const [antwort,setAntwort] = useState('');
  const [meldung,setMeldung] = useState('');
  const [richtig,setRichtig] = useState(false);
  const [schaetzung,schaetze] = useState('');
  const aufgabe = Aufgaben[index];
  function weiter() {
    wechsel((index+1)%Aufgaben.length); setAntwort(''); setHilfe(false);
    setSkala(false); setMeldung(''); setRichtig(false); schaetze('');
  }
  return <details className="panel"><summary><strong>Meterstreifen · Schätzen, messen und umrechnen</strong></summary>
    <h3>{aufgabe.frage}</h3>
    {index===0 && <div><p>Schätze zuerst. Liegt das Ende näher bei 2 oder bei 3 Metern?</p>
    {[2,3].map(n=><button type="button" className="btn ghost" key={n} onClick={()=>schaetze(n===2?'Ja. Vom zweiten Meter fehlen noch vier Zehntel bis zum Seilende.':'Vergleiche die Abstände: 0,4 m bis zur 2 und 0,6 m bis zur 3.')}>{n} Meter</button>)}<p role="status">{schaetzung}</p></div>}
    <button className="btn ghost" aria-expanded={hilfe} onClick={()=>setHilfe(!hilfe)}>{hilfe?'Modell schließen':'Metermodell öffnen'}</button>
    {hilfe && <div><p>Jede Reihe entspricht einem Meter. Die ausgefüllten Felder zeigen die Länge. Tippe ein Feld an, um seine Einheit zu wechseln.</p>
    <button className="btn ghost" onClick={()=>setSkala(!skala)}>Skala in {skala?'Dezimetern':'Zentimetern'} zeigen</button>
    {Array.from({length:Math.ceil(aufgabe.meter)},(_,reihe)=><div key={reihe}>
      <p>Meter {reihe+1}</p><button onClick={()=>setSkala(!skala)} style={{display:'flex',width:'100%',padding:0,border:'1px solid currentColor'}} aria-label={'Skala wechseln, Reihe '+(reihe+1)}>
      {Array.from({length:10},(_,teil)=><span key={teil} style={{flex:1,height:'1.6rem',borderRight:'1px solid currentColor',background:reihe*10+teil<Math.round(aufgabe.meter*10)?'currentColor':'transparent',opacity:.7}} />)}</button></div>)}
      <p>Ein Feld = {skala?'10 cm':'1 dm'}. Zehn Felder = {skala?'100 cm':'10 dm'}.</p></div>}
    <form onSubmit={event=>{event.preventDefault();const wert=Number(antwort.trim().replace(',','.'));const ok=wert===aufgabe.ziel;setRichtig(ok);setMeldung(ok?'Richtig. '+aufgabe.meter.toLocaleString('de-DE')+' m sind '+Math.round(aufgabe.meter*100)+' cm.':index<2 && wert===aufgabe.ziel/10?'Du hast die Dezimeter gezählt. Jedes Feld enthält zehn Zentimeter.':'Prüfe die Einheit. Teile 180 durch 100 oder zerlege die Meter in ganze Meter und Zehntel.'.replace('Teile 180 durch 100 oder zerlege die Meter in ganze Meter und Zehntel.',index===2?'Wie viele Hunderter stecken in 180?':'Wie viele Zentimeter sind die ganzen Meter? Addiere dann die Zehntel.'));}}>
    <label>Deine Antwort in {aufgabe.einheit} <input required inputMode="decimal" value={antwort} onChange={e=>{setAntwort(e.target.value);setMeldung('');setRichtig(false)}} /></label> <button className="btn">Prüfen</button></form>
    <p role="status">{meldung}</p>{richtig && <button className="btn" onClick={weiter}>{index===2?'Noch einmal beginnen':'Nächste Aufgabe'}</button>}
    <details><summary>Gemeinsam üben</summary><p>Frage zuerst: Wo endet ein ganzer Meter? Zeige dann auf ein einzelnes Feld und lass dir seinen Wert in beiden Einheiten erklären.</p></details>
  </details>;
}
