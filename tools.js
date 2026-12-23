(function(){
var el=document.querySelector('[data-tool]');if(!el)return;
var t=el.getAttribute('data-tool'),Q=JSON.parse(el.getAttribute('data-q')),C=JSON.parse(el.getAttribute('data-cfg')),A=[];
var h='';Q.forEach(function(q,i){h+='<div class="qr"><div class="qt"><b>'+q.q+'</b><span>'+q.why+'</span></div><div class="qb" data-i="'+i+'"><button type="button" data-v="y">Yes</button><button type="button" data-v="n">No</button><button type="button" data-v="u">Not sure</button></div></div>';});
el.innerHTML=h+'<div id="res" class="resx" aria-live="polite"></div>';
function esc(s){return s}
function done(){var res=document.getElementById('res'),n=Q.length,out='';
if(t==='billable'){var no=[],un=[],sn=[],su=[];Q.forEach(function(q,i){var a=A[i];if(q.k==='h'){if(a==='n')no.push(q);if(a==='u')un.push(q);}else{if(a==='n')sn.push(q);if(a==='u')su.push(q);}});
var cls,head,sub;
if(no.length){cls='no';head='Not ready to bill';sub='Fix these first: '+no.map(function(q){return q.f}).join('; ')+'.';}
else if(un.length){cls='warn';head='Check first';sub='Confirm before the session: '+un.map(function(q){return q.f}).join('; ')+'.';}
else if(sn.length){cls='warn';head='Can bill, with a warning';sub='Supervision is short. Act in time, and check your payer\'s own consequence for a shortfall.';}
else if(su.length){cls='warn';head='Probably fine';sub='Confirm that supervision is on pace this month.';}
else{cls='yes';head='Can bill today';sub='Approval, credential, payer enrollment, coverage and supervision all look in good shape.';}
out='<div class="vw"><div class="verdict '+cls+'">'+head+'</div><p class="why">'+sub+'</p></div>';}
else{var y=0,gaps=[];Q.forEach(function(q,i){if(A[i]==='y')y++;else gaps.push(q);});
out='<div class="vw"><div class="verdict '+(y===n?'yes':(y>=n-2?'warn':'no'))+'">'+y+' of '+n+' '+C.noun+'</div>';
if(gaps.length){out+='<div class="gaps"><b>'+C.gap+'</b>'+gaps.map(function(q){return '<p><strong>'+q.s+'</strong> '+q.why+'</p>'}).join('')+'</div>';}else{out+='<p class="why">'+C.all+'</p>';}
out+='</div>';}
out+='<p class="vw"><a class="btn-glow" href="'+C.href+'">'+C.cta+'</a></p><p class="cap" style="text-align:center">'+C.note+'</p>';
res.innerHTML=out;res.scrollIntoView({behavior:'smooth',block:'center'});}
el.addEventListener('click',function(e){var b=e.target.closest('button[data-v]');if(!b)return;var g=b.parentNode,i=+g.getAttribute('data-i');A[i]=b.getAttribute('data-v');[].forEach.call(g.children,function(x){x.classList.remove('on')});b.classList.add('on');
var all=true;for(var k=0;k<Q.length;k++){if(!A[k])all=false;}if(all)done();});
})();
