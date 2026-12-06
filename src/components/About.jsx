import { useEffect } from 'react';
import { aboutUrl, refToUrl, studyUrl, gpFirstUrl, gpQUrl } from '../lib/reference.js';
import { GROUPS } from '../data/study.js';
import { THREADS } from '../data/threads.js';
import { bookBySlug } from '../data/books.js';
import { SOURCE_URL, SUGGEST_URL } from '../config.js';
import Timeline from './Timeline.jsx';
import BookLink from './BookLink.jsx';
import Logo from './Logo.jsx';
import { useChapter } from '../hooks/useData.js';
import { EDITION_GROUPS, STATUS, statusFor } from '../lib/evidence.js';
import { DATES_SOURCE, FURTHER_READING, GOSPEL_DATES } from '../data/scholarship.js';

// The explainer: what Attested shows, how to read it, and where everything comes from.
// What each part of Origins is, for the How it works page, in the order of the Origins menu.
const STUDY_ABOUT = {
  jesus: { name: 'Jesus', text: <>What historians can say about Jesus, and on what evidence: Paul’s letters, the Gospels, Josephus, Tacitus and other Roman writers, and the tests historians use. Each claim sits in one of four groups (almost certain, probable, debated, beyond history), with its verses, why historians judge it so, the main scholars on each side and their books. It doesn’t ask whether Christianity is true; questions such as the resurrection are set out as ones history’s methods can’t settle.</> },
  authorship: { name: 'Authorship', text: <>What each book says about its writer, what early tradition added, and where scholars stand, for the Gospels, Paul’s letters, the general letters and Revelation, including how the anonymous Gospels came to carry names. For the six letters in Paul’s name whose authorship is disputed there is measured evidence. The main measure is new vocabulary: many random 600-word samples of each letter, counting the words that appear nowhere in Paul’s undisputed letters. Equal samples matter, because long letters naturally use more rare words. Letters nobody thinks Paul wrote (Hebrews, James, 1 Peter, 1 John) give the baseline. Rates of marker words scholars point to are shown too. The standard style test on common words can’t separate Paul from those letters at these lengths, so it is reported only as a caution.</> },
  timeline: { name: 'Timeline', text: <>When each book was probably written, when the surviving copies were made, and what was happening around them, from Jesus’ death to the Council of Carthage. Book dates follow Bart Ehrman’s estimates; mainstream scholarship broadly agrees, though some scholars date certain books earlier. Event dates are the usual historical estimates.</> },
  maps: { name: 'Maps', text: <>Where the books were written and sent; Paul’s travels twice over, as Acts tells them and as his own letters do, with the places where the two disagree marked ≠ and both sides shown with their verses; and where the earliest copies were found. A solid dot means the text or the find says so; a hollow one is tradition or a best guess. Routes are drawn as straight lines between stops.</> },
  threads: { name: 'Themes', text: <>{THREADS.length} subjects the writers themselves keep returning to, such as the crucified Messiah, the end of the age, who Jesus is, Jews and Gentiles, and Rome, each followed through the books in the order they were written. They are chosen and named by what the texts dwell on, not by later debates about them, and run roughly from the most written about to the least. Several show scribes changing the text as beliefs developed. Each ends with how scholars read it, from more than one side.</> },
  prophecy: { name: 'Prophecy', text: <>The places where Matthew says something happened “to fulfill” a prophet, each set beside what the Old Testament passage says in its own setting, with the key word where the Hebrew and the Greek translation differ, and how scholars read it.</> },
  'side-by-side': { name: 'Side by side', text: <>Accounts of the same event set in columns, without commentary, so the differences speak for themselves.</> },
  contradictions: { name: 'Contradictions', text: <>Places where the accounts can’t all be true as written, such as how Judas died, who went to the tomb, and where Paul went after Damascus. Each gives every side with its verses, the harmonization usually offered, and a link to see the passages side by side.</> },
  apocalypse: { name: 'Apocalypse', text: <>The kind of writing behind Daniel, Mark 13 and Revelation: how to recognize it, where it appears, who it was written for, whether Jesus was an apocalyptic prophet, and the main ways Revelation has been read. The genre’s traits follow John J. Collins’s definition.</> },
  canon: { name: 'Canon', text: <>Which early lists and Bibles included which books, and which books were debated, from Marcion to the Syriac Peshitta, as summarized in Bruce Metzger’s <BookLink id="metzger-canon">The Canon of the New Testament</BookLink>, Lee McDonald’s <BookLink id="mcdonald">The Formation of the Biblical Canon</BookLink> and Bart Ehrman’s <BookLink id="lost-scriptures">Lost Scriptures</BookLink>.</> },
  manuscripts: { name: 'Manuscripts', text: <>Every early copy and quotation the evidence comes from, oldest first, each with a profile: how it’s dated and how wide that range is, how many verses of each book survive, and, where known, where it was found and where it’s kept now, and links to images where they exist. It also shows what is missing from each copy, lost pages and verses it goes on without, how many changes later correctors made, with examples, and a picture where Wikimedia Commons has a public-domain one. Select a manuscript’s name in the evidence panel to open its profile.</> },
  added: { name: 'Added later', text: <>Passages most Bibles still print that the earliest manuscripts don’t have, such as the ending of Mark, the woman caught in adultery and the Trinity verse in 1 John: the forms each takes in the copies, which of the manuscripts Attested reads have it, when it first appears, and what scholars conclude, chiefly following Bruce Metzger’s <i>Textual Commentary on the Greek New Testament</i>. In the reader, a strip above each of these passages shows the same history at a glance.</> },
  tours: { name: 'Variants', text: <>The best-known places where the manuscripts disagree, in sets you can step through one verse at a time, each with its evidence open.</> },
  choices: { name: 'Translation choices', text: <>Words where turning the Greek into English takes a judgment call that shapes belief or practice, marked ◆ in the text.</> },
};

