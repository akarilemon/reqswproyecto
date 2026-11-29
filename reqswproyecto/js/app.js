/* Aplicación: navegación, roles y render principal (se carga al final) */
function go(v){S.view=v;render()}
function setRole(r){S.role=r;if(!R[r].includes(S.view))S.view=R[r][0];render()}
function render(){$("#nv").innerHTML=`<b>Debak Dogs</b>`+R[S.role].map(v=>`<button class="${v==S.view?"on":""}" onclick="go('${v}')">${NAV[v]}</button>`).join("")+`<label>Entrar como<select onchange="setRole(this.value)">${Object.keys(R).map(r=>`<option ${r==S.role?"selected":""}>${r}</option>`).join("")}</select></label>`;$("#mn").innerHTML=V[S.view]()}
render();
