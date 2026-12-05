import { useState } from 'react';
import { useJson } from '../hooks/useData.js';
import { BOOKS } from '../data/books.js';
import { pronounce } from '../lib/pronounce.js';

// The books in word-study data order (pipeline/wordstudy.py): canonical.
const ORDER = ['matthew', 'mark', 'luke', 'john', 'acts', 'romans', '1-corinthians', '2-corinthians', 'galatians', 'ephesians',
  'philippians', 'colossians', '1-thessalonians', '2-thessalonians', '1-timothy', '2-timothy', 'titus', 'philemon',
  'hebrews', 'james', '1-peter', '2-peter', '1-john', '2-john', '3-john', 'jude', 'revelation'];
const bookOf = (i) => BOOKS.find((b) => b.slug === ORDER[i]);
const SHOW = 60;

// Every place a Greek word appears, and every way the BSB translates it. Each place opens the
// verse with the word selected. It sits on the same tinted sheet as the timeline, with a × back.
export default function WordStudy({ n, onOpen, back }) {
  const file = useJson(`words/w-${String(Math.floor(Number(n) / 100)).padStart(2, '0')}.json`);
  const lexicon = useJson('lexicon.json');
  const w = file.data?.[n];
  const gloss = lexicon.data?.[n];
  const [open, setOpen] = useState(null); // which rendering's places are showing
  const [more, setMore] = useState(false);

  return (
    <div className="books-sheet">
      <main className="books wordstudy">
        <header className="books-head">
          <h1>
            {w ? <span lang="grc">{w.l}</span> : 'Word study'}
          </h1>
          <div className="books-actions">
            {back && <a className="close books-close" href={back.href} aria-label={`Close the word study and return to ${back.label}`} title={`Back to ${back.label}`}>×</a>}
          </div>
        </header>
        {file.error && <p className="failure">Couldn’t load this word. Check your connection and reload the page.</p>}
        {!file.data && !file.error && <p className="loading">Loading…</p>}
        {file.data && !w && <p className="books-sub">Strong’s G{n} doesn’t appear in the New Testament text here.</p>}
        {w && (
          <>
            <p className="ws-sub">
              <span>Say it <b>{pronounce(w.l)}</b></span>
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
                    <li key={text} className={isOpen ? 'open' : undefined}>
                      <button type="button" className="ws-r" aria-expanded={isOpen} onClick={() => { setOpen(isOpen ? null : ri); setMore(false); }}>
                        <span className="ws-t">“{text}”</span>
                        <span className="ws-bar"><i style={{ width: `${(100 * count) / w.r[0][1]}%` }} /></span>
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
              </ul>
            </section>

            <section className="profile-sec">
              <h2>Where it appears</h2>
              <ul className="ws-books">
                {ORDER.map((slug, bi) => {
                  const k = w.o.filter((o) => o[0] === bi).length;
                  if (!k) return null;
                  const max = Math.max(...ORDER.map((_, i) => w.o.filter((o) => o[0] === i).length));
                  return (
                    <li key={slug}>
                      <span className="ws-bk">{bookOf(bi).name}</span>
                      <span className="ws-bar"><i style={{ width: `${(100 * k) / max}%` }} /></span>
                      <span className="ws-n">{k}</span>
                    </li>
                  );
                })}
              </ul>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
