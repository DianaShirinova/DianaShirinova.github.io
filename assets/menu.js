/* "Original Artwork" opens a curtain with the series; also adds them to the mobile menu */
(function(){
  if(typeof ART_SECTIONS === 'undefined') return;
  document.addEventListener('DOMContentLoaded', function(){
    var link = document.querySelector('.nav-links a[href="originals.html"]');
    if(link){
      var d = document.createElement('div');
      d.id = 'art-drawer'; d.setAttribute('aria-label', 'Original Artwork');
      var inner = document.createElement('div'); inner.className = 'art-drawer-inner';
      ART_SECTIONS.forEach(function(s){
        var a = document.createElement('a'); a.href = 'originals.html#' + s.id; a.textContent = s.title; inner.appendChild(a);
      });
      var all = document.createElement('a'); all.href = 'originals.html'; all.className = 'art-drawer-all'; all.textContent = 'All Originals'; inner.appendChild(all);
      d.appendChild(inner); document.body.appendChild(d);
      var t = null;
      function open(){ clearTimeout(t); d.classList.add('open'); link.setAttribute('aria-expanded', 'true'); }
      function close(){ t = setTimeout(function(){ d.classList.remove('open'); link.setAttribute('aria-expanded', 'false'); }, 160); }
      link.setAttribute('aria-haspopup', 'true'); link.setAttribute('aria-expanded', 'false');
      link.addEventListener('mouseenter', open); link.addEventListener('focus', open);
      link.addEventListener('mouseleave', close);
      d.addEventListener('mouseenter', open); d.addEventListener('mouseleave', close);
      d.addEventListener('focusin', open); d.addEventListener('focusout', close);
      document.addEventListener('keydown', function(e){ if(e.key === 'Escape'){ d.classList.remove('open'); } });
      d.addEventListener('click', function(e){ if(e.target.tagName === 'A') d.classList.remove('open'); });
    }
    var m = document.querySelector('#mobile-menu a[href="originals.html"]');
    if(m){
      var ref = m;
      ART_SECTIONS.forEach(function(s){
        var a = document.createElement('a'); a.href = 'originals.html#' + s.id; a.textContent = s.title; a.className = 'mm-sub';
        ref.parentNode.insertBefore(a, ref.nextSibling); ref = a;
      });
    }
  });
})();
