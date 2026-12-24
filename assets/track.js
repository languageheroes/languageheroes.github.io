// Player on the page behind each listening QR code.
(()=>{const $=i=>document.getElementById(i),a=$('au'),p=$('play'),b=$('bar'),m=$('msg'),f=s=>isFinite(s)?Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'):'0:00';let drag=false;
const draw=()=>{$('now').textContent=f(a.currentTime);$('end').textContent=f(a.duration);if(!drag&&a.duration)b.value=a.currentTime/a.duration*100;b.setAttribute('aria-valuetext',f(a.currentTime))};
const state=()=>{p.classList.toggle('on',!a.paused);p.setAttribute('aria-label',a.paused?'Play':'Pause')};
const fail=()=>{m.textContent='The track did not load. Check your internet and press play again.'};
p.onclick=()=>{if(!a.paused)return a.pause();if(a.error)a.load();m.textContent='';a.play().catch(e=>{if(e.name!='AbortError')fail()})};
['play','pause','ended'].forEach(e=>a.addEventListener(e,state));['timeupdate','loadedmetadata','durationchange'].forEach(e=>a.addEventListener(e,draw));a.addEventListener('error',fail);
b.oninput=()=>{drag=true};b.onchange=()=>{if(a.duration)a.currentTime=b.value/100*a.duration;drag=false;draw()};
$('back').onclick=()=>{a.currentTime=Math.max(0,a.currentTime-5)};
$('slow').onclick=e=>{const s=a.playbackRate==1;a.defaultPlaybackRate=a.playbackRate=s?.8:1;e.currentTarget.setAttribute('aria-pressed',s)};draw()})();
