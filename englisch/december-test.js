(()=>{"use strict";
const vocab=`country|Land
missing|fehlend
order|Reihenfolge
step|Schritt
draw|zeichnen
write|schreiben
look at|anschauen
look up|nachschlagen
check|überprüfen
get|holen
drink|Getränk
to drink|trinken
glass|Glas
kitchen|Küche
be fun|Spaß machen
have fun|Spaß haben
bedroom|Schlafzimmer
quiet|leise
tidy|ordentlich
clothes|Kleidung
bin|Abfalleimer
behind|hinter
in front of|vor
door|Tür
TV|Fernseher
watch TV|fernsehen
guys|Leute
photo|Foto
young|jung
really|wirklich
next to|neben
dead|tot
guitar|Gitarre
late|spät
compliment|Kompliment
shelf|Regal
shelves|Regale
lamp|Lampe
toilet|Toilette
bath|Bad
bathroom|Badezimmer
armchair|Sessel
cupboard|Schrank
sink|Spülbecken
living room|Wohnzimmer
sofa|Sofa
table|Tisch
clock|Uhr
window|Fenster
wall|Wand
drawing|Zeichnung
chant|Sprechchor
rule|Regel
describe|beschreiben
area|Gegend
make|herstellen
do|tun
visit|besuchen
culture|Kultur
guest|Gast
easy|einfach
flat|Wohnung
furniture|Möbel
important|wichtig
another|ein anderer
joke|Witz
play|spielen
funny|witzig
amazing|erstaunlich
bad|schlecht
dinner|Abendessen
time|Zeit
soon|bald
open|offen
to open|öffnen
stay|bleiben
idea|Idee
many|viele
remember|sich erinnern
all|alle
face|Gesicht
friendly|freundlich
my best friend|mein bester Freund
a bit|ein bisschen
mean|gemein
laugh|lachen
false|falsch
true|wahr
line|Zeile
character|Figur
already|bereits
story|Geschichte
kid|Kind
her|ihr
life skills|Lebenskompetenzen
make friends|Freunde finden
ask|fragen
ask a question|eine Frage stellen
have a go|versuch es mal
high|hoch
put|legen
after|nach
before|vor
zero|Null
address|Adresse
player|Spieler
talk|Vortrag
the gist|Hauptinhalt
detail|Einzelheit
partner|Partner
stepsister|Stiefschwester
stepbrother|Stiefbruder
stepmum|Stiefmutter
stepdad|Stiefvater
the main topic|Hauptthema
be good at|gut sein in
first|zuerst
speaker|Sprecher
4 pm|16 Uhr
4 am|4 Uhr morgens
help|helfen
when|wenn
learn|lernen
people|Menschen
umbrella|Regenschirm
type|tippen
pronounce|aussprechen
then|dann
hear|hören
say|sagen
question|Frage
answer|Antwort
use|benutzen
or|oder
letter|Buchstabe
careful|vorsichtig
conversation|Gespräch
full stop|Punkt
sentence|Satz
bed|Bett
desk|Schreibtisch
chair|Stuhl
pillow|Kissen
blanket|Decke
poster|Poster
under|unter
on|auf
in|in`.split("\n").map(x=>x.split("|"));
const nums=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"], tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
for(let n=0;n<=100;n++)vocab.push([n===100?"one hundred":n<20?nums[n]:tens[Math.floor(n/10)]+(n%10?"-"+nums[n%10]:""),String(n)]);
const groups={
"be":[["I ___ eleven.","am"],["You ___ my friend.","are"],["He ___ in the kitchen.","is"],["She ___ happy.","is"],["It ___ blue.","is"],["We ___ at home.","are"],["They ___ friends.","are"]],
"Possessives":[["I have a cat. ___ cat is black.","my"],["You have a desk. ___ desk is tidy.","your"],["Tom has a bag. ___ bag is green.","his"],["Lily has a guitar. ___ guitar is red.","her"],["The cat has a bed. ___ bed is small.","its"],["We have a flat. ___ flat is nice.","our"],["The twins have books. ___ books are new.","their"]],
"There is / are":[["___ a lamp on the desk.","there is"],["___ two cats in the room.","there are"],["___ an orange bag.","there is"],["___ three pillows.","there are"],["___ a poster on the wall.","there is"],["___ seventeen books.","there are"],["___ any books?","are there"]],
"a / an":[["___ orange bag","an"],["___ blue pillow","a"],["___ umbrella","an"],["___ armchair","an"],["___ guitar","a"]],
"Everyday English":[["Kann ich meine Hände waschen?","Can I wash my hands?"],["Danke.","Thank you."],["Natürlich.","Of course."],["Das Badezimmer ist im Flur.","The bathroom is in the hall."]]};
const lessons={"be":"I am · he/she/it is · you/we/they are. Das Verb richtet sich nach dem Subjekt.","Possessives":"I → my, you → your, he → his, she → her, it → its, we → our, they → their. Der Besitzer entscheidet, nicht der Gegenstand.","There is / are":"There is + Einzahl; there are + Mehrzahl. Fragen: Is there ...? Are there any ...?","a / an":"a vor einem Konsonantenlaut, an vor einem Vokallaut: a cat, an orange.","Everyday English":"Bei einem Besuch: Can I ...? (Darf ich ...?), please (bitte), thank you (danke). Britische Briefkästen sind meist rot, deutsche meist gelb."};
const places=["in","on","next to","behind","in front of","under"], de=["in","auf","neben","hinter","vor","unter"];
const stories=[["My name is Ben. I live in a flat. My room is small. There are two books on my desk. My cat is under the bed.","Where does Ben live?","in a flat","How many books are on the desk?","two","Where is the cat?","under the bed"],["I am Mia. My room is blue. There is a guitar next to my bed. My sister has a red bag. We have dinner at six.","What colour is Mia's room?","blue","What is next to the bed?","a guitar","What colour is her sister's bag?","red"],["Tom visits Lily on Friday. There are three chairs in the kitchen. Lily's dog is behind the door. They have tea.","When does Tom visit Lily?","Friday","How many chairs are there?","three","Where is the dog?","behind the door"],["My name is Sam. I have a green skateboard. It is under my desk. There is a clock on the wall. My brother is in the living room.","What colour is the skateboard?","green","Where is the skateboard?","under the desk","Where is Sam's brother?","in the living room"],["Ella lives in a house. Her bedroom is next to the bathroom. There are four pillows on her bed. Her friend comes at four pm.","Where does Ella live?","in a house","How many pillows are there?","four","When does her friend come?","four pm"]];
const root=document.createElement("section");root.className="panel";root.id="december-test";root.style.cssText="margin:1rem 0;padding:1rem;scroll-margin-top:1rem";document.querySelector("main").prepend(root);
root.innerHTML='<h2>English Test No. 2 · 11th December</h2><p>My home / My room · Lernen, Vertiefen und Testen</p><div id="dt-nav" style="display:flex;flex-wrap:wrap;gap:.5rem"></div><div id="dt-work" style="margin-top:1rem"></div>';
const work=root.querySelector("#dt-work"),nav=root.querySelector("#dt-nav");const el=(tag,txt,parent=work)=>{const e=document.createElement(tag);e.textContent=txt;parent.append(e);return e};const btn=(txt,fn,parent=work)=>{const b=el("button",txt,parent);b.type="button";b.style.margin=".25rem";b.onclick=fn;return b};const clear=()=>{work.replaceChildren();if(window.speechSynthesis) speechSynthesis.cancel()};const speak=(s,rate=1)=>{if(!window.speechSynthesis){el("p","Sprachausgabe auf diesem Gerät nicht verfügbar.");return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(s);u.lang="en-GB";u.rate=rate;speechSynthesis.speak(u)};
const norm=s=>s.trim().toLowerCase().replace(/[.!?]$/,"").replace(/\s+/g," ");let wrong=[];try{wrong=JSON.parse(localStorage.getItem("access-december-errors")||"[]")}catch{};function save(q,a){if(!wrong.some(x=>x[0]===q&&x[1]===a))wrong.push([q,a]);try{localStorage.setItem("access-december-errors",JSON.stringify(wrong))}catch{}}
function quiz(items,exam=false){let i=0,score=0;function show(){clear();if(i===items.length){el("h3",score+" / "+items.length+" richtig");btn("Noch einmal",()=>quiz(items,exam));return}const [q,a]=items[i];el("p","Aufgabe "+(i+1)+" / "+items.length);el("h3",q);const input=el("input","");input.setAttribute("aria-label","Deine Antwort");input.autocomplete="off";const f=el("p","");f.setAttribute("role","status");let checked=false;const check=btn("Prüfen",()=>{if(checked||!input.value.trim())return;checked=true;const ok=norm(input.value)===norm(a);if(ok)score++;else save(q,a);f.textContent=exam?"Antwort gespeichert.":ok?"Well done!":"Richtig ist: "+a;input.disabled=true;check.disabled=true;btn("Weiter",()=>{i++;show()})});input.onkeydown=e=>{if(e.key==="Enter")check.click()};}show()}
function grammar(k){clear();el("h3",k);el("p",lessons[k]);groups[k].forEach(([q,a])=>{const d=el("details","");el("summary",q,d);el("p",q.includes("___")?q.replace("___",a):a,d)});btn("Jetzt üben",()=>quiz(groups[k]))}
function room(){clear();el("h3","Where is the cat?");el("p","Wähle eine Position und höre den Satz.");const scene=el("div","");scene.style.cssText="position:relative;width:min(100%,360px);height:210px;background:#dbeafe;border-radius:12px;overflow:hidden;color:#172554";const box=el("div","BOX",scene);box.style.cssText="position:absolute;left:35%;top:38%;width:30%;height:34%;background:#c48a51;border:3px solid #79502e;display:grid;place-items:center";const cat=el("span","🐈",scene);cat.style.cssText="position:absolute;font-size:36px;transition:all .4s";const sentence=el("p","");const coords=[[43,45],[43,15],[72,48],[43,25],[43,65],[43,77]];function move(i){cat.style.left=coords[i][0]+"%";cat.style.top=coords[i][1]+"%";cat.style.zIndex=i===3?"0":"2";box.style.zIndex=i===3?"1":"0";sentence.textContent="The cat is "+places[i]+" the box. – "+de[i];speak("The cat is "+places[i]+" the box.")}places.forEach((p,i)=>btn(p,()=>move(i)));move(0);btn("Präpositionen üben",()=>quiz(places.map((p,i)=>[de[i]+" (Englisch)",p])))}
function story(listen){clear();el("h3",listen?"Listening":"Reading");stories.forEach((s,i)=>btn("Text "+(i+1),()=>{clear();el("h3",(listen?"Listening":"Reading")+" "+(i+1));if(listen){btn("Anhören",()=>speak(s[0]));btn("Langsam",()=>speak(s[0],.75))}else el("p",s[0]);const inputs=[];for(let j=1;j<s.length;j+=2){el("p",s[j]);const inp=el("input","");inp.setAttribute("aria-label",s[j]);inputs.push(inp)}btn("Auswerten",()=>{let points=0;inputs.forEach((inp,k)=>{const a=s[k*2+2];if(norm(inp.value)===norm(a))points++;else save(s[k*2+1],a);});el("p",points+" / 3 richtig. Lösungen: "+[s[2],s[4],s[6]].join(" · "));});const d=el("details","");el("summary","Text zur Kontrolle",d);el("p",s[0],d);btn("Weitere Texte",()=>story(listen))}))}
function writing(){clear();el("h3","My home / My room");el("p","Schreibe 8–10 Sätze über dein Zuhause. Beschreibe Räume, Möbel, Farben und Positionen.");el("p","Satzstarter: I live in ... · My room is ... · There is ... · There are ... · My favourite ...");const t=el("textarea","");t.rows=8;t.style.width="100%";t.setAttribute("aria-label","Dein englischer Text");try{t.value=localStorage.getItem("access-december-writing")||""}catch{}t.oninput=()=>{try{localStorage.setItem("access-december-writing",t.value)}catch{}};const d=el("details","");el("summary","Mustertext und Checkliste",d);el("p","I live in a house. My room is small. There is a bed next to the window. There are two pillows on my bed. My books are on the shelf. There is a lamp on my desk. My cat is under the chair. I like my room.",d);el("p","Prüfe: Satzanfänge groß? I groß? is/are richtig? a/an richtig? Präpositionen passend? Punkte gesetzt?",d)}
function words(){clear();el("h3","Vokabeln und Zahlen");const dir=el("select","");["Deutsch → Englisch","Englisch → Deutsch"].forEach(x=>el("option",x,dir));btn("20 Wörter üben",()=>quiz([...vocab].sort(()=>Math.random()-.5).slice(0,20).map(([en,de])=>dir.selectedIndex?[en,de]:[de,en])));const d=el("details","");el("summary","Alle "+vocab.length+" Lernkarten",d);vocab.forEach(([en,de])=>{const p=el("p",en+" – "+de,d);btn("🔊",()=>speak(en),p);btn("Langsam",()=>speak(en,.75),p)})}
function tests(){clear();el("h3","Fünf Grammatik- und Wortschatztests");el("p","Listening, Reading und freies Schreiben separat trainieren.");for(let i=0;i<5;i++)btn("Test "+(i+1),()=>quiz([...Object.values(groups).flatMap(g=>[g[i%g.length],g[(i+2)%g.length]]),...places.map((p,j)=>[de[j]+" (Englisch)",p]),...vocab.slice(i*20,i*20+10).map(([e,d])=>[d,e])],true))}
Object.keys(groups).forEach(k=>btn(k,()=>grammar(k),nav));btn("Zimmer & Präpositionen",room,nav);btn("Vocabulary",words,nav);btn("Listening",()=>story(true),nav);btn("Reading",()=>story(false),nav);btn("Writing",writing,nav);btn("Tests",tests,nav);btn("Fehler wiederholen",()=>wrong.length?quiz(wrong): (clear(),el("p","Noch keine Fehler gespeichert.")),nav);el("p","Wähle einen Lernbereich. Beginne mit den Erklärungen und übe anschließend selbstständig.");
})();