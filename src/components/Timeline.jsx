import { compositionFor } from '../data/scholarship.js';
import { aboutUrl } from '../lib/reference.js';
import InfoTip from './InfoTip.jsx';

// When a book was written vs. when its surviving witnesses were copied.
// Drawn with plain positioned HTML on a 50–600 AD scale, so it reflows at any width.
const START = 50, END = 600;
const x = (year) => `${((year - START) / (END - START)) * 100}%`;
const w = (lo, hi) => `${Math.max(((hi - lo) / (END - START)) * 100, 0.6)}%`;
const TICKS = [100, 200, 300, 400, 500, 600];
const LATE = 470; // a bar ending after this has no room for its date on the right

export default function Timeline({ catalog, book, compact = false }) {
  const comp = compositionFor(book.slug, book.name);
  const consensus = comp?.consensus;
  const estimates = comp?.estimates ?? [];
  const witnesses = [...catalog.witnesses].sort((a, b) => a.lo - b.lo);
  const earliest = witnesses.find((v) => v.cls === 1) ?? witnesses[0];
  if (!earliest) return null;

  if (compact) {
    return (
      <a className="mini-tl" href={aboutUrl('timeline')} aria-label={`Timeline: when ${book.name} was written and when its earliest copies were made. Open the full timeline.`}>
        <div className="tl-track">
          {consensus && <span className="tl-band" style={{ left: x(consensus.lo), width: w(consensus.lo, consensus.hi) }} />}
          {witnesses.map((m) => (
            <span key={m.id} className={`tl-dot c${m.cls}${/^Papyrus/.test(m.kind ?? '') ? ' pap' : ''}`} style={{ left: x((m.lo + m.hi) / 2) }} />
          ))}
        </div>
        <span className="mini-cap">
          {consensus && <>Written {consensus.lo === consensus.hi ? `c. ${consensus.lo}` : `c. ${consensus.lo}–${consensus.hi}`} · </>}earliest surviving copy {earliest.date} ({earliest.sig}) · full timeline
        </span>
      </a>
    );
  }

  return (
    <figure className="tl" id="about-timeline">
      <div className="tl-rows">
        <div className="tl-row">
          <span className="tl-name">{book.name} written</span>
          <div className="tl-track">
            {consensus && <span className="tl-band" style={{ left: x(consensus.lo), width: w(consensus.lo, consensus.hi) }} title={consensus.label} />}
          </div>
        </div>
        {witnesses.map((m) => (
          <div className="tl-row" key={m.id}>
            <span className="tl-name">
              {m.link
                ? <a href={m.link} target="_blank" rel="noopener" title={`See ${m.name} in its catalog (opens a new tab)`}><b>{m.sig}</b> <span>{m.name}</span></a>
                : <><b>{m.sig}</b> <span>{m.name}</span></>}
            </span>
            <div className="tl-track">
              {/* Clamped to the chart; late copies put their date before the bar so nothing runs off the right. */}
              <span className={`tl-bar c${m.cls}${m.hi > END ? ' runs-on' : ''}`} style={{ left: x(Math.min(m.lo, END)), width: w(Math.min(m.lo, END), Math.min(m.hi, END)) }} title={`${m.name}, ${m.date}`} />
              {Math.min(m.hi, END) > LATE
                ? <span className="tl-date before" style={{ right: `calc(100% - ${x(Math.min(m.lo, END))} + 6px)` }}>{m.date}</span>
                : <span className="tl-date" style={{ left: `calc(${x(m.hi)} + 6px)` }}>{m.date}</span>}
            </div>
          </div>
        ))}
        <div className="tl-row tl-axis" aria-hidden="true">
          <span className="tl-name" />
          <div className="tl-track">
            {TICKS.map((t) => <span key={t} className="tl-tick" style={{ left: x(t) }}>{t}</span>)}
          </div>
        </div>
      </div>
      <figcaption>
        <span className="key"><i className="tl-band" /> When {book.name} was written</span>
        <span className="key"><i className="tl-bar c1" /> Manuscript</span>
        <span className="key"><i className="tl-bar c2" /> Amulet or fragment</span>
        <span className="key"><i className="tl-bar c3" /> Quotation in an early writer</span>
      </figcaption>
      <h4 className="tl-h">When was {book.name} written, and by whom?</h4>
      {comp?.author && <p className="src">Author: {comp.author}.</p>}
      <ul className="estimates">
        {estimates.map((e) => (
          <li key={e.scholar}>
            <b>{e.scholar}</b>: {e.label}.{e.note && <InfoTip label={`About this date for ${book.name}`} note={e.note} />}{' '}
            <span className="src">{e.url ? <a href={e.url} target="_blank" rel="noopener">{e.source} ↗</a> : e.source}</span>
          </li>
        ))}
      </ul>
      {consensus && (
        <p className="src">
          Range shown: {consensus.label}.{' '}
          <a href={consensus.url} target="_blank" rel="noopener">{consensus.source} ↗</a>
        </p>
      )}
    </figure>
  );
}
