import { useMemo, useRef, useState } from 'react';
import { useCatalog } from '../hooks/useData.js';
import { BOOKS } from '../data/books.js';
import { bookDate } from '../data/scholarship.js';
import { kindOf } from '../data/order.js';
import { refToUrl } from '../lib/reference.js';

// The New Testament's first five centuries on one axis: events, when each book was probably
// written, and when the surviving papyri and codices were copied. Each layer can be switched off.
const START = -10, END = 500;
const pct = (y) => `${((y - START) / (END - START)) * 100}%`;
const span = (lo, hi) => `${Math.max(((hi - lo) / (END - START)) * 100, 0.5)}%`;
const TICKS = [0, 100, 200, 300, 400, 500];

// Dates are approximate; most are scholars' estimates.
const EVENTS = [
  { y: -4, t: 'Jesus born', d: 'c. 4 BCE', note: 'Before the death of Herod the Great.' },
  { y: 30, t: 'Jesus crucified', d: 'c. 30', note: 'Under Pontius Pilate; 30 or 33 are the usual dates.' },
  { y: 34, t: 'Paul’s conversion', d: 'c. 33–35' },
  { y: 49, t: 'Jerusalem council', d: 'c. 49', note: 'Acts 15 and Galatians 2: must Gentile believers keep the Law?' },
  { y: 65, t: 'Peter and Paul die in Rome', d: 'c. 64–67', note: 'By tradition, under Nero, after the fire of Rome in 64.' },
  { y: 70, t: 'Temple destroyed', d: '70', note: 'Rome sacks Jerusalem at the end of the Jewish War.' },
  { y: 133, t: 'Bar Kokhba revolt', d: '132–135' },
  { y: 144, t: 'Marcion’s canon', d: 'c. 144', note: 'An edited Luke and ten letters of Paul.' },
  { y: 180, t: 'Irenaeus: four Gospels', d: 'c. 180', note: 'Argues there are four Gospels, no more and no fewer.' },
  { y: 303, t: 'Great Persecution', d: '303', note: 'Diocletian orders scriptures surrendered and burned.' },
  { y: 313, t: 'Edict of Milan', d: '313', note: 'Toleration for Christians under Constantine.' },
  { y: 325, t: 'Council of Nicaea', d: '325', note: 'Defines Jesus as of one being with the Father.' },
  { y: 350, t: 'Sinaiticus and Vaticanus copied', d: 'c. 350' },
  { y: 367, t: 'Athanasius lists the 27', d: '367' },
  { y: 382, t: 'Jerome begins the Vulgate', d: 'c. 382' },
  { y: 397, t: 'Council of Carthage', d: '397' },
];

// Greedy lanes, so overlapping bars (or labels) don't sit on top of each other.
function pack(items, lo, hi, gap) {
  const ends = [];
  return items.map((it) => {
    let lane = ends.findIndex((e) => lo(it) > e + gap);
    if (lane < 0) { lane = ends.length; ends.push(0); }
    ends[lane] = hi(it);
    return { ...it, lane };
  });
}

const ABBR = {
  matthew: 'Mt', mark: 'Mk', luke: 'Lk', john: 'Jn', acts: 'Acts', romans: 'Rom', '1-corinthians': '1 Cor', '2-corinthians': '2 Cor',
  galatians: 'Gal', ephesians: 'Eph', philippians: 'Phil', colossians: 'Col', '1-thessalonians': '1 Th', '2-thessalonians': '2 Th',
  '1-timothy': '1 Tim', '2-timothy': '2 Tim', titus: 'Titus', philemon: 'Phlm', hebrews: 'Heb', james: 'Jas', '1-peter': '1 Pet',
  '2-peter': '2 Pet', '1-john': '1 Jn', '2-john': '2 Jn', '3-john': '3 Jn', jude: 'Jude', revelation: 'Rev',
};

const LAYERS = [['events', 'Events'], ['books', 'Books'], ['codices', 'Codices'], ['papyri', 'Papyri']];

