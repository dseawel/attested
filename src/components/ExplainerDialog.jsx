import { useEffect, useRef } from 'react';
import About from './About.jsx';
import { SUGGEST_URL } from '../config.js';

// "How it works" floats over the page, so closing it leaves you exactly where you were.
export default function ExplainerDialog({ catalog, anchor, onClose, book }) {
  const body = useRef(null);
  const closeBtn = useRef(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') { e.stopPropagation(); onClose(); } };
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
          <h2 id="dlg-title">How Attested works</h2>
          {SUGGEST_URL && (
            <a className="dlg-feedback" href={SUGGEST_URL} target="_blank" rel="noopener" title="Report a mistake or suggest something (opens a short form)">
              Send feedback ↗
            </a>
          )}
          <button ref={closeBtn} type="button" className="close" aria-label="Close" onClick={onClose}>×</button>
        </div>
        <div className="dlg-body" ref={body}>
          <About catalog={catalog} book={book} anchor={anchor} scroller={body} />
        </div>
      </div>
    </div>
  );
}
