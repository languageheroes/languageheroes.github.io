// Language Heroes online page: games, test, writing and worksheets for one unit (window.UNIT).
{const U=UNIT,A=window.ASSETS||'../../assets/',$=s=>document.querySelector(s),app=$('#app');
const pic=(n,c='pic')=>`<img class="${c}" src="${A}pics/${n}.svg" alt="">`,MOODS='ela-1 ela-2 ela-3 ela-4 ela-5 ela-6 ela-7 ela-8 ela-9 emma-1 emma-2 emma-3 emma-5 emma-6 emma-7 emma-8 emma-9 emma-age5 leo-1 leo-2 leo-3 leo-4 leo-5 leo-6 leo-7 leo-8 leo-9 leo-age5 noah-1 noah-2 noah-3 noah-4 noah-5 noah-6 noah-7 noah-8 noah-9 sofia-1 sofia-2 sofia-3 sofia-5 sofia-6 sofia-7 sofia-8 sofia-9 sofia-age5',
// emma-5 = Emma, cell 5 of her nine faces (1 happy, 2 laughing, 3 shocked, 4 worried, 5 sad, 6 tired, 7 thinking, 8 proud, 9 excited); without a picture: the nearest one, then the portrait
 mood=n=>{const[p,k]=n.split('-'),has=x=>MOODS.split(' ').includes(x);return!k||has(n)?n:has(p+'-5')&&k==4?p+'-5':p},face=(n,c='face')=>`<img class="${c}" src="${A}img/${mood(n)}.webp" alt="">`;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
let S={clues:[]};try{S={...S,...JSON.parse(localStorage[U.id]||'{}')}}catch{}
const save=()=>{try{localStorage[U.id]=JSON.stringify(S)}catch{}};
let timer=0,view=0;
const later=(f,ms)=>{const v=view;setTimeout(()=>v==view&&f(),ms)};
const clock=([h,m])=>{const a=(v,r)=>{const t=v*Math.PI/180;return(50+r*Math.sin(t)).toFixed(1)+' '+(50-r*Math.cos(t)).toFixed(1)};
 return `<svg class="pic" viewBox="0 0 100 100" role="img" aria-label="clock"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#F7931E" stroke-width="6"/>${[...Array(12)].map((_,i)=>{const[x,y]=a((i+1)*30,36).split(' ');return`<text x="${x}" y="${+y+3.500}" font-size="10" font-weight="600" text-anchor="middle" fill="#1b2a6b">${i+1}</text>`}).join('')}<path d="M50 50L${a((h%12+m/60)*30,21)}" stroke="#1b2a6b" stroke-width="5" stroke-linecap="round"/><path d="M50 50L${a(m*6,33)}" stroke="#E6007E" stroke-width="3" stroke-linecap="round"/><circle cx="50" cy="50" r="3.500" fill="#1b2a6b"/></svg>`};
const N=['twelve','one','two','three','four','five','six','seven','eight','nine','ten','eleven'];
const say=(h,m)=>m==0?`${N[h%12]} o’clock`:m==30?`half past ${N[h%12]}`:m==15?`a quarter past ${N[h%12]}`:m==45?`a quarter to ${N[(h+1)%12]}`:m<30?`${m==10?'ten':'twenty'} past ${N[h%12]}`:`${m==50?'ten':'twenty'} to ${N[(h+1)%12]}`;
const bar=(back,t,sub='',img='')=>`<div class="bar"><a class="btn back" href="#${back}" aria-label="Back">‹</a>${img}<div><h2>${t}</h2><p>${sub}</p></div></div>`;
const prog=(i,n)=>`<div class="prog"><i style="width:${i/n*100}%"></i></div>`;
const media=q=>(q.clock?clock(q.clock):'')+(q.pic?pic(q.pic):'')+(q.img?face(q.img):'')+(q.text?`<p class="read">${q.text}</p>`:'');
const color=c=>document.body.style.setProperty('--c',c);

function home(){color('#7B2D8E');app.innerHTML=`<div class="hero"><div><div class="tag"><small>${U.name}</small><h1>${U.title}</h1></div>${U.cover?`<img class="cover" src="${A}img/${U.cover}.webp" alt="">`:`<div class="cast">${U.open.map(f=>face(f,'')).join('')}</div><div class="props">${U.props.map(p=>pic(p,'')).join('')}</div>`}</div></div><main><p class="lead">${U.intro}</p>
 <nav class="menu">${[['games','game','Games',`${S.clues.length} of 5 stars`,'#B85C00'],['test','trophy','Online test','30 questions, 3 levels','#0B7FB5'],['write','memo','Exam practice','Type your answers','#D1006F'],['worksheets','page','Worksheets','PDFs to print','#2A8A37'],...(U.audio.length?[['listen','headphones','Listening',`${U.audio.length} tracks`,'#7B2D8E']]:[]),...(U.videos.length?[['videos','projector','Videos',`${U.videos.length} videos`,'#C4122F']]:[])].map(([h,p,t,s,c])=>`<a href="#${h}" style="background:${c}">${pic(p,'')}${t}<small>${s}</small></a>`).join('')}</nav></main>`}

function games(){color('#7B2D8E');const all=S.clues.length>4;
 app.innerHTML=`<main>${bar('home','Hero games','Win each game. Get a star and a clue!')}<div class="games">${U.heroes.map(h=>`<a href="#${h.game}" style="--c:${h.color}">${face(h.face||h.id,'')}<div><h3>${h.title}</h3><small>${h.name} · ${h.power}</small></div>${pic('star',S.clues.includes(h.id)?'':'lock')}</a>`).join('')}
 <a href="#mystery" style="--c:#1b2a6b">${pic('camera','')}<div><h3>The big mystery</h3><small>${all?'You’ve got five stars. Solve it!':`${S.clues.length} of 5 stars`}</small></div>${pic('trophy',S.solved?'':'lock')}</a></div></main>`}

function mystery(){color('#1b2a6b');const got=U.heroes.filter(h=>S.clues.includes(h.id)),all=got.length==U.heroes.length;
 app.innerHTML=`<main>${bar('games','The big mystery',U.mystery.q)}<ul class="clues">${got.map(h=>`<li>${face(h.id,'')}<span>${h.clue}</span></li>`).join('')}</ul>${all?`<div class="sus">${U.mystery.o.map(([i,n,j])=>`<button data-i="${i}">${U.mystery.pics?pic(i,''):face(i,'')}${n}<small>${j||''}</small></button>`).join('')}</div><p class="say" aria-live="polite"></p>`:`<div class="end"><p class="ask">You’ve got ${got.length} of 5 clues. Play the games and find them all!</p><a class="btn" href="#games">Play</a></div>`}</main>`;
 app.querySelectorAll('.sus button').forEach(b=>b.onclick=()=>{if(b.dataset.i!=U.mystery.a){const s=$('.say');s.className='say r';s.textContent=U.mystery.no;return}
  S.solved=1;save();party();$('main').innerHTML=`<div class="panel end" style="margin-top:20px">${U.mystery.pics?pic(U.mystery.a):face(U.mystery.a)}<p class="big">Mystery solved!</p><p class="ask">${U.mystery.yes}</p>${pic(U.mystery.end||'star','')}<p class="clue">${U.mystery.more}</p><div class="row"><a class="btn" href="#home">Home</a><a class="btn alt" href="#test">Online test</a></div></div>`;scrollTo(0,0)})}

const H=g=>U.heroes.find(h=>h.game==g);
function frame(h){color(h.color);app.innerHTML=`<main>${bar('games',h.title,h.how,face(h.face||h.id,''))}<div class="panel" id="g"></div></main>`;return $('#g')}
const party=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const d=document.createElement('div');d.className='party';d.innerHTML=[...Array(36)].map((_,i)=>`<i style="left:${Math.random()*100}%;background:${['#FFD400','#E6007E','#0B7FB5','#3BA648','#7B2D8E'][i%5]};animation-delay:${Math.random()*.6}s"></i>`).join('');document.body.append(d);setTimeout(()=>d.remove(),3400)};
function finish(h,win,text){if(win)party();view++;clearInterval(timer);if(win&&!S.clues.includes(h.id)){S.clues.push(h.id);save()}
 $('#g').innerHTML=`<div class="end"><div class="win${win?' jump':''}">${face(h.id+(win?'-2':'-7'),'')}${win?pic('star',''):''}</div><p class="big">${win?'You’ve got a star!':'Good try!'}</p><p>${text}</p>${win?`<p class="clue">${h.clue}</p>`:''}<div class="row"><button id="again" class="${win?'alt':''}">Play again</button>${win?`<a class="btn" href="#${S.clues.length>4?'mystery':'games'}">${S.clues.length>4?'Solve the mystery':'Next game'}</a>`:''}</div></div>`;$('#again').onclick=route}

