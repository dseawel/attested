import { useCallback, useEffect, useState } from 'react';
import { PATH_MODE, hashToRef, locationToRef, refToPath, refToUrl } from '../lib/reference.js';
import { bookBySlug } from '../data/books.js';

const DEFAULT = { tool: 'text', book: bookBySlug('mark'), chapter: 1, from: null, to: null };

// The URL is the single source of truth for "where am I" (see lib/reference.js for its forms).
// We also remember the last place in each tool, so the tabs return you there.
const last = { text: DEFAULT, parallels: { tool: 'parallels', passage: null, writer: null }, study: { tool: 'study', section: null, item: null } };

// ...and keep them between visits, so the Text tab still opens on your chapter after a reload.
const SAVED = 'attested:last';
try {
  const s = JSON.parse(localStorage.getItem(SAVED) || 'null');
  const book = s?.text && bookBySlug(s.text.book);
  if (book) last.text = { tool: 'text', book, chapter: Math.min(Math.max(1, s.text.chapter | 0), book.chapters), from: null, to: null };
  if (s?.parallels) last.parallels = { tool: 'parallels', passage: s.parallels.passage ?? null, writer: s.parallels.writer ?? null };
} catch { /* storage unavailable: start fresh */ }
function save() {
  try {
    localStorage.setItem(SAVED, JSON.stringify({
      text: { book: last.text.book?.slug, chapter: last.text.chapter },
      parallels: { passage: last.parallels.passage, writer: last.parallels.writer },
    }));
  } catch { /* ignore */ }
}

let cameFromApp = false; // was the explainer opened from a page in this session?
const NAV = 'attested:navigate';

// Old links (#mark-1, #parallels-11-luke, #about-bsb) still work on the new paths.
if (PATH_MODE && location.hash && (location.pathname === '/' || location.pathname === '/index.html')) {
  const old = hashToRef(location.hash);
  if (old) history.replaceState(null, '', refToPath(old));
}

function read() {
  const r = locationToRef() ?? DEFAULT; // no address: the home page is Mark 1
  if (!r.about) cameFromApp = true;
  if (r.about) {
    const base = r.anchor?.startsWith('about-parallels') ? last.parallels : { ...last.text, from: null, to: null };
    return { ...base, ...r };
  }
  // So do a writer's profile and the Q page; each replaces the other rather than stacking on it.
  if (r.profile || r.q || r.first) return { ...last.parallels, profile: undefined, q: undefined, first: undefined, ...r };
  if (r.books || r.word) return { ...last.text, from: null, to: null, ...r }; // the timeline and word studies keep your place
  if (r.tool === 'parallels') { delete r.q; delete r.profile; delete r.first; }
  last[r.tool] = r;
  save();
  return r;
}

export const lastPlace = (tool) => last[tool];

function navigate(url) {
  if (PATH_MODE) {
    history.pushState(null, '', url);
    dispatchEvent(new Event(NAV));
  } else {
    location.hash = url;
  }
}

// Closing the explainer: step back if we came from a page, else go to the last place.
export function closeExplainer(tool) {
  if (cameFromApp && history.length > 1) history.back();
  else navigate(refToUrl(last[tool] ?? last.text));
}

// With real paths, plain <a href="/mark/2"> links are handled here without reloading the page.
if (PATH_MODE) {
  addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest?.('a[href]');
    if (!a || a.target || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !locationLike(url)) return;
    e.preventDefault();
    if (url.pathname + url.hash !== location.pathname + location.hash) navigate(url.pathname + url.hash);
  });
}
function locationLike(url) {
  return /^\/(how-it-works|gp|books|study|origins|word)(\/|$)|^\/[a-z0-9-]+\/\d+/.test(url.pathname);
}

export function useHashRoute() {
  const [route, setRoute] = useState(read);

  useEffect(() => {
    const onChange = () => setRoute(read());
    const events = PATH_MODE ? ['popstate', NAV, 'hashchange'] : ['hashchange'];
    events.forEach((ev) => addEventListener(ev, onChange));
    return () => events.forEach((ev) => removeEventListener(ev, onChange));
  }, []);

  const go = useCallback((ref) => {
    const url = refToUrl(ref.tool || ref.about ? ref : { ...ref, tool: 'text' });
    const here = PATH_MODE ? location.pathname + location.hash : location.hash;
    if (here === url) setRoute(read());
    else navigate(url);
  }, []);

  return [route, go];
}
