import { useEffect, useState } from 'react';
import { STUDY_SECTIONS, studyUrl } from '../lib/reference.js';
import { LABELS } from '../data/study.js';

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

export function SectionLinks({ here, onPick }) {
  return STUDY_SECTIONS.map((s) => (
    <a key={s} href={studyUrl(s)} aria-current={here === s ? 'true' : undefined} onClick={onPick}>{LABELS[s]}</a>
  ));
}

export default function StudyNav({ section }) {
  const here = useStudySection(section);
  return (
    <nav className="study-nav" aria-label="Study sections">
      <SectionLinks here={here} />
    </nav>
  );
}
