(function(){if(typeof NEWS==='undefined'||typeof newsImg==='undefined')return;
  var lead=document.getElementById('newsLead');if(lead){var src=newsImg(NEWS[0]);if(src){lead.classList.add('has-ph');var d=document.createElement('div');d.className='ph';d.style.backgroundImage='url('+src+')';lead.insertBefore(d,lead.firstChild)}}
  [].slice.call(document.querySelectorAll('#newsList > li')).forEach(function(li,i){var n=NEWS[i+1];if(!n)return;var src=newsImg(n);if(!src)return;var b=li.querySelector('button'),t=document.createElement('span');t.className='th';t.setAttribute('aria-hidden','true');t.style.backgroundImage='url('+src+')';b.insertBefore(t,b.firstChild)});
})();
