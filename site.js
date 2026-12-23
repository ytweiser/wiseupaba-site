(function(){
var d=document,R=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
d.documentElement.classList.add('js');
function count(el){var to=+el.getAttribute('data-count'),sf=el.getAttribute('data-suffix')||'',t0=null,dur=R?0:1400;
 function f(t){if(!t0)t0=t;var p=dur?Math.min((t-t0)/dur,1):1,e=1-Math.pow(1-p,3);el.textContent=Math.round(to*e)+sf;if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
function ring(c){var C=502.65,p=+c.getAttribute('data-pct');c.style.strokeDashoffset=C*(1-p/100)}
function seq(t){t.querySelectorAll('.lr').forEach(function(r,i){setTimeout(function(){r.classList.add('ok');var b=r.querySelector('.pill');if(b)b.textContent='Done'},R?0:500+i*650)})}
function tiles(t){var a=t.querySelectorAll('i');a.forEach(function(x,i){setTimeout(function(){x.classList.add('d')},R?0:i*120)})}
function go(t){t.classList.add('in');
 if(t.hasAttribute('data-count'))count(t);
 t.querySelectorAll('[data-count]').forEach(count);
 t.querySelectorAll('.fg[data-pct]').forEach(ring);
 t.querySelectorAll('.spark,.bar').forEach(function(x){x.classList.add('in')});
 if(t.classList.contains('ledger'))seq(t);
 if(t.classList.contains('tiles'))tiles(t);
 t.querySelectorAll('.tiles').forEach(tiles);
 t.querySelectorAll('.ledger').forEach(seq);}
var els=d.querySelectorAll('.rv,[data-view]');
if(!('IntersectionObserver' in window)){els.forEach(go)}else{
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){go(e.target);io.unobserve(e.target)}})},{threshold:.01,rootMargin:"0px 0px -6% 0px"});
els.forEach(function(x){io.observe(x)})}
// tabs
d.querySelectorAll('.tabs').forEach(function(T){var b=T.querySelectorAll('.tb'),p=T.querySelectorAll('.tp');
 b.forEach(function(x,i){x.addEventListener('click',function(){b.forEach(function(y){y.classList.remove('on');y.setAttribute('aria-selected','false')});p.forEach(function(y){y.classList.remove('on')});x.classList.add('on');x.setAttribute('aria-selected','true');p[i].classList.add('on')})})});
// clocks demo
var demo=d.getElementById('clocks');
if(demo){var cs=demo.querySelectorAll('.clk'),out=demo.querySelector('.verdict'),why=demo.querySelector('.why');
 function upd(){var bad=null,warn=null;cs.forEach(function(c){var ok=c.getAttribute('data-ok')==='1',k=c.getAttribute('data-kind');
  var fg=c.querySelector('.fg'),rt=c.querySelector('.rt'),rs=c.querySelector('.rs');
  var good=+c.getAttribute('data-good'),badp=+c.getAttribute('data-bad');
  fg.setAttribute('data-pct',ok?good:badp);fg.style.strokeDashoffset=502.65*(1-(ok?good:badp)/100);
  fg.style.stroke=ok?'#5ee0a0':(k==='sup'?'#f0a93b':'#ff6b6b');
  rt.textContent=ok?c.getAttribute('data-goodt'):c.getAttribute('data-badt');rs.textContent=ok?c.getAttribute('data-goods'):c.getAttribute('data-bads');
  c.classList.toggle('bad',!ok);
  if(!ok){if(k==='sup'){warn=c.getAttribute('data-why')}else if(!bad){bad=c.getAttribute('data-why')}}});
  if(bad){out.textContent='Cannot bill today';out.className='verdict no';why.textContent=bad}
  else if(warn){out.textContent='Can bill, with a warning';out.className='verdict warn';why.textContent=warn}
  else{out.textContent='Can bill today';out.className='verdict yes';why.textContent='Approval, credential and supervision are all in good shape.'}}
 cs.forEach(function(c){c.addEventListener('click',function(){c.setAttribute('data-ok',c.getAttribute('data-ok')==='1'?'0':'1');upd()})});
 var oo=new IntersectionObserver(function(es){if(es[0].isIntersecting){upd();oo.disconnect()}},{threshold:.3});oo.observe(demo)}
})();
