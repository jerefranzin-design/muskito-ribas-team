// Academia Muskito Ribas Team. WhatsApp: link wa.me da página da academia no TotalPass, igual ao telefone do Wellhub.
const ZAP="5535991886752",IG="https://www.instagram.com/muskito_team/";
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const raiz=document.documentElement,calmo=matchMedia("(prefers-reduced-motion:reduce)").matches;if(calmo)raiz.classList.add("calmo");
const link=(a,t)=>{a.href=ZAP?`https://wa.me/${ZAP}?text=${encodeURIComponent(t)}`:IG;a.target="_blank";a.rel="noopener"};
$$("[data-zap]").forEach(a=>link(a,a.dataset.zap));

/* hora de Pouso Alegre (?t=2026-12-28T19:30 simula, para teste) */
const agora=()=>{const q=new URLSearchParams(location.search).get("t");if(q){const d=new Date(q+"Z");return{d:d.getUTCDay(),m:d.getUTCHours()*60+d.getUTCMinutes(),f:q.slice(5,10)}}
const p=Object.fromEntries(new Intl.DateTimeFormat("en-CA",{timeZone:"America/Sao_Paulo",weekday:"short",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).map(x=>[x.type,x.value]));
return{d:["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].indexOf(p.weekday),m:+p.hour*60+ +p.minute,f:p.month+"-"+p.day}};
// horário do Wellhub; no sábado o TotalPass traz outro (10h às 17h), então só afirma "aberta" onde os dois batem
const H={1:[360,1320],2:[360,1320],3:[360,1320],4:[360,1320],5:[360,1320],6:[480,720]},FERIADO=["01-01","04-21","05-01","09-07","10-12","11-02","11-15","11-20","12-25"];
function situacao(){const{d,m,f}=agora(),e=$("#agora"),por=(b,s,on)=>{e.classList.toggle("sim",!!on);e.innerHTML=`<b>${b}</b><span>${s}</span>`};
$$("#horas div").forEach(x=>x.classList.toggle("hoje",x.dataset.d.includes(d)));
if(FERIADO.includes(f))return por("Hoje é feriado","Confirme pelo WhatsApp se vai abrir");
if(d==6&&(m>=480&&m<600||m>=720&&m<1020))return por("Sábado, 8h às 12h","Confirme pelo WhatsApp antes de ir");
const h=H[d];if(h&&m>=h[0]&&m<h[1])return por("Aberta agora","Até as "+h[1]/60+"h",1);
if(h&&m<h[0])return por("Fechada agora","Abre hoje às "+h[0]/60+"h");
if(d==5)return por("Fechada agora","Abre amanhã às 8h");
por("Fechada agora",d==6?"Abre na segunda às 6h":"Abre amanhã às 6h")}
situacao();setInterval(situacao,30000);

/* menu, logo e entradas */
const barra=$(".barra");new IntersectionObserver(([e])=>{barra.classList.toggle("on",!e.isIntersecting);barra.inert=e.isIntersecting}).observe($(".topo"));
const logo=$(".logo");if(!calmo){logo.onpointerenter=()=>logo.classList.add("zum");logo.onpointerleave=()=>logo.classList.remove("zum");setTimeout(()=>raiz.classList.remove("intro"),3400)}
$$(".lutas li,.ds li").forEach(l=>{const n=[...l.parentNode.children].indexOf(l);l.style.setProperty("--n",n)});
const ve=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("v");ve.unobserve(e.target)}}),{threshold:.18});$$("[data-v]").forEach(e=>ve.observe(e));
/* barra do topo: logo pequena depois da logo grande e menu de tela cheia no celular */
;(()=>{const b=document.querySelector(".bx"),h=b.querySelector(".bx__h"),m=document.getElementById("bx-menu"),t=document.querySelector(".topo"),a=v=>{m.hidden=!v;h.setAttribute("aria-expanded",v);h.setAttribute("aria-label",v?"Fechar menu":"Abrir menu");document.body.style.overflow=v?"hidden":"";r()},r=()=>b.classList.toggle("on",!m.hidden||scrollY>t.offsetHeight*.6);h.addEventListener("click",()=>a(m.hidden));m.querySelectorAll("a").forEach(x=>x.addEventListener("click",()=>a(false)));addEventListener("keydown",e=>{if(e.key=="Escape"&&!m.hidden){a(false);h.focus()}});matchMedia("(min-width:901px)").addEventListener("change",e=>{if(e.matches&&!m.hidden)a(false)});addEventListener("scroll",r,{passive:true});r()})();
