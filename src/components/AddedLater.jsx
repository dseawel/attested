import { bookBySlug } from '../data/books.js';
import { ADDITIONS } from '../data/additions.js';
import { refToUrl, studyUrl } from '../lib/reference.js';
import { shareUrl } from '../lib/share.js';
import { useCatalog, useChapter } from '../hooks/useData.js';
import ItemHead from './ItemHead.jsx';
import ShareButton from './ShareButton.jsx';
import AddTimeline from './AddTimeline.jsx';

// Origins › Added later: a list, or one passage with the forms it takes in the manuscripts, which of
// Attested's copies have it, when it first appears and what scholars conclude.
const refLink = (a) => {
  const [slug, c, f, t] = a.ref;
  const b = bookBySlug(slug);
  return { href: refToUrl({ tool: 'text', book: b, chapter: c, from: f, to: t }), label: a.label ?? `${b.name} ${c}:${f}${t > f ? `–${t}` : ''}` };
};

export default function AddedLater({ item }) {
  const i = ADDITIONS.findIndex((x) => x.id === item);
  if (i < 0) {
    return (
      <>
        <h2 id="added-h">Added later</h2>
        <p className="books-sub">Passages most Bibles still print that the earliest manuscripts don’t have. Each shows the forms it takes in the copies, when it first appears, and what scholars conclude.</p>
        <ul className="th-list">
          {ADDITIONS.map((x) => (
            <li key={x.id}><a href={studyUrl('added', x.id)}><span className="th-t">{x.title}</span><span className="th-r">{x.sub}</span></a></li>
          ))}
        </ul>
      </>
    );
  }
  const x = ADDITIONS[i];
  const prev = ADDITIONS[i - 1];
  const next = ADDITIONS[i + 1];
  const r = refLink(x);
  return (
    <>
      <ItemHead id="added-h" label="Added later" listHref={studyUrl('added')} allLabel="All additions" title={x.title} current={x.id}
        items={ADDITIONS.map((y) => ({ id: y.id, title: y.title, href: studyUrl('added', y.id) }))}
        share={<ShareButton label={`Share: ${x.title}`}
          get={() => ({ title: `${x.title} · Added later · Attested`, text: `${x.title} (${r.label}): what the earliest manuscripts show.`, url: shareUrl({ tool: 'study', section: 'added', item: x.id }) })} />} />
      <p className="sbs-back"><a href={studyUrl('added')}>← All additions</a></p>
      <article className="cx al">
        <h3 className="al-k">In your Bible</h3>
        <p className="al-says">{x.says} <a className="aw-ref" href={r.href}>{r.label}</a></p>
        <h3 className="al-k">{x.formsLabel}</h3>
        <ul className="al-forms">
          {x.forms.map((f) => (
            <li key={f.name}>
              <b>{f.name}</b>
              <span>{f.text}</span>
              <span className="al-wits">{f.wits.map((w) => <i key={w}>{w}</i>)}</span>
            </li>
          ))}
        </ul>
        <h3 className="al-k">When it shows up</h3>
        <AddTimeline events={x.events} slug={x.ref[0]} />
        {x.check && <InAttested check={x.check} />}
        <h3 className="al-k">When it first appears</h3>
        <p className="al-says">{x.first}</p>
        <h3 className="al-k">What scholars conclude</h3>
        <div className="readings">
          {x.readings.map((rd) => (
            <div key={rd.view} className="reading">
              <b>{rd.view}</b>
              <p>{rd.summary}</p>
              {rd.sources.length > 0 && <ul>{rd.sources.map((s) => <li key={s}>{s}</li>)}</ul>}
            </div>
          ))}
        </div>
        <p className="cx-see"><a href={r.href}>Open the passage with its manuscript evidence →</a></p>
      </article>
      <nav className="th-pn" aria-label="More additions">
        {prev ? <a href={studyUrl('added', prev.id)} className="prev"><small>Previous</small>{prev.title}</a> : <span />}
        {next ? <a href={studyUrl('added', next.id)} className="next"><small>Next</small>{next.title}</a> : <span />}
      </nav>
    </>
  );
}

// Which of Attested's manuscripts have the passage, read from the verse's collation.
function InAttested({ check }) {
  const [slug, c, v] = check;
  const ch = useChapter(slug, c);
  const cat = useCatalog();
  const verse = ch.data?.verses.find((x) => x.v === v);
  const wits = cat.data?.witnesses;
  if (!verse?.wd || !wits) return null;
  const byId = Object.fromEntries(wits.map((w) => [w.id, w]));
  const list = (pred) => Object.entries(verse.wd).filter(([, val]) => pred(val)).map(([id]) => byId[id]).filter(Boolean).sort((a, b) => a.mid - b.mid);
  // The verse's words in that copy: null when the copy is there but lacks the verse, empty when not preserved.
  const has = list((val) => Array.isArray(val) && val.length > 0);
  const lacks = list((val) => val === null);
  const chip = (w) => <i key={w.id} title={w.name}>{w.sig} <small>{w.date}</small></i>;
  return (
    <>
      <h3 className="al-k">In the manuscripts Attested reads</h3>
      <div className="al-att">
        <div><b>Lack it</b><span className="al-wits">{lacks.length ? lacks.map(chip) : <em>none</em>}</span></div>
        <div><b>Have it</b><span className="al-wits">{has.length ? has.map(chip) : <em>none</em>}</span></div>
      </div>
    </>
  );
}
