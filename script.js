"use strict";

const $ = (id) => document.getElementById(id);
const menu = $("menu");
const boutonMenu = $("menu-btn");
const entete = document.querySelector(".site-header");
const retourHaut = $("retour-haut");

function reglerMenu(ouvert) {
  menu.classList.toggle("ouvert", ouvert);
  boutonMenu.setAttribute("aria-expanded", String(ouvert));
  boutonMenu.setAttribute("aria-label", ouvert ? "Fermer le menu" : "Ouvrir le menu");
  boutonMenu.innerHTML = ouvert
    ? '<i class="fa-solid fa-xmark" aria-hidden="true"></i>'
    : '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
}

boutonMenu.addEventListener("click", () => {
  reglerMenu(boutonMenu.getAttribute("aria-expanded") !== "true");
});
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) reglerMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") reglerMenu(false);
});
document.addEventListener("click", (event) => {
  if (!menu.contains(event.target) && !boutonMenu.contains(event.target)) reglerMenu(false);
});

const maintenant = new Date();
$("annee").textContent = String(maintenant.getFullYear());

let dernierScroll = window.scrollY;
function actualiserDefilement() {
  const position = window.scrollY;
  const defilement = position > 24;
  entete.classList.toggle("scrolled", defilement);
  entete.classList.toggle("scroll-down", defilement && position > dernierScroll + 3);
  entete.classList.toggle("scroll-up", position < dernierScroll - 3);
  retourHaut.classList.toggle("visible", position > 420);
  dernierScroll = position;
}
window.addEventListener("scroll", actualiserDefilement, { passive: true });
actualiserDefilement();

const elementsReveal = document.querySelectorAll(".reveal");
const inscriptionReveal = document.querySelector(".enroll-copy");
if (inscriptionReveal && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const inscriptionObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.28 });
  inscriptionObserver.observe(inscriptionReveal);
} else if (inscriptionReveal) {
  inscriptionReveal.classList.add("in-view");
}
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observateur = new IntersectionObserver((entrees, observer) => {
    entrees.forEach((entree) => {
      if (entree.isIntersecting) {
        entree.target.classList.add("visible");
        observer.unobserve(entree.target);
      }
    });
  }, { threshold: 0.12 });
  elementsReveal.forEach((element) => observateur.observe(element));
} else {
  elementsReveal.forEach((element) => element.classList.add("visible"));
}

const formulaire = $("formulaire");
const resultat = $("resultat");
const statut = $("statut");
const boutonCopier = $("copier");

formulaire.addEventListener("submit", (event) => {
  event.preventDefault();
  resultat.hidden = true;
  boutonCopier.hidden = true;

  const parent = $("parent").value.trim();
  const telephone = $("telephone").value.trim();
  const programme = $("programme").value;

  if (!parent || !formulaire.checkValidity()) {
    statut.textContent = "Veuillez vérifier les champs obligatoires.";
    formulaire.reportValidity();
    return;
  }

  const message = [
    "Bonjour, je souhaite obtenir des renseignements sur une inscription à Paradis des Anges.",
    "",
    "Nom du parent : " + parent,
    "Téléphone : " + telephone,
    "Programme : " + programme,
    "Message : " + ($("message").value.trim() || "Aucun message supplémentaire.")
  ].join("\n");

  resultat.value = message;
  resultat.hidden = false;
  boutonCopier.hidden = false;
  statut.textContent = "Votre demande est prête. Copiez le message et transmettez-le à l'école.";
  resultat.focus();
});

boutonCopier.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(resultat.value);
    statut.textContent = "Message copié. Vous pouvez maintenant le transmettre à l'école.";
  } catch {
    resultat.focus();
    resultat.select();
    statut.textContent = "Sélectionnez le texte affiché puis copiez-le.";
  }
});

