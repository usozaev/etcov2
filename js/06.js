/* НАША ЭКСПЕРТИЗА — живая схема: ГЧП, цикл BOOT, партнёрская экосистема */
(function(){
  var host=document.getElementById('xpStage');if(!host)return;
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var C=300,R=196,RE=205,NS='http://www.w3.org/2000/svg';
  var BOOT=[['Build','строительство'],['Own','владение'],['Operate','эксплуатация'],['Transfer','передача']];
  var ECO=['Финансирование','Проектирование','Строительство','Эксплуатация'];
  function pt(a,r){var n=a*Math.PI/180;return [C+r*Math.cos(n),C+r*Math.sin(n)]}
  function arc(a,b,r){var p=pt(a,r),q=pt(b,r);return 'M'+p[0]+' '+p[1]+' A'+r+' '+r+' 0 '+(b-a>180?1:0)+' 1 '+q[0]+' '+q[1]}
  var h='<svg viewBox="0 0 600 600"><defs><linearGradient id="xp-grad" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#233C91"/><stop offset=".6" stop-color="#233C91"/><stop offset="1" stop-color="#B455A0"/></linearGradient><clipPath id="xp-clip"><circle id="xpClipA" cx="220" cy="300" r="150"/></clipPath></defs>';
  h+='<g class="sc" data-s="0"><circle class="ppp-a" cx="220" cy="300" r="150"/><circle class="ppp-b" cx="380" cy="300" r="150"/><circle class="ppp-lens" cx="380" cy="300" r="150" clip-path="url(#xp-clip)" fill="url(#xp-grad)"/><text class="ppp-t ta" x="148" y="306">Государство</text><text class="ppp-t tb" x="452" y="306">Бизнес</text><text class="ppp-t lens" x="300" y="306">Проект</text></g>';
  h+='<g class="sc" data-s="1">';
  BOOT.forEach(function(b,i){var v=-90+i*90+4,y=v+82,l=pt(-45+i*90,R+66);
    h+='<g class="boot" data-b="'+i+'"><path class="boot-hit" d="'+arc(v,y,R)+'"/><path class="boot-arc" d="'+arc(v,y,R)+'"/><text class="boot-en" x="'+l[0]+'" y="'+(l[1]-4)+'">'+b[0]+'</text><text class="boot-ru" x="'+l[0]+'" y="'+(l[1]+18)+'">'+b[1]+'</text></g>'});
  h+='<circle class="boot-dot" r="9" cx="300" cy="'+(C-R)+'"/><text class="boot-word" x="300" y="322">'+'BOOT'.split('').map(function(c){return '<tspan>'+c+'</tspan>'}).join('')+'</text></g>';
  h+='<g class="sc" data-s="2"><circle class="eco-orbit" cx="300" cy="300" r="'+RE+'"/>'+ECO.map(function(){return '<line class="eco-link" x1="300" y1="300" x2="300" y2="300"/>'}).join('')+ECO.map(function(){return '<circle class="eco-flow" r="5" cx="300" cy="300"/>'}).join('')+'<circle class="eco-core" cx="300" cy="300" r="74"/><text class="eco-core-t" x="300" y="306">Проект</text></g></svg>';
  h+='<div class="eco-nodes">'+ECO.map(function(n){return '<button type="button" class="eco-node" tabindex="-1">'+n+'</button>'}).join('')+'</div>';
  host.innerHTML=h;

  var scenes=[].slice.call(host.querySelectorAll('.sc')),nodesWrap=host.querySelector('.eco-nodes');
  var A=host.querySelector('.ppp-a'),B=host.querySelector('.ppp-b'),Ln=host.querySelector('.ppp-lens'),Ac=host.querySelector('#xpClipA'),ta=host.querySelector('.ta'),tb=host.querySelector('.tb');
  var boots=[].slice.call(host.querySelectorAll('.boot')),dot=host.querySelector('.boot-dot'),letters=[].slice.call(host.querySelectorAll('.boot-word tspan'));
  var links=[].slice.call(host.querySelectorAll('.eco-link')),flows=[].slice.call(host.querySelectorAll('.eco-flow')),nodes=[].slice.call(nodesWrap.children);
  var steps=[].slice.call(document.querySelectorAll('.xp-step'));
  var active=0,hb=null,hn=null,L=0,Ls=0,sep=70,v=-90,y=-90,last=performance.now(),run=false,raf=0;

  function setActive(i){active=i;
    scenes.forEach(function(s,k){s.classList.toggle('on',k===i)});
    nodesWrap.classList.toggle('on',i===2);nodes.forEach(function(n){n.tabIndex=i===2?0:-1});
    steps.forEach(function(s,k){s.classList.toggle('on',k===i)});
    if(i===0)sep=70;}
  boots.forEach(function(g,k){g.addEventListener('pointerenter',function(){hb=k});g.addEventListener('pointerleave',function(){hb=null})});
  nodes.forEach(function(n,k){function on(){hn=k;links.forEach(function(l,j){l.classList.toggle('on',j===k)});nodes.forEach(function(x,j){x.classList.toggle('on',j===k)})}
    function off(){hn=null;links.forEach(function(l){l.classList.remove('on')});nodes.forEach(function(x){x.classList.remove('on')})}
    n.addEventListener('pointerenter',on);n.addEventListener('pointerleave',off);n.addEventListener('focus',on);n.addEventListener('blur',off)});
  host.addEventListener('pointermove',function(e){var r=host.getBoundingClientRect();L=((e.clientX-r.left)/r.width-.5)*2});
  host.addEventListener('pointerleave',function(){L=0});

  function frame(now){var dt=Math.min(64,now-last)/1000;last=now;
    /* ГЧП: круги сходятся, «Проект» — их пересечение */
    Ls+=(L-Ls)*Math.min(1,dt*8);sep+=((active===0?0:70)-sep)*Math.min(1,dt*(reduce?60:3));
    var ax=C-80-Ls*18-sep,bx=C+80+Ls*18+sep;
    A.setAttribute('cx',ax);Ac.setAttribute('cx',ax);B.setAttribute('cx',bx);Ln.setAttribute('cx',bx);
    ta.setAttribute('x',ax-72);tb.setAttribute('x',bx+72);
    /* BOOT: точка бежит по кругу, при наведении — к своему этапу */
    if(hb!==null){var d=(-45+hb*90-v+540)%360-180;v+=d*Math.min(1,dt*6)}else if(!reduce)v+=dt*40;
    var q=Math.floor((((v+90)%360)+360)%360/90),p=pt(v,R);
    dot.setAttribute('cx',p[0]);dot.setAttribute('cy',p[1]);
    boots.forEach(function(g,k){g.classList.toggle('on',k===q)});letters.forEach(function(t,k){t.classList.toggle('on',k===q)});
    /* экосистема: партнёры медленно вращаются, к центру идут потоки */
    if(!reduce&&hn===null)y+=dt*6;
    var T=now/1000;
    ECO.forEach(function(_,k){var c=pt(y+k*90,RE);nodes[k].style.left=c[0]/6+'%';nodes[k].style.top=c[1]/6+'%';
      links[k].setAttribute('x2',c[0]);links[k].setAttribute('y2',c[1]);
      var g=reduce?.5:(T*.45+k*.25)%1;flows[k].setAttribute('cx',c[0]+(C-c[0])*g);flows[k].setAttribute('cy',c[1]+(C-c[1])*g);flows[k].style.opacity=Math.sin(g*Math.PI)});
    if(run)raf=requestAnimationFrame(frame)}

  new IntersectionObserver(function(es){run=es[0].isIntersecting;cancelAnimationFrame(raf);last=performance.now();if(run)raf=requestAnimationFrame(frame)}).observe(host);
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)setActive(+e.target.dataset.i)})},{rootMargin:'-40% 0px -40% 0px'});
  steps.forEach(function(s){so.observe(s);s.addEventListener('click',function(){setActive(+s.dataset.i)})});
  setActive(0);frame(performance.now());
})();
