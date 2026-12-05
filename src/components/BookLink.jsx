import { BOOK_LINKS } from '../data/scholarship.js';

// A book's title, in italics, linked to its Open Library page (editions, library copies, where to buy).
export default function BookLink({ id, children }) {
  const url = BOOK_LINKS[id];
  const title = <i>{children}</i>;
  return url ? <a href={url} target="_blank" rel="noopener">{title}</a> : title;
}
