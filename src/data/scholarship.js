// Scholarly sources used on the timelines, in the "Go deeper" notes and in Further reading.
// Every date and claim here is attributed to where it was published, with a link where one exists.
// lo/hi are years AD. hi: null means "after lo" (open-ended).

export const MARK_COMPOSITION = {
  consensus: {
    lo: 65,
    hi: 75,
    label: 'General scholarly range, 65–75',
    source: 'Summarized in J. V. M. Sturdy, Redrawing the Boundaries: The Date of Early Christian Literature, ch. “Mark”',
    url: 'https://resolve.cambridge.org/core/books/redrawing-the-boundaries/mark/CFDA10620CB55F00607C7CA3434EA178',
  },
  estimates: [
    {
      scholar: 'Bart Ehrman',
      lo: 70, hi: 70,
      label: 'around 70',
      source: 'Ehrman Blog, “Why Date the Gospels After 70 CE?”',
      url: 'https://ehrmanblog.org/why-date-the-gospels-after-70-ce/',
    },
    {
      scholar: 'Dale B. Martin',
      lo: 68, hi: 70,
      label: 'right before or around 70',
      source: 'Yale, Introduction to the New Testament (RLST 152), lecture 6',
      url: 'https://oyc.yale.edu/religious-studies/rlst-152/lecture-6',
    },
    {
      scholar: 'Helmut Koester',
      lo: 70, hi: 70,
      label: 'probably around 70',
      source: '“Mark and the Life—and Death—of Jesus,” Bible Review 10.3 (1994)',
      url: 'https://library.biblicalarchaeology.org/?p=126075',
    },
    {
      scholar: 'Mark Goodacre',
      lo: 70, hi: null,
      label: 'after 70',
      source: 'Thomas and the Gospels (Eerdmans, 2012), p. 161',
      url: null,
    },
    {
      scholar: 'J. V. M. Sturdy',
      lo: 73, hi: 80,
      label: 'nearer to 80 than to 65',
      source: 'Redrawing the Boundaries: The Date of Early Christian Literature, ch. “Mark”',
      url: 'https://resolve.cambridge.org/core/books/redrawing-the-boundaries/mark/CFDA10620CB55F00607C7CA3434EA178',
    },
  ],
};

// When each book was written, in one consistent source: Bart Ehrman's book-by-book synopsis.
// lo/hi turn his wording into a range for the timeline ("end of first century" = 85–100).
const EHRMAN_SYNOPSIS = {
  source: 'Bart Ehrman, Ehrman Blog, “A Synopsis of Each New Testament Book”',
  url: 'https://ehrmanblog.org/a-synopsis-of-each-new-testament-book/',
};
const BOOK_DATES = {
  matthew: [80, 85, '80–85 CE', 'anonymous; traditionally ascribed to Matthew, the tax collector disciple of Jesus'],
  mark: [70, 70, '70 CE', 'anonymous; traditionally ascribed to Mark, the personal secretary of the apostle Peter'],
  luke: [80, 85, '80–85 CE', 'anonymous; traditionally ascribed to Luke, a traveling companion of Paul'],
  john: [90, 95, '90–95 CE', 'anonymous; traditionally ascribed to Jesus’ disciple John the son of Zebedee'],
  acts: [85, 90, '85–90 CE', 'anonymous; the same author as the Gospel of Luke'],
  romans: [60, 64, '60–64 CE', 'Paul', {
    text: 'Ehrman’s date here is later than most scholars’. The usual date is about 56–57 CE, from Corinth, just before Paul’s last trip to Jerusalem (Acts 20:2–3; Romans 15:25). Even an article on Ehrman’s own site puts it in the winter of 56/57.',
    source: 'Marko Marina, “When Was Romans Written?”, bartehrman.com',
    url: 'https://www.bartehrman.com/when-was-romans-written/',
  }],
  '1-corinthians': [53, 57, 'mid 50s CE', 'Paul'],
  '2-corinthians': [53, 57, 'mid 50s CE', 'Paul'],
  galatians: [56, 59, 'late 50s CE', 'Paul'],
  ephesians: [85, 100, 'end of the first century', 'unknown, in the name of Paul'],
  philippians: [56, 59, 'late 50s CE', 'Paul'],
  colossians: [85, 100, 'end of the first century', 'unknown, in the name of Paul'],
  '1-thessalonians': [49, 50, '49–50 CE', 'Paul'],
  '2-thessalonians': [70, 79, 'perhaps the 70s CE', 'unknown, in the name of Paul'],
  '1-timothy': [85, 100, 'end of the first century', 'unknown, in the name of Paul'],
  '2-timothy': [85, 100, 'end of the first century', 'unknown, in the name of Paul'],
  titus: [85, 100, 'end of the first century', 'unknown, in the name of Paul'],
  philemon: [56, 59, 'late 50s CE', 'Paul'],
  hebrews: [85, 100, 'end of the first century', 'anonymous; traditionally ascribed to Paul'],
  james: [85, 100, 'end of the first century', 'unknown, in the name of Jesus’ brother James'],
  '1-peter': [85, 100, 'end of the first century', 'unknown, in the name of Jesus’ disciple Peter'],
  '2-peter': [115, 125, 'around 120 CE', 'unknown, in the name of Jesus’ disciple Peter'],
  '1-john': [85, 100, 'end of the first century', 'anonymous; traditionally ascribed to Jesus’ disciple John the son of Zebedee'],
  '2-john': [85, 100, 'end of the first century', 'anonymous; the same author as 1 John'],
  '3-john': [85, 100, 'end of the first century', 'anonymous; the same author as 1 John'],
  jude: [85, 100, 'end of the first century', 'anonymous; in the name of Jude, the brother of Jesus'],
  revelation: [90, 95, '90–95 CE', 'an unknown John; traditionally ascribed to Jesus’ disciple John the son of Zebedee'],
};

