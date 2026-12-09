const query = new URLSearchParams(location.search);
const guest = (query.get("to") || "").trim().slice(0, 100);
const guestNode = document.getElementById("guestCover");
if (guestNode) guestNode.textContent = guest || "Tamu Undangan";

document.getElementById("openInvite")?.addEventListener("click", () => {
  const cover = document.getElementById("cover");
  const invitation = document.getElementById("invitation");
  cover?.classList.add("cover-away");
  window.setTimeout(() => {
    if (cover) cover.style.display = "none";
    invitation?.classList.remove("hidden");
    window.scrollTo({top:0,behavior:"smooth"});
  }, 420);
});

const weddingTime = new Date("2026-12-21T08:00:00+07:00").getTime();
function tick(){
  const left = Math.max(0, weddingTime - Date.now());
  const values = {
    days: Math.floor(left/86400000),
    hours: Math.floor((left%86400000)/3600000),
    minutes: Math.floor((left%3600000)/60000),
    seconds: Math.floor((left%60000)/1000)
  };
  Object.entries(values).forEach(([key,val])=>{
    const node=document.getElementById(key);
    if(node) node.textContent=String(val).padStart(2,"0");
  });
}
tick(); setInterval(tick,1000);

let audio=null, playing=false;
document.getElementById("musicToggle")?.addEventListener("click",async()=>{
  const label=document.querySelector("#musicToggle small");
  if(!audio){audio=new Audio("/music.mp3");audio.loop=true;audio.volume=.45;}
  try{
    if(playing){audio.pause();playing=false;}
    else{await audio.play();playing=true;}
    if(label) label.textContent=playing?"Musik: ON":"Musik: OFF";
  }catch(e){if(label)label.textContent="Musik tidak tersedia";}
});

const share=document.getElementById("waShare");
if(share){
  const personalized=new URL(location.href);
  if(guest) personalized.searchParams.set("to",guest);
  const text=`Undangan Pernikahan Rozikin & Reva${guest?` untuk ${guest}`:""}: ${personalized.href}`;
  share.href="https://wa.me/?text="+encodeURIComponent(text);
}

document.documentElement.classList.add("js-enabled");
const reveals=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver((entries,obs)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){entry.target.classList.add("is-visible");obs.unobserve(entry.target);}
    });
  },{threshold:.12,rootMargin:"0px 0px -30px 0px"});
  reveals.forEach((el,i)=>{el.style.setProperty("--reveal-delay",`${(i%3)*100}ms`);observer.observe(el);});
}else{reveals.forEach(el=>el.classList.add("is-visible"));}
