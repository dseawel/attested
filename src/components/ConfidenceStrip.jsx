import { BAND_COLOR, band } from '../lib/evidence.js';

// A thin bar with one sliver per Greek word in the chapter, colored by confidence.
// Shows at a glance where the manuscripts divide; click to jump to that verse.
// Above it, a thin line marks the verses where a papyrus survives.
export default function ConfidenceStrip({ chapter, catalog }) {
  const papyri = new Set((catalog?.witnesses ?? []).filter((w) => /^Papyrus/.test(w.kind ?? '')).map((w) => w.id));
  const hasPap = (v) => papyri.size > 0 && Object.keys(chapter.verses.find((x) => x.v === v)?.wd ?? {}).some((id) => papyri.has(id) && chapter.verses.find((x) => x.v === v).wd[id]);
  const papVerses = new Set(chapter.verses.filter((v) => hasPap(v.v)).map((v) => v.v));
  const words = chapter.verses.flatMap((v) => (v.words ?? []).map((w) => ({ v: v.v, w })));
  const full = words.filter((x) => x.w.c === 100).length;
  const divided = words.filter((x) => x.w.c != null && x.w.c < 70).length;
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
      <p className="stats">
        Of <b>{words.length}</b> Greek words, <b>{full}</b> ({Math.round((100 * full) / words.length)}%) are read the same way by every
        early witness that preserves them. <b>{divided}</b> sit where the witnesses divide.
        {papyri.size > 0 && (papVerses.size
          ? <> <span className="pap-key" aria-hidden="true" />A papyrus survives for <b>{papVerses.size}</b> of {chapter.verses.length} verses.</>
          : <> No papyrus survives for this chapter; its evidence starts in the 300s or later.</>)}
      </p>
    </>
  );
}
