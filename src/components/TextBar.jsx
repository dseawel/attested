import ReferenceSearch from './ReferenceSearch.jsx';
import HowLink from './HowLink.jsx';
import { BOOKS, AVAILABLE } from '../data/books.js';

// The Text tool's controls: book, chapter, reference search, and its explainer.
export default function TextBar({ route, go, idPrefix = '', how = true, search = true }) {
  const book = route.book ?? BOOKS[1];
  const onBook = (e) => {
    const b = BOOKS.find((x) => x.slug === e.target.value);
    if (b && AVAILABLE.has(b.slug)) go({ tool: 'text', book: b, chapter: 1 });
  };
  return (
    <>
      <nav className="nav" aria-label="Choose a passage">
        <label className="sr-only" htmlFor={`${idPrefix}book`}>Book</label>
        <select id={`${idPrefix}book`} value={book.slug} onChange={onBook}>
          {BOOKS.map((b) => (
            <option key={b.slug} value={b.slug} disabled={!AVAILABLE.has(b.slug)}>
              {b.name}{AVAILABLE.has(b.slug) ? '' : ' (coming soon)'}
            </option>
          ))}
        </select>
        <label className="sr-only" htmlFor={`${idPrefix}chapter`}>Chapter</label>
        <select id={`${idPrefix}chapter`} value={route.chapter ?? 1} onChange={(e) => go({ tool: 'text', book, chapter: Number(e.target.value) })}>
          {Array.from({ length: book.chapters }, (_, i) => <option key={i} value={i + 1}>Chapter {i + 1}</option>)}
        </select>
        {search && <ReferenceSearch go={go} />}
      </nav>
      {how && <HowLink on={route.about} />}
    </>
  );
}
