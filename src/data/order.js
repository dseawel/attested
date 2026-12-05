import { BOOKS } from './books.js';
import { bookDate } from './scholarship.js';

// The books in canon order (as printed) or written order (by estimated date; ties keep canon order).
const canonIndex = new Map(BOOKS.map((b, i) => [b.slug, i]));
const WRITTEN = [...BOOKS].sort((a, b) => (bookDate(a.slug).mid - bookDate(b.slug).mid) || (canonIndex.get(a.slug) - canonIndex.get(b.slug)));

export const booksIn = (order) => (order === 'written' ? WRITTEN : BOOKS);

// Kinds of writing, for color: Paul's own letters, the Gospels and Acts, letters written in
// Paul's name, and the other letters and Revelation.
export function kindOf(slug) {
  const d = bookDate(slug);
  if (['matthew', 'mark', 'luke', 'john', 'acts'].includes(slug)) return 'gospel';
  if (d?.author === 'Paul') return 'paul';
  if (/in the name of Paul|ascribed to Paul/.test(d?.author ?? '')) return 'pauline';
  return 'other';
}
export const KINDS = {
  paul: 'Paul’s letters',
  gospel: 'Gospels and Acts',
  pauline: 'Letters in Paul’s name',
  other: 'Other letters and Revelation',
};

// The chapter before or after this one, crossing into the neighboring book in the chosen order.
export function neighbor(book, chapter, dir, order) {
  const list = booksIn(order);
  if (dir > 0 && chapter < book.chapters) return { book, chapter: chapter + 1 };
  if (dir < 0 && chapter > 1) return { book, chapter: chapter - 1 };
  const i = list.findIndex((b) => b.slug === book.slug) + dir;
  const b = list[i];
  if (!b) return null;
  return { book: b, chapter: dir > 0 ? 1 : b.chapters };
}
