/* tne-site.js: page behaviours for True North Electric. Loaded after engine/premium2.js. */
(function(){
  'use strict';
  var D=document,W=window,B=D.body;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hover=matchMedia('(hover:hover)').matches;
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

  /* ---------- push-through scrub (style F) on the engine's living scrub ---------- */
  var push=$('#push');
  if(push&&W.CCC&&CCC.scrub){
    var caps=$$('.pcap',push),pb=$('#pushBar'),pp=$('#pushPct');
    CCC.scrub(push,'assets/frames',{amp:2.4,onProgress:function(p){
      caps.forEach(function(c){c.classList.toggle('in',p>=+c.dataset.from&&p<=+c.dataset.to);});
      if(pb)pb.style.transform='scaleX('+p.toFixed(3)+')';
      if(pp)pp.textContent=('0'+Math.round(p*100)).slice(-2);
    }});
  }

  /* ---------- review carousel: auto-rotating, draggable, infinite ---------- */
  (function(){
    var car=$('#car'),tr=$('#carTrack');if(!car||!tr)return;
    var orig=[].slice.call(tr.children),n=orig.length;
    for(var k=0;k<2;k++)orig.forEach(function(el){var c=el.cloneNode(true);c.setAttribute('aria-hidden','true');tr.appendChild(c);});
    var setW=0,step=0;
    function measure(){setW=tr.children[n].offsetLeft-tr.children[0].offsetLeft;step=tr.children[1].offsetLeft-tr.children[0].offsetLeft;}
    measure();addEventListener('resize',measure);
    var x=-setW,vx=0,drag=false,lastX=0,lastT=0,moved=0,hov=false,resumeAt=0,visible=false,prev=performance.now(),tween=null;
    var AUTO=-34; // px per second, leftwards
    car.addEventListener('pointerdown',function(e){
      if(e.button!==0)return;drag=true;moved=0;lastX=e.clientX;lastT=performance.now();vx=0;tween=null;
      car.setPointerCapture(e.pointerId);car.classList.add('grabbing');
    });
    car.addEventListener('pointermove',function(e){
      if(!drag)return;var now=performance.now(),dx=e.clientX-lastX,dt=Math.max(1,now-lastT);
      x+=dx;moved+=Math.abs(dx);vx=vx*.6+(dx/dt*1000)*.4;lastX=e.clientX;lastT=now;
    });
    function up(){if(!drag)return;drag=false;car.classList.remove('grabbing');resumeAt=performance.now()+1600;}
    car.addEventListener('pointerup',up);car.addEventListener('pointercancel',up);car.addEventListener('lostpointercapture',up);
    car.addEventListener('click',function(e){if(moved>6){e.preventDefault();e.stopPropagation();}},true);
    car.addEventListener('dragstart',function(e){e.preventDefault();});
    if(hover){car.addEventListener('mouseenter',function(){hov=true;});car.addEventListener('mouseleave',function(){hov=false;});}
    function nudge(dir){var from=x,to=x+dir*step,s=performance.now();vx=0;resumeAt=s+2600;tween=function(t){var k=Math.min(1,(t-s)/700);var e=1-Math.pow(1-k,4);x=from+(to-from)*e;if(k>=1)tween=null;};}
    var pv=$('#carPrev'),nx=$('#carNext');if(pv)pv.addEventListener('click',function(){nudge(1);});if(nx)nx.addEventListener('click',function(){nudge(-1);});
    new IntersectionObserver(function(es){visible=es[0].isIntersecting;},{rootMargin:'100px'}).observe(car);
    (function loop(t){
      var dt=Math.min(.05,(t-prev)/1000);prev=t;
      if(visible){
        if(tween)tween(t);
        else if(!drag){
          if(Math.abs(vx)>8){x+=vx*dt;vx*=Math.pow(.004,dt);}
          else if(!hov&&!reduce&&t>resumeAt){x+=AUTO*dt;}
        }
        if(setW>0){while(x>-setW*.5){x-=setW;if(tween){tween=null;}}while(x<-setW*1.5-step){x+=setW;if(tween){tween=null;}}}
        tr.style.transform='translate3d('+x.toFixed(2)+'px,0,0)';
      }
      requestAnimationFrame(loop);
    })(prev);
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
    mm.add('(min-width: 900px)',function(){
      var track=$('#hsTrack');if(!track)return;
      var dist=function(){return Math.max(0,track.scrollWidth-innerWidth);};
      var tw=gsap.to(track,{x:function(){return -dist();},ease:'none',scrollTrigger:{trigger:'#projects',start:'top top',end:function(){return '+='+dist();},scrub:.8,pin:true,anticipatePin:1,invalidateOnRefresh:true}});
      $$('.hp img',track).forEach(function(img){
        gsap.fromTo(img,{xPercent:-5},{xPercent:5,ease:'none',scrollTrigger:{trigger:img.parentElement,containerAnimation:tw,start:'left right',end:'right left',scrub:true}});
      });
    });
    $$('[data-par]').forEach(function(el){
      gsap.fromTo(el,{yPercent:-6},{yPercent:6,ease:'none',scrollTrigger:{trigger:el.parentElement,start:'top bottom',end:'bottom top',scrub:true}});
    });
    // headline drift on the hero as you leave it
    gsap.to('.hero-in',{yPercent:-10,opacity:.25,ease:'none',scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}});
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
    function init(){size();ps=[];var N=Math.round(Math.min(110,w/12));for(var i=0;i<N;i++)ps.push(mk(true));}
    function draw(){
      if(!on)return;ctx.clearRect(0,0,w,h);
      for(var i=0;i<ps.length;i++){var p=ps[i];p.ph+=p.sp;p.y+=p.vy;p.x+=Math.sin(p.ph)*.35;
        if(p.y<-12||p.y>h+12){ps[i]=mk(false);continue;}
        var fade=p.e?Math.min(1,(h-p.y)/80)*Math.min(1,p.y/(h*.35)):Math.min(1,p.y/60);
        ctx.globalAlpha=Math.max(0,p.a*fade);ctx.fillStyle=p.e?RED:INK;
        if(p.e){ctx.shadowColor=RED;ctx.shadowBlur=10;}else{ctx.shadowBlur=0;}
        ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,6.283);ctx.fill();}
      ctx.globalAlpha=1;ctx.shadowBlur=0;requestAnimationFrame(draw);
    }
    init();addEventListener('resize',function(){init();});
    new IntersectionObserver(function(es){var was=on;on=es[0].isIntersecting;if(on&&!was)requestAnimationFrame(draw);}).observe(ft);
  })();
})();
