import { useEffect, useState } from 'react';
import { useJson } from '../hooks/useData.js';
import { BOOKS } from '../data/books.js';
import { pronounce } from '../lib/pronounce.js';
import { kindOf, KINDS } from '../data/order.js';
import ShareButton from './ShareButton.jsx';
import { shareUrl } from '../lib/share.js';

// The books in word-study data order (pipeline/wordstudy.py): canonical.
const ORDER = ['matthew', 'mark', 'luke', 'john', 'acts', 'romans', '1-corinthians', '2-corinthians', 'galatians', 'ephesians',
  'philippians', 'colossians', '1-thessalonians', '2-thessalonians', '1-timothy', '2-timothy', 'titus', 'philemon',
  'hebrews', 'james', '1-peter', '2-peter', '1-john', '2-john', '3-john', 'jude', 'revelation'];
const bookOf = (i) => BOOKS.find((b) => b.slug === ORDER[i]);
const SHOW = 60;
const TOP = 5; // the five commonest translations get their own color; the rest share one
const color = (ri) => `ws-c${ri >= 0 && ri < TOP ? ri : 'x'}`;
// A place where the BSB has no English word for this Greek one has rendering index -1.
const label = (w, ri) => (ri >= 0 ? `“${w.r[ri][0]}”` : 'not translated word for word');
const GROUPS = ['gospel', 'paul', 'pauline', 'other'];

// A translation to open when the word study next loads (from a "The BSB elsewhere" pill in the evidence panel).
let wanted = null;
export const openWithRendering = (text) => { wanted = text; };
const norm = (t) => String(t).replace(/[[\]]/g, '').trim().toLowerCase();

// Every place a Greek word appears, and every way the BSB translates it. Each place opens the
// verse with the word selected. It sits on the same tinted sheet as the timeline, with a × back.
export default function WordStudy({ n, onOpen, back }) {
  const file = useJson(`words/w-${String(Math.floor(Number(n) / 100)).padStart(2, '0')}.json`);
  const lexicon = useJson('lexicon.json');
  const w = file.data?.[n];
  const gloss = lexicon.data?.[n];
  const [open, setOpen] = useState(null); // which rendering's places are showing
  const [more, setMore] = useState(false);
  const [openBook, setOpenBook] = useState(null); // which book's breakdown is showing
  useEffect(() => {
    if (!w || wanted == null) return;
    let ri = w.r.findIndex(([t]) => norm(t) === norm(wanted));
    wanted = null;
    // Not one of its translations (an "it" or "the" the BSB supplies): those places are in the
    // "Not translated word for word" row.
    if (ri < 0) { if (!w.o.some((o) => o[4] === -1)) return; ri = -1; }
    setOpen(ri);
    requestAnimationFrame(() => document.getElementById(`ws-r-${ri}`)?.scrollIntoView({ block: 'center' }));
  }, [w]);

  return (
    <div className="books-sheet">
      <main id="main" className="books wordstudy">
        <header className="books-head">
          <h1>
            {w ? <span lang="grc">{w.l}</span> : 'Word study'}
          </h1>
          <div className="books-actions">
            {w && (
              <ShareButton
                label={`Share the word study for ${w.l}`}
                get={() => ({
                  title: `${w.l}: every use in the New Testament · Attested`,
                  text: `${w.l} appears ${w.n} times in the New Testament, and the BSB translates it ${w.r.length} different ways. See them all, book by book:`,
                  url: shareUrl({ tool: 'text', word: String(n) }),
                })}
              />
            )}
            {back && <a className="close books-close" href={back.href} aria-label={`Close the word study and return to ${back.label}`} title={`Back to ${back.label}`}>×</a>}
          </div>
        </header>
        {file.error && <p className="failure">Couldn’t load this word. Check your connection and reload the page.</p>}
        {!file.data && !file.error && <p className="loading">Loading…</p>}
        {file.data && !w && <p className="books-sub">Strong’s G{n} doesn’t appear in the New Testament text here.</p>}
        {w && (
          <>
            <p className="ws-sub">
              <span className="say" title="How to say it"><b>{pronounce(w.l)}</b></span>
              {gloss && <span>means <b>{gloss}</b></span>}
              <a href={`https://biblehub.com/greek/${n}.htm`} target="_blank" rel="noopener">Strong’s G{n} ↗</a>
            </p>
            <div className="profile-stats">
              <div><b>{w.n.toLocaleString()}</b><span>times in the New Testament</span></div>
              <div><b>{w.r.length}</b><span>{w.r.length === 1 ? 'way' : 'different ways'} the BSB translates it</span></div>
              <div><b>{new Set(w.o.map((o) => o[0])).size}</b><span>books it appears in</span></div>
            </div>

            <section className="profile-sec">
              <h2>How the BSB translates it</h2>
              <p className="profile-sub">Tap a translation to see every place it’s used. Each opens the verse with the word selected.</p>
              <ul className="ws-renders">
                {w.r.map(([text, count], ri) => {
                  const places = w.o.filter((o) => o[4] === ri);
                  const isOpen = open === ri;
                  return (
                    <li key={text} id={`ws-r-${ri}`} className={isOpen ? 'open' : undefined}>
                      <button type="button" className="ws-r" aria-expanded={isOpen} onClick={() => { setOpen(isOpen ? null : ri); setMore(false); }}>
                        <span className="ws-t"><i className={`ws-sw ${color(ri)}`} aria-hidden="true" />“{text}”</span>
                        <span className="ws-bar"><i className={ri < TOP ? color(ri) : undefined} style={{ width: `${(100 * count) / w.r[0][1]}%` }} /></span>
                        <span className="ws-n">{count}</span>
                      </button>
                      {isOpen && (
                        <div className="ws-places">
                          {(more ? places : places.slice(0, SHOW)).map(([b, c, v, gi]) => {
                            const book = bookOf(b);
                            return (
                              <button key={`${b}-${c}-${v}-${gi}`} type="button" onClick={() => onOpen(book.slug, c, v, gi)}>
                                {book.chapters === 1 ? `${book.name} ${v}` : `${book.name} ${c}:${v}`}
                              </button>
                            );
                          })}
                          {!more && places.length > SHOW && <button type="button" className="ws-more" onClick={() => setMore(true)}>Show all {places.length}</button>}
                        </div>
                      )}
                    </li>
                  );
                })}
                {(() => {
                  const places = w.o.filter((o) => o[4] === -1);
                  if (!places.length) return null;
                  const isOpen = open === -1;
                  return (
                    <li id="ws-r--1" className={`ws-loose${isOpen ? ' open' : ''}`}>
                      <button type="button" className="ws-r" aria-expanded={isOpen} onClick={() => { setOpen(isOpen ? null : -1); setMore(false); }}>
                        <span className="ws-t"><i className="ws-sw ws-cx" aria-hidden="true" />Not translated word for word</span>
                        <span className="ws-note">The BSB rephrases the sentence, or leaves the word implied</span>
                        <span className="ws-n">{places.length}</span>
                      </button>
                      {isOpen && (
                        <div className="ws-places">
                          {(more ? places : places.slice(0, SHOW)).map(([b, c, v, gi]) => {
                            const book = bookOf(b);
                            return (
                              <button key={`${b}-${c}-${v}-${gi}`} type="button" onClick={() => onOpen(book.slug, c, v, gi)}>
                                {book.chapters === 1 ? `${book.name} ${v}` : `${book.name} ${c}:${v}`}
                              </button>
                            );
                          })}
                          {!more && places.length > SHOW && <button type="button" className="ws-more" onClick={() => setMore(true)}>Show all {places.length}</button>}
                        </div>
                      )}
                    </li>
                  );
                })()}
              </ul>
            </section>

            <section className="profile-sec">
              <h2>Where it appears, and how each book is translated</h2>
              <p className="profile-sub">Each bar is split by translation, in the colors above, so you can see whether one writer’s word becomes different English from another’s. Tap a book for its verses.</p>
              <WhereItAppears w={w} openBook={openBook} setOpenBook={setOpenBook} onOpen={onOpen} />
            </section>
          </>
        )}
      </main>
    </div>
  );
}

