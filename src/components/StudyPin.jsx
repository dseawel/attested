import { useEffect, useState } from 'react';
import HeadMark from './HeadMark.jsx';
import { useStudySection } from './StudyNav.jsx';
import { GROUPS, LABELS, groupOf } from '../data/study.js';
import { THREADS } from '../data/threads.js';
import { ACCOUNTS } from '../data/accounts.js';
import { CONTRADICTIONS } from '../data/contradictions.js';
import { ADDITIONS } from '../data/additions.js';
import { PROPHECIES } from '../data/prophecies.js';
import { JESUS } from '../data/jesus.js';
import { studyUrl } from '../lib/reference.js';
import { useCatalog } from '../hooks/useData.js';
import { msSlug } from '../data/manuscripts.js';
import { useMedia } from '../hooks/useMedia.js';
import { useScrolledPast } from '../hooks/useScrolledPast.js';

// Phones only: once the top bar and section links have scrolled away, a slim bar pins to the top
// with the Α mark, the section you're reading and a chevron that opens the section links again.
// In the timeline it also carries the order switch. Reading one theme, it shows “Themes · the theme”,
// and the chevron opens the list of themes instead.
export default function StudyPin({ section, item, order, setOrder }) {
  const phone = useMedia('(max-width: 760px)');
  const past = useScrolledPast(120);
  const here = useStudySection(section);
  const [open, setOpen] = useState(false);
  const show = phone && past;
  // Reading one theme or one account: its name, and the list of the others.
  const { data: catalog } = useCatalog();
  const MSS = catalog ? [...catalog.witnesses].sort((a, z) => a.mid - z.mid || a.lo - z.lo).map((w) => ({ id: msSlug(w), title: `${w.sig} ${w.name}`, short: w.sig })) : [];
  const LISTS = { jesus: JESUS, manuscripts: MSS, threads: THREADS, 'side-by-side': ACCOUNTS, contradictions: CONTRADICTIONS, added: ADDITIONS, prophecy: PROPHECIES };
  const list = here === section ? LISTS[section] : null;
  const theme = list?.find((t) => t.id === item) ?? null;
  useEffect(() => { if (!show) setOpen(false); }, [show]);
  if (!phone) return null;
  return (
    <div className={`study-pin${show ? ' show' : ''}`} inert={!show || undefined} aria-hidden={!show || undefined}>
      <div className="study-pin-row">
        <HeadMark />
        {theme
          ? <span className="study-pin-title"><small>{LABELS[section]} ·</small> {theme.short ?? theme.title}</span>
          : <span className="study-pin-title"><small>{groupOf(here).short} ·</small> {LABELS[here]}</span>}
        <button type="button" className={`jump-toggle${open ? ' open' : ''}`} aria-expanded={open} aria-controls="study-pin-menu"
          aria-label={theme ? (open ? 'Hide the list' : 'Go to another') : (open ? 'Hide sections' : 'Go to another section')} onClick={() => setOpen((o) => !o)}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        {here === 'timeline' && !open && (
          <div className="seg" role="group" aria-label="Book order">
            <button type="button" aria-pressed={order !== 'written'} onClick={() => setOrder('canon')}>Canon</button>
            <button type="button" aria-pressed={order === 'written'} onClick={() => setOrder('written')}>Written</button>
          </div>
        )}
      </div>
      {open && theme && (
        <ul id="study-pin-menu" className="th-menu pin-themes">
          {list.map((t) => (
            <li key={t.id}>
              {t.id === theme.id
                ? <span aria-current="page">{t.title}</span>
                : <a href={studyUrl(section, t.id)} onClick={() => setOpen(false)}>{t.title}</a>}
            </li>
          ))}
          <li className="pin-all"><a href={studyUrl(section)} onClick={() => setOpen(false)}>{{ threads: 'All themes', 'side-by-side': 'All accounts', contradictions: 'All contradictions', added: 'All additions', prophecy: 'All prophecies', manuscripts: 'All manuscripts', jesus: 'All claims' }[section]}</a></li>
        </ul>
      )}
      {open && !theme && (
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
