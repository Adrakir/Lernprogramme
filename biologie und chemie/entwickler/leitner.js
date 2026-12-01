/* Wiederholungs-Briefkasten (vereinfachtes Leitner-System):
   Falsch beantwortete Quizfragen kommen in Fach 1 und werden nach 1, 3 und 7 Tagen
   erneut gefragt. Dreimal hintereinander richtig = Frage gilt als gefestigt.
   Erfasst werden die Fragen des zentralen quizBank (Wissenscheck und Lerntrainer). */
(function(){
'use strict';
const KEY='chemie5-leitner-v1';
const BOX_DAYS={1:1,2:3,3:7};
const MAX_ITEMS=60;
const today=()=>Math.floor(Date.now()/86400000);
function load(){try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d&&d.v===1&&d.items&&typeof d.items==='object')return d}catch(e){}return{v:1,items:{}}}
function save(d){try{localStorage.setItem(KEY,JSON.stringify(d))}catch(e){}}
function questionFromId(id){
 if(typeof id!=='string'||id.indexOf('chem-quiz-')!==0)return null;
 const i=id.indexOf(':');return i<0?null:id.slice(i+1);
}
function track(ev){
 const q=questionFromId(ev&&ev.id);if(!q)return;
 const d=load(),it=d.items[q];
 if(ev.correct===true){
  if(!it)return;
  if(it.b>=3)delete d.items[q];
  else{it.b+=1;it.due=today()+BOX_DAYS[it.b]}
 }else{
  d.items[q]={b:1,due:today()+BOX_DAYS[1]};
  const keys=Object.keys(d.items);
  if(keys.length>MAX_ITEMS)keys.slice(0,keys.length-MAX_ITEMS).forEach(k=>delete d.items[k]);
 }
 save(d);refreshCard();
}
function bankByQuestion(){
 const map={};
 if(typeof quizBank!=='undefined'&&Array.isArray(quizBank))quizBank.forEach(q=>{if(q&&q.q)map[q.q]=q});
 return map;
}
function dueQuestions(){
 const d=load(),bank=bankByQuestion(),t=today(),out=[];
 Object.keys(d.items).forEach(q=>{if(d.items[q].due<=t&&bank[q])out.push(bank[q])});
 return out;
}
function openItems(){
 const d=load(),bank=bankByQuestion();
 return Object.keys(d.items).filter(q=>bank[q]).length;
}
function startReview(){
 const due=dueQuestions();if(!due.length)return;
 const sel=due.slice(0,8);
 if(typeof navigate==='function')navigate('quiz');
 state.quiz={questions:sel,i:0,score:0,answered:false,records:[],mode:'leitner'};
 const panel=document.getElementById('examPanel'),end=document.getElementById('quizEnd');
 if(panel)panel.hidden=false;if(end)end.hidden=true;
 renderQuiz();
}
let card=null;
function refreshCard(){
 if(!card)return;
 const due=dueQuestions().length,open=openItems();
 card.hidden=open===0;
 if(open===0)return;
 const msg=card.querySelector('[data-leitner-text]'),btn=card.querySelector('[data-leitner-start]');
 if(due>0){
  msg.textContent=due===1?'Heute wartet 1 Wiederholungsfrage auf dich.':'Heute warten '+due+' Wiederholungsfragen auf dich.';
  btn.hidden=false;btn.textContent='📬 Jetzt '+(due===1?'1 Frage':Math.min(due,8)+' Fragen')+' wiederholen';
 }else{
  msg.textContent='Stark! Für heute ist alles wiederholt. '+open+' Frage'+(open===1?' kommt':'n kommen')+' später automatisch zurück.';
  btn.hidden=true;
 }
}
function buildCard(){
 const home=document.getElementById('page-home');if(!home)return;
 card=document.createElement('section');
 card.className='panel leitner-card';card.id='leitnerHome';card.hidden=true;
 card.innerHTML='<span class="pill">Gedächtnis-Training · 1 · 3 · 7 Tage</span>'+
  '<h3>📬 Dein Wiederholungs-Briefkasten</h3>'+
  '<p>Fragen, die du einmal falsch hattest, kommen nach 1, 3 und 7 Tagen zurück – bis sie sitzen. Das ist ein bewährter Lerntrick!</p>'+
  '<p data-leitner-text aria-live="polite"></p>'+
  '<button type="button" class="btn primary" data-leitner-start></button>';
 const anchor=home.querySelector('.chem-featured');
 if(anchor)anchor.insertAdjacentElement('afterend',card);else home.insertAdjacentElement('afterbegin',card);
 card.querySelector('[data-leitner-start]').addEventListener('click',startReview);
 refreshCard();
}
if(window.LernCockpit&&typeof window.LernCockpit.record==='function'){
 const orig=window.LernCockpit.record;
 window.LernCockpit.record=function(ev){try{track(ev)}catch(e){}return orig.apply(this,arguments)};
}
if(window.ChemistryNavigation&&typeof window.ChemistryNavigation.onEnter==='function'){
 window.ChemistryNavigation.onEnter('home',refreshCard);
}
buildCard();
})();
