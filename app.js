const $ = (s, r = document) => r.querySelector(s);
const el = (t, p = {}) => Object.assign(document.createElement(t), p);

/* ---------- Gallery ---------- */
const root = $('#groups');
const chipsEl = $('#chips');
const closed = new Set(); // groups the visitor collapsed
let active = new Set(); // empty = all
const allTags = [...new Set(GROUPS.flatMap(g => g.items.flatMap(i => i.tags)))].sort();
let flat = []; // currently visible items, in order, for the lightbox

function figure(it) {
  const f = el('figure', { id: it.id });
  const b = el('button', { type: 'button', ariaLabel: `Open ${it.title} full size` });
  const img = el('img', { src: `img/${it.id}-480.webp`, alt: it.alt, loading: 'lazy', decoding: 'async' });
  b.append(img);
  f.onclick = () => openLb(it.id);
  f.style.cursor = 'zoom-in';
  const cap = el('figcaption');
  cap.append(el('b', { textContent: it.title }), el('span', { textContent: it.desc }));
  const t = el('div', { className: 'tags' });
  it.tags.forEach(x => t.append(el('span', { className: 'tag', textContent: x })));
  cap.append(t);
  f.append(b, cap);
  return f;
}
function renderGallery() {
  root.replaceChildren();
  flat = [];
  for (const g of GROUPS) {
    const items = g.items.filter(i => !active.size || [...active].every(a => i.tags.includes(a)));
    if (!items.length) continue;
    flat.push(...items);
    const s = el('details', { className: `group ${g.id}`, id: `g-${g.id}`, open: !closed.has(g.id) });
    s.addEventListener('toggle', () => { s.open ? closed.delete(g.id) : closed.add(g.id); });
    const sum = el('summary'); sum.append(el('h3', { innerHTML: `${g.label} <small>${items.length} image${items.length > 1 ? 's' : ''}</small>` }));
    s.append(sum, el('p', { className: 'note', textContent: g.note }));
    const grid = el('div', { className: 'grid' });
    items.forEach(i => grid.append(figure(i)));
    s.append(grid);
    root.append(s);
  }
  if (!flat.length) root.append(el('p', { className: 'empty', textContent: 'No screenshots match that tag combination.' }));
}
function renderChips() {
  chipsEl.replaceChildren();
  const mk = (label, on, fn) => { const c = el('button', { className: 'chip', type: 'button', textContent: label }); c.setAttribute('aria-pressed', on); c.onclick = fn; chipsEl.append(c); };
  mk('All', !active.size, () => { active.clear(); renderChips(); renderGallery(); });
  ['home', 'new stake', 'proof', 'progress', 'milestones', 'witness', 'xp', 'planner', 'onboarding', 'activity', 'vintage', 'pro'].filter(t => allTags.includes(t)).forEach(t =>
    mk(t, active.has(t), () => { active.has(t) ? active.delete(t) : active.add(t); renderChips(); renderGallery(); }));
}

$('#toggle-all').onclick = (e) => {
  const open = !root.querySelector('details:not([open])'); // all open -> collapse all
  root.querySelectorAll('details').forEach(d => { d.open = !open; });
  e.target.textContent = open ? 'Expand all groups' : 'Collapse all groups';
};

/* ---------- Lightbox ---------- */
const dlg = $('#lb');
let cur = 0, opener = null;
const full = (it) => `img/${it.id}-1200.webp`;

