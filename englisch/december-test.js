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
const norm=s=>s.trim().toLowerCase().replace(/[.!?]$/,"").replace(/[’‘]/g,"\x27").replace(/\s+/g," ");let wrong=[];try{wrong=JSON.parse(localStorage.getItem("access-december-errors")||"[]")}catch{};function save(q,a){if(!wrong.some(x=>x[0]===q&&x[1]===a))wrong.push([q,a]);try{localStorage.setItem("access-december-errors",JSON.stringify(wrong))}catch{}}
function quiz(items,exam=false,strict=false){let i=0,score=0,results=[];function show(){clear();if(i===items.length){el("h3",score+" / "+items.length+" richtig");el("p",Math.round(score/items.length*100)+" % · "+(score===items.length?"Excellent!":"Übe die unsicheren Aufgaben noch einmal."));const missed=results.filter(x=>!x.ok);missed.forEach(x=>{el("p",x.q+" · Deine Antwort: "+(x.given||"—")+" · Lösung: "+x.a)});if(missed.length)btn("Nur Fehler üben",()=>quiz(missed.map(x=>[x.q,x.a]),false,strict));btn("Noch einmal",()=>quiz(items,exam,strict));return}const [q,a]=items[i];el("p","Aufgabe "+(i+1)+" / "+items.length);const progress=el("progress","");progress.max=items.length;progress.value=i;progress.setAttribute("aria-label","Testfortschritt");el("h3",q);const input=el("input","");input.setAttribute("aria-label","Deine Antwort");input.autocomplete="off";input.spellcheck=false;input.style.maxWidth="100%";const f=el("p","");f.setAttribute("role","status");let checked=false;const compare=v=>strict?v.trim().replace(/[’‘]/g,"'").replace(/\\s+/g," "):norm(v);function submit(skip=false){if(checked)return;if(!skip&&!input.value.trim()){f.textContent="Bitte gib eine Antwort ein oder überspringe die Aufgabe.";return}checked=true;const ok=!skip&&compare(input.value)===compare(a);results.push({q,a,given:input.value,ok});if(ok){score++;if(!exam){wrong=wrong.filter(x=>x[0]!==q||x[1]!==a);try{localStorage.setItem("access-december-errors",JSON.stringify(wrong))}catch{}}}else save(q,a);f.textContent=exam?"Antwort gespeichert.":ok?"Well done!": "Richtig ist: "+a;input.disabled=true;check.disabled=true;skipButton.disabled=true;const next=btn("Weiter",()=>{i++;show()});next.focus()}const check=btn("Prüfen",()=>submit());const skipButton=btn("Überspringen",()=>submit(true));if(!exam)btn("Tipp",()=>{f.textContent="Die Lösung beginnt mit: "+a.slice(0,1)+" · "+a.split(" ").length+" Wort/Wörter."});input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();check.click()}};}show()}
function grammar(k){clear();el("h3",k);el("p",lessons[k]);groups[k].forEach(([q,a])=>{const d=el("details","");el("summary",q,d);el("p",q.includes("___")?q.replace("___",a):a,d)});btn("Jetzt üben",()=>quiz(groups[k]))}
function room(){clear();el("h3","Where is the cat?");el("p","Wähle eine Position und höre den Satz.");const scene=el("div","");scene.style.cssText="position:relative;width:min(100%,360px);height:210px;background:#dbeafe;border-radius:12px;overflow:hidden;color:#172554";const box=el("div","BOX",scene);box.style.cssText="position:absolute;left:35%;top:38%;width:30%;height:34%;background:#c48a51;border:3px solid #79502e;display:grid;place-items:center";const cat=el("span","🐈",scene);cat.style.cssText="position:absolute;font-size:36px;transition:all .4s";const sentence=el("p","");const coords=[[43,45],[43,15],[72,48],[43,25],[43,65],[43,77]];function move(i){cat.style.left=coords[i][0]+"%";cat.style.top=coords[i][1]+"%";cat.style.zIndex=i===3?"0":"2";box.style.zIndex=i===3?"1":"0";sentence.textContent="The cat is "+places[i]+" the box. – "+de[i];speak("The cat is "+places[i]+" the box.")}places.forEach((p,i)=>btn(p,()=>move(i)));move(0);btn("Präpositionen üben",()=>quiz(places.map((p,i)=>[de[i]+" (Englisch)",p])))}
function story(listen){clear();el("h3",listen?"Listening":"Reading");stories.forEach((s,i)=>btn("Text "+(i+1),()=>{clear();el("h3",(listen?"Listening":"Reading")+" "+(i+1));if(listen){btn("Anhören",()=>speak(s[0]));btn("Langsam",()=>speak(s[0],.75))}else el("p",s[0]);const inputs=[];for(let j=1;j<s.length;j+=2){el("p",s[j]);const inp=el("input","");inp.setAttribute("aria-label",s[j]);inputs.push(inp)}btn("Auswerten",()=>{let points=0;inputs.forEach((inp,k)=>{const a=s[k*2+2];if(norm(inp.value)===norm(a))points++;else save(s[k*2+1],a);});el("p",points+" / 3 richtig. Lösungen: "+[s[2],s[4],s[6]].join(" · "));});const d=el("details","");el("summary","Text zur Kontrolle",d);el("p",s[0],d);btn("Weitere Texte",()=>story(listen))}))}
function writing(){clear();el("h3","My home / My room");el("p","Schreibe 8–10 Sätze über dein Zuhause. Beschreibe Räume, Möbel, Farben und Positionen.");el("p","Satzstarter: I live in ... · My room is ... · There is ... · There are ... · My favourite ...");const t=el("textarea","");t.rows=8;t.style.width="100%";t.setAttribute("aria-label","Dein englischer Text");try{t.value=localStorage.getItem("access-december-writing")||""}catch{}t.oninput=()=>{try{localStorage.setItem("access-december-writing",t.value)}catch{}};const d=el("details","");el("summary","Mustertext und Checkliste",d);el("p","I live in a house. My room is small. There is a bed next to the window. There are two pillows on my bed. My books are on the shelf. There is a lamp on my desk. My cat is under the chair. I like my room.",d);el("p","Prüfe: Satzanfänge groß? I groß? is/are richtig? a/an richtig? Präpositionen passend? Punkte gesetzt?",d)}
function words(){clear();el("h3","Vokabeln und Zahlen");const dir=el("select","");["Deutsch → Englisch","Englisch → Deutsch"].forEach(x=>el("option",x,dir));btn("20 Wörter üben",()=>quiz([...vocab].sort(()=>Math.random()-.5).slice(0,20).map(([en,de])=>dir.selectedIndex?[en,de]:[de,en])));const d=el("details","");el("summary","Alle "+vocab.length+" Lernkarten",d);vocab.forEach(([en,de])=>{const p=el("p",en+" – "+de,d);btn("🔊",()=>speak(en),p);btn("Langsam",()=>speak(en,.75),p)})}
function tests(){clear();el("h3","Fünf Grammatik- und Wortschatztests");el("p","Listening, Reading und freies Schreiben separat trainieren.");for(let i=0;i<5;i++)btn("Test "+(i+1),()=>quiz([...Object.values(groups).flatMap(g=>[g[i%g.length],g[(i+2)%g.length]]),...places.map((p,j)=>[de[j]+" (Englisch)",p]),...vocab.slice(i*20,i*20+10).map(([e,d])=>[d,e])],true))}
groups["Possessive ’s / s’"]=[["One girl: the ___ bag (girl)","girl's"],["Two girls: the ___ bags (girls)","girls'"],["One dog: the ___ dinner (dog)","dog's"],["Two dogs: the ___ dinner (dogs)","dogs'"],["My ___ room (brother)","brother's"],["My ___ house (parents)","parents'"],["The ___ toys (children)","children's"]];
lessons["Possessive ’s / s’"]="Ein Besitzer: girl + ’s → girl's bag. Mehrere Besitzer mit Plural-s: girls + ’ → girls' bags. Unregelmäßige Mehrzahl ohne s: children's toys. Nicht mit dem Possessivbegleiter her bag verwechseln!";
groups["can / can't"]=[["A fish ___ swim. (+)","can"],["A fish ___ fly. (-)","can't"],["A dog ___ run. (+)","can"],["A cat ___ fly. (-)","can't"],["___ you swim?","can"],["Can you dance? Yes, I ___.","can"],["Can a dog fly? No, it ___.","can't"]];
lessons["can / can't"]="can = können, can't = nicht können. Nach can steht die Grundform ohne to. Auch bei he/she/it bleibt can unverändert. Frage: Can you swim? Kurzantwort: Yes, I can. / No, I can't.";
groups["be: Fragen und Verneinung"]=[["I ___ not tired.","am"],["She ___ not here.","is"],["They ___ not at school.","are"],["___ you at home?","are"],["___ he your brother?","is"],["Are you ready? Yes, I ___.","am"],["Is she here? No, she ___.","isn't"],["They are not (Kurzform)","they aren't"],["She is (Kurzform)","she's"]];
lessons["be: Fragen und Verneinung"]="Fragen: am/is/are vor das Subjekt stellen. Verneinung: not nach am/is/are. Kurzformen: isn't, aren't, I'm not.";
groups["There isn't / aren't"]=[["___ a dog on the bed. (kein Hund)","there isn't"],["___ any books on the shelf. (keine Bücher)","there aren't"],["___ a lamp in the room?","is there"],["___ any chairs in the kitchen?","are there"]];
lessons["There isn't / aren't"]="There isn't + Einzahl; there aren't + Mehrzahl. Bei Fragen und Verneinungen steht häufig any.";
const pageWords={
230:"pet|Haustier;cute|niedlich;scary|gruselig;boring|langweilig;budgie|Wellensittich;cat|Katze;fish|Fisch;guinea pig|Meerschweinchen;parrot|Papagei;rabbit|Kaninchen;rat|Ratte;snake|Schlange;spider|Spinne;under|unter;I don't like|Ich mag nicht;more|mehr;animal|Tier;hobby|Hobby;football|Fußball;run|rennen;music|Musik;swim|schwimmen;dance|tanzen;what|was;What about you?|Und du?;if|wenn;need|brauchen",
231:"at home|zu Hause;everyone|jeder;This is|Das ist;street|Straße;It's called|Es heißt;road|Straße;car|Auto;house|Haus;a lot of|viel;lots of|viele;postman|Briefträger;morning|Morgen;doorbell|Türklingel;bell|Glocke;maybe|vielleicht;dad|Papa;mum|Mama;come|kommen;so|also;you're|du bist;her class|ihre Klasse",
232:"upstairs|oben;downstairs|unten;room|Zimmer;why?|warum?;an hour|eine Stunde;for|für;here|hier;Sorry.|Entschuldigung.;Who?|Wer?;brother|Bruder;sister|Schwester;Yes, I am.|Ja, das bin ich.;See you.|Bis bald.;You're lucky.|Du hast Glück.;sure|sicher;smile|Lächeln;sometimes|manchmal;weird|seltsam;at school|in der Schule;she's|sie ist;they aren't|sie sind nicht;they're|sie sind;divorced|geschieden;parents|Eltern;listen|zuhören;phone|Telefon",
233:"message|Nachricht;free|frei;hang out|abhängen;at my place|bei mir;place|Ort;know|kennen;primary school|Grundschule;again|wieder;Good morning.|Guten Morgen.;parcel|Paket;very big|sehr groß;understand|verstehen;father|Vater;mother|Mutter;useful|nützlich;phrase|Redewendung;grandma|Oma;grandpa|Opa;aunt|Tante;uncle|Onkel;cousin|Cousin;some|einige;English|Englisch;word|Wort;other|andere;language|Sprache"};
function bookPages(){clear();el("h3","Buchseiten gezielt wiederholen");Object.entries(pageWords).sort((a,b)=>Number(a[0])-Number(b[0])).forEach(([page,raw])=>{const pairs=raw.split(";").map(x=>x.split("|"));const d=el("details","");el("summary","Seite "+page,d);pairs.forEach(([e,g])=>{const p=el("p",e+" – "+g,d);btn("Anhören",()=>speak(e),p)});btn("Deutsch → Englisch",()=>quiz(pairs.map(([e,g])=>[g,e])),d);btn("Englisch → Deutsch",()=>quiz(pairs),d)})}
function numbersPractice(){clear();el("h3","Numbers · Seite 42");el("p","Bei Telefonnummern wird 0 häufig als oh gesprochen. Englische Adressen beginnen mit der Hausnummer.");btn("Zahlen schreiben",()=>quiz(vocab.filter(x=>/^\d+$/.test(x[1])).map(([e,g])=>[g,e]).sort(()=>Math.random()-.5).slice(0,20)));btn("Telefonnummer hören",()=>{clear();const n=Array.from({length:7},()=>Math.floor(Math.random()*10));btn("Anhören",()=>speak(n.map(x=>x===0?"oh":nums[x]).join(", "),.8));const input=el("input","");input.setAttribute("aria-label","Telefonnummer");btn("Prüfen",()=>el("p",input.value.replace(/\s/g,"")===n.join("")?"Richtig!":"Lösung: "+n.join("")))});btn("Bingo",()=>{clear();const pool=Array.from({length:50},(_,i)=>i+1).sort(()=>Math.random()-.5);const board=el("div","");board.style.cssText="display:grid;grid-template-columns:repeat(3,1fr);max-width:320px";const called=new Set(),marked=new Set();let idx=0;pool.slice(0,9).forEach(n=>btn(String(n),()=>{if(called.has(n)){marked.add(n);eventSafe(n)}},board));function eventSafe(n){Array.from(board.children).find(b=>b.textContent===String(n)).disabled=true;if(marked.size===9)el("h3","BINGO!")};const draw=btn("Nächste Zahl hören",()=>{if(idx>=pool.length){draw.disabled=true;return}const n=pool[idx++];called.add(n);speak(n<20?nums[n]:tens[Math.floor(n/10)]+(n%10?"-"+nums[n%10]:""))});btn("Letzte Zahl wiederholen",()=>{if(idx)speak(numberWord(pool[idx-1]))})})}

