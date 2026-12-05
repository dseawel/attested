import { useEffect, useRef, useState } from 'react';

// Chevrons either side of the text for the previous and next chapter or passage.
// They ride along at mid-screen as you read; one is disabled when there's nowhere to go.
// ← and → do the same from the keyboard, unless `keys` is off (a word is selected, and the
// arrows step through words instead) or you're typing or in a dialog.
export default function Pager({ prev, next, keys = true, children }) {
  useEffect(() => {
    if (!keys) return undefined;
    const onKey = (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if (e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (e.target.closest?.('input, select, textarea, [contenteditable], [role="dialog"], dialog')) return;
      if (document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;
      const to = e.key === 'ArrowLeft' ? prev : next;
      if (!to) return;
      e.preventDefault();
      to.go();
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [keys, prev, next]);
  // On phones the chevrons float over the bottom corners; once the previous/next buttons
  // at the end of the page come into view, they step aside so they don't cover them.
  const ref = useRef(null);
  const [atEnd, setAtEnd] = useState(false);
  useEffect(() => {
    const end = ref.current?.parentElement?.querySelector('.ch-nav');
    if (!end) return undefined;
    const io = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting), { rootMargin: '0px 0px 40px 0px' });
    io.observe(end);
    return () => io.disconnect();
  });
  return (
    <div className={`pager${atEnd ? ' at-end' : ''}`} ref={ref}>
      <Chev dir="prev" to={prev} />
      <div className="pager-body">{children}</div>
      <Chev dir="next" to={next} />
    </div>
  );
}

function Chev({ dir, to }) {
  const label = to ? `${dir === 'prev' ? 'Previous' : 'Next'}: ${to.label}` : dir === 'prev' ? 'No previous' : 'No next';
  return (
    <button type="button" className={`chev ${dir}`} disabled={!to} onClick={to?.go} aria-label={label} title={to ? label : undefined}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <path d={dir === 'prev' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}
