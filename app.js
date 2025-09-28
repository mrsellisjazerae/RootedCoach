const tabs=document.querySelectorAll('.tab-btn');
const sections=document.querySelectorAll('.tab');
tabs.forEach(btn=>btn.addEventListener('click',()=>{
 tabs.forEach(b=>b.setAttribute('aria-pressed','false'));
 btn.setAttribute('aria-pressed','true');
 sections.forEach(s=>s.classList.remove('active'));
 document.getElementById(btn.dataset.tab).classList.add('active');
}));

const storeKey="rcdata";
function read(){return JSON.parse(localStorage.getItem(storeKey)||'{"entries":[]}');}
function write(d){localStorage.setItem(storeKey,JSON.stringify(d));}

const entryEl=document.getElementById('entry');
const saveBtn=document.getElementById('saveBtn');
const entriesList=document.getElementById('entriesList');
const nudge=document.getElementById('nudge');

const PATTERNS={
 people_pleasing:[/said yes/i,/couldn'?t say no/i],
 perfectionism:[/not good enough/i,/perfect/i],
 avoidance:[/later/i,/avoided/i],
};

const REFRAMES={
 people_pleasing:"Try: 'I can’t this week, thanks for understanding.'",
 perfectionism:"Progress over perfect — 70% is enough.",
 avoidance:"Set a 5-minute timer and start small.",
};

function score(text){
 const s={}; for(const k in PATTERNS){
  s[k]=PATTERNS[k].some(r=>r.test(text))?1:0;
 } return s;
}

saveBtn.onclick=()=>{
 const txt=entryEl.value.trim(); if(!txt)return;
 const data=read();
 const scores=score(txt);
 data.entries.push({text:txt,ts:Date.now(),scores});
 write(data); entryEl.value="";
 render();
};

function render(){
 const data=read();
 entriesList.innerHTML="";
 data.entries.slice().reverse().forEach(e=>{
  const div=document.createElement('div');
  div.style.border="1px solid #ddd";div.style.padding="6px";div.style.margin="4px";div.style.borderRadius="8px";div.innerHTML=e.text;
  entriesList.appendChild(div);
 });
}

entryEl.addEventListener('input',()=>{
 const s=score(entryEl.value);
 const top=Object.entries(s).find(([k,v])=>v===1);
 if(top){ nudge.textContent="Notice: "+REFRAMES[top[0]]; nudge.hidden=false;} else nudge.hidden=true;
});

render();