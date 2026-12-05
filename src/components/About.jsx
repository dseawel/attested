import { useEffect } from 'react';
import { refToUrl } from '../lib/reference.js';
import { bookBySlug } from '../data/books.js';
import { SUGGEST_URL } from '../config.js';
import Timeline from './Timeline.jsx';
import { useChapter } from '../hooks/useData.js';
import { EDITION_GROUPS, STATUS, statusFor } from '../lib/evidence.js';
import { FURTHER_READING, GOSPEL_DATES } from '../data/scholarship.js';

// The explainer: what Attested shows, how to read it, and where everything comes from.
export default function About({ catalog, book = bookBySlug('mark'), anchor, scroller }) {
  useEffect(() => {
    const el = anchor && anchor !== 'about' ? document.getElementById(anchor) : null;
    if (el) el.scrollIntoView({ block: 'start' });
    else if (scroller?.current) scroller.current.scrollTop = 0;
  }, [anchor, scroller]);

  return (
    <main className="about">
      <header className="about-head">
        <h1>Reading the evidence</h1>
        <p className="lede">
          Attested shows, word by word, how confident we can be that the Greek behind an English Bible is what the author
          wrote. It does this by checking every word against the earliest surviving manuscripts.
        </p>
      </header>

      <section id="about-example">
        <h2>One example</h2>
        <Example />
      </section>

      <section id="about-reading">
        <h2>How to read it</h2>
        <ul className="legend">
          <li><span className="u b-likely">dotted gray</span> 70–89: likely original; a few manuscripts differ.</li>
          <li><span className="u b-contested">amber</span> 50–69: contested; the manuscripts are divided.</li>
          <li><span className="u b-doubtful">red</span> under 50: doubtful; most early manuscripts read something else.</li>
          <li>No underline: 90 or above. Most words in Mark are read the same way by every early manuscript that survives.</li>
        </ul>
        <p>Every word is shaded by how well the early manuscripts support it, and each chapter opens with its confidence strip and the manuscript timeline.</p>
        <p>Hover over a word to see its Greek. Select it to open the evidence: each manuscript’s reading, oldest first, written in capitals as the scribe wrote it. Sacred names such as ΘΥ (God) carry the scribes’ overline.</p>
        <p>Switch to <b lang="grc">Ἑλληνικά</b> to read the Greek itself. Hovering a Greek word shows its English, and “Show English under each word” turns the page into an interlinear. The Greek has no punctuation here, and neither did the earliest manuscripts.</p>
        <dl className="statuses">
          {Object.entries(STATUS).map(([k, s]) => (
            <div key={k}><dt><span className={`st ${s.tone}`}>{s.label}</span></dt><dd>{STATUS_HELP[k]}</dd></div>
          ))}
        </dl>
      </section>

      <section id="about-bsb">
        <h2>Why the Berean Standard Bible</h2>
        <p>Both tools show the English of the <a href="https://berean.bible" target="_blank" rel="noopener">Berean Standard Bible</a> (BSB), a modern English translation.</p>
        <p>It is in the public domain, so the whole text can be shown freely. It is published with a word-by-word alignment to the Greek, which is what makes hovering over an English word possible. And it is a modern, readable translation.</p>
        <p className="callout">
          <b>The score is about the Greek, not the English.</b> It measures how confident we can be that a Greek word is what the
          author wrote. Whether the BSB translates that word well is a separate question that Attested does not try to answer.
        </p>
      </section>

      <section id="about-manuscripts">
        <h2>The manuscripts</h2>
        <p>
          Attested uses every early Greek witness in the Center for New Testament Restoration’s open transcriptions: manuscripts,
          amulets and other fragments, and quotations in early Christian writers. For {book.name} that is {catalog.witnesses.length} witnesses,
          shown below with the dates the CNTR gives them.
        </p>
        <Timeline catalog={catalog} book={book} />
        <p className="small">Manuscript dates are estimates, mostly from handwriting, so they are shown as ranges. Hundreds of later copies exist and are not included yet.</p>
      </section>

      <section id="about-score">
        <h2>How the score is calculated</h2>
        <p>Each witness that preserves the spot gets a weight. Older is heavier: weight = (600 − date) ÷ 400, kept between 0.25 and 1. Amulets, fragments and quotations in early writers count half, because they often quote loosely. Words lost to damage are left out, not counted against the word.</p>
        <p>The score is the weighted share of witnesses that read the word. Spelling differences and changes in word order still count as agreement; a different grammatical form counts half.</p>
        <WorkedExample catalog={catalog} />
        <p className="small">What the score does not do yet: it doesn’t account for manuscripts that copy from one another, and it ignores internal evidence such as scribes’ habits. Professional editions weigh both. The ending of Mark (16:9–20) is the clearest case where the scholarly verdict is stronger than the score.</p>
      </section>

      <section id="about-editions">
        <h2>The printed editions</h2>
        <p>Each word also shows whether four printed Greek New Testaments include it. They don’t affect the score, which comes only from the manuscripts. They fall into two traditions, and a variant is often a split between them.</p>
        {EDITION_GROUPS.map((g) => (
          <div key={g.key} className="ed-group">
            <h3>{g.label}</h3>
            <ul>{g.items.map((e) => <li key={e.id}><b>{e.short}</b>: {e.name}. {e.about}</li>)}</ul>
          </div>
        ))}
        <p className="small">The Nestle–Aland text used by most modern translations is copyrighted, so it isn’t shown. Westcott–Hort and the SR stand in for it reasonably well.</p>
      </section>

      <section id="about-dates">
        <h2>When the Gospels were written</h2>
        <div className="gospels">
          {GOSPEL_DATES.books.map((b) => (
            <div key={b.name} className="gospel"><b>{b.name}</b><span>{b.label}</span></div>
          ))}
        </div>
        <p className="small">
          Source: <a href={GOSPEL_DATES.url} target="_blank" rel="noopener">{GOSPEL_DATES.source} ↗</a>.
          These dates follow mainstream historical-critical scholarship; some traditional scholars date certain books earlier.
          Dates for the rest of the New Testament will come with those books.
        </p>
      </section>

      <section id="about-reading-list">
        <h2>Further reading</h2>
        {FURTHER_READING.map((g) => (
          <div key={g.group} className="reading">
            <h3>{g.group}</h3>
            <ul>
              {g.items.map((r) => (
                <li key={r.who + r.what}>
                  <b>{r.who}</b>, {r.url ? <a href={r.url} target="_blank" rel="noopener">{r.what} ↗</a> : <i>{r.what}</i>}
                  <span> {r.why}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section id="about-parallels">
        <h2>Gospel Parallels: how the Gospel writers used each other</h2>
        <p>Matthew, Mark and Luke share so much wording that scholars agree one or more of them copied from another. Gospel Parallels lets you sit at a Gospel writer’s desk: choose the Gospel you are writing and the order the three were written in, and your sources appear beside your text, with every word you took from them highlighted.</p>
        <ul>
          <li><b>Highlighted in a source’s color:</b> the identical Greek word, copied word for word.</li>
          <li><b>Dotted underline:</b> the same word in a different form, such as a changed tense or case. An adaptation.</li>
          <li><b>Unmarked:</b> the writer’s own words. In a source column, unmarked words are ones the writer left out.</li>
        </ul>
        <h3>How the overlap is found</h3>
        <p>The comparison is made in Greek, not English. For each passage, the Greek words of two Gospels are lined up in order, matching identical word forms first and then the same word in another form (by dictionary entry). Very common words such as “the,” “and” and “but” only count when they sit next to other copied words, so coincidences don’t inflate the figures. The results are then mapped onto the BSB English through its word-by-word alignment.</p>
        <h3>The order of writing</h3>
        <p>Most scholars think Mark wrote first. The most widely held view, the Two-Source Hypothesis, says Matthew and Luke each used Mark independently, plus a lost collection of sayings called Q. To see that view, choose Mark first, write Luke, and switch Matthew off as a source. Choosing Mark → Matthew → Luke with both sources on shows the Farrer hypothesis, argued by Mark Goodacre, in which Luke also knew Matthew. Other orders, such as the Griesbach hypothesis (Matthew → Luke → Mark), are there to explore too.</p>
        <p className="small">The comparison is computed, not hand-checked, and it only sees the order of words, so material that was moved around may show as the writer’s own. Shared wording shows a literary relationship, not by itself who copied whom. Titles use the BSB’s section headings where one begins.</p>
        <p className="small"><b>Credit.</b> The table of parallel passages is adapted from Burton H. Throckmorton Jr., <i>Gospel Parallels: A Comparison of the Synoptic Gospels</i>, 5th ed. (Nashville: Thomas Nelson, 1992), a classic synopsis first published in 1949. The English shown here is the BSB, not the NRSV used in that book, and the word-level comparison is our own, computed from the Greek.</p>
      </section>

      <section id="about-suggest">
        <h2>Suggest something</h2>
        <p>
          Spotted a mistake, a manuscript we should include, a scholar worth citing, or a feature you’d like?{' '}
          {SUGGEST_URL
            ? <a href={SUGGEST_URL} target="_blank" rel="noopener">Send a suggestion</a>
            : <span className="soon">The suggestion form is coming soon.</span>}
          {SUGGEST_URL && '. It takes a minute, and an email address is optional.'}
        </p>
      </section>

      <section id="about-sources">
        <h2>Sources, license and the name</h2>
        <ul>
          <li>English text, Greek alignment (used for both tools), headings and paragraphs: the <a href="https://berean.bible" target="_blank" rel="noopener">Berean Standard Bible</a>, public domain.</li>
          <li>Manuscript transcriptions and the Statistical Restoration: Alan Bunning, <a href="https://greekcntr.org" target="_blank" rel="noopener">Center for New Testament Restoration</a>, CC BY-SA 4.0. Attested’s collation data is shared under the same license.</li>
          <li>Meanings of manuscripts’ different words: glosses from STEPBible’s Translators Brief lexicon (TBESG), by Tyndale House Cambridge, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; word forms matched using CNTR’s Statistical Restoration.</li>
          <li>Audio: the Berean Standard Bible read by Bob Souer, from <a href="https://biblehub.com/downloads.htm">Bible Hub</a>; the narration is dedicated to the public domain. Verse timings are our own, computed from the recording.</li>
          <li>Parallel passages: adapted from Burton H. Throckmorton Jr., <i>Gospel Parallels</i>, 5th ed. (Thomas Nelson, 1992).</li>
          <li>Manuscript dates: the CNTR’s own catalog (<a href="https://greekcntr.org/manuscripts/">greekcntr.org/manuscripts</a>), which draws on the INTF list and Trismegistos.</li>
        </ul>
        <p><b>Why “Attested”?</b> In textual criticism a reading is attested when manuscripts support it, and scholars call those manuscripts witnesses. “Attest” and “testament” share a Latin root, <i>testis</i>, a witness. The mark is a Greek capital alpha under a short line, after the overline scribes drew above sacred names in the manuscripts.</p>
      </section>
    </main>
  );
}

// Mark 1:1 “the Son of God”, with its score read from the live data.
function Example() {
  const { data } = useChapter('mark', 1);
  const word = data?.verses[0].words.find((x) => x.g === 'Υἱοῦ');
  return (
    <figure className="example">
      <p className="ex-text">
        This is the beginning of the gospel of Jesus Christ, <span className="ex-mark">the Son of God</span>.
      </p>
      <div className="ex-call">
        <b>Mark 1:1, “the Son of God”{word ? `: ${word.c} / 100` : ''}.</b> Vaticanus, Washingtonianus, Bezae and Alexandrinus
        have these words. The first scribe of Codex Sinaiticus, one of the two oldest complete copies, left them out, and a
        later hand added them. An amulet from about 275–350 that quotes the verse also lacks them. So the words are probably,
        but not certainly, original. <a href={refToUrl({ tool: 'text', book: bookBySlug('mark'), chapter: 1, from: 1, to: 1 })}>See it in the reader</a>.
      </div>
    </figure>
  );
}

const STATUS_HELP = {
  same: 'The manuscript has this word.',
  spelling: 'Same word, spelled differently, as ancient scribes often did.',
  order: 'The word is there, in a different position.',
  form: 'A different grammatical form of the word. Counts half.',
  replaced: 'A different word stands here.',
  omit: 'The manuscript is intact here but the word is missing.',
  unq: 'An early writer quoted the passage but skipped this word. Not counted.',
  lacuna: 'The page is damaged or missing here. Not counted.',
};

// Mark 1:2 “Isaiah”, computed from the live data so the numbers always match the reader.
function WorkedExample({ catalog }) {
  const { data } = useChapter('mark', 1);
  if (!data) return null;
  const word = data.verses[1].words.find((x) => x.g === 'Ἠσαΐᾳ');
  if (!word) return null;
  const rows = catalog.witnesses
    .map((w) => ({ w, st: statusFor(word, w.id).st }))
    .filter((r) => !['lacuna', 'unq'].includes(r.st))
    .sort((a, b) => a.w.mid - b.w.mid);
  const credit = (st) => ({ same: 1, spelling: 1, order: 1, form: 0.5 }[st] ?? 0);
  const forW = rows.reduce((s, r) => s + r.w.wt * credit(r.st), 0);
  const total = rows.reduce((s, r) => s + r.w.wt, 0);
  return (
    <figure className="worked">
      <figcaption>Worked example: Mark 1:2, “Isaiah” (some manuscripts read “the prophets” instead)</figcaption>
      <table>
        <thead><tr><th>Witness</th><th>Reads “Isaiah”?</th><th className="r">Weight</th></tr></thead>
        <tbody>
          {rows.map(({ w, st }) => (
            <tr key={w.id}>
              <td>{w.link ? <a href={w.link} target="_blank" rel="noopener">{w.sig} {w.name}</a> : <>{w.sig} {w.name}</>}</td>
              <td>{credit(st) ? 'Yes' : 'No'}</td>
              <td className="r">{w.wt.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr><td colSpan={2}>In favor {forW.toFixed(2)} ÷ total {total.toFixed(2)}</td><td className="r"><b>{word.c}</b></td></tr>
        </tfoot>
      </table>
    </figure>
  );
}