// When a book was written, per the source above: { lo, hi, mid, label, author }.
export function bookDate(slug) {
  const d = BOOK_DATES[slug];
  return d ? { lo: d[0], hi: d[1], mid: (d[0] + d[1]) / 2, label: d[2], author: d[3], note: d[4] } : null;
}
export const DATES_SOURCE = EHRMAN_SYNOPSIS;

// What the timeline shows for a book: a written-when band, its source, and (for Mark) more voices.
export function compositionFor(slug, name) {
  if (slug === 'mark') return { ...MARK_COMPOSITION, author: BOOK_DATES.mark[3] };
  const d = BOOK_DATES[slug];
  if (!d) return null;
  const [lo, hi, label, author, note] = d;
  return {
    consensus: { lo, hi, label: `Bart Ehrman: written ${label}`, source: EHRMAN_SYNOPSIS.source, url: EHRMAN_SYNOPSIS.url },
    estimates: [{ scholar: 'Bart Ehrman', lo, hi, label, note, source: EHRMAN_SYNOPSIS.source, url: EHRMAN_SYNOPSIS.url }],
    author,
    name,
  };
}

// The four Gospels, as summarized by Ehrman.
export const GOSPEL_DATES = {
  source: 'Bart Ehrman, Ehrman Blog, “Why Date the Gospels After 70 CE?”',
  url: 'https://ehrmanblog.org/why-date-the-gospels-after-70-ce/',
  books: [
    { name: 'Mark', lo: 70, hi: 70, label: 'around 70' },
    { name: 'Matthew', lo: 80, hi: 85, label: 'around 80–85' },
    { name: 'Luke', lo: 80, hi: 85, label: 'around 80–85' },
    { name: 'John', lo: 90, hi: 95, label: 'around 90–95' },
  ],
};

