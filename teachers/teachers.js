/* The papers are stored encrypted (AES-256-GCM); the key comes from the teachers' password. Nothing a teacher types leaves the browser. */
(async()=>{
const $=(s,e=document)=>e.querySelector(s),app=$('#app'),un=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const el=h=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const now=new Date(),y=now.getMonth()>6?now.getFullYear():now.getFullYear()-1;
let store={};try{store=JSON.parse(localStorage.getItem('lh-teacher')||'{}')}catch(e){}
const o={school:'',teacher:'',cls:'',date:'',year:`${y}–${y+1}`,...store,date:''};
const save=()=>{try{const{date,...r}=o;localStorage.setItem('lh-teacher',JSON.stringify(r))}catch(e){}};
let master,data={},g=+location.hash.slice(1)||5,sec='sheets',vault;
const SEC={sheets:['Worksheets','Worksheets for every unit. Print them for homework or lessons; each one has an answer key.'],
 written:['Written exams','Two written exams a term, each in Group A and Group B: open-ended questions, 100 points, with answer key and points. The topics follow the Ministry’s 2026–2027 tables in Term 1; Term 2 is our plan.'],
 listening:['Listening exams','One practical exam for every unit, with the recording and the script. 100 points.'],
 speaking:['Speaking exams','Questions, role cards, a scoring guide and a class list for every unit. 100 points.']};
$('#see').onchange=e=>$('#pw').type=e.target.checked?'text':'password';
$('#gate').onsubmit=async e=>{e.preventDefault();const m=$('#msg'),b=$('#gate button');m.textContent='One moment …';b.disabled=true;
 try{vault=vault||await(await fetch('d/v.json')).json()}catch(e){m.textContent='The page can’t load the exams. Check your internet connection and try again.';b.disabled=false;return}
 try{const pw=$('#pw').value.replace(/\s/g,'').toLocaleUpperCase('en');
  const k=await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt:un(vault.s),iterations:vault.n},await crypto.subtle.importKey('raw',new TextEncoder().encode(pw),'PBKDF2',false,['deriveKey']),{name:'AES-GCM',length:256},false,['decrypt']);
  master=await crypto.subtle.importKey('raw',await crypto.subtle.decrypt({name:'AES-GCM',iv:un(vault.i)},k,un(vault.k)),'AES-GCM',false,['decrypt']);
 }catch(e){m.textContent='This password isn’t right. Please try again.';b.disabled=false;$('#pw').select();return}
 if(!vault.g.includes(g))g=vault.g[0];home()};
async function load(n){if(data[n])return data[n];const b=new Uint8Array(await(await fetch(`d/${n}.bin?v=${vault.v}`)).arrayBuffer());return data[n]=JSON.parse(new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},master,b.slice(12))))}
const fields=()=>{const f=[['school','School name'],['teacher','Teacher'],['cls','Class'],['year','School year'],['date','Date']];
 const d=el(`<details class="det" ${o.school?'':'open'}><summary>Your school’s details on the paper</summary><div>${f.map(([k,l])=>`<label>${l}<input data-k="${k}"></label>`).join('')}</div><p>Leave a box empty and you get a line to write on by hand. The details stay in this browser.</p></details>`);
 d.querySelectorAll('input').forEach(i=>{i.value=o[i.dataset.k];i.oninput=()=>{o[i.dataset.k]=i.value;save();d.dispatchEvent(new Event('details'))}});return d};
