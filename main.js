(function(){
var m=document.querySelector('.menu'),n=document.getElementById('nav');
if(m)m.addEventListener('click',function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o);m.textContent=o?'Close':'Menu'});
var days={Mon:'Monday',Tue:'Tuesday',Wed:'Wednesday',Thu:'Thursday',Fri:'Friday'};
document.querySelectorAll('.week button').forEach(function(b){b.addEventListener('click',function(){
document.querySelectorAll('.week button').forEach(function(x){x.setAttribute('aria-pressed','false')});
b.setAttribute('aria-pressed','true');document.getElementById('weekmsg').textContent='Every '+days[b.textContent]+', the same tech.'})});
var plans={full:{p:'$170+',l:['Chemical balancing','Skimming','Brushing','Vacuuming','Equipment inspections','Two filter cleanings a year']},
chem:{p:'$100+',l:['Water testing','Balancing with premium chemicals','Basket emptying','Equipment checks','Two filter cleanings a year']}};
var inc=document.getElementById('inc');
function setPlan(k){if(!inc)return;document.getElementById('price').innerHTML=plans[k].p+'<small>a month</small>';
inc.innerHTML=plans[k].l.map(function(t){return'<li>'+t+'</li>'}).join('')}
setPlan('full');
document.querySelectorAll('.toggle button').forEach(function(b){b.addEventListener('click',function(){
document.querySelectorAll('.toggle button').forEach(function(x){x.setAttribute('aria-pressed','false')});
b.setAttribute('aria-pressed','true');setPlan(b.dataset.plan)})});
var inp=document.getElementById('area'),res=document.getElementById('areares');
function check(){if(!inp)return;var v=inp.value.trim().toLowerCase();if(!v){res.textContent='';return}
var all=[].slice.call(document.querySelectorAll('.areas2 li')),hit=null;
all.forEach(function(li){li.style.fontWeight='';li.style.color='';if(!hit&&li.textContent.toLowerCase().indexOf(v)>-1)hit=li});
if(hit){hit.style.fontWeight='800';hit.style.color='#1BA59B';res.textContent='Yes. We run routes in '+hit.textContent+'.'}
else res.innerHTML='Not on our list yet. Call <a href="tel:+19515771195" style="color:#BFEDE6">(951) 577-1195</a> and we will tell you.'}
if(inp){document.getElementById('areago').addEventListener('click',check);inp.addEventListener('keydown',function(e){if(e.key==='Enter')check()})}
var w=document.getElementById('qform');
if(w){
var st=0,ans={},steps=w.querySelectorAll('.ws'),bar=document.getElementById('wbar'),back=document.getElementById('wback'),cnt=document.getElementById('wcount');
function show(n){st=n;steps.forEach(function(s){s.hidden=(+s.dataset.s!==n)});
bar.style.width=Math.min(100,(n/5)*100+12)+'%';back.hidden=(n===0||n===5);cnt.textContent=n<5?'Question '+(n+1)+' of 5':'';
var f=steps[n].querySelector('input');if(f&&n>=3)setTimeout(function(){f.focus({preventScroll:true})},60)}
show(0);
w.querySelectorAll('.cards').forEach(function(g,gi){g.querySelectorAll('.card').forEach(function(c){c.addEventListener('click',function(){
g.querySelectorAll('.card').forEach(function(x){x.setAttribute('aria-pressed','false')});c.setAttribute('aria-pressed','true');
var s=+g.closest('.ws').dataset.s;ans[['need','kind','water'][s]]=c.dataset.v;setTimeout(function(){show(s+1)},230)})})});
back.addEventListener('click',function(){show(Math.max(0,st-1))});
function v(id){return(document.getElementById(id).value||'').trim()}
document.getElementById('next3').addEventListener('click',function(){if(!v('f-area')){document.getElementById('e3').hidden=false;document.getElementById('f-area').focus();return}ans.area=v('f-area');show(4)});
document.getElementById('f-area').addEventListener('keydown',function(e){if(e.key==='Enter'){e.preventDefault();document.getElementById('next3').click()}});
document.getElementById('f-name').addEventListener('input',function(){var n=v('f-name').split(' ')[0];document.getElementById('sendit').textContent=n?'Send it, '+n:'Send it'});
document.getElementById('sendit').addEventListener('click',function(){
if(!v('f-name')||!v('f-phone')){document.getElementById('e4').hidden=false;(v('f-name')?document.getElementById('f-phone'):document.getElementById('f-name')).focus();return}
var m="Hey Pool Time, I'm "+v('f-name')+" and I'm in "+ans.area+".\n\nI've got a "+ans.kind+" and the water is "+ans.water+".\n\nI'm looking for "+ans.need+".\n\nCall or text me at "+v('f-phone')+(v('f-email')?", or email "+v('f-email'):"")+"."+(v('f-notes')?"\n\nOne more thing: "+v('f-notes'):"")+"\n\nThanks!\n"+v('f-name');
show(5);location.href='mailto:info@pooltimeriverside.com?subject='+encodeURIComponent('Quote request from '+v('f-name'))+'&body='+encodeURIComponent(m)});
document.getElementById('again').addEventListener('click',function(){ans={};w.querySelectorAll('.card').forEach(function(x){x.setAttribute('aria-pressed','false')});show(0)});
}
})();
