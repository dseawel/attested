// Gospel Parallels: a small summary of every passage, for the whole-book bar in the header.
// For each passage, each Gospel that has it (as the writer), and each set of the other Gospels that could be
// its sources: how many of the writer's Greek words were copied word for word from each source, from both,
// or adapted. Run after pipeline/parallels.py: node scripts/gp-summary.mjs
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { analyze } from '../src/lib/parallels.js';

const dir = new URL('../public/data/parallels/', import.meta.url);
const index = JSON.parse(readFileSync(new URL('index.json', dir)));
const groups = {};
for (const f of readdirSync(dir).filter((x) => /^g-\d+\.json$/.test(x))) groups[+f.slice(2, -5)] = JSON.parse(readFileSync(new URL(f, dir)));

const G = ['mk', 'mt', 'lk'];
const out = {};
for (const meta of index.passages) {
  const p = groups[meta.g]?.[meta.f];
  if (!p) continue;
  const row = {};
  for (const w of G) {
    if (!p.cols[w]) continue;
    const others = G.filter((g) => g !== w && p.cols[g]);
    const sets = [...others.map((g) => [g]), ...(others.length === 2 ? [others] : [])];
    const r = { t: analyze(p, w, []).stats.total };
    for (const s of sets) {
      const { forWriter } = analyze(p, w, s);
      // [word for word from the first source only, from the second only, from both, adapted]
      const c = [0, 0, 0, 0];
      for (const m of forWriter.values()) {
        if (m.cls !== 'v') c[3]++;
        else if (m.from.length > 1) c[2]++;
        else c[m.from[0] === s[0] ? 0 : 1]++;
      }
      r[s.join('+')] = c;
    }
    row[w] = r;
  }
  out[meta.n] = row;
}
writeFileSync(new URL('summary.json', dir), JSON.stringify(out));
console.log(`summary.json: ${Object.keys(out).length} passages`);
