// Parsing references typed by people ("Mk 1:2-4", "1 cor 13", "Mark 1. 2")
// and converting between references and URLs.
//
// On attested.study the app uses real paths, which search engines can index:
//   /mark/1, /mark/1/2-4          Text (chapter, highlighted verses)
//   /gp, /gp/11, /gp/11/luke      Gospel Parallels (passage, Gospel being authored)
//   /how-it-works, /how-it-works#bsb   the explainer
// Anywhere else (a preview, an artifact, a file) it falls back to the older hash URLs
// (#mark-1-2-4, #parallels-11-luke, #about-bsb), which work without a server.
import { BOOKS } from '../data/books.js';
import { THEME_ALIASES } from '../data/threads.js';

// A theme that was merged into another keeps its old address.
const themeItem = (section, item) => (section === 'threads' && item && THEME_ALIASES[item]) || item;

// "I Corinthians", "1st John", "First Peter" -> "1 corinthians", "1 john", "1 peter"
function normalizeBookText(s) {
  return s
    .toLowerCase()
    .replace(/\./g, ' ')
    .replace(/^(iii|3rd|third)\s*/, '3 ')
    .replace(/^(ii|2nd|second)\s*/, '2 ')
    .replace(/^(i|1st|first)\s+/, '1 ')
    .replace(/^([123])(?=[a-z])/, '$1 ')
    .replace(/\s+/g, ' ')
    .trim();
}

// All books whose name or an alias starts with what was typed.
export function matchBooks(text) {
  const q = normalizeBookText(text);
  if (!q) return [];
  const compact = q.replace(/\s/g, '');
  const scored = [];
  for (const b of BOOKS) {
    const names = [b.name.toLowerCase(), ...b.aliases];
    let best = Infinity;
    for (const n of names) {
      if (n === q || n.replace(/\s/g, '') === compact) best = Math.min(best, 0);
      else if (n.startsWith(q) || n.replace(/\s/g, '').startsWith(compact)) best = Math.min(best, 1);
    }
    if (best < Infinity) scored.push([best, b]);
  }
  return scored.sort((a, b) => a[0] - b[0]).map(([, b]) => b);
}

// Returns { book, chapter, from, to } or { error }.
export function parseReference(input) {
  const text = input.trim();
  if (!text) return { error: 'Type a reference such as “Mark 1:2”.' };
  // book text, then optional chapter, then optional :verse or :verse-verse
  const m = text.match(/^(.*?[a-z].*?)\s*(\d+)?\s*(?:[:.]\s*(\d+)\s*(?:[-–—]\s*(\d+))?)?\s*$/i);
  if (!m) return { error: `Didn’t recognize “${text}” — try “Mark 1:2”.` };
  const [, bookText, ch, v1, v2] = m;
  const book = matchBooks(bookText)[0];
  if (!book) return { error: `Didn’t recognize “${bookText.trim()}” — try “Mark 1:2”.` };
  const chapter = ch ? Number(ch) : 1;
  if (chapter < 1 || chapter > book.chapters) {
    return { error: `${book.name} has ${book.chapters} chapter${book.chapters > 1 ? 's' : ''}.` };
  }
  const from = v1 ? Number(v1) : null;
  let to = v2 ? Number(v2) : from;
  if (from && to < from) to = from;
  return { tool: 'text', book, chapter, from, to };
}

const WRITERS = { matthew: 'mt', mark: 'mk', luke: 'lk' };
// The Study tool's sections, in page order.
// Page order: the sections of each question in GROUPS (data/study.js), Who, When, Where, What, How.
export const STUDY_SECTIONS = ['authorship', 'jesus', 'timeline', 'maps', 'threads', 'contradictions', 'prophecy', 'side-by-side', 'apocalypse', 'canon', 'added', 'manuscripts', 'tours', 'choices'];
// A section's name in addresses, where it differs from its id: the tours of variants live at /origins/variants
// (old /study/tours links still work).
// Sections that open one item at a time, with its own address: /origins/themes/saved.
const ITEM_SECTIONS = ['side-by-side', 'threads', 'contradictions', 'added', 'prophecy', 'manuscripts', 'jesus'];
const STUDY_SLUG = { tours: 'variants', threads: 'themes', added: 'added-later' }; // old /threads links still work too
const studySection = (x) => { const id = Object.keys(STUDY_SLUG).find((k) => STUDY_SLUG[k] === x) ?? x; return STUDY_SECTIONS.includes(id) ? id : null; };
const WRITER_SLUG = { mt: 'matthew', mk: 'mark', lk: 'luke' };

