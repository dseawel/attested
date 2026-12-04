import { useId, useState } from 'react';
import { AVAILABLE } from '../data/books.js';
import { matchBooks, parseReference } from '../lib/reference.js';

// A search box that understands references: "Mark", "Mk 1", "mark 1: 2-4", "1 Cor 13".
export default function ReferenceSearch({ go, onRef, allowed = AVAILABLE, placeholder = 'Go to… e.g. Mark 1:2–4', soonText = 'Only Mark is available so far.' }) {
  const [text, setText] = useState('');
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
    if (onRef) {
      const err = onRef(ref);
      if (err) return setMessage(err);
    } else go(ref);
  }

  return (
    <form className="search" role="search" onSubmit={(e) => { e.preventDefault(); submit(); }}>
      <label className="sr-only" htmlFor={`${listId}-q`}>Go to a passage</label>
      <input
        id={`${listId}-q`}
        type="search"
        placeholder={placeholder}
        value={text}
        autoComplete="off"
        aria-autocomplete="list"
        aria-controls={listId}
        aria-describedby={message ? `${listId}-msg` : undefined}
        onChange={(e) => { setText(e.target.value); setMessage(''); setOpen(true); }}
        onFocus={() => setOpen(true)}
        onBlur={() => setTimeout(() => setOpen(false), 150)}
        onKeyDown={(e) => e.key === 'Escape' && (setOpen(false), e.stopPropagation())}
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
    </form>
  );
}
