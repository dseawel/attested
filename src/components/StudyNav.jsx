import { useEffect, useRef, useState } from 'react';
import { STUDY_SECTIONS, studyUrl } from '../lib/reference.js';
import { GROUPS, LABELS, groupOf } from '../data/study.js';

// The Study tool's section links, pinned in the header. The one you're reading is marked.
// Which Study section you're reading: the last one whose top has scrolled under the header.
export function useStudySection(section) {
  const [here, setHere] = useState(section ?? 'timeline');
  useEffect(() => {
    const els = STUDY_SECTIONS.map((s) => document.getElementById(`study-${s}`)).filter(Boolean);
    if (!els.length) return undefined;
    const onScroll = () => {
      const top = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) || 0) + 80;
      let cur = els[0];
      for (const el of els) if (el.getBoundingClientRect().top <= top) cur = el;
      // At the very bottom, the last section is the one you're reading.
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) cur = els[els.length - 1];
      setHere(cur.id.replace('study-', ''));
    };
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, [section]);
  return here;
}

// The questions, each opening its first section; the one you're in is marked.
export function QuestionLinks({ here, onPick }) {
  const g = groupOf(here);
  return GROUPS.map((q) => (
    <a key={q.id} href={studyUrl(q.sections[0])} aria-current={q === g ? 'true' : undefined} onClick={onPick}>{q.label}</a>
  ));
}

// One row: each question as a small label, followed by its sections. On narrow screens it scrolls
// sideways, keeping the section you're reading in view, with a fade at the edge that has more.
export default function StudyNav({ section }) {
  const here = useStudySection(section);
  const row = useRef(null);
  const [more, setMore] = useState({ left: false, right: false });
  const edges = () => {
    const el = row.current;
    if (el) setMore({ left: el.scrollLeft > 2, right: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
  };
  useEffect(() => {
    const el = row.current;
    const cur = el?.querySelector('[aria-current]');
    if (el && cur) {
      // Only when it's out of view: bring it in, with a little room for the fade.
      const l = cur.offsetLeft - el.offsetLeft, r = l + cur.offsetWidth;
      if (l < el.scrollLeft + 8) el.scrollTo({ left: Math.max(0, l - 40), behavior: 'smooth' });
      else if (r > el.scrollLeft + el.clientWidth - 8) el.scrollTo({ left: r - el.clientWidth + 40, behavior: 'smooth' });
    }
    edges();
  }, [here]);
  useEffect(() => { addEventListener('resize', edges); return () => removeEventListener('resize', edges); }, []);
  return (
    <nav className={`study-nav study-row${more.left ? ' more-l' : ''}${more.right ? ' more-r' : ''}`} aria-label="Study" ref={row} onScroll={edges}>
      {GROUPS.map((q, qi) => (
        <span key={q.id} className={`sr-group${qi > 0 ? ' sr-next' : ''}`} role="group" aria-label={q.label}>
          {/* The question sits above its sections, like the labels over the other tools' menus. */}
          <span className="sr-q" aria-hidden="true" title={q.label}>{q.short}</span>
          <span className="sr-links">
            {q.sections.map((x) => (
              <a key={x} href={studyUrl(x)} aria-current={here === x ? 'true' : undefined}>{LABELS[x]}</a>
            ))}
          </span>
        </span>
      ))}
    </nav>
  );
}