Object.assign(pageWords,{
229:"day|Tag;Monday|Montag;Tuesday|Dienstag;Wednesday|Mittwoch;Thursday|Donnerstag;Friday|Freitag;Saturday|Samstag;Sunday|Sonntag;book|Buch;song|Lied;go|gehen;speak|sprechen;French|Französisch;read|lesen;watch a film|einen Film anschauen;but|aber;board|Tafel;chair|Stuhl;desk|Schreibtisch;exercise book|Schulheft;pencil case|Federmäppchen;pencil|Bleistift;schoolbag|Schultasche;student|Schüler;marker|Textmarker;pen|Stift;rubber|Radiergummi;ruler|Lineal;sharpener|Anspitzer;problem|Problem;world|Welt;cool|cool;big|groß;small|klein;great|großartig;hot|heiß;cold|kalt;Nice to meet you.|Freut mich, dich kennenzulernen.;How old are you?|Wie alt bist du?;Are you ...?|Bist du ...?;Where are you from?|Woher kommst du?;where?|wo?;hometown|Heimatstadt;town|Stadt;Hello.|Hallo.;today|heute;How are you?|Wie geht es dir?;I'm fine, thanks.|Gut, danke.;live|wohnen;can|können;fly|fliegen;a tour of Brighton|ein Rundgang durch Brighton;Germany|Deutschland;Bye.|Tschüss.;garden|Garten;palace|Palast;park|Park;game|Spiel;bag|Tasche",
234:"e.g.|zum Beispiel;help|helfen;help (noun)|Hilfe;when|wenn;learn|lernen;talk to|reden mit;people|Menschen;umbrella|Regenschirm;type|tippen;pronounce|aussprechen;then|dann;hear|hören;say|sagen;question|Frage;answer|Antwort;your favourite book|dein Lieblingsbuch;use|benutzen;or|oder;before|vor;letter|Buchstabe;careful|vorsichtig;conversation|Gespräch;There are|Es gibt (Mehrzahl);There's|Es gibt (Einzahl);its|sein oder ihr;letter (message)|Brief;full stop|Punkt;in English|auf Englisch;in German|auf Deutsch;the first word|das erste Wort;sentence|Satz",
235:"country|Land;missing|fehlend;order|Reihenfolge;step|Schritt;draw|zeichnen;write|schreiben;this classroom|dieses Klassenzimmer;look at|anschauen;look up|nachschlagen;check|überprüfen;get|holen;drink|Getränk;to drink|trinken;Are there any ...?|Gibt es irgendwelche ...?;glass|Glas;kitchen|Küche;be fun|Spaß machen;have fun|Spaß haben;bedroom|Schlafzimmer;quiet|leise;tidy|ordentlich;clothes|Kleidung;on the bed|auf dem Bett;on that chair|auf jenem Stuhl",
236:"bin|Abfalleimer;behind|hinter;in front of|vor;door|Tür;TV|Fernseher;watch TV|fernsehen;guys|Leute;photo|Foto;young|jung;That's me.|Das bin ich.;really|wirklich;next to|neben;dead|tot;guitar|Gitarre;late|spät;compliment|Kompliment;shelf|Regal;shelves|Regale;lamp|Lampe;toilet|Toilette;bath|Bad; bathroom|Badezimmer;armchair|Sessel;cupboard|Schrank;sink|Spülbecken",
237:"living room|Wohnzimmer;sofa|Sofa;table|Tisch;clock|Uhr;window|Fenster;wall|Wand;drawing|Zeichnung;chant|Sprechchor;rule|Regel;describe|beschreiben;area|Gegend;make|herstellen;do|tun;visit|besuchen;culture|Kultur;guest|Gast;easy|einfach;flat|Wohnung;furniture|Möbel;important|wichtig;another|ein anderer;joke|Witz;play|spielen;funny|witzig;You're right.|Du hast Recht.;You're wrong.|Du hast Unrecht.;I can't|Ich kann nicht;play the guitar|Gitarre spielen;amazing|erstaunlich;bad|schlecht;dinner|Abendessen;have breakfast|frühstücken;have lunch|zu Mittag essen;have dinner|zu Abend essen;time|Zeit",
238:"soon|bald;open|offen;to open|öffnen;stay|bleiben;idea|Idee;many|viele;remember|sich erinnern;all|alle;face|Gesicht;friendly|freundlich;my best friend|mein bester Freund;a bit|ein bisschen;mean|gemein;laugh|lachen;false|falsch;true|wahr;line|Zeile;character|Figur;already|bereits;story|Geschichte;kid|Kind;her|ihr;life skills|Lebenskompetenzen;make friends|Freunde finden;ask|fragen;ask a question|eine Frage stellen;Have a go.|Versuch es mal.;high|hoch;put|legen;to|um zu;after|nach;zero|Null",
239:"address|Adresse;player|Spieler;talk|Vortrag;the gist|Hauptinhalt;detail|Einzelheit;partner|Partner;stepsister|Stiefschwester;stepbrother|Stiefbruder;stepmum|Stiefmutter;stepdad|Stiefvater;the main topic|Hauptthema;be good at|gut sein in;first|zuerst;speaker|Sprecher;4 pm|16 Uhr;4 am|4 Uhr morgens"});
function numberWord(n){return n===100?"one hundred":n<20?nums[n]:tens[Math.floor(n/10)]+(n%10?"-"+nums[n%10]:"")}
function arithmetic(){quiz(Array.from({length:15},(_,i)=>{const a=5+i,b=2+i%8;return [a+" + "+b+" (in English)",numberWord(a+b)]}))}
function addresses(){clear();el("h3","English addresses");el("p","Hausnummer zuerst: 24 Green Street.");["24 Green Street","37 School Road","88 Grey Street","60 London Road"].forEach(a=>{btn(a,()=>speak(a))});btn("Adressen schreiben",()=>quiz([["Green Street, Hausnummer 24","24 Green Street"],["School Road, Hausnummer 37","37 School Road"]]))}
function compareRooms(){clear();el("h3","Find eight differences");el("p","Vergleiche die Zimmer. Klicke in Zimmer B auf die acht veränderten Gegenstände.");const names=["cat","lamp","books","bag","ball","poster","pillow","guitar","bed","desk"],a=["🐈","💡","📚","🎒","⚽","🖼️","🟦","🎸","🛏️","🪑"],b=["🐕","🕯️","📕","👜","🏀","🗺️","🟥","🎻","🛏️","🪑"];const found=new Set();const status=el("p","0 / 8");[a,b].forEach((items,k)=>{el("h4","Room "+(k?"B":"A"));const grid=el("div","");grid.style.cssText="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px";items.forEach((v,i)=>{const x=btn(v,()=>{if(!k)return;if(i<8){found.add(i);x.disabled=true;status.textContent=found.size+" / 8 · "+(found.size===8?"Well done!":names[i]+" is different.")}else status.textContent="Try again. "+found.size+" / 8"},grid);x.style.fontSize="clamp(20px,5vw,36px)";x.setAttribute("aria-label",names[i]+" "+v)})});btn("Sätze üben",()=>quiz([["In room A there ___ a cat.","is"],["In room B there ___ a dog.","is"],["There ___ books in room A.","are"]]))}
function animalMotion(){clear();el("h3","What can animals do?");const stage=el("div","");stage.style.cssText="height:100px;display:grid;place-items:center;overflow:hidden";const animal=el("span","🐟",stage);animal.style.fontSize="48px";const msg=el("p","");[["🐟","A fish can swim."],["🐕","A dog can run."],["🦜","A parrot can fly."],["🐈","A cat can't fly."]].forEach(([emoji,sentence])=>btn(sentence,()=>{animal.textContent=emoji;msg.textContent=sentence;if(animal.animate)animal.animate([{transform:"translateX(0)"},{transform:sentence.includes("can't")?"translateX(0)":"translateX(60px)"},{transform:"translateX(0)"}],{duration:900});speak(sentence)}));btn("Üben",()=>quiz(groups["can / can't"]))}
function robotReading(){clear();el("h3","A robot at home");el("p","My name is Ruby. I have a little robot called Pip. It can dance and play music, but it can't swim. Its box is under my desk. My brother likes Pip. We play with it after school.");btn("Fragen beantworten",()=>quiz([["What is the robot's name?","Pip"],["Can Pip swim?","no"],["Where is its box?","under my desk"],["When do they play with Pip?","after school"]]))}
function fullExam(){clear();el("h3","Fünf vollständige Probeklassenarbeiten");el("p","60 Punkte · Notenschlüssel als Übungsvorschlag, nicht offiziell.");for(let i=0;i<5;i++)btn("Probeklassenarbeit "+(i+1),()=>runExam(i))}
function runExam(i){clear();el("h3","Probeklassenarbeit "+(i+1));const entries=[];function question(q,a,p){el("p",q+" ("+p+" P.)");const x=el("input","");x.setAttribute("aria-label",q);entries.push({q,a,p,x})}el("h4","Listening · 10 Punkte");const l=stories[i];btn("Text hören",()=>speak(l[0],.85));for(let j=1;j<l.length;j+=2)question(l[j],l[j+1],j===1?4:3);el("h4","Reading · 10 Punkte");const r=stories[(i+2)%5];el("p",r[0]);for(let j=1;j<r.length;j+=2)question(r[j],r[j+1],j===1?4:3);el("h4","Grammar · 20 Punkte");const gs=Object.values(groups);for(let j=0;j<10;j++){const g=gs[j%gs.length];const [q,a]=g[(i+Math.floor(j/gs.length))%g.length];question(q,a,2)}el("h4","Vocabulary · 10 Punkte");const pairs=Object.values(pageWords).flatMap(v=>v.split(";").map(x=>x.split("|")));for(let j=0;j<10;j++){const [e,g]=pairs[(i*47+j*13)%pairs.length];question(g+" (English)",e,1)}el("h4","Writing · 10 Punkte");el("p",["Describe your bedroom.","Describe your home and family.","Describe your favourite room.","Describe your room and your pet.","Describe your home to a new friend."][i]+" Write 8–10 sentences.");const t=el("textarea","");t.rows=8;t.style.width="100%";t.setAttribute("aria-label","Writing");const rubrics=["Aufgabe erfüllt und 8–10 Sätze","Passender Wortschatz","Grammatik: be, there is/are","Possessivbegleiter und Präpositionen","Rechtschreibung und Satzzeichen"];const finish=btn("Abgeben und Lösungen anzeigen",()=>{if(entries.some(e=>!e.x.value.trim())||!t.value.trim()){el("p","Bitte alle Aufgaben beantworten.");return}finish.disabled=true;let points=0;entries.forEach(e=>{e.x.disabled=true;if(norm(e.x.value)===norm(e.a))points+=e.p;else{save(e.q,e.a);el("p",e.q+" – Lösung: "+e.a)}});t.disabled=true;el("h4","Automatisch: "+points+" / 50");el("p","Bewerte deinen Text pro Kriterium mit 0, 1 oder 2 Punkten.");const selects=rubrics.map(label=>{el("p",label);const x=el("select","");[0,1,2].forEach(n=>el("option",String(n),x));return x});const result=el("p","");btn("Gesamtergebnis",()=>{const total=points+selects.reduce((sum,x)=>sum+Number(x.value),0);const pct=total/60*100;result.textContent=total+"/60 Punkte · Übungsnote "+(pct>=92?1:pct>=81?2:pct>=67?3:pct>=50?4:pct>=30?5:6)})})}
btn("Zimmervergleich",compareRooms,nav);btn("Tiere in Bewegung",animalMotion,nav);btn("Rechnen auf Englisch",arithmetic,nav);btn("Adressen",addresses,nav);btn("Roboter-Lesetext",robotReading,nav);btn("Komplette Probeklassenarbeiten",fullExam,nav);

