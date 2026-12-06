// Manuscript profiles: which verses each witness still preserves, read from the chapter files.
// Writes public/data/ms-coverage.json: { tot: { book: verses }, ms: { id: { n: verses, b: { book: ["1:1-5,7", "2:3"] },
//   gaps: [[book, "1:1", "25:6", verses, 'lost' | 'never']] stretches missing inside the books it has, miss: [books] (whole-Bible codices only),
//   corr: corrections by later hands, cx: [[book, chapter, verse, before, after]] a few examples } } }
// Run after the chapter data changes: node scripts/ms-coverage.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { BOOKS } from '../src/data/books.js';

const dir = new URL('../public/data/', import.meta.url);
const out = {};
const tot = {};
const order = {}; // each book's verses in order, as [chapter, verse]
const have = {}; // id -> Set of "book c:v"
const lacks = {}; // id -> Set of "book c:v" where the copy has the place but not the verse (wd is null)
const corr = {}; // id -> { n, ex } // verses in each book, so a profile can say how much of it survives
const ranges = (vs) => {
  const parts = [];
  for (let i = 0; i < vs.length; i++) {
    let j = i;
    while (j + 1 < vs.length && vs[j + 1] === vs[j] + 1) j++;
    parts.push(i === j ? `${vs[i]}` : `${vs[i]}-${vs[j]}`);
    i = j;
  }
  return parts.join(',');
};
for (const book of BOOKS) {
  for (let c = 1; c <= book.chapters; c++) {
    let d;
    try { d = JSON.parse(readFileSync(new URL(`${book.slug}-${String(c).padStart(2, '0')}.json`, dir))); } catch { continue; }
    const per = {};
    tot[book.slug] = (tot[book.slug] ?? 0) + d.verses.length;
    for (const v of d.verses) {
      const n = parseInt(v.v, 10);
      (order[book.slug] ??= []).push([c, n]);
      for (const [id, notes] of Object.entries(v.notes ?? {})) {
        for (const x of notes) {
          if (!('c' in x)) continue;
          const k = (corr[id] ??= { n: 0, ex: [] });
          k.n++;
          // A few examples, from different books, where both readings are words.
          const plain = (t) => /^[Α-ΩϹ ]+$/.test(t ?? '');
          if (k.ex.length < 3 && plain(x.o) && plain(x.c) && !k.ex.some((e) => e[0] === book.slug)) k.ex.push([book.slug, c, n, x.o, x.c]);
        }
      }
      for (const [id, t] of Object.entries(v.wd ?? {})) {
        if (Array.isArray(t) && t.length) { (per[id] ??= new Set()).add(n); (have[id] ??= new Set()).add(`${book.slug} ${c}:${n}`); }
        if (t === null) (lacks[id] ??= new Set()).add(`${book.slug} ${c}:${n}`);
      }
    }
    for (const [id, set] of Object.entries(per)) {
      const vs = [...set].sort((a, z) => a - z);
      const o = (out[id] ??= { n: 0, b: {} });
      o.n += vs.length;
      (o.b[book.slug] ??= []).push(`${c}:${ranges(vs)}`);
    }
  }
}
// Gaps: inside each book a copy has, stretches of 10 or more verses in a row that it doesn't preserve.
const { witnesses } = JSON.parse(readFileSync(new URL('witnesses.json', dir)));
for (const w of witnesses) {
  const o = out[w.id];
  if (!o) continue;
  if (corr[w.id]) { o.corr = corr[w.id].n; o.cx = corr[w.id].ex; }
  if (o.n < 100) continue; // fragments: what survives already says it
  // Each gap: [book, from, to, verses, kind]: 'lost' (pages lost or damaged) or 'never' (the copy goes on without these verses).
  const gaps = [];
  for (const slug of Object.keys(o.b)) {
    let run = null;
    const close = () => { if (run && (run.n >= 10 || run.kind === 'never')) gaps.push([slug, run.a, run.z, run.n, run.kind]); run = null; };
    for (const [c, v] of order[slug]) {
      const key = `${slug} ${c}:${v}`;
      if (have[w.id].has(key)) { close(); continue; }
      const kind = lacks[w.id]?.has(key) ? 'never' : 'lost';
      if (run && run.kind !== kind) close();
      if (run) { run.z = `${c}:${v}`; run.n++; } else run = { a: `${c}:${v}`, z: `${c}:${v}`, n: 1, kind };
    }
    close();
  }
  if (gaps.length) o.gaps = gaps;
  if (/whole Bible/.test(w.kind)) {
    const miss = BOOKS.map((b) => b.slug).filter((b) => !o.b[b]);
    if (miss.length) o.miss = miss;
  }
}
writeFileSync(new URL('ms-coverage.json', dir), JSON.stringify({ tot, ms: out }));
console.log(`ms-coverage.json: ${Object.keys(out).length} witnesses`);
