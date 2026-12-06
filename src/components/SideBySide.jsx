import { useJsonMany } from '../hooks/useData.js';
import { ACCOUNTS, accountById } from '../data/accounts.js';
import { bookBySlug } from '../data/books.js';
import { useState } from 'react';
import { refToUrl, studyUrl } from '../lib/reference.js';
import { sharedCounts, wordMark } from '../lib/compare.js';
import ShareButton from './ShareButton.jsx';
import { shareUrl } from '../lib/share.js';
import ItemHead from './ItemHead.jsx';

const NAME = { matthew: 'Matthew', mark: 'Mark', luke: 'Luke', john: 'John', acts: 'Acts' };
const file = (slug, c) => `${slug}-${String(c).padStart(2, '0')}.json`;
const rangeLabel = ([c, f, t]) => `${c}:${f}${t > f ? `–${t}` : ''}`;
const colLabel = (col) => `${NAME[col.book]} ${col.ranges.map(rangeLabel).join(', ')}`;

// Conflicting accounts, side by side, with no commentary: the list, or one account in columns.
export default function SideBySide({ item, lang, setLang }) {
  const account = item ? accountById(item) : null;
  return (
    <>
      {account ? (
        <>
          <ItemHead id="sbs-h" label="Side by side" listHref={studyUrl('side-by-side')} allLabel="All accounts" title={account.title} current={account.id}
            items={ACCOUNTS.map((a) => ({ id: a.id, title: a.title, href: studyUrl('side-by-side', a.id) }))}
            share={<ShareButton
              label={`Share ${account.title}, side by side`}
              get={() => ({
                title: `${account.title}, side by side · Attested`,
                text: `${account.title}: ${account.cols.map(colLabel).join(', ')}, side by side with no commentary:`,
                url: shareUrl({ tool: 'study', section: 'side-by-side', item: account.id }),
              })}
            />} />
          <p className="sbs-back"><a href={studyUrl('side-by-side')}>← All accounts</a></p>
          <Account account={account} lang={lang} setLang={setLang} />
        </>
      ) : (
        <>
          <h2 id="sbs-h">Side by side</h2>
          <p className="books-sub">Accounts of the same event, in columns, with nothing added. Read them and see what you notice.</p>
          <ul className="sbs-list">
            {ACCOUNTS.map((a) => (
              <li key={a.id}>
                <a href={studyUrl('side-by-side', a.id)}>
                  <span className="sbs-t">{a.title}</span>
                  <span className="sbs-r">{a.cols.map((c) => c.label ?? NAME[c.book]).join(' · ')}</span>
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
    </>
  );
}

function Account({ account, lang, setLang }) {
  const files = [...new Set(account.cols.flatMap((c) => c.ranges.map(([ch]) => file(c.book, ch))))];
  const loaded = useJsonMany(files);
  const greek = lang === 'gr';
  const [mode, setMode] = useState(null); // null, 'shared' or 'only'
  const byFile = loaded.data ? Object.fromEntries(files.map((f, i) => [f, loaded.data[i]])) : null;
  // Each column's verses, range by range.
  const cols = byFile && account.cols.map((col) => col.ranges.map(([c, f, t]) => ({ c, verses: byFile[file(col.book, c)].verses.filter((v) => v.v >= f && v.v <= t && !v.omitted) }))); // (a verse the BSB leaves out, like Mark 15:28, has no text to show)
  const n = account.cols.length;
  const count = cols && sharedCounts(cols.map((rs) => rs.flatMap((r) => r.verses)));
  // An English phrase takes the strongest mark of the Greek words behind it.
  const chunkMark = (v, x) => {
    const marks = (x.g ?? (x.m != null ? [x.m] : [])).map((gi) => v.words[gi] && wordMark(v.words[gi], count, n));
    return marks.includes(mode) ? mode : '';
  };
  return (
    <div className="sbs-account">
      {loaded.error && <p className="failure">Couldn’t load the text. Check your connection and reload the page.</p>}
      {!byFile && !loaded.error && <p className="loading">Loading…</p>}
      {byFile && (
        <>
          <div className="sbs-tools">
            {setLang && (
              <div className="seg sbs-lang" role="group" aria-label="Reading language">
                <button type="button" aria-pressed={!greek} onClick={() => setLang('en')}>English</button>
                <button type="button" aria-pressed={greek} onClick={() => setLang('gr')} lang="grc">Ἑλληνικά</button>
              </div>
            )}
            <div className="seg" role="group" aria-label="Highlight">
              <button type="button" aria-pressed={!mode} onClick={() => setMode(null)}>No highlights</button>
              <button type="button" aria-pressed={mode === 'shared'} onClick={() => setMode('shared')}>{n > 2 ? 'What all share' : 'What both share'}</button>
              <button type="button" aria-pressed={mode === 'only'} onClick={() => setMode('only')}>Only in one</button>
            </div>
            {mode && (
              <p className="sbs-key">
                {mode === 'shared'
                  ? <><i className="sbs-shared" />Words every account uses</>
                  : <><i className="sbs-only" />Words no other account uses</>}
                <span className="sbs-caveat">Compared in Greek, by dictionary word, leaving out little words like “the” and “and”. A different word for the same thing counts as different.</span>
              </p>
            )}
          </div>
          <div className={`sbs-cols n${n}`} lang={greek ? 'grc' : 'en'}>
            {account.cols.map((col, ci) => (
              <article key={colLabel(col)} className="sbs-col">
                <h3>{colLabel(col)}</h3>
                {cols[ci].map(({ c, verses }, i) => {
                  const book = bookBySlug(col.book);
                  return (
                    <p key={i} className={i > 0 ? 'sbs-gap' : undefined}>
                      {i > 0 && <span className="sbs-skip" aria-hidden="true">…</span>}
                      {verses.map((v) => (
                        <span key={v.v}>
                          <a className="vn" href={refToUrl({ tool: 'text', book, chapter: c, from: v.v, to: v.v })} title={`Open ${NAME[col.book]} ${c}:${v.v} with its evidence`}>{col.ranges.length > 1 || c !== col.ranges[0][0] ? `${c}:${v.v}` : v.v}</a>
                          {greek
                            ? v.words.map((w, wi) => {
                              const m = mode && wordMark(w, count, n) === mode ? mode : '';
                              return <span key={wi}>{wi > 0 && ' '}{m ? <mark className={`sbs-${m}`}>{w.g}</mark> : w.g}</span>;
                            })
                            : (v.chunks ?? []).map((x, xi) => {
                              const m = mode ? chunkMark(v, x) : '';
                              return <span key={xi}>{xi > 0 && ' '}{x.pre ?? ''}{m ? <mark className={`sbs-${m}`}>{x.t}</mark> : x.t}{x.p ?? ''}</span>;
                            })}{' '}
                        </span>
                      ))}
                    </p>
                  );
                })}
              </article>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
