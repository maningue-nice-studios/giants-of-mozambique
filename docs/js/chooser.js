// The title page: the country with a small aeroplane over it, one big picture and one button. The flights follow each other from north to south.
// Choose with the arrows, a swipe, the map, the strip of pictures (wide screens) or the arrow keys. Nothing is fetched for a flight until it is chosen, except its picture.
// The flight whose land is loaded (ID) starts on this page. Any other loads the page again, which then takes off by itself: nobody has to press twice.
import { ID, FLIGHTS, PROVINCES, fly } from './which.js';
import { LAND, NEIGHBOURS, LAKES, AT } from './country.js';
import { t, getLang } from './i18n.js';
const PLANE = 'M0-17C2-17 3-13 3-8L3-4L19 3L19 7L3 3L2 11L7 15L7 18L0 16L-7 18L-7 15L-2 11L-3 3L-19 7L-19 3L-3-4L-3-8C-3-13-2-17 0-17Z', NS = 'http://www.w3.org/2000/svg';
const BOARD = 'giants-board', picture = (f, small = '') => new URL(`../places/${f}/card${small}.jpg`, import.meta.url).href, provinceOf = f => PROVINCES.find(p => p[1].includes(f))[0];
const LEFT = '<path d="M15 5l-7 7 7 7"/>', RIGHT = '<path d="M9 5l7 7-7 7"/>';

export function createChooser({ el, icon, live, word, tongue, book, bookIcon, actions: A }) {
  let at = FLIGHTS.indexOf(ID), ready = false, going = false, waiting = false;
  try { waiting = sessionStorage.getItem(BOARD) === ID; sessionStorage.removeItem(BOARD); } catch {}
  const shown = () => FLIGHTS[at];
  // ---- the map ----
  const map = document.createElementNS(NS, 'svg'); map.setAttribute('aria-hidden', 'true'); map.setAttribute('viewBox', '0 20 1046 1690');
  map.innerHTML = `<path class="near" d="${NEIGHBOURS}"/><path class="land" d="${LAND}"/><path class="lake" d="${LAKES}"/>${FLIGHTS.map(f => `<circle class="dot" cx="${AT[f][0]}" cy="${AT[f][1]}" r="15"/>`).join('')}<g class="plane"><g><circle r="21"/><path d="${PLANE}" transform="scale(.82)"/></g></g>`;
  const plane = map.querySelector('.plane'), nose = plane.querySelector('path');
  const land = el('div.country', { onclick: e => { const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(map.getScreenCTM().inverse()); let best = 0, d = 1e9; FLIGHTS.forEach((f, i) => { const q = Math.hypot(AT[f][0] - p.x, AT[f][1] - p.y); if (q < d) { d = q; best = i; } }); choose(best); } }, map);
  // ---- the picture ----
  const frame = el('div.pic'), name = el('h2'), prov = el('p.prov'), find = el('p.find'), goText = el('span'), goBar = el('i', { 'aria-hidden': 'true' }), go = el('button.go', { type: 'button', onclick: () => press() }, goBar, goText), note = el('p.note', { role: 'status' });
  const arrow = (cls, d, key, by) => live(el('button.arrow.' + cls, { type: 'button', onclick: () => choose(at + by) }, icon(d)), key, 'aria-label');
  let x0 = null, y0 = 0; frame.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; }); addEventListener('pointercancel', () => { x0 = null; });
  addEventListener('pointerup', e => { if (x0 === null) return; const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null; if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) choose(at - Math.sign(dx)); });
  const film = el('div.film', {}, FLIGHTS.map((f, i) => live(el('button', { type: 'button', onclick: () => choose(i) }, el('img', { alt: '', loading: 'lazy', draggable: false, src: picture(f, '-small') })), `flights.${f}.name`, 'aria-label', 'title')));
  const page = live(el('section.title', {}, land, el('h1', {}, word('span', 'brand.0'), word('span', 'brand.1')), word('p.how', 'flights.how'), frame, arrow('prev', LEFT, 'flights.prev', -1), arrow('next', RIGHT, 'flights.next', 1),
    el('div.card', {}, el('div.what', { 'aria-live': 'polite' }, prov, name, find), el('div.start', {}, go, live(el('button.quiet', { type: 'button', onclick: book }, icon(bookIcon), word('span', 'ui.notebook')), 'ui.notebook', 'aria-label')), note), film, tongue), 'ui.title', 'aria-label');

  function words() { const f = shown(); prov.textContent = t('flights.provinces.' + provinceOf(f)); name.textContent = t(`flights.${f}.name`); find.textContent = t(`flights.${f}.find`); goText.textContent = t(waiting ? 'ui.boarding' : going && f === ID ? 'ui.flyon' : 'ui.takeoff'); const im = frame.lastElementChild; if (im) im.alt = t(`flights.${f}.sub`); }
  function choose(i, way = Math.sign(i - at)) {
    const n = FLIGHTS.length, was = shown(); at = (i % n + n) % n; const f = shown(); if (f !== was) waiting = false;
    const im = el('img', { draggable: false, src: picture(f) }); im.style.setProperty('--way', way); if (!im.complete) { im.classList.add('wait'); im.onload = () => im.classList.remove('wait'); } frame.replaceChildren(im);
    const next = AT[FLIGHTS[(at + 1) % n]], [x, y] = AT[f]; plane.style.transform = `translate(${x}px, ${y}px)`; nose.style.transform = `rotate(${Math.round(Math.atan2(next[0] - x, y - next[1]) * 180 / Math.PI)}deg) scale(.82)`;
    [...film.children].forEach((b, j) => b.setAttribute('aria-pressed', j === at)); look(); words();
    setTimeout(() => { for (const d of [1, -1]) new Image().src = picture(FLIGHTS[(at + d + n) % n]); }, 400); // the two neighbours, for the next swipe
  }
  const look = () => { page.classList.toggle('waiting', waiting); go.setAttribute('aria-disabled', waiting); };
  const start = () => { if (document.hidden) return document.addEventListener('visibilitychange', start, { once: true }); if (waiting) { waiting = false; A.start?.(); } };
  // all of this also works while the game below is still loading
  function press() { if (waiting) return; const f = shown(); if (f !== ID) { try { sessionStorage.setItem(BOARD, f); } catch {} (A.travel || fly)(f); return; } if (ready) return A.start?.(); waiting = true; look(); words(); }
  addEventListener('keydown', e => { if (page.hidden || e.repeat || e.altKey || e.ctrlKey || e.metaKey || document.querySelector('dialog[open]')) return; const by = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.code]; if (by) { e.preventDefault(); choose(at + by); } else if (e.code === 'Enter' && e.target === document.body) press(); });
  choose(at, 0);
  return {
    page, words,
    progress(p, label) { goBar.style.width = p * 100 + '%'; if (label) note.textContent = label; if (p >= 1) { ready = true; note.textContent = ''; if (waiting) setTimeout(start); } },
    cont(on) { going = on; words(); },
  };
}