async function home(){let ds;try{ds=await load(g)}catch(e){app.innerHTML='<p class="lead">The papers can’t load. Check your internet connection and open the page again.</p>';return}
 history.replaceState(null,'','#'+g);app.innerHTML='';if(ds.kit)return kit(ds);
 const t=el('<div class="tabs" role="group" aria-label="Grade"></div>');vault.g.forEach(n=>{const b=el(`<button aria-pressed="${n==g}">Grade ${n}</button>`);b.onclick=()=>{g=n;home()};t.append(b)});
 const s=el('<div class="tabs sec" role="group" aria-label="Kind of paper"></div>');Object.keys(SEC).filter(k=>ds.some(d=>d.sec==k)).forEach(k=>{const b=el(`<button aria-pressed="${k==sec}">${SEC[k][0]}</button>`);b.onclick=()=>{sec=k;home()};s.append(b)});
 app.append(t,s,el(`<p class="intro">${SEC[sec][1]}</p>`));
 const groups=new Map();ds.filter(d=>d.sec==sec).forEach(d=>{const k=d.unitName||(d.id[1]=='1'?'Term 1':'Term 2');groups.has(k)||groups.set(k,[]);groups.get(k).push(d)});
 for(const[k,v]of groups){const u=el(`<section class="unit"><h2>${k}</h2><div class="list"></div></section>`);v.forEach(d=>{const b=el(`<button><span>${d.label}</span>${d.sub?`<small>${d.sub}</small>`:''}</button>`);b.onclick=()=>open(d);u.lastChild.append(b)});app.append(u)}
 scrollTo(0,0)}
// Books 1-4: finished PDF files and recordings, each one encrypted by itself; it is opened only when the teacher asks for it
async function file(f){const b=new Uint8Array(await(await fetch(`d/${f}.bin?v=${vault.v}`)).arrayBuffer());return crypto.subtle.decrypt({name:'AES-GCM',iv:b.slice(0,12)},master,b.slice(12))}
const got={};
async function pages(f,name,p){const b=await(got[f]=got[f]||file(f).catch(e=>{delete got[f];throw e}));
 if(!window.PDFLib)await new Promise((y,n)=>{const s=document.createElement('script');s.src='pdf-lib.min.js?v=1.17.1';s.onload=y;s.onerror=n;document.head.append(s)});
 const D=PDFLib.PDFDocument,a=await D.load(b);if(p.length==a.getPageCount())return b;const d=await D.create();(await d.copyPages(a,p)).forEach(x=>d.addPage(x));d.setTitle(name);return d.save()}
function kit(ds){const t=el('<div class="tabs" role="group" aria-label="Grade"></div>');vault.g.forEach(n=>{const b=el(`<button aria-pressed="${n==g}">Grade ${n}</button>`);b.onclick=()=>{g=n;home()};t.append(b)});
 app.append(t,el(`<p class="intro">${ds.intro}</p>`));
 const get=async(b,f,name,p)=>{const old=b.textContent;b.disabled=true;b.textContent='One moment …';try{const u=URL.createObjectURL(new Blob([await(p?pages(f,name,p):file(f))],{type:f.endsWith('-mp3')?'audio/mpeg':'application/pdf'}));
   if(f.endsWith('-mp3')){const a=el(`<audio controls src="${u}"></audio>`);b.replaceWith(a);a.play().catch(()=>0);return}
   const a=el('<a></a>');a.href=u;a.download=name+'.pdf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),6e4);b.textContent='Downloaded ✓'}catch(e){b.textContent='Try again'}b.disabled=false;if(b.textContent!='Try again')setTimeout(()=>b.textContent=old,2500)};
 ds.units.forEach((u,n)=>{const S=el(`<details class="ku" ${n?'':'open'}><summary>${u.name}</summary></details>`);
  u.groups.forEach(G=>{S.append(el(`<h3>${G.name}</h3>`));const L=el('<div class="kl"></div>');
   G.items.forEach(i=>{const c=el(`<article>${i.thumb?`<img src="${i.thumb}" alt="" loading="lazy">`:''}<div><h4>${i.name}</h4><small>${i.sub||''}</small></div></article>`),d=el("<p></p>");c.querySelector("div").append(d);
    i.files.forEach(([l,f,name,p])=>{const b=el(`<button class="${l=='Answers'?'an':''}">${l}</button>`);b.onclick=()=>get(b,f,name,p);d.append(b)});L.append(c)});S.append(L)});app.append(S)});scrollTo(0,0)}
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
})();
