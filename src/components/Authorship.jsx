import { useJson } from '../hooks/useData.js';
import { bookBySlug } from '../data/books.js';
import { DISPUTED, AUTHORSHIP_NOTES } from '../data/authorship.js';
import { refToUrl, gpFirstUrl, gpQUrl } from '../lib/reference.js';
import { NAMED, UNNAMED, GOSPELS, NAMING, OTHER_LETTERS, REVELATION } from '../data/authors.js';

const GROUPS = [
  ['undisputed', 'Paul’s undisputed letters', 'Each compared with the other six'],
  ['disputed', 'Disputed letters', ''],
  ['control', 'Letters nobody thinks Paul wrote', 'For comparison'],
];
const MAX = 35; // the chart's scale, in percent

function verseLink([book, c, f, t]) {
  const b = bookBySlug(book);
  return { href: refToUrl({ tool: 'text', book: b, chapter: c, from: f, to: t }), label: `${b.name} ${c}:${f}${t > f ? `–${t}` : ''}` };
}

// Who wrote the letters in Paul's name? Measured evidence with baselines, then the case for and
// against each disputed letter, as scholars make it.
export default function Authorship() {
  const { data, error } = useJson('authorship.json');
  return (
    <>
      <h2 id="authorship-h">Who wrote the New Testament?</h2>
      <p className="books-sub">
        Fewer books name their writer than most people expect, and a name in a book isn’t always the writer’s. For each,
        here is what the book itself says, what early tradition added, and where scholars stand today.
      </p>
      <div className="aw-named">
        <div><b>Name their writer</b><span>{NAMED.join(' · ')}</span></div>
        <div><b>Anonymous</b><span>{UNNAMED.join(' · ')}</span></div>
      </div>
      <nav className="aw-jump" aria-label="Authorship parts">
        {[['aw-gospels', 'The Gospels'], ['aw-paul', 'Paul’s letters'], ['aw-letters', 'The other letters'], ['aw-revelation', 'Revelation']].map(([id, t]) => (
          <a key={id} href={`#${id}`} onClick={(e) => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); }}>{t}</a>
        ))}
      </nav>

      <h3 className="cn-h3" id="aw-gospels">The Gospels</h3>
      <p className="books-sub">All four are anonymous. The names we use were attached later.</p>
      <div className="aw-grid">{GOSPELS.map((b) => <BookCase key={b.name} b={b} />)}</div>
      <h4 className="aw-h4">How the Gospels got their names</h4>
      <ol className="aw-steps">
        {NAMING.map((n) => <li key={n.when}><b>{n.when}</b><span>{n.text}</span></li>)}
      </ol>
      <p className="aw-more">
        How do the first three Gospels depend on each other? Go deeper in Gospel Parallels:{' '}
        <a href={gpFirstUrl()}>Which Gospel came first?</a> and <a href={gpQUrl()}>What about Q?</a>
      </p>

      <h3 className="cn-h3" id="aw-paul">Paul’s letters</h3>
      <p className="books-sub">
        Thirteen letters carry Paul’s name. Scholars agree on seven; the other six are disputed. Here is what the Greek can
        measure, with the arguments on each side.
      </p>
      {error && <p className="failure">Couldn’t load the measurements. Check your connection and reload the page.</p>}
      {data && <VocabChart data={data} />}
      {data && <Markers data={data} />}
      <div className="au-cards">
        {DISPUTED.map((d) => <LetterCase key={d.book} d={d} />)}
      </div>
      {data && <Caution data={data} />}

      <h3 className="cn-h3" id="aw-letters">The other letters</h3>
      <p className="books-sub">Hebrews and the seven “general” letters, written to churches at large. Several were among the last books accepted into the canon.</p>
      <div className="aw-grid">{OTHER_LETTERS.map((b) => <BookCase key={b.name} b={b} />)}</div>

      <h3 className="cn-h3" id="aw-revelation">Revelation</h3>
      <p className="books-sub">Its writer is named John. Which John is the question.</p>
      <BookCase b={{ name: 'Who wrote it?', ...REVELATION }} wide />
      <p className="au-src">A summary of common scholarly positions and early church sources (Papias and Dionysius as quoted by Eusebius; Irenaeus, Against Heresies 3.1), drafted for this app. Every point that rests on a verse links to it.</p>
    </>
  );
}

export function RefLink({ r }) {
  if (!r) return null;
  const l = verseLink([r[0], r[1], r[2], r[3] ?? r[2]]);
  return <a className="aw-ref" href={l.href}>{l.label}</a>;
}

// One book: what it says about its writer, what tradition said, and where scholars stand.
function BookCase({ b, wide = false }) {
  const Row = ({ k, items }) => (
    <div className="aw-row">
      <dt>{k}</dt>
      <dd>{items.map((p) => <span key={p.text}>{p.text} <RefLink r={p.ref} /> </span>)}</dd>
    </div>
  );
  return (
    <article className={`au-card aw-case${wide ? ' wide' : ''}`}>
      <h4 className="aw-card-h">{b.name}</h4>
      <dl>
        <Row k="The book says" items={b.says} />
        <Row k="Tradition" items={b.tradition} />
        <Row k="Scholars" items={b.scholars} />
      </dl>
    </article>
  );
}

