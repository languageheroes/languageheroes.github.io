/* Start page only: the chorus of the theme song, once per visit, with a Sound off / Sound on button. */
(function(){
  var bar=document.querySelector('header.top>div'),KEY='lh-song-off',DONE='lh-song-played';if(!bar||!window.Audio)return;
  function get(s,k){try{return window[s].getItem(k)}catch(e){return null}}
  function set(s,k,v){try{v?window[s].setItem(k,v):window[s].removeItem(k)}catch(e){}}
  var off=get('localStorage',KEY)==='1',played=get('sessionStorage',DONE)==='1',song=null,busy=false;
  var css=document.createElement('style');
  css.textContent='.song{margin-left:auto;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:6px 16px 6px 12px;border:0;border-radius:999px;background:#FFD23F;color:#3A1247;font:700 17px/1 Fredoka,sans-serif;cursor:pointer;white-space:nowrap}.song:hover{background:#FFE07A}.song:focus-visible{outline:4px solid #1B6FD0;outline-offset:3px}.song svg{width:24px;height:24px;flex:none}@media(max-width:480px){.song{font-size:15px;padding:6px 12px 6px 9px;gap:6px}}';
  document.head.appendChild(css);
  var b=document.createElement('button');b.type='button';b.className='song';bar.appendChild(b);
  function show(){b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 19V5L7.5 9.5z" fill="currentColor"/>'+(off?'<path d="M16 8.5c2 2 2 5 0 7M18.7 6c3.3 3.4 3.3 8.600 0 12"/>':'<path d="M16.500 9.500l5 5M21.500 9.500l-5 5"/>')+'</svg><span>Sound '+(off?'on':'off')+'</span>'}
  function load(){if(!song){song=new Audio('assets/sound/theme-chorus.mp3');song.preload='auto';song.volume=.55}return song}
  function stop(){if(song)song.pause()}
  function play(){
    if(busy)return;busy=true;var s=load();try{s.currentTime=0}catch(e){}
    var p=s.play();function ok(){busy=false;played=true;set('sessionStorage',DONE,'1');quit();if(off)stop()}
    if(p&&p.then)p.then(ok,function(){busy=false});else ok()
  }
  var EV=['pointerup','touchend','click','keydown'];
  function first(e){ /* browsers allow sound only after a tap; a tap on a link opens the link and nothing else */
    if(off||played){quit();return}
    var t=e.target;if(t&&t.closest&&t.closest('a,button'))return;
    if(e.type==='keydown'&&/^(Tab|Shift|Control|Alt|Meta|Escape)$/.test(e.key))return;
    play()
  }
  function quit(){EV.forEach(function(n){document.removeEventListener(n,first,true)})}
  b.addEventListener('click',function(){off=!off;set('localStorage',KEY,off?'1':'');show();if(off)stop();else play()});
  window.addEventListener('pagehide',stop);
  document.addEventListener('visibilitychange',function(){if(document.hidden)stop()});
  show();
  if(!off&&!played){EV.forEach(function(n){document.addEventListener(n,first,true)});load();play()}
})();
