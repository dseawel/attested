import { bookDate } from '../data/scholarship.js';

// Added later: when the passage shows up, read down the page. Filled markers have the passage, hollow
// ones lack it; circles are manuscripts, squares writers, translations and printed editions. Spacing
// follows the years between entries (within limits), and long gaps are labeled.
export default function AddTimeline({ events, slug }) {
  const written = bookDate(slug);
  const rows = [
    ...(written ? [{ y: written.lo, label: 'The book is written', yl: written.hi > written.lo ? `${written.lo}–${written.hi}` : `${written.lo}`, kind: 'written' }] : []),
    ...[...events].sort((a, b) => a[0] - b[0]).map(([y, has, label, k]) => ({ y, label, has, kind: k })),
  ];
  return (
    <figure className="at">
      <ol className="at-list">
        {rows.map((r, i) => {
          const gap = i ? r.y - rows[i - 1].y : 0;
          const space = Math.min(40, Math.max(0, gap * 0.22));
          return (
            <li key={`${r.y}-${r.label}`} className={`at-row ${r.kind}${r.has ? ' has' : r.kind === 'written' ? '' : ' lack'}`} style={{ marginTop: space }}>
              {gap >= 250 && <span className="at-gap">{gap} years</span>}
              <span className="at-y">{r.yl ?? (r.y >= 1000 ? r.y : `c. ${r.y}`)}</span>
              <span className="at-m" aria-hidden="true" />
              <span className="at-l">{r.label}{r.kind !== 'written' && <small>{r.has ? 'has it' : 'lacks it'}</small>}</span>
            </li>
          );
        })}
      </ol>
      <figcaption>
        <span><i className="at-k ms has" /> manuscript with it</span>
        <span><i className="at-k ms" /> manuscript without it</span>
        <span><i className="at-k wr has" /> writer, translation or edition</span>
        <span>Dates are approximate.</span>
      </figcaption>
    </figure>
  );
}
