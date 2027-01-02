/* The papers are stored encrypted (AES-256-GCM). Every grade has its own key, which comes from the password typed for that grade; it is forgotten when the teacher leaves the grade. Nothing a teacher types leaves the browser. */
(async()=>{
const $=(s,e=document)=>e.querySelector(s),app=$('#app'),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const now=new Date(),y=now.getMonth()>6?now.getFullYear():now.getFullYear()-1;
let store={};try{store=JSON.parse(localStorage.getItem('lh-teacher')||'{}')}catch(e){}
const o={school:'',teacher:'',cls:'',date:'',year:`${y}–${y+1}`,...store,date:''};
const save=()=>{try{const{date,...r}=o;localStorage.setItem('lh-teacher',JSON.stringify(r))}catch(e){}};
let got={},master,data,g,sec='sheets',vault,turn=0;
const SEC={sheets:['Worksheets','Worksheets for every unit. Print them for homework or lessons; each one has an answer key.'],
 written:['Written exams','Two written exams a term, each in Group A and Group B: open-ended questions, 100 points, with answer key and points. The topics follow the Ministry’s 2026–2027 tables in Term 1; Term 2 is our plan.'],
 listening:['Listening exams','One practical exam for every unit, with the recording and the script. 100 points.'],
 speaking:['Speaking exams','Questions, role cards, a scoring guide and a class list for every unit. 100 points.']};
const COVER={1:'covers/k1',2:'covers/k2',3:'kids/logo-3',4:'kids/logo-4',5:'covers/k5',6:'covers/k6',7:'covers/k7',8:'covers/k8'},pic=n=>`../assets/img/${COVER[n]}.webp`,gate=$('#gate');gate.remove();
$('#see',gate).onchange=e=>$('#pw',gate).type=e.target.checked?'text':'password';
// every address (#1, #2 ...) starts locked: the key and the opened papers of the grade before are thrown away
async function start(){const t=++turn;master=null;data={};got={};sec='sheets';$('#print').innerHTML='';app.innerHTML='';
 try{vault=vault||await(await fetch('d/v.json',{cache:'no-cache'})).json()}catch(e){app.innerHTML='<p class="lead">The page can’t load. Check your internet connection and open the page again.</p>';return}
 if(t!=turn)return;g=+location.hash.slice(1);if(!vault.g.includes(g)){g=0;app.append(el('<h1 class="pt">For Teachers</h1>'),el('<p class="intro">Choose a book. Each book asks for the teachers’ password.</p>'),el(`<nav class="books" aria-label="Books">${vault.g.map(n=>`<a href="#${n}"><img src="${pic(n)}" alt=""><b>Language Heroes ${n}</b></a>`).join('')}</nav>`));scrollTo(0,0);return}
 const p=$('#pw',gate);p.value='';p.type='password';$('#see',gate).checked=false;$('#msg',gate).textContent='';$('button',gate).disabled=false;$('h1',gate).textContent='Language Heroes '+g;const im=$('img',gate);im.src=pic(g);im.className=/logo/.test(COVER[g])?'lo':'co';app.append(gate);scrollTo(0,0);if(matchMedia('(hover:hover)').matches)p.focus()}
addEventListener('hashchange',start);addEventListener('pageshow',e=>e.persisted&&start());
gate.onsubmit=async e=>{e.preventDefault();const m=$('#msg',gate),b=$('button',gate),t=turn,L=vault.L[g];m.textContent='One moment …';b.disabled=true;let k;
 try{const pw=$('#pw',gate).value.replace(/\s/g,'').toLocaleUpperCase('en');
  const w=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un(L.s),iterations:vault.n},await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['decrypt']);
  k=await crypto.subtle.importKey('raw',await crypto.subtle.decrypt({name:'AES-GCM',iv:un(L.i)},w,un(L.k)),'AES-GCM',false,['decrypt']);
 }catch(e){if(t==turn){m.textContent='This password isn’t right. Please try again.';b.disabled=false;$('#pw',gate).select()}return}
 if(t!=turn)return;$('#pw',gate).value='';master=k;home()};