export function refToHash(ref) {
  if (ref.about) return ref.anchor ? `#${ref.anchor}` : '#about';
  if (ref.books) return '#books';
  if (ref.word) return `#word-${ref.word}`;
  if (ref.tool === 'study') {
    let h = '#origins';
    if (ref.section) h += `-${STUDY_SLUG[ref.section] ?? ref.section}`;
    if (ITEM_SECTIONS.includes(ref.section) && ref.item) h += `-${ref.item}`;
    return h;
  }
  if (ref.profile) return `#profile-${WRITER_SLUG[ref.profile]}`;
  if (ref.tool === 'parallels' && ref.q) return '#gp-q';
  if (ref.tool === 'parallels' && ref.first) return '#gp-first';
  if (ref.tool === 'parallels') {
    let h = '#parallels';
    if (ref.passage) h += `-${ref.passage}`;
    if (ref.passage && ref.writer) h += `-${WRITER_SLUG[ref.writer]}`;
    return h;
  }
  const { book, chapter, from, to } = ref;
  let h = `#${book.slug}-${chapter}`;
  if (from) h += `-${from}`;
  if (to && to !== from) h += `-${to}`;
  return h;
}

export function hashToRef(hash) {
  const h = hash.replace(/^#/, '');
  if (h === 'about' || h.startsWith('about-')) return { about: true, anchor: h };
  // Origins: #origins, #origins-variants, #study-side-by-side-judas (and the old #books, the timeline)
  if (h === 'books') return { tool: 'text', books: true };
  const wd = h.match(/^word-(\d+)$/);
  if (wd) return { tool: 'text', word: wd[1] };
  if (h === 'study-q' || h === 'origins-q') return { tool: 'parallels', q: true }; // Q moved to Gospel Parallels
  // Origins was once called Study: old #study addresses still open it.
  const st = h.match(/^(?:origins|study)(?:-(side-by-side|themes|threads|contradictions|added-later|prophecy|manuscripts|jesus)(?:-([a-z0-9-]+))?|-([a-z-]+))?$/);
  if (st) {
    const section = st[1] ? studySection(st[1]) : studySection(st[3]);
    return { tool: 'study', section, item: themeItem(section, st[2] ?? null) };
  }
  // A writer's profile: #profile-luke
  if (h === 'gp-q') return { tool: 'parallels', q: true };
  if (h === 'gp-first') return { tool: 'parallels', first: true };
  const w = h.match(/^profile-(matthew|mark|luke)$/);
  if (w) return { tool: 'parallels', profile: WRITERS[w[1]] };
  // Parallels: #parallels, #parallels-11, #parallels-11-luke (passage ids can be like 237a)
  const p = h.match(/^parallels(?:-([0-9]+[a-z]?))?(?:-(matthew|mark|luke))?$/);
  if (p) return { tool: 'parallels', passage: p[1] ?? null, writer: p[2] ? WRITERS[p[2]] : null };
  const m = h.match(/^((?:[123]-)?[a-z]+)-(\d+)(?:-(\d+))?(?:-(\d+))?$/);
  if (!m) return null;
  const book = BOOKS.find((b) => b.slug === m[1]);
  if (!book) return null;
  const from = m[3] ? Number(m[3]) : null;
  return { tool: 'text', book, chapter: Number(m[2]), from, to: m[4] ? Number(m[4]) : from };
}

// A writer's profile page: /gp/profile/luke (#profile-luke without a server).
export const profileUrl = (writer) => refToUrl({ tool: 'parallels', profile: writer });
// "What about Q?" inside Gospel Parallels: /gp/q (#gp-q without a server).
export const gpQUrl = () => refToUrl({ tool: 'parallels', q: true });
// "Which Gospel came first?": /gp/first (#gp-first without a server).
export const gpFirstUrl = () => refToUrl({ tool: 'parallels', first: true });

export function refLabel({ book, chapter, from, to }) {
  let s = book.chapters === 1 ? book.name : `${book.name} ${chapter}`;
  if (from) s += `${book.chapters === 1 ? ' ' : ':'}${from}`;
  if (to && to !== from) s += `–${to}`;
  return s;
}

// Real paths only where a server sends every path to the app (Cloudflare Pages, Vite's dev server).
export const PATH_MODE = typeof location !== 'undefined'
  && (/(^|\.)attested\.study$|\.pages\.dev$/.test(location.hostname)
    || (/^(localhost|127\.0\.0\.1)$/.test(location.hostname) && !location.pathname.endsWith('.html')));

export function refToPath(ref) {
  if (ref.about) {
    const section = ref.anchor && ref.anchor !== 'about' ? ref.anchor.replace(/^about-/, '') : '';
    return section ? `/how-it-works#${section}` : '/how-it-works';
  }
  if (ref.books) return '/books';
  if (ref.word) return `/word/${ref.word}`;
  if (ref.tool === 'study') {
    let p = '/origins';
    if (ref.section) p += `/${STUDY_SLUG[ref.section] ?? ref.section}`;
    if (ITEM_SECTIONS.includes(ref.section) && ref.item) p += `/${ref.item}`;
    return p;
  }
  if (ref.profile) return `/gp/profile/${WRITER_SLUG[ref.profile]}`;
  if (ref.tool === 'parallels' && ref.q) return '/gp/q';
  if (ref.tool === 'parallels' && ref.first) return '/gp/first';
  if (ref.tool === 'parallels') {
    let p = '/gp';
    if (ref.passage) p += `/${ref.passage}`;
    if (ref.passage && ref.writer) p += `/${WRITER_SLUG[ref.writer]}`;
    return p;
  }
  const { book, chapter, from, to } = ref;
  let p = `/${book.slug}/${chapter}`;
  if (from) p += `/${from}`;
  if (to && to !== from) p += `-${to}`;
  return p;
}

export function pathToRef(pathname, hash = '') {
  const parts = pathname.toLowerCase().replace(/\/index\.html$/, '').split('/').filter(Boolean);
  if (!parts.length) return null;
  if (parts[0] === 'how-it-works') {
    const section = hash.replace(/^#/, '');
    return { about: true, anchor: section ? `about-${section}` : 'about' };
  }
  if (parts[0] === 'books') return { tool: 'text', books: true };
  if (parts[0] === 'word' && /^\d+$/.test(parts[1] ?? '')) return { tool: 'text', word: String(Number(parts[1])) };
  if (parts[0] === 'study' || parts[0] === 'origins') parts[0] = 'origins'; // Origins was once called Study
  if (parts[0] === 'origins' && parts[1] === 'q') return { tool: 'parallels', q: true }; // Q moved to Gospel Parallels
  if (parts[0] === 'origins') {
    const section = studySection(parts[1]);
    return { tool: 'study', section, item: themeItem(section, ['side-by-side', 'themes', 'threads', 'contradictions', 'added-later', 'prophecy', 'manuscripts', 'jesus'].includes(parts[1]) ? parts[2] ?? null : null) };
  }
  if (parts[0] === 'gp' && parts[1] === 'q') return { tool: 'parallels', q: true };
  if (parts[0] === 'gp' && parts[1] === 'first') return { tool: 'parallels', first: true };
  if (parts[0] === 'gp' && parts[1] === 'profile' && WRITERS[parts[2]]) return { tool: 'parallels', profile: WRITERS[parts[2]] };
  if (parts[0] === 'gp') {
    const passage = parts[1] && /^[0-9]+[a-z]?$/.test(parts[1]) ? parts[1] : null;
    const writer = WRITERS[parts[2]] ?? null;
    return { tool: 'parallels', passage, writer };
  }
  const book = BOOKS.find((b) => b.slug === parts[0]);
  if (!book) return null;
  const chapter = Number(parts[1]) || 1;
  const v = parts[2]?.match(/^(\d+)(?:-(\d+))?$/);
  const from = v ? Number(v[1]) : null;
  return { tool: 'text', book, chapter, from, to: v?.[2] ? Number(v[2]) : from };
}

// The link for a place, in whichever URL style this page uses.
export const refToUrl = (ref) => (PATH_MODE ? refToPath(ref) : refToHash(ref));
// A link to the explainer, optionally to one section ('bsb', 'parallels', 'timeline').
export const aboutUrl = (section) => refToUrl({ about: true, anchor: section ? `about-${section}` : 'about' });

// Where the current URL points.
export function locationToRef() {
  if (!PATH_MODE) return hashToRef(location.hash);
  return pathToRef(location.pathname, location.hash);
}
// The timeline on its own, under the New Testament header (from the order control).
export const booksUrl = () => refToUrl({ tool: 'text', books: true });
// A word study: every place a Greek word appears (by Strong's number, G1401 -> /word/1401).
export const wordUrl = (strongs) => refToUrl({ tool: 'text', word: String(Number(String(strongs).replace(/\D/g, ''))) });
export const studyUrl = (section = null, item = null) => refToUrl({ tool: 'study', section, item });
