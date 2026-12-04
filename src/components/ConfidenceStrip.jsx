import { BAND_COLOR, band } from '../lib/evidence.js';

// A thin bar with one sliver per Greek word in the chapter, colored by confidence.
// Shows at a glance where the manuscripts divide; click to jump to that verse.
export default function ConfidenceStrip({ chapter }) {
  const words = chapter.verses.flatMap((v) => (v.words ?? []).map((w) => ({ v: v.v, w })));
  const full = words.filter((x) => x.w.c === 100).length;
  const divided = words.filter((x) => x.w.c != null && x.w.c < 70).length;
  const jump = (v) => document.getElementById(`v${v}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });

  return (
    <>
      <div className="strip" aria-label="Confidence of every Greek word in this chapter, in order">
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
      </p>
    </>
  );
}
