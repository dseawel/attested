// Where Origins talks about a verse: for the reader's markers. Built once from the hand-written Origins
// data, so a new theme, contradiction, addition or prophecy gets its marker without further work.
// Map key: "slug-chapter"; value: Map of verse -> [{ kind, label, href }].
import { ADDITIONS } from '../data/additions.js';
import { CONTRADICTIONS } from '../data/contradictions.js';
import { THREADS } from '../data/threads.js';
import { PROPHECIES } from '../data/prophecies.js';
import { BOOKS } from '../data/books.js';
import { studyUrl } from './reference.js';

const NT = new Set(BOOKS.map((b) => b.slug));
let INDEX = null;

function build() {
  const idx = new Map();
  const add = (slug, c, v, mark) => {
    if (!NT.has(slug)) return;
    const k = `${slug}-${c}`;
    if (!idx.has(k)) idx.set(k, new Map());
    const m = idx.get(k);
    if (!m.has(v)) m.set(v, []);
    if (!m.get(v).some((x) => x.href === mark.href)) m.get(v).push(mark);
  };
  for (const a of ADDITIONS) add(a.ref[0], a.ref[1], a.ref[2], { kind: 'added', id: a.id, label: `Added later: ${a.title}`, href: studyUrl('added', a.id) });
  for (const x of PROPHECIES) add(x.ref[0], x.ref[1], x.ref[2], { kind: 'prophecy', label: `Prophecy: ${x.title}`, href: studyUrl('prophecy', x.id) });
  for (const x of CONTRADICTIONS) for (const s of x.sides) add(s.ref[0], s.ref[1], s.ref[2], { kind: 'contradiction', label: x.title, href: studyUrl('contradictions', x.id) });
  for (const t of THREADS) for (const s of t.stops) add(s.slug, s.chapter, s.from, { kind: 'theme', label: `Theme: ${t.short ?? t.title}`, href: studyUrl('threads', t.id) });
  return idx;
}

export function originsLinks(slug, chapter) {
  INDEX ??= build();
  return INDEX.get(`${slug}-${chapter}`) ?? null;
}