// Mini flow map in the lightbox (desktop only): current screen's node lit, nodes with screenshots clickable.
const wideLb = matchMedia('(min-width:1000px)');
function drawLbFlow(it) {
  const box = $('#lb-flow'); box.replaceChildren();
  const here = FLOW_OF[it.id];
  if (!here || !wideLb.matches) return;
  const W = 72, H = 36, bw = 66, bh = 24, NS = 'http://www.w3.org/2000/svg';
  const pos = Object.fromEntries(FLOW_NODES.map(([id, label, , c, r]) => [id, { label, x: c * W + (W - bw) / 2, y: r * H + (H - bh) / 2 }]));
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${W * 6} ${H * 7}`);
  const mk = (tag, attrs, parent = svg) => { const e = document.createElementNS(NS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); parent.append(e); return e; };
  FLOW_EDGES.forEach(([a, b]) => {
    const A = pos[a], B = pos[b], same = A.x === B.x;
    const x1 = same ? A.x + bw / 2 : B.x > A.x ? A.x + bw : A.x, y1 = same ? (B.y > A.y ? A.y + bh : A.y) : A.y + bh / 2;
    const x2 = same ? B.x + bw / 2 : B.x > A.x ? B.x : B.x + bw, y2 = same ? (B.y > A.y ? B.y : B.y + bh) : B.y + bh / 2;
    const k = same ? 0 : (x2 - x1) / 2;
    mk('path', { d: same ? `M${x1} ${y1}L${x2} ${y2}` : `M${x1} ${y1}C${x1 + k} ${y1} ${x2 - k} ${y2} ${x2} ${y2}`, class: a === here || b === here ? 'e hot' : 'e' });
  });
  const has = new Set(Object.values(FLOW_OF));
  for (const id in pos) {
    const { x, y, label } = pos[id];
    const g = mk('g', { class: `n${id === here ? ' cur' : ''}${has.has(id) ? ' has' : ''}` });
    mk('rect', { x, y, width: bw, height: bh, rx: 7 }, g);
    const t = mk('text', { x: x + bw / 2, y: y + bh / 2 + 3.2, 'text-anchor': 'middle' }, g); t.textContent = FLOW_SHORT[id] || label;
    if (has.has(id) && id !== here) {
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button'); g.setAttribute('aria-label', `Jump to ${label} screens`);
      const go = () => { const i = flat.findIndex(f => FLOW_OF[f.id] === id); if (i >= 0) show(i, i > cur ? 1 : -1); };
      g.addEventListener('click', go);
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); go(); } });
    }
  }
  box.append(svg);
}
function show(i, dir = 0) {
  cur = (i + flat.length) % flat.length;
  const it = flat[cur];
  const img = $('#lb-img');
  img.src = full(it);
  img.classList.remove('from-r', 'from-l');
  void img.offsetWidth; // restart the animation
  if (dir) img.classList.add(dir > 0 ? 'from-r' : 'from-l');
  $('#lb-img').alt = it.alt;
  $('#lb-group').textContent = GROUPS.find(g => g.items.includes(it))?.label ?? '';
  $('#lb-title').textContent = it.title;
  $('#lb-tags').replaceChildren(...it.tags.map(x => el('span', { className: 'tag', textContent: x })));
  $('#lb-desc').textContent = it.desc;
  drawLbFlow(it);
  $('#lb-count').textContent = `${cur + 1} / ${flat.length}`;
  history.replaceState(null, '', '#' + it.id);
}
function openLb(id) {
  opener = document.activeElement;
  for (let d = document.getElementById(id)?.closest('details'); d; d = d.parentElement.closest('details')) d.open = true;
  show(flat.findIndex(i => i.id === id));
  dlg.showModal();
}
$('#lb-prev').onclick = () => show(cur - 1, -1);
$('#lb-next').onclick = () => show(cur + 1, 1);
$('#lb-close').onclick = () => dlg.close();
dlg.addEventListener('close', () => { history.replaceState(null, '', location.pathname); opener?.focus(); });
dlg.addEventListener('click', e => { if (e.target === dlg || e.target.classList.contains('stage') || e.target.classList.contains('lb')) dlg.close(); });
dlg.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') show(cur - 1, -1);
  if (e.key === 'ArrowRight') show(cur + 1, 1);
});
let sx = null;
dlg.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
dlg.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - sx;
  if (sx !== null && Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1);
  sx = null;
});

/* ---------- Motion ---------- */
const motion = $('#clips');
if (!CLIPS.length) motion.append(el('p', { className: 'soon', textContent: 'Clips coming soon.' }));
CLIPS.forEach(c => {
  const f = el('figure');
  const v = el('video', { src: `clips/${c.id}.mp4`, poster: `clips/${c.id}-poster.webp`, muted: true, loop: true, playsInline: true, preload: 'none', controls: true });
  v.setAttribute('aria-label', c.alt);
  const cap = el('figcaption'); cap.append(el('b', { textContent: c.title }), el('span', { textContent: c.desc }));
  f.append(v, cap); motion.append(f);
});
// Autoplay only when visible and motion is allowed; otherwise the poster and controls remain.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause()), { threshold: .5 });
  motion.querySelectorAll('video').forEach(v => { v.preload = 'metadata'; v.controls = false; io.observe(v); });
}

/* ---------- Flow diagram ---------- */
function renderFlow() {
  const flow = $('#flow');
  flow.replaceChildren();
  const cols = FLOW_COLS.map((name, c) => { const d = el('div', { className: 'col' }); d.append(el('h4', { textContent: name })); flow.append(d); return d; });
  const nodes = {};
  FLOW_NODES.forEach(([id, label, route, c, r]) => {
    const n = el('div', { className: 'node', tabIndex: 0 });
    n.dataset.col = c;
    n.style.gridRow = r + 2;
    n.append(el('b', { textContent: label }), el('code', { textContent: route }));
    cols[c].append(n);
    nodes[id] = n;
  });
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  flow.append(svg);
  const draw = () => {
    svg.replaceChildren();
    const fb = flow.getBoundingClientRect();
    FLOW_EDGES.forEach(([a, b]) => {
      const A = nodes[a].getBoundingClientRect(), B = nodes[b].getBoundingClientRect();
      const same = A.left === B.left;
      const x1 = (same ? A.left + A.width / 2 : B.left > A.left ? A.right : A.left) - fb.left;
      const y1 = (same ? (B.top > A.top ? A.bottom : A.top) : A.top + A.height / 2) - fb.top;
      const x2 = (same ? B.left + B.width / 2 : B.left > A.left ? B.left : B.right) - fb.left;
      const y2 = (same ? (B.top > A.top ? B.top : B.bottom) : B.top + B.height / 2) - fb.top;
      const p = document.createElementNS(svg.namespaceURI, 'path');
      const k = same ? 0 : (x2 - x1) / 2;
      p.setAttribute('d', same ? `M${x1} ${y1}L${x2} ${y2}` : `M${x1} ${y1}C${x1 + k} ${y1} ${x2 - k} ${y2} ${x2} ${y2}`);
      p.dataset.a = a; p.dataset.b = b;
      svg.append(p);
    });
  };
  const light = (id, on) => svg.querySelectorAll(`path[data-a="${id}"],path[data-b="${id}"]`).forEach(p => p.classList.toggle('hot', on));
  Object.entries(nodes).forEach(([id, n]) => {
    ['mouseenter', 'focus'].forEach(e => n.addEventListener(e, () => light(id, true)));
    n.addEventListener('click', () => n.focus());
    ['mouseleave', 'blur'].forEach(e => n.addEventListener(e, () => light(id, false)));
  });
  draw();
  new ResizeObserver(draw).observe(flow);
  document.fonts?.ready.then(draw);
}

function renderJourney() {
  const ol = $('#journey');
  JOURNEY.forEach(([t, d, img], i) => {
    const li = el('li');
    if (img) li.append(el('img', { src: `img/${img}-480.webp`, alt: '', loading: 'lazy' }));
    li.append(el('span', { className: 'n', textContent: i + 1 }), el('b', { textContent: t }), el('p', { textContent: d }));
    ol.append(li);
  });
}
renderChips();
renderGallery();
renderJourney();
renderFlow();
if (location.hash) { const id = location.hash.slice(1); if (flat.some(i => i.id === id)) openLb(id); }
