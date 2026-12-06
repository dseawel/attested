// Manuscript profiles: which verses each witness still preserves, read from the chapter files.
// Writes public/data/ms-coverage.json: { tot: { book: verses }, ms: { id: { n: verses, b: { book: ["1:1-5,7", "2:3"] } } } }
// Run after the chapter data changes: node scripts/ms-coverage.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { BOOKS } from '../src/data/books.js';

const dir = new URL('../public/data/', import.meta.url);
const out = {};
const tot = {}; // verses in each book, so a profile can say how much of it survives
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
      for (const [id, t] of Object.entries(v.wd ?? {})) {
        if (Array.isArray(t) && t.length) (per[id] ??= new Set()).add(n);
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
writeFileSync(new URL('ms-coverage.json', dir), JSON.stringify({ tot, ms: out }));
console.log(`ms-coverage.json: ${Object.keys(out).length} witnesses`);
