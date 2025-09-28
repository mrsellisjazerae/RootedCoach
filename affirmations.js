const AFFS=["I am peaceful and whole.","I am proof enough of who I am and what I deserve.","I am safe and surrounded by love and support."];
const affirmEl=document.getElementById('affirmation');
function showAffirm(){affirmEl.textContent=AFFS[Math.floor(Math.random()*AFFS.length)];sparkles();}
document.getElementById('newAffirm').onclick=showAffirm;showAffirm();
function sparkles(){const c=document.getElementById('sparkleCanvas');c.width=window.innerWidth;c.height=window.innerHeight;const ctx=c.getContext('2d');for(let i=0;i<20;i++){setTimeout(()=>{const x=Math.random()*c.width;const y=Math.random()*c.height;ctx.fillStyle='gold';ctx.beginPath();ctx.arc(x,y,Math.random()*3+1,0,2*Math.PI);ctx.fill();},i*50);}setTimeout(()=>ctx.clearRect(0,0,c.width,c.height),1500);}