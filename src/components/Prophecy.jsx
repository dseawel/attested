import { bookBySlug } from '../data/books.js';
import { PROPHECIES } from '../data/prophecies.js';
import { refToUrl, studyUrl } from '../lib/reference.js';
import { shareUrl } from '../lib/share.js';
import ItemHead from './ItemHead.jsx';
import ShareButton from './ShareButton.jsx';

// Origins › Prophecy: a list, or one "fulfilled" prophecy beside what the Old Testament passage says in its setting.
const link = ([slug, c, f, t]) => {
  const b = bookBySlug(slug);
  return { href: refToUrl({ tool: 'text', book: b, chapter: c, from: f, to: t }), label: `${b.name} ${c}:${f}${t > f ? `–${t}` : ''}` };
};

export default function Prophecy({ item }) {
  const i = PROPHECIES.findIndex((x) => x.id === item);
  if (i < 0) {
    return (
      <>
        <h2 id="prophecy-h">Prophecy</h2>
        <p className="books-sub">Again and again Matthew says that something happened “to fulfill” what a prophet had said. Here each one is set beside what the Old Testament passage says in its own setting.</p>
        <ul className="th-list">
          {PROPHECIES.map((x) => (
            <li key={x.id}><a href={studyUrl('prophecy', x.id)}><span className="th-t">{x.title}</span><span className="th-r">{link(x.ref).label} · {x.ot}</span></a></li>
          ))}
        </ul>
      </>
    );
  }
  const x = PROPHECIES[i];
  const prev = PROPHECIES[i - 1];
  const next = PROPHECIES[i + 1];
  const r = link(x.ref);
  return (
    <>
      <ItemHead id="prophecy-h" label="Prophecy" listHref={studyUrl('prophecy')} allLabel="All prophecies" title={x.title} current={x.id}
        items={PROPHECIES.map((y) => ({ id: y.id, title: y.title, href: studyUrl('prophecy', y.id) }))}
        share={<ShareButton label={`Share: ${x.title}`}
          get={() => ({ title: `${x.title} · Prophecy · Attested`, text: `${x.title}: ${r.label} and ${x.ot}, side by side.`, url: shareUrl({ tool: 'study', section: 'prophecy', item: x.id }) })} />} />
      <p className="sbs-back"><a href={studyUrl('prophecy')}>← All prophecies</a></p>
      <article className="cx al">
        <div className="cx-sides n2">
          <div className="cx-side">
            <h3>{bookBySlug(x.ref[0]).name} says</h3>
            <p>{x.nt}</p>
            <a className="aw-ref" href={r.href}>{r.label}</a>
          </div>
          <div className="cx-side">
            <h3>{x.ot === 'no such verse' ? 'The Old Testament' : `${x.ot.replace(/, credited.*/, '')}, in context`}</h3>
            <p>{x.context}</p>
            <span className="pr-ot">{x.ot}</span>
          </div>
        </div>
        {x.word && (
          <>
            <h3 className="al-k">The key word</h3>
            <p className="pr-words">
              <span><i lang="he">{x.word.he[0]}</i> <small>Hebrew</small> “{x.word.he[1]}”</span>
              <span aria-hidden="true">→</span>
              <span><i lang="grc">{x.word.gr[0]}</i> <small>Greek</small> “{x.word.gr[1]}”</span>
            </p>
            <p className="al-says">{x.word.note}</p>
          </>
        )}
        <h3 className="al-k">How scholars read it</h3>
        <div className="readings">
          {x.readings.map((rd) => (
            <div key={rd.view} className="reading">
              <b>{rd.view}</b>
              <p>{rd.summary}</p>
              {rd.sources.length > 0 && <ul>{rd.sources.map((s) => <li key={s}>{s}</li>)}</ul>}
            </div>
          ))}
        </div>
      </article>
      <nav className="th-pn" aria-label="More prophecies">
        {prev ? <a href={studyUrl('prophecy', prev.id)} className="prev"><small>Previous</small>{prev.title}</a> : <span />}
        {next ? <a href={studyUrl('prophecy', next.id)} className="next"><small>Next</small>{next.title}</a> : <span />}
      </nav>
    </>
  );
}
