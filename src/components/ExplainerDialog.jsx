import { useEffect, useRef, useState } from 'react';
import { useMedia } from '../hooks/useMedia.js';
import About from './About.jsx';
import { SUGGEST_URL } from '../config.js';

// "How it works" floats over the page, so closing it leaves you exactly where you were.
export default function ExplainerDialog({ catalog, anchor, onClose, book }) {
  const body = useRef(null);
  const closeBtn = useRef(null);
  const phone = useMedia('(max-width: 600px)');
  // Phones: the header names the section you're reading, and its chevron lists them all.
  const [sections, setSections] = useState([]);
  const [here, setHere] = useState(null);
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    const el = body.current;
    if (!el) return undefined;
    const list = [...el.querySelectorAll('.about > section[id]')].map((s) => ({ id: s.id, title: s.querySelector('h2')?.textContent ?? '' }));
    setSections(list);
    const onScroll = () => {
      const top = el.getBoundingClientRect().top + 40;
      let cur = null;
      for (const s of list) { const t = document.getElementById(s.id); if (t && t.getBoundingClientRect().top <= top) cur = s.id; }
      setHere(cur);
    };
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);
  const jump = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ block: 'start' });
    toggle.current?.focus();
  };
  const current = sections.find((s) => s.id === here);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      if (document.querySelector('.dlg-toc')) { setOpen(false); toggle.current?.focus(); } else onClose();
    };
    addEventListener('keydown', onKey, true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // keep the page behind from scrolling
    closeBtn.current?.focus();
    return () => { removeEventListener('keydown', onKey, true); document.body.style.overflow = prev; };
  }, [onClose]);

  return (
    <div className="dlg-backdrop" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dlg" role="dialog" aria-modal="true" aria-labelledby="dlg-title">
        <div className="dlg-head">
          {phone && current
            ? <h2 id="dlg-title" className="dlg-where"><small>How Attested works</small><span>{current.title}</span></h2>
            : <h2 id="dlg-title">How Attested works</h2>}
          {phone && (
            <button ref={toggle} type="button" className={`jump-toggle${open ? ' open' : ''}`} aria-expanded={open} aria-controls="dlg-toc"
              aria-label={open ? 'Hide sections' : 'Go to a section'} onClick={() => setOpen((o) => !o)}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          )}
          {SUGGEST_URL && (
            <a className="dlg-feedback" href={SUGGEST_URL} target="_blank" rel="noopener" title="Report a mistake or suggest something (opens a short form)">
              Send feedback ↗
            </a>
          )}
          <button ref={closeBtn} type="button" className="close" aria-label="Close" onClick={onClose}>×</button>
        </div>
        {phone && open && (
          <ul id="dlg-toc" className="dlg-toc th-menu">
            {sections.map((x) => (
              <li key={x.id}>
                <a href={`#${x.id}`} aria-current={x.id === here ? 'true' : undefined} onClick={(e) => { e.preventDefault(); jump(x.id); }}>{x.title}</a>
              </li>
            ))}
          </ul>
        )}
        <div className="dlg-body" ref={body}>
          <About catalog={catalog} book={book} anchor={anchor} scroller={body} />
        </div>
      </div>
    </div>
  );
}