export default function BigTimeline() {
  const [on, setOn] = useState({ events: true, books: true, papyri: true, codices: true });
  const [pick, setPick] = useState(null);
  const [tip, setTip] = useState(null);
  const chart = useRef(null);
  const hover = (card, el, clientX) => {
    if (!card) return setTip(null);
    const c = chart.current.getBoundingClientRect(), r = el.getBoundingClientRect();
    const x = (clientX ?? r.left + r.width / 2) - c.left;
    setTip({ card, x: Math.min(Math.max(x, 140), c.width - 140), y: r.bottom - c.top + 6 });
  };
  const msPick = (m) => setPick({ title: m.name, date: m.date, note: `${m.kind}. ${contents(m)}.`, link: m.link, linkText: 'More about it ↗', external: true });
  const msCard = (m) => ({ title: m.sig, sub: m.name !== m.sig ? m.name : '', lines: [m.date, m.kind, contents(m)] });
  const cap = (t) => (t ? t[0].toUpperCase() + t.slice(1) : t);
  const eventCard = (e) => ({ title: e.t, lines: [e.d, e.note] });
  const bookCard = ({ b, d }) => ({ title: b.name, lines: [d.label, cap(d.author), d.note].filter(Boolean) });
  const bookPick = ({ b, d }) => setPick({ title: b.name, date: d.label, note: `${cap(d.author)}.`, link: refToUrl({ tool: 'text', book: b, chapter: 1 }), linkText: `Read ${b.name} →` });
  const catalog = useCatalog();
  const books = useMemo(() => BOOKS.map((b) => ({ b, d: bookDate(b.slug) })).filter((x) => x.d).sort((a, z) => a.d.lo - z.d.lo || a.d.hi - z.d.hi), []);
  const bookLanes = useMemo(() => pack(books.map((x) => ({ ...x, y: x.d.mid ?? (x.d.lo + x.d.hi) / 2 })).sort((a, z) => a.y - z.y), (x) => x.y, (x) => x.y + 7 + ABBR[x.b.slug].length * 5.4, 1), [books]);
  const mss = useMemo(() => catalog.data?.witnesses ?? [], [catalog.data]);
  const papyri = useMemo(() => pack([...mss].filter((m) => /^Papyrus/.test(m.kind)).sort((a, z) => a.lo - z.lo), (m) => m.lo, (m) => m.hi, 1), [mss]);
  const codices = useMemo(() => pack([...mss].filter((m) => /parchment codex/i.test(m.kind)).sort((a, z) => a.lo - z.lo), (m) => m.lo, (m) => m.hi, 2), [mss]);
  const events = useMemo(() => pack(EVENTS, (e) => e.y, (e) => e.y + 3 + e.t.length * 5.2, 0), []);
  const lanes = (xs) => (xs.length ? Math.max(...xs.map((x) => x.lane)) + 1 : 0);

  return (
    <figure className="bt">
      <div className="bt-toggles" role="group" aria-label="Show on the timeline">
        {LAYERS.map(([k, label]) => (
          <button key={k} type="button" className={`bt-tg t-${k}`} aria-pressed={on[k]} onClick={() => setOn((o) => ({ ...o, [k]: !o[k] }))}>
            <i aria-hidden="true" />{label}
          </button>
        ))}
      </div>
      <p className="bt-note" aria-live="polite">
        {pick ? <><b>{pick.title}</b>{pick.date && <> · {pick.date}</>}{pick.note && <>. {pick.note}</>}{pick.link && <> <a href={pick.link} {...(pick.external ? { target: '_blank', rel: 'noopener' } : {})}>{pick.linkText}</a></>}</> : 'Tap any event, book or manuscript for its date.'}
      </p>
      <div className="bt-scroll"><div className="bt-chart" ref={chart} onMouseLeave={() => setTip(null)}>
        <Axis top />
        {on.events && (
          <div className="bt-lines" aria-hidden="true">
            {EVENTS.map((e) => <span key={e.t} style={{ left: pct(e.y) }} />)}
          </div>
        )}
        {on.events && (
          <section className="bt-band" aria-label="Events">
            <h4>Events</h4>
            <div className="bt-track" style={{ height: `${lanes(events) * 22}px` }}>
              {events.map((e) => (
                <button key={e.t} type="button" className="bt-ev" style={{ left: pct(e.y), top: `${e.lane * 22}px` }}
                  onClick={() => setPick({ title: e.t, date: e.d, note: e.note })}
                  onMouseEnter={(ev) => hover(eventCard(e), ev.currentTarget, ev.clientX)} onMouseLeave={() => hover(null)}
                  onFocus={(ev) => hover(eventCard(e), ev.currentTarget)} onBlur={() => hover(null)}>{e.t}</button>
              ))}
            </div>
          </section>
        )}
        {(on.books || on.codices) && (
          <section className="bt-band" aria-label="When the books were written and the great codices copied">
            <div className="bt-heads">
              {on.books && <h4>When the books were probably written</h4>}
              {on.codices && <h4 style={{ left: pct(300) }}>Parchment codices ({codices.length})</h4>}
            </div>
            <div className="bt-track" style={{ height: `${Math.max(on.books ? lanes(bookLanes) * 18 : 0, on.codices ? lanes(codices) * 21 : 0)}px` }}>
              {on.books && <>
              {bookLanes.map((x) => (
                <button key={x.b.slug} type="button" className={`bt-bd bk-${kindOf(x.b.slug)}`} style={{ left: pct(x.y), top: `${x.lane * 18}px` }}
                  aria-label={ABBR[x.b.slug] === x.b.name ? `${x.b.name}, ${x.d.label}` : `${ABBR[x.b.slug]}: ${x.b.name}, ${x.d.label}`} onClick={() => bookPick(x)}
                  onMouseEnter={(e) => hover(bookCard(x), e.currentTarget, e.clientX)} onMouseLeave={() => hover(null)}
                  onFocus={(e) => hover(bookCard(x), e.currentTarget)} onBlur={() => hover(null)}>
                  {ABBR[x.b.slug]}
                </button>
              ))}
              </>}
              {on.codices && codices.map((m) => (
                <button key={m.id} type="button" className="bt-ms bt-cod lab" style={{ left: pct(m.lo), width: span(m.lo, m.hi), top: `${m.lane * 21}px`, height: '18px' }}
                  aria-label={`${m.sig}: ${m.name}, ${m.date}`} onClick={() => msPick(m)}
                  onMouseEnter={(e) => hover(msCard(m), e.currentTarget, e.clientX)} onMouseLeave={() => hover(null)}
                  onFocus={(e) => hover(msCard(m), e.currentTarget)} onBlur={() => hover(null)}>
                  <span>{m.sig}</span>
                </button>
              ))}
            </div>
          </section>
        )}
        {on.papyri && <Copies title={`Papyri (${papyri.length})`} items={papyri} lanes={lanes(papyri)} cls="bt-pap" onPick={msPick} onHover={(m, el, x) => hover(m && msCard(m), el, x)} />}
        <Axis />
        {tip && (
          <div className="bt-tip" role="tooltip" style={{ left: tip.x, top: tip.y }}>
            <b>{tip.card.title}</b>{tip.card.sub && <> · {tip.card.sub}</>}
            {tip.card.lines.filter(Boolean).map((l) => <span key={l}>{l}</span>)}
          </div>
        )}
      </div></div>
      <figcaption className="au-foot">Dates are approximate; for the books they follow Bart Ehrman’s estimates, and for manuscripts the catalog’s.</figcaption>
    </figure>
  );
}