/* Navigation morphing — version stabilisée, sans double gestion du scroll */
(() => {
 const header=document.querySelector(".site-header"),nav=document.getElementById("menu");
 if(!header||!nav)return;
 const links=[...nav.querySelectorAll(".nav-pill")];
 let opened=false,raf=0;
 const sections=links.map(a=>a.getAttribute("href")).filter(h=>h&&h.startsWith("#")).map(h=>document.querySelector(h)).filter(Boolean);
 if("IntersectionObserver" in window){
  const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting)e.target.dataset.visited="true"});},{rootMargin:"-12% 0px -62% 0px",threshold:0});
  sections.forEach(s=>io.observe(s));
 }
 function placeOrbit(){
  const radius=window.innerWidth<=700?67:73;
  links.forEach((a,i)=>{
   const angle=(-90+i*(360/links.length))*Math.PI/180;
   a.style.setProperty("--orbit-x",(Math.cos(angle)*radius)+"px");
   a.style.setProperty("--orbit-y",(Math.sin(angle)*radius)+"px");
  });
 }
 function update(){
  raf=0;
  const y=window.scrollY,max=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  const progress=Math.max(0,Math.min(1,y/230));
  header.style.setProperty("--morph",progress.toFixed(3));
  const compact=y>185,bottom=y>=max-90;
  header.classList.toggle("morph-bubble",compact);
  header.classList.toggle("morph-bottom",compact&&bottom);
  const fadeStart=Math.min(700,max*.42),fadeEnd=Math.max(fadeStart+1,max-220);
  const fade=Math.max(0,Math.min(1,(y-fadeStart)/(fadeEnd-fadeStart)));
  header.style.setProperty("--nav-opacity",String(1-fade*.82));
  header.style.setProperty("--nav-blur",(fade*1.1)+"px");
  if(bottom){header.style.setProperty("--nav-opacity","1");header.style.setProperty("--nav-blur","0px")}
  if(!compact&&opened){opened=false;header.classList.remove("morph-open")}
 }
 function requestUpdate(){if(!raf)raf=requestAnimationFrame(update)}
 function close(){opened=false;header.classList.remove("morph-open")}
 header.addEventListener("click",e=>{
  if(!header.classList.contains("morph-bubble")||e.target.closest("a"))return;
  e.preventDefault();
  if(header.classList.contains("morph-bottom")){close();window.scrollTo({top:0,behavior:"smooth"});return}
  opened=!opened;header.classList.toggle("morph-open",opened);
 });
 nav.addEventListener("click",e=>{const link=e.target.closest("a");if(link)close()});
 window.addEventListener("scroll",requestUpdate,{passive:true});
 window.addEventListener("resize",()=>{placeOrbit();requestUpdate()});
 placeOrbit();update();
})();

/* Interaction eau : ondulations au survol et éclaboussures au clic */
(()=>{
 const blob=document.querySelector(".purple-blob");
 if(!blob||window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 const ns="http://www.w3.org/2000/svg";
 const svg=document.createElementNS(ns,"svg");
 svg.setAttribute("aria-hidden","true");
 svg.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
 svg.innerHTML='<filter id="pda-liquid-filter" x="-20%" y="-20%" width="140%" height="140%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="8" result="noise"><animate attributeName="baseFrequency" dur="7s" values="0.012 0.018;0.025 0.012;0.012 0.018" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="noise" scale="8" xChannelSelector="R" yChannelSelector="G"><animate attributeName="scale" dur="1.1s" values="5;17;7;5" repeatCount="indefinite"/></feDisplacementMap></filter>';
 document.body.appendChild(svg);
 let last=0;
 const point=e=>{const r=blob.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}};
 const make=(cls,x,y,extra={})=>{
  const el=document.createElement("i");el.className=cls;
  el.style.setProperty("--px",x+"px");el.style.setProperty("--py",y+"px");
  Object.entries(extra).forEach(([k,v])=>el.style.setProperty(k,v));
  blob.appendChild(el);el.addEventListener("animationend",()=>el.remove(),{once:true});
 };
 blob.addEventListener("pointerenter",()=>blob.classList.add("is-liquid"));
 blob.addEventListener("pointerleave",()=>blob.classList.remove("is-liquid"));
 blob.addEventListener("pointermove",e=>{
  if(e.pointerType==="touch")return;
  const now=performance.now();if(now-last<105)return;last=now;
  const p=point(e);make("water-ripple",p.x,p.y);
 });
 blob.addEventListener("click",e=>{
  const p=point(e);make("water-splash",p.x,p.y);
  const count=e.shiftKey?30:16;
  for(let i=0;i<count;i++){
   const a=(Math.PI*2*i/count)+(Math.random()-.5)*.35;
   const distance=35+Math.random()*75;
   const size=(3+Math.random()*5).toFixed(1)+"px";
   make("water-particle",p.x,p.y,{"--dx":(Math.cos(a)*distance).toFixed(1)+"px","--dy":(Math.sin(a)*distance).toFixed(1)+"px","--size":size,"--duration":(.55+Math.random()*.65).toFixed(2)+"s"});
  }
  blob.animate([{transform:"scale(1)"},{transform:"scale(.975) rotate(-.6deg)"},{transform:"scale(1.012) rotate(.4deg)"},{transform:"scale(1)"}],{duration:520,easing:"cubic-bezier(.2,.8,.2,1)"});
 });
})();
