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

  /* ---------- review carousel: auto-rotating, draggable, infinite ----------
     Auto-rotation runs on the browser's compositor (Web Animations API, transform only),
     so it never competes with page scrolling for the main thread. Each card is its own
     small layer looping across the strip; JavaScript only runs while someone drags. */
  (function(){
    var car=$('#car'),tr=$('#carTrack');if(!car||!tr)return;
    var cards=[].slice.call(tr.children),n=cards.length;if(!n||!cards[0].animate)return;
    var SPEED=34,step=0,total=0,DUR=1,anims=[],T=0,playing=false,visible=false,hov=false,resumeTimer=0;
    function setT(t){T=((t%DUR)+DUR)%DUR;for(var i=0;i<n;i++)anims[i].currentTime=T+(n-1-i)/n*DUR;}
    function getT(){return anims.length?anims[0].currentTime-(n-1)/n*DUR:0;}
    function want(){return visible&&!hov&&!reduce&&!drag&&!glide;}
    function sync(){var w=want();if(w&&!playing){anims.forEach(function(a){a.play();});playing=true;}else if(!w&&playing){T=getT();anims.forEach(function(a){a.pause();});setT(T);playing=false;}}
    function build(){
      var keep=anims.length?getT()/DUR:0;
      anims.forEach(function(a){a.cancel();});anims=[];playing=false;
      tr.classList.remove('wa');tr.style.height='';
      step=n>1?cards[1].offsetLeft-cards[0].offsetLeft:cards[0].offsetWidth+20;total=step*n;
      var h=tr.offsetHeight;tr.style.height=h+'px';tr.classList.add('wa');
      DUR=total/SPEED*1000;
      for(var i=0;i<n;i++){
        var a=cards[i].animate([{transform:'translate3d('+(total-step)+'px,0,0)'},{transform:'translate3d('+(-step)+'px,0,0)'}],{duration:DUR,iterations:Infinity,easing:'linear'});
        a.pause();anims.push(a);
      }
      setT(keep*DUR);sync();
    }
    // pointer drag (mouse) / horizontal swipe (touch); vertical swipes fall through to page scroll
    var drag=false,glide=false,axis=null,sx=0,sy=0,lastX=0,lastT=0,vx=0,moved=0,pxToMs=0;
    car.addEventListener('pointerdown',function(e){
      if(e.pointerType==='mouse'&&e.button!==0)return;
      drag=true;glide=false;moved=0;vx=0;sx=lastX=e.clientX;sy=e.clientY;lastT=performance.now();pxToMs=DUR/total;
      axis=e.pointerType==='mouse'?'x':null;
      if(axis){try{car.setPointerCapture(e.pointerId);}catch(_){}car.classList.add('grabbing');}
      sync();
    });
    car.addEventListener('pointermove',function(e){
      if(!drag)return;
      if(!axis){var ax=Math.abs(e.clientX-sx),ay=Math.abs(e.clientY-sy);if(ax<7&&ay<7)return;
        axis=ax>ay?'x':'y';if(axis==='y'){drag=false;sync();return;}try{car.setPointerCapture(e.pointerId);}catch(_){}}
      var now=performance.now(),dx=e.clientX-lastX,dt=Math.max(1,now-lastT);
      setT(T-dx*pxToMs);moved+=Math.abs(dx);vx=vx*.6+(dx/dt*1000)*.4;lastX=e.clientX;lastT=now;
    });
    function up(){
      if(!drag)return;drag=false;car.classList.remove('grabbing');
      if(performance.now()-lastT>90)vx=0;
      if(Math.abs(vx)>60){glide=true;var prev=performance.now();(function g(t){if(!glide)return;var dt=Math.min(.05,(t-prev)/1000);prev=t;setT(T-vx*dt*pxToMs);vx*=Math.pow(.004,dt);if(Math.abs(vx)>20)requestAnimationFrame(g);else{glide=false;later();}})(prev);}
      else later();
    }
    function later(){clearTimeout(resumeTimer);resumeTimer=setTimeout(sync,1400);}
    car.addEventListener('pointerup',up);car.addEventListener('pointercancel',up);car.addEventListener('lostpointercapture',up);
    car.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation();}},true);
    car.addEventListener('dragstart',function(e){e.preventDefault();});
    if(hover){car.addEventListener('mouseenter',function(){hov=true;sync();});car.addEventListener('mouseleave',function(){hov=false;sync();});}
    function nudge(dir){
      if(!anims.length)return;glide=true;sync();clearTimeout(resumeTimer);
      var from=T,to=T-dir*step*(DUR/total),s=performance.now();
      (function tw(t){var k=Math.min(1,(t-s)/650),e=1-Math.pow(1-k,4);setT(from+(to-from)*e);if(k<1)requestAnimationFrame(tw);else{glide=false;later();}})(s);
    }
    var pv=$('#carPrev'),nx=$('#carNext');if(pv)pv.addEventListener('click',function(){nudge(1);});if(nx)nx.addEventListener('click',function(){nudge(-1);});
    new IntersectionObserver(function(es){visible=es[0].isIntersecting;sync();},{rootMargin:'150px'}).observe(car);
    var rw=innerWidth;addEventListener('resize',function(){if(innerWidth!==rw){rw=innerWidth;build();}});
    build();if(D.fonts&&D.fonts.ready)D.fonts.ready.then(build);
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

  /* ---------- map: a shield keeps page scrolling smooth until someone chooses to use the map ---------- */
  (function(){
    var card=$('.map-card'),sh=$('.map-shield');if(!card||!sh)return;
    var fr=$('.map-frame',card);
    sh.addEventListener('click',function(){card.classList.add('live');if(fr)fr.removeAttribute('tabindex');});
    new IntersectionObserver(function(es){if(!es[0].isIntersecting)card.classList.remove('live');}).observe(card);
  })();

  /* ---------- footer: snow + embers are pure CSS now; only pause them while off screen ---------- */
  (function(){
    var ft=$('footer.ft');if(!ft)return;
    new IntersectionObserver(function(es){ft.classList.toggle('fx-on',es[0].isIntersecting);},{rootMargin:'120px 0px'}).observe(ft);
  })();
})();
