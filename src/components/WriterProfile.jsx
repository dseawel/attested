import { useJson } from '../hooks/useData.js';
import { useScrolledPast } from '../hooks/useScrolledPast.js';
import { bookBySlug } from '../data/books.js';
import { WRITERS, WRITERS_SOURCE, writersNames } from '../data/writers.js';
import { profileUrl, refToUrl } from '../lib/reference.js';
import TellingEdits from './TellingEdits.jsx';
import ShareButton from './ShareButton.jsx';
import { shareUrl } from '../lib/share.js';

const BOOK = { mk: 'mark', mt: 'matthew', lk: 'luke' };
const NAME = { mk: 'Mark', mt: 'Matthew', lk: 'Luke' };

// "6:45–8:26" or "1:18–25" in a Gospel -> a link into the reader, opening on that verse.
function textUrl(w, ref) {
  const m = ref.match(/^(\d+):(\d+)(?:–(?:(\d+):)?(\d+))?$/);
  if (!m) return null;
  const chapter = Number(m[1]), from = Number(m[2]);
  const to = m[4] && !m[3] ? Number(m[4]) : from;
  return refToUrl({ tool: 'text', book: bookBySlug(BOOK[w]), chapter, from, to });
}
function Ref({ w, r, children }) {
  const href = textUrl(w, r);
  const label = children ?? `${NAME[w]} ${r}`;
  return href ? <a href={href}>{label}</a> : <>{label}</>;
}

// A Gospel, read from what its author(s) did with their sources: what they kept of Mark, what they
// left out, what they added, and how they reworded what they kept. (The Gospels are anonymous;
// "Luke" names the book, not a known person.) `back`: { href, label } of the passage
// you came from; the × returns there.
export default function WriterProfile({ writer, index, back }) {
  const data = useJson('parallels/profiles.json');
  const stuck = useScrolledPast(40);
  const info = WRITERS[writer];
  const p = data.data?.[writer];
  const titleOf = (n) => index?.passages.find((x) => x.n === n)?.title;
  const him = NAME[writer];

  return (
    <main id="main" className="books profile">
      <header className={`books-head${stuck ? ' stuck' : ''}`}>
        <h1>Author’s choices</h1>
        <div className="books-actions">
          <div className="seg" role="group" aria-label="Gospel">
            {['mk', 'mt', 'lk'].map((w) => (
              <a key={w} href={profileUrl(w)} aria-current={w === writer ? 'page' : undefined} className="seg-link">{NAME[w]}</a>
            ))}
          </div>
          <ShareButton
            label={`Share the author’s choices in ${NAME[writer]}`}
            get={() => ({
              title: `How the Gospel of ${NAME[writer]} changes Mark · Attested`,
              text: writer === 'mk'
                ? 'Mark, the first Gospel: what Matthew and Luke kept, cut and changed, word by word in the Greek:'
                : `What the author(s) of the Gospel of ${NAME[writer]} kept, cut and rewrote from Mark, word by word in the Greek:`,
              url: shareUrl({ tool: 'parallels', profile: writer }),
            })}
          />
          {back && <a className="close books-close" href={back.href} aria-label={`Close the author’s choices and return to ${back.label}`} title={`Back to ${back.label}`}>×</a>}
        </div>
      </header>

      <p className="profile-lede">{info.lede}</p>
      <ul className="profile-points">
        {info.points.map((pt) => (
          <li key={pt.text}>
            {pt.text}{' '}
            <span className="profile-refs">{pt.refs.map(([w, r], i) => <span key={r}>{i > 0 && ' · '}<Ref w={w} r={r} /></span>)}</span>
          </li>
        ))}
      </ul>
      <p className="profile-note">{writersNames(him)} {WRITERS_SOURCE}</p>

      {writer !== 'mk' && <TellingEdits writer={writer} index={index} />}

      {data.error && <p className="failure">Couldn’t load the measurements. Check your connection and reload the page.</p>}
      {!data.data && !data.error && <p className="loading">Measuring…</p>}
      {p && writer !== 'mk' && <Measured w={writer} p={p} titleOf={titleOf} />}
      {data.data && writer === 'mk' && <MarkMeasured p={data.data.mk} both={data.data} />}

      <section className="profile-sec profile-method">
        <h2>How this is measured</h2>
        <p>
          Gospel Parallels lines the Gospels up word by word. These numbers count the Greek words each Gospel actually reproduces
          from Mark, section by section (the BSB’s headings), rather than trusting which stories a synopsis pairs together.
          A section counts as left out when under {Math.round((data.data?.thresholds.partly ?? 0.1) * 100)}% of its words appear,
          and as a Gospel’s own when at least {Math.round((data.data?.thresholds.own ?? 0.8) * 100)}% of its words have no parallel at all.
          Word habits compare each Gospel with Mark in the stories they share, weighted so that rare and very common words don’t dominate.
          It assumes, as most scholars do, that the authors of Matthew and Luke both used Mark.
        </p>
      </section>
    </main>
  );
}

