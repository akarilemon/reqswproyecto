/* Utilidades: formato, cálculos de pedido/inventario, bitácora, avisos y ventanas modales */
const $=s=>document.querySelector(s),m=n=>"$"+Math.round(n).toLocaleString("es-MX"),H=h=>new Date(h).toLocaleTimeString("es-MX",{hour:"2-digit",minute:"2-digit"});
const V={}; // aquí se registran las vistas (js/vistas/*.js)
function tot(l){return l.reduce((a,x)=>a+(P[x.pid].p+x.x)*x.q,0)}
function stat(p){return p.off?"Inactivo":Object.entries(p.r).some(([k,q])=>I[k].s<q)?"Agotado":"Activo"}
function need(l){const n={};l.forEach(x=>Object.entries(P[x.pid].r).forEach(([k,q])=>n[k]=(n[k]||0)+q*x.q));return n}
function inv(k){const i=I[k];return i.s<=0?"Agotado":i.s<=i.min?"Stock mínimo":"Suficiente"}
function log(a,d){S.log.unshift({t:Date.now(),u:S.role,a,d})}
function toast(s){const t=$("#t");t.textContent=s;t.hidden=false;clearTimeout(t.k);t.k=setTimeout(()=>t.hidden=true,3200)}
function modal(h,ok,lb){$("#mo").innerHTML=`<div class="bd"><div class="md" role="dialog">${h}<div class="act"><button class="g" onclick="closeM()">${lb||(ok?"Cancelar":"Cerrar")}</button>${ok?`<button id="okb" class="pr">${ok[0]}</button>`:""}</div></div></div>`;if(ok)$("#okb").onclick=()=>{if(ok[1]()!==false)closeM()}}
function closeM(){$("#mo").innerHTML=""}
