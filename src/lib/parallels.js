// Working out, for one passage, which words a Gospel writer took from their sources.
//
// The data (pipeline/parallels.py) stores one alignment per pair of Gospels:
//   pairs["mk|mt"] = [[markWordIndex, matthewWordIndex, cls], ...]   cls: "v" verbatim, "e" edited
// Word indexes count through the passage's Greek words, verse by verse (verse.o is each verse's offset).

const RANK = { v: 2, e: 1 };

// For the writer and each source: a Map from word index to what it matched.
export function analyze(passage, writer, sources) {
  const forWriter = new Map(); // index -> { cls, from: [sourceId...] }
  const forSource = {}; // sourceId -> Map(index -> cls)
  const stats = { total: countWords(passage.cols[writer]), bySource: {} };

  for (const s of sources) {
    const key = passage.pairs[`${writer}|${s}`] ? `${writer}|${s}` : `${s}|${writer}`;
    const pairs = passage.pairs[key] ?? [];
    const writerFirst = key.startsWith(writer);
    const srcMap = new Map();
    let v = 0, e = 0;
    for (const [a, b, cls] of pairs) {
      const [wi, si] = writerFirst ? [a, b] : [b, a];
      srcMap.set(si, cls);
      const cur = forWriter.get(wi);
      if (!cur || RANK[cls] > RANK[cur.cls]) forWriter.set(wi, { cls, from: [s] });
      else if (cur.cls === cls) cur.from.push(s);
      if (cls === 'v') v++; else e++;
    }
    forSource[s] = srcMap;
    stats.bySource[s] = { v, e, total: countWords(passage.cols[s]) };
  }
  let v = 0, e = 0;
  for (const { cls } of forWriter.values()) cls === 'v' ? v++ : e++;
  stats.v = v; stats.e = e;
  return { forWriter, forSource, stats };
}

const countWords = (verses = []) => verses.reduce((n, v) => n + v.words.length, 0);

// An English phrase takes the strongest match among the Greek words behind it.
export function chunkMatch(verse, chunk, map) {
  const ids = [chunk.m, ...(chunk.g ?? [])];
  let best = null;
  for (const i of ids) {
    const m = map.get(verse.o + i);
    const cls = typeof m === 'string' ? m : m?.cls;
    if (cls && (!best || RANK[cls] > RANK[best.cls])) best = typeof m === 'string' ? { cls } : m;
  }
  return best;
}

export const wordMatch = (verse, gi, map) => {
  const m = map.get(verse.o + gi);
  return typeof m === 'string' ? { cls: m } : m ?? null;
};

// Sources for a writer under an authorship order: every Gospel written before it.
export const sourcesFor = (order, writer) => order.order.slice(0, order.order.indexOf(writer));

export const pct = (n, d) => (d ? Math.round((100 * n) / d) : 0);

// The passages one Gospel has, in that Gospel's own order (chapter, then verse), so the passage
// menu and the next/previous arrows read through the authoring Gospel from start to finish.
const _sorted = new WeakMap();
export function passagesFor(index, writer) {
  if (!index) return [];
  let byWriter = _sorted.get(index);
  if (!byWriter) _sorted.set(index, (byWriter = {}));
  if (!byWriter[writer]) {
    const key = (p) => p.span?.[writer] ?? [Infinity, Infinity, Infinity, Infinity];
    byWriter[writer] = index.passages
      .filter((p) => p.refs[writer])
      .map((p, i) => [p, i])
      .sort(([a, i], [b, j]) => {
        const x = key(a), y = key(b);
        return x[0] - y[0] || x[1] - y[1] || x[2] - y[2] || x[3] - y[3] || i - j;
      })
      .map(([p]) => p);
  }
  return byWriter[writer];
}
