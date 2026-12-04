import { useEffect, useState } from 'react';
import { onToast, share } from '../lib/share.js';

// A small share icon. `get` builds { title, text, url } at click time.
export default function ShareButton({ get, label = 'Share', className = '' }) {
  return (
    <button type="button" className={`share-btn ${className}`} aria-label={label} title={label} onClick={() => share(get())}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );
}

// "Link copied" and other brief notices, near the bottom of the screen.
export function Toaster() {
  const [msg, setMsg] = useState(null);
  useEffect(() => onToast((m) => { setMsg(m); clearTimeout(window.__toast); window.__toast = setTimeout(() => setMsg(null), 1800); }), []);
  return msg ? <div className="toast" role="status">{msg}</div> : null;
}
