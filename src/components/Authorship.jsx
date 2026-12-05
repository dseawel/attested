import { useJson } from '../hooks/useData.js';
import { bookBySlug } from '../data/books.js';
import { DISPUTED, AUTHORSHIP_NOTES } from '../data/authorship.js';
import { refToUrl } from '../lib/reference.js';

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
      <h2 id="authorship-h">Who wrote Paul’s letters?</h2>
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
    </>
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
      <div className="au-table-wrap">
        <table>
          <thead><tr><th /><th>Paul</th>{cols.map((c) => <th key={c}>{bookBySlug(c).name.replace('Thessalonians', 'Thess.').replace('Timothy', 'Tim.').replace('Colossians', 'Col.').replace('Ephesians', 'Eph.')}</th>)}</tr></thead>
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
      <h3>{d.name}</h3>
      <p className="au-view">{d.view}</p>
      <div className="au-sides">
        <div><h4>The case against Paul</h4><ul>{d.against.map((p) => <Point key={p.text} p={p} />)}</ul></div>
        <div><h4>The case for Paul</h4><ul>{d.for.map((p) => <Point key={p.text} p={p} />)}</ul></div>
      </div>
    </article>
  );
}

function Caution({ data }) {
  const pick = (b) => data.style.find((x) => x.book === b)?.delta;
  return (
    <aside className="au-caution">
      <h3>What the numbers can’t settle</h3>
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
