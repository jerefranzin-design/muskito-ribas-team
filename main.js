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

/* mira e bate: o mosquito voa em arrancadas; o toque vale se cair nele. Cinco acertos escrevem os 5D da parede */
const D=["Deus","Disciplina","Disposição","Dedicação","Determinação"],arena=$("#arena"),mosca=$("#mosca"),rast=$("#rastro polyline"),est=$("#estouro"),itens=$$("#cinco li");
let L=0,A=0,T=150,x=0,y=0,de=[0,0],ate=[0,0],t0=0,dur=0,pausa=0,n=0,golpes=0,seguidos=0,pts=[],vendo=0,quadro=0,mirou=null,luta="Muay Thai",tonto=0;
const R=Math.random,mede=()=>{L=arena.clientWidth;A=arena.clientHeight;T=L<600?118:158;arena.style.setProperty("--m",T+"px")};
const poe=(a,b,g=0)=>{x=a;y=b;mosca.style.transform=`translate(${a.toFixed(1)}px,${b.toFixed(1)}px) rotate(${g.toFixed(1)}deg)`};
const risca=()=>rast.setAttribute("points",[...pts,[x,y]].map(p=>p.map(Math.round).join()).join(" "));
function destino(){const mx=T*.62,my=T*.6;let a,b,k=0;do{a=mx+R()*(L-2*mx);b=my+R()*(A-2*my)}while(Math.hypot(a-x,b-y)<Math.min(L,A)*.38&&k++<20);
de=[x,y];ate=[a,b];pts.push([x,y]);if(pts.length>6)pts.shift();t0=performance.now();dur=440-n*30;pausa=(seguidos>2?900:620-n*50)+R()*220}
function voa(t){if(!vendo||n>4){quadro=0;return}
if(t>tonto){const k=Math.min(1,(t-t0)/dur),s=1-(1-k)**3;poe(de[0]+(ate[0]-de[0])*s+Math.sin(t/38)*2.5,de[1]+(ate[1]-de[1])*s+Math.cos(t/31)*3,(1-k)*Math.sign(ate[0]-de[0])*16);risca();if(t-t0>dur+pausa)destino()}
quadro=requestAnimationFrame(voa)}
const comeca=()=>{if(calmo||quadro||!vendo||n>4)return;t0=performance.now();quadro=requestAnimationFrame(voa)};
const grito=(id,a,b)=>{const g=$(id),w=g.offsetWidth,h=g.offsetHeight,px=Math.max(8,Math.min(L-w-8,a-w/2)),py=Math.max(6,Math.min(A-h-6,b-h-T*.45));
g.animate([{opacity:1,transform:`translate(${px}px,${py}px) scale(${calmo?1:1.5})`},{opacity:1,transform:`translate(${px}px,${py}px) scale(1)`,offset:.2},{opacity:1,transform:`translate(${px}px,${py}px)`,offset:.75},{opacity:0,transform:`translate(${px}px,${py}px)`}],{duration:620})};
function acerta(){const a=x,b=y;golpes++;seguidos=0;const li=itens[n];li.innerHTML=`<b>${D[n]}</b>`;li.classList.add("on");n++;grito("#bateu",a,b);
if(!calmo){est.animate([{opacity:1,transform:`translate(${a}px,${b}px) scale(.3)`},{opacity:1,transform:`translate(${a}px,${b}px) scale(1.1)`,offset:.5},{opacity:0,transform:`translate(${a}px,${b}px) scale(1.15)`}],{duration:240});
$("svg",mosca).animate([{transform:"none"},{transform:"scale(.72) rotate(-24deg)",offset:.3},{transform:"scale(1.06) rotate(8deg)",offset:.7},{transform:"none"}],{duration:380});tonto=performance.now()+300}
if(n>4)return setTimeout(fim,calmo?0:560);
if(calmo){const m=T*.62;pts=[];poe(m+R()*(L-2*m),m+R()*(A-2*m))}else{destino();t0+=300}}
function erra(a,b){golpes++;seguidos++;grito("#errou",a,b+T*.45);if(!calmo&&seguidos<3){destino();dur=260}}
arena.addEventListener("pointerdown",e=>{const r=arena.getBoundingClientRect(),a=e.clientX-r.left,b=e.clientY-r.top;mirou={a,b,ok:Math.hypot(a-x,b-y)<T*.56}},true);
arena.addEventListener("click",e=>{if(n>4||e.target.closest(".fecha"))return;if(!e.detail)return acerta();const m=mirou;mirou=null;if(!m)return;m.ok?acerta():erra(m.a,m.b)});
const pede=()=>link($("#pedido"),`Olá! Acertei o mosquito 5 vezes em ${golpes} golpes no site da Academia Muskito e quero treinar ${luta}.`);
function fim(){arena.classList.add("pronto");$("#placar").textContent=golpes==5?"Cinco golpes, cinco acertos.":`Cinco acertos em ${golpes} golpes.`;$("#fecha").hidden=false;pede();$("#placar").focus({preventScroll:true})}
$$(".chips button").forEach(b=>b.onclick=()=>{$$(".chips button").forEach(o=>o.setAttribute("aria-pressed",o==b));luta=b.textContent.replace("Jiu","jiu").replace("Boxe","boxe");pede()});
function zera(){n=golpes=seguidos=0;pts=[];itens.forEach(l=>{l.innerHTML="<b>D</b>";l.classList.remove("on")});$("#fecha").hidden=true;arena.classList.remove("pronto");mede();poe(L/2,A/2);destino();comeca()}
$("#denovo").onclick=zera;
addEventListener("resize",()=>{const l=L,a=A;mede();if(l!=L||a!=A){pts=[];poe(Math.min(x,L-T*.6),Math.min(y,A-T*.6));destino()}});
new IntersectionObserver(([e])=>{vendo=e.isIntersecting;arena.classList.toggle("voando",vendo&&!calmo);comeca()},{threshold:.15}).observe(arena);
zera();