// "Go deeper" notes, shown in the evidence panel for verses in range.
export const NOTES = [
  {
    book: 'mark', chapter: 1, from: 1, to: 1,
    title: '“Son of God” in the opening line',
    body: 'The first scribe of Codex Sinaiticus left out “Son of God”; a later corrector added it. An amulet from about 275–350 that quotes this verse also lacks it. Bart Ehrman has argued that the words were added by scribes rather than accidentally dropped.',
    links: [
      { label: 'Ehrman, Misquoting Jesus Podcast, ep. 163: How did scribes change the Gospel of Mark?', url: 'https://www.bartehrman.com/?p=26834' },
      { label: 'Ehrman Blog: the variant in Mark 1:1', url: 'https://ehrmanblog.org/?p=9020' },
    ],
  },
  {
    book: 'mark', chapter: 1, from: 41, to: 41,
    title: 'Compassion or anger?',
    body: 'Most manuscripts say Jesus was “moved with compassion” before healing the leper. Codex Bezae says he “became angry.” Ehrman argues that “angry” is the original reading and that scribes softened it.',
    links: [
      { label: 'Ehrman Blog: “Speaking of Lepers”', url: 'https://ehrmanblog.org/speaking-of-lepers/' },
      { label: 'Ehrman Blog: “Why Is Jesus So Angry?”', url: 'https://ehrmanblog.org/why-is-jesus-so-angry/' },
      { label: 'Ehrman, “A Leper in the Hands of an Angry Jesus,” in Studies in the Textual Criticism of the New Testament (Brill, 2006)', url: null },
    ],
  },
  {
    book: 'mark', chapter: 6, from: 3, to: 3,
    title: 'The carpenter, or the carpenter’s son?',
    body: 'Some manuscripts call Jesus “the son of the carpenter” here rather than “the carpenter.” Ehrman discusses how this small change could affect how readers saw Jesus’ social status and even his parentage.',
    links: [
      { label: 'Ehrman, Misquoting Jesus Podcast, ep. 163', url: 'https://www.bartehrman.com/?p=26834' },
    ],
  },
  {
    book: 'mark', chapter: 16, from: 8, to: 20,
    title: 'Where does Mark end?',
    body: 'Codex Vaticanus and Codex Sinaiticus, the two oldest complete copies, end the Gospel at 16:8, with the women fleeing the tomb in fear. Verses 9–20 appear in later manuscripts. Most scholars think Mark really did end at 16:8 and that the longer ending was added later. This is a case where the score, which only counts manuscripts, says less than the scholarly verdict.',
    links: [
      { label: 'Dale Martin, Yale lecture 6: The Gospel of Mark (on the ending)', url: 'https://oyc.yale.edu/religious-studies/rlst-152/lecture-6' },
      { label: 'Ehrman, Misquoting Jesus Podcast, ep. 163', url: 'https://www.bartehrman.com/?p=26834' },
      { label: 'Sturdy, Redrawing the Boundaries, ch. “Mark”', url: 'https://resolve.cambridge.org/core/books/redrawing-the-boundaries/mark/CFDA10620CB55F00607C7CA3434EA178' },
    ],
  },
  {
    book: 'matthew', chapter: 6, from: 13, to: 13,
    title: 'The ending of the Lord’s Prayer',
    body: 'Many later manuscripts close the prayer with “for yours is the kingdom and the power and the glory forever. Amen.” The earliest copies that have this verse end without it. Most scholars think the words came from how the prayer was used in worship and were then added to the text.',
    links: [{ label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
  {
    book: 'luke', chapter: 22, from: 43, to: 44,
    title: 'The angel and the sweat like drops of blood',
    body: 'These two verses are missing from some of the earliest copies of Luke, including 𝔓75 and Codex Vaticanus, while others have them. Ehrman argues that scribes added them to counter the idea that Jesus did not truly suffer; others think they were original and later removed. Watch how the scores move as you scroll through these verses.',
    links: [{ label: 'Bart Ehrman, Misquoting Jesus (HarperSanFrancisco, 2005)', url: null }, { label: 'Bart Ehrman, The Orthodox Corruption of Scripture, 2nd ed. (Oxford, 2011)', url: null }, { label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
  {
    book: 'luke', chapter: 23, from: 34, to: 34,
    title: '“Father, forgive them”',
    body: 'Jesus’ prayer for those crucifying him is absent from several important early copies, including 𝔓75 and Codex Vaticanus, but present in Codex Sinaiticus. Scholars are divided on whether scribes added it or deliberately removed it.',
    links: [{ label: 'Bart Ehrman, Misquoting Jesus (HarperSanFrancisco, 2005)', url: null }, { label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
  {
    book: 'john', chapter: 5, from: 3, to: 4,
    title: 'The angel who stirred the water',
    body: 'The explanation that an angel stirred the pool, and the first to step in was healed, is missing from the earliest manuscripts. The BSB leaves verse 4 out of its main text for that reason.',
    links: [{ label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
  {
    book: 'john', chapter: 7, from: 53, to: 53,
    title: 'The woman caught in adultery (John 7:53–8:11)',
    body: 'This much-loved story is not in the earliest manuscripts of John, including 𝔓66, 𝔓75, Codex Sinaiticus and Codex Vaticanus. Its first Greek appearance is in Codex Bezae, around 400, and in later manuscripts it turns up in different places, sometimes even in Luke. Nearly all textual scholars conclude it was not part of John as first written, though it may preserve an older tradition about Jesus.',
    links: [{ label: 'Bart Ehrman, Misquoting Jesus (HarperSanFrancisco, 2005)', url: null }, { label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
  {
    book: 'john', chapter: 8, from: 1, to: 11,
    title: 'The woman caught in adultery (John 7:53–8:11)',
    body: 'This much-loved story is not in the earliest manuscripts of John, including 𝔓66, 𝔓75, Codex Sinaiticus and Codex Vaticanus. Its first Greek appearance is in Codex Bezae, around 400, and in later manuscripts it turns up in different places, sometimes even in Luke. Nearly all textual scholars conclude it was not part of John as first written, though it may preserve an older tradition about Jesus.',
    links: [{ label: 'Bart Ehrman, Misquoting Jesus (HarperSanFrancisco, 2005)', url: null }, { label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
  {
    book: 'acts', chapter: 1, from: 1, to: 2,
    title: 'Two versions of Acts',
    body: 'Acts survives in two quite different early forms. The one in most early manuscripts, and behind the BSB, is shorter. The “Western” form, best known from Codex Bezae, is several percent longer, with added details throughout. When Bezae disagrees often in Acts, that is usually why: it is a different edition of the book, not a careless copy.',
    links: [{ label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
  {
    book: 'acts', chapter: 8, from: 37, to: 37,
    title: 'The eunuch’s confession',
    body: 'Verse 37, in which the Ethiopian eunuch confesses his faith before being baptized, is missing from the earliest manuscripts, so the BSB leaves it out. It appears in later, mostly Western manuscripts and found its way into the King James Version.',
    links: [{ label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
  {
    book: 'romans', chapter: 16, from: 25, to: 27,
    title: 'A doxology that moves around',
    body: 'The closing words of praise are found in different places in different manuscripts: here, after 14:23, after 15:33 (as in 𝔓46, the oldest copy of Paul’s letters), or in two places, or not at all. That wandering suggests the letter circulated in more than one form.',
    links: [{ label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
  {
    book: 'hebrews', chapter: 2, from: 9, to: 9,
    title: '“By the grace of God” or “apart from God”?',
    body: 'Most manuscripts say Jesus tasted death “by the grace of God.” A few, and some early writers such as Origen, knew the reading “apart from God.” Ehrman argues that “apart from God” is original and was changed because it seemed to say Jesus died abandoned.',
    links: [{ label: 'Bart Ehrman, Misquoting Jesus (HarperSanFrancisco, 2005)', url: null }, { label: 'Bart Ehrman, The Orthodox Corruption of Scripture, 2nd ed. (Oxford, 2011)', url: null }],
  },
  {
    book: '1-john', chapter: 5, from: 7, to: 8,
    title: 'The “Johannine Comma”',
    body: 'Older English Bibles, such as the King James Version, read here “the Father, the Word, and the Holy Ghost: and these three are one.” Those words are in no Greek manuscript before the late Middle Ages, and none of the early witnesses here have them, so the BSB does not include them. They entered printed Greek texts in the 1500s.',
    links: [{ label: 'Bart Ehrman, Misquoting Jesus (HarperSanFrancisco, 2005)', url: null }, { label: 'Bruce M. Metzger, A Textual Commentary on the Greek New Testament, 2nd ed. (1994)', url: null }],
  },
];

export const notesFor = (bookSlug, chapter, verse) =>
  NOTES.filter((n) => n.book === bookSlug && n.chapter === chapter && verse >= n.from && verse <= n.to);

// Books cited in the app, linked to Open Library by ISBN: a nonprofit catalog that lists every edition,
// nearby library copies and where to buy, and doesn't depend on which country a reader is in.
export const BOOK_LINKS = {
  'misquoting': 'https://openlibrary.org/isbn/9780060738174',
  'ehrman-intro': 'https://openlibrary.org/isbn/9780197754023',
  'martin': 'https://openlibrary.org/isbn/9780300182194',
  'brown': 'https://openlibrary.org/isbn/9780300140163',
  'pervo': 'https://openlibrary.org/isbn/9780944344736',
  'fredriksen': 'https://openlibrary.org/isbn/9780300225884',
  'text-nt': 'https://openlibrary.org/isbn/9780195161229',
  'parker': 'https://openlibrary.org/isbn/9780521719896',
  'nongbri': 'https://openlibrary.org/isbn/9780300215410',
  'metzger-canon': 'https://openlibrary.org/isbn/9780198269540',
  'mcdonald': 'https://openlibrary.org/isbn/9780567669339',
  'lost-scriptures': 'https://openlibrary.org/isbn/9780195182507',
  'case-against-q': 'https://openlibrary.org/isbn/9781563383342',
  'synoptic-maze': 'https://openlibrary.org/isbn/9780567080561',
  'critical-q': 'https://openlibrary.org/isbn/9780800631499',
  'throckmorton': 'https://openlibrary.org/isbn/9780840774842',
};

export const FURTHER_READING = [
  {
    group: 'Start here',
    items: [
      { who: 'Bart Ehrman', what: 'Misquoting Jesus (2005)', url: 'https://openlibrary.org/isbn/9780060738174', why: 'The popular book about exactly what Attested shows: how scribes changed the text, and how scholars can tell.' },
      { who: 'Dale B. Martin', what: 'Introduction to the New Testament (Yale, free online)', why: 'A full university course in video and transcript, strictly historical.', url: 'https://oyc.yale.edu/religious-studies/rlst-152' },
      { who: 'Bart Ehrman', what: 'Misquoting Jesus Podcast, ep. 163', why: 'Scribal changes in Mark: 1:1, 1:41, 6:3 and the ending.', url: 'https://www.bartehrman.com/?p=26834' },
    ],
  },
  {
    group: 'When the books were written',
    items: [
      { who: 'Bart Ehrman', what: 'The New Testament: A Historical Introduction to the Early Christian Writings', url: 'https://openlibrary.org/isbn/9780197754023', why: 'The standard university textbook, written from a consistently historical perspective.' },
      { who: 'Dale B. Martin', what: 'New Testament History and Literature (Yale, 2012)', url: 'https://openlibrary.org/isbn/9780300182194', why: 'The book of his Yale course. Readable and non-confessional.' },
      { who: 'Helmut Koester', what: 'Introduction to the New Testament (2 vols.)', why: 'A Harvard landmark of historical-critical scholarship.', url: 'https://archive.org/details/introductiontone0000koes' },
      { who: 'Raymond E. Brown', what: 'An Introduction to the New Testament (1997)', url: 'https://openlibrary.org/isbn/9780300140163', why: 'Long the standard reference for mainstream scholarly views on each book.' },
      { who: 'Mark Goodacre', what: 'The Case Against Q; Thomas and the Gospels', why: 'On how the Gospels relate to one another and the order they were written in.', url: 'http://markgoodacre.org' },
      { who: 'Richard Pervo', what: 'Dating Acts (2006)', url: 'https://openlibrary.org/isbn/9780944344736', why: 'A respected argument for a later date for Acts.' },
      { who: 'Paula Fredriksen', what: 'Paul: The Pagans’ Apostle', url: 'https://openlibrary.org/isbn/9780300225884', why: 'Paul’s letters in their historical setting.' },
    ],
  },
  {
    group: 'Manuscripts and textual criticism',
    items: [
      { who: 'Bruce Metzger & Bart Ehrman', what: 'The Text of the New Testament', url: 'https://openlibrary.org/isbn/9780195161229', why: 'The classic handbook of the field.' },
      { who: 'David Parker', what: 'An Introduction to the New Testament Manuscripts and Their Texts', url: 'https://openlibrary.org/isbn/9780521719896', why: 'A leading textual critic on how the manuscripts were made and studied.' },
      { who: 'Brent Nongbri', what: 'God’s Library (2018)', url: 'https://openlibrary.org/isbn/9780300215410', why: 'Argues that many early papyri have been dated too confidently. A good reason to read every date as a range.' },
      { who: 'Kipp Davis', what: 'YouTube channel', why: 'Ancient manuscripts, forgeries, and the Jewish background, from a Dead Sea Scrolls specialist.', url: 'https://www.youtube.com/@DrKippDavis' },
      { who: 'Alan Bunning', what: 'Center for New Testament Restoration', why: 'The open transcriptions behind this app.', url: 'https://greekcntr.org' },
    ],
  },
];
