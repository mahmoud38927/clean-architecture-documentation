(function(){
var d=document,r=d.documentElement;
d.getElementById('theme').onclick=function(){var n=r.dataset.theme==='dark'?'light':'dark';r.dataset.theme=n;r.setAttribute('data-bs-theme',n);try{localStorage.setItem('theme',n)}catch(e){}};
d.querySelectorAll('.copy').forEach(function(b){b.onclick=function(){var t=b.closest('figure').querySelector('code').innerText;
 function ok(){b.textContent='تم ✓';setTimeout(function(){b.textContent='نسخ'},1400)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(ok,fb)}else fb();
 function fb(){var a=d.createElement('textarea');a.value=t;d.body.appendChild(a);a.select();try{d.execCommand('copy');ok()}catch(e){}a.remove()}}});
var q=d.getElementById('q'),res=d.getElementById('results');
function norm(s){return s.toLowerCase().replace(/[\u064b-\u065f]/g,'')}
q.oninput=function(){var v=norm(q.value.trim());if(v.length<2){res.hidden=true;return}
 var hits=(window.SEARCH_INDEX||[]).map(function(e){var t=norm(e.t),x=norm(e.x||'');var s=t.indexOf(v)>=0?2:(x.indexOf(v)>=0?1:0);return{e:e,s:s}}).filter(function(h){return h.s}).sort(function(a,b){return b.s-a.s}).slice(0,8);
 res.innerHTML=hits.length?hits.map(function(h){return '<a href="'+h.e.p+'"><b>'+h.e.t.replace(/</g,'&lt;')+'</b><small>'+h.e.pg+'</small></a>'}).join(''):'<div class="none">لا نتائج</div>';res.hidden=false};
d.addEventListener('keydown',function(e){if(e.key==='/'&&!/INPUT|TEXTAREA/.test(d.activeElement.tagName)){e.preventDefault();q.focus()}if(e.key==='Escape'){res.hidden=true;q.blur()}});
d.addEventListener('click',function(e){if(!e.target.closest('.search'))res.hidden=true});
// decision picker
var pk=d.getElementById('picker');
if(pk){var chips=pk.querySelectorAll('.chip'),cards=pk.querySelectorAll('.case'),f=d.getElementById('pf');
 function apply(){var c=pk.dataset.cat||'all',s=norm(f.value.trim());cards.forEach(function(k){var ok=(c==='all'||k.dataset.cat===c)&&(!s||norm(k.innerText).indexOf(s)>=0);k.hidden=!ok});}
 chips.forEach(function(ch){ch.onclick=function(){chips.forEach(function(x){x.classList.remove('on')});ch.classList.add('on');pk.dataset.cat=ch.dataset.cat;apply()}});f.oninput=apply;}
// highlight toc
var links=[].slice.call(d.querySelectorAll('.toc a'));
if(links.length&&'IntersectionObserver' in window){var map={};links.forEach(function(a){map[a.getAttribute('href').slice(1)]=a});
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){a.classList.remove('cur')});var a=map[en.target.id];if(a)a.classList.add('cur')}})},{rootMargin:'-70px 0px -70% 0px'});
 d.querySelectorAll('article h2[id],article h3[id]').forEach(function(h){io.observe(h)})}
})();
