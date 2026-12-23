const T={en:{lead:"Choose a car and contact the seller to arrange a viewing.",contact:"Contact Denis",phone:"Phone",call:"Call to arrange a viewing.",all:"All",seller:"Contact the seller",view:"View outside and inside",soon:"Photos coming soon",ask:"Price on request"},
sk:{lead:"Vyberte si auto a kontaktujte predajcu na dohodnutie obhliadky.",contact:"Kontaktujte Denisa",phone:"Telefón",call:"Zavolajte a dohodnite si obhliadku.",all:"Všetky",seller:"Kontaktovať predajcu",view:"Zobraziť exteriér a interiér",soon:"Fotky čoskoro",ask:"Cena na vyžiadanie"}};
let lang=/^(sk|cs)/i.test(navigator.language)?"sk":"en",type="All";
try{const l=localStorage.getItem("lang");if(T[l])lang=l}catch(e){}
const num=v=>lang==="sk"?v.replace(/,/g," "):v;
var idx=0;
const nav=document.querySelector("nav"),list=document.getElementById("list");
function show(t){
type=t;const L=T[lang];
list.innerHTML=cars.filter(c=>t==="All"||c.type===t).map(c=>`<article><div class="photo">${c.photos.length?`<img src="${c.photos[0]}" alt="${c.name}">`:L.soon}</div><div class="thumbs">${c.photos.map((u,i)=>`<button aria-label="Photo ${i+1}"><img src="${u}" alt=""></button>`).join("")}</div><div class="info"><h2>${c.name}</h2><p>${[c.year,c.km&&num(c.km)+" km",c.trim].filter(Boolean).join(", ")}</p><div class="price">${c.price?(lang==="sk"?num(c.price)+" €":"€"+c.price):L.ask}</div><br><ul>${(lang==="sk"&&c.infoSk||c.info).map(x=>`<li>${x}</li>`).join("")}</ul><br><p>${L.phone}: <a href="tel:+421952448924">+421 952 448 924</a></p><br><button class="btn view">${L.view}</button> <a class="btn" href="#contact">${L.seller}</a></div></article>`).join("");
[...nav.children].forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===t));
go(0);
}
["All",...new Set(cars.map(c=>c.type))].forEach(t=>{const b=document.createElement("button");b.dataset.t=t;b.textContent=t;b.onclick=()=>show(t);nav.append(b)});
function setLang(l){
lang=l;try{localStorage.setItem("lang",l)}catch(e){}
document.documentElement.lang=l;
document.querySelectorAll("[data-l]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.l===l));
document.querySelectorAll("main [data-t]:not(button)").forEach(el=>el.textContent=T[l][el.dataset.t]);
nav.firstElementChild.textContent=T[l].all;
show(type);
}
document.querySelectorAll("[data-l]").forEach(b=>b.onclick=()=>setLang(b.dataset.l));
setLang(lang);
list.onclick=e=>{const b=e.target.closest(".thumbs button");if(b)b.closest("article").querySelector(".photo img").src=b.firstChild.src};
list.onpointermove=e=>{const a=e.target.closest("article");if(!a)return;const r=a.getBoundingClientRect();a.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*14+"deg");a.style.setProperty("--rx",(.5-(e.clientY-r.top)/r.height)*6+"deg")};
list.onpointerout=list.onpointercancel=e=>{const a=e.target.closest("article");if(a&&!a.contains(e.relatedTarget)){a.style.removeProperty("--rx");a.style.removeProperty("--ry")}};
function go(n){const s=[...list.children];idx=(n+s.length)%s.length;s.forEach((a,i)=>{a.className=i<idx?"past":i>idx?"next":""});document.getElementById("count").textContent=idx+1+" / "+s.length}
document.getElementById("prev").onclick=()=>go(idx-1);
document.getElementById("next").onclick=()=>go(idx+1);
let x0=null;
list.ontouchstart=e=>{x0=e.target.closest(".thumbs")?null:e.touches[0].clientX};
list.ontouchend=e=>{if(x0===null)return;const d=e.changedTouches[0].clientX-x0;if(Math.abs(d)>50)go(idx+(d<0?1:-1))};
const V=document.getElementById("v"),VI=document.getElementById("vi");let car,side,k=0,px=null;
function vshow(n){const cut=car.name.startsWith("Mazda")?5:3,a=side==="out"?car.photos.slice(0,cut):car.photos.slice(cut);k=(n+a.length)%a.length;VI.src=a[k];document.getElementById("vc").textContent=k+1+" / "+a.length;V.querySelectorAll("[data-s]").forEach(b=>b.setAttribute("aria-pressed",b.dataset.s===side))}
list.addEventListener("click",e=>{const b=e.target.closest(".view");if(!b)return;const name=b.closest("article").querySelector("h2").textContent;car=cars.find(c=>c.name===name);side="out";V.showModal();vshow(0)});
V.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>{side=b.dataset.s;vshow(0)});
document.getElementById("vx").onclick=()=>V.close();
document.getElementById("vp").onclick=()=>vshow(k-1);
document.getElementById("vn").onclick=()=>vshow(k+1);
VI.onpointerdown=e=>{px=e.clientX;VI.setPointerCapture(e.pointerId)};
VI.onpointermove=e=>{if(px!==null&&Math.abs(e.clientX-px)>60){vshow(k+(e.clientX<px?1:-1));px=e.clientX}};
VI.onpointerup=VI.onpointercancel=()=>{px=null};
