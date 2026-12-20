'use strict';
// reveal with stagger
(function(){
  var STATIC = location.search.indexOf('static=1') > -1;
  if (STATIC) document.body.classList.add('static');
  var els = Array.prototype.slice.call(document.querySelectorAll('.rv'));
  els.forEach(function(el,i){ el.style.transitionDelay = Math.min(i*55, 480) + 'ms'; });
  if (STATIC) { els.forEach(function(el){ el.style.transitionDelay='0ms'; el.style.opacity=1; el.style.transform='none'; el.classList.add('in'); }); }
  else requestAnimationFrame(function(){ requestAnimationFrame(function(){ els.forEach(function(el){ el.classList.add('in'); }); }); });
  // ring animation
  document.querySelectorAll('.ring [data-p]').forEach(function(c){
    var p = Number(c.getAttribute('data-p'))||0, len = c.getTotalLength();
    c.style.strokeDasharray = len; c.style.strokeDashoffset = len;
    if (STATIC) { c.style.strokeDashoffset = len*(1-p/100); }
    else setTimeout(function(){ c.style.transition='stroke-dashoffset 1.1s cubic-bezier(.2,.7,.2,1)'; c.style.strokeDashoffset = len*(1-p/100); }, 180);
  });
  // counters
  document.querySelectorAll('[data-count]').forEach(function(el){
    var to = Number(el.getAttribute('data-count'))||0, t0 = null;
    if (STATIC) { el.textContent = to.toLocaleString('en-US'); return; }
    function step(ts){ if(!t0) t0 = ts; var k = Math.min((ts-t0)/900,1); var e = 1-Math.pow(1-k,3);
      el.textContent = Math.round(to*e).toLocaleString('en-US'); if(k<1) requestAnimationFrame(step); }
    requestAnimationFrame(step);
  });
})();
// copy command
document.addEventListener('click', function(ev){
  var b = ev.target.closest && ev.target.closest('.copy');
  if(!b) return;
  var txt = b.getAttribute('data-copy') || (b.parentElement.querySelector('.code')||{}).textContent || '';
  var done = function(){ b.classList.add('done'); setTimeout(function(){ b.classList.remove('done'); }, 1200); };
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(txt.trim()).then(done, done); }
  else { var ta=document.createElement('textarea'); ta.value=txt.trim(); document.body.appendChild(ta); ta.select(); try{document.execCommand('copy');}catch(e){} document.body.removeChild(ta); done(); }
});
// shop tabs (visual only)
document.addEventListener('click', function(ev){
  var t = ev.target.closest && ev.target.closest('.tab');
  if(!t) return;
  var wrap = t.parentElement;
  wrap.querySelectorAll('.tab').forEach(function(x){ x.classList.remove('on'); });
  t.classList.add('on');
});
