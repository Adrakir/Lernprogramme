/* Ernstfall-Modus für die Probearbeit: freiwilliger 45-Minuten-Timer wie in der
   echten Klassenarbeit. Die Wortspeicher-Hilfen bleiben dabei zugeklappt.
   Nichts wird automatisch abgegeben – der Timer ist eine Übung, keine Benotung. */
(function(){
'use strict';
const page=document.getElementById('page-probearbeit');
const form=document.getElementById('cpForm');
const submit=document.getElementById('cpSubmit');
if(!page||!form||!submit)return;
const TOTAL=45*60;
let left=TOTAL,ticker=null,hiddenBanks=[],startedAt=null;
const panel=document.createElement('section');
panel.className='panel cp-ernstfall';
panel.innerHTML='<span class="pill">Freiwillige Übung · keine Note</span>'+
 '<h3>⏱️ Ernstfall-Modus: wie in der echten Klassenarbeit</h3>'+
 '<p>45 Minuten Zeit, die Wortspeicher-Hilfen bleiben geschlossen. Du kannst jederzeit abbrechen – deine Antworten bleiben erhalten.</p>'+
 '<div class="btn-row"><button type="button" class="btn primary" id="cpTimerStart">⏱️ 45-Minuten-Übung starten</button>'+
 '<button type="button" class="btn" id="cpTimerStop" hidden>Übung beenden (Hilfen wieder zeigen)</button></div>'+
 '<p id="cpTimerDisplay" role="timer" aria-live="off" hidden style="font-size:28px;font-weight:800;margin:10px 0 2px"></p>'+
 '<p id="cpTimerNote" aria-live="polite" hidden></p>';
form.parentNode.insertBefore(panel,form);
const startBtn=panel.querySelector('#cpTimerStart'),stopBtn=panel.querySelector('#cpTimerStop');
const display=panel.querySelector('#cpTimerDisplay'),note=panel.querySelector('#cpTimerNote');
const fmt=s=>{const m=Math.floor(s/60),r=s%60;return m+':'+(r<10?'0':'')+r+' Minuten'};
function paint(){
 display.textContent='⏳ Noch '+fmt(left);
 display.style.color=left<=5*60?'#a33131':'';
 if(left===10*60)say('Noch 10 Minuten. Schau, ob du alle Aufgaben angefangen hast.');
 if(left===5*60)say('Noch 5 Minuten. Lies deine Antworten in Ruhe noch einmal durch.');
 if(left===0){
  stopTicker();
  say('Die 45 Minuten sind vorbei – in der echten Arbeit würdest du jetzt abgeben. Du darfst hier trotzdem in Ruhe fertig schreiben.');
  display.textContent='⏰ Zeit um – gut durchgehalten!';
 }
}
function say(txt){note.hidden=false;note.textContent=txt}
function stopTicker(){if(ticker){clearInterval(ticker);ticker=null}}
function start(){
 left=TOTAL;startedAt=Date.now();
 hiddenBanks=[...form.querySelectorAll('.cp-bank')];
 hiddenBanks.forEach(b=>{b.dataset.cpTimerHidden='1';b.style.display='none'});
 startBtn.hidden=true;stopBtn.hidden=false;display.hidden=false;note.hidden=true;
 paint();
 ticker=setInterval(()=>{left-=1;if(left<0){left=0;return}paint()},1000);
}
function stop(message){
 stopTicker();
 hiddenBanks.forEach(b=>{if(b.dataset.cpTimerHidden){delete b.dataset.cpTimerHidden;b.style.display=''}});
 hiddenBanks=[];
 startBtn.hidden=false;stopBtn.hidden=true;display.hidden=true;
 if(message)say(message);else note.hidden=true;
 startedAt=null;
}
startBtn.addEventListener('click',start);
stopBtn.addEventListener('click',()=>stop('Übung beendet. Die Wortspeicher-Hilfen sind wieder sichtbar.'));
submit.addEventListener('click',()=>{
 if(startedAt===null)return;
 const used=Math.round((Date.now()-startedAt)/60000);
 stop('Abgegeben nach etwa '+used+' Minute'+(used===1?'':'n')+' – in der echten Arbeit hast du 45 Minuten.');
});
if(window.ChemistryNavigation&&typeof window.ChemistryNavigation.onLeave==='function'){
 window.ChemistryNavigation.onLeave('probearbeit',()=>{if(startedAt!==null)stop()});
}
})();
