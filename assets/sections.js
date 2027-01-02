/* Original Artwork sections (same grouping as the Shopify store) */
var ART_SECTIONS = [
  { id: 'cowboys-surfers', title: 'Cowboys & Surfers',
    titles: ["Walking to the Waves",'Paniolo Serenade','Paniolo’s Big Catch','Unbridled','Ride the Tide','Chasing the Swell','The Coastal Rider','Wild Companion','Wavebound','Island Outlaw','After Hours'] },
  { id: 'island-women', title: 'Island Women',
    titles: ["Hawaiian Beauty","Once Upon a Garden",'Hibiscus Waltz','Hibiscus Light','Under Tropical Skies','Island Pause','Golden Skies','Island Grace','Golden Hour','Breathe','Moonlit Canopy','The Quiet Within','Beyond the Break','Blooming Quiet','Surfside Serenity','Coastal Daydream','Hibiscus Bloom','Soft Horizon','Golden Swell','Her Own Light','Whispering Palms','Island Bloom','Garden Hibiscus','Moon Over Palms','Pink Grove','Soft Bloom','Sunlit Break','Under the Stars','Golden Dance'] },
  { id: 'fish-birds-palms', title: 'Fish, Birds & Palms',
    titles: ['Blue Reef','Tropical Treasures','Aloha Road','36 Palms','Green Current','Two of a Kind','Island Stories','Island Symbols'] }
];

function norm(s){ return (s || '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim(); }

/* Structured data for search engines, built from paintings.json (tags become keywords) */
function addArtworkData(){
  var items = PAINTINGS.filter(function(p){ return p.showOriginal !== false; }).map(function(p, i){
    return { '@type': 'ListItem', position: i + 1, item: {
      '@type': 'VisualArtwork', name: p.title, image: new URL(p.src, location.href).href,
      description: p.alt || p.title, keywords: (p.tags || []).join(', '),
      artform: 'Painting', artMedium: 'Acrylic', artworkSurface: 'Canvas', size: p.size,
      creator: { '@type': 'Person', name: 'Diana Shirinova', url: 'https://dianashirinova.com/' } } };
  });
  var s = document.createElement('script'); s.type = 'application/ld+json';
  s.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'ItemList', name: 'Original Artwork by Diana Shirinova', itemListElement: items });
  document.head.appendChild(s);
}

/* Originals page: one section per series, big works, room photo appears on hover */
function buildOriginalSections(){
  var host = document.getElementById('galleryGrid');
  if(!host || !PAINTINGS.length) return;
  host.innerHTML = ''; host.className = 'art-sections';
  var used = {};
  var byTitle = {};
  PAINTINGS.forEach(function(p, i){ if(p.showOriginal !== false) byTitle[norm(p.title)] = i; });

  var groups = ART_SECTIONS.map(function(s){
    var idx = [];
    s.titles.forEach(function(t){ var i = byTitle[norm(t)]; if(i !== undefined && !used[i]){ used[i] = 1; idx.push(i); } });
    return { id: s.id, title: s.title, idx: idx };
  });
  var rest = [];
  Object.keys(byTitle).forEach(function(k){ var i = byTitle[k]; if(!used[i]) rest.push(i); });
  if(rest.length) groups.push({ id: 'more-works', title: 'More Works', idx: rest });

  groups.forEach(function(g){
    if(!g.idx.length) return;
    var sec = document.createElement('section');
    sec.className = 'art-section'; sec.id = g.id;
    var h = document.createElement('h2'); h.className = 'art-section-title'; h.textContent = g.title;
    sec.appendChild(h);
    var grid = document.createElement('div'); grid.className = 'art-grid';
    g.idx.forEach(function(i){
      var p = PAINTINGS[i], photos = p.photos || [];
      var base = (photos[0] && photos[0].src) || p.src, room = null;
      photos.forEach(function(x){ if(!room && /interior|room|home/i.test(x.label || '')) room = x.src; });
      var fig = document.createElement('figure'); fig.className = 'work row';
      var b = document.createElement('button'); b.type = 'button'; b.className = 'work-img';
      b.setAttribute('aria-label', 'View ' + p.title);
      b.style.aspectRatio = (p.w && p.h) ? (p.w + ' / ' + p.h) : '1 / 1';
      var a = document.createElement('img'); a.className = 'work-main'; a.src = base; a.alt = artAlt(p); a.loading = 'lazy'; a.decoding = 'async';
      b.appendChild(a);
      if(room){
        var r = document.createElement('img'); r.className = 'work-room'; r.src = room; r.alt = p.title + ', in a room'; r.loading = 'lazy'; r.decoding = 'async';
        b.appendChild(r);
      }
      b.addEventListener('click', function(){ openLightbox(i); });
      var cap = document.createElement('figcaption'); cap.textContent = p.title;
      var det = document.createElement('span'); det.className = 'work-details'; det.textContent = artDetails(p);
      cap.appendChild(det);
      if(/An original acrylic painting on canvas/.test(p.description || '')){
        var d = document.createElement('span'); d.className = 'work-desc';
        d.textContent = p.description.replace(/\s*An original acrylic painting on canvas by Diana Shirinova\.?/, '');
        cap.appendChild(d);
      }
      cap.appendChild(makePalette(i, 'card-palette'));
      fig.appendChild(b); fig.appendChild(cap); grid.appendChild(fig);
    });
    sec.appendChild(grid); host.appendChild(sec);
  });
  addArtworkData();
  if(location.hash){
    var el = document.getElementById(location.hash.slice(1));
    if(el) setTimeout(function(){ el.scrollIntoView(); }, 60);
  }
}
