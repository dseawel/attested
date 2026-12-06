import { BOOKS } from '../data/books.js';
import { booksIn, kindOf, KINDS } from '../data/order.js';
import { bookDate, DATES_SOURCE } from '../data/scholarship.js';
import { THREADS } from '../data/threads.js';
import { TOURS } from '../data/tours.js';
import { CHOICES, exampleOf } from '../data/choices.js';
import { refLabel, refToUrl, studyUrl } from '../lib/reference.js';
import { useEffect, useState } from 'react';
import { useScrolledPast } from '../hooks/useScrolledPast.js';
import SideBySide from './SideBySide.jsx';
import Authorship from './Authorship.jsx';
import Apocalypse from './Apocalypse.jsx';
import Contradictions from './Contradictions.jsx';
import AddedLater from './AddedLater.jsx';
import Prophecy from './Prophecy.jsx';
import Manuscripts from './Manuscripts.jsx';
import Jesus from './Jesus.jsx';
import Maps from './Maps.jsx';
import Canon from './Canon.jsx';
import BigTimeline from './BigTimeline.jsx';
import StudyPin from './StudyPin.jsx';
import ShareButton from './ShareButton.jsx';
import ItemHead from './ItemHead.jsx';
import { shareUrl } from '../lib/share.js';

// The Origins tool (once called Study): the books on a timeline (in canon or written order), threads that follow one
// question through them, guided tours of famous variants, conflicting accounts side by side, and
// translation choices. `section` (and `item`, an account) come from the address: /origins/variants.
// With `back` ({ href, label }), it's the timeline alone, opened from the reading header's order
// control: the heading stays pinned, and its × returns to your chapter.
export default function Books({ order: readingOrder, setOrder: setReadingOrder, onTour, section, item, lang, setLang, back }) {
  const only = !!back;
  // In Study the switch only changes how the timeline is shown; under the New Testament header it
  // sets the reading order (the book menu and the chapter arrows).
  const [shown, setShown] = useState('written'); // Study opens on the order they were written
  const order = only ? readingOrder : shown;
  const setOrderRaw = only ? setReadingOrder : setShown;
  // Switching the order while scrolled down the timeline: go back to its top, where the new order starts.
  const setOrder = (o) => {
    setOrderRaw(o);
    if (only) return;
    requestAnimationFrame(() => {
      const sec = document.getElementById('study-timeline');
      if (!sec || sec.getBoundingClientRect().top >= 0) return;
      const pinned = [...document.querySelectorAll('header, .study-nav, .study-pin')]
        .filter((e) => /sticky|fixed/.test(getComputedStyle(e).position))
        .reduce((m, e) => Math.max(m, e.getBoundingClientRect().bottom), 0);
      scrollTo({ top: sec.getBoundingClientRect().top + scrollY - pinned });
    });
  };
  const written = order === 'written';
  const stuck = useScrolledPast(40);
  // Opening a section scrolls to it; an account opens in place of the list.
  useEffect(() => {
    if (only) return undefined;
    if (!section) { window.scrollTo({ top: 0, behavior: 'instant' }); return; }
    // A moment later, once the pinned header has published its height (--top) for scroll-margin.
    const t = setTimeout(() => document.getElementById(`study-${section}`)?.scrollIntoView({ block: 'start', behavior: 'instant' }), 60);
    return () => clearTimeout(t);
  }, [section, item, only]);
  // Opened from the order control, the timeline sits on a tinted sheet under a blue rule, so it
  // reads as the control's open panel. (Not in Study, where it's simply part of the page.)
  return (
    <div className={only ? 'books-sheet' : undefined}>
    <main id="main" className={`books${only ? '' : ' study'}`}>
      {!only && <StudyPin section={section} item={item} order={order} setOrder={setOrder} />}
      {!only && <h1 className="sr-only">Origins of the New Testament</h1>}
      {!only && (<>
        <section id="study-authorship" className="threads study-sec" aria-labelledby="authorship-h">
        <p className="study-eyebrow">Who?</p>
        <Authorship />
        </section>
        <section id="study-jesus" className="threads study-sec" aria-labelledby="jesus-h">
          <Jesus item={section === 'jesus' ? item : null} />
        </section>
      </>)}
      <section id="study-timeline" className="study-sec" aria-labelledby="timeline-h">
      {/* The order switch stays pinned only while the book list is on screen. */}
      <div className="books-order">
      {/* In Study the section is "Timeline", with the book list and the five-centuries chart as its two parts,
          and the order switch beside the part it reorders. Opened from the New Testament's order control,
          it's just the book list, under "The New Testament". */}
      {!only && <p className="study-eyebrow">When?</p>}
      {!only && <h2 id="timeline-h" className="study-h1">Timeline</h2>}
      <header className={`books-head${only && stuck ? ' stuck' : ''}${only ? '' : ' books-subhead'}`}>
        {only ? <h1 id="timeline-h">The New Testament</h1> : <h3 className="cn-h3">The books of the New Testament</h3>}
        <div className="books-actions">
          <div className="seg" role="group" aria-label="Book order">
            <button type="button" aria-pressed={!written} onClick={() => setOrder('canon')}>Canonical order</button>
            <button type="button" aria-pressed={written} onClick={() => setOrder('written')}>Written order</button>
          </div>
          {back && <a className="close books-close" href={back.href} aria-label={`Close the timeline and return to ${back.label}`} title={`Back to ${back.label}`}>×</a>}
        </div>
      </header>
      <p className="books-sub">
        {written
          ? 'Arranged by when each book was probably written. Paul’s letters are the oldest writings here, about twenty years before the first Gospel.'
          : 'In the order printed in Bibles, which groups the books by kind rather than by date.'}
        {only && ' Your choice also sets the book menu and the next and previous chapter arrows.'}
      </p>
      <Key />
      {written ? <WrittenOrder /> : <CanonOrder />}
      <p className="books-src">
        Dates are estimates from <a href={DATES_SOURCE.url} target="_blank" rel="noopener">Bart Ehrman’s synopsis of each book ↗</a>.
        Scholars’ dates vary, sometimes by decades, and several authors are disputed.
      </p>
      </div>
      {!only && (
        <>
          <h3 className="cn-h3">The first five centuries</h3>
          <p className="books-sub">When the books were written, when the surviving copies were made, and what was happening around them.</p>
          <BigTimeline />
        </>
      )}
      </section>
      {!only && <>
      <section id="study-maps" className="threads study-sec" aria-labelledby="maps-h">
        <Maps />
      </section>
      <section id="study-threads" className="threads study-sec" aria-labelledby="threads-h">
        <p className="study-eyebrow">What did they say?</p>
        <Themes item={section === 'threads' ? item : null} />
      </section>
      <section id="study-contradictions" className="threads study-sec" aria-labelledby="contradictions-h">
        <Contradictions item={section === 'contradictions' ? item : null} />
      </section>
      <section id="study-prophecy" className="threads study-sec" aria-labelledby="prophecy-h">
        <Prophecy item={section === 'prophecy' ? item : null} />
      </section>
      <section id="study-side-by-side" className="threads study-sec" aria-labelledby="sbs-h">
        <SideBySide item={section === 'side-by-side' ? item : null} lang={lang} setLang={setLang} />
      </section>
      <section id="study-apocalypse" className="threads study-sec" aria-labelledby="apocalypse-h">
        <Apocalypse />
      </section>
      <section id="study-canon" className="threads study-sec" aria-labelledby="canon-h">
        <p className="study-eyebrow">How did it reach us?</p>
        <Canon />
      </section>
      <section id="study-added" className="threads study-sec" aria-labelledby="added-h">
        <AddedLater item={section === 'added' ? item : null} />
      </section>
      <section id="study-manuscripts" className="threads study-sec" aria-labelledby="manuscripts-h">
        <Manuscripts item={section === 'manuscripts' ? item : null} />
      </section>
      {onTour && (
        <section id="study-tours" className="threads study-sec" aria-labelledby="tours-h">
          <h2 id="tours-h">Famous variants</h2>
          <p className="books-sub">Places where the manuscripts famously disagree, in sets you can step through one verse at a time, with the evidence showing. For the full story of passages added later, see <a href={studyUrl('added')}>Added later</a>.</p>
          {TOURS.map((t) => (
            <article key={t.id} className="thread tour">
              <div className="tour-head">
                <h3>{t.title}</h3>
                <ShareButton
                  label={`Share: ${t.title}`}
                  get={() => ({ title: `${t.title}: famous variants · Attested`, text: `Famous variants in the manuscripts, “${t.title}”. ${t.blurb}`, url: shareUrl({ tool: 'study', section: 'tours' }) })}
                />
                <button type="button" className="btn tour-start" onClick={() => onTour(t.id, 0)}>Step through →</button>
              </div>
              <p>{t.blurb}</p>
              <ol className="tour-stops">
                {t.stops.map((st, i) => {
                  const book = BOOKS.find((b) => b.slug === st.book);
                  return (
                    <li key={st.title}>
                      <button type="button" onClick={() => onTour(t.id, i)}>
                        <span className="ts-title">{st.title}</span>
                        <span className="ts-ref">{refLabel({ book, chapter: st.c, from: st.v, to: st.to ?? st.v })}</span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </article>
          ))}
        </section>
      )}
      <section id="study-choices" className="threads study-sec" aria-labelledby="choices-h">
        <h2 id="choices-h">Translation choices</h2>
        <p className="books-sub">Words where turning the Greek into English takes a judgment call that shapes belief or practice. In the text they’re marked <span className="tc-inline">◆</span>; select one to see the choice.</p>
        <ul className="choices">
          {CHOICES.map((c) => {
            const [slug, chapter, verse] = exampleOf(c);
            const book = BOOKS.find((b) => b.slug === slug);
            return (
              <li key={c.id}>
                <a href={refToUrl({ tool: 'text', book, chapter: chapter ?? 1, from: verse ?? null, to: verse ?? null })}>
                  <span className="ch-g" lang="grc">{c.word}</span>
                  <span className="ch-opts">{c.options.join(' · ')}</span>
                  <span className="ch-ref">{refLabel({ book, chapter: chapter ?? 1, from: verse ?? null, to: verse ?? null })}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>
      </>}
    </main>
    </div>
  );
}

function Key() {
  return (
    <div className="books-key">
      {Object.entries(KINDS).map(([k, label]) => <span key={k}><i className={`bk-${k}`} />{label}</span>)}
    </div>
  );
}

function Chip({ book }) {
  const d = bookDate(book.slug);
  return (
    <a className={`book-chip bk-${kindOf(book.slug)}`} href={refToUrl({ tool: 'text', book, chapter: 1 })} title={d ? `Author: ${d.author}` : undefined}>
      <span className="bc-name">{book.name}</span>
      {d && <span className="bc-date">{d.label}</span>}
    </a>
  );
}

const PERIODS = [
  [0, 60, 'The 40s and 50s'], [60, 70, 'The 60s'], [70, 80, 'The 70s'], [80, 90, 'The 80s'],
  [90, 101, 'The 90s'], [101, 999, 'The 100s and after'],
];

function WrittenOrder() {
  const list = booksIn('written');
  return (
    <ol className="eras">
      {PERIODS.map(([lo, hi, label]) => {
        const here = list.filter((b) => { const m = bookDate(b.slug).mid; return m >= lo && m < hi; });
        if (!here.length) return null;
        return (
          <li key={label} className="era">
            <span className="era-label">{label}</span>
            <div className="era-books">{here.map((b) => <Chip key={b.slug} book={b} />)}</div>
          </li>
        );
      })}
    </ol>
  );
}

const SECTIONS = [
  ['Gospels and Acts', 0, 5], ['Paul’s letters, and letters in his name', 5, 18],
  ['Hebrews and the other letters', 18, 26], ['Revelation', 26, 27],
];

function CanonOrder() {
  return (
    <div className="canon">
      {SECTIONS.map(([label, a, b]) => (
        <section key={label} className="era">
          <span className="era-label">{label}</span>
          <div className="era-books">{BOOKS.slice(a, b).map((x) => <Chip key={x.slug} book={x} />)}</div>
        </section>
      ))}
    </div>
  );
}

// Themes: a list of cards, or one theme with links to the next and previous.
function Themes({ item }) {
  const i = THREADS.findIndex((t) => t.id === item);
  if (i < 0) {
    return (
      <>
        <h2 id="threads-h">Themes</h2>
        <p className="books-sub">The subjects the writers keep returning to, each followed through the books in the order they were written. Each passage opens with its manuscript evidence.</p>
        <ul className="th-list">
          {THREADS.map((t) => {
            const books = [...new Set(t.stops.map((s) => s.slug))].map((slug) => ({ slug, date: bookDate(slug) })).sort((a, b) => a.date.mid - b.date.mid);
            const first = BOOKS.find((b) => b.slug === books[0].slug).name;
            const last = BOOKS.find((b) => b.slug === books[books.length - 1].slug).name;
            return (
              <li key={t.id}>
                <a href={studyUrl('threads', t.id)}>
                  <span className="th-t">{t.title}</span>
                  <span className="th-r">{t.stops.length} passages, {first} to {last}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </>
    );
  }
  const prev = THREADS[i - 1];
  const next = THREADS[i + 1];
  const t = THREADS[i];
  return (
    <>
      <ItemHead id="threads-h" label="Themes" listHref={studyUrl('threads')} allLabel="All themes" title={t.title} current={t.id}
        items={THREADS.map((x) => ({ id: x.id, title: x.title, href: studyUrl('threads', x.id) }))}
        share={<ThemeShare thread={t} />} />
      <p className="sbs-back"><a href={studyUrl('threads')}>← All themes</a></p>
      <Thread thread={t} head={false} />
      <nav className="th-pn" aria-label="More themes">
        {prev ? <a href={studyUrl('threads', prev.id)} className="prev"><small>Previous</small>{prev.title}</a> : <span />}
        {next ? <a href={studyUrl('threads', next.id)} className="next"><small>Next</small>{next.title}</a> : <span />}
      </nav>
    </>
  );
}

const ThemeShare = ({ thread }) => (
  <ShareButton
    label={`Share the theme: ${thread.title}`}
    get={() => ({ title: `${thread.title} · Attested`, text: `${thread.title} Follow the theme through the New Testament, in the order the books were written:`, url: shareUrl({ tool: 'study', section: 'threads', item: thread.id }) })}
  />
);

function Thread({ thread, head = true }) {
  const stops = thread.stops
    .map((s) => ({ ...s, book: BOOKS.find((b) => b.slug === s.slug), date: bookDate(s.slug) }))
    .sort((a, b) => a.date.mid - b.date.mid);
  return (
    <article className="thread" id={`theme-${thread.id}`}>
      {head && (
        <div className="thread-head">
          <h3>{thread.title}</h3>
          <ThemeShare thread={thread} />
        </div>
      )}
      <p>{thread.intro}</p>
      <ol className="stops">
        {stops.map((s) => (
          <li key={`${s.slug}-${s.chapter}-${s.from}`} className={`stop bk-${kindOf(s.slug)}`}>
            <span className="stop-date">{s.date.label}</span>
            <a className="stop-ref" href={refToUrl({ tool: 'text', book: s.book, chapter: s.chapter, from: s.from, to: s.to })}>
              {refLabel({ book: s.book, chapter: s.chapter, from: s.from, to: s.to })}
            </a>
            <span className="stop-says">{s.says}</span>
          </li>
        ))}
      </ol>
      {head ? <h4>How scholars read it</h4> : <h3 className="th-h">How scholars read it</h3>}
      <div className="readings">
        {thread.readings.map((r) => (
          <div key={r.view} className="reading">
            <b>{r.view}</b>
            <p>{r.summary}</p>
            <ul>{r.sources.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        ))}
      </div>
    </article>
  );
}
