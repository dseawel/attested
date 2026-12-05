import { shortName } from '../data/books.js';

// A book's name, shortened on phones when it is long ("Philippians" → "Phil").
// Screen readers always get the full name.
export default function BookName({ book }) {
  const short = shortName(book);
  if (!short) return book.name;
  return (
    <>
      <span className="nm-long">{book.name}</span>
      <abbr className="nm-short" title={book.name} aria-hidden="true">{short}</abbr>
    </>
  );
}
