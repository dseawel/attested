import { useJsonMany } from '../hooks/useData.js';
import { bookBySlug } from '../data/books.js';
import { EDITS } from '../data/edits.js';
import { refToUrl } from '../lib/reference.js';

const BOOK = { mk: 'mark', mt: 'matthew', lk: 'luke' };
const NAME = { mk: 'Mark', mt: 'Matthew', lk: 'Luke' };
const file = (w, c) => `${BOOK[w]}-${String(c).padStart(2, '0')}.json`;
const label = ([c, f, t]) => `${c}:${f}${t > f ? `–${t}` : ''}`;
const inSpan = (span, c, v) => span && (c > span[0] || (c === span[0] && v >= span[1])) && (c < span[2] || (c === span[2] && v <= span[3]));

// The BSB text of a verse range, with the given phrases marked.
function Passage({ w, range, chapter, hi, tone }) {
  const [, f, t] = range;
  const text = (chapter?.verses ?? []).filter((v) => v.v >= f && v.v <= t)
    .map((v) => (v.chunks ?? []).map((x) => `${x.pre ?? ''}${x.t}${x.p ?? ''}`).join(' ')).join(' ');
  // Split the text around each phrase to mark.
  let parts = [text];
  hi.forEach((h) => {
    parts = parts.flatMap((p) => (typeof p !== 'string' ? [p] : p.split(h).flatMap((s, i) => (i ? [{ h }, s] : [s]))));
  });
  const book = bookBySlug(BOOK[w]);
  return (
    <div className={`te-side ${tone}`}>
      <a className="te-ref" href={refToUrl({ tool: 'text', book, chapter: range[0], from: f, to: t })}>{NAME[w]} {label(range)}</a>
      <p>{parts.map((p, i) => (typeof p === 'string' ? p : <mark key={i}>{p.h}</mark>))}</p>
    </div>
  );
}

// The most revealing places where a later Gospel rewrites Mark, each beside Mark's own words.
export default function TellingEdits({ writer, index }) {
  const edits = EDITS[writer] ?? [];
  const files = [...new Set(edits.flatMap((e) => [file('mk', e.mk[0]), file(writer, e.w[0])]))];
  const loaded = useJsonMany(files);
  const byFile = loaded.data ? Object.fromEntries(files.map((f, i) => [f, loaded.data[i]])) : null;
  if (!edits.length) return null;
  // The Gospel Parallels passage where both verses sit, to compare word by word.
  const passageOf = (e) => index?.passages.find((p) => inSpan(p.span?.mk, e.mk[0], e.mk[1]) && inSpan(p.span?.[writer], e.w[0], e.w[1]))?.n;
  return (
    <section className="profile-sec telling">
      <h2>Telling edits</h2>
      <p className="profile-sub">Places where the author(s) of the Gospel of {NAME[writer]} changed Mark’s wording in ways that show what they cared about. Mark’s words come first.</p>
      {loaded.error && <p className="failure">Couldn’t load the text. Check your connection and reload the page.</p>}
      {byFile && (
        <ol className="te-list">
          {edits.map((e) => {
            const n = passageOf(e);
            return (
              <li key={e.id} className="te">
                <h3>{e.title}</h3>
                <div className="te-pair">
                  <Passage w="mk" range={e.mk} chapter={byFile[file('mk', e.mk[0])]} hi={e.mkHi} tone="from" />
                  <Passage w={writer} range={e.w} chapter={byFile[file(writer, e.w[0])]} hi={e.wHi} tone="to" />
                </div>
                <p className="te-note">
                  {e.note}
                  {n && <> <a href={refToUrl({ tool: 'parallels', passage: n, writer })}>Compare word by word →</a></>}
                </p>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}
