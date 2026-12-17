/* Страница новостей: список (news.html) и отдельная новость (news.html?id=...) */
(function(){
  var $=function(s){return document.getElementById(s)};
  var PAGE=9;
  var arrow='<svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true"><path d="M1 7h12M8 3l4 4-4 4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* меню на мобильных */
  var nav=$('nav'),bur=$('burger'),mm=$('mm');
  bur.addEventListener('click',function(){var o=mm.hidden;mm.hidden=!o;bur.setAttribute('aria-expanded',String(o));nav.classList.toggle('open',o)});
  document.documentElement.classList.add('solid');

  function card(n){
    var src=newsImg(n);
    return '<li class="np-card"><a href="'+newsUrl(n)+'">'+
      '<span class="np-ph'+(n.fit==='contain'?' fit':'')+'"'+(src?' style="background-image:url('+src+')"':'')+'></span>'+
      '<span class="np-txt"><span class="n-meta"><time datetime="'+n.date+'">'+newsDate(n.date)+'</time><span class="tg">'+n.tag+'</span></span>'+
      '<span class="np-t">'+n.title+'</span><span class="np-x">'+n.text+'</span>'+
      '<span class="np-go">Читать '+arrow+'</span></span></a></li>';
  }

  var id=new URLSearchParams(location.search).get('id');

  /* ---------- одна новость ---------- */
  if(id!==null){
    $('list').hidden=true;
    var n=null;for(var i=0;i<NEWS.length;i++)if(NEWS[i].id===id){n=NEWS[i];break}
    if(!n){$('notfound').hidden=false;document.title='Новость не найдена — Эталонные Концессии';return}
    $('article').hidden=false;
    document.title=n.title.replace(/<[^>]+>/g,'')+' — Эталонные Концессии';
    $('aDate').textContent=newsDate(n.date);$('aDate').setAttribute('datetime',n.date);
    $('aTag').textContent=n.tag;
    $('aTitle').innerHTML=n.title;
    var src=newsImg(n);
    if(src){if(n.fit==='contain')$('aCover').classList.add('fit');$('aImg').src=src;$('aImg').alt=n.title.replace(/<[^>]+>/g,'')}else $('aCover').hidden=true;
    var body=n.body&&n.body.length?n.body:[n.text];
    /* длинный сплошной текст делим на абзацы по ~3 предложения */
    function split(p){if(p.length<600)return [p];
      var s=p.match(/[^.!?…]+(?:[.!?…]+[»"]?|$)\s*/g)||[p],out=[],cur='';
      s.forEach(function(x){cur+=x;if(cur.length>380){out.push(cur.trim());cur=''}});if(cur.trim())out.push(cur.trim());return out}
    $('aBody').innerHTML=body.map(function(p){return /^\s*<(h\d|ul|ol|blockquote|figure|p)\b/i.test(p)?p:split(p).map(function(x){return '<p>'+x+'</p>'}).join('')}).join('');
    if(n.source){var a=$('aSrc');a.href=n.source;a.hidden=false;a.innerHTML='Источник: '+(n.sourceName||n.source.replace(/^https?:\/\/(www\.)?/,'').split('/')[0])+' <svg width="11" height="11" fill="none" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10L10 2M10 2H5M10 2V7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'}
    /* другие новости: сначала того же проекта, затем свежие */
    var rest=NEWS.filter(function(x){return x!==n});
    var rel=rest.filter(function(x){return x.tag===n.tag}).concat(rest.filter(function(x){return x.tag!==n.tag})).slice(0,3);
    if(rel.length)$('related').innerHTML=rel.map(card).join('');else $('related').closest('section').hidden=true;
    scrollTo(0,0);
    return;
  }

  /* ---------- список ---------- */
  var tags=[];NEWS.forEach(function(n){if(tags.indexOf(n.tag)<0)tags.push(n.tag)});tags.sort();
  var cur=new URLSearchParams(location.search).get('tag')||'',shown=PAGE;
  var f=$('filter');
  f.innerHTML=['Все'].concat(tags).map(function(t,i){var v=i?t:'';return '<button type="button" data-t="'+v+'" aria-pressed="'+(v===cur)+'">'+t+'</button>'}).join('');
  f.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;cur=b.dataset.t;shown=PAGE;
    [].forEach.call(f.children,function(x){x.setAttribute('aria-pressed',String(x===b))});render()});
  $('more').addEventListener('click',function(){shown+=PAGE;render()});

  function render(){
    var list=NEWS.filter(function(n){return !cur||n.tag===cur});
    $('grid').innerHTML=list.slice(0,shown).map(card).join('');
    $('empty').hidden=list.length>0;
    $('more').hidden=list.length<=shown;
  }
  render();
})();
