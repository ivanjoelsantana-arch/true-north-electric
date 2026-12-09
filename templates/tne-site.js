/* tne-site.js: page behaviours for True North Electric. Loaded after engine/premium2.js. */
(function(){
  'use strict';
  var D=document,W=window,B=D.body;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover=matchMedia('(hover:hover)').matches;
  var touch=D.documentElement.classList.contains('touch');
  var $=function(s,r){return (r||D).querySelector(s);},$$=function(s,r){return [].slice.call((r||D).querySelectorAll(s));};
  var lenis=W.__lenis||null;
  if(lenis&&B.classList.contains('booting')&&lenis.scrollTo)lenis.scrollTo(0,{immediate:true});

  /* ---------- smooth anchors ---------- */
  $$('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(e){
      var id=a.getAttribute('href');if(id.length<2)return;var t=$(id);if(!t)return;
      e.preventDefault();B.classList.remove('menu');
      var off=id==='#top'?0:-70;
      if(lenis)lenis.scrollTo(t,{offset:off,duration:1.4});else W.scrollTo({top:t.getBoundingClientRect().top+scrollY+off,behavior:'smooth'});
    });
  });

  /* ---------- nav ---------- */
  var nav=$('#nav'),mbar=$('#mbar'),quote=$('#quote'),nearQuote=false;
  function onScroll(){
    var y=W.scrollY;nav.classList.toggle('solid',y>40);
    if(mbar)mbar.classList.toggle('show',y>innerHeight*.75&&!nearQuote);
  }
  addEventListener('scroll',onScroll,{passive:true});onScroll();
  if(quote&&mbar)new IntersectionObserver(function(es){nearQuote=es[0].isIntersecting;onScroll();},{threshold:.15}).observe(quote);
  var nm=$('#nmenu');if(nm)nm.addEventListener('click',function(){B.classList.toggle('menu');});

  /* ---------- lazy looping clips: load near view, play only while visible ---------- */
  var vio=new IntersectionObserver(function(es){es.forEach(function(e){
    var v=e.target;
    if(e.isIntersecting){if(!v.src&&v.dataset.src){v.src=v.dataset.src;}var p=v.play();if(p&&p.catch)p.catch(function(){});}
    else if(!v.paused)v.pause();
  });},{rootMargin:'250px 0px'});
  $$('video.lv').forEach(function(v){v.muted=true;vio.observe(v);});
  var hv=$('#heroV');if(hv)new IntersectionObserver(function(es){if(es[0].isIntersecting){var p=hv.play();if(p&&p.catch)p.catch(function(){});}else hv.pause();}).observe(hv);

  /* ---------- agitate: strike out each bad habit as it scrolls past ---------- */
  var agi=$$('#agiList li');
  if(agi.length){
    var aio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var i=agi.indexOf(e.target);setTimeout(function(){e.target.classList.add('cut');},reduce?0:i%3*90);aio.unobserve(e.target);}});},{rootMargin:'0px 0px -28% 0px',threshold:1});
    agi.forEach(function(li){aio.observe(li);});
  }

  /* ---------- objections rail: active worry + live progress line ---------- */
  var obs=$$('.ob'),rail=$$('#rail li'),bar=$('#railBar');
  function setRail(i){
    rail.forEach(function(li,j){li.classList.toggle('on',j===i);});
    if(bar&&rail[i]){var li=rail[i];bar.style.height=(li.offsetTop+li.offsetHeight/2-8)+'px';}
  }
  if(obs.length&&rail.length){
    var oio=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setRail(+e.target.dataset.i);});},{rootMargin:'-42% 0px -52% 0px'});
    obs.forEach(function(o){oio.observe(o);});setRail(0);
  }

  /* ---------- push-through scrub (style F) ----------
     Lightweight scrub: draws only while on screen and only when the frame changes,
     pre-decodes frames, ignores mobile toolbar resizes, caps canvas resolution on touch. */
  (function(){
    var push=$('#push');if(!push)return;
    var pin=$('.pin',push),cv=$('#pushC'),ctx=cv.getContext('2d',{alpha:false});
    var caps=$$('.pcap',push),pb=$('#pushBar'),pp=$('#pushPct');
    var frames=[],N=0,iw=1440,ih=810,cur=0,target=0,drawn=-1,vis=false,running=false,lastW=0,lastH=0,lastP=-1,lastScroll=0;
    var live=!touch&&!reduce;
    function size(force){
      var w=pin.clientWidth,h=pin.clientHeight;
      if(!force&&w===lastW&&Math.abs(h-lastH)<140)return;
      lastW=w;lastH=h;var dpr=Math.min(devicePixelRatio||1,touch?1.5:2);
      cv.width=Math.round(w*dpr);cv.height=Math.round(h*dpr);drawn=-1;draw(true);
    }
    function draw(force){
      if(!N)return;var i=Math.max(0,Math.min(N-1,Math.round(cur)));
      if(!force&&i===drawn)return;var img=frames[i];
      if(!img||!img.ok){img=null;for(var d=1;d<N;d++){var a=frames[i-d],b=frames[i+d];if(a&&a.ok){img=a;break;}if(b&&b.ok){img=b;break;}}}
      if(!img)return;
      var cw=cv.width,ch=cv.height,sc=Math.max(cw/iw,ch/ih),w=iw*sc,h=ih*sc;
      ctx.drawImage(img,(cw-w)/2,(ch-h)/2,w,h);drawn=i;
    }
    function progress(){
      var r=push.getBoundingClientRect(),span=r.height-pin.clientHeight;
      var p=span>0?Math.max(0,Math.min(1,-r.top/span)):0;
      target=p*Math.max(0,N-1);lastScroll=performance.now();
      if(Math.abs(p-lastP)>.001){lastP=p;
        caps.forEach(function(c){c.classList.toggle('in',p>=+c.dataset.from&&p<=+c.dataset.to);});
        if(pb)pb.style.transform='scaleX('+p.toFixed(3)+')';
        if(pp)pp.textContent=('0'+Math.round(p*100)).slice(-2);}
      kick();
    }
    function kick(){if(!running&&vis&&N){running=true;requestAnimationFrame(loop);}}
    function loop(t){
      if(!vis){running=false;return;}
      var aim=target;if(live&&t-lastScroll>160)aim=target+1.8+Math.sin(t/1500)*1.8;
      cur+=(aim-cur)*(touch?.22:.12);
      if(!live&&Math.abs(aim-cur)<.02){cur=aim;draw();running=false;return;}
      draw();requestAnimationFrame(loop);
    }
    new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis){size(false);progress();}},{rootMargin:'200px 0px'}).observe(push);
    addEventListener('scroll',function(){if(vis)progress();},{passive:true});
    addEventListener('resize',function(){size(false);});
    fetch('assets/frames/manifest.json').then(function(r){return r.json();}).then(function(m){
      N=m.count;iw=m.w||iw;ih=m.h||ih;frames=new Array(N);
      var order=[0,N-1,N>>1,N>>2,(3*N)>>2],seen={};order.forEach(function(k){seen[k]=1;});
      for(var k=0;k<N;k++)if(!seen[k])order.push(k);
      function next(){if(!order.length)return;var idx=order.shift(),img=new Image();frames[idx]=img;
        img.src='assets/frames/'+String(idx+1).padStart(4,'0')+'.'+(m.ext||'jpg');
        (img.decode?img.decode():new Promise(function(res){img.onload=res;})).then(function(){img.ok=true;if(vis&&Math.abs(idx-cur)<3)draw(true);next();},next);}
      for(var c=0;c<6;c++)next();
      size(true);progress();
    }).catch(function(){});
  })();

  /* ---------- review carousel: auto-rotating, draggable, infinite ---------- */
  (function(){
    // No cloned strip: each card is its own small GPU layer and wraps around independently,
    // so tablets never repaint one giant moving layer.
    var car=$('#car'),tr=$('#carTrack');if(!car||!tr)return;
    var cards=[].slice.call(tr.children),n=cards.length;if(!n)return;
    var step=0,total=0,base=[],lastR=null;
    function render(force){
      if(!total||(!force&&lastR!==null&&Math.abs(x-lastR)<.05))return;lastR=x;
      for(var i=0;i<n;i++){var p=((base[i]+x)%total+total)%total-step;
        cards[i].style.transform='translate3d('+(p-base[i]).toFixed(1)+'px,0,0)';}
    }
    function measure(){
      cards.forEach(function(c){c.style.transform='';});
      step=n>1?cards[1].offsetLeft-cards[0].offsetLeft:cards[0].offsetWidth+20;total=step*n;
      base=cards.map(function(c){return c.offsetLeft-cards[0].offsetLeft;});
      render(true);
    }
    var x=0,vx=0,drag=false,lastX=0,lastT=0,moved=0,hov=false,resumeAt=0,visible=false,prev=performance.now(),tween=null,axis=null,sx=0,sy=0;
    var AUTO=-34; // px per second, leftwards
    car.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'&&e.button!==0)return;
      drag=true;moved=0;sx=lastX=e.clientX;sy=e.clientY;lastT=performance.now();vx=0;tween=null;
      axis=e.pointerType==='mouse'?'x':null; // touch: decide swipe vs page scroll on first move
      if(axis){car.setPointerCapture(e.pointerId);car.classList.add('grabbing');}
    });
    car.addEventListener('pointermove',function(e){
      if(!drag)return;
      if(!axis){var ax=Math.abs(e.clientX-sx),ay=Math.abs(e.clientY-sy);if(ax<6&&ay<6)return;
        axis=ax>ay?'x':'y';if(axis==='y'){drag=false;return;}try{car.setPointerCapture(e.pointerId);}catch(_){}}
      var now=performance.now(),dx=e.clientX-lastX,dt=Math.max(1,now-lastT);
      x+=dx;moved+=Math.abs(dx);vx=vx*.6+(dx/dt*1000)*.4;lastX=e.clientX;lastT=now;
    });
    function up(){if(!drag)return;drag=false;car.classList.remove('grabbing');if(performance.now()-lastT>90)vx=0;resumeAt=performance.now()+1600;}
    car.addEventListener('pointerup',up);car.addEventListener('pointercancel',up);car.addEventListener('lostpointercapture',up);
    car.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation();}},true);
    car.addEventListener('dragstart',function(e){e.preventDefault();});
    if(hover){car.addEventListener('mouseenter',function(){hov=true;});car.addEventListener('mouseleave',function(){hov=false;});}
    function nudge(dir){var from=x,to=x+dir*step,s=performance.now();vx=0;resumeAt=s+2600;tween=function(t){var k=Math.min(1,(t-s)/700);var e=1-Math.pow(1-k,4);x=from+(to-from)*e;if(k>=1)tween=null;};}
    var pv=$('#carPrev'),nx=$('#carNext');if(pv)pv.addEventListener('click',function(){nudge(1);});if(nx)nx.addEventListener('click',function(){nudge(-1);});
    var running=false;
    function loop(t){
      if(!visible){running=false;return;}
      var dt=Math.min(.05,(t-prev)/1000);prev=t;
      if(tween)tween(t);
      else if(!drag){
        if(Math.abs(vx)>8){x+=vx*dt;vx*=Math.pow(.004,dt);}
        else if(!hov&&!reduce&&t>resumeAt){x+=AUTO*dt;}
      }
      render(false);requestAnimationFrame(loop);
    }
    new IntersectionObserver(function(es){visible=es[0].isIntersecting;if(visible&&!running){running=true;prev=performance.now();requestAnimationFrame(loop);}},{rootMargin:'100px'}).observe(car);
    var rw=innerWidth;addEventListener('resize',function(){if(innerWidth!==rw){rw=innerWidth;measure();}});
    measure();if(D.fonts&&D.fonts.ready)D.fonts.ready.then(measure);
  })();

  /* ---------- services: image follows the cursor ---------- */
  (function(){
    var pv=$('.svc-prev');if(!pv||!hover)return;var imgs=$$('img',pv),mx=innerWidth/2,my=innerHeight/2,px=mx,py=my,run=false;
    $$('.sr').forEach(function(r){
      r.addEventListener('mouseenter',function(){var k=r.dataset.img;if(!k)return;imgs.forEach(function(i){i.classList.toggle('on',i.dataset.k===k);});pv.classList.add('show');px=mx;py=my;if(!run){run=true;follow();}});
      r.addEventListener('mouseleave',function(){pv.classList.remove('show');});
    });
    addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;},{passive:true});
    function follow(){px+=(mx-px)*.14;py+=(my-py)*.14;pv.style.left=px+'px';pv.style.top=py+'px';if(pv.classList.contains('show')||Math.abs(mx-px)>1)requestAnimationFrame(follow);else run=false;}
  })();

  /* ---------- GSAP: horizontal project strip (D) + gentle parallax ---------- */
  if(W.gsap&&W.ScrollTrigger&&!reduce){
    gsap.registerPlugin(ScrollTrigger);
    var mm=gsap.matchMedia();
    if(touch)ScrollTrigger.config({ignoreMobileResize:true});
    mm.add('(min-width: 900px) and (hover:hover) and (pointer:fine)',function(){
      var track=$('#hsTrack');if(!track)return;
      var dist=function(){return Math.max(0,track.scrollWidth-innerWidth);};
      var tw=gsap.to(track,{x:function(){return -dist();},ease:'none',scrollTrigger:{trigger:'#projects',start:'top top',end:function(){return '+='+dist();},scrub:.8,pin:true,anticipatePin:1,invalidateOnRefresh:true}});
      $$('.hp img',track).forEach(function(img){
        gsap.fromTo(img,{xPercent:-5},{xPercent:5,ease:'none',scrollTrigger:{trigger:img.parentElement,containerAnimation:tw,start:'left right',end:'right left',scrub:true}});
      });
    });
    // scroll-linked parallax only with a mouse/trackpad: on touch screens it fights native momentum scrolling
    mm.add('(hover:hover) and (pointer:fine)',function(){
      $$('[data-par]').forEach(function(el){
        gsap.fromTo(el,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}});
      });
      gsap.to('.hero-in',{yPercent:-10,opacity:.25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
    });
    addEventListener('load',function(){ScrollTrigger.refresh();});
    setTimeout(function(){ScrollTrigger.refresh();},1200);
  }

  /* ---------- quote form (front end only: wire to their form endpoint before launch) ---------- */
  var qf=$('#qf');
  if(qf){
    qf.addEventListener('submit',function(e){
      e.preventDefault();
      var name=qf.elements.name,phone=qf.elements.phone,bad=null;
      [name,phone].forEach(function(f){var ok=f.value.trim().length>(f===phone?6:1);f.style.borderColor=ok?'':'var(--red)';if(!ok&&!bad)bad=f;});
      if(bad){bad.focus();return;}
      $('#okName').textContent=name.value.trim().split(/\s+/)[0];
      $('#quote').classList.add('sent');
    });
  }

  /* ---------- footer: drifting snow + rising embers over the engine aurora ---------- */
  (function(){
    var cv=$('#ftP');if(!cv||reduce)return;var ctx=cv.getContext('2d'),ft=cv.parentElement,w=0,h=0,dpr=Math.min(devicePixelRatio||1,2),ps=[],on=false;
    var cs=getComputedStyle(D.documentElement),INK=cs.getPropertyValue('--ink').trim()||'rgb(240,242,246)',RED=cs.getPropertyValue('--red').trim()||'rgb(237,28,36)';
    function size(){w=ft.offsetWidth;h=ft.offsetHeight;cv.width=w*dpr;cv.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);}
    function mk(init){var ember=Math.random()<.26;return{x:Math.random()*w,y:init?Math.random()*h:(ember?h+10:-10),r:ember?Math.random()*1.6+.8:Math.random()*1.8+.5,vy:ember?-(Math.random()*.45+.18):(Math.random()*.32+.1),ph:Math.random()*6.28,sp:Math.random()*.012+.004,a:ember?Math.random()*.6+.35:Math.random()*.45+.15,e:ember};}
    function init(){size();ps=[];var N=Math.round(Math.min(touch?70:110,w/(touch?16:12)));for(var i=0;i<N;i++)ps.push(mk(true));}
    function draw(){
      if(!on)return;ctx.clearRect(0,0,w,h);
      for(var i=0;i<ps.length;i++){var p=ps[i];p.ph+=p.sp;p.y+=p.vy;p.x+=Math.sin(p.ph)*.35;
        if(p.y<-12||p.y>h+12){ps[i]=mk(false);continue;}
        var fade=p.e?Math.min(1,(h-p.y)/80)*Math.min(1,p.y/(h*.35)):Math.min(1,p.y/60);
        ctx.globalAlpha=Math.max(0,p.a*fade);ctx.fillStyle=p.e?RED:INK;
        if(p.e&&!touch){ctx.shadowColor=RED;ctx.shadowBlur=10;}else{ctx.shadowBlur=0;}
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();}
      ctx.globalAlpha=1;ctx.shadowBlur=0;requestAnimationFrame(draw);
    }
    init();addEventListener('resize',function(){init();});
    new IntersectionObserver(function(es){var was=on;on=es[0].isIntersecting;if(on&&!was)requestAnimationFrame(draw);}).observe(ft);
  })();
})();
