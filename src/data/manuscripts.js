// Origins › Manuscripts: a profile for each witness in witnesses.json.
// What's known about the best-known copies is written out here; for the rest, where a copy was found and
// where it's kept are read from the collection it's published in (P. Oxy., P. Mich., …), and only where
// that's reliable. Anything not known stays out rather than being guessed.

// Written profiles. found / now: one line each. date: how the date is argued, and any dispute.
export const PROFILES = {
  P52: {
    found: 'Bought in Egypt in 1920 by Bernard Grenfell; where in Egypt is not recorded.',
    now: 'John Rylands Library, Manchester.',
    date: 'Long called the earliest New Testament fragment, dated about 125. Dated by handwriting alone, and later studies widen the range to as late as about 200 (Nongbri, Harvard Theological Review, 2005).',
    about: 'A scrap the size of a credit card, with John 18:31–33 on one side and 18:37–38 on the other. Writing on both sides shows it came from a codex, a book, not a scroll.',
  },
  P104: {
    found: 'Oxyrhynchus, Egypt; published in 1997.',
    now: 'Oxford, in the Egypt Exploration Society’s collection.',
    date: 'Dated to the 2nd century by handwriting; among the earliest pieces of Matthew.',
  },
  P66: {
    found: 'Egypt, probably near Dishna; one of the Bodmer papyri, bought in the 1950s.',
    now: 'Bodmer Library, Cologny, near Geneva (a few scraps are in the Chester Beatty Library, Dublin).',
    date: 'Dates proposed run from the mid-2nd century to about 200. One study argues the handwriting fits the 4th century just as well (Nongbri, Museum Helveticum, 2014).',
    about: 'A nearly complete codex of John. Its scribe made many slips and corrected many of them, so it shows copying in progress.',
  },
  P75: {
    found: 'Egypt, probably near Dishna; one of the Bodmer papyri.',
    now: 'Vatican Library, Rome, since 2007.',
    date: 'Usually dated about 175–225. One study argues for the 4th century (Nongbri, Journal of Biblical Literature, 2016).',
    about: 'Large parts of Luke and John in one codex. Its text is very close to Codex Vaticanus, copied about 150 years later by the usual dating.',
  },
  P45: {
    found: 'Egypt; one of the Chester Beatty papyri, bought in the early 1930s.',
    now: 'Chester Beatty Library, Dublin (one leaf of Matthew is in Vienna).',
    date: 'Dated to the 3rd century by handwriting.',
    about: 'The oldest copy of the four Gospels and Acts together, though only parts survive.',
  },
  P46: {
    found: 'Egypt; one of the Chester Beatty papyri, bought in the early 1930s.',
    now: 'Chester Beatty Library, Dublin, and the University of Michigan.',
    date: 'Usually dated about 200 by handwriting; some have argued earlier.',
    about: 'The oldest collection of Paul’s letters. Hebrews sits right after Romans, among Paul’s letters.',
  },
  P47: {
    found: 'Egypt; one of the Chester Beatty papyri.',
    now: 'Chester Beatty Library, Dublin.',
    date: 'Dated to the 3rd century by handwriting.',
    about: 'The oldest substantial copy of Revelation, chapters 9 to 17.',
  },
  P72: {
    found: 'Egypt, probably near Dishna; one of the Bodmer papyri.',
    now: '1–2 Peter in the Vatican Library since 1969; Jude at the Bodmer Library, near Geneva.',
    date: 'Dated to the 3rd or 4th century.',
    about: 'A mixed book: 1–2 Peter and Jude bound with other Christian writings.',
  },
  P64: {
    found: 'Bought in Luxor, Egypt, in 1901 by Charles Huleatt.',
    now: 'Magdalen College, Oxford; its other part (P67) is at Montserrat Abbey, Spain.',
    date: 'Usually dated about 200. A 1990s claim that it dates before 70 is rejected by almost all specialists.',
  },
  P4: {
    found: 'Coptos, Egypt, used as packing in the binding of a codex of Philo.',
    now: 'Bibliothèque nationale de France, Paris.',
    date: 'Dated to the late 2nd or early 3rd century. Some think it came from the same codex as P64 and P67; others disagree.',
  },
  P98: {
    now: 'French Institute of Oriental Archaeology, Cairo.',
    date: 'Dated to the 2nd century by handwriting, on the back of a reused scroll.',
  },
  P137: {
    found: 'Oxyrhynchus, Egypt; published in 2018.',
    now: 'Oxford, in the Egypt Exploration Society’s collection.',
    date: 'Rumored for years to be a 1st-century copy of Mark; when published, it was dated to the late 2nd or early 3rd century.',
  },
  P90: { found: 'Oxyrhynchus, Egypt.', now: 'Oxford, in the Egypt Exploration Society’s collection.' },
  '01': {
    found: 'St Catherine’s Monastery, Sinai, seen by Constantin von Tischendorf in 1844 and taken in 1859.',
    now: 'Mostly the British Library, London; other leaves are in Leipzig, St Petersburg and at St Catherine’s.',
    date: 'Dated to the mid-4th century by handwriting and contents.',
    about: 'The oldest complete New Testament. Many hands corrected it over the centuries, and the corrections are recorded here too.',
  },
  '03': {
    found: 'Where it was made is unknown; Egypt is often suggested.',
    now: 'Vatican Library, Rome, where it is listed by 1475.',
    date: 'Dated to the 4th century, a little earlier than Sinaiticus, by handwriting and contents.',
    about: 'One of the two oldest nearly complete Bibles. It breaks off at Hebrews 9:14, so the rest of Hebrews, 1–2 Timothy, Titus, Philemon and Revelation aren’t there.',
  },
  '02': {
    found: 'Sent to King Charles I of England in 1627 by Cyril Lucaris, Patriarch of Constantinople.',
    now: 'British Library, London.',
    date: 'Dated to the 5th century by handwriting.',
  },
  '04': {
    now: 'Bibliothèque nationale de France, Paris.',
    date: 'Dated to the 5th century. In the 12th century its pages were scraped and reused for sermons by Ephrem the Syrian, so the Bible text is read underneath.',
  },
  '05': {
    found: 'Given to Cambridge University in 1581 by Theodore Beza, who said it came from Lyon.',
    now: 'Cambridge University Library.',
    date: 'Dated to about 400.',
    about: 'Greek and Latin on facing pages. Its text of Luke and Acts differs from most other copies more than any other major manuscript.',
  },
  '032': {
    found: 'Bought in Egypt in 1906 by Charles Lang Freer.',
    now: 'Freer Gallery of Art (Smithsonian), Washington DC.',
    date: 'Dated to the late 4th or 5th century.',
    about: 'Its Gospels are in the Western order: Matthew, John, Luke, Mark. Its ending of Mark has an extra passage found nowhere else, the Freer Logion.',
  },
  '61914': {
    found: 'Dura-Europos, Syria, in 1933, in the rubble of the city’s defenses.',
    now: 'Yale University.',
    date: 'It must be earlier than about 256, when the city fell and was abandoned.',
  },
};