const G={
match(h,g){const set=mix(U.words).slice(0,6);const cards=mix(set.flatMap(([p,w])=>[{k:p,x:pic(p,''),n:'picture'},{k:p,x:w,n:w}]));let open=[],left=6,moves=0;
 g.innerHTML=`<div class="mem">${cards.map((c,i)=>`<button data-i="${i}" aria-label="card ${i+1}">${pic('star','')}</button>`).join('')}</div><p class="say" aria-live="polite">Tap two cards.</p>`;
 g.querySelector('.mem').onclick=e=>{const b=e.target.closest('button');if(!b||b.className||open.length>1)return;const c=cards[b.dataset.i];b.className='up';b.innerHTML=c.x;open.push([b,c]);if(open.length<2)return;moves++;
  const[[a,x],[d,y]]=open;if(x.k==y.k){a.className=d.className='done';open=[];left--;$('.say').textContent=`Yes! ${set.find(s=>s[0]==x.k)[1]}`;if(!left)later(()=>finish(h,1,`You found all six pairs in ${moves} turns.`),900)}
  else later(()=>{for(const[b]of open){b.className='';b.innerHTML=pic('star','')}open=[]},1000)}},
spell(h,g){build(h,g,mix(U.spell).slice(0,6).map(([p,w])=>({top:pic(p),parts:[...w],join:''})),'')},
order(h,g){build(h,g,mix(U.order).slice(0,6).map(s=>({top:'',parts:s.split(' '),join:' '})),'sent')},
clock(h,g){let score=0,t=60;const need=8;
 g.innerHTML=`<div class="end"><p class="ask">Get ${need} correct answers in 60 seconds!</p><button id="go">Start</button></div>`;
 $('#go').onclick=()=>{timer=setInterval(()=>{t--;const e=$('#t');if(e)e.style.width=t/60*100+'%';if(t<=0)finish(h,score>=need,`Your score: ${score} correct answers.`)},1000);next()};
 let pool=[];const next=()=>{let top,r,o;if(U.speed){if(!pool.length)pool=mix(U.speed);const[q,...a]=pool.pop();top=`<p class="ask big">${q}</p>`;r=a[0];o=new Set(a)}else{const h1=1+Math.random()*12|0,m=mix([0,30,15,45])[0],rr=say(h1,m);r=rr;o=new Set([r]);while(o.size<3)o.add(say(1+Math.random()*12|0,mix([0,30,15,45])[0]));top=clock([h1,m])}
  g.innerHTML=`<div class="prog"><i id="t" style="width:${t/60*100}%"></i></div><p class="ask">${score} of ${need}</p>${top}<div class="opts" style="margin-top:16px">${mix(o).map(x=>`<button>${x}</button>`).join('')}</div>`;
  let used=0;g.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{if(used)return;used=1;const ok=b.textContent==r;b.className=ok?'ok':'no';if(!ok)[...g.querySelectorAll('.opts button')].find(x=>x.textContent==r).className='ok';if(ok&&++score>=need)return later(()=>finish(h,1,`${need} correct answers with ${t} seconds left!`),500);later(next,ok?400:1300)})}},