const bar=()=>el(`<div class="bookbar"><img src="${pic(g)}" alt=""><h1>Language Heroes ${g}</h1><a href="#">Other books</a></div>`);
async function load(n){if(data[n])return data[n];const b=new Uint8Array(await(await fetch(`d/${n}.bin?v=${vault.v}`)).arrayBuffer());return data[n]=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},master,b.slice(12))))}
const fields=()=>{const f=[['school','School name'],['teacher','Teacher'],['cls','Class'],['year','School year'],['date','Date']];
 const d=el(`<details class="det" ${o.school?'':'open'}><summary>Your school’s details on the paper</summary><div>${f.map(([k,l])=>`<label>${l}<input data-k="${k}"></label>`).join('')}</div><p>Leave a box empty and you get a line to write on by hand. The details stay in this browser.</p></details>`);
 d.querySelectorAll('input').forEach(i=>{i.value=o[i.dataset.k];i.oninput=()=>{o[i.dataset.k]=i.value;save();d.dispatchEvent(new Event('details'))}});return d};
async function home(){let ds;const t0=turn;try{ds=await load(g)}catch(e){if(t0!=turn)return;app.innerHTML='<p class="lead">The papers can’t load. Check your internet connection and open the page again.</p>';return}
 if(t0!=turn)return;app.innerHTML='';if(ds.kit)return kit(ds);
 const s=el('<div class="tabs sec" role="group" aria-label="Kind of paper"></div>');Object.keys(SEC).filter(k=>ds.some(d=>d.sec==k)).forEach(k=>{const b=el(`<button aria-pressed="${k==sec}">${SEC[k][0]}</button>`);b.onclick=()=>{sec=k;home()};s.append(b)});
 app.append(bar(),s,el(`<p class="intro">${SEC[sec][1]}</p>`));
 const groups=new Map();ds.filter(d=>d.sec==sec).forEach(d=>{const k=d.unitName||(d.id[1]=='1'?'Term 1':'Term 2');groups.has(k)||groups.set(k,[]);groups.get(k).push(d)});
 for(const[k,v]of groups){const u=el(`<section class="unit"><h2>${k}</h2><div class="list"></div></section>`);v.forEach(d=>{const b=el(`<button><span>${d.label}</span>${d.sub?`<small>${d.sub}</small>`:''}</button>`);b.onclick=()=>open(d);u.lastChild.append(b)});app.append(u)}
 scrollTo(0,0)}
// Books 1-4: finished PDF files and recordings, each one encrypted by itself; it is opened only when the teacher asks for it
async function file(f){const b=new Uint8Array(await(await fetch(`d/${f}.bin?v=${vault.v}`)).arrayBuffer());return crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},master,b.slice(12))}

async function pages(f,name,p){const b=await(got[f]=got[f]||file(f).catch(e=>{delete got[f];throw e}));
 if(!window.PDFLib)await new Promise((y,n)=>{const s=document.createElement('script');s.src='pdf-lib.min.js?v=1.17.1';s.onload=y;s.onerror=n;document.head.append(s)});
 const D=PDFLib.PDFDocument,a=await D.load(b);if(p.length==a.getPageCount())return b;const d=await D.create();(await d.copyPages(a,p)).forEach(x=>d.addPage(x));d.setTitle(name);return d.save()}
// a zip without compression, packed in the browser: [name in the zip, address of a public recording or coded name of a locked one]
const CRC=Uint32Array.from({length:256},(_,n)=>{for(let k=8;k--;)n=n&1?n>>>1^0xEDB88320:n>>>1;return n});
async function zip(list,tell){const parts=[],dir=[];let at=0,size=0,n=0;const te=new TextEncoder(),B=new Array(list.length);let next=0;
 await Promise.all([1,2,3,4].map(async()=>{while(next<list.length){const i=next++,s=list[i][1];if(s.startsWith('../')){const r=await fetch(s);if(!r.ok)throw r.status;B[i]=new Uint8Array(await r.arrayBuffer())}else B[i]=new Uint8Array(await file(s));tell(++n)}}));
 list.forEach(([name],i)=>{const b=B[i],q=te.encode(name);let c=-1;for(const x of b)c=CRC[(c^x)&255]^c>>>8;c=~c>>>0;
  const h=(central)=>{const v=new DataView(new ArrayBuffer(central?46:30));let p=0;const w=(...a)=>a.forEach(x=>{v.setUint16(p,x,true);p+=2}),d=(...a)=>a.forEach(x=>{v.setUint32(p,x,true);p+=4});
   d(central?0x02014b50:0x04034b50);if(central)w(20);w(20,0x800,0,0,(new Date().getFullYear()-1980)<<9|1<<5|1);d(c,b.length,b.length);w(q.length,0);if(central){w(0,0,0);d(0,at)}return v.buffer};
  dir.push(h(1),q);size+=46+q.length;parts.push(h(0),q,b);at+=30+q.length+b.length});
 const e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,list.length,true);e.setUint16(10,list.length,true);e.setUint32(12,size,true);e.setUint32(16,at,true);
 return new Blob([...parts,...dir,e.buffer],{type:'application/zip'})}
