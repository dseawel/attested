import ReferenceSearch from './ReferenceSearch.jsx';
import HowLink from './HowLink.jsx';
import BsbLink from './BsbLink.jsx';
import { BOOKS, AVAILABLE } from '../data/books.js';
import { booksIn } from '../data/order.js';
import { bookDate } from '../data/scholarship.js';
import { booksUrl } from '../lib/reference.js';

// The Text tool's controls: book, chapter, reference search, and its explainer.
// After you scroll (wider screens), the controls fold into one line with a chevron to open them.
export default function TextBar({ route, go, order = 'canon', idPrefix = '', how = true, search = true, folded = false, onUnfold, onFold }) {
  const book = route.book ?? BOOKS[1];
  const onBook = (e) => {
    const b = BOOKS.find((x) => x.slug === e.target.value);
    if (b && AVAILABLE.has(b.slug)) go({ tool: 'text', book: b, chapter: 1 });
  };
  if (folded) {
    return (
      <>
        <button type="button" className="bar-fold text-fold" onClick={onUnfold} aria-expanded="false" aria-label="Show the book, chapter and search controls">
          <span><span className="bf-k">Book</span> {book.name}</span>
          <span><span className="bf-k">Chapter</span> {route.chapter ?? 1}</span>
          <svg className="bf-chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        {how && <HowLink on={route.about} />}
        {how && <BsbLink className="bar-bsb" />}
      </>
    );
  }
  return (
    <>
      <nav className="nav" aria-label="Choose a passage">
        <label className="sr-only" htmlFor={`${idPrefix}book`}>Book</label>
        <select id={`${idPrefix}book`} value={book.slug} onChange={onBook}>
          {booksIn(order).map((b) => (
            <option key={b.slug} value={b.slug} disabled={!AVAILABLE.has(b.slug)}>
              {b.name}{order === 'written' ? ` · ${bookDate(b.slug)?.label ?? ''}` : ''}{AVAILABLE.has(b.slug) ? '' : ' (coming soon)'}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor={`${idPrefix}chapter`}>Chapter</label>
        <select id={`${idPrefix}chapter`} value={route.chapter ?? 1} onChange={(e) => go({ tool: 'text', book, chapter: Number(e.target.value) })}>
          {Array.from({ length: book.chapters }, (_, i) => <option key={i} value={i + 1}>Chapter {i + 1}</option>)}
        </select>
        {search && <ReferenceSearch go={go} />}
        <a className={`books-link${route.books ? ' on' : ''}`} href={booksUrl()} title={order === 'written' ? 'All books, in the order they were written' : 'All books'} aria-label="All books">
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 5h4v14H4zM10 5h4v14h-4zM16.5 5.5l3.6-1 3.4 13.6-3.6 1z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" /></svg>
          <span className="books-link-text">{order === 'written' ? 'Books by date' : 'All books'}</span>
        </a>
      </nav>
      {onFold && (
        <button type="button" className="bar-unfold" onClick={onFold} aria-expanded="true" aria-label="Hide the controls">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
      )}
      {how && <HowLink on={route.about} />}
      {how && <BsbLink className="bar-bsb" />}
    </>
  );
}