function Measured({ w, p, titleOf }) {
  const him = NAME[w];
  const other = w === 'mt' ? 'lk' : 'mt';
  return (
    <>
      <div className="profile-stats">
        <div><b>{Math.round(p.keepsOfMark * 100)}%</b><span>of Mark’s wording kept, in the stories {him} retells</span></div>
        <div><b>{p.own.length}</b><span>sections found only in {him}</span></div>
        <div><b>{p.leftOut.length}</b><span>of Mark’s sections left out</span></div>
      </div>

      <section className="profile-sec">
        <h2>What the author(s) added</h2>
        <p className="profile-sub">Sections found only in the Gospel of {him}. Where another Gospel tells a different version, it’s noted.</p>
        <ul className="profile-list">
          {p.own.map((x) => (
            <li key={x.ref}>
              <Ref w={w} r={x.ref}>{x.title || `${him} ${x.ref}`}</Ref> <span className="pl-ref">{x.ref}</span>
              {x.versions && <span className="pl-note"> · a different version in {x.versions.map((v, i) => <span key={v.ref}>{i > 0 && ', '}<Ref w={v.w} r={v.ref} /></span>)}</span>}
            </li>
          ))}
        </ul>
        {p.sharedWithOther.length > 0 && (
          <>
            <h3>Shared with {NAME[other]}, but not in Mark</h3>
            <p className="profile-sub">Sayings and stories {him} and {NAME[other]} have in common and Mark lacks. Many scholars trace them to a lost collection of Jesus’ sayings that both authors used, called Q.</p>
            <ul className="profile-list">
              {p.sharedWithOther.map((x) => (
                <li key={x.ref}><Ref w={w} r={x.ref}>{x.title || `${him} ${x.ref}`}</Ref> <span className="pl-ref">{x.ref}</span>
                  {x.other && <span className="pl-note"> · <Ref w={other} r={x.other} /></span>}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="profile-sec">
        <h2>What the author(s) left out of Mark</h2>
        <p className="profile-sub">Mark’s sections the author(s) of the Gospel of {him} don’t reproduce.</p>
        <ul className="profile-list">
          {p.leftOut.map((x) => (
            <li key={x.ref}><Ref w="mk" r={x.ref}>{x.title}</Ref> <span className="pl-ref">Mark {x.ref}</span>
              {x.at && <span className="pl-note"> · a few words reappear at {x.at.map((r, i) => <span key={r}>{i > 0 && ', '}<Ref w={w} r={r} /></span>)}</span>}</li>
          ))}
        </ul>
        {p.partly.length > 0 && (
          <>
            <h3>Kept only in part</h3>
            <p className="profile-sub">A little of these is kept (10–20% of the wording), often moved or rewritten.</p>
            <ul className="profile-list">
              {p.partly.map((x) => (
                <li key={x.ref}><Ref w="mk" r={x.ref}>{x.title}</Ref> <span className="pl-ref">Mark {x.ref} · {Math.round(x.share * 100)}%</span>
                  {x.at && <span className="pl-note"> · at {x.at.slice(0, 3).map((r, i) => <span key={r}>{i > 0 && ', '}<Ref w={w} r={r} /></span>)}{x.at.length > 3 && '…'}</span>}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="profile-sec">
        <h2>How the author(s) reword Mark</h2>
        <p className="profile-sub">In the stories they share: words the Gospel of {him} uses far more than Mark, and far less. Counts are Mark → {him}.</p>
        <div className="profile-words">
          <WordList title={`More in ${him}`} items={p.words.adds} him={him} w={w} titleOf={titleOf} />
          <WordList title={`Less in ${him}`} items={p.words.cuts} him={him} w={w} titleOf={titleOf} />
        </div>
        {p.words.style.length > 0 && (
          <p className="profile-style">
            <b>Style:</b> {p.words.style.map((x, i) => (
              <span key={x.s}>{i > 0 && ' · '}<span lang="grc">{x.l}</span> “{x.gloss}” {x.mk} → {x.w}</span>
            ))}
          </p>
        )}
      </section>
    </>
  );
}

function WordList({ title, items, w, titleOf }) {
  return (
    <div>
      <h3>{title}</h3>
      <ul className="word-list">
        {items.map((x) => (
          <li key={x.s}>
            <span className="wl-g" lang="grc">{x.l}</span>
            <span className="wl-e">{x.gloss}</span>
            <span className="wl-n">{x.mk} → {x.w}</span>
            {x.eg?.[0] && <a className="wl-eg" href={refToUrl({ tool: 'parallels', passage: x.eg[0], writer: w })} title={`See it in “${titleOf(x.eg[0]) ?? 'a shared passage'}”`}>see</a>}
          </li>
        ))}
      </ul>
    </div>
  );
}

function MarkMeasured({ p, both }) {
  return (
    <>
      <div className="profile-stats">
        <div><b>{Math.round(both.mt.keepsOfMark * 100)}%</b><span>of Mark’s wording kept by the Gospel of Matthew</span></div>
        <div><b>{Math.round(both.lk.keepsOfMark * 100)}%</b><span>kept by the Gospel of Luke</span></div>
        <div><b>{p.alone.length}</b><span>sections neither later Gospel keeps</span></div>
      </div>
      <section className="profile-sec">
        <h2>Only in Mark</h2>
        <p className="profile-sub">Sections the authors of both Matthew and Luke leave out.</p>
        <ul className="profile-list">
          {p.alone.map((x) => <li key={x.ref}><Ref w="mk" r={x.ref}>{x.title}</Ref> <span className="pl-ref">{x.ref}</span></li>)}
        </ul>
      </section>
      <section className="profile-sec">
        <h2>What both later Gospels smooth away</h2>
        <p className="profile-sub">Words Matthew and Luke both use far less than Mark, in the stories they retell.</p>
        <ul className="word-list three">
          {p.cutByBoth.map((x) => {
            const lk = [...both.lk.words.cuts, ...both.lk.words.style].find((y) => y.s === x.s);
            return (
              <li key={x.s}>
                <span className="wl-g" lang="grc">{x.l}</span>
                <span className="wl-e">{x.gloss}</span>
                <span className="wl-n">Mark {x.mk} → Matthew {x.w}{lk && ` · Mark ${lk.mk} → Luke ${lk.w}`}</span>
              </li>
            );
          })}
        </ul>
      </section>
      <section className="profile-sec">
        <h2>The endings added later</h2>
        <p className="profile-sub">
          Mark 16:9–20 isn’t in the earliest manuscripts, Sinaiticus and Vaticanus among them, and neither Matthew nor Luke shows any
          sign of it. Most scholars think the Gospel ended at <Ref w="mk" r="16:8">16:8</Ref>, and later scribes added endings.
        </p>
        <ul className="profile-list">
          {p.longerEnding.map((x) => <li key={x.ref}><Ref w="mk" r={x.ref}>{x.title}</Ref> <span className="pl-ref">{x.ref}</span></li>)}
        </ul>
      </section>
    </>
  );
}
