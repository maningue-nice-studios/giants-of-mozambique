// Two languages, both complete. The words are in text/en.js and text/pt.js (every flight) and places/<name>/en.js and pt.js (this flight).
// t(key, ...) gives the words in the language of the moment. both(key, ...) gives { en, pt }: whatever is kept, shown later or shown in the two
// languages side by side is kept that way. onLang(f) calls f when the button is pressed.
import { ID } from './which.js';
const LANGS = ['en', 'pt'], T = {}, merge = (a, b) => { for (const k in b) a[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? merge({ ...a[k] }, b[k]) : b[k]; return a; };
await Promise.all(LANGS.map(async l => { const [a, b] = await Promise.all([import(`./text/${l}.js`), import(`../places/${ID}/${l}.js`)]); T[l] = merge(merge({}, a.default), b.default); }));
let lang = 'en'; { const ask = new URLSearchParams(location.search).get('lang'); let kept = null; try { kept = localStorage.getItem('giants-lang'); } catch {} lang = LANGS.includes(ask) ? ask : LANGS.includes(kept) ? kept : (navigator.languages?.[0] || navigator.language || 'en').toLowerCase().startsWith('pt') ? 'pt' : 'en'; }
const heard = new Set(), find = (l, key) => key.split('.').reduce((o, k) => o?.[k], T[l]);
export const has = key => find('en', key) !== undefined;
export function tr(l, key, ...a) { let v = find(l, key); if (v === undefined) { if (!heard.has(l + key)) { heard.add(l + key); console.warn('no words', l, key); } v = find('en', key) ?? key; } return typeof v === 'function' ? v(...a.map(x => x?.en !== undefined ? x[l] : x)) : v; }
export const t = (key, ...a) => tr(lang, key, ...a), both = (key, ...a) => Object.fromEntries(LANGS.map(l => [l, tr(l, key, ...a)]));
export const pick = (m, other = false) => m === null || m === undefined ? '' : m.en === undefined ? String(m) : m[other ? lang === 'en' ? 'pt' : 'en' : lang];
export const nameOf = it => it.title ? both('titles.' + it.title) : both('name.' + it.id); // of a subject, or of one place where it is met
export const getLang = () => lang; const ears = [];
export const onLang = f => { ears.push(f); };
export function setLang(l) { if (!LANGS.includes(l) || l === lang) return; lang = l; try { localStorage.setItem('giants-lang', l); } catch {} document.documentElement.lang = l; for (const f of ears) f(l); }
document.documentElement.lang = lang;
export const words = T; // for the tests: both files must know the same keys
