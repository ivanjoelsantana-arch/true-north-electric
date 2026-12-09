/* tne-boot.js: the power-on loader. Inlined right after the hero so it can watch the hero video load.
   1) current runs in on a wire, 2) a spark traces the maple leaf while a line-test meter climbs to 240V,
   3) the leaf strikes like a sign tube, the wordmark wipes in, 4) a seam of light splits the screen open. */
(function(){
  var D=document,B=D.body,boot=D.getElementById('boot');
  try{history.scrollRestoration='manual';}catch(e){}
  if(!boot){B.classList.remove('booting');B.classList.add('go');return;}
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,fast=false;
  try{fast=sessionStorage.getItem('tne-boot')==='1';sessionStorage.setItem('tne-boot','1');}catch(e){}
  var quick=fast||reduce;
  var line=boot.querySelector('.bl-line'),spark=boot.querySelector('.bl-spark'),
      fillR=boot.querySelector('#blClip rect'),txtR=boot.querySelector('#btClip rect'),
      vEl=D.getElementById('bootV'),segs=[].slice.call(D.querySelectorAll('#bootSeg i')),st=D.getElementById('bootSt');
  var L=line.getTotalLength();line.style.strokeDasharray=L;line.style.strokeDashoffset=L;

  // real readiness: fonts, hero video, window load
  var m={f:0,v:0,w:0};
  if(D.fonts&&D.fonts.ready)D.fonts.ready.then(function(){m.f=1;});else m.f=1;
  if(D.readyState==='complete')m.w=1;else addEventListener('load',function(){m.w=1;});
  var hv=D.getElementById('heroV');
  if(hv){if(hv.readyState>=3)m.v=1;else{var ok=function(){m.v=1;};hv.addEventListener('canplay',ok);hv.addEventListener('loadeddata',ok);hv.addEventListener('error',ok);}}else m.v=1;

  var MIN=quick?650:2300,DRAW0=quick?0:260,MAX=5200,H=732,t0=performance.now(),shown=0,done=false;
  requestAnimationFrame(function(){boot.classList.add('on');});

  function tick(t){
    if(done)return;
    var el=Math.max(0,t-t0),timeP=Math.min(1,el/MIN);
    var loadP=el>MAX?1:(m.f*.25+m.v*.5+m.w*.25);
    var target=Math.min(timeP,Math.max(loadP>=.999?1:loadP,.86)); // time can carry it to 86%; the rest waits for real assets
    shown+=(target-shown)*.085;if(target>=1&&shown>.995)shown=1;
    var d=quick?1:Math.min(1,Math.max(0,(el-DRAW0)/(MIN*.84-DRAW0)));
    line.style.strokeDashoffset=L*(1-d);
    if(d>0&&d<1){var pt=line.getPointAtLength(L*d);spark.setAttribute('cx',pt.x);spark.setAttribute('cy',pt.y);spark.style.opacity=1;}else spark.style.opacity=0;
    var h=H*shown;fillR.setAttribute('y',960-h);fillR.setAttribute('height',h);
    vEl.textContent=('00'+Math.round(240*shown)).slice(-3);
    var on=Math.round(shown*segs.length);for(var i=0;i<segs.length;i++)segs[i].classList.toggle('on',i<on);
    if(shown>=1&&d>=1){finish();return;}
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  function anim(dur,fn,cb){var s=performance.now();(function f(t){var k=Math.min(1,(t-s)/dur);fn(1-Math.pow(1-k,3));if(k<1)requestAnimationFrame(f);else if(cb)cb();})(s);}
  function finish(){
    if(done)return;done=true;
    fillR.setAttribute('y',226);fillR.setAttribute('height',740);
    vEl.textContent='240';st.textContent='Live';st.classList.add('live');
    segs.forEach(function(s){s.classList.add('on');});
    boot.classList.add('strike','lit');
    var q=quick?.45:1;
    setTimeout(function(){anim(760*q,function(k){txtR.setAttribute('width',1660*k);});},300*q);
    setTimeout(function(){boot.classList.add('seam');},1250*q);
    setTimeout(function(){
      boot.classList.add('open');B.classList.remove('booting');B.classList.add('go');
      window.scrollTo(0,0);if(window.__lenis&&window.__lenis.scrollTo)window.__lenis.scrollTo(0,{immediate:true});
      if(window.ScrollTrigger)ScrollTrigger.refresh();
    },1550*q);
    setTimeout(function(){if(boot.parentNode)boot.parentNode.removeChild(boot);},1550*q+1400);
  }
  setTimeout(finish,MAX+1800); // never trap the page
})();