reply(h,g){quiz(g,mix(U.reply).slice(0,6).map(([w,t,o])=>({top:`<div class="scene">${face(w,'')}<p>${t}</p></div>`,o,a:0})),s=>finish(h,s>=5,s>=5?`${s} of 6 correct. What a star!`:`${s} of 6 correct. You need 5 for the clue.`))}};

function build(h,g,items,cls){let i=0;const show=()=>{if(i==items.length)return finish(h,1,`You finished all ${i}.`);const{top,parts,join}=items[i];let t;do t=mix(parts.map((x,k)=>({x,k})));while(t.map(p=>p.x).join()==parts.join());const put=[];
 const draw=()=>{g.innerHTML=prog(i,items.length)+top+`<div class="slots ${cls}">${put.map((p,k)=>`<button data-o="${k}">${p.x}</button>`).join('')}</div><div class="tiles ${cls}">${t.map((p,k)=>put.includes(p)?'':`<button data-k="${k}">${p.x}</button>`).join('')}</div><p class="say" aria-live="polite"></p>`;
  g.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{put.push(t[b.dataset.k]);draw();check()});g.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{put.splice(b.dataset.o,1);draw()})};
 const check=()=>{if(put.length<parts.length)return;const s=$('.say'),ok=put.map(p=>p.x).join(join)==parts.join(join);s.className='say '+(ok?'g':'r');if(ok){g.querySelectorAll('.slots button').forEach(b=>b.disabled=true);s.textContent='Yes! '+parts.join(join);later(()=>{i++;show()},1200)}else s.textContent='Not yet. Tap a yellow piece to move it back.'};draw()};show()}

