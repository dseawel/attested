import { useEffect, useRef, useState } from 'react';
import { gpFirstUrl, gpQUrl, profileUrl } from '../lib/reference.js';

const NAME = { mk: 'Mark', mt: 'Matthew', lk: 'Luke' };

// Gospel Parallels' "Go deeper" menu: pages that step back from the passage to the Gospels as a whole.
export default function SourcesMenu({ writer, route }) {
  const [open, setOpen] = useState(false);
  const box = useRef(null);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!box.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); box.current?.querySelector('button')?.focus(); } };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  const here = route.profile ? 'profile' : route.q ? 'q' : route.first ? 'first' : null;
  const items = [
    { id: 'first', href: gpFirstUrl(), title: 'Which Gospel came first?', sub: 'The orders of authorship, and why scholars hold them' },
    NAME[writer] && { id: 'profile', href: profileUrl(writer), title: 'Author’s choices', sub: `What ${NAME[writer]} kept, cut and changed` },
    { id: 'q', href: gpQUrl(), title: 'What about Q?', sub: 'A lost source, or did Luke copy Matthew?' },
  ].filter(Boolean);
  return (
    <div className="src-menu" ref={box}>
      <button type="button" className={`src-btn${here ? ' on' : ''}`} aria-expanded={open} aria-controls="src-menu-list" onClick={() => setOpen((o) => !o)}>
        <span>Go deeper</span>
        <svg className="op-chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <ul id="src-menu-list" className="src-list">
          {items.map((it) => (
            <li key={it.id}>
              <a href={it.href} aria-current={here === it.id ? 'page' : undefined} onClick={() => setOpen(false)}>
                <b>{it.title}</b><span>{it.sub}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