// The rest: where a copy was found and kept, read from the publication series in its name.
// Only series whose papyri all came from one place, or are all kept in one place.
const SERIES = [
  [/P\.\s?Oxy\.?\s*(\d+)/, (m) => ({ found: 'Oxyrhynchus, Egypt.', now: +m[1] >= 18 ? 'Oxford, in the Egypt Exploration Society’s collection.' : null })],
  [/Chester Beatty/, () => ({ now: 'Chester Beatty Library, Dublin.' })],
  [/Bodmer/, () => ({ now: 'Bodmer Library, Cologny, near Geneva.' })],
  [/P\.\s?Mich\./, () => ({ now: 'University of Michigan, Ann Arbor.' })],
  [/PSI\b/, () => ({ now: 'Florence, Italy (the PSI collection).' })],
  [/MPER|Stud\. Pal\.|P\.Vindob/, () => ({ now: 'Austrian National Library, Vienna.' })],
  [/P\.\s?Köln/, () => ({ now: 'University of Cologne.' })],
  [/P\.\s?Yale/, () => ({ now: 'Yale University.' })],
  [/P\.\s?Ant\./, () => ({ found: 'Antinoopolis, Egypt.' })],
  [/P\.\s?Rylands|Rylands/, () => ({ now: 'John Rylands Library, Manchester.' })],
  [/P\.\s?Barc\./, () => ({ now: 'Montserrat Abbey, Spain.' })],
  [/P\.\s?Schøyen/, () => ({ now: 'The Schøyen Collection, Norway.' })],
  [/P\.\s?Duke/, () => ({ now: 'Duke University.' })],
  [/P\.\s?Princ\./, () => ({ now: 'Princeton University.' })],
  [/P\.\s?Laur\./, () => ({ now: 'Laurentian Library, Florence.' })],
  [/P\.\s?Erl\./, () => ({ now: 'University of Erlangen.' })],
  [/BKT/, () => ({ now: 'Berlin, Egyptian Museum and Papyrus Collection.' })],
];

export function placesOf(w) {
  const p = PROFILES[w.id] ?? {};
  let found = p.found ?? null;
  let now = p.now ?? null;
  // A copy whose pieces were published in more than one place may be kept in more than one.
  const split = /[+,]|\bwith\b/.test(w.name);
  for (const [re, f] of SERIES) {
    const m = w.name.match(re);
    if (!m) continue;
    const r = f(m);
    found ??= r.found ?? null;
    if (!split) now ??= r.now ?? null;
  }
  return { found, now };
}

// How a copy is dated, and how wide the range is.
export function dating(w) {
  if (w.cls === 3) return 'The date is the writer’s lifetime. What survives are later copies of his work, so this is a quotation from that time, not a copy from it.';
  const span = w.hi - w.lo + 1;
  const how = span <= 50 ? 'a range of about 50 years' : span <= 100 ? 'a range of about a century' : `a range of about ${Math.round(span / 100)} centuries`;
  return `Dated mainly by its handwriting, which gives ${how}, not a year.`;
}

// The groups on the list page.
export const MS_GROUPS = [
  { id: 'papyri', label: 'Papyri', test: (w) => /^Papyrus/.test(w.kind) },
  { id: 'codices', label: 'Parchment books', test: (w) => /codex/i.test(w.kind) },
  { id: 'fragments', label: 'Parchment fragments', test: (w) => w.kind === 'Parchment fragment' },
  { id: 'everyday', label: 'Amulets, shards and inscriptions', test: (w) => w.cls === 2 },
  { id: 'writers', label: 'Quoted by early writers', test: (w) => w.cls === 3 },
  { id: 'other', label: 'Other', test: () => true },
];
export const groupOfMs = (w) => MS_GROUPS.find((g) => g.test(w));
export const msSlug = (w) => w.id.toLowerCase();
export const findMs = (list, item) => list?.find((w) => msSlug(w) === String(item ?? '').toLowerCase()) ?? null;
