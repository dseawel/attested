import { useJsonMany } from '../hooks/useData.js';
import { ACCOUNTS, accountById } from '../data/accounts.js';
import { bookBySlug } from '../data/books.js';
import { refToUrl, studyUrl } from '../lib/reference.js';

const NAME = { matthew: 'Matthew', mark: 'Mark', luke: 'Luke', john: 'John', acts: 'Acts' };
const file = (slug, c) => `${slug}-${String(c).padStart(2, '0')}.json`;
const rangeLabel = ([c, f, t]) => `${c}:${f}${t > f ? `–${t}` : ''}`;
const colLabel = (col) => `${NAME[col.book]} ${col.ranges.map(rangeLabel).join(', ')}`;

// Conflicting accounts, side by side, with no commentary: the list, or one account in columns.
export default function SideBySide({ item, lang }) {
  const account = item ? accountById(item) : null;
  return (
    <>
      <h2 id="sbs-h">Side by side</h2>
      {account ? <Account account={account} lang={lang} /> : (
        <>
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

function Account({ account, lang }) {
  const files = [...new Set(account.cols.flatMap((c) => c.ranges.map(([ch]) => file(c.book, ch))))];
  const loaded = useJsonMany(files);
  const greek = lang === 'gr';
  const byFile = loaded.data ? Object.fromEntries(files.map((f, i) => [f, loaded.data[i]])) : null;
  return (
    <div className="sbs-account">
      <p className="sbs-back"><a href={studyUrl('side-by-side')}>← All accounts</a></p>
      <h3 className="sbs-title">{account.title}</h3>
      {loaded.error && <p className="failure">Couldn’t load the text. Check your connection and reload the page.</p>}
      {!byFile && !loaded.error && <p className="loading">Loading…</p>}
      {byFile && (
        <div className={`sbs-cols n${account.cols.length}`} lang={greek ? 'grc' : 'en'}>
          {account.cols.map((col) => (
            <article key={colLabel(col)} className="sbs-col">
              <h4>{colLabel(col)}</h4>
              {col.ranges.map(([c, f, t], i) => {
                const book = bookBySlug(col.book);
                const verses = byFile[file(col.book, c)].verses.filter((v) => v.v >= f && v.v <= t);
                return (
                  <p key={i} className={i > 0 ? 'sbs-gap' : undefined}>
                    {i > 0 && <span className="sbs-skip" aria-hidden="true">…</span>}
                    {verses.map((v) => (
                      <span key={v.v}>
                        <a className="vn" href={refToUrl({ tool: 'text', book, chapter: c, from: v.v, to: v.v })} title={`Open ${NAME[col.book]} ${c}:${v.v} with its evidence`}>{col.ranges.length > 1 || c !== col.ranges[0][0] ? `${c}:${v.v}` : v.v}</a>
                        {greek ? v.words.map((w) => w.g).join(' ') : (v.chunks ?? []).map((x) => `${x.pre ?? ''}${x.t}${x.p ?? ''}`).join(' ')}{' '}
                      </span>
                    ))}
                  </p>
                );
              })}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
