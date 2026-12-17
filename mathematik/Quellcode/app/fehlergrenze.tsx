import {Component,type ReactNode} from 'react';

// Keep navigation available after a rendering or effect-cleanup failure.
export class Fehlergrenze extends Component<{children:ReactNode},{failed:boolean}> {
 state={failed:false};
 static getDerivedStateFromError(){return {failed:true}}
 render(){
  if(!this.state.failed)return this.props.children;
  return <main className="lw lw-box" role="alert" style={{maxWidth:'36rem',margin:'10vh auto'}}>
    <h1>Die Übung konnte nicht angezeigt werden.</h1>
    <p>Lade die Seite erneut oder öffne den Lernpfad. Bereits gespeicherte Antworten bleiben erhalten.</p>
    <div className="lw-row">
     <button className="lw-primary" onClick={()=>location.reload()}>Erneut laden</button>
     <button onClick={()=>{location.hash='ka2';location.reload()}}>Zum Lernpfad</button>
     <button onClick={()=>{location.hash='home';location.reload()}}>Zur Startseite</button>
    </div>
  </main>
 }
}
