var idx=0;
const nav=document.querySelector("nav"),list=document.getElementById("list");
function show(t){
list.innerHTML=cars.filter(c=>t==="All"||c.type===t).map(c=>`<article><div class="photo">${c.photos.length?`<img src="${c.photos[0]}" alt="${c.name}">`:"Photos coming soon"}</div><div class="thumbs">${c.photos.map((u,i)=>`<button aria-label="Photo ${i+1}"><img src="${u}" alt=""></button>`).join("")}</div><div class="info"><h2>${c.name}</h2><p>${[c.year,c.km&&c.km+" km",c.trim].filter(Boolean).join(", ")}</p><div class="price">${c.price?"€"+c.price:"Price on request"}</div><br><ul>${c.info.map(x=>`<li>${x}</li>`).join("")}</ul><br><p>Phone: <a href="tel:+421952448924">+421 952 448 924</a></p><br><button class="btn view">View outside and inside</button> <a class="btn" href="#contact">Contact the seller</a></div></article>`).join("");
[...nav.children].forEach(b=>b.setAttribute("aria-pressed",b.textContent===t));
go(0);
}
["All",...new Set(cars.map(c=>c.type))].forEach(t=>{const b=document.createElement("button");b.textContent=t;b.onclick=()=>show(t);nav.append(b)});
show("All");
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
