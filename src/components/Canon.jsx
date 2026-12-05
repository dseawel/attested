import { useState } from 'react';
import { bookBySlug } from '../data/books.js';
import { LISTS, GROUPS, DEBATED } from '../data/canon.js';
import { refToUrl } from '../lib/reference.js';
import BookLink from './BookLink.jsx';

const MARK = {
  Y: ['✓', 'included'], D: ['?', 'disputed or doubted'], N: ['✕', 'rejected, or not for church reading'],
  P: ['(✓)', 'probably, in lines now lost'], L: ['…', 'lost: the manuscript is damaged here'], '': ['', 'not listed'],
};

// Which early lists and Bibles included which books. Tap a cell for what the source says.
export default function Canon() {
  const [pick, setPick] = useState(null); // { list, row, status, note }
  return (
    <>
      <h2 id="canon-h">The canon</h2>
      <p className="books-sub">
        Which early lists and Bibles included which books. The four Gospels and Paul’s main letters were settled early; the
        edges stayed open for about 250 years, and the earliest complete Bibles weren’t quite our 27. Tap a mark to see what the source says.
      </p>
      <div className="cn-legend">
        {['Y', 'D', 'N', 'P', 'L'].map((k) => <span key={k}><i className={`cn-m s-${k}`}>{MARK[k][0]}</i> {MARK[k][1]}</span>)}
      </div>
      <div className="cn-wrap" role="region" aria-label="Canon lists, scrollable" tabIndex={0}>
        <table className="cn-table">
          <thead>
            <tr>
              <th className="cn-book" scope="col"><span className="sr-only">Book</span></th>
              {LISTS.map((l) => (
                <th key={l.id} scope="col" title={l.about}>
                  <button type="button" className="cn-head" onClick={() => setPick({ list: l, row: null, status: null, note: l.about })}>
                    <span>{l.name}</span><small>{l.date}</small>
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          {GROUPS.map((g) => (
            <tbody key={g.title}>
              <tr className="cn-group"><th colSpan={LISTS.length + 1} scope="rowgroup">{g.title}</th></tr>
              {g.rows.map((r) => (
                <tr key={r.name}>
                  <th scope="row" className="cn-book">
                    {r.book ? <a href={refToUrl({ tool: 'text', book: bookBySlug(r.book), chapter: 1 })}>{r.name}</a> : <span className="cn-extra">{r.name}</span>}
                  </th>
                  {LISTS.map((l) => {
                    const st = r.cells[l.id];
                    const note = r.notes?.[l.id];
                    const on = pick?.list.id === l.id && pick?.row?.name === r.name;
                    return (
                      <td key={l.id} className={`${note ? 'has-note' : ''}${on ? ' on' : ''}`}>
                        <button type="button" className={`cn-m s-${st || 'none'}`} title={`${l.name} (${l.date}): ${r.name}, ${MARK[st][1]}${note ? `. ${note}` : ''}`}
                          aria-label={`${l.name}, ${r.name}: ${MARK[st][1]}`} onClick={() => setPick({ list: l, row: r, status: st, note })}>
                          {MARK[st][0]}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          ))}
        </table>
      </div>
      <p className="cn-note" aria-live="polite">
        {pick ? (
          pick.row
            ? <><b>{pick.list.name}</b> ({pick.list.date}) on <b>{pick.row.name}</b>: {MARK[pick.status][1]}.{pick.note && <> {pick.note}</>}</>
            : <><b>{pick.list.name}</b> ({pick.list.date}). {pick.note}</>
        ) : 'Tap any mark or list name for details.'}
      </p>

      <h3 className="cn-h3">The books debated longest</h3>
      <div className="cn-debated">
        {DEBATED.map((d) => {
          const [book, c, f, t] = d.ref;
          const b = bookBySlug(book);
          return (
            <article key={d.name}>
              <h4>{d.name}</h4>
              <p>{d.text} <a href={refToUrl({ tool: 'text', book: b, chapter: c, from: f, to: t })}>{b.name} {c}:{f}{t > f ? `–${t}` : ''}</a></p>
            </article>
          );
        })}
      </div>
      <p className="au-src">Summarized from the lists themselves, as given in standard references (Bruce Metzger, <BookLink id="metzger-canon">The Canon of the New Testament</BookLink>; Lee McDonald, <BookLink id="mcdonald">The Formation of the Biblical Canon</BookLink>). Dates for several lists are debated.</p>
    </>
  );
}
