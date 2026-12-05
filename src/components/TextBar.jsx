import ReferenceSearch from './ReferenceSearch.jsx';
import HowLink from './HowLink.jsx';
import BsbLink from './BsbLink.jsx';
import { BOOKS, AVAILABLE } from '../data/books.js';
import { booksIn } from '../data/order.js';
import { bookDate } from '../data/scholarship.js';
import { booksUrl, refToUrl } from '../lib/reference.js';
import { useMedia } from '../hooks/useMedia.js';

// The Text tool's controls: book, chapter, reference search, and its explainer.
// After you scroll (wider screens), the controls fold into one line with a chevron to open them.
export default function TextBar({ route, go, order = 'canon', idPrefix = '', how = true, search = true, folded = false, onUnfold, onFold }) {
  const book = route.book ?? BOOKS[1];
  const onBook = (e) => {
    const b = BOOKS.find((x) => x.slug === e.target.value);
    if (b && AVAILABLE.has(b.slug)) go({ tool: 'text', book: b, chapter: 1 });
  };
  // Phones: "Ch. 3", to leave room for the order pill.
  const narrow = useMedia('(max-width: 600px)');
  if (folded) {
    return (
      <>
        <div className="bar-fold text-fold">
          {/* Real menus dressed as text: a click opens them directly, in every browser. */}
          <label className="bf-sel"><span className="bf-k">Book</span>
            <select value={book.slug} onChange={onBook}>
              {booksIn(order).map((b) => <option key={b.slug} value={b.slug} disabled={!AVAILABLE.has(b.slug)}>{b.name}</option>)}
            </select>
          </label>
          <label className="bf-sel"><span className="bf-k">Chapter</span>
            <select value={route.chapter ?? 1} onChange={(e) => go({ tool: 'text', book, chapter: Number(e.target.value) })}>
              {Array.from({ length: book.chapters }, (_, i) => <option key={i} value={i + 1}>{i + 1}</option>)}
            </select>
          </label>
          <button type="button" className="bf-more" onClick={() => onUnfold()} aria-expanded="false" aria-label="Show the book, chapter and search controls">
            <svg className="bf-chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </div>
        <OrderLink route={route} book={book} order={order} />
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
              {b.name}{order === 'written' && !narrow ? ` · ${bookDate(b.slug)?.label ?? ''}` : ''}{AVAILABLE.has(b.slug) ? '' : ' (coming soon)'}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor={`${idPrefix}chapter`}>Chapter</label>
        <select id={`${idPrefix}chapter`} value={route.chapter ?? 1} onChange={(e) => go({ tool: 'text', book, chapter: Number(e.target.value) })}>
          {Array.from({ length: book.chapters }, (_, i) => <option key={i} value={i + 1}>{narrow ? 'Ch.' : 'Chapter'} {i + 1}</option>)}
        </select>
        {search && <ReferenceSearch go={go} compact />}
        <OrderLink route={route} book={book} order={order} />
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

// "Canonical order ⌄": the reading order, styled like a menu. A toggle: it opens the timeline
// (under this header), where the order is chosen, and on the timeline it takes you back to your chapter.
function OrderLink({ route, book, order }) {
  return (
    <span className="order-wrap">
      <a className={`order-pill${route.books ? ' on' : ''}`}
        href={route.books ? refToUrl({ tool: 'text', book, chapter: route.chapter ?? 1 }) : booksUrl()}
        aria-pressed={!!route.books} role="button"
        title={route.books ? `Back to ${book.name} ${route.chapter ?? 1}` : 'Change the book order on the timeline'}
        aria-label={route.books ? `Close the timeline and return to ${book.name} ${route.chapter ?? 1}` : `${order === 'written' ? 'Written' : 'Canonical'} order. Open the timeline to change it`}>
        <span className="op-long">{order === 'written' ? 'Written order' : 'Canonical order'}</span>
        <span className="op-short">{order === 'written' ? 'Written' : 'Canonical'}</span>
        <svg className="op-chev" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </a>
    </span>
  );
}
