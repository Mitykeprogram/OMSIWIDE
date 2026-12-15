// Egy modnak több képe is lehet (images: [...]); a régi image: "..." is működik.
for (const m of [...VEHICLES, ...MAPS]) {
  m.images = (m.images && m.images.length ? m.images : [m.image]).filter(Boolean);
  m.image = m.images[0] || '';
}

// Lapozható képgaléria: ujjal vagy egérrel húzható, nyilakkal is léptethető
function gallery(m, zoom) {
  const el = (tag, props) => Object.assign(document.createElement(tag), props);
  const box = el('div', {className: 'gallery'}), track = el('div', {className: 'track', tabIndex: 0});
  const count = el('span', {className: 'gcount', textContent: '1 / ' + m.images.length});
  const at = () => Math.round(track.scrollLeft / track.clientWidth) || 0;
  const go = i => track.scrollTo({left: (i + m.images.length) % m.images.length * track.clientWidth, behavior: 'smooth'});
  let startX = null, startLeft = 0, moved = false;
  track.append(...m.images.map((src, i) => el('img', {className: 'shot zoomable', src, alt: m.name + ' ' + (i + 1), draggable: false, onclick: () => { if (!moved) zoom(src); }})));
  track.onscroll = () => count.textContent = (at() + 1) + ' / ' + m.images.length;
  track.onkeydown = e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(at() + (e.key === 'ArrowLeft' ? -1 : 1)); } else if (e.key === 'Enter') zoom(m.images[at()]); };
  // Egérrel húzás (érintőképernyőn a böngésző magától lapoz)
  track.onpointerdown = e => { moved = false; if (e.pointerType !== 'mouse') return; startX = e.clientX; startLeft = track.scrollLeft; track.classList.add('drag'); };
  track.onpointermove = e => { if (startX === null) return; if (Math.abs(e.clientX - startX) > 6) moved = true; track.scrollLeft = startLeft - (e.clientX - startX); };
  const end = e => { if (startX === null) return; const d = e.clientX - startX, from = Math.round(startLeft / track.clientWidth); startX = null; track.classList.remove('drag'); if (moved) go(Math.min(m.images.length - 1, Math.max(0, from + (d < -40 ? 1 : d > 40 ? -1 : 0)))); };
  track.onpointerup = end; track.onpointerleave = end;
  box.append(track,
    el('button', {type: 'button', className: 'arrow prev', textContent: '‹', ariaLabel: 'Előző kép', onclick: () => go(at() - 1)}),
    el('button', {type: 'button', className: 'arrow next', textContent: '›', ariaLabel: 'Következő kép', onclick: () => go(at() + 1)}),
    count);
  return box;
}