function quiz(g,qs,done){let i=0,score=0;const show=()=>{const q=qs[i];g.innerHTML=prog(i,qs.length)+(q.top||media(q))+(q.q?`<p class="ask">${q.q}</p>`:'')+`<div class="opts">${mix(q.o.map((x,k)=>[x,k])).map(([x,k])=>`<button data-k="${k}">${x}</button>`).join('')}</div><p class="say" aria-live="polite"></p>`;
 const bs=g.querySelectorAll('.opts button');bs.forEach(b=>b.onclick=()=>{const ok=b.dataset.k==q.a;if(ok)score++;bs.forEach(x=>{x.disabled=true;if(x.dataset.k==q.a)x.className='ok'});if(!ok)b.className='no';
  const s=$('.say');g.querySelector('.scene img')?.classList.add(ok?'hop':'shake');s.className='say '+(ok?'g':'r');s.innerHTML=(ok?'Correct!':'The green answer is correct.')+'<br><button id="nx" style="margin-top:8px">Next</button>';$('#nx').onclick=()=>++i<qs.length?show():done(score);$('#nx').focus({preventScroll:true});$('#nx').scrollIntoView({block:'nearest'})})};show()}

const stars=n=>`<div class="stars">${[0,1,2].map(i=>pic('star',i<n?'':'lock')).join('')}</div>`;
const LC=['#2A8A37','#0B7FB5','#7B2D8E'];
function levels(kind,title,sub){color('#7B2D8E');app.innerHTML=`<main>${bar('home',title,sub)}<div class="sheet">${U[kind].map((l,i)=>`<div class="panel" style="--c:${LC[i]}">${stars(i+1)}<h3>${l.name}</h3><p>${l.q.length} questions${S[kind+i]!=null?` · best: ${S[kind+i]}`:''}</p><a class="btn" href="#${kind}-${i+1}">Start</a></div>`).join('')}</div></main>`}
function result(kind,i,score,n,extra=''){const key=kind+i;if(!(S[key]>=score)){S[key]=score;save()}const d=new Date();
 $('main').innerHTML=`<div class="panel end" style="margin-top:20px">${pic('trophy','')}<p class="big">${score} out of ${n}</p><p>${score==n?'Perfect! You’re a hero!':score>=n*.7?'Great work!':'Good try! Look at your book and try again.'} ${extra}</p>
 <div class="card"><h3>My result</h3><label>Name and surname<input id="rn" autocomplete="off"></label><div class="two"><label>Class<input id="rc" autocomplete="off"></label><label>Number<input id="rk" autocomplete="off" inputmode="numeric"></label></div><p><b>${U.book} · ${U.name}</b><br>${kind=='test'?'Online test':'Exam practice'}: ${U[kind][i].name}<br>Score: ${score} / ${n}<br>${d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</p></div><p>Take a screenshot and show it to your teacher.</p>
 <div class="row"><a class="btn alt" href="#${kind}">Levels</a><button id="again">Try again</button></div></div>`;$('#again').onclick=route;scrollTo(0,0)}
