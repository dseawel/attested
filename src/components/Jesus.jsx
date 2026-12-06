import { bookBySlug } from '../data/books.js';
import { EVIDENCE, JESUS, TIERS } from '../data/jesus.js';
import { refToUrl, studyUrl } from '../lib/reference.js';
import { shareUrl } from '../lib/share.js';
import ItemHead from './ItemHead.jsx';
import ShareButton from './ShareButton.jsx';

// Origins › Who? › Jesus: what historians can say about Jesus, claim by claim, from almost certain to
// beyond what history can settle, with the evidence and the scholars on each side.
function Ref({ r }) {
  const [slug, c, f, t = f] = r;
  const b = bookBySlug(slug);
  return <a className="aw-ref" href={refToUrl({ tool: 'text', book: b, chapter: c, from: f, to: t })}>{b.name} {c}:{f}{t > f ? `–${t}` : ''}</a>;
}
const seeHref = (s) => (s.tool === 'parallels' ? refToUrl({ tool: 'parallels' }) : studyUrl(s.section, s.item ?? null));
const tierOf = (id) => TIERS.find((t) => t.id === id);

export default function Jesus({ item }) {
  const i = JESUS.findIndex((x) => x.id === item);
  if (i < 0) {
    return (
      <>
        <h2 id="jesus-h">Jesus</h2>
        <p className="books-sub">Not whether Christianity is true, but what the evidence lets a historian say about Jesus, from what nearly everyone accepts to what history can’t settle. Each claim gives its verses, why historians accept or doubt it, and the scholars on each side.</p>
        <h3 className="jz-k">The evidence</h3>
        <div className="jz-ev">
          {EVIDENCE.map((e) => (
            <article key={e.id} className="jz-card" id={`jesus-ev-${e.id}`}>
              <h4>{e.title} <small>{e.date !== 'method' ? e.date : ''}</small></h4>
              <p>{e.says}</p>
              <p className="jz-deb"><b>Debated:</b> {e.debated}</p>
              {(e.refs || e.see) && (
                <p className="jz-refs">
                  {e.refs?.map((r) => <Ref key={r.join()} r={r} />)}
                  {e.see?.map((s) => <a key={s.text} className="aw-ref" href={seeHref(s)}>{s.text} →</a>)}
                </p>
              )}
            </article>
          ))}
        </div>
        {TIERS.map((t) => (
          <div key={t.id} className={`jz-tier t-${t.id}`}>
            <h3 className="jz-k"><span className="jz-dot" aria-hidden="true" />{t.label} <small>{t.blurb}</small></h3>
            <ul className="th-list">
              {JESUS.filter((x) => x.tier === t.id).map((x) => (
                <li key={x.id}><a href={studyUrl('jesus', x.id)}><span className="th-t">{x.title}</span><span className="th-r">{x.says}</span></a></li>
              ))}
            </ul>
          </div>
        ))}
      </>
    );
  }
  const x = JESUS[i];
  const prev = JESUS[i - 1];
  const next = JESUS[i + 1];
  const tier = tierOf(x.tier);
  return (
    <>
      <ItemHead id="jesus-h" label="Jesus" listHref={studyUrl('jesus')} allLabel="All claims" title={x.title} current={x.id}
        items={JESUS.map((y) => ({ id: y.id, title: y.title, href: studyUrl('jesus', y.id) }))}
        share={<ShareButton label={`Share: ${x.title}`}
          get={() => ({ title: `${x.title} · Jesus · Attested`, text: `${x.title}: what historians can say, and on what evidence.`, url: shareUrl({ tool: 'study', section: 'jesus', item: x.id }) })} />} />
      <p className="sbs-back"><a href={studyUrl('jesus')}>← All claims</a></p>
      <article className={`jz t-${x.tier}`}>
        <p className="jz-badge"><span className="jz-dot" aria-hidden="true" />{tier.label}<small>{tier.blurb}</small></p>
        <p className="jz-says">{x.says}</p>
        <p className="jz-refs">{x.refs.map((r) => <Ref key={r.join()} r={r} />)}</p>
        <h3 className="al-k">{x.tier === 'beyond' ? 'What history can and can’t say' : 'Why historians judge it so'}</h3>
        <p className="jz-why">{x.why}</p>
        <h3 className="al-k">How scholars read it</h3>
        <div className="readings">
          {x.views.map((v) => (
            <div key={v.who} className="reading"><b>{v.who}</b><p>{v.text}</p></div>
          ))}
        </div>
        {x.see && <p className="jz-see">{x.see.map((s) => <a key={s.text} href={seeHref(s)}>{s.text} →</a>)}</p>}
        <h3 className="al-k">Sources</h3>
        <ul className="jz-src">{x.sources.map((s) => <li key={s}>{s}</li>)}</ul>
      </article>
      <nav className="th-pn" aria-label="More claims">
        {prev ? <a href={studyUrl('jesus', prev.id)} className="prev"><small>Previous</small>{prev.title}</a> : <span />}
        {next ? <a href={studyUrl('jesus', next.id)} className="next"><small>Next</small>{next.title}</a> : <span />}
      </nav>
    </>
  );
}
