const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const artifacts = [
 {title:"The almost-summer",category:"MEMORY",description:"A season you remember, but never lived. It smells like warm pavement after rain and sounds like a song from a passing car. Some say it belongs to a childhood that happened in a parallel life.",note:"FOUND IN THE SPACE BETWEEN TWO THOUGHTS.",visual:"visual-memory"},
 {title:"A planet for the lost",category:"COSMOS",description:"It only appears when you stop looking. Its oceans are made of forgotten directions, and its smallest moon is said to contain every goodbye that was never spoken.",note:"DISTANCE: ONE UNMADE DECISION.",visual:"visual-cosmos"},
 {title:"The flower that listens",category:"NATURE",description:"This botanical anomaly blooms in the presence of a secret. It closes its petals when the truth is spoken aloud, but glows softly when someone chooses silence.",note:"PLEASE DO NOT TELL IT YOUR NAME.",visual:"visual-nature"},
 {title:"Moon, in lowercase",category:"COSMOS",description:"A quieter version of the night sky. This lunar fragment reflects not light, but the things you wish you had said. Look closely and you may see a familiar silhouette.",note:"LUMINOSITY: A LITTLE LESS THAN ENOUGH.",visual:"visual-moon"},
 {title:"An ocean in a teacup",category:"NATURE",description:"Somewhere, a tide is waiting for you. A whole weather system fits inside this small vessel. The waves are strongest when you think of home.",note:"HANDLE WITH BOTH HANDS.",visual:"visual-water"},
 {title:"The door at 3:17",category:"MEMORY",description:"It opens onto the place you left behind. No key has ever been found. The door appears at 3:17 in the morning, but only to people who are awake for no particular reason.",note:"THRESHOLD / DO NOT KNOCK.",visual:"visual-door"}
];
const whispers = [
 "You are allowed to begin again, even here.",
 "Somewhere, a version of you is very proud.",
 "The things you notice are part of your universe.",
 "Not every beautiful thing needs to last.",
 "A small detour is still a kind of arrival.",
 "You have been someone's favourite constellation."
];
let activeArtifact = 0;
let toastTimer;
function toast(message){const t=$("#toast");t.textContent=message;t.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>t.classList.remove("show"),2300)}
function visualMarkup(cls){return `<div class="art-visual ${cls}">${({ "visual-memory":'<div class="glass-frame"><div class="floating-photo"></div></div>',"visual-cosmos":'<div class="planet planet-one"></div><div class="planet-ring"></div>',"visual-nature":'<div class="flower"><i></i><i></i><i></i><i></i><i></i><b></b></div>',"visual-moon":'<div class="moon"></div><div class="moon-shadow"></div>',"visual-water":'<div class="water-drop"></div><div class="water-ripple"></div>',"visual-door":'<div class="door-frame"><div class="door-light"></div></div>'})[cls]}</div>`}
function openArtifact(index){
 activeArtifact=index;const a=artifacts[index];$("#modalIndex").textContent=`ARTIFACT / 0${index+1} — ${a.category}`;$("#modalTitle").textContent=a.title;$("#modalDescription").textContent=a.description;$("#modalNote").textContent=a.note;$("#modalArt").innerHTML=visualMarkup(a.visual);
 const saved=JSON.parse(localStorage.getItem("afterglow:saved")||"[]");$("#saveArtifact").classList.toggle("saved",saved.includes(index));$("#saveArtifact").textContent=saved.includes(index)?"♥ SAVED TO YOUR CABINET":"♡ SAVE TO MY CABINET";
 $("#artModal").classList.add("open");$("#artModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
function closeModal(){$("#artModal").classList.remove("open");$("#artModal").setAttribute("aria-hidden","true");document.body.style.overflow=""}
window.addEventListener("load",()=>setTimeout(()=>$("#intro").classList.add("done"),1250));
$("#enterButton").addEventListener("click",()=>$("#collection").scrollIntoView({behavior:"smooth"}));
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("light");toast(document.body.classList.contains("light")?"DAYLIGHT, FOR A MOMENT.":"BACK TO THE BLUE HOUR.")});
$$(".filter").forEach(btn=>btn.addEventListener("click",()=>{$$(".filter").forEach(b=>b.classList.remove("active"));btn.classList.add("active");const f=btn.dataset.filter;$$(".art-card").forEach(card=>card.classList.toggle("hidden",f!=="all"&&card.dataset.category!==f))}));
$$(".art-card").forEach(card=>card.addEventListener("click",()=>openArtifact(Number(card.dataset.art))));
$$("[data-close]").forEach(el=>el.addEventListener("click",closeModal));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();if(e.key==="ArrowRight"&&$("#artModal").classList.contains("open"))openArtifact((activeArtifact+1)%artifacts.length);if(e.key==="ArrowLeft"&&$("#artModal").classList.contains("open"))openArtifact((activeArtifact+artifacts.length-1)%artifacts.length)});
$("#saveArtifact").addEventListener("click",()=>{let saved=JSON.parse(localStorage.getItem("afterglow:saved")||"[]");saved=saved.includes(activeArtifact)?saved.filter(x=>x!==activeArtifact):[...saved,activeArtifact];localStorage.setItem("afterglow:saved",JSON.stringify(saved));const yes=saved.includes(activeArtifact);$("#saveArtifact").classList.toggle("saved",yes);$("#saveArtifact").textContent=yes?"♥ SAVED TO YOUR CABINET":"♡ SAVE TO MY CABINET";toast(yes?"ARTIFACT PLACED IN YOUR CABINET.":"ARTIFACT RELEASED.")});
$("#whisperButton").addEventListener("click",()=>{const w=whispers[Math.floor(Math.random()*whispers.length)];$("#whisper").textContent=`“${w}”`;$("#whisper").animate([{opacity:0,transform:"translateY(8px)"},{opacity:1,transform:"translateY(0)"}],{duration:500})});
const traceInput=$("#traceInput");traceInput.addEventListener("input",()=>$("#charCount").textContent=`${traceInput.value.length} / 120`);
function renderTraces(){const list=JSON.parse(localStorage.getItem("afterglow:traces")||"[]");$("#traceList").innerHTML=list.slice(0,4).map(x=>`<div class="trace-item">${escapeHTML(x.text)}<small>${escapeHTML(x.date)}</small></div>`).join("")||'<p class="trace-item">The wall is waiting for its first visitor.</p>'}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
$("#traceForm").addEventListener("submit",e=>{e.preventDefault();const value=traceInput.value.trim();if(!value)return;const list=JSON.parse(localStorage.getItem("afterglow:traces")||"[]");list.unshift({text:value,date:new Date().toLocaleDateString(undefined,{month:"short",day:"numeric",year:"numeric"})});localStorage.setItem("afterglow:traces",JSON.stringify(list.slice(0,20)));traceInput.value="";$("#charCount").textContent="0 / 120";renderTraces();toast("YOUR TRACE IS NOW PART OF THE MUSEUM.")});
$("#randomButton").addEventListener("click",()=>{const targets=["#collection","#about","#trace"];const target=targets[Math.floor(Math.random()*targets.length)];$(target).scrollIntoView({behavior:"smooth"});toast("THE MUSEUM CHOSE FOR YOU.")});
renderTraces();
let lastMove=0;document.addEventListener("pointermove",e=>{const now=Date.now();if(now-lastMove<24)return;lastMove=now;const g=$(".cursor-glow");g.style.left=e.clientX+"px";g.style.top=e.clientY+"px"});
// The hidden sequence unlocks a tiny curator's note.
let sequence=[];const secret=["a","f","t","e","r"];
document.addEventListener("keydown",e=>{if(e.key.length!==1)return;sequence.push(e.key.toLowerCase());sequence=sequence.slice(-5);if(sequence.join("")===secret.join("")){toast("CURATOR'S NOTE: YOU WERE ALWAYS THE EXHIBIT.");$("#whisper").textContent="“The museum was never the building. It was the way you looked at things.”";$("#interlude").scrollIntoView?.({behavior:"smooth"});}});