pageWords[225]="Welcome to Brighton.|Willkommen in Brighton.;My name is Alice.|Ich heiße Alice.;I'm from Brighton.|Ich komme aus Brighton.;I'm eleven years old.|Ich bin elf Jahre alt.;city|Stadt;cities|Städte;in England|in England;my friend|mein Freund;too|auch;by the sea|am Meer;the|der die das;sea|Meer;boy|Junge;girl|Mädchen;beach|Strand;sand|Sand;seagull|Möwe;sky|Himmel;stone|Stein;see|sehen;like|mögen;picture|Bild;think|denken;nice|nett";
pageWords[227]="ball|Ball;balloon|Luftballon;bee|Biene;bike|Fahrrad;dog|Hund;grass|Gras;flower|Blume;sandwich|Sandwich;tree|Baum;something|etwas;blue|blau;No, that's wrong.|Nein, das ist falsch.;Yes, that's right.|Ja, das ist richtig.;now|jetzt;It's your turn.|Du bist dran.;your|dein;spell|buchstabieren;spelling|Rechtschreibung;colour|Farbe;red|rot;yellow|gelb;green|grün;brown|braun;orange|orange;grey|grau;pink|rosa;purple|lila;white|weiß;black|schwarz;find|finden;banana|Banane;have|haben;wrong|falsch;school|Schule;new|neu;at|bei;year|Jahrgang;please|bitte;uniform|Uniform";
pageWords[228]="awesome|großartig;class|Klasse;Let me show you ...|Lass mich dir ... zeigen.;me|mich;show|zeigen;our|unser;classroom|Klassenzimmer;we|wir;family|Familie;families|Familien;Let us sing.|Lasst uns singen.;us|uns;blazer|Sportjacke;tie|Krawatte;thing|Ding;know|wissen;Thanks.|Danke.;with|mit;dot|Punkt;double|Doppel-;sit|sitzen;together|zusammen;Mr Lee|Herr Lee;Mrs Lee|Frau Lee;teach|unterrichten;art|Kunst;history|Geschichte;class teacher|Klassenlehrer;poem|Gedicht";
pageWords[229]="day|Tag;Monday|Montag;Tuesday|Dienstag;Wednesday|Mittwoch;Thursday|Donnerstag;Friday|Freitag;Saturday|Samstag;Sunday|Sonntag;book|Buch;song|Lied;go|gehen;speak|sprechen;French|Französisch;read|lesen;watch a film|einen Film anschauen;but|aber;I don't have ...|Ich habe kein ...;so|so;board|Tafel;chair|Stuhl;desk|Schreibtisch;exercise book|Schulheft;pencil case|Federmäppchen;pencil|Bleistift;schoolbag|Schultasche;student|Schüler;marker|Textmarker;pen|Stift;rubber|Radiergummi;ruler|Lineal;sharpener|Anspitzer;no|kein;problem|Problem;Here you are.|Hier bitte.;Simon says ...|Simon sagt ...;world|Welt;glue stick|Klebestift";
function exactPractice(items){let i=0;function show(){clear();if(i===items.length){el("h3","Well done!");return}const [q,a,why]=items[i];el("h3",q);const x=el("input","");x.setAttribute("aria-label",q);const f=el("p","");btn("Prüfen",()=>{const ok=x.value.trim()===a;f.textContent=(ok?"Richtig!":"Lösung: "+a)+" · "+why;if(!ok)save(q,a)});btn("Weiter",()=>{i++;show()})}show()}
function spellingLab(){exactPractice([["i am from england.","I am from England.","I und Ländernamen groß."],["my birthday is on monday.","My birthday is on Monday.","Satzanfang und Wochentage groß."],["My bag is Blue.","My bag is blue.","Farben klein."],["im eleven.","I'm eleven.","Apostroph ersetzt das fehlende a."],["My sisters name is Mia. (eine Schwester)","My sister's name is Mia.","Genitiv bei einer Besitzerin."],["we speak french.","We speak French.","Sprachen groß."]])}
function familyTree(){clear();el("h3","Family tree · Seite 25");const tree=el("div","");tree.style.cssText="text-align:center;border:1px solid currentColor;border-radius:12px;padding:12px";["Grandparents: Rose + Jack","↓","Their children: Emma and Paul","↓","Emma + Alex → Mia and Leo","Paul + Kim → Ben"].forEach(t=>el("p",t,tree));el("p","Du bist Mia. Wie heißen die Verwandtschaftsbezeichnungen?");btn("Stammbaum üben",()=>quiz([["Rose is my ...","grandma"],["Jack is my ...","grandpa"],["Emma is my ...","mother"],["Alex is my ...","father"],["Paul is my ...","uncle"],["Kim is my ...","aunt"],["Leo is my ...","brother"],["Ben is my ...","cousin"]]));btn("Buchstabensalat",()=>quiz([["retsis","sister"],["rehtaf","father"],["rehtom","mother"],["tuna","aunt"],["celnu","uncle"],["nisuoc","cousin"],["rehtorb","brother"]]))}
function timeline(){clear();el("h3","Story timeline · Seite 49");el("p","On Saturday at 7 pm, Max opens a parcel. At 8 pm he puts his robot on the desk. On Sunday at 9 am the robot starts to talk. At 10 am they play together.");const events=["The robot talks.","Max opens a parcel.","They play together.","Max puts the robot on the desk."];const order=[1,3,0,2];let i=0;const status=el("p","Choose the first event.");events.forEach((v,j)=>{const b=btn(v,()=>{if(j===order[i]){b.disabled=true;i++;status.textContent=i===4?"Well done!":i+" / 4 · Choose the next event."}else status.textContent="Try again. Read the times carefully."})});btn("am / pm üben",()=>quiz([["7 pm (24-hour time)","19:00"],["9 am (24-hour time)","09:00"],["10 pm (24-hour time)","22:00"]]))}
function gistLab(){clear();el("h3","Listening for gist and detail · Seite 43");el("p","Beim ersten Hören: Worum geht es? Beim zweiten Hören: Namen, Zahlen und Einzelheiten notieren.");const talks=[["Hello, I'm Zoe. I live with my mum and my brother. His name is Finn. He is twelve. My grandma lives next door.","family","Finn","twelve"],["My name is Leo. I have a small bedroom. There are two windows and a blue desk. My cat sleeps on my bed.","home","two","blue"],["I'm Eva. I like music. I can play the guitar. My friend Tom can sing. We practise on Friday.","hobbies","Tom","Friday"]];talks.forEach((t,i)=>btn("Talk "+(i+1),()=>{clear();btn("Anhören",()=>speak(t[0]));btn("Langsam anhören",()=>speak(t[0],.75));const qs=["Main topic: family, home or hobbies?",["Brother's name?","How many windows?","Friend's name?"][i],["Brother's age?","Desk colour?","Which day?"][i]];const xs=qs.map(q=>{el("p",q);const x=el("input","");x.setAttribute("aria-label",q);return x});const f=el("p","");btn("Auswerten",()=>{f.textContent=xs.filter((x,j)=>norm(x.value)===norm(t[j+1])).length+"/3 · "+t.slice(1).join(" · ")});const d=el("details","");el("summary","Hörtext zur Kontrolle",d);el("p",t[0],d)}))}

