import { useEffect, useState } from 'react';
import HeadMark from './HeadMark.jsx';
import { useStudySection } from './StudyNav.jsx';
import { GROUPS, LABELS, groupOf } from '../data/study.js';
import { studyUrl } from '../lib/reference.js';
import { useMedia } from '../hooks/useMedia.js';
import { useScrolledPast } from '../hooks/useScrolledPast.js';

// Phones only: once the top bar and section links have scrolled away, a slim bar pins to the top
// with the Α mark, the section you're reading and a chevron that opens the section links again.
// In the timeline it also carries the order switch.
export default function StudyPin({ section, order, setOrder }) {
  const phone = useMedia('(max-width: 760px)');
  const past = useScrolledPast(120);
  const here = useStudySection(section);
  const [open, setOpen] = useState(false);
  const show = phone && past;
  useEffect(() => { if (!show) setOpen(false); }, [show]);
  if (!phone) return null;
  return (
    <div className={`study-pin${show ? ' show' : ''}`} inert={!show || undefined} aria-hidden={!show || undefined}>
      <div className="study-pin-row">
        <HeadMark />
        <span className="study-pin-title"><small>{groupOf(here).short} ·</small> {LABELS[here]}</span>
        <button type="button" className={`jump-toggle${open ? ' open' : ''}`} aria-expanded={open} aria-controls="study-pin-menu"
          aria-label={open ? 'Hide sections' : 'Go to another section'} onClick={() => setOpen((o) => !o)}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        {here === 'timeline' && !open && (
          <div className="seg" role="group" aria-label="Book order">
            <button type="button" aria-pressed={order !== 'written'} onClick={() => setOrder('canon')}>Canon</button>
            <button type="button" aria-pressed={order === 'written'} onClick={() => setOrder('written')}>Written</button>
          </div>
        )}
      </div>
      {open && (
        <nav id="study-pin-menu" className="study-nav study-pin-menu" aria-label="Study sections">
          {GROUPS.map((q) => (
            <div key={q.id} className="pin-q">
              <b>{q.label}</b>
              {q.sections.map((x) => (
                <a key={x} href={studyUrl(x)} aria-current={here === x ? 'true' : undefined} onClick={() => setOpen(false)}>{LABELS[x]}</a>
              ))}
            </div>
          ))}
        </nav>
      )}
    </div>
  );
}
