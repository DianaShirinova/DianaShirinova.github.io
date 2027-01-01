/* Home page "New Works": newest first.
   Each is a wide row: the painting beside a photo of it in a room, a quiet
   caption underneath and a button that opens the piece. */
var NEW_WORKS = [
  { title: "Once Upon a Garden", main: 'images/new/once-upon-a-garden.jpg', room: 'images/new/once-upon-a-garden-room.jpg', w: 1164, h: 1280 },
  { title: "Walking to the Waves", main: 'images/new/walking-to-the-waves.jpg', room: 'images/new/walking-to-the-waves-room.jpg', w: 1164, h: 1280 },
  { title: "Hawaiian Beauty", main: 'images/new/hawaiian-beauty.jpg', room: 'images/new/hawaiian-beauty-room.jpg', w: 1164, h: 1280 },
  { title: 'Hibiscus Waltz',      handle: 'hibiscus-waltz-original',      main: 'images/new/hibiscus-waltz.jpg',      room: 'images/new/hibiscus-waltz-room.jpg',      w: 1280, h: 1279 },
  { title: 'Paniolo Serenade',    handle: 'paniolo-serenade-original',    main: 'images/new/paniolo-serenade.jpg',    room: 'images/new/paniolo-serenade-room.jpg',    w: 1280, h: 1279 },
  { title: 'Paniolo\u2019s Big Catch', handle: 'paniolos-big-catch-original', main: 'images/new/paniolos-big-catch.jpg', room: 'images/new/paniolos-big-catch-room.jpg', w: 1279, h: 1280 },
  { title: 'After Hours',         handle: 'after-hours-original',         main: 'images/new/after-hours.jpg',         room: 'images/new/after-hours-room.jpg',         w: 1082, h: 1279 }
];

function buildRows(){
  var host = document.getElementById('rows');
  if(!host) return;
  host.innerHTML = '';
  NEW_WORKS.forEach(function(w){
    var pi = -1;
    PAINTINGS.forEach(function(p, i){ if(norm(p.title) === norm(w.title)) pi = i; });
    var open = function(){ if(pi >= 0) openLightbox(pi); };
    var row = document.createElement('article');
    row.className = 'row';

    var imgs = document.createElement('div');
    imgs.className = 'row-imgs';
    [[w.main, pi >= 0 ? artAlt(PAINTINGS[pi]) : w.title], [w.room, w.title + ', in a room']].forEach(function(x){
      var a = document.createElement('button');
      a.type = 'button'; a.className = 'row-img'; a.onclick = open;
      a.setAttribute('aria-label', 'View ' + w.title);
      var im = document.createElement('img');
      im.src = x[0]; im.alt = x[1]; im.loading = 'lazy'; im.decoding = 'async';
      a.appendChild(im); imgs.appendChild(a);
    });

    var cap = document.createElement('div');
    cap.className = 'row-cap';
    var l = document.createElement('div'); l.className = 'cap-l';
    var t = document.createElement('p'); t.className = 'cap-title'; t.textContent = w.title;
    l.appendChild(t);
    var btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'btn-line'; btn.onclick = open; btn.textContent = 'View Artwork';
    cap.appendChild(l); cap.appendChild(btn);

    row.appendChild(imgs); row.appendChild(cap);
    host.appendChild(row);
  });
}
