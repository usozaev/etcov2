var IMG={"p_perm": ["img/project-perm-1.webp", "img/project-perm-2.webp", "img/project-perm-3.webp"], "p_tyu": ["img/project-tyu-1.webp", "img/project-tyu-2.webp", "img/project-tyu-3.webp"], "p_arh": ["img/project-arh-1.webp", "img/project-arh-2.webp", "img/project-arh-3.webp"], "p_shifa": ["img/project-shifa-1.webp", "img/project-shifa-2.webp", "img/project-shifa-3.webp"], "p_hab": ["img/project-hab-1.webp", "img/project-hab-2.webp", "img/project-hab-3.webp"], "p_sam": ["img/project-sam-1.webp", "img/project-sam-2.webp", "img/project-sam-3.webp"]};
var P=[
 {id:'arh',lp:'l',city:'Архангельск',type:'Кампус',region:'Архангельская область',x:23,y:55.7,st:'active',stt:'В реализации',
  title:'Кампус «Арктическая звезда»',
  s:[['Площадь объекта','125','тыс. м²'],['Вместимость','4300','человек'],['Объем инвестиций','40,9','млрд руб.'],['Срок реализации','22','года']]},
 {id:'perm',lp:'r',city:'Пермь',type:'Кампус',region:'Пермский край',x:28.3,y:70.3,st:'active',stt:'В реализации',
  title:'Межвузовский кампус «Будущее Пармы»',
  s:[['Площадь объекта','161,5','тыс. м²'],['Вместимость','5089','человек'],['Объем инвестиций','41,3','млрд руб.'],['Срок реализации','22,5','года']]},
 {id:'sam',lp:'l',city:'Самара',type:'Кампус',region:'Самарская область',x:21,y:79,st:'active',stt:'В реализации',
  title:'Межуниверситетский кампус',
  s:[['Площадь объекта','157','тыс. м²'],['Вместимость','3524','человек'],['Объем инвестиций','41,3','млрд руб.'],['Срок реализации','20','лет']]},
 {id:'tyu',lp:'r',city:'Тюмень',type:'Кампус',region:'Тюменская область',x:36.8,y:76.8,st:'active',stt:'В реализации',
  title:'Межуниверситетский кампус',
  s:[['Площадь объекта','157','тыс. м²'],['Вместимость','5100','человек'],['Объем инвестиций','42,4','млрд руб.'],['Срок реализации','22','года']]},
 {id:'hab',lp:'l',city:'Хабаровск',type:'Детский центр',region:'Хабаровский край',x:86,y:63.5,st:'dev',stt:'Проектирование',
  title:'Дальневосточный центр отдыха детей',
  s:[['Площадь объекта','22,8','тыс. м²'],['Вместимость','350','детей в смену'],['Объем инвестиций','7,2','млрд руб.'],['Срок реализации','17','лет']]},
 {id:'shifa',lp:'b',city:'«Шифа»',type:'Детский центр',region:'Республика Башкортостан',x:26,y:80.2,st:'dev',stt:'Проектирование',
  title:'Детский центр отдыха «Шифа»',
  s:[['Площадь объекта','14','тыс. м²'],['Вместимость','350','детей в смену'],['Объем инвестиций','3,8','млрд руб.'],['Срок реализации','12','лет']]}
];
(function(){
  /* первый экран: второй кадр — кампус в Архангельске */
  (function(){var box=document.getElementById('slides');if(!box)return;
    ['n1','n2'].forEach(function(k){var src=window['HERO_'+k];var d=document.createElement('div');d.className='slide';d.style.backgroundImage='url('+src+')';box.appendChild(d)})})();
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $=function(s){return document.querySelector(s)};
  var nav=$('#nav');
  function navState(){var on=scrollY>8;nav.classList.toggle('scrolled',on);document.documentElement.classList.toggle('solid',on||nav.classList.contains('open'))}
  addEventListener('scroll',navState,{passive:true});navState();

  var bur=$('#burger'),mm=$('#mm');
  bur.addEventListener('click',function(){var o=mm.hidden;mm.hidden=!o;bur.setAttribute('aria-expanded',String(o));nav.classList.toggle('open',o);navState()});
  mm.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){mm.hidden=true;bur.setAttribute('aria-expanded','false');nav.classList.remove('open');navState()})});

  /* hero slideshow */
  var slides=[].slice.call(document.querySelectorAll('.slide')),cur=0,timer;
  function go(i){slides[cur].classList.remove('on');cur=i;
    var s=slides[cur];s.classList.remove('on');void s.offsetWidth;s.classList.add('on');
    clearTimeout(timer);if(!reduce)timer=setTimeout(function(){go((cur+1)%slides.length)},7000)}
  if(!reduce&&slides.length>1)timer=setTimeout(function(){go(1)},7000);

  /* active nav */
  var links=[].slice.call(document.querySelectorAll('.nav-links a'));
  var so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(l){l.classList.toggle('on',l.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
  ['models','geo','projects','media','team'].forEach(function(id){so.observe(document.getElementById(id))});

  /* counters */
  if(!reduce){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;co.unobserve(e.target);
    var el=e.target,t=+el.dataset.count,s=performance.now(),d=1800;
    (function f(n){var p=Math.min((n-s)/d,1),k=1-Math.pow(1-p,4);el.textContent=Math.round(k*t);if(p<1)requestAnimationFrame(f)})(s)})},{threshold:.6});
    document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el)})}

  /* projects stage */
  var film=$('#film'),stage=$('#stage'),cp=0,shots={};
  P.forEach(function(p,i){
    shots[p.id]=IMG['p_'+p.id].map(function(src,j){var im=document.createElement('img');im.className='shot';im.src=src;im.alt=p.title+', вид '+(j+1);stage.insertBefore(im,stage.firstChild);return im});
    var b=document.createElement('button');b.className='fc';b.type='button';b.setAttribute('role','tab');b.id='fc-'+p.id;
    b.innerHTML='<div class="bar"></div><b>'+p.city+'</b><small>'+p.type+'</small>';
    b.addEventListener('click',function(){showP(i)});
    b.addEventListener('keydown',function(e){var k=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;if(k){e.preventDefault();showP((cp+k+P.length)%P.length);film.children[cp].focus()}});
    film.appendChild(b)});
  function showView(j){var p=P[cp];Object.keys(shots).forEach(function(k){shots[k].forEach(function(im,n){im.classList.toggle('on',k===p.id&&n===j)})});
    [].forEach.call($('#stDots').children,function(d,n){d.setAttribute('aria-pressed',String(n===j))});
  }
  function showP(i){cp=i;var p=P[i];
    [].forEach.call(film.children,function(b,k){b.setAttribute('aria-selected',String(k===i));b.tabIndex=k===i?0:-1});
    stage.setAttribute('aria-labelledby','fc-'+p.id);
    
    $('#stType').textContent=p.region;var _ss=document.getElementById('stStat');if(!_ss){_ss=document.createElement('span');_ss.id='stStat';_ss.className='st-stt';document.getElementById('stType').parentNode.appendChild(_ss)}_ss.textContent=p.stt;
    
    $('#stTitle').textContent=p.title;
    $('#stStats').innerHTML=p.s.map(function(x){return '<div><b>'+x[1]+'<small>'+x[2]+'</small></b><span>'+x[0]+'</span></div>'}).join('');
    var body=$('#stBody');body.classList.remove('anim-in');void body.offsetWidth;if(!reduce)body.classList.add('anim-in');
    $('#stDots').innerHTML=IMG['p_'+p.id].map(function(_,k){return '<button type="button" aria-label="Фото '+(k+1)+'" aria-pressed="false"></button>'}).join('');
    [].forEach.call($('#stDots').children,function(d,k){d.addEventListener('click',function(){showView(k)})});
    showView(0)}
  $('#pPrev').onclick=function(){showP((cp-1+P.length)%P.length)};
  $('#pNext').onclick=function(){showP((cp+1)%P.length)};
  showP(0);
  function openP(id){var i=P.findIndex(function(p){return p.id===id});showP(i);document.getElementById('projects').scrollIntoView({behavior:reduce?'auto':'smooth'})}

  /* geography — 3D-выделение региона как на et-co.ru */
  var REG={"perm": {"x": 25.312, "y": 64.63, "w": 6.0, "h": 10.289, "src": "img/map-perm-1.png"}, "shifa": {"x": 23.5, "y": 74.705, "w": 5.375, "h": 10.932, "src": "img/map-shifa-1.png"}, "tyu": {"x": 32.938, "y": 71.811, "w": 7.875, "h": 10.397, "src": "img/map-tyu-1.png"}, "sam": {"x": 19.25, "y": 76.313, "w": 3.75, "h": 5.466, "src": "img/map-sam-1.png"}, "arh": {"x": 18.5, "y": 22.186, "w": 23.0, "h": 41.158, "src": "img/map-arh-1.png"}, "hab": {"x": 77.5, "y": 40.836, "w": 14.5, "h": 32.69, "src": "img/map-hab-1.png"}};
  var ORD=["perm", "shifa", "tyu", "sam", "arh", "hab"];
  var map=$('#map'),pop=$('#pop'),base=map.querySelector('img'),items={},hovered=null,locked=null;
  P.forEach(function(p){
    var b=document.createElement('button');b.className='pin';b.type='button';b.style.left=p.x+'%';b.style.top=p.y+'%';b.setAttribute('aria-label',p.type+' '+p.city);b.innerHTML='<i></i>';
    var l=document.createElement('span');l.className='plabel '+p.lp;l.style.left=p.x+'%';l.style.top=p.y+'%';l.textContent=p.city;
    var layers=[],R0=REG[p.id];
    if(R0){var d=document.createElement('div');d.className='rg';d.style.cssText='left:'+R0.x+'%;top:'+R0.y+'%;width:'+R0.w+'%;height:'+R0.h+'%';var g=document.createElement('i');g.style.cssText='-webkit-mask-image:url('+R0.src+');mask-image:url('+R0.src+')';d.appendChild(g);map.insertBefore(d,base.nextSibling);layers.push(d)}
    map.appendChild(b);map.appendChild(l);
    items[p.id]={p:p,pin:b,label:l,layers:layers};
    b.addEventListener('mouseenter',function(){hover(p.id)});l.addEventListener('mouseenter',function(){hover(p.id)});
    b.addEventListener('mouseleave',function(){hover(null)});l.addEventListener('mouseleave',function(){hover(null)});
    b.addEventListener('click',function(e){e.stopPropagation();lock(p.id)});l.addEventListener('click',function(e){e.stopPropagation();lock(p.id)});
    b.addEventListener('focus',function(){hover(p.id)});b.addEventListener('blur',function(){hover(null)});
  });
  function paint(){var id=hovered||locked;
    Object.keys(items).forEach(function(k){var it=items[k],on=k===id;it.pin.classList.toggle('hl',on);it.label.classList.toggle('hl',on);it.layers.forEach(function(d){d.classList.toggle('on',on)})});
    if(!id){pop.classList.remove('show','lock');return}
    var p=items[id].p,R1=REG[id],mode=id==='hab'?'sl':id==='arh'?'sr':'up';pop.classList.toggle('sr',mode==='sr');pop.classList.toggle('sl',mode==='sl');if(mode==='sl'){pop.style.left=(R1.x-1)+'%';pop.style.top=p.y+'%'}else if(mode==='sr'){pop.style.left=(p.x+8)+'%';pop.style.top=p.y+'%'}else{pop.style.left=(R1.x+R1.w/2)+'%';pop.style.top=(R1.y-1)+'%'}pop.querySelector('img').src=IMG['p_'+p.id][0];
    pop.querySelector('div').innerHTML=p.type+' '+p.city+'<span>'+p.region+'</span>'+(locked===id?'<button type="button" class="go" data-open="'+p.id+'">Смотреть проект →</button>':'');
    pop.classList.add('show');pop.classList.toggle('lock',locked===id)}
  function hover(id){hovered=id;paint()}
  function lock(id){locked=id;hovered=null;paint();var g=pop.querySelector('.go');locked=null;if(g)g.click();paint()}
  pop.addEventListener('click',function(e){var g=e.target.closest('[data-open]');if(g){openP(g.dataset.open)}});
  (function(){var lw=400,lh=233,data=null;
    var im=new Image();im.onload=function(){try{var c=document.createElement('canvas');c.width=lw;c.height=lh;var x=c.getContext('2d');x.drawImage(im,0,0);data=x.getImageData(0,0,lw,lh).data}catch(e){}};im.src='img/map-mask-1.png';
    function at(e){if(!data)return null;var r=base.getBoundingClientRect(),u=Math.floor((e.clientX-r.left)/r.width*lw),v=Math.floor((e.clientY-r.top)/r.height*lh);if(u<0||v<0||u>=lw||v>=lh)return null;var k=data[(v*lw+u)*4];return k?ORD[k-1]:null}
    map.addEventListener('mousemove',function(e){if(e.target.closest('.pin,.plabel,.pop'))return;var id=at(e);map.classList.toggle('hov',!!id);if(id!==hovered)hover(id)});
    map.addEventListener('mouseleave',function(){map.classList.remove('hov');hover(null)});
    map.addEventListener('click',function(e){if(e.target.closest('.pin,.plabel,.pop'))return;var id=at(e);if(id)lock(id);else{locked=null;paint()}});
  })();

  /* news */
  (function(){
    var fmt=newsDate;
    var plus='<svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true"><path d="M6 1v10M1 6h10" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>';
    var arrow='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    var L=NEWS[0];
    $('#newsLead').innerHTML='<span class="n-new">Последняя публикация</span><div class="n-meta"><time datetime="'+L.date+'">'+fmt(L.date)+'</time><span class="tg">'+L.tag+'</span></div><h3>'+L.title+'</h3><p>'+L.text+'</p><a class="rd" href="'+newsUrl(L)+'">Читать полностью '+arrow+'</a>';
    var ul=$('#newsList');
    NEWS.slice(1,5).forEach(function(n,i){var li=document.createElement('li');var id='nx'+i;
      li.innerHTML='<button type="button" aria-expanded="false" aria-controls="'+id+'"><div class="n-meta"><time datetime="'+n.date+'">'+fmt(n.date)+'</time><span class="tg">'+n.tag+'</span></div><h4>'+n.title+'</h4><span class="pm">'+plus+'</span></button><div class="ex" id="'+id+'"><div><p>'+n.text+'</p><a class="rd" href="'+newsUrl(n)+'">Читать полностью '+arrow+'</a></div></div>';
      var b=li.firstChild;b.addEventListener('click',function(){var o=!li.classList.contains('open');li.classList.toggle('open',o);b.setAttribute('aria-expanded',String(o))});
      ul.appendChild(li)});
  })();


  /* partners: logo in the centre lights up */
  (function(){var mq=document.querySelector('.marquee'),cells=[].slice.call(mq.querySelectorAll('.logo-cell')),last=null,i0=0;
    if(reduce){setInterval(function(){cells.forEach(function(c,k){c.classList.toggle('lit',k===i0)});i0=(i0+1)%(cells.length/2)},1800);return}
    (function tick(){var r=mq.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight){var cx=r.left+r.width/2,best=null,bd=1e9;
      cells.forEach(function(c){var b=c.getBoundingClientRect(),d=Math.abs(b.left+b.width/2-cx);if(d<bd){bd=d;best=c}});
      if(best!==last){if(last)last.classList.remove('lit');best.classList.add('lit');last=best}}
      requestAnimationFrame(tick)})();
  })();

  /* reveal below the fold */
  if(!reduce&&'IntersectionObserver' in window){var rv=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');rv.unobserve(e.target)}})},{threshold:.12});
    document.querySelectorAll('.rv').forEach(function(el,i){if(el.getBoundingClientRect().top>innerHeight){el.classList.add('pre');el.style.transitionDelay=((i%3)*.08)+'s';rv.observe(el)}})}

})();

