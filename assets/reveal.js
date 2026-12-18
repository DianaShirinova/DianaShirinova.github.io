/* Soft reveal of artwork cards as they enter the viewport */
(function(){
  function sc(){ document.body.classList.toggle('scrolled', window.scrollY > 40); }
  window.addEventListener('scroll', sc, { passive: true }); document.addEventListener('DOMContentLoaded', sc);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.documentElement.classList.add('js-reveal');

  /* reveal cards as they enter */
  var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function(es){
    es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 }) : null;
  function watch(root){
    root.querySelectorAll && root.querySelectorAll('.feat-card:not(.in),.gallery-card:not(.in),.row:not(.in)').forEach(function(c){
      if(io){ io.observe(c); } else { c.classList.add('in'); }
    });
  }
  new MutationObserver(function(ms){ ms.forEach(function(m){ m.addedNodes.forEach(function(n){
    if(n.nodeType===1){ if(n.matches('.feat-card,.gallery-card,.row')){ io ? io.observe(n) : n.classList.add('in'); } else watch(n); }
  }); }); sweep(); }).observe(document.documentElement, { childList: true, subtree: true });
  /* belt and braces: also reveal anything already in (or near) the viewport */
  function sweep(){
    document.querySelectorAll('.feat-card:not(.in),.gallery-card:not(.in),.row:not(.in)').forEach(function(c){
      var r = c.getBoundingClientRect();
      if(r.top < window.innerHeight * 0.95 && r.bottom > 0) c.classList.add('in');
    });
  }
  window.addEventListener('load', function(){ watch(document); sweep(); });
  window.addEventListener('scroll', sweep, { passive: true });
  window.addEventListener('resize', sweep);
  var sweeps = 0, sid = setInterval(function(){ sweep(); if(++sweeps > 20) clearInterval(sid); }, 300);

})();