function unit1Extra(){clear();el("h3","Unit 1 · At home with friends");const sections=[
["Personal pronouns & be · 27–28","I am, you/we/they are, he/she/it is. Verneinung mit not. Bei Fragen steht das Verb vor dem Subjekt. Positive Kurzantworten nicht verkürzen: Yes, I am.",[["My brothers → personal pronoun","they"],["A flower → personal pronoun","it"],["I am → short form","I'm"],["She is → short form","She's"],["They are → short form","They're"],["He is not → short form","He isn't"],["We are not → short form","We aren't"],["Are you ready? (yes)","Yes, I am."],["Is she at home? (no)","No, she isn't."],["your / Is / room / big / ?","Is your room big?"],["your / What / hobby / is / ?","What is your hobby?"],["Where ___ your friends?","are"]]],
["Writing sentences · 30","Aussagesatz: Subjekt + Verb + Ergänzung. Satzanfänge, I, Eigennamen und Wochentage groß. Apostroph bei Kurzformen.",[["werehappyfriends","We're happy friends."],["shesinherroom","She's in her room."],["theyarenotathome","They are not at home."],["my / is / blue / bag","My bag is blue."],["i / one / have / brother","I have one brother."],["my friend lives in england","My friend lives in England."],["we meet on friday","We meet on Friday."]]],
["Can / can't · 38–39","can + Grundform ohne to. Für alle Personen gleich. Frage: Can you swim? Kurzantwort: Yes, I can. / No, I can't.",[["Ich kann schwimmen.","I can swim."],["Sie kann nicht singen.","She can't sing."],["Kann er Gitarre spielen?","Can he play the guitar?"],["Can they dance? (yes)","Yes, they can."],["Can you draw? (no)","No, I can't."],["He can ___ (play/plays)","play"]]],
["My street & Homes in Britain · 22, 36","Beschreibe eine Straße mit There is/are, Farben und Adjektiven. In Brighton gibt es unterschiedliche Haustypen.",[["Straße","street"],["Häuser","houses"],["Wohnung","flat"],["Es gibt viele Autos.","There are a lot of cars."],["Die Häuser sind weiß.","The houses are white."],["Ich sehe einen Garten.","I can see a garden."]]],
["Compliments & friendship · 37, 39","Bei einem Besuch kannst du etwas Nettes über das Zuhause sagen. Friendly = freundlich, mean = gemein.",[["freundlich","friendly"],["lustig","funny"],["gemein","mean"],["ruhig","quiet"],["seltsam","weird"],["Was für ein schönes Zimmer!","What a nice room!"],["Ich mag dein Sofa wirklich.","I really like your sofa."],["Du hast Glück!","You're lucky!"]]]
];sections.forEach(([title,rule,items])=>btn(title,()=>{clear();el("h3",title);el("p",rule);btn("Üben",()=>quiz(items,false,title.startsWith("Writing")));btn("Zurück",unit1Extra)}));btn("Reading · 32, 38–39",()=>{clear();el("h3","Read and find evidence");el("p","On Friday, Emma visits her friend Leo. There are two glasses in the kitchen. Leo can play the guitar, but Emma can't. Her dad sends her a message at five. She must go home. Leo is friendly and walks with her.");btn("True or false",()=>quiz([["Emma visits Leo on Monday.","false"],["There are two glasses in the kitchen.","true"],["Emma can play the guitar.","false"],["Her dad sends a message.","true"],["Leo is friendly.","true"]]));btn("Zurück",unit1Extra)});btn("Rooms & furniture · 33",()=>{clear();el("h3","Explore the house");const rooms=[["bedroom","bed, wardrobe, desk"],["bathroom","bath, toilet, shower"],["living room","sofa, armchair, lamp"],["kitchen","fridge, sink, cupboard"],["dining room","table, chairs"],["hall","door, stairs"]];const grid=el("div","");grid.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(125px,1fr));gap:8px";const info=el("p","Choose a room.");rooms.forEach(([name,objects])=>{const b=btn(name,()=>{info.textContent=name+": "+objects;speak(name+". "+objects)},grid);b.style.minHeight="64px"});btn("Möbel zuordnen",()=>quiz([["Kühlschrank","fridge"],["Kleiderschrank","wardrobe"],["Esszimmer","dining room"],["Sessel","armchair"],["Dusche","shower"],["Flur","hall"],["Regal","shelf"]]));btn("Zurück",unit1Extra)});}
function guidedBe(){clear();el("h3","Satzbau-Labor · to be");el("p","Wähle ein Subjekt und beobachte, wie sich das Verb verändert.");const subjects=["I","You","He","She","It","We","They"];const verbs=["am","are","is","is","is","are","are"];let n=0,mode=0;const controls=el("div","");const modes=el("div","");const display=el("div","");display.style.cssText="display:flex;flex-wrap:wrap;gap:8px;margin:16px 0";function render(){display.replaceChildren();const parts=mode===2?[verbs[n][0].toUpperCase()+verbs[n].slice(1),subjects[n]==="I"?"I":subjects[n].toLowerCase(),"happy?"]:mode===1?[subjects[n],verbs[n],"not","happy."]:[subjects[n],verbs[n],"happy."];parts.forEach((v,i)=>{const x=el("span",v,display);x.style.cssText="padding:12px;border:2px solid currentColor;border-radius:8px;font-size:1.2rem";x.style.fontWeight=i=== (mode===2?0:1)?"bold":"normal";if(display.animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches)x.animate([{opacity:.4,transform:"translateY(6px)"},{opacity:1,transform:"translateY(0)"}],{duration:220})});}subjects.forEach((v,i)=>btn(v,()=>{n=i;render()},controls));["Aussage","Verneinung","Frage"].forEach((v,i)=>btn(v,()=>{mode=i;render()},modes));render();btn("Anhören",()=>speak(Array.from(display.children).map(x=>x.textContent).join(" ")));btn("Einfach",()=>quiz([["I ___ happy.","am"],["She ___ happy.","is"],["They ___ happy.","are"]]));btn("Fortgeschritten",()=>quiz(groups["be: Fragen und Verneinung"]));btn("Satzbau",()=>quiz([["happy / am / I","I am happy."],["he / not / is / here","He is not here."],["they / Are / friends / ?","Are they friends?"]],false,true))}

function visualWorld(){
clear();el("h3","My home · Bildlabor");el("p","Entdecke die Räume. Tippe auf die Möbel, höre das Wort und lerne einen Beispielsatz.");
const art={bed:'<rect x="8" y="38" width="104" height="32" rx="6" fill="#739ad0"/><rect x="10" y="28" width="32" height="20" rx="6" fill="#fff"/><path d="M8 20V84M112 65V84" stroke="#805438" stroke-width="7"/>',wardrobe:'<rect x="30" y="8" width="60" height="76" rx="3" fill="#b88755"/><path d="M60 10V84" stroke="#704725" stroke-width="2"/><circle cx="54" cy="48" r="3"/><circle cx="66" cy="48" r="3"/>',desk:'<path d="M10 40H110V50H10ZM18 50V85M102 50V85" stroke="#8b603d" stroke-width="8" fill="#c99a64"/><rect x="44" y="25" width="35" height="14" fill="#6589b5"/>',sofa:'<rect x="12" y="22" width="96" height="48" rx="16" fill="#78a88a"/><rect x="8" y="45" width="104" height="30" rx="9" fill="#54896b"/><path d="M20 75V84M100 75V84" stroke="#714b36" stroke-width="6"/>',lamp:'<path d="M60 40V82M40 82H80" stroke="#64748b" stroke-width="5"/><path d="M40 10H80L93 42H27Z" fill="#f3c65c"/>',table:'<ellipse cx="60" cy="30" rx="49" ry="15" fill="#c48b57"/><path d="M25 40V83M95 40V83" stroke="#805438" stroke-width="7"/>',chair:'<rect x="35" y="10" width="50" height="38" rx="5" fill="#b88755"/><path d="M35 45V85M85 45V85M35 55H85" stroke="#805438" stroke-width="7"/>',fridge:'<rect x="32" y="6" width="56" height="80" rx="6" fill="#cbd5e1" stroke="#64748b"/><path d="M32 35H88M40 17V28M40 44V62" stroke="#64748b" stroke-width="3"/>',sink:'<rect x="10" y="42" width="100" height="40" rx="4" fill="#b88755"/><ellipse cx="60" cy="42" rx="35" ry="13" fill="#b9dbe5"/><path d="M60 39V20Q60 8 73 18" fill="none" stroke="#64748b" stroke-width="5"/>',cupboard:'<rect x="12" y="18" width="96" height="62" rx="4" fill="#d3ad78"/><path d="M60 18V80" stroke="#805438" stroke-width="3"/><circle cx="52" cy="50" r="3"/><circle cx="68" cy="50" r="3"/>',bath:'<rect x="8" y="36" width="104" height="43" rx="19" fill="#dbeafe" stroke="#64748b"/><path d="M22 38V19H38" stroke="#64748b" stroke-width="5" fill="none"/>',toilet:'<rect x="30" y="12" width="30" height="40" rx="5" fill="#e2e8f0"/><ellipse cx="65" cy="53" rx="30" ry="17" fill="#f8fafc" stroke="#64748b"/><path d="M50 65L45 82H83L78 65" fill="#cbd5e1"/>',shower:'<rect x="28" y="8" width="65" height="78" rx="3" fill="#c4e5ef" stroke="#64748b"/><path d="M38 40V18H63" stroke="#64748b" stroke-width="4" fill="none"/><path d="M58 25L50 40M65 25L65 43M72 25L80 40" stroke="#3b82f6" stroke-width="2"/>',door:'<rect x="34" y="5" width="52" height="80" fill="#a87548"/><circle cx="76" cy="48" r="4" fill="#facc15"/>',stairs:'<path d="M8 80H30V62H50V44H70V26H90V8H112V85H8Z" fill="#b88755" stroke="#805438" stroke-width="2"/>',shelf:'<rect x="15" y="8" width="90" height="78" fill="#b88755"/><path d="M20 43H100M20 75H100" stroke="#704725" stroke-width="5"/><path d="M28 15V40M38 18V40M49 13V40M65 48V72M78 50V72" stroke="#426da8" stroke-width="8"/>'};
const rooms=[["bedroom","Schlafzimmer",["bed","Bett","wardrobe","Kleiderschrank","desk","Schreibtisch"]],["bathroom","Badezimmer",["bath","Badewanne","toilet","Toilette","shower","Dusche"]],["living room","Wohnzimmer",["sofa","Sofa","lamp","Lampe","shelf","Regal"]],["kitchen","Küche",["fridge","Kühlschrank","sink","Spülbecken","cupboard","Schrank"]],["dining room","Esszimmer",["table","Tisch","chair","Stuhl"]],["hall","Flur",["door","Tür","stairs","Treppe"]]];
const grid=el("div","");grid.style.cssText="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:12px";const status=el("p","Wähle ein Möbelstück.");status.setAttribute("role","status");let seen=new Set();const count=el("p","0 / 16 entdeckt");const all=[];rooms.forEach(([name,de,items])=>{const panel=el("section","",grid);panel.style.cssText="border:2px solid #7893a8;border-radius:12px;padding:8px";btn(name+" · "+de,()=>speak(name),panel);const row=el("div","",panel);row.style.cssText="display:flex;flex-wrap:wrap;gap:4px";for(let i=0;i<items.length;i+=2){const en=items[i],ger=items[i+1];all.push([ger,en]);const b=btn("",()=>{seen.add(en);count.textContent=seen.size+" / "+all.length+" entdeckt";const sentence=en==="stairs"?"There are stairs in the hall.":"There is a "+en+" in the "+name+".";status.textContent=en+" – "+ger+" · "+sentence;speak(en+". "+sentence);if(b.animate&&!matchMedia("(prefers-reduced-motion: reduce)").matches)b.animate([{transform:"scale(.92)"},{transform:"scale(1)"}],{duration:250})},row);b.style.cssText="flex:1 1 60px;min-width:60px;padding:4px";b.setAttribute("aria-label",en+" anhören");const img=el("img","",b);img.alt=en;img.style.cssText="width:100%;max-width:100px;display:block;margin:auto";img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 90">'+art[en]+'</svg>');el("span",en,b)}});btn("Alle Möbel üben",()=>quiz(all));}
function sentenceBuilder(){clear();el("h3","Sentence builder");const tasks=["There is a cat under the table.","There are two books on the shelf.","Can you play the guitar?","She is not at home.","My favourite colour is blue.","Are they your friends?","I can see a big house.","We meet on Monday.","He can't swim.","I really like your room."];let i=0,score=0;function next(){clear();if(i===tasks.length){el("h3",score+" / "+tasks.length+" richtig");btn("Erneut spielen",sentenceBuilder);return}const target=tasks[i],tokens=target.split(" ");const pool=tokens.map((v,j)=>({v,j}));for(let j=pool.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[pool[j],pool[k]]=[pool[k],pool[j]]}let chosen=[];el("p","Satz "+(i+1)+" / "+tasks.length+" · Tippe die Wörter in der richtigen Reihenfolge an.");const out=el("div","");out.style.cssText="min-height:60px;border:2px dashed currentColor;border-radius:10px;padding:8px";const bank=el("div","");const feedback=el("p","");feedback.setAttribute("role","status");let done=false;function render(){out.replaceChildren();bank.replaceChildren();chosen.forEach(x=>btn(x.v,()=>{if(!done){chosen=chosen.filter(y=>y.j!==x.j);render()}},out));pool.filter(x=>!chosen.some(y=>y.j===x.j)).forEach(x=>btn(x.v,()=>{if(!done){chosen.push(x);render()}},bank))}render();btn("Tipp",()=>{if(!done)feedback.textContent="Der Satz beginnt mit "+tokens[0]});btn("Prüfen",()=>{if(done)return;if(chosen.length!==tokens.length){feedback.textContent="Verwende alle Wörter.";return}done=true;const ok=chosen.map(x=>x.v).join(" ")===target;if(ok)score++;else save("Satzbau: "+pool.map(x=>x.v).join(" / "),target);feedback.textContent=ok?"Excellent!":target;speak(target);btn("Weiter",()=>{i++;next()})})}next()}
btn("Bildlabor · My home",visualWorld,nav);btn("Sentence builder · Wortspiel",sentenceBuilder,nav);
btn("Satzbau-Labor · interaktiv",guidedBe,nav);
btn("Unit 1 · Buchseiten 22–39",unit1Extra,nav);
btn("Family tree",familyTree,nav);btn("Spelling & punctuation",spellingLab,nav);btn("Listening: gist & detail",gistLab,nav);btn("Story timeline",timeline,nav);
btn("Buchwortschatz S. 225, 227–239",bookPages,nav);btn("Zahlen, Telefon & Bingo",numbersPractice,nav);
Object.keys(groups).forEach(k=>btn(k,()=>grammar(k),nav));btn("Zimmer & Präpositionen",room,nav);btn("Vocabulary",words,nav);btn("Listening",()=>story(true),nav);btn("Reading",()=>story(false),nav);btn("Writing",writing,nav);btn("Tests",tests,nav);btn("Fehler wiederholen",()=>wrong.length?quiz(wrong): (clear(),el("p","Noch keine Fehler gespeichert.")),nav);el("p","Wähle einen Lernbereich. Beginne mit den Erklärungen und übe anschließend selbstständig.");
})();