/* ПРОЕКТ НА ВЕСЬ ЭКРАН: открывается кнопкой «Смотреть проект», нажатием на фото проекта и из подсказки на карте */
(function(){
  var pv=document.getElementById('pv'),g=document.getElementById('pvG'),th=document.getElementById('pvTh'),cur=0,img=0,last=null;
  function $(id){return document.getElementById(id)}
  function selImg(k){var ims=g.querySelectorAll(':scope>img');img=(k+ims.length)%ims.length;ims.forEach(function(x,n){x.classList.toggle('on',n===img)});[].forEach.call(th.children,function(b,n){b.setAttribute('aria-pressed',String(n===img))})}
  function fill(i){cur=(i+P.length)%P.length;var p=P[cur],srcs=IMG['p_'+p.id];
    g.querySelectorAll(':scope>img').forEach(function(x){x.remove()});
    srcs.forEach(function(src,k){var im=document.createElement('img');im.src=src;im.alt=p.title+', вид '+(k+1);g.insertBefore(im,$('pvPrevImg'))});
    th.innerHTML=srcs.map(function(src,k){return '<button type="button" aria-label="Фото '+(k+1)+'" aria-pressed="false"><img src="'+src+'" alt=""></button>'}).join('');
    [].forEach.call(th.children,function(b,k){b.onclick=function(){selImg(k)}});selImg(0);
    $('pvR').textContent=p.region+' · '+p.type;$('pvT').textContent=p.title;
    var st=$('pvS');st.textContent=p.stt;st.className='status '+(p.st==='dev'?'dev':'active');
    $('pvD').innerHTML=p.s.map(function(x){return '<div><b>'+x[1]+'<small>'+x[2]+'</small></b><span>'+x[0]+'</span></div>'}).join('');
    var pr=P[(cur-1+P.length)%P.length],nx=P[(cur+1)%P.length];
    $('pvPrev').innerHTML='← <span><small>Предыдущий</small>'+pr.city+'</span>';$('pvNext').innerHTML='<span><small>Следующий</small>'+nx.city+'</span> →'}
  function open(i){last=document.activeElement;fill(i);pv.hidden=false;void pv.offsetWidth;pv.classList.add('on');document.documentElement.classList.add('lock');$('pvX').focus()}
  function close(){pv.classList.remove('on');document.documentElement.classList.remove('lock');setTimeout(function(){pv.hidden=true},900);if(last)last.focus()}
  function curStage(){var t=document.querySelector('.fc[aria-selected="true"]');return t?P.findIndex(function(p){return 'fc-'+p.id===t.id}):0}
  $('stOpen').onclick=function(){open(curStage())};
  
  document.getElementById('map').addEventListener('click',function(e){var g2=e.target.closest('[data-open]');if(g2){e.stopPropagation();open(P.findIndex(function(p){return p.id===g2.dataset.open}))}},true);
  $('pvX').onclick=close;$('pvPrev').onclick=function(){fill(cur-1)};$('pvNext').onclick=function(){fill(cur+1)};
  $('pvPrevImg').onclick=function(){selImg(img-1)};$('pvNextImg').onclick=function(){selImg(img+1)};
  document.addEventListener('keydown',function(e){if(pv.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowRight')selImg(img+1);if(e.key==='ArrowLeft')selImg(img-1)});
})();
