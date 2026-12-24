// Language Heroes online page: games, test, writing and worksheets for one unit (window.UNIT).
{const U=UNIT,A=window.ASSETS||'../../assets/',$=s=>document.querySelector(s),app=$('#app');
// pic = picture of a word: a photo if the unit has one (photos:[...] in unit.js, file img/obj/<unit>-<word>.webp), else the drawing; icon = always the drawing
const src=n=>(U.photos||[]).includes(n)?`${A}img/obj/${U.id.slice(4)}-${n}.webp`:`${A}pics/${n}.svg`,pic=(n,c='pic')=>`<img class="${c}" ${(U.photos||[]).includes(n)?'data-photo':''} src="${src(n)}" alt="">`,icon=n=>`<img src="${A}pics/${n}.svg" alt="">`,MOODS='ela-1 ela-2 ela-3 ela-4 ela-5 ela-6 ela-7 ela-8 ela-9 emma-1 emma-2 emma-3 emma-5 emma-6 emma-7 emma-8 emma-9 emma-age5 leo-1 leo-2 leo-3 leo-4 leo-5 leo-6 leo-7 leo-8 leo-9 leo-age5 noah-1 noah-2 noah-3 noah-4 noah-5 noah-6 noah-7 noah-8 noah-9 sofia-1 sofia-2 sofia-3 sofia-5 sofia-6 sofia-7 sofia-8 sofia-9 sofia-age5',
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
const media=q=>(q.clock?clock(q.clock):'')+(q.pic?pic(q.pic):'')+(q.img?face(q.img):'')+(q.photo?`<img class="shot" src="${A}img/obj/${U.id.slice(4)}-${q.photo}.webp" alt="">`:'')+(q.text?`<p class="read">${q.text}</p>`:'');
// Sound: short effects for every answer plus hero lines (only the recordings listed in VOICES). The button in the header turns all of it off; the choice is kept.
const VOICES='',WORDS='',LINES='',HERO=['emma','leo','sofia','ela','noah'];
let ac=null,on=true,talk=null,turn=0,hero='';const buf={};try{on=localStorage.sound!='off'}catch{}
const load=n=>buf[n]||(buf[n]=fetch(`${A}sound/${n}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n))).catch(()=>{delete buf[n]}));
const unlock=()=>{if(!on)return;const C=window.AudioContext||window.webkitAudioContext;if(!C)return;if(!ac){ac=new C();['tap','flip','ok','pair','no','win','lose','tick'].forEach(load)}if(ac.state!='running')ac.resume()};
const hush=()=>{try{talk&&talk.stop()}catch{}talk=null};
const play=(n,wait=0,voice=0)=>{if(!on||!ac)return;const v=view;load(n).then(b=>{if(!b||!on||(voice&&v!=view))return;const s=ac.createBufferSource();s.buffer=b;s.connect(ac.destination);if(voice){hush();talk=s}s.start(ac.currentTime+wait)})};
// a hero says one of the lines; in the tests the five heroes take turns
const speak=(lines,wait)=>{const h=hero||HERO[turn%5],l=lines.map(x=>h+'-'+x).filter(x=>VOICES.split(' ').includes(x));if(l.length)play(l[turn%l.length],wait,1)};
// Spoken text: a recording if there is one (LINES), else the British voice of the phone or computer. Resolves when it ends: true = heard to the end, 'mute' = nothing can be heard here, false = stopped by the pupil.
let said=0,clip=null;const quiet=()=>{said++;if(clip){clip.pause();clip=null}window.speechSynthesis&&speechSynthesis.cancel()};
const gb=()=>{const v=window.speechSynthesis?speechSynthesis.getVoices().filter(v=>/^en/i.test(v.lang)):[];return v.find(x=>/en.GB/i.test(x.lang)&&/google|natural|premium|enhanced/i.test(x.name))||v.find(x=>/en.GB/i.test(x.lang))||v[0]};
window.speechSynthesis&&speechSynthesis.getVoices();
const voices=()=>speechSynthesis.getVoices().length?0:new Promise(y=>{const t=setTimeout(y,1200);speechSynthesis.addEventListener('voiceschanged',()=>{clearTimeout(t);y()},{once:true})});
const tell=(id,text)=>{quiet();const me=said;return new Promise(done=>{const end=ok=>{clearTimeout(w);done(me==said&&(ok?true:'mute'))};let w=setTimeout(()=>end(0),4000+text.length*160);
 if(LINES.split(' ').includes(id)){clip=new Audio(`${A}sound/talk/${id}.mp3`);clip.onended=()=>end(1);clip.onerror=()=>end(0);clip.play().catch(()=>end(0));return}
 if(!window.speechSynthesis)return end(0);const go=()=>{if(me!=said)return end(0);const vo=gb();if(!vo)return end(0);const u=new SpeechSynthesisUtterance(text.replace(/[’]/g,"'"));window._u=u;u.lang='en-GB';u.voice=vo;u.rate=.88;u.onend=()=>end(1);u.onerror=()=>end(0);speechSynthesis.speak(u)};const p=voices();p?p.then(go):go()})};
const MUTE='This phone or computer has no English voice. Read the text.';
const NAME=h=>h[0].toUpperCase()+h.slice(1),word=(k,wait)=>{if(!on)return;const id=U.id.slice(4)+'-'+k;if(WORDS.split(' ').includes(id))play('words/'+id,wait,1);else later(()=>tell(id,U.words.find(w=>w[0]==k)[1]),wait*1000)}; // the new word is spoken after the answer
const RIGHT=['right1','right2','right3','right4'],WRONG=['wrong1','wrong2','wrong3'];
const good=(line,n='ok')=>{play(n);if(line)speak(line,.35)},bad=line=>{play('no');if(line)speak(line,.5)};
const answer=ok=>{turn++;const s=turn%2;ok?good(s&&RIGHT):bad(s&&WRONG)}; // the voice comes with every second answer, so it doesn't get tiring
['pointerdown','keydown','touchend'].forEach(e=>addEventListener(e,unlock,{passive:true}));
{const b=document.createElement('button'),d=()=>{b.setAttribute('aria-pressed',on);b.textContent=on?'Sound on':'Sound off'};b.className='snd';b.onclick=()=>{on=!on;try{localStorage.sound=on?'on':'off'}catch{}if(on){unlock();play('pair')}else{hush();ac&&ac.close();ac=null;for(const k in buf)delete buf[k]}d()};d();$('.top div').append(b)}
const color=c=>document.body.style.setProperty('--c',c);

function home(){color('#7B2D8E');app.innerHTML=`<div class="hero"><div><div class="tag"><small>${U.name}</small><h1>${U.title}</h1></div>${U.cover?`<img class="cover" src="${A}img/${U.cover}.webp" alt="">`:`<div class="cast">${U.open.map(f=>face(f,'')).join('')}</div><div class="props">${U.props.map(p=>pic(p,'')).join('')}</div>`}</div></div><main><p class="lead">${U.intro}</p>
 <nav class="menu">${[['games','game','Games',`${S.clues.length} of 5 stars`,'#B85C00'],...(U.talk?[['talk','mic','Listen & speak','4 activities','#A0308F']]:[]),['test','trophy','Online test','30 questions, 3 levels','#0B7FB5'],['write','memo','Exam practice','Type your answers','#D1006F'],['worksheets','page','Worksheets','PDFs to print','#2A8A37'],...(U.audio.length?[['listen','headphones','Listening',`${U.audio.length} tracks`,'#7B2D8E']]:[]),...(U.videos.length?[['videos','projector','Videos',`${U.videos.length} video${U.videos.length>1?"s":""}`,'#C4122F']]:[])].map(([h,p,t,s,c])=>`<a href="#${h}" style="background:${c}">${icon(p)}${t}<small>${s}</small></a>`).join('')}</nav></main>`}

function games(){color('#7B2D8E');const all=S.clues.length>4;
 app.innerHTML=`<main>${bar('home','Hero games','Win each game. Get a star and a clue!')}<div class="games">${U.race?`<a href="#race" class="two" style="--c:#C4122F"><span class="pair">${face(vary(HERO[UN%5],3),'')}${face(vary(HERO[(UN+2)%5],1),'')}</span><div><h3>Hero Race</h3><small>For two players on one screen</small></div>${pic('trophy','')}</a><a href="#squares" class="two" style="--c:#7B2D8E"><span class="pair">${face(vary(HERO[(UN+3)%5],2),'')}${face(vary(HERO[(UN+4)%5],4),'')}</span><div><h3>Hero Squares</h3><small>For two players or two teams</small></div>${pic('trophy','')}</a>`:''}${U.heroes.map(h=>`<a href="#${h.game}" style="--c:${h.color}">${face(h.face||h.id,'')}<div><h3>${h.title}</h3><small>${h.name} · ${h.power}</small></div>${pic('star',S.clues.includes(h.id)?'':'lock')}</a>`).join('')}
 <a href="#mystery" style="--c:#1b2a6b">${pic('camera','')}<div><h3>The big mystery</h3><small>${all?'You’ve got five stars. Solve it!':`${S.clues.length} of 5 stars`}</small></div>${pic('trophy',S.solved?'':'lock')}</a></div></main>`}

function mystery(){color('#1b2a6b');const got=U.heroes.filter(h=>S.clues.includes(h.id)),all=got.length==U.heroes.length;
 app.innerHTML=`<main>${bar('games','The big mystery',U.mystery.q)}<ul class="clues">${got.map(h=>`<li>${face(h.id,'')}<span>${h.clue}</span></li>`).join('')}</ul>${all?`<div class="sus">${U.mystery.o.map(([i,n,j])=>`<button data-i="${i}">${U.mystery.pics?pic(i,''):face(i,'')}${n}<small>${j||''}</small></button>`).join('')}</div><p class="say" aria-live="polite"></p>`:`<div class="end"><p class="ask">You’ve got ${got.length} of 5 clues. Play the games and find them all!</p><a class="btn" href="#games">Play</a></div>`}</main>`;
 app.querySelectorAll('.sus button').forEach(b=>b.onclick=()=>{if(b.dataset.i!=U.mystery.a){bad();const s=$('.say');s.className='say r';s.textContent=U.mystery.no;return}
  S.solved=1;save();party();hero=U.mystery.pics?'':HERO.includes(U.mystery.a)?U.mystery.a:'';good(['solved'],'win');$('main').innerHTML=`<div class="panel end" style="margin-top:20px">${U.mystery.pics?pic(U.mystery.a):face(U.mystery.a)}<p class="big">Mystery solved!</p><p class="ask">${U.mystery.yes}</p>${pic(U.mystery.end||'star','')}<p class="clue">${U.mystery.more}</p><div class="row"><a class="btn" href="#home">Home</a><a class="btn alt" href="#test">Online test</a></div></div>`;scrollTo(0,0)})}

const H=g=>U.heroes.find(h=>h.game==g);
function frame(h){hero=h.id;color(h.color);app.innerHTML=`<main>${bar('games',h.title,h.how,face(h.face||h.id,''))}<div class="panel" id="g"></div></main>`;return $('#g')}
const party=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const d=document.createElement('div');d.className='party';d.innerHTML=[...Array(36)].map((_,i)=>`<i style="left:${Math.random()*100}%;background:${['#FFD400','#E6007E','#0B7FB5','#3BA648','#7B2D8E'][i%5]};animation-delay:${Math.random()*.6}s"></i>`).join('');document.body.append(d);setTimeout(()=>d.remove(),3400)};
function finish(h,win,text){if(win)party();view++;clearInterval(timer);hush();play(win?'win':'lose');speak([win?'win':'lose'],win?1.3:1);if(win&&!S.clues.includes(h.id)){S.clues.push(h.id);save()}
 $('#g').innerHTML=`<div class="end"><div class="win${win?' jump':''}">${face(h.id+(win?'-2':'-7'),'')}${win?pic('star',''):''}</div><p class="big">${win?'You’ve got a star!':'Good try!'}</p><p>${text}</p>${win?`<p class="clue">${h.clue}</p>`:''}<div class="row"><button id="again" class="${win?'alt':''}">Play again</button>${win?`<a class="btn" href="#${S.clues.length>4?'mystery':'games'}">${S.clues.length>4?'Solve the mystery':'Next game'}</a>`:''}</div></div>`;$('#again').onclick=route}

const G={
match(h,g){const set=mix(U.words).slice(0,6);const cards=mix(set.flatMap(([p,w])=>[{k:p,x:pic(p,''),n:'picture'},{k:p,x:w,n:w}]));let open=[],left=6,moves=0;
 g.innerHTML=`<div class="mem">${cards.map((c,i)=>`<button data-i="${i}" aria-label="card ${i+1}">${pic('star','')}</button>`).join('')}</div><p class="say" aria-live="polite">Tap two cards.</p>`;
 g.querySelector('.mem').onclick=e=>{const b=e.target.closest('button');if(!b||b.className||open.length>1)return;const c=cards[b.dataset.i];b.className='up';b.innerHTML=c.x;open.push([b,c]);if(open.length<2)return play('flip');moves++;
  const[[a,x],[d,y]]=open;if(x.k==y.k){a.className=d.className='done';open=[];left--;turn++;good(0,'pair');word(x.k,.4);$('.say').textContent=`Yes! ${set.find(s=>s[0]==x.k)[1]}`;if(!left)later(()=>finish(h,1,`You found all six pairs in ${moves} turns.`),900)}
  else play('flip'),later(()=>{for(const[b]of open){b.className='';b.innerHTML=pic('star','')}open=[]},1000)}},
spell(h,g){build(h,g,mix(U.spell).slice(0,6).map(([p,w])=>({top:pic(p),parts:[...w],join:''})),'')},
order(h,g){build(h,g,mix(U.order).slice(0,6).map(s=>({top:'',parts:s.split(' '),join:' '})),'sent')},
clock(h,g){let score=0,t=60;const need=8;
 g.innerHTML=`<div class="end"><p class="ask">Get ${need} correct answers in 60 seconds!</p><button id="go">Start</button></div>`;
 $('#go').onclick=()=>{timer=setInterval(()=>{t--;if(t<=5&&t)play('tick');const e=$('#t');if(e)e.style.width=t/60*100+'%';if(t<=0)finish(h,score>=need,`Your score: ${score} correct answers.`)},1000);next()};
 let pool=[];const next=()=>{let top,r,o;if(U.speed){if(!pool.length)pool=mix(U.speed);const[q,...a]=pool.pop();top=`<p class="ask big">${q}</p>`;r=a[0];o=new Set(a)}else{const h1=1+Math.random()*12|0,m=mix([0,30,15,45])[0],rr=say(h1,m);r=rr;o=new Set([r]);while(o.size<3)o.add(say(1+Math.random()*12|0,mix([0,30,15,45])[0]));top=clock([h1,m])}
  g.innerHTML=`<div class="prog"><i id="t" style="width:${t/60*100}%"></i></div><p class="ask">${score} of ${need}</p>${top}<div class="opts" style="margin-top:16px">${mix(o).map(x=>`<button>${x}</button>`).join('')}</div>`;
  let used=0;g.querySelectorAll('.opts button').forEach(b=>b.onclick=()=>{if(used)return;used=1;const ok=b.textContent==r;b.className=ok?'ok':'no';play(ok?'pair':'no');if(!ok)[...g.querySelectorAll('.opts button')].find(x=>x.textContent==r).className='ok';if(ok&&++score>=need)return later(()=>finish(h,1,`${need} correct answers with ${t} seconds left!`),500);later(next,ok?400:1300)})}},
reply(h,g){quiz(g,mix(U.reply).slice(0,6).map(([w,t,o])=>({top:`<div class="scene">${face(w,'')}<p>${t}</p></div>`,o,a:0})),s=>finish(h,s>=5,s>=5?`${s} of 6 correct. What a star!`:`${s} of 6 correct. You need 5 for the clue.`))}};

function build(h,g,items,cls){let i=0;const show=()=>{if(i==items.length)return finish(h,1,`You finished all ${i}.`);const{top,parts,join}=items[i];let t;do t=mix(parts.map((x,k)=>({x,k})));while(t.map(p=>p.x).join()==parts.join());const put=[];
 const draw=()=>{g.innerHTML=prog(i,items.length)+top+`<div class="slots ${cls}">${put.map((p,k)=>`<button data-o="${k}">${p.x}</button>`).join('')}</div><div class="tiles ${cls}">${t.map((p,k)=>put.includes(p)?'':`<button data-k="${k}">${p.x}</button>`).join('')}</div><p class="say" aria-live="polite"></p>`;
  g.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{put.push(t[b.dataset.k]);if(put.length<parts.length)play('tap');draw();check()});g.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{put.splice(b.dataset.o,1);play('tap');draw()})};
 const check=()=>{if(put.length<parts.length)return;const s=$('.say'),ok=put.map(p=>p.x).join(join)==parts.join(join);s.className='say '+(ok?'g':'r');ok?answer(1):bad(['notyet']);if(ok){g.querySelectorAll('.slots button').forEach(b=>b.disabled=true);s.textContent='Yes! '+parts.join(join);later(()=>{i++;show()},1200)}else s.textContent='Not yet. Tap a yellow piece to move it back.'};draw()};show()}

function quiz(g,qs,done){let i=0,score=0;const show=()=>{const q=qs[i];g.innerHTML=prog(i,qs.length)+(q.top||media(q))+(q.q?`<p class="ask">${q.q}</p>`:'')+`<div class="opts">${mix(q.o.map((x,k)=>[x,k])).map(([x,k])=>`<button data-k="${k}">${x}</button>`).join('')}</div><p class="say" aria-live="polite"></p>`;
 const bs=g.querySelectorAll('.opts button');bs.forEach(b=>b.onclick=()=>{const ok=b.dataset.k==q.a;if(ok)score++;answer(ok);bs.forEach(x=>{x.disabled=true;if(x.dataset.k==q.a)x.className='ok'});if(!ok)b.className='no';
  const s=$('.say');g.querySelector('.scene img')?.classList.add(ok?'hop':'shake');s.className='say '+(ok?'g':'r');s.innerHTML=(ok?'Correct!':'The green answer is correct.')+'<br><button id="nx" style="margin-top:8px">Next</button>';$('#nx').onclick=()=>++i<qs.length?show():done(score);$('#nx').focus({preventScroll:true});$('#nx').scrollIntoView({block:'nearest'})})};show()}

// Listen & speak
let mic=null;const stopMic=()=>{const m=mic;mic=null;try{m&&m()}catch{}};
// other faces in every unit, never the same picture on two units' menus
const UN=['r1','r2','t1','t2','t3','t4','t5','t6','t7','t8'].indexOf(U.id.slice(4)),vary=(h,i)=>h+'-'+[7,1,9,2,8][(i+UN+(UN>4?2:0))%5];
const uid=()=>U.id.slice(4),ear=(t='Listen')=>`<button class="ear" id="ear">${icon('speaker')}<span>${t}</span></button>`;
const TALK={
1:['Listen and choose','Listen to the heroes. Tap the right answer.',vary(HERO[(0+UN)%5],0),()=>tl()],
2:['Listen and read','Listen, read and answer the questions.',vary(HERO[(1+UN)%5],2),()=>tr()],
3:['Say the missing word','Look at the picture and say the word.',vary(HERO[(2+UN)%5],4),()=>tg()],
4:['Talk to the heroes','Answer the heroes and hear your voice.',vary(HERO[(3+UN)%5],6),()=>tc()]};
const TC=['#0B7FB5','#2A8A37','#B85C00','#D1006F'];
function talks(){color('#A0308F');app.innerHTML=`<main>${bar('home','Listen & speak','Use your ears and your voice!')}<div class="games">${Object.entries(TALK).map(([i,[t,s,f]])=>`<a href="#talk-${i}" style="--c:${TC[i-1]}">${face(f,'')}<div><h3>${t}</h3><small>${s}</small></div>${pic('star',S['talk'+i]?'':'lock')}</a>`).join('')}</div></main>`}
const stage=i=>{hero='';color(TC[i-1]);const[t,s,f]=TALK[i];app.innerHTML=`<main>${bar('talk',t,s,face(f,''))}<div class="panel" id="g"></div></main>`;return $('#g')};
const fin=(i,big,text,won=1)=>{if(won){S['talk'+i]=1;save();party()}view++;hush();play(won?'win':'lose');speak([won?'great':'wrong3'],won?1.3:1);$('#g').innerHTML=`<div class="end"><div class="win${won?' jump':''}">${face(HERO[turn%5]+(won?'-2':'-7'),'')}${won?pic('star',''):''}</div><p class="big">${big}</p><p>${text}</p><div class="row"><button id="again" class="alt">Try again</button><a class="btn" href="#talk">More activities</a></div></div>`;$('#again').onclick=route;scrollTo(0,0)};
const hear=(id,text,b=$('#ear'))=>{b.classList.add('on');return tell(id,text).then(ok=>{b.classList.remove('on');if(ok=='mute'&&b.isConnected&&!b.parentElement.querySelector('.mute'))b.insertAdjacentHTML('afterend',`<p class="mute">${MUTE}<br>“${text}”</p>`);return ok})};
function tl(){const g=stage(1),L=U.talk.listen;let i=0,score=0;const show=()=>{const q=L[i],id=`${uid()}-l${i+1}`,kind=q.t?'t':q.c?'c':'o';
 g.innerHTML=prog(i,L.length)+`<div class="scene">${face(q.who,'')}<div>${ear()}</div></div><p class="ask">${q.q}</p><div class="opts ${kind=='t'?'':'look'}">${mix(q[kind].map((x,k)=>[x,k])).map(([x,k],n)=>`<button data-k="${k}" ${kind=='t'?'':`aria-label="picture ${n+1}"`}>${kind=='t'?x:kind=='c'?clock(x):x.map(p=>pic(p,'')).join('')}</button>`).join('')}</div><p class="say" aria-live="polite"></p>`;
 $('#ear').onclick=()=>hear(id,q.say);const bs=g.querySelectorAll('.opts button');
 bs.forEach(b=>b.onclick=()=>{quiet();const ok=b.dataset.k==0;if(ok)score++;answer(ok);bs.forEach(x=>{x.disabled=true;if(x.dataset.k==0)x.className='ok'});if(!ok)b.className='no';g.querySelector('.scene img').classList.add(ok?'hop':'shake');
  const s=$('.say');s.className='say '+(ok?'g':'r');s.innerHTML=`${ok?'Correct!':'The green answer is correct.'}<span class="script">“${q.say}”</span><button id="nx">Next</button>`;$('#nx').onclick=()=>++i<L.length?show():fin(1,`${score} out of ${L.length}`,score>=6?'You’ve got super ears!':'Good try! Get 6 points and win the star.',score>=6);$('#nx').focus({preventScroll:true});$('#nx').scrollIntoView({block:'nearest'})})};show()}
function tr(){const g=stage(2),R=U.talk.read;let go=0;
 g.innerHTML=`<h3 class="rt">${R.title}</h3><div class="story">${R.pic?pic(R.pic,'old'):face(R.img,'old')}<div><div class="row">${ear('Listen to the text')}</div><p>${R.s.map((x,k)=>`<button class="line" data-k="${k}">${x.replace(/T-shirt/g,'T\u2011shirt')}</button>`).join(' ')}</p><small>Tap a sentence to hear it again.</small></div></div><div class="row"><button id="qs">Answer the questions</button></div><div id="qz"></div>`;
 const ls=[...g.querySelectorAll('.line')],one=k=>{ls.forEach((l,j)=>l.classList.toggle('on',j==k));return tell(`${uid()}-r${k+1}`,R.s[k])},off=()=>ls.forEach(l=>l.classList.remove('on')),reset=()=>{$('#ear span').textContent='Listen to the text';$('#ear').classList.remove('on')};
 $('#ear').onclick=async()=>{if($('#ear').classList.contains('on')){go++;quiet();off();return reset()}const me=++go;$('#ear').classList.add('on');$('#ear span').textContent='Stop';for(let k=0;k<ls.length;k++){const ok=await one(k);if(me!=go||!ok)break;if(ok=='mute'){$('.story small').textContent=MUTE;break}}if(me==go&&$('#ear')){off();reset()}};
 ls.forEach((l,k)=>l.onclick=async()=>{const me=++go;reset();await one(k);if(me==go)off()});
 $('#qs').onclick=()=>{$('#qs').parentElement.remove();quiz($('#qz'),R.q,s=>fin(2,`${s} out of ${R.q.length}`,s>=4?'You’re a super reader!':'Good try! Get 4 points and win the star.',s>=4));$('#qz').scrollIntoView({behavior:'smooth',block:'nearest'})}}
function tg(){const g=stage(3),L=U.talk.gap,SR=window.SpeechRecognition||window.webkitSpeechRecognition;let i=0,said1=0;const show=()=>{const q=L[i],full=q.q.replace('___',q.a[0]);let miss=0,done=0;
 g.innerHTML=prog(i,L.length)+media(q)+`<p class="ask gap">${q.q.replace('___','<b id="hole">?</b>')}</p>${SR&&!i?'<small class="note">Your browser may send your voice to Google or Apple. You can type the word instead. We don’t keep your voice.</small>':''}${SR?`<div class="mic"><button id="mic" aria-label="Tap and speak">${pic('mic','')}</button><p id="ms" role="status">Tap the microphone and say the word.</p></div>`:''}<form><label for="an">${SR?'Or type the word:':'This browser can’t hear you. Say the word and type it.'}</label><input id="an" autocomplete="off" autocapitalize="off" spellcheck="false"><div class="row"><button>Check</button></div></form><p class="say" aria-live="polite"></p>`;
 const type=()=>$('#an').focus();
 const win=how=>{if(done)return;done=1;stopMic();if(how)said1++;$('#hole').textContent=q.a[0];$('#hole').className='yes';answer(1);g.querySelector('.mic')?.remove();g.querySelector('.note')?.remove();g.querySelector('form').remove();const s=$('.say');s.className='say g';s.innerHTML='Correct! Now listen and repeat.<button id="nx">Next</button>';later(()=>tell(`${uid()}-g${i+1}`,full),900);$('#nx').onclick=()=>{quiet();++i<L.length?show():fin(3,'Well done!',said1?`You said ${said1} of ${L.length} words.`:'You finished all the sentences.')};$('#nx').focus({preventScroll:true})};
 const lose=heard=>{miss++;play('no');const s=$('.say');s.className='say r';s.textContent=heard?`I heard “${heard}”. Try again!`:'I can’t hear you. Try again!';if(miss>2){s.innerHTML+='<button id="help" class="alt">Hear the word</button>';$('#help').onclick=()=>tell(`${uid()}-w${i+1}`,q.a[0])}};
 g.querySelector('form').onsubmit=e=>{e.preventDefault();const v=norm($('#an').value);if(!v)return;q.a.map(norm).includes(v)||v==norm(full)?win(0):lose($('#an').value.trim())};
 if(SR)$('#mic').onclick=()=>{if(mic)return stopMic();quiet();const x=new SR(),v=view;let got=0,err='';x.lang='en-GB';x.maxAlternatives=5;x.interimResults=false;mic=()=>x.abort();$('#mic').classList.add('on');$('#ms').textContent='I’m listening …';
  x.onresult=e=>{got=1;const a=[...e.results[0]].map(r=>norm(r.transcript));if(v!=view||done)return;a.some(t=>q.a.some(w=>(' '+t+' ').includes(' '+norm(w)+' ')))?win(1):lose(a[0])};x.onerror=e=>err=e.error;
  x.onend=()=>{mic=null;const b=$('#mic');if(!b||done||v!=view)return;b.classList.remove('on');$('#ms').textContent='Tap the microphone and say the word.';if(!got&&err!='aborted'){if(/not-allowed|service|network|capture|language/.test(err)){$('#ms').textContent='The microphone doesn’t work here. Type the word.';type()}else lose('')}};
  try{x.start()}catch{mic=null;type()}}};show()}
function tc(){const g=stage(4),L=U.talk.chat;let i=0;const can=navigator.mediaDevices&&window.MediaRecorder;const show=()=>{const q=L[i];let url='';
 g.innerHTML=prog(i,L.length)+`<div class="scene">${face(q.who,'')}<div>${ear()}<p class="line2">${q.say}</p></div></div><p class="ask">${q.m}</p>${can?`<div class="mic"><button id="mic" aria-label="Record">${pic('mic','')}</button><p id="ms" role="status">Tap and answer. Tap again to stop.</p></div>`:'<p>This browser can’t record. Say your answer to a friend!</p>'}<div id="mine"></div><div class="row"><button id="ex" class="alt">Hear an example</button><button id="nx" ${can?'disabled':''}>Next</button></div>${i||!can?'':'<small class="note">Your recording stays on this phone or computer. It goes away when you leave the page.</small>'}`;
 $('#ear').onclick=()=>hear(`${uid()}-d${i+1}`,q.say);$('#ex').onclick=()=>{$('#ex').textContent=q.x;tell(`${uid()}-x${i+1}`,q.x)};
 $('#nx').onclick=()=>{stopMic();quiet();if(url)URL.revokeObjectURL(url);turn++;++i<L.length?show():fin(4,'Great talking!','You talked to all five heroes.')};
 if(can)$('#mic').onclick=async()=>{if(mic)return stopMic();quiet();const v=view,n=i;let st;try{st=await navigator.mediaDevices.getUserMedia({audio:true})}catch{$('#ms').textContent='The microphone is off. Say your answer to a friend!';$('#nx').disabled=false;return}
  const drop=()=>st.getTracks().forEach(t=>t.stop());if(v!=view||n!=i||mic)return drop();const m=new MediaRecorder(st),d=[];m.ondataavailable=e=>d.push(e.data);
  const t=setTimeout(()=>stopMic(),20000);mic=()=>{clearTimeout(t);m.stop()};m.onstop=()=>{drop();if(v!=view||n!=i||!$('#mic'))return;$('#mic').classList.remove('on');$('#ms').textContent='Do you want to try again? Tap the microphone.';if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(new Blob(d,{type:m.mimeType}));play('pair');$('#mine').innerHTML=`<p><b>Listen to your voice:</b></p><audio controls src="${url}"></audio>`;$('#nx').disabled=false};
  m.start();$('#mic').classList.add('on');$('#ms').textContent='Speak now. Tap again to stop.'}};show()}

// Hero Race: two players on one screen. Portrait: they sit face to face (the top half is turned round); landscape: side by side.
const GOAL=8,ALIKE=['cap hat','coat raincoat','coat hoodie','hoodie raincoat','boots trainers','jog trainers','barbecue basket','grandma grandpa','page timetable','dictionary bookshelf','museum gallery','castle tower','tower lighthouse','wardrobe fridge','stairs lighthouse','castle museum','butter cheese','jam honey','cake icecream','honey oil','lettuce cucumber','bear panda','wolf fox','lion tiger','eagle owl','eagle parrot','fox petdog','moon planet','sunrise sun','mountain volcano','ocean waterfall','ocean island','rocket astronaut'];
let duo=['emma','leo'];
// Two players choose their heroes; used by all two-player games
function heroes2(title,sub,how,go,run){const pick=()=>{app.innerHTML=`<main>${bar('games',title,sub)}<div class="picks">${[0,1].map(p=>`<div class="panel p${p}"><h3>Player ${p+1}</h3><div class="faces">${HERO.map(h=>`<button data-p="${p}" data-h="${h}" aria-pressed="${duo[p]==h}" aria-label="Player ${p+1}: ${NAME(h)}" ${duo[1-p]==h?'disabled':''}>${face(h+'-'+(p?9:1),'')}</button>`).join('')}</div><p class="big">${NAME(duo[p])}</p></div>`).join('')}</div>
  <div class="end"><p>${how}</p><div class="row"><button id="go">${go}</button></div></div></main>`;
  app.querySelectorAll('[data-h]').forEach(b=>b.onclick=()=>{duo[b.dataset.p]=b.dataset.h;play('tap');pick();$(`[data-p="${b.dataset.p}"][data-h="${b.dataset.h}"]`).focus()});$('#go').onclick=run};pick();return pick}
// End screen of the two-player games; p = winner, or -1 for a draw
const podium=(p,line,run,pick)=>{view++;keys=null;hush();party();play('win');if(p>=0){hero=duo[p];speak(['race'],1.3);hero=''}const a=p<0?0:p,l=1-a;
  app.innerHTML=`<main><div class="panel end" style="margin-top:20px"><div class="podium ${p<0?'draw':''}"><div class="jump">${face(duo[a]+'-2','')}${p<0?'':pic('trophy','')}</div><div class="${p<0?'jump':''}">${face(duo[l]+(p<0?'-2':'-1'),'')}</div></div><p class="big">${p<0?'It’s a draw!':NAME(duo[p])+' wins!'}</p><p>${line}</p><div class="row"><button id="again">Play again</button><button id="who" class="alt">Change heroes</button><a class="btn alt" href="#games">All games</a></div></div></main>`;scrollTo(0,0);$('#again').onclick=()=>{tidy();run()};$('#who').onclick=()=>{tidy();pick()}};
function race(){hero='';color('#C4122F');
 const run=()=>{view++;hush();const pts=[0,0],lock=[1,1];let bag=[],n=0,cur;
  app.innerHTML=`<div class="race">${[0,1].map(p=>`<section class="side p${p}" aria-label="Player ${p+1}"><div class="lane"><i></i>${[1-p,p].map(q=>`<img data-run="${q}" class="${q==p?'me':''}" src="${A}img/${duo[q]}-${q?9:1}.webp" alt="">`).join('')}${pic('trophy','')}</div><p class="info"><b>${NAME(duo[p])}</b> <span class="pts">0</span></p><div class="q"></div><div class="four"></div></section>`).join('')}<a class="btn quit" href="#games" aria-label="Stop the race">✕</a></div>`;
  const sides=[...app.querySelectorAll('.side')],each=f=>sides.forEach((s,p)=>f(s,p,x=>s.querySelector(x)));
  const move=()=>each((s,p,$)=>{$('.pts').textContent=pts[p];s.querySelectorAll('[data-run]').forEach(i=>i.style.left=`calc((100% - 92px)*${pts[i.dataset.run]/GOAL})`)});
  const say3=k=>{each((s,p,$)=>$('.q').innerHTML=`<p class="count">${k||'Go!'}</p>`);play(k?'tick':'pair');later(k?()=>say3(k-1):next,k?800:600)};
  const next=()=>{if(!bag.length)bag=mix(U.words.filter(w=>!/^num/.test(w[0])));cur=bag.pop();n++;const pics=n%3==0; // every third question: read the word, find the picture
   const near=w=>ALIKE.some(a=>a.split(' ').includes(w[0])&&a.split(' ').includes(cur[0])),wrong=mix(U.words.filter(w=>w[0]!=cur[0]&&w[1]!=cur[1]&&!near(w))).slice(0,3);
   each((s,p,$)=>{lock[p]=0;s.classList.remove('out');$('.q').innerHTML=pics?`<p class="big">${cur[1]}</p>`:pic(cur[0]);const f=$('.four');f.className='four'+(pics?' pics':'');f.innerHTML=mix([cur,...wrong]).map((w,i)=>`<button data-w="${w[0]}" ${pics?`aria-label="picture ${i+1}"`:''}><kbd>${(p?'7890':'1234')[i]}</kbd>${pics?pic(w[0],''):w[1]}</button>`).join('')})};
  const tap=(p,b)=>{if(lock[p]||!b)return;if(b.dataset.w==cur[0]){lock[0]=lock[1]=1;pts[p]++;turn++;hero=duo[p];play('ok');hero='';word(cur[0],.45);move();sides[p].querySelector('.me').classList.add('hop');later(()=>sides[p].querySelector('.me').classList.remove('hop'),900);show();later(pts[p]==GOAL?()=>end(p):next,1700)}
   else{lock[p]=1;b.className='no';sides[p].classList.add('out');play('no');if(lock[1-p]){word(cur[0],.6);show();later(next,1900)}}};
  const show=()=>each(s=>{s.classList.add('shown');s.querySelectorAll('.four button').forEach(b=>{if(b.dataset.w==cur[0])b.className='ok'});later(()=>s.classList.remove('shown'),1600)});
  each((s,p,$)=>{const f=$('.four');f.onpointerdown=e=>{e.preventDefault();tap(p,e.target.closest('button'))};f.onclick=e=>{if(!e.detail)tap(p,e.target.closest('button'))}}); // pointerdown: two fingers at the same time both count
  keys=e=>{const i='12347890'.indexOf(e.key);if(i>-1&&!e.repeat)tap(i>3?1:0,sides[i>3?1:0].querySelectorAll('.four button')[i%4])};
  move();each((s,p,$)=>$('.q').innerHTML='<p class="big">Ready?</p>');const v=view,imgs=[...new Set(U.words.map(w=>w[0]))].map(n=>new Promise(y=>{const i=new Image();i.onload=i.onerror=y;i.src=src(n)}));Promise.race([Promise.all(imgs),new Promise(y=>setTimeout(y,8000))]).then(()=>v==view&&say3(3))};
 const end=p=>podium(p,'What a race! Well done, both of you.',run,pick);
 const pick=heroes2('Hero Race','Two players, one screen. Who is faster?',`Look at the picture. Tap the right word first and your hero runs! The first hero with ${GOAL} points wins.`,'Start the race',run)}

// Hero Squares: noughts and crosses with questions from the online test (levels 1 and 2). Two pupils or two teams take turns.
const ROWS=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function squares(){hero='';color('#7B2D8E');
 const run=()=>{view++;hush();const own=Array(9).fill(-1);let me=0,bag=[],first=1;
  const board=(row=[])=>`<div class="sq3">${own.map((o,i)=>`<button data-i="${i}" class="${o<0?'':'own p'+o}${row.includes(i)?' won':''}" ${o<0&&!row.length?'':'disabled'} aria-label="square ${i+1}${o<0?'':', '+NAME(duo[o])}">${o<0?i+1:face(duo[o]+(o?'-9':'-1'),'')}</button>`).join('')}</div>`;
  const turnbar=()=>`<div class="turns">${[0,1].map(p=>`<div class="p${p} ${p==me?'now':''}">${face(duo[p]+(p?'-9':'-1'),'')}<b>${NAME(duo[p])}</b></div>`).join('')}</div>`;
  const show=msg=>{app.innerHTML=`<main>${bar('games','Hero Squares','Get three squares in a row!')}<div class="panel sqp p${me}">${turnbar()}<p class="ask" aria-live="polite">${msg||''} ${NAME(duo[me])}, choose a square.</p>${board()}</div></main>`;app.querySelectorAll('.sq3 button').forEach(b=>b.onclick=()=>{play('flip');ask(+b.dataset.i)})};
  const ask=i=>{if(!bag.length)bag=first?(first=0,[...mix(U.test[1].q),...mix(U.test[0].q)]):mix([...U.test[0].q,...U.test[1].q]);const q=bag.pop();
   app.innerHTML=`<main>${bar('games','Hero Squares',`Square ${i+1}`)}<div class="panel sqp p${me}">${turnbar()}<div id="g"></div></div></main>`;const g=$('#g');g.innerHTML=`${media(q)}<p class="ask">${q.q}</p><div class="opts">${mix(q.o.map((x,k)=>[x,k])).map(([x,k])=>`<button data-k="${k}">${x}</button>`).join('')}</div><p class="say" aria-live="polite"></p>`;scrollTo(0,0);
   const bs=g.querySelectorAll('.opts button');bs.forEach(b=>b.onclick=()=>{const ok=b.dataset.k==q.a;hero=duo[me];answer(ok);hero='';bs.forEach(x=>{x.disabled=true;if(x.dataset.k==q.a)x.className='ok'});if(!ok)b.className='no';if(ok)own[i]=me;
    const s=$('.say');s.className='say '+(ok?'g':'r');s.innerHTML=`${ok?'Correct! The square is yours.':'The green answer is correct. The square stays free.'}<button id="nx">Next</button>`;$('#nx').focus({preventScroll:true});$('#nx').scrollIntoView({block:'nearest'});
    $('#nx').onclick=()=>{const row=ROWS.find(w=>w.every(x=>own[x]==me));if(ok&&row){app.innerHTML=`<main>${bar('games','Hero Squares','Three in a row!')}<div class="panel sqp p${me}">${turnbar()}${board(row)}</div></main>`;play('pair');return later(()=>podium(me,'Three in a row! Well played, everyone!',run,pick),1300)}
     if(!own.includes(-1)){const n=[0,1].map(p=>own.filter(o=>o==p).length);return podium(n[0]>n[1]?0:1,`${Math.max(...n)} squares to ${Math.min(...n)}. Well played, everyone!`,run,pick)}
     me=1-me;show()}})};
  show()};
 const pick=heroes2('Hero Squares','Two players or two teams. Three in a row!','Choose a square and answer the question. If your answer is right, the square is yours. Get three in a row and win!','Start the game',run)}
let keys=null;addEventListener('keydown',e=>keys&&keys(e));

const stars=n=>`<div class="stars">${[0,1,2].map(i=>pic('star',i<n?'':'lock')).join('')}</div>`;
const LC=['#2A8A37','#0B7FB5','#7B2D8E'];
function levels(kind,title,sub){color('#7B2D8E');app.innerHTML=`<main>${bar('home',title,sub)}<div class="sheet">${U[kind].map((l,i)=>`<div class="panel" style="--c:${LC[i]}">${stars(i+1)}<h3>${l.name}</h3><p>${l.q.length} questions${S[kind+i]!=null?` · best: ${S[kind+i]}`:''}</p><a class="btn" href="#${kind}-${i+1}">Start</a></div>`).join('')}</div></main>`}
function result(kind,i,score,n,extra=''){const key=kind+i;if(!(S[key]>=score)){S[key]=score;save()}const d=new Date(),w=score>=n*.7;hush();play(w?'win':'lose');speak([score==n?'perfect':w?'great':'wrong3'],w?1.3:1);
 $('main').innerHTML=`<div class="panel end" style="margin-top:20px">${pic('trophy','')}<p class="big">${score} out of ${n}</p><p>${score==n?'Perfect! You’re a hero!':score>=n*.7?'Great work!':'Good try! Look at your book and try again.'} ${extra}</p>
 <div class="card"><h3>My result</h3><label>Name and surname<input id="rn" autocomplete="off"></label><div class="two"><label>Class<input id="rc" autocomplete="off"></label><label>Number<input id="rk" autocomplete="off" inputmode="numeric"></label></div><p><b>${U.book} · ${U.name}</b><br>${kind=='test'?'Online test':'Exam practice'}: ${U[kind][i].name}<br>Score: ${score} / ${n}<br>${d.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'})}</p></div><p>Take a screenshot and show it to your teacher.</p>
 <div class="row"><a class="btn alt" href="#${kind}">Levels</a><button id="again">Try again</button></div></div>`;$('#again').onclick=route;scrollTo(0,0)}
function test(i){hero='';color(LC[i]);const l=U.test[i];app.innerHTML=`<main>${bar('test','Online test',l.name)}<div class="panel" id="g"></div></main>`;quiz($('#g'),l.q,s=>result('test',i,s,l.q.length))}
const norm=s=>s.toLowerCase().replace(/[’‘`´]/g,"'").replace(/[.,!?"“”]/g,' ').replace(/\s+/g,' ').trim();
function write(i){hero='';color(LC[i]);const l=U.write[i];let k=0,score=0;const auto=l.q.filter(q=>q.a).length,log=[];
 app.innerHTML=`<main>${bar('write','Exam practice',l.name)}<div class="panel" id="g"></div></main>`;const g=$('#g');
 const show=()=>{if(k==l.q.length)return result('write',i,score,auto,'Your teacher can check these sentences:')||mine();const q=l.q[k];
  g.innerHTML=prog(k,l.q.length)+media(q)+`<p class="ask">${q.q}</p><form><label for="an" hidden>Your answer</label>${q.free?'<textarea id="an" autocapitalize="sentences" spellcheck="false"></textarea>':'<input id="an" autocomplete="off" autocapitalize="off" spellcheck="false">'}<div class="row"><button id="ck">Check</button></div></form><p class="say" aria-live="polite"></p>`;
  g.querySelector('form').onsubmit=e=>{e.preventDefault();const v=$('#an').value.trim(),s=$('.say');if(!v){s.className='say r';s.textContent='Write your answer first.';return}$('#an').disabled=true;
   if(q.free){play('tap');log.push([q.q,v]);s.className='say';s.innerHTML=`<span class="model">Example: ${q.free}</span>`}
   else{const ok=q.a.some(a=>norm(a)==norm(v));if(ok)score++;answer(ok);s.className='say '+(ok?'g':'r');s.innerHTML=ok?'Correct!':`<span>Correct answer: <b>${q.a[0]}</b></span>`}
   const b=$('#ck');b.textContent='Next';b.type='button';b.onclick=()=>{k++;show()};b.focus({preventScroll:true})}};
 const mine=()=>$('.card').insertAdjacentHTML('beforeend',log.map(([q,v])=>`<p><b>${q}</b><br>${esc(v)}</p>`).join(''));show()}
function sheets(){color('#7B2D8E');app.innerHTML=`<main>${bar('home','Worksheets','Download, print and write. Take it to your teacher!')}<div class="sheet">${U.sheets.map(([f,n,t],i)=>`<div class="panel" style="--c:${LC[i]}">${stars(i+1)}<h3>${n}</h3><p>${t}</p><p>25 questions · 2 pages</p>${window.PREVIEW?'<p><b>PDF on the live site</b></p>':`<a class="btn" href="worksheets/${f}" download>Download PDF</a>`}</div>`).join('')}</div></main>`}

function listen(){color('#7B2D8E');app.innerHTML=`<main>${bar('home','Listening',U.audio.length?'Listen to the tracks from your book.':'Coming soon!')}<div class="sheet">${U.audio.map(([f,n,t],i)=>`<div class="panel" id="a${i+1}"><h3>${n}</h3><p>${t}</p><audio controls preload="none" src="${f}" style="width:100%"></audio></div>`).join('')}</div></main>`}
function videos(){color('#C4122F');app.innerHTML=`<main>${bar('home','Videos',U.videos.length?'Watch and learn.':'Coming soon!')}<div class="sheet">${U.videos.map(([f,t,l])=>`<div class="panel"><h3>${t}</h3><p>${l}</p><a class="btn" href="${f}">Watch</a></div>`).join('')}</div></main>`}

const tidy=()=>document.querySelectorAll('.party').forEach(x=>x.remove());
function route(){tidy();keys=null;hush();quiet();stopMic();view++;clearInterval(timer);const h=location.hash.slice(1)||'home',[k,n]=h.split('-');
 if(h=='race'&&U.race)race();else if(h=='squares'&&U.race)squares();else if(G[h])G[h](H(h),frame(H(h)));else if(k=='test'&&U.test[n-1])test(n-1);else if(k=='write'&&U.write[n-1])write(n-1);else if(k=='test')levels('test','Online test','Choose your level.');else if(k=='write')levels('write','Exam practice','Choose your level and type your answers.');else if(k=='talk'&&U.talk)TALK[n]?TALK[n][3]():talks();else if(k=='worksheets')sheets();else if(k=='listen'){listen();const e=$('#a'+n);if(e){e.scrollIntoView();return}}else if(k=='videos')videos();else if(k=='games')games();else if(k=='mystery')mystery();else home();scrollTo(0,0)}
const ahead=(U.photos||[]).map(n=>{const i=new Image();i.src=src(n);return i}); // the photos are there before a game starts
addEventListener('hashchange',route);route()}
