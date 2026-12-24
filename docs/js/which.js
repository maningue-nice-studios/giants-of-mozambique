// Which flight this is. ?place=tofo in the address, else the last one chosen on the title page, else the first of the list.
export const FLIGHTS = ['vilankulo', 'tofo', 'inhaca', 'bilene'];
let kept = null; try { kept = localStorage.getItem('giants-place'); } catch {}
const asked = new URLSearchParams(location.search).get('place');
export const ID = FLIGHTS.find(f => f === asked) || FLIGHTS.find(f => f === kept) || FLIGHTS[0];
export const PATH = new URL(`../places/${ID}/`, import.meta.url).href, DATA = PATH + 'data/'; // everything that belongs to one flight lies under places/
export function fly(to) { try { localStorage.setItem('giants-place', to); } catch {} if (self !== top && !asked) { location.reload(); return; } /* in someone else's frame the address is not ours to change */ const u = new URL(location.href); u.searchParams.set('place', to); location.replace(u); } // the game loads again over the other coast
