import { tourById } from '../data/tours.js';

// The current stop of a guided tour (data/tours.js). It sits at the top of the evidence panel,
// above the manuscripts it's about. With the panel closed it shrinks to a pill that reopens it.
export default function TourCard({ tour, onGo, onEnd, compact = false }) {
  const t = tourById(tour.id);
  const st = t.stops[tour.i];
  const n = t.stops.length;
  if (compact) {
    return (
      <div className="tour-pill" role="region" aria-label="Famous variants">
        <button type="button" onClick={() => onGo(tour.i)}>
          <span className="tp-k">Variants</span> {t.title} · {tour.i + 1} of {n}
        </button>
        <button type="button" className="tp-x" onClick={onEnd} aria-label="Stop stepping through these variants">×</button>
      </div>
    );
  }
  return (
    <section className="tour-card" aria-label={`Famous variants: ${t.title}, ${tour.i + 1} of ${n}`}>
      <div className="tc-top">
        <span className="tc-k">{t.title} · {tour.i + 1} of {n}</span>
        <button type="button" className="tc-x" onClick={onEnd} aria-label="Close" title="Close">×</button>
      </div>
      <h3>{st.title}</h3>
      <p>{st.text}</p>
      <div className="tc-nav">
        {tour.i > 0 && <button type="button" className="tc-back" onClick={() => onGo(tour.i - 1)}>← Back</button>}
        {tour.i < n - 1
          ? <button type="button" className="btn tc-next" onClick={() => onGo(tour.i + 1)}>Next: {t.stops[tour.i + 1].title} →</button>
          : <button type="button" className="btn tc-next" onClick={onEnd}>Done</button>}
      </div>
    </section>
  );
}
