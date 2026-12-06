import { useScrolledPast } from '../hooks/useScrolledPast.js';
import ShareButton from './ShareButton.jsx';

// The frame for Gospel Parallels' "Go deeper" pages: the same sticky header as Author's choices
// (title, share, ×), so the way back stays in reach while you scroll.
export default function GpPage({ id, title, share, back, extra, children }) {
  const stuck = useScrolledPast(40);
  return (
    <main id="main" className="books gp-sources">
      <header className={`books-head${stuck ? ' stuck' : ''}`}>
        <h1 id={id}>{title}</h1>
        <div className="books-actions">
          {extra}
          {share && <ShareButton label={`Share “${title}”`} get={() => share} />}
          {back && <a className="close books-close" href={back.href} aria-label={`Close and return to ${back.label}`} title={`Back to ${back.label}`}>×</a>}
        </div>
      </header>
      <section className="threads gp-page-body" aria-labelledby={id}>{children}</section>
    </main>
  );
}
