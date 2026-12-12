/* ===== DEMO: base de datos falsa guardada en este navegador (no toca Firebase) ===== */
(()=>{
const K='berna_demo_v1',KU='berna_demo_user';
const pad=n=>String(n).padStart(2,'0'),ymd=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const day=k=>{const d=new Date();d.setDate(d.getDate()+k);return d};
function seed(){
  const C={clientes:{},citas:{},ocupadas:{},resenas:{},espera:{},huecos:{},notas:{},galeria:{},galfull:{}};
  const P=[['ana','Ana López','600111222'],['luis','Luis Gómez','611222333'],['javi','Javier Ruiz','622333444'],['pablo','Pablo Martín','633444555'],['dani','Daniel Pérez',''],['sergio','Sergio Vega','644555666']];
  P.forEach(([id,n,tel],i)=>C.clientes[id]={n,tel,ns:i===4?1:0,bloq:false,ci:{adelantar:i<2,avisos:true,record:true,espera:true},creado:Date.now()-864e5*(40-i*5)});
  const open=k=>{const g=day(k).getDay();return g>=2&&g<=6};
  const SV={corte:[30,12],barba:[45,17],arreglo:[15,7],maquina:[15,8],nino:[30,10]};
  let n=0;const add=(u,k,m,sv,e,conf)=>{const f=ymd(day(k)),[d,p]=SV[sv],id='d'+(++n);
    C.citas[id]={u,un:C.clientes[u].n,sv,f,m,d,p,e,conf:!!conf,nota:n===3?'Degradado bajo':'',creado:Date.now()-864e5*3,ev:{t:'nueva',ts:e==='activa'?Date.now()-36e5*(n%5+2):Date.now()-864e5*20}};
    if(e==='activa')for(let j=0;j<d/15;j++)C.ocupadas[f+'_'+(m+15*j)]={f,m:m+15*j,cid:id,t:'cita'};return id};
  // historial
  [[-35,'ana'],[-28,'luis'],[-21,'ana'],[-14,'javi'],[-7,'ana'],[-6,'pablo'],[-49,'sergio'],[-42,'dani']].forEach(([k,u],i)=>{if(open(k))add(u,k,600+i*30,i%2?'barba':'corte','completada')});
  // próximas
  let k=0,c=0;const sl=[[600,'ana','barba',1],[660,'luis','corte',0],[720,'javi','arreglo',1],[1020,'pablo','corte',0],[1080,'sergio','maquina',0]];
  while(c<3){if(open(k)){sl.slice(c,c+3).forEach(([m,u,sv,cf])=>{if(k>0||m>new Date().getHours()*60+90)add(u,k,m,sv,'activa',cf)});c++}k++}
  C.resenas.r1={u:'ana',n:'Ana',s:5,t:'Como siempre, de diez. Rápido y sin esperas.',f:ymd(day(-7)),ts:Date.now()-864e5*7};
  C.resenas.r2={u:'luis',n:'Luis',s:5,t:'El mejor degradado del pueblo.',f:ymd(day(-28)),ts:Date.now()-864e5*28};
  C.resenas.r3={u:'javi',n:'Javier',s:4,t:'Muy bien, reservar por la app es comodísimo.',f:ymd(day(-14)),ts:Date.now()-864e5*14};
  return {C,seq:100};
}
let st;try{st=JSON.parse(localStorage.getItem(K))}catch(e){}
if(!st||!st.C)st=seed();
const save=()=>{try{localStorage.setItem(K,JSON.stringify(st))}catch(e){throw {code:'resource-exhausted'}}};
try{save()}catch(e){}
let LS=[];const notify=()=>setTimeout(()=>LS.forEach(l=>l.fire()),0);
addEventListener('storage',e=>{if(e.key===K){try{st=JSON.parse(e.newValue)||seed()}catch(_){}notify()}});
const col=c=>st.C[c]||(st.C[c]={});const cl=o=>JSON.parse(JSON.stringify(o));
const match=(d,w)=>(w||[]).every(([k,op,v])=>{const x=d[k];return op==='=='?x===v:op==='>='?x>=v:op==='<='?x<=v:true});
const run=s=>{let a=Object.entries(col(s.c)).map(([id,d])=>({id,...cl(d)})).filter(d=>match(d,s.w));if(s.o){const[k,dir]=s.o;a.sort((x,y)=>(x[k]>y[k]?1:-1)*(dir==='desc'?-1:1))}return s.l?a.slice(0,s.l):a};
const ADM=window.APP_NAME==='admin';
let u=ADM?{uid:'TFmw6r2fXrRLXbKQN0rHhmDIpel1',email:'demo'}:(()=>{try{return JSON.parse(localStorage.getItem(KU))}catch(e){return null}})();
const cbs=[];
window.FB={ok:true,demo:true,
  user:()=>u,onAuth:cb=>{cbs.push(cb);setTimeout(()=>cb(u),0);return()=>{}},
  anon:async()=>{u={uid:'demo'+Date.now().toString(36),isAnonymous:true};localStorage.setItem(KU,JSON.stringify(u));return u},
  emailLogin:async()=>u,google:async()=>{if(ADM)throw {code:'auth/popup-closed-by-user'};u={uid:'demoG',displayName:'Cliente Demo',isAnonymous:false};localStorage.setItem(KU,JSON.stringify(u));cbs.forEach(cb=>cb(u));return u},link:async()=>{throw {code:'auth/popup-closed-by-user'}},
  out:async()=>{if(ADM)return;u=null;localStorage.removeItem(KU);cbs.forEach(cb=>cb(null))},
  sub:(s,cb)=>{const l={fire:()=>cb(run(s))};LS.push(l);setTimeout(l.fire,0);return()=>{LS=LS.filter(x=>x!==l)}},
  subDoc:(c,i,cb)=>{const l={fire:()=>{if(c==='config'&&!col(c)[i]){try{col(c)[i]=cl((0,eval)('DEF'));save()}catch(e){}}const d=col(c)[i];cb(d?{id:i,...cl(d)}:null)}};LS.push(l);setTimeout(l.fire,0);return()=>{LS=LS.filter(x=>x!==l)}},
  get:async(c,i)=>{const d=col(c)[i];return d?{id:i,...cl(d)}:null},
  getAll:async s=>run(s),
  set:async(c,i,d)=>{col(c)[i]=cl(d);save();notify()},
  upd:async(c,i,d)=>{if(!col(c)[i])throw {code:'not-found'};col(c)[i]={...col(c)[i],...cl(d)};save();notify()},
  del:async(c,i)=>{delete col(c)[i];save();notify()},
  id:()=>'x'+(++st.seq)+Math.random().toString(36).slice(2,6),
  batch:()=>{const ops=[];return{set:(c,i,d)=>ops.push(['s',c,i,d]),upd:(c,i,d)=>ops.push(['u',c,i,d]),del:(c,i)=>ops.push(['d',c,i]),
    commit:async()=>{for(const[o,c,i]of ops)if(o==='s'&&c==='ocupadas'&&col(c)[i])throw {code:'permission-denied'};
      const bk=JSON.stringify(st);try{for(const[o,c,i,d]of ops){if(o==='s')col(c)[i]=cl(d);else if(o==='u'){if(!col(c)[i])throw {code:'not-found'};col(c)[i]={...col(c)[i],...cl(d)}}else delete col(c)[i]}save()}catch(e){st=JSON.parse(bk);throw e}notify()}}}
};
window.demoReset=()=>{localStorage.removeItem(K);localStorage.removeItem(KU);location.reload()};
dispatchEvent(new Event('fbready'));
})();