export default function About({ catalog, book = bookBySlug('mark'), anchor, scroller }) {
  useEffect(() => {
    const el = anchor && anchor !== 'about' ? document.getElementById(anchor) : null;
    if (el) el.scrollIntoView({ block: 'start' });
    else if (scroller?.current) scroller.current.scrollTop = 0;
  }, [anchor, scroller]);

  return (
    <div className="about">
      <div className="about-head">
        <h1>How Attested works</h1>
        <p className="lede">
          Attested is three ways of reading the New Testament the way historians read it. <b>The New Testament</b> shows,
          word by word, how well the earliest manuscripts support the Greek behind an English Bible. <b>Gospel Parallels</b> shows
          how the Gospel writers used one another’s work. <b>Origins</b> gathers the bigger questions: who wrote the books, when and
          where, and how they became one book.
        </p>
        <nav className="about-toc" aria-label="On this page">
          <a href={aboutUrl('nt')}>The New Testament</a>
          <a href={aboutUrl('score')}>How the score works</a>
          <a href={aboutUrl('parallels')}>Gospel Parallels</a>
          <a href={aboutUrl('study')}>Origins</a>
          <a href={aboutUrl('open')}>Free and open</a>
          <a href={aboutUrl('sources')}>Sources</a>
          <a href={aboutUrl('name')}>The name and logo</a>
        </nav>
      </div>

      <section id="about-nt">
        <h2>The New Testament</h2>
        <div id="about-example">
          <h3>One example</h3>
          <Example />
        </div>

        <div id="about-reading">
          <h3>How to read it</h3>
          <ul className="legend">
            <li><span className="u b-likely">dotted gray</span> 70–89: likely original; a few manuscripts differ.</li>
            <li><span className="u b-contested">amber</span> 50–69: contested; the manuscripts are divided.</li>
            <li><span className="u b-doubtful">red</span> under 50: doubtful; most early manuscripts read something else.</li>
            <li>No underline: 90 or above. Most words in the New Testament are read the same way by every early manuscript that survives.</li>
          </ul>
          <p>Every word is shaded by how well the early manuscripts support it, and each chapter opens with its attestation strip and a one-line summary. The key to the underlines sits under it; “More” holds the chapter’s numbers, the manuscript timeline and switches for what shows in the text.</p>
          <p>Hover over a word to see its Greek. Select it to open the evidence: each manuscript’s reading, oldest first, written in capitals as the scribe wrote it. Sacred names such as ΘΥ (God) carry the scribes’ overline.</p>
          <p>Small tinted links at the end of some verses point to where Origins discusses them: <b>≠</b> a contradiction, <b>↺</b> a “fulfilled” prophecy, <b>◇</b> a theme. Above a passage the earliest copies lack, such as the ending of Mark, a strip shows its history as a row of dots, filled for the copies and writers that have it and hollow for those that don’t; select it to open the timeline in place. In Matthew, Mark and Luke, three small dots at the start of a passage show which of the three Gospels tell it (filled where one does), and open it in Gospel Parallels. The key above each chapter doubles as the switch for them: untick “Origins notes” or the Gospel Parallels dots to hide them.</p>
          <p>Switch to <b lang="grc">Ἑλληνικά</b> to read the Greek itself. Hovering a Greek word shows its English, and “Show English under each word” turns the page into an interlinear. The Greek has no punctuation here, and neither did the earliest manuscripts.</p>
          <p>The ← and → keys turn the page, here and in Gospel Parallels. Use “Canonical order” at the top to read the books in the order they were written instead. A ◆ marks a word where translating it takes a judgment call; select it to see the choice.</p>
          <p><b>Listen</b> reads the chapter aloud and highlights each verse as it’s read. It starts at the verse you’re looking at, so you can scroll to a place and press play, and it carries on into the next chapter. Whenever a link takes you from one part of Attested to another (the reader, Gospel Parallels or Origins), a “Back to” button at the bottom returns you to where you were: the verse you left, or the Origins page or passage you came from.</p>
          <dl className="statuses">
            {Object.entries(STATUS).map(([k, s]) => (
              <div key={k}><dt><span className={`st ${s.tone}`}>{s.label}</span></dt><dd>{STATUS_HELP[k]}</dd></div>
            ))}
          </dl>
        </div>

        <div id="about-quotations">
          <h3>Old Testament quotations</h3>
          <p>Where a writer quotes the Old Testament, the quotation is set off with a rule in the margin and labeled with its source. Select the label to read the Old Testament verse beside it.</p>
          <p>Many quotations follow the Septuagint, the Greek translation of the Hebrew scriptures that most early Christians read, and these are marked “Greek OT.” A few match the Dead Sea Scrolls rather than the later standard Hebrew text, and some blend two passages into one. Which verses are quoted, and where each quotation begins and ends, come from the BSB’s own footnotes and quotation marks.</p>
        </div>

        <div id="about-words">
          <h3>Word studies</h3>
          <p>Select a word and choose “Word study” to see every place that Greek word appears in the New Testament and each way the BSB translates it, most common first. It shows how much a translator decides: one Greek word can become a dozen English ones.</p>
          <p className="small">Words are matched by Strong’s number. Small words the BSB adds around a translation (“of the,” “a”) are folded away, and singular and plural are counted together, so the list shows real choices rather than grammar.</p>
        </div>

        <div id="about-manuscripts">
          <h3>The manuscripts</h3>
          <p>
            Attested uses every early Greek witness in the Center for New Testament Restoration’s open transcriptions: manuscripts,
            amulets and other fragments, and quotations in early Christian writers. For {book.name} that is {catalog.witnesses.length} witnesses,
            shown below with the dates the CNTR gives them.
          </p>
          <Timeline catalog={catalog} book={book} />
          <p className="small">Manuscript dates are estimates, mostly from handwriting, so they are shown as ranges. Hundreds of later copies exist and are not included yet. Select any manuscript’s name in the evidence to open its profile in <a href={studyUrl('manuscripts')}>Origins › Manuscripts</a>.</p>
        </div>
      </section>

      <section id="about-score">
        <h2>How the score works</h2>
        <p>Each witness that preserves the spot gets a weight. Older is heavier: weight = (600 − date) ÷ 400, kept between 0.25 and 1. Amulets, fragments and quotations in early writers count half, because they often quote loosely. Words lost to damage are left out, not counted against the word.</p>
        <p>The score is the weighted share of witnesses that read the word. Spelling differences and changes in word order still count as agreement; a different grammatical form counts half.</p>
        <WorkedExample catalog={catalog} />
        <h3>What the score is, and what it isn’t</h3>
        <p>The score measures <b>attestation</b>: how early and how widely the surviving manuscripts support a reading. It is not the probability that the author wrote that word, and it isn’t a verdict. Two things it can’t see:</p>
        <ul>
          <li><b>Which copies are independent.</b> Ten manuscripts copied from one lost ancestor are really one witness, while two from different families are two. The score counts each manuscript separately.</li>
          <li><b>Which copy preserves the older reading.</b> A later manuscript can carry an early text, and an early one can carry a scribe’s change. Scholars also weigh internal evidence, such as which reading best explains how the others arose, and scribes’ habits.</li>
        </ul>
        <p>Professional editions weigh both, so where they and the score disagree, the editions deserve the benefit of the doubt. The ending of Mark (16:9–20) is the clearest case: see <a href={studyUrl('added', 'mark-ending')}>Added later</a>.</p>
        <p>The score also doesn’t treat every difference the same. A spelling difference or a change of word order counts as agreement, so it doesn’t lower the score; a different form counts half; a different word, or a word left out, counts against it. Each word’s evidence says which kind of difference the manuscripts show.</p>

        <div id="about-editions">
          <h3>The printed editions</h3>
          <p>Each word also shows whether four printed Greek New Testaments include it. They don’t affect the score, which comes only from the manuscripts. They fall into two traditions, and a variant is often a split between them.</p>
          {EDITION_GROUPS.map((g) => (
            <div key={g.key} className="ed-group">
              <h4>{g.label}</h4>
              <ul>{g.items.map((e) => <li key={e.id}><b>{e.short}</b>: {e.name}. {e.about}</li>)}</ul>
            </div>
          ))}
          <p className="small">The Nestle–Aland text used by most modern translations is copyrighted, so it isn’t shown. Westcott–Hort and the SR stand in for it reasonably well.</p>
        </div>

        <div id="about-bsb">
          <h3>Why the Berean Standard Bible</h3>
          <p>All three tabs show the English of the <a href="https://berean.bible" target="_blank" rel="noopener">Berean Standard Bible</a> (BSB), a modern English translation.</p>
          <p>It is in the public domain, so the whole text can be shown freely. It is published with a word-by-word alignment to the Greek, which is what makes hovering over an English word possible. And it is a modern, readable translation.</p>
          <p className="callout">
            <b>The score is about the Greek, not the English.</b> It measures how well the early manuscripts attest a Greek word.
            Whether the BSB translates that word well is a separate question that Attested does not try to answer.
          </p>
        </div>
      </section>

      <section id="about-parallels">
        <h2>Gospel Parallels</h2>
        <p>Matthew, Mark and Luke share so much wording that scholars agree one or more of them copied from another. Gospel Parallels lets you sit at a Gospel writer’s desk: choose the Gospel you are writing and the order the three were written in, and your sources appear beside your text, with every word you took from them highlighted.</p>
        <ul>
          <li><b>Highlighted in a source’s color:</b> the identical Greek word, shared word for word.</li>
          <li><b>Dotted underline:</b> the same word in a different form, such as a changed tense or case.</li>
          <li><b>Unmarked:</b> the writer’s own words. In a source column, unmarked words are ones the writer left out.</li>
        </ul>
        <p>Shared wording shows that the Gospels are related, but on its own it doesn’t show who copied whom: identical words would look the same whichever way the borrowing ran. That direction comes from the order you choose, which is a hypothesis. The highlights show what each order implies, so you can compare them.</p>
        <p>Above the columns, a bar shows the whole Gospel you’re writing, passage by passage, each as wide as its Greek and colored by how much it shares with your sources; select any passage to go there. A narrower map runs down the side of a long page, so you can see where the shared stretches are and jump to them. One line sums up the passage; “More” gives the full numbers. In the New Testament reader, three small dots at the start of a passage in Matthew, Mark or Luke open it here.</p>
        <h3>How the overlap is found</h3>
        <p>The comparison is made in Greek, not English. For each passage, the Greek words of two Gospels are lined up in order, matching identical word forms first and then the same word in another form (by dictionary entry). Very common words such as “the,” “and” and “but” only count when they sit next to other copied words, so coincidences don’t inflate the figures. The results are then mapped onto the BSB English through its word-by-word alignment.</p>
        <h3>The order of writing</h3>
        <p>Most scholars think Mark was written first. The most widely held view, the Two-Source Hypothesis, says Matthew and Luke each used Mark independently, plus a lost collection of sayings called Q. To see that view, choose Mark first, write Luke, and switch Matthew off as a source. Choosing Mark → Matthew → Luke with both sources on shows the Farrer hypothesis, argued by Mark Goodacre, in which Luke also knew Matthew. Other orders, such as the Griesbach hypothesis (Matthew → Luke → Mark), are there to explore too.</p>
        <h3>Go deeper</h3>
        <p>The “Go deeper” menu in the bar at the top opens three longer pages: <a href={gpFirstUrl()}>Which Gospel came first?</a>, the orders scholars have proposed and the evidence for each; <a href={gpQUrl()}>What about Q?</a>, the case for and against a lost source of sayings, measured in the Greek where it can be; and each writer’s choices, below.</p>
        <h3 id="about-choices">The writers’ choices</h3>
        <p>Each Gospel has a page of its author’s choices: what they kept from Mark, what they left out, what they wrote themselves, and how they reworded what they kept. What a writer chose not to copy says as much about their aims as what they added.</p>
        <p className="small">The counts come from the word-by-word comparison, section by section (the BSB’s headings), not from which stories the synopsis pairs: a section of Mark counts as kept when a writer reproduces at least a fifth of its words, and as partly kept from a tenth. Stories Matthew and Luke share without Mark, the material usually assigned to Q, are found by the phrases they share. The summaries of each writer’s themes are drafts of common scholarly readings, and every point links to its verses.</p>
        <p className="small">The comparison is computed, not hand-checked, and it only sees the order of words, so material that was moved around may show as the writer’s own. Shared wording shows a literary relationship, not by itself who copied whom. The authors are named by tradition; the Gospels themselves are anonymous.</p>
        <p className="small"><b>Credit.</b> The table of parallel passages is adapted from Burton H. Throckmorton Jr., <BookLink id="throckmorton">Gospel Parallels: A Comparison of the Synoptic Gospels</BookLink>, 5th ed. (Nashville: Thomas Nelson, 1992), a classic synopsis first published in 1949. The English shown here is the BSB, not the NRSV used in that book, and the word-level comparison is our own, computed from the Greek.</p>
      </section>

      <section id="about-study">
        <h2>Origins</h2>
        <p>Origins gathers the questions that cross the whole New Testament, arranged by the question each answers: who wrote the books and who Jesus was, when, where, what they said, and how they reached us. Each part opens passages in the reader with their manuscript evidence, and where scholars disagree, it sets out more than one side, with sources. It reads the texts as a historian would: it describes what they say and how they are read, and doesn’t argue for or against any belief.</p>
        {GROUPS.map((g) => (
          <div key={g.id} className="about-q">
            <h3>{g.label}</h3>
            <dl className="about-study">
              {g.sections.map((x) => <div key={x}><dt><a href={studyUrl(x)}>{STUDY_ABOUT[x].name}</a></dt><dd>{STUDY_ABOUT[x].text}</dd></div>)}
            </dl>
          </div>
        ))}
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

      <section id="about-install">
        <h2>Add it to your Home Screen</h2>
        <p>
          Attested works like an app once it’s on your Home Screen: full screen, and chapters you’ve read stay available offline.
          On iPhone or iPad, open it in Safari, tap <b>Share</b>, then <b>Add to Home Screen</b>. On Android, open the browser menu and choose <b>Install app</b> or <b>Add to Home screen</b>.
        </p>
      </section>

      <section id="about-open">
        <h2>Free and open</h2>
        <p>
          Attested is free to use, with no ads and no accounts, and it’s meant to stay that way. To see which parts people find
          useful, it counts visits anonymously, with no cookies and no personal tracking. It’s an open-source project:
          the code is public on <a href={SOURCE_URL} target="_blank" rel="noopener">GitHub ↗</a>, so anyone can check how every
          number on this site is worked out, suggest a fix, or build on it.
        </p>
        <p>
          It’s meant to work for everyone: it can be used with a keyboard alone or a screen reader, it follows your device’s
          dark mode and reduced-motion settings, and it’s checked against the WCAG 2.1 AA accessibility guidelines. If something
          doesn’t work for you, please <a href={SUGGEST_URL} target="_blank" rel="noopener">let us know ↗</a>.
        </p>
        <p>
          Everything here is built from public-domain and openly licensed material: the Berean Standard Bible, the Center for
          New Testament Restoration’s transcriptions and STEPBible’s lexicon, listed under Sources below. The manuscript data
          Attested produces is shared under the same open license, CC BY-SA 4.0.
        </p>
        <p>
          It was built with the help of AI, which wrote much of the code and drafted some of the explanations. Where Attested
          summarizes what scholars think, it says so and names the works, so you can read them yourself and judge. Mistakes are
          possible: if you find one, please <a href={SUGGEST_URL} target="_blank" rel="noopener">send feedback</a>.
        </p>
      </section>

      <section id="about-sources">
        <h2>Sources and license</h2>
        <ul>
          <li>English text, Greek alignment, headings, paragraphs and the footnotes behind the Old Testament quotations: the <a href="https://berean.bible" target="_blank" rel="noopener">Berean Standard Bible</a>, public domain.</li>
          <li>Manuscript transcriptions and the Statistical Restoration: Alan Bunning, <a href="https://greekcntr.org" target="_blank" rel="noopener">Center for New Testament Restoration</a>, CC BY-SA 4.0. Attested’s collation data is shared under the same license.</li>
          <li>Manuscript dates: the CNTR’s own catalog (<a href="https://greekcntr.org/manuscripts/">greekcntr.org/manuscripts</a>), which draws on the INTF list and Trismegistos. Manuscript detail pages: the INTF’s <a href="https://ntvmr.uni-muenster.de" target="_blank" rel="noopener">New Testament Virtual Manuscript Room</a>.</li>
          <li>Meanings of manuscripts’ different words: glosses from STEPBible’s Translators Brief lexicon (TBESG), by Tyndale House Cambridge, <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>; word forms matched using CNTR’s Statistical Restoration.</li>
          <li>Dates of the books: <a href={DATES_SOURCE.url} target="_blank" rel="noopener">Bart Ehrman’s synopsis of each book ↗</a>; for the Gospels, <a href={GOSPEL_DATES.url} target="_blank" rel="noopener">{GOSPEL_DATES.source} ↗</a>.</li>
          <li>Early canon lists: Bruce Metzger, <BookLink id="metzger-canon">The Canon of the New Testament</BookLink>; Lee McDonald, <BookLink id="mcdonald">The Formation of the Biblical Canon</BookLink>; Bart Ehrman, <BookLink id="lost-scriptures">Lost Scriptures</BookLink>.</li>
          <li>Parallel passages: adapted from Burton H. Throckmorton Jr., <BookLink id="throckmorton">Gospel Parallels</BookLink>, 5th ed. (Thomas Nelson, 1992).</li>
          <li>Pictures of manuscripts: <a href="https://commons.wikimedia.org" target="_blank" rel="noopener">Wikimedia Commons</a>, only images marked public domain or CC0, each credited and linked on its profile.</li>
          <li>The historical Jesus, authorship and the other Origins sections: the scholars and books named on each page.</li>
          <li>Audio: the Berean Standard Bible read by Bob Souer, from <a href="https://biblehub.com/downloads.htm">Bible Hub</a>; the narration is dedicated to the public domain. Verse timings are our own, computed from the recording.</li>
        </ul>
      </section>

      <section id="about-name">
        <h2>The name and the logo</h2>
        <div className="about-logo" aria-hidden="true"><Logo variant="mark" height={64} /><Logo className="about-word" height={34} /></div>
        <p><b>Why “Attested”?</b> In textual criticism a reading is attested when manuscripts support it, and scholars call those manuscripts witnesses. “Attest” and “testament” share a Latin root, <i>testis</i>, a witness.</p>
        <p><b>The mark</b> is a Greek capital alpha, Α, the first letter, under a short line. Both come from the manuscripts themselves:</p>
        <ul>
          <li><b>The line</b> is the overline scribes drew above sacred names. They shortened words like God, Lord and Jesus to two or three letters (ΘΣ, ΚΣ, ΙΣ) and marked them with a stroke on top, the same mark you’ll see over those names in the evidence. Here it sits over the alpha, set a little apart from it.</li>
          <li><b>The alpha</b> is drawn in the manner of the great early codices, Sinaiticus and Vaticanus: a modern serif letter with its straight crossbar swapped for the bent, looping one those scribes wrote.</li>
        </ul>
        <p><b>The wordmark</b>, ATTESTED, is set in capitals, as the early manuscripts were written, spaced widely so it stays clear at small sizes. The typeface throughout the logo is EB Garamond, an open-source revival of a sixteenth-century Garamond face, at medium weight. Everything is drawn as outlines rather than typed, so it looks the same everywhere and follows light and dark mode. On a Home Screen it appears as the mark in a dark tile.</p>
      </section>
    </div>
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