function Axis({ top = false }) {
  return (
    <div className={`bt-axis${top ? ' top' : ''}`} aria-hidden="true">
      <div className="bt-track">{TICKS.map((t) => <i key={t} style={{ left: pct(t) }}>{t === 0 ? '1 CE' : t}</i>)}</div>
    </div>
  );
}

function Copies({ title, items, lanes, cls, onPick, onHover }) {
  const h = 4, g = 1;
  return (
    <section className="bt-band" aria-label={title}>
      <h4>{title}</h4>
      <div className="bt-track" style={{ height: `${lanes * (h + g)}px` }}>
        {items.map((m) => (
          <button key={m.id} type="button" className={`bt-ms ${cls}`} style={{ left: pct(m.lo), width: span(m.lo, m.hi), top: `${m.lane * (h + g)}px`, height: `${h}px` }}
            aria-label={`${m.name}, ${m.date}`} onClick={() => onPick(m)}
            onMouseEnter={(e) => onHover(m, e.currentTarget, e.clientX)} onMouseLeave={() => onHover(null)}
            onFocus={(e) => onHover(m, e.currentTarget)} onBlur={() => onHover(null)}>
          </button>
        ))}
      </div>
    </section>
  );
}

// What a manuscript contains, in canonical order: "Mark, Luke" or "Parts of 22 books".
function contents(m) {
  const names = BOOKS.filter((b) => m.books?.includes(b.slug)).map((b) => b.name);
  if (!names.length) return '';
  if (names.length === 27) return 'The whole New Testament';
  return names.length <= 4 ? `Contains ${names.join(', ')}` : `Parts of ${names.length} books`;
}