function WhereItAppears({ w, openBook, setOpenBook, onOpen }) {
  const perBook = ORDER.map((slug, bi) => w.o.filter((o) => o[0] === bi));
  const max = Math.max(...perBook.map((x) => x.length));
  return GROUPS.map((g) => {
    const rows = ORDER.map((slug, bi) => ({ slug, bi, places: perBook[bi] })).filter((r) => r.places.length && kindOf(r.slug) === g);
    if (!rows.length) return null;
    return (
      <div key={g} className="ws-group">
        <h3>{KINDS[g]}</h3>
        <ul className="ws-books">
          {rows.map(({ slug, bi, places }) => {
            const counts = new Map();
            places.forEach((o) => counts.set(o[4], (counts.get(o[4]) ?? 0) + 1));
            const parts = [...counts.entries()].sort((a, z) => (a[0] < 0) - (z[0] < 0) || a[0] - z[0]);
            const isOpen = openBook === bi;
            const book = bookOf(bi);
            return (
              <li key={slug} className={isOpen ? 'open' : undefined}>
                <button type="button" className="ws-bkrow" aria-expanded={isOpen} onClick={() => setOpenBook(isOpen ? null : bi)}>
                  <span className="ws-bk">{book.name}</span>
                  <span className="ws-stack" style={{ width: `${(100 * places.length) / max}%` }}>
                    {parts.filter(([ri]) => ri >= 0 && ri < TOP).map(([ri, k]) => <i key={ri} className={color(ri)} style={{ flexGrow: k }} title={`${label(w, ri)} ${k}×`} />)}
                    {(() => {
                      const rest = parts.filter(([ri]) => ri < 0 || ri >= TOP).reduce((t, [, k]) => t + k, 0);
                      return rest > 0 && <i className="ws-cx" style={{ flexGrow: rest }} title={`Other translations ${rest}×`} />;
                    })()}
                  </span>
                  <span className="ws-n">{places.length}</span>
                </button>
                {isOpen && (
                  <div className="ws-bkopen">
                    {parts.map(([ri, k]) => (
                      <div key={ri} className="ws-bkr">
                        <span className="ws-bkr-t"><i className={`ws-sw ${color(ri)}`} aria-hidden="true" />{label(w, ri)} <small>{k}</small></span>
                        <div className="ws-places">
                          {places.filter((o) => o[4] === ri).map(([, c, v, gi]) => (
                            <button key={`${c}-${v}-${gi}`} type="button" onClick={() => onOpen(book.slug, c, v, gi)}>
                              {book.chapters === 1 ? `${v}` : `${c}:${v}`}
                            </button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    );
  });
}