function kit(ds){
 app.append(bar(),el(`<p class="intro">${ds.intro}</p>`));
 const get=async(b,f,name,p,z)=>{const old=b.textContent;b.disabled=true;b.textContent='One moment …';try{const u=URL.createObjectURL(z?await zip(z,n=>b.textContent=`${n} of ${z.length} …`):new Blob([await(p?pages(f,name,p):file(f))],{type:f.endsWith('-mp3')?'audio/mpeg':'application/pdf'}));
   if(f.endsWith('-mp3')){const a=el(`<audio controls src="${u}"></audio>`);b.replaceWith(a);a.play().catch(()=>0);return}
   const a=el('<a></a>');a.href=u;a.download=name+(z?'.zip':'.pdf');document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);b.textContent='Downloaded ✓'}catch(e){b.textContent='Try again'}b.disabled=false;if(b.textContent!='Try again')setTimeout(()=>b.textContent=old,2500)};
 const first=ds.units.find(u=>!u.shut);ds.units.forEach(u=>{const S=el(`<details class="ku" ${u==first?'open':''}><summary>${u.name}</summary></details>`);if(u.note)S.append(el(`<p class="kn">${u.note}</p>`));
  u.groups.forEach(G=>{S.append(el(`<h3>${G.name}</h3>`));const L=el('<div class="kl"></div>');
   G.items.forEach(i=>{const c=el(`<article>${i.thumb?`<img src="${i.thumb}" alt="" loading="lazy">`:''}<div><h4>${i.name}</h4><small>${i.sub||''}</small></div></article>`),d=el("<p></p>");c.querySelector("div").append(d);
    i.files.forEach(([l,f,name,p,z])=>{const b=el(`<button class="${l=='Answers'?'an':''}">${l}</button>`);b.onclick=()=>get(b,f,name,p,z);d.append(b)});L.append(c)});S.append(L)});app.append(S)});scrollTo(0,0)}
function open(d){let key=false;app.innerHTML='';const v=el(`<div class="view"><button class="alt" id="bk">← Back</button><button id="go">Print</button>${d.nokey?'':'<label><input type="checkbox" id="ky">Show answers</label>'}</div>`);const f=fields(),st=el('<div class="stage"><div></div></div>');
 app.append(v,el(`<h2 style="color:var(--c);margin-bottom:12px">${d.unitName?d.unitName+' · ':''}${d.label}</h2>`));if(d.audio)app.append(el(`<audio controls preload="none" src="../${d.audio}"></audio>`));app.append(f,el('<p style="margin:12px 0"></p>'),st);
 const pr=$('#print');
 const draw=async()=>{const h=st.firstChild;h.style.transform='';h.style.width='210mm';
  await Promise.all(['400 12px Poppins','600 12px Poppins','600 12px Fredoka','700 12px Fredoka'].map(x=>document.fonts.load(x)));drawPaper(d,o,key,h);await Promise.all([...h.querySelectorAll('img')].map(i=>i.decode().catch(()=>0)));drawPaper(d,o,key,h);
  pr.replaceChildren(...[...h.children].map(x=>x.cloneNode(true)));size()};
 const size=()=>{const h=st.firstChild,k=Math.min(1,st.clientWidth/h.offsetWidth);h.style.transform=k<1?`scale(${k})`:'';st.style.height=h.offsetHeight*k+'px'};
 let tm;f.addEventListener('details',()=>{clearTimeout(tm);tm=setTimeout(draw,250)});onresize=()=>st.isConnected&&size();
 $('#bk',v).onclick=()=>{pr.innerHTML='';home()};$('#go',v).onclick=async()=>{await draw();const t=document.title;document.title=`LH${d.grade} ${d.name.replace('<br>',' ').replace(/[·:]/g,'-')}${key?' KEY':''}`;print();document.title=t};
 if($('#ky',v))$('#ky',v).onchange=e=>{key=e.target.checked;draw()};draw();scrollTo(0,0)}
start();
})();
