(function(){var n=document.querySelector('nav[aria-label="Primary"]');if(!n)return;
function s(){document.documentElement.style.setProperty('--navh',n.offsetHeight+'px');}
s();window.addEventListener('resize',s);window.addEventListener('load',s);})();
