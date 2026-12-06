import { useState } from 'react';
import { ADDITIONS } from '../data/additions.js';
import { studyUrl } from '../lib/reference.js';
import AddTimeline from './AddTimeline.jsx';

// In the reader, above a passage that Added later covers: a slim strip with the passage's history as dots
// (filled: a copy or writer that has it; hollow: one that lacks it). It opens in place into the full timeline.
export default function PassageHistory({ id }) {
  const a = ADDITIONS.find((x) => x.id === id);
  const [open, setOpen] = useState(false);
  if (!a) return null;
  const ev = [...a.events].sort((x, y) => x[0] - y[0]);
  const lo = ev[0][0];
  const hi = ev[ev.length - 1][0];
  const at = (y) => (hi > lo ? ((y - lo) / (hi - lo)) * 100 : 50);
  const has = ev.filter((e) => e[1]).length;
  const panel = `ph-${a.id}`;
  return (
    <aside className={`ph${open ? ' open' : ''}`} lang="en" aria-label={`History of ${a.label ?? a.title}`}>
      <button type="button" className="ph-bar" aria-expanded={open} aria-controls={panel} onClick={() => setOpen((o) => !o)}>
        <span className="ph-t"><b>Added later</b> · {a.title}<span className="ph-sub">{a.sub}</span></span>
        <span className="ph-dots" aria-hidden="true">
          <span className="ph-line" />
          {ev.map((e, i) => <i key={i} className={`${e[1] ? 'has' : 'lack'}${e[3] === 'w' ? ' w' : ''}`} style={{ left: `${at(e[0])}%` }} />)}
          <span className="ph-y lo">{lo}</span><span className="ph-y hi">{hi}</span>
        </span>
        <span className="sr-only">{has} of {ev.length} early copies and writers have it. {open ? 'Hide' : 'Show'} the timeline.</span>
        <svg className="ph-chev" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <div id={panel} className="ph-body">
          <p className="ph-first">{a.first}</p>
          <AddTimeline events={a.events} slug={a.ref[0]} />
          <a className="ph-more" href={studyUrl('added', a.id)}>The full story in Added later →</a>
        </div>
      )}
    </aside>
  );
}
