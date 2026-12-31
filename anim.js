// SayLess motion layer — patterns adapted from 21ar/open-ui examples:
// Captions create sheet (1179661504): bottom sheet rises, backdrop dims, focus returns.
// Speechify speed slider (1284835893): live preview follows input, commit on release.
// Roman's rules win: black/white, sharp corners, smooth never-blinking indicators.
(function(){
"use strict";
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
const $=id=>document.getElementById(id);
// Waveform: 48 bars under panels, driven by VAD level while recording, idle breathing otherwise
const wave=document.createElement("div");wave.id="wave";wave.setAttribute("aria-hidden","true");
const bars=[];
for(let i=0;i<48;i++){const b=document.createElement("i");b.style.setProperty("--d",(i%12)*0.07+"s");wave.appendChild(b);bars.push(b);}
const panels=document.querySelector(".panels");
if(panels)panels.after(wave);
let level=0,target=0;
const vadfill=$("vadfill");
if(vadfill)new MutationObserver(()=>{target=parseFloat(vadfill.style.width)||0;}).observe(vadfill,{attributes:true,attributeFilter:["style"]});
function tick(){
  level+=(target-level)*0.18;
  const mic=$("mic"),rec=mic&&mic.classList.contains("on");
  const t=performance.now()/1000;
  bars.forEach((b,i)=>{
    const idle=0.12+0.10*Math.sin(t*1.6+i*0.55);
    const live=Math.min(1,level/55)*(0.35+0.65*Math.abs(Math.sin(i*1.7+t*7)));
    const v=rec?Math.max(idle,live):idle*0.7;
    b.style.transform="scaleY("+Math.max(0.06,v).toFixed(3)+")";
  });
  if(!reduced)requestAnimationFrame(tick);
}
if(reduced){bars.forEach(b=>b.style.transform="scaleY(.18)");}
else requestAnimationFrame(tick);
// Sliding selector underline for chip rows
document.querySelectorAll(".chips").forEach(row=>{
  row.style.position="relative";
  const ind=document.createElement("span");ind.className="chip-ind";row.appendChild(ind);
  const move=()=>{
    const a=row.querySelector(".active");
    if(!a){ind.style.opacity="0";return;}
    ind.style.opacity="1";
    ind.style.width=a.offsetWidth+"px";
    ind.style.transform="translateX("+a.offsetLeft+"px)";
    ind.style.top=(a.offsetTop+a.offsetHeight-4)+"px";
  };
  new MutationObserver(move).observe(row,{attributes:true,subtree:true,attributeFilter:["class"]});
  addEventListener("resize",move);requestAnimationFrame(move);setTimeout(move,400);
});
// Bottom-sheet behaviour for privacy bar
["privacy"].forEach(id=>{
  const el=$(id);if(!el)return;
  new MutationObserver(()=>{
    if(!el.hidden){el.classList.remove("sheet-in");void el.offsetWidth;el.classList.add("sheet-in");}
  }).observe(el,{attributes:true,attributeFilter:["hidden"]});
});
// Word reveal: newly committed words fade/rise once
const out=$("out");
if(out&&!reduced){
  let seen=new WeakSet();
  new MutationObserver(()=>{
    out.querySelectorAll(".w").forEach(w=>{
      if(!seen.has(w)){seen.add(w);w.classList.add("w-in");}
    });
  }).observe(out,{childList:true,subtree:true});
}
// Translation reveal
const corr=$("corrected");
if(corr&&!reduced){
  new MutationObserver(()=>{
    if(corr.textContent.trim()&&!corr.querySelector(".empty")){
      corr.classList.remove("reveal");void corr.offsetWidth;corr.classList.add("reveal");
    }
  }).observe(corr,{childList:true});
}
// Swap spin
const swap=$("swap");
if(swap)swap.addEventListener("click",()=>{
  if(reduced)return;
  swap.classList.remove("spin");void swap.offsetWidth;swap.classList.add("spin");
});
// Scroll reveal for lower sections
if(!reduced&&"IntersectionObserver" in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{
    if(e.isIntersecting){e.target.classList.add("shown");io.unobserve(e.target);}
  }),{threshold:0.12});
  document.querySelectorAll(".exports,.donate-strip,.history,.help-strip,#ai").forEach(el=>{
    el.classList.add("scroll-reveal");io.observe(el);
  });
}
document.body.classList.add("anim-ready");
})();
