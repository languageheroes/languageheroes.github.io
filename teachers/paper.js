/* Draws one paper (worksheet or exam) as A4 pages. key=true adds the answers in red. No exam content is in this file. */
(function(){
const P='../assets/pics/',S='../assets/img/';
const pic=(n,c='')=>`<img class="${c}" src="${P}${n}.svg" alt="">`;
const strip=s=>s.replace(/<[^>]+>/g,'');
let key;
const an=t=>key?`<em>${t}</em>`:'';
const gapsIn=t=>(t.match(/\{.*?\}/g)||[]).map(x=>x.slice(1,-1));
const fill=(t,w)=>t.replace(/\{(.*?)\}/g,(_,a)=>`<span class="gap" style="min-width:${w}em">${an(a)}</span>`);
const width=ts=>Math.min(24,Math.max(7,...ts.flatMap(gapsIn).map(a=>a.length*.62+2)));
const table=(t,f=x=>x)=>`<table class="data">${t.map((r,i)=>`<tr>${r.map((c,j)=>i&&j?`<td>${f(c)}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>`;
const line=a=>`<span class="wl">${an(a)}</span>`;
const box=b=>`<div class="box">${b.map(x=>`<span>${x}</span>`).join('')}</div>`;
const ol=(a,c='')=>`<ol class="${c}">${a.map(x=>`<li>${x}</li>`).join('')}</ol>`;
const D={
 pics:q=>`<div class="pics n${q.i.length}">${q.i.map(([p,a],i)=>`<div>${pic(p)}<p><b>${i+1}</b>${line(a)}</p></div>`).join('')}</div>`,
 ws:q=>`<div class="ws"><table>${q.grid.map((l,y)=>`<tr>${[...l].map((c,x)=>`<td${key&&q.at.includes(y*l.length+x)?' class="on"':''}>${c}</td>`).join('')}</tr>`).join('')}</table>${D.pics(q).replace('n6','n3')}</div>`,
 gap:q=>{const w=width(q.i);return(q.box?box(q.box):'')+(q.table?table(q.table):'')+(q.ex?`<p class="ex"><b>Example:</b> ${q.ex}</p>`:'')+ol(q.i.map(t=>fill(t,w)),q.i.every(t=>strip(t).length<44)?'two':'')},
 read:q=>`<div class="text">${q.pic?pic(q.pic):''}<h4>${q.title}</h4><p>${q.text}</p></div>${ol(q.i.map(([a,b])=>`${a}${line(b)}`),'wr')}`,
 line:q=>{const row=(r)=>q.pics?`<span class="cue">${pic(r[0])}${r[1]?`<b class="${r[1]=='✗'?'no':''}">${r[1]}</b>`:''}</span>`:r[0],a=r=>r[r.length-1];
  return(q.box?box(q.box):'')+(q.table?table(q.table):'')+(q.ex?`<p class="ex"><b>Example:</b> ${q.pics?row(q.ex)+' ':q.ex[0]+' → '}<i>${a(q.ex)}</i></p>`:'')+ol(q.i.map(r=>`${row(r)}${line(a(r))}`),q.pics?'cues':q.col?'wr col':'wr')},
 fill:q=>table(q.table,c=>fill(c,8)),
 table:q=>(q.table?table(q.table):'')+ol(q.i.map(([a,b])=>`${a}${line(b)}`),'wr col'),
 match:q=>`<div class="match"><ol>${q.l.map((x,i)=>`<li><span class="gap" style="min-width:2.6em">${an(q.a[i])}</span> ${x}</li>`).join('')}</ol><ul>${q.r.map((x,i)=>`<li><b>${'abcdefgh'[i]}</b>${x}</li>`).join('')}</ul></div>`,
 mc:q=>`<ol class="mc">${q.i.map(([t,o,a])=>`<li><div>${t}</div><p>${o.map((x,i)=>`<span class="${key&&'ABCD'[i]==a?'on':''}"><b>${'ABCD'[i]})</b> ${x}</span>`).join('')}</p></li>`).join('')}</ol>`,
 order:q=>`<div class="order">${q.i.map(([t,n])=>`<p><span class="sq">${an(n)}</span>${t}</p>`).join('')}</div>`,
 talk:q=>{let n=0;const w=q.box?20:0;return(q.box?box(q.box):'')+`<div class="talk">${q.i.map(([who,t])=>{const whole=/^\{[^}]*\}$/.test(t);const num=/\{/.test(t)?`<b class="n">${++n}</b>`:'<b class="n e"></b>';return`<p>${num}<b class="who">${who}:</b>${whole?line(t.slice(1,-1)):`<span>${fill(t,w||14)}</span>`}</p>`}).join('')}</div>`},
 survey:q=>`<table class="data survey"><tr>${q.cols.map(c=>`<th>${c}</th>`).join('')}</tr>${'x'.repeat(q.rows).split('').map(()=>`<tr>${q.cols.map(()=>'<td></td>').join('')}</tr>`).join('')}</table>`,
 write:q=>`${q.points?`<ul class="pts">${q.points.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${key?`<div class="model"><b>Model answer:</b> ${q.model}${q.p?`<table class="rub"><tr><th>Content</th><th>Grammar</th><th>Vocabulary</th><th>Spelling and punctuation</th></tr><tr>${[.4,.3,.2,.1].map(x=>`<td>${Math.round(q.p*x*10)/10}</td>`).join('')}</tr></table>`:''}</div>`:`<div class="wlines">${'<i></i>'.repeat(q.lines||6)}</div>${q.draw?`<div class="draw">${q.draw}</div>`:''}`}`,
 roles:q=>`<div class="roles">${q.cards.map(([a,b])=>`<div><h4>${a}</h4><p>${b}</p></div>`).join('')}</div>`,
 list:q=>ol(q.list),
 rubric:q=>`<table class="data rubric">${q.rows.map((r,i)=>`<tr>${r.map((c,j)=>i&&j?`<td>${c}</td>`:`<th>${c}</th>`).join('')}</tr>`).join('')}</table>`,
 names:q=>`<table class="data names"><tr>${q.cols.map(c=>`<th>${c}</th>`).join('')}</tr>${'x'.repeat(q.rows).split('').map((_,i)=>`<tr><td>${i+1}</td>${q.cols.slice(1).map(()=>'<td></td>').join('')}</tr>`).join('')}</table>`,
 script:q=>`<div class="script">${q.text}</div>`
};
const count=q=>q.k=='talk'?q.i.filter(x=>/\{/.test(x[1])).length:q.k=='fill'?q.table.flat().filter(c=>/\{/.test(c)).length:q.k=='match'?q.l.length:q.k=='write'?0:(q.i||[]).length;
const fmt=n=>String(+n.toFixed(2));
const pts=q=>{if(!q.p)return'';const c=count(q);return`<small>${c?`${c} × ${fmt(q.p/c)} = `:''}${q.p} points</small>`};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dots=(l,v,c='')=>`<div class="f ${c}"><b>${l}</b><span>${esc(v)}</span></div>`;
// d: {grade,type:'exam'|'sheet'|'teacher',top,name,group,q:[...],foot}; o: {school,teacher,year,cls,date}
window.drawPaper=function(d,o,isKey,host){
 key=isKey;const total=d.q.reduce((a,q)=>a+(q.p||0),0);
 const id=d.type=='teacher'?`<div class="id t">${dots('School:',o.school)}${dots('Class:',o.cls)}${dots('Date:',o.date)}${dots('Teacher:',o.teacher)}</div>`
  :`<div class="id">${dots('Name and surname:','','w')}${dots('Class:',o.cls)}${dots('Number:','')}${dots('Date:',o.date)}</div>`;
 const head=`<header class="${d.type=='sheet'&&d.face?'sf':d.type=='teacher'?'tt':''}"><img class="lg" src="${S}logo.webp" alt="Language Heroes"><div class="ttl"><p class="sch ${o.school?'':'empty'}">${esc(o.school)||''}</p><p class="yr">${esc(o.year)} School Year</p><h1>${d.top}</h1><h2>${d.name}</h2></div>${d.type=='sheet'&&d.face?`<img class="face" src="${S}${d.face}.webp" alt="">`:''}${d.type=='teacher'?'<span></span>':`<div class="score"><b>${key?'KEY':'SCORE'}</b><span></span>${total?`<small>/ ${total}</small>`:''}</div>`}</header>${id}`
  +(d.type=='exam'?`<table class="marks"><tr><th>Question</th>${d.q.map((_,i)=>`<td>${i+1}</td>`).join('')}<th>Total</th></tr><tr><th>Points</th>${d.q.map(q=>`<td>${q.p}</td>`).join('')}<th>${total}</th></tr><tr><th>Mark</th>${d.q.map(()=>'<td></td>').join('')}<th></th></tr></table>`:'');
 const blocks=d.q.map((q,i)=>`<section class="k-${q.k}${q.draw&&!key?' dr':''}"><h3>${q.nonum?'':`<b>${i+1}</b>`}<span>${q.h}</span>${d.type=='teacher'?'':pts(q)}</h3>${q.note?`<p class="ex">${q.note}</p>`:''}${D[q.k](q)}</section>`);
 const foot=n=>`<footer><span>${d.foot}</span><b>${n}</b><span>${d.type=='exam'&&!key?'Good luck!'+(o.teacher?' · '+esc(o.teacher):''):esc(o.teacher)}</span></footer>`;
 let z=1,pages,max=d.max||(d.type=='sheet'?1:2);
 for(;;){host.innerHTML='';pages=[];
  const add=()=>{const p=document.createElement('div');p.className='page'+(key?' key':'');p.innerHTML=(pages.length?'':head)+`<div class="body" style="zoom:${z}"></div>`+foot(pages.length+1);host.append(p);pages.push(p);return p.querySelector('.body')};
  let b=add(),over=false;
  for(const s of blocks){const t=document.createElement('template');t.innerHTML=s;const e=t.content.firstChild;b.append(e);
   if(b.scrollHeight>b.clientHeight+1&&b.children.length>1){e.remove();b=add();b.append(e)}
   if(b.scrollHeight>b.clientHeight+1)over=true}
  if(pages.length<=max&&!over||z<.74)break;z-=.03;if(d.type=='sheet'&&max==1&&z<.86){max=2;z=1}}
 host.dataset.pages=pages.length;host.dataset.zoom=z.toFixed(2);
 // free space becomes longer writing lines, then space between the questions
 pages.forEach(p=>{const b=p.querySelector('.body');const w=[...b.querySelectorAll('.wlines')].pop();if(w&&!key)for(let k=0;k<3;k++){w.append(document.createElement('i'));if(b.scrollHeight>b.clientHeight+1){w.lastChild.remove();break}}
  const n=b.children.length-1,free=b.getBoundingClientRect().bottom-b.lastElementChild.getBoundingClientRect().bottom;
  if(n>0&&free>4)b.style.gap=`calc(3.6mm + ${Math.min(26,free/n/z-1).toFixed(1)}px)`});
};
})();
