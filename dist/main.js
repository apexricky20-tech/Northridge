const rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
const nv=document.querySelector("header nav"),mt=document.querySelector(".mt");
mt.onclick=()=>{const o=nv.classList.toggle("open");mt.setAttribute("aria-expanded",o);mt.textContent=o?"Close":"Menu"};
document.getElementById("enq")?.addEventListener("submit",e=>{e.preventDefault();const f=new FormData(e.target);
open(`https://wa.me/254720366779?text=${encodeURIComponent(`Hi Northridge, I'm ${f.get("n")}. Dates: ${f.get("d")||"flexible"}. Guests: ${f.get("g")||"?"}. Room: ${f.get("r")}.`)}`,"_blank")});
document.querySelectorAll(".lb").forEach(el=>el.onclick=()=>{const b=document.querySelector(".lbox");b.innerHTML=el.outerHTML;b.hidden=false;b.onclick=()=>b.hidden=true});
(function(){const c=document.getElementById("embers"),x=c.getContext("2d");let w,h;const n=innerWidth<800?18:36;
const rs=()=>{w=c.width=innerWidth;h=c.height=innerHeight};rs();addEventListener("resize",rs);
const p=[...Array(n)].map(()=>({x:Math.random()*w,y:Math.random()*h,r:Math.random()*1.8+.6,v:Math.random()*.5+.2,d:Math.random()*2}));
if(rm)return;(function f(){x.clearRect(0,0,w,h);for(const a of p){a.y-=a.v;a.x+=Math.sin(a.y/40+a.d)*.3;if(a.y<-5){a.y=h+5;a.x=Math.random()*w}
x.fillStyle=`rgba(232,${87+a.r*30|0},31,${.35+a.r/5})`;x.beginPath();x.arc(a.x,a.y,a.r,0,7);x.fill()}requestAnimationFrame(f)})()})();
if(!rm&&window.gsap){gsap.registerPlugin(ScrollTrigger);
const l=new Lenis();l.on("scroll",ScrollTrigger.update);gsap.ticker.add(t=>l.raf(t*1000));gsap.ticker.lagSmoothing(0);
const v=document.querySelector(".veil");gsap.fromTo(v,{yPercent:-100,y:0},{yPercent:-200,duration:.8,ease:"power3.inOut"});
gsap.from("h1 .sp",{yPercent:110,opacity:0,stagger:.15,duration:1,delay:.4,ease:"power4.out"});
gsap.utils.toArray("[data-r]").forEach(e=>gsap.from(e,{y:40,opacity:0,duration:.9,ease:"power3.out",scrollTrigger:{trigger:e,start:"top 88%"}}));
gsap.utils.toArray("[data-p]").forEach(e=>gsap.to(e,{yPercent:+e.dataset.p,ease:"none",scrollTrigger:{trigger:e.parentElement,scrub:true}}));
const hz=document.querySelector(".hz"),tk=document.querySelector(".track");
if(hz&&tk){hz.style.overflow="hidden";gsap.to(tk,{x:()=>-Math.max(0,tk.scrollWidth-innerWidth),ease:"none",scrollTrigger:{trigger:hz,pin:true,scrub:1,start:"center center",end:()=>"+="+Math.max(0,tk.scrollWidth-innerWidth),invalidateOnRefresh:true}})}
document.querySelectorAll(".mag").forEach(b=>{b.onmousemove=e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.25,y:(e.clientY-r.top-r.height/2)*.25,duration:.3})};b.onmouseleave=()=>gsap.to(b,{x:0,y:0,duration:.5})});
document.addEventListener("click",e=>{const a=e.target.closest("a[href^='/']");if(!a||a.target||e.metaKey)return;e.preventDefault();
gsap.fromTo(v,{yPercent:100},{yPercent:0,duration:.5,ease:"power3.in",onComplete:()=>location.href=a.href})})}

document.querySelectorAll(".arr button").forEach(b=>b.onclick=()=>{const s=document.querySelector(".hs");s.scrollBy({left:b.dataset.d*s.clientWidth*.8,behavior:"smooth"})});
