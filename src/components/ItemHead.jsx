import { useEffect, useRef, useState } from 'react';

// The pinned heading of a section that's showing one item (a theme, an account side by side):
// "Themes · the theme", with a chevron that opens the list of items, the current one marked.
export default function ItemHead({ id, label, listHref, allLabel, title, items, current, share }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!e.target.closest?.('.item-head')) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current?.focus(); } };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  useEffect(() => setOpen(false), [current]);
  return (
    <div className="item-head">
      <div className="item-head-row">
        <h2 id={id}>
          <span className="item-head-label">{label}</span>
          <span className="item-head-dot" aria-hidden="true"> · </span>
          <span className="item-head-title">{title}</span>
        </h2>
        <button ref={btn} type="button" className={`jump-toggle item-switch${open ? ' open' : ''}`} aria-expanded={open} aria-controls={`${id}-menu`}
          aria-label={open ? `Close the list` : `All ${label.toLowerCase()}`} onClick={() => setOpen(!open)}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        {share && <span className="item-head-share">{share}</span>}
      </div>
      {open && (
        <ul id={`${id}-menu`} className="th-menu">
          {items.map((t) => (
            <li key={t.id}>
              {t.id === current
                ? <span aria-current="page">{t.title}</span>
                : <a href={t.href} onClick={() => setOpen(false)}>{t.title}</a>}
            </li>
          ))}
          {allLabel && <li className="pin-all"><a href={listHref} onClick={() => setOpen(false)}>{allLabel}</a></li>}
        </ul>
      )}
    </div>
  );
}