document.querySelectorAll('.invite').forEach(a => {
  if (DISCORD_INVITE) { a.href = DISCORD_INVITE; a.target = "_blank"; a.rel = "noopener"; }
  else { a.setAttribute('aria-disabled','true'); a.removeAttribute('href'); a.title = "Discord link hamarosan"; }
});
// További ikonok csak akkor jelennek meg, ha a mods.js-ben meg van adva a link.
const links = {youtube: typeof YOUTUBE !== 'undefined' && YOUTUBE, facebook: typeof FACEBOOK !== 'undefined' && FACEBOOK, instagram: typeof INSTAGRAM !== 'undefined' && INSTAGRAM};
document.querySelectorAll('[data-social]').forEach(a => {
  const url = links[a.dataset.social];
  if (url) { a.href = url; a.target = "_blank"; a.rel = "noopener"; a.hidden = false; }
});
const drop = document.querySelector('.drop');
document.addEventListener('click', e => { if (!drop.contains(e.target) || e.target.closest('a')) drop.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape') drop.open = false; });


// Menü telefonon
const burger = document.querySelector('.burger'), menu = document.getElementById('menu');
burger.onclick = () => burger.setAttribute('aria-expanded', String(menu.classList.toggle('open')));

// Modok száma kategóriánként
const counts = {vehicles: VEHICLES.filter(m => !/fest/i.test(m.version)).length, repaints: VEHICLES.filter(m => /fest/i.test(m.version)).length, maps: MAPS.length};
document.querySelectorAll('[data-count]').forEach(e => e.textContent = counts[e.dataset.count]);

// Főoldal háttere: a modok képei váltják egymást, a kitűzöttek elöl
const slides = document.getElementById('slides');
if (slides) {
  const caption = document.getElementById('caption'), dots = document.getElementById('dots');
  const all = [...VEHICLES.map(m => /fest/i.test(m.version) ? [m, 'Festés', 'repaints'] : [m, 'Jármű', 'vehicles']), ...MAPS.map(m => [m, 'Pálya', 'maps'])]
    .filter(([m]) => m.image).sort((x, y) => !!y[0].pinned - !!x[0].pinned);
  let i = 0, timer;
  const imgs = all.map(([m]) => Object.assign(document.createElement('img'), {src: m.image, alt: ''}));
  slides.append(...imgs);
  const buttons = all.map(([m], k) => Object.assign(document.createElement('button'), {type: 'button', ariaLabel: m.name, onclick: () => { show(k); play(); }}));
  dots.append(...buttons);
  function show(k) {
    i = k;
    imgs.forEach((img, n) => img.classList.toggle('on', n === k));
    buttons.forEach((btn, n) => btn.setAttribute('aria-current', n === k));
    const [m, type, hash] = all[k];
    caption.href = 'letoltesek.html#' + hash;
    caption.textContent = (m.pinned ? 'Kitűzött · ' : '') + type + ': ' + m.name + ' →';
  }
  function play() {
    clearInterval(timer);
    if (all.length > 1 && !matchMedia('(prefers-reduced-motion: reduce)').matches) timer = setInterval(() => show((i + 1) % all.length), 5000);
  }
  if (all.length) { show(0); play(); }
}

// Hiányzó képfájl helyett felirat jelenik meg, nem törött kép ikon
document.addEventListener('error', e => {
  const img = e.target;
  if (img.tagName !== 'IMG') return;
  if (img.classList.contains('shot')) img.replaceWith(Object.assign(document.createElement('div'), {className: 'shot', textContent: 'Még nincs képernyőkép'}));
  else img.hidden = true;
}, true);

// A Rólunk oldal készítőlistája a mods.js alapján
const team = document.getElementById('team');
if (team) {
  // Kattintható készítők: a név alatt megjelennek az illető modjai
  const byAuthor = new Map();
  for (const m of [...VEHICLES, ...MAPS]) {
    // Több készítő egy modnál: vesszővel, &, + vagy "és" szóval elválasztva
    const names = String(m.authors || '').split(/\s*[,;&+]\s*|\s+és\s+/).map(n => n.trim()).filter(Boolean);
    for (const name of new Set(names)) {
      if (!byAuthor.has(name)) byAuthor.set(name, []);
      byAuthor.get(name).push(m);
    }
  }
  const make = (tag, props) => Object.assign(document.createElement(tag), props);
  team.replaceChildren(...[...byAuthor].map(([name, mods]) => {
    const item = make('li');
    const button = make('button', {type: 'button', className: 'author', textContent: name + ' – ' + mods.length + ' mod'});
    const list = make('ul', {className: 'author-mods', hidden: true});
    list.append(...mods.map(m => {
      const row = make('li');
      if (m.image) row.append(make('img', {src: m.image, alt: ''}));
      const text = make('div');
      text.append(make('strong', {textContent: m.name}), make('span', {textContent: m.version || ''}));
      row.append(text, m.link ? make('a', {href: m.link, target: '_blank', rel: 'noopener', textContent: 'Letöltés'}) : make('span', {textContent: 'Hamarosan'}));
      return row;
    }));
    button.setAttribute('aria-expanded', 'false');
    button.onclick = () => { list.hidden = !list.hidden; button.setAttribute('aria-expanded', String(!list.hidden)); };
    item.append(button, list);
    return item;
  }));
}
