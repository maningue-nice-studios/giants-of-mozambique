// The notebook of every flight, the settings and one camera roll for all of them, kept in this browser (IndexedDB). Pictures never leave the device.
import { ID } from './which.js';
const NAME = 'giants-of-mozambique', done = r => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
let db = null; const open = () => db ??= new Promise((ok, no) => { const r = indexedDB.open(NAME, 1); r.onupgradeneeded = () => { r.result.createObjectStore('state'); r.result.createObjectStore('roll', { keyPath: 'id' }); }; r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }).catch(e => { db = null; throw e; });
const st = async (n, m) => (await open()).transaction(n, m).objectStore(n);
const KEEP = 60;
export const store = {
  async load(place = ID) { try { return { ...await done((await st('state')).get(place)), settings: await done((await st('state')).get('settings')) }; } catch { return {}; } },
  async save({ settings, ...o }) { try { const put = async (v, k) => done((await st('state', 'readwrite')).put(JSON.parse(JSON.stringify(v)), k)); await put(settings, 'settings'); await put(o, ID); return true; } catch (e) { console.warn('not saved', e); return false; } },
  async roll() { try { return (await done((await st('roll')).getAll())).sort((a, b) => b.id - a.id); } catch { return []; } },
  async add(p) { try { await done((await st('roll', 'readwrite')).put(p)); const ids = (await done((await st('roll')).getAllKeys())).sort((a, b) => a - b); while (ids.length > KEEP) await done((await st('roll', 'readwrite')).delete(ids.shift())); } catch (e) { console.warn('roll', e); } },
  async drop(id) { try { await done((await st('roll', 'readwrite')).delete(id)); } catch {} },
  async clear() { try { await done((await st('state', 'readwrite')).clear()); await done((await st('roll', 'readwrite')).clear()); } catch {} },
};
