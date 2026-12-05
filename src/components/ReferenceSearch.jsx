import { useEffect, useId, useRef, useState } from 'react';
import { AVAILABLE } from '../data/books.js';
import { matchBooks, parseReference } from '../lib/reference.js';

// A search box that understands references: "Mark", "Mk 1", "mark 1: 2-4", "1 Cor 13".
// `compact`: just a magnifier button; the box drops down under it when pressed.
export default function ReferenceSearch({ go, onRef, compact = false, allowed = AVAILABLE, placeholder = 'Go to… e.g. Mark 1:2–4', soonText = 'Only Mark is available so far.' }) {
  const [text, setText] = useState('');
  const [shown, setShown] = useState(!compact);
  const inputRef = useRef(null);
  const btnRef = useRef(null);
  useEffect(() => { if (compact && shown) inputRef.current?.focus(); }, [compact, shown]);
  const hide = (refocus) => {
    if (!compact) return;
    setShown(false); setText(''); setMessage('');
    if (refocus) btnRef.current?.focus();
  };
  const [message, setMessage] = useState('');
  const [open, setOpen] = useState(false);
  const listId = useId();

  // Suggest books while the user is still typing the book name (no digits yet after it).
  const typingBook = text && !/[a-z]\s*\d/i.test(text);
  const suggestions = typingBook ? matchBooks(text).slice(0, 6) : [];

  function submit(value = text) {
    const ref = parseReference(value);
    if (ref.error) return setMessage(ref.error);
    if (!allowed.has(ref.book.slug)) return setMessage(`${ref.book.name} isn’t available here. ${soonText}`);
    setMessage('');
    setText('');
    setOpen(false);
    hide(false);
    if (onRef) {
      const err = onRef(ref);
      if (err) return setMessage(err);
    } else go(ref);
  }

  return (
    <form className={`search${compact ? ' compact' : ''}${compact && shown ? ' shown' : ''}`} role="search" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      {compact && (
        <button type="button" ref={btnRef} className="search-btn" aria-expanded={shown} aria-label="Go to a passage" title="Go to a passage"
          onMouseDown={(e) => shown && e.preventDefault()}
          onClick={() => (shown ? hide(true) : setShown(true))}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
            <path d="M15.5 15.5L21 21" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      )}
      {shown && <div className="search-box">
      <label className="sr-only" htmlFor={`${listId}-q`}>Go to a passage</label>
      <input
        id={`${listId}-q`}
        ref={inputRef}
        type="search"
        placeholder={placeholder}
        value={text}
        autoComplete="off"
        aria-autocomplete="list"
        aria-controls={listId}
        aria-describedby={message ? `${listId}-msg` : undefined}
        onChange={(e) => { setText(e.target.value); setMessage(''); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => { setOpen(false); if (!inputRef.current?.value) hide(false); }, 150)}
        onKeyDown={(e) => e.key === 'Escape' && (setOpen(false), hide(true), e.stopPropagation())}
      />
      {open && suggestions.length > 0 && (
        <ul className="suggest" id={listId} role="listbox">
          {suggestions.map((b) => (
            <li key={b.slug} role="option" aria-selected="false">
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => submit(b.name)}>
                {b.name}
                {!allowed.has(b.slug) && <span className="soon">not here yet</span>}
              </button>
            </li>
          ))}
        </ul>
      )}
      {message && <p className="search-msg" id={`${listId}-msg`} role="status">{message}</p>}
      </div>}
    </form>
  );
}
