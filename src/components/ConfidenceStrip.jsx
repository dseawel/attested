import { BAND_COLOR, band } from '../lib/evidence.js';
import { stripStats } from '../lib/chapterStats.js';

// A thin bar with one sliver per Greek word in the chapter, colored by confidence.
// Shows at a glance where the manuscripts divide; click to jump to that verse.
// Above it, a thin line marks the verses where a papyrus survives.
export function ChapterStats({ chapter, catalog }) {
  const s = stripStats(chapter, catalog);
  return (
    <p className="stats">
      Of <b>{s.words}</b> Greek words, <b>{s.full}</b> ({Math.round((100 * s.full) / (s.words || 1))}%) are read the same way by every
      early witness that preserves them. <b>{s.divided}</b> sit where the witnesses divide.
      {s.papyri && (s.papVerses
        ? <> <span className="pap-key" aria-hidden="true" />A papyrus survives for <b>{s.papVerses}</b> of {s.verses} verses.</>
        : <> No papyrus survives for this chapter; its evidence starts in the 300s or later.</>)}
    </p>
  );
}

export default function ConfidenceStrip({ chapter, catalog }) {
  const papyri = new Set((catalog?.witnesses ?? []).filter((w) => /^Papyrus/.test(w.kind ?? '')).map((w) => w.id));
  const hasPap = (v) => papyri.size > 0 && Object.keys(chapter.verses.find((x) => x.v === v)?.wd ?? {}).some((id) => papyri.has(id) && chapter.verses.find((x) => x.v === v).wd[id]);
  const papVerses = new Set(chapter.verses.filter((v) => hasPap(v.v)).map((v) => v.v));
  const words = chapter.verses.flatMap((v) => (v.words ?? []).map((w) => ({ v: v.v, w })));
  const jump = (v) => document.getElementById(`v${v}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });

  return (
    <>
      {papyri.size > 0 && (
        <div className="strip-pap" aria-hidden="true">
          {words.map(({ v }, i) => <i key={i} className={papVerses.has(v) ? 'on' : undefined} />)}
        </div>
      )}
      <div className="strip" aria-label="How well the early manuscripts attest every Greek word in this chapter, in order">
        {words.map(({ v, w }, i) => {
          const b = band(w.c);
          return (
            <i
              key={i}
              title={`${chapter.chapter}:${v} ${w.g} — ${w.c ?? 'no data'}`}
              style={{ background: b === 'high' ? 'var(--line)' : BAND_COLOR[b] }}
              onClick={() => jump(v)}
            />
          );
        })}
      </div>
    </>
  );
}