function test(i){color(LC[i]);const l=U.test[i];app.innerHTML=`<main>${bar('test','Online test',l.name)}<div class="panel" id="g"></div></main>`;quiz($('#g'),l.q,s=>result('test',i,s,l.q.length))}
const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?"“”]/g,' ').replace(/\s+/g,' ').trim();
function write(i){color(LC[i]);const l=U.write[i];let k=0,score=0;const auto=l.q.filter(q=>q.a).length,log=[];
 app.innerHTML=`<main>${bar('write','Exam practice',l.name)}<div class="panel" id="g"></div></main>`;const g=$('#g');
 const show=()=>{if(k==l.q.length)return result('write',i,score,auto,'Your teacher can check these sentences:')||mine();const q=l.q[k];
  g.innerHTML=prog(k,l.q.length)+media(q)+`<p class="ask">${q.q}</p><form><label for="an" hidden>Your answer</label>${q.free?'<textarea id="an" autocapitalize="sentences" spellcheck="false"></textarea>':'<input id="an" autocomplete="off" autocapitalize="off" spellcheck="false">'}<div class="row"><button id="ck">Check</button></div></form><p class="say" aria-live="polite"></p>`;
  g.querySelector('form').onsubmit=e=>{e.preventDefault();const v=$('#an').value.trim(),s=$('.say');if(!v){s.className='say r';s.textContent='Write your answer first.';return}$('#an').disabled=true;
   if(q.free){log.push([q.q,v]);s.className='say';s.innerHTML=`<span class="model">Example: ${q.free}</span>`}
   else{const ok=q.a.some(a=>norm(a)==norm(v));if(ok)score++;s.className='say '+(ok?'g':'r');s.innerHTML=ok?'Correct!':`<span>Correct answer: <b>${q.a[0]}</b></span>`}
   const b=$('#ck');b.textContent='Next';b.type='button';b.onclick=()=>{k++;show()};b.focus({preventScroll:true})}};
 const mine=()=>$('.card').insertAdjacentHTML('beforeend',log.map(([q,v])=>`<p><b>${q}</b><br>${esc(v)}</p>`).join(''));show()}
function sheets(){color('#7B2D8E');app.innerHTML=`<main>${bar('home','Worksheets','Download, print and write. Take it to your teacher!')}<div class="sheet">${U.sheets.map(([f,n,t],i)=>`<div class="panel" style="--c:${LC[i]}">${stars(i+1)}<h3>${n}</h3><p>${t}</p><p>25 questions · 2 pages</p>${window.PREVIEW?'<p><b>PDF on the live site</b></p>':`<a class="btn" href="worksheets/${f}" download>Download PDF</a>`}</div>`).join('')}</div></main>`}

function listen(){color('#7B2D8E');app.innerHTML=`<main>${bar('home','Listening',U.audio.length?'Listen to the tracks from your book.':'Coming soon!')}<div class="sheet">${U.audio.map(([f,n,t],i)=>`<div class="panel" id="a${i+1}"><h3>${n}</h3><p>${t}</p><audio controls preload="none" src="${f}" style="width:100%"></audio></div>`).join('')}</div></main>`}
function videos(){color('#C4122F');app.innerHTML=`<main>${bar('home','Videos',U.videos.length?'Watch and learn.':'Coming soon!')}<div class="sheet">${U.videos.map(([f,t])=>`<div class="panel"><h3>${t}</h3><a class="btn" href="${f}">Watch</a></div>`).join('')}</div></main>`}

function route(){view++;clearInterval(timer);const h=location.hash.slice(1)||'home',[k,n]=h.split('-');
 if(G[h])G[h](H(h),frame(H(h)));else if(k=='test'&&U.test[n-1])test(n-1);else if(k=='write'&&U.write[n-1])write(n-1);else if(k=='test')levels('test','Online test','Choose your level.');else if(k=='write')levels('write','Exam practice','Choose your level and type your answers.');else if(k=='worksheets')sheets();else if(k=='listen'){listen();const e=$('#a'+n);if(e){e.scrollIntoView();return}}else if(k=='videos')videos();else if(k=='games')games();else if(k=='mystery')mystery();else home();scrollTo(0,0)}
addEventListener('hashchange',route);route()}
