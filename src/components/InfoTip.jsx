import { useEffect, useId, useRef, useState } from 'react';

// A small ⓘ that explains something in a bubble: hover or focus on a computer, tap on a phone.
export default function InfoTip({ label, note }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('pointerdown', close);
    addEventListener('keydown', esc);
    return () => { removeEventListener('pointerdown', close); removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <span className={`infotip${open ? ' open' : ''}`} ref={ref}>
      <button type="button" aria-label={label} aria-expanded={open} aria-describedby={id} onClick={() => setOpen((o) => !o)}>
        <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 10.5v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          <circle cx="12" cy="7.3" r="1.25" fill="currentColor" />
        </svg>
      </button>
      <span className="infotip-bubble" role="tooltip" id={id}>
        {note.text}{note.url && <> <a href={note.url} target="_blank" rel="noopener">{note.source} ↗</a></>}
      </span>
    </span>
  );
}
