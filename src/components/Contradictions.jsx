import { bookBySlug } from '../data/books.js';
import { CONTRADICTIONS } from '../data/contradictions.js';
import { refToUrl, studyUrl } from '../lib/reference.js';
import { shareUrl } from '../lib/share.js';
import ItemHead from './ItemHead.jsx';
import ShareButton from './ShareButton.jsx';

// Origins › Contradictions: a list, or one contradiction with every side, its verses, the usual harmonization,
// and where to see it.
function Ref({ r }) {
  const [slug, c, f, t = f] = r;
  const b = bookBySlug(slug);
  return <a className="aw-ref" href={refToUrl({ tool: 'text', book: b, chapter: c, from: f, to: t })}>{b.name} {c}:{f}{t > f ? `–${t}` : ''}</a>;
}

const seeLink = (see) => see?.sbs ? { href: studyUrl('side-by-side', see.sbs), text: 'See the accounts side by side' }
  : see?.theme ? { href: studyUrl('threads', see.theme), text: 'Follow the theme' }
  : see?.map ? { href: studyUrl('maps'), text: 'See it on the map (Paul’s travels)' } : null;

export default function Contradictions({ item }) {
  const i = CONTRADICTIONS.findIndex((x) => x.id === item);
  if (i < 0) {
    return (
      <>
        <h2 id="contradictions-h">Contradictions</h2>
        <p className="books-sub">Places where the accounts can’t all be true as written. Each gives every side with its verses, and the usual way of harmonizing them.</p>
        <ul className="th-list">
          {CONTRADICTIONS.map((x) => (
            <li key={x.id}>
              <a href={studyUrl('contradictions', x.id)}>
                <span className="th-t">{x.title}</span>
                <span className="th-r">{x.q} · {x.sides.map((s) => s.who).join(', ')}</span>
              </a>
            </li>
          ))}
        </ul>
      </>
    );
  }
  const x = CONTRADICTIONS[i];
  const prev = CONTRADICTIONS[i - 1];
  const next = CONTRADICTIONS[i + 1];
  const see = seeLink(x.see);
  return (
    <>
      <ItemHead id="contradictions-h" label="Contradictions" listHref={studyUrl('contradictions')} allLabel="All contradictions"
        title={x.title} current={x.id}
        items={CONTRADICTIONS.map((y) => ({ id: y.id, title: y.title, href: studyUrl('contradictions', y.id) }))}
        share={<ShareButton label={`Share: ${x.title}`}
          get={() => ({ title: `${x.title} · Contradictions · Attested`, text: `${x.title} ${x.sides.map((s) => s.who).join(' vs. ')}, with the verses:`, url: shareUrl({ tool: 'study', section: 'contradictions', item: x.id }) })} />} />
      <p className="sbs-back"><a href={studyUrl('contradictions')}>← All contradictions</a></p>
      <article className="cx">
        <p className="cx-q">{x.q}</p>
        <div className={`cx-sides n${x.sides.length}`}>
          {x.sides.map((s) => (
            <div key={s.who} className="cx-side">
              <h3>{s.who}</h3>
              <p>{s.text}</p>
              <Ref r={s.ref} />
            </div>
          ))}
        </div>
        <p className="cx-harm"><b>The usual harmonization:</b> {x.harm}</p>
        {see && <p className="cx-see"><a href={see.href}>{see.text} →</a></p>}
      </article>
      <nav className="th-pn" aria-label="More contradictions">
        {prev ? <a href={studyUrl('contradictions', prev.id)} className="prev"><small>Previous</small>{prev.title}</a> : <span />}
        {next ? <a href={studyUrl('contradictions', next.id)} className="next"><small>Next</small>{next.title}</a> : <span />}
      </nav>
    </>
  );
}