function VocabChart({ data }) {
  const und = data.letters.filter((x) => x.group === 'undisputed');
  const lo = Math.min(...und.map((x) => x.mean)), hi = Math.max(...und.map((x) => x.mean));
  const pct = (v) => `${(100 * v) / MAX}%`;
  return (
    <figure className="au-chart">
      <figcaption>
        <b>New vocabulary.</b> In any {data.sample}-word stretch, the share of words that appear nowhere in Paul’s
        undisputed letters. Dots are averages; lines show the middle 90% of stretches.
      </figcaption>
      <div className="au-rows">
        {GROUPS.map(([g, label, note]) => (
          <div key={g} className="au-group">
            <div className="au-gh">{label}{note && <span> · {note}</span>}</div>
            {data.letters.filter((x) => x.group === g).map((x) => (
              <div key={x.book} className={`au-row g-${g}`}>
                <span className="au-name">{bookBySlug(x.book).name}{x.words < 900 && <sup title={`Only ${x.words} words long, barely more than one sample`}>*</sup>}</span>
                <span className="au-track">
                  <span className="au-band" style={{ left: pct(lo), width: pct(hi - lo) }} aria-hidden="true" />
                  <span className="au-range" style={{ left: pct(x.lo), width: pct(x.hi - x.lo) }} />
                  <span className="au-dot" style={{ left: pct(x.mean) }} />
                </span>
                <span className="au-val">{x.mean}%</span>
              </div>
            ))}
          </div>
        ))}
        <div className="au-axis" aria-hidden="true"><span className="au-name" /><span className="au-track">{[0, 10, 20, 30].map((t) => <i key={t} style={{ left: pct(t) }}>{t}%</i>)}</span><span className="au-val" /></div>
      </div>
      <p className="au-foot">The shaded band is the range of Paul’s undisputed letters. * Titus and 2 Thessalonians are barely longer than one sample, so their ranges look tighter than they are.</p>
    </figure>
  );
}

function Markers({ data }) {
  const und = ['romans', '1-corinthians', '2-corinthians', 'galatians', 'philippians', '1-thessalonians', 'philemon'];
  const cols = ['ephesians', 'colossians', '2-thessalonians', '1-timothy', '2-timothy', 'titus'];
  return (
    <figure className="au-markers">
      <figcaption><b>Telling words,</b> per 1,000 words. “Paul” is his highest rate in any undisputed letter.</figcaption>
      <div className="au-table-wrap" tabIndex={0} role="region" aria-label="Telling words per 1,000 words, by letter (scrolls sideways)">
        <table>
          <thead><tr><th><span className="sr-only">Word</span></th><th>Paul</th>{cols.map((c) => <th key={c}>{bookBySlug(c).name.replace('Thessalonians', 'Thess.').replace('Timothy', 'Tim.').replace('Colossians', 'Col.').replace('Ephesians', 'Eph.')}</th>)}</tr></thead>
          <tbody>
            {data.markers.map((m) => {
              const paul = Math.max(...und.map((b) => m.per1000[b] ?? 0));
              return (
                <tr key={m.s}>
                  <th scope="row"><span lang="grc">{m.l}</span> <span className="au-gl">{m.gloss}</span></th>
                  <td>{paul ? paul.toFixed(1) : '–'}</td>
                  {cols.map((c) => <td key={c} className={m.per1000[c] > paul * 1.5 && m.per1000[c] > 0.5 ? 'hot' : ''}>{m.per1000[c] ? m.per1000[c].toFixed(1) : '–'}</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function LetterCase({ d }) {
  const Point = ({ p }) => {
    const l = verseLink(p.ref);
    return <li>{p.text} <a href={l.href}>{l.label}</a></li>;
  };
  return (
    <article className="au-card">
      <h4 className="aw-card-h">{d.name}</h4>
      <p className="au-view">{d.view}</p>
      <div className="au-sides">
        <div><h5>The case against Paul</h5><ul>{d.against.map((p) => <Point key={p.text} p={p} />)}</ul></div>
        <div><h5>The case for Paul</h5><ul>{d.for.map((p) => <Point key={p.text} p={p} />)}</ul></div>
      </div>
    </article>
  );
}

function Caution({ data }) {
  const pick = (b) => data.style.find((x) => x.book === b)?.delta;
  return (
    <aside className="au-caution">
      <h4 className="aw-h4">What the numbers can’t settle</h4>
      <p>
        The standard style test compares how often a writer uses the most common words. On letters this short it can’t tell Paul
        from other writers: by that test Hebrews ({pick('hebrews')}) and James ({pick('james')}) sit about as close to Paul as
        Romans does ({pick('romans')}), and 1–2 Timothy ({pick('1-timothy')}, {pick('2-timothy')}) closer still. Lower is closer.
        Vocabulary separates the Pastoral Letters clearly; for Ephesians, Colossians and 2 Thessalonians the case rests on
        theology and style, which numbers measure poorly.
      </p>
      <ul>{AUTHORSHIP_NOTES.map((n) => <li key={n}>{n}</li>)}</ul>
      <p className="au-src">A summary of common scholarly positions, drafted for this app. Every point links to its verses.</p>
    </aside>
  );
}
