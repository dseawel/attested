// Sanity checks on public/data: every file parses, and every chapter has the shape the app expects.
// Run in CI so a bad data rebuild can never reach production.
import { readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../public/data/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
let problems = 0;
const fail = (msg) => { console.error(`✗ ${msg}`); problems++; };

const catalog = JSON.parse(readFileSync(new URL('witnesses.json', dir)));
const ids = new Set(catalog.witnesses.map((w) => w.id));
if (ids.size === 0) fail('witnesses.json has no witnesses');

for (const f of files.filter((f) => /^[a-z0-9-]+-\d\d\.json$/.test(f))) {
  let data;
  try { data = JSON.parse(readFileSync(new URL(f, dir))); } catch (e) { fail(`${f}: ${e.message}`); continue; }
  if (!Array.isArray(data.verses) || data.verses.length === 0) fail(`${f}: no verses`);
  for (const v of data.verses ?? []) {
    if (v.omitted) continue;
    if (!v.words?.length || !v.chunks?.length) fail(`${f} verse ${v.v}: missing words or chunks`);
    for (const c of v.chunks ?? []) if (!v.words[c.m]) fail(`${f} verse ${v.v}: chunk points at missing word ${c.m}`);
    for (const w of v.words ?? []) {
      if (w.c != null && (w.c < 0 || w.c > 100)) fail(`${f} verse ${v.v}: score out of range`);
      for (const id of Object.keys(w.w)) if (!ids.has(id)) fail(`${f} verse ${v.v}: unknown witness ${id}`);
    }
  }
}

const chapters = files.filter((f) => /^[a-z0-9-]+-\d\d\.json$/.test(f)).length;
if (files.filter((f) => /^mark-\d\d\.json$/.test(f)).length !== 16) fail('expected 16 chapters of Mark');
const par = JSON.parse(readFileSync(new URL('parallels/index.json', dir)));
for (const p of par.passages) {
  try {
    const d = JSON.parse(readFileSync(new URL(`parallels/g-${String(p.g).padStart(2, '0')}.json`, dir)))[p.f];
    if (Object.keys(d.cols).length < 2) fail(`parallel ${p.n}: fewer than two Gospels`);
  } catch (e) { fail(`parallel ${p.n}: ${e.message}`); }
}
if (par.passages.length < 100) fail(`only ${par.passages.length} parallel passages`);
if (problems) process.exit(1);
console.log(`✓ ${chapters} chapters, witness catalog and ${par.passages.length} parallel passages look good`);
