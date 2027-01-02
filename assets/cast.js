/* Start page: the five heroes greet. Each picture is bent softly on a canvas (head, blinking eyes, waving arm);
   without WebGL or with reduced motion the still pictures stay. Arm pictures: assets/img/cast/ (plate | picture | arm mask). */
(function(){
  var box=document.querySelector('.cast');
  if(!box||!window.Promise||!window.requestAnimationFrame||(window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches))return;
  /* n neck pivot and chin line, e eyes [cx,cy,rx,up,down], a elbow and radii, h hands that bounce [cx,cy,rx,ry] */
  var H={
    emma:{n:[172,212,232,178],e:[],a:0,h:0},
    sofia:{n:[178,196,226,160],e:[[153,119,13.5,8,8.2],[204,121,13.5,8.5,8.7]],a:[74,276,22,88],h:0},
    leo:{n:[198,212,238,180],e:[[161.5,129,13,12,10.2],[218,137,14.5,12,10.2]],a:[88,296,22,88],h:0},
    ela:{n:[184,214,250,178],e:[[158,132,14,9.5,8.7],[213.5,133,13.5,8.5,9.7]],a:[74,290,22,88],h:0},
    noah:{n:[172,196,214,160],e:[[144,115,13.5,10.5,9.7],[196,115,13,10.5,9.7]],a:0,h:[172,266,96,62]}
  };
  var VS='attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x+1.,1.-p.y)*170.;gl_Position=vec4(p,0.,1.);}';
  var FS='precision highp float;varying vec2 v;uniform sampler2D t;uniform float wide,bob,tilt,nod,blink,wave,pump;'+
    'uniform vec4 neck,arm,hand;uniform vec3 eA,eB;uniform vec2 eA2,eB2;'+
    'vec3 tx(vec2 q,float k){q=clamp(q,vec2(.75),vec2(339.25));return texture2D(t,vec2((q.x+340.*k)/(340.*wide),q.y/340.)).rgb;}'+
    'vec2 rot(vec2 q,vec2 c,float a){float s=sin(a),k=cos(a);q-=c;return c+vec2(k*q.x+s*q.y,k*q.y-s*q.x);}'+
    'vec2 lid(vec2 q,vec3 e,vec2 f){if(e.z<1.)return q;float u=(q.x-e.x)/e.z;if(abs(u)>=1.)return q;float r=sqrt(1.-u*u),'+
      'T=e.y-f.x*r,B=e.y+f.y*r,L=mix(T,B,blink),w=3.6,k=8.;'+
      'if(q.y>L||q.y<T-k)return q;if(q.y>L-w)return vec2(q.x,q.y-L+T);'+
      'return vec2(q.x,T-k+(q.y-T+k)*(k-w)/(L-w-T+k));}'+
    'void main(){vec2 p=v;p.y+=bob*(1.-p.y/340.);'+
      'vec2 q=p;float s=1.-smoothstep(neck.w,neck.z,q.y);q.y+=nod*s;q=rot(q,neck.xy,tilt*s);'+
      'if(hand.z>0.){vec2 d=(p-hand.xy)/hand.zw;float g=max(0.,1.-dot(d,d));q.y+=pump*g*g;}'+
      'q=lid(q,eA,eA2);q=lid(q,eB,eB2);vec3 c=tx(q,0.);'+
      'if(arm.z>0.){float r=distance(p,arm.xy);vec2 a=rot(p,arm.xy,wave*smoothstep(arm.z,arm.w,r));'+
        'if(a.x>0.&&a.y>0.&&a.x<340.)c=mix(c,tx(a,1.),tx(a,2.).r);}'+
      'gl_FragColor=vec4(c,1.);}';
  var gc=document.createElement('canvas'),gl,U={},list=[],raf=0,until=0,seen=true;gc.width=gc.height=340;
  function sh(k,s){var o=gl.createShader(k);gl.shaderSource(o,s);gl.compileShader(o);return o}
  function init(){
    gl=gc.getContext('webgl',{alpha:false,preserveDrawingBuffer:true});if(!gl)return false;
    var pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));
    gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return false;gl.useProgram(pr);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.bindAttribLocation(pr,0,'p');gl.vertexAttribPointer(gl.getAttribLocation(pr,'p'),2,gl.FLOAT,false,0,0);
    'wide bob tilt nod blink wave pump neck arm hand eA eB eA2 eB2'.split(' ').forEach(function(n){U[n]=gl.getUniformLocation(pr,n)});
    return true}
  function tex(i){var t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,i);
    [[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]]
      .forEach(function(a){gl.texParameteri(gl.TEXTURE_2D,a[0],a[1])});return t}
  function ease(x){x=Math.max(0,Math.min(1,x));return x*x*(3-2*x)}
  function env(t,a,b,f){return ease((t-a)/f)*(1-ease((t-b+f)/f))} /* rises at a, back to rest at b */
  var sin=Math.sin,PI=Math.PI;
  /* t = seconds since this hero's last greeting, l = 0..1 how lively (fades in and out) */
  function pose(n,t,l){
    var o={bob:1.6*sin(t*1.9)*l,tilt:.022*sin(t*1.05)*l,nod:0,blink:0,wave:0,pump:0},g=env(t,.1,3.3,.45),w;
    [.9,3.9,6.6,6.95,10.4,13.8].forEach(function(b){var x=Math.abs(t-b)/.13;if(x<1)o.blink=Math.max(o.blink,1-x*x*x)});
    if(n==='sofia'||n==='ela'){o.wave=g*.17*sin((t-.1)*2*PI*1.35);o.tilt+=g*.045}
    if(n==='leo'){w=g*(.5-.5*Math.cos((t-.1)*2*PI*1.1));o.wave=-.13*w;o.tilt-=g*.035;o.nod-=2*w}
    if(n==='noah'){w=g*(.5-.5*Math.cos((t-.1)*2*PI*1.25));o.pump=11*w;o.nod=-3.5*w;o.tilt+=g*.03*sin(t*3)}
    if(n==='emma'){w=g*sin((t-.1)*2*PI*2.4);o.bob+=2.6*w;o.nod=-1.6*w;o.tilt+=g*.06*sin((t-.1)*2*PI*.6)}
    return o}
  function draw(c,o){
    var h=c.h,z=[0,0,0,0];gl.bindTexture(gl.TEXTURE_2D,c.t);
    gl.uniform1f(U.wide,h.a?3:1);for(var k in o)gl.uniform1f(U[k],o[k]);
    gl.uniform4fv(U.neck,h.n);gl.uniform4fv(U.arm,h.a||z);gl.uniform4fv(U.hand,h.h||z);
    [['eA',h.e[0]],['eB',h.e[1]]].forEach(function(a){var e=a[1]||[0,0,0,0,1.2];gl.uniform3f(U[a[0]],e[0],e[1],e[2]);gl.uniform2f(U[a[0]+'2'],e[3],e[4])});
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);c.x.drawImage(gc,0,0)}
  function frame(now){raf=0;now/=1000;var left=until-now;
    list.forEach(function(c){var t=now-c.s;draw(c,pose(c.n,Math.max(0,t),ease(t)*ease(left)))});
    if(left>0&&seen&&!document.hidden)raf=requestAnimationFrame(frame)}
  function go(){if(!raf&&seen&&!document.hidden)raf=requestAnimationFrame(frame)}
  function greet(c,wait){c.s=performance.now()/1000+(wait||0);until=Math.max(until,c.s+15);go()}
  function start(){
    if(!init())return;
    gc.addEventListener('webglcontextlost',function(){cancelAnimationFrame(raf);raf=-1;list.forEach(function(c){c.c.replaceWith(c.img)})});
    Promise.all([].map.call(box.querySelectorAll('figure'),function(f){return new Promise(function(ok){
      var n=f.className,img=f.querySelector('img'),h=H[n];if(!h||!img)return ok();
      var i=new Image();i.onerror=function(){ok()};
      i.onload=function(){var c=document.createElement('canvas');c.width=c.height=340;c.style.cssText='display:block;width:100%;height:auto;border-radius:3px';
        ok({n:n,h:h,img:img,f:f,c:c,x:c.getContext('2d'),t:tex(i),s:0})};
      i.src=h.a?'assets/img/cast/'+n+'.webp':img.currentSrc||img.src})}))
    .then(function(a){list=a.filter(Boolean);var b=performance.now()/1000;
      list.forEach(function(c,k){draw(c,pose(c.n,0,0));c.img.replaceWith(c.c);greet(c,.3+k*.35);
        c.f.addEventListener('pointerenter',function(){if(performance.now()/1000-c.s>3.4)greet(c)});
        c.f.addEventListener('click',function(){if(performance.now()/1000-c.s>3.4)greet(c)})});
      if(window.IntersectionObserver)new IntersectionObserver(function(e){seen=e[0].isIntersecting;go()}).observe(box);
      document.addEventListener('visibilitychange',go);
      box.castTest=function(n,o){list.forEach(function(c){if(c.n===n)draw(c,o)})}})}
  if(document.readyState==='complete')start();else addEventListener('load',start);
})();
