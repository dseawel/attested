// The 27 books of the New Testament, in canonical order.
// `slug` is used in links (#mark-1-2); `aliases` feed the reference search.
// AVAILABLE: books with verse data. AUDIO: books with narration.

export const BOOKS = [
  { slug: 'matthew', name: 'Matthew', chapters: 28, aliases: ['mt', 'matt', 'mat'] },
  { slug: 'mark', name: 'Mark', chapters: 16, aliases: ['mk', 'mrk', 'mar'] },
  { slug: 'luke', name: 'Luke', chapters: 24, aliases: ['lk', 'luk'] },
  { slug: 'john', name: 'John', chapters: 21, aliases: ['jn', 'jhn', 'joh'] },
  { slug: 'acts', name: 'Acts', chapters: 28, aliases: ['ac', 'act'] },
  { slug: 'romans', name: 'Romans', chapters: 16, aliases: ['rom', 'ro', 'rm'] },
  { slug: '1-corinthians', name: '1 Corinthians', chapters: 16, aliases: ['1 cor', '1co', '1 co'] },
  { slug: '2-corinthians', name: '2 Corinthians', chapters: 13, aliases: ['2 cor', '2co', '2 co'] },
  { slug: 'galatians', name: 'Galatians', chapters: 6, aliases: ['gal', 'ga'] },
  { slug: 'ephesians', name: 'Ephesians', chapters: 6, aliases: ['eph'] },
  { slug: 'philippians', name: 'Philippians', chapters: 4, aliases: ['phil', 'php', 'pp'] },
  { slug: 'colossians', name: 'Colossians', chapters: 4, aliases: ['col'] },
  { slug: '1-thessalonians', name: '1 Thessalonians', chapters: 5, aliases: ['1 thess', '1th', '1 th'] },
  { slug: '2-thessalonians', name: '2 Thessalonians', chapters: 3, aliases: ['2 thess', '2th', '2 th'] },
  { slug: '1-timothy', name: '1 Timothy', chapters: 6, aliases: ['1 tim', '1ti', '1 ti'] },
  { slug: '2-timothy', name: '2 Timothy', chapters: 4, aliases: ['2 tim', '2ti', '2 ti'] },
  { slug: 'titus', name: 'Titus', chapters: 3, aliases: ['tit'] },
  { slug: 'philemon', name: 'Philemon', chapters: 1, aliases: ['phlm', 'phm', 'philem'] },
  { slug: 'hebrews', name: 'Hebrews', chapters: 13, aliases: ['heb'] },
  { slug: 'james', name: 'James', chapters: 5, aliases: ['jas', 'jm'] },
  { slug: '1-peter', name: '1 Peter', chapters: 5, aliases: ['1 pet', '1pe', '1 pe', '1pt'] },
  { slug: '2-peter', name: '2 Peter', chapters: 3, aliases: ['2 pet', '2pe', '2 pe', '2pt'] },
  { slug: '1-john', name: '1 John', chapters: 5, aliases: ['1 jn', '1jn', '1 jo'] },
  { slug: '2-john', name: '2 John', chapters: 1, aliases: ['2 jn', '2jn', '2 jo'] },
  { slug: '3-john', name: '3 John', chapters: 1, aliases: ['3 jn', '3jn', '3 jo'] },
  { slug: 'jude', name: 'Jude', chapters: 1, aliases: ['jud', 'jd'] },
  { slug: 'revelation', name: 'Revelation', chapters: 22, aliases: ['rev', 're', 'rv', 'apocalypse'] },
];

export const AVAILABLE = new Set(BOOKS.map((b) => b.slug));

// Books with the narrated BSB (Bob Souer) and verse timings in public/audio and public/data/audio.
export const AUDIO = new Set(BOOKS.map((b) => b.slug));

// Book titles as the Greek manuscripts give them (the inscriptions printed in NA28).
const GREEK = {
  matthew: 'Κατὰ Μαθθαῖον', mark: 'Κατὰ Μᾶρκον', luke: 'Κατὰ Λουκᾶν', john: 'Κατὰ Ἰωάννην',
  acts: 'Πράξεις Ἀποστόλων', romans: 'Πρὸς Ῥωμαίους',
  '1-corinthians': 'Πρὸς Κορινθίους Αʹ', '2-corinthians': 'Πρὸς Κορινθίους Βʹ',
  galatians: 'Πρὸς Γαλάτας', ephesians: 'Πρὸς Ἐφεσίους', philippians: 'Πρὸς Φιλιππησίους',
  colossians: 'Πρὸς Κολοσσαεῖς', '1-thessalonians': 'Πρὸς Θεσσαλονικεῖς Αʹ', '2-thessalonians': 'Πρὸς Θεσσαλονικεῖς Βʹ',
  '1-timothy': 'Πρὸς Τιμόθεον Αʹ', '2-timothy': 'Πρὸς Τιμόθεον Βʹ', titus: 'Πρὸς Τίτον', philemon: 'Πρὸς Φιλήμονα',
  hebrews: 'Πρὸς Ἑβραίους', james: 'Ἰακώβου', '1-peter': 'Πέτρου Αʹ', '2-peter': 'Πέτρου Βʹ',
  '1-john': 'Ἰωάννου Αʹ', '2-john': 'Ἰωάννου Βʹ', '3-john': 'Ἰωάννου Γʹ', jude: 'Ἰούδα',
  revelation: 'Ἀποκάλυψις Ἰωάννου',
};
// Full traditional names ("Gospel of Mark"), for page titles; scripts/prerender.mjs has the same list.
const FULL = {
  matthew: 'Gospel of Matthew', mark: 'Gospel of Mark', luke: 'Gospel of Luke', john: 'Gospel of John',
  acts: 'Acts of the Apostles', romans: 'Letter to the Romans',
  '1-corinthians': 'First Letter to the Corinthians', '2-corinthians': 'Second Letter to the Corinthians',
  galatians: 'Letter to the Galatians', ephesians: 'Letter to the Ephesians', philippians: 'Letter to the Philippians',
  colossians: 'Letter to the Colossians', '1-thessalonians': 'First Letter to the Thessalonians',
  '2-thessalonians': 'Second Letter to the Thessalonians', '1-timothy': 'First Letter to Timothy',
  '2-timothy': 'Second Letter to Timothy', titus: 'Letter to Titus', philemon: 'Letter to Philemon',
  hebrews: 'Letter to the Hebrews', james: 'Letter of James', '1-peter': 'First Letter of Peter',
  '2-peter': 'Second Letter of Peter', '1-john': 'First Letter of John', '2-john': 'Second Letter of John',
  '3-john': 'Third Letter of John', jude: 'Letter of Jude', revelation: 'Book of Revelation',
};
export const fullName = (book) => FULL[book.slug] ?? book.name;

export const greekName = (book) => GREEK[book.slug] ?? book.name;

// "Mark 4", but just "Jude" for a one-chapter book; verses likewise ("Mark 4:3", "Jude 3").
export const chapterLabel = (book, chapter, name = book.name) => (book.chapters === 1 ? name : `${name} ${chapter}`);
export const verseLabel = (book, chapter, verse, name = book.name) => (book.chapters === 1 ? `${name} ${verse}` : `${name} ${chapter}:${verse}`);

// Short forms for names too long for a phone's header and chapter buttons (over 8 letters).
const SHORT = {
  '1-corinthians': '1 Cor', '2-corinthians': '2 Cor', galatians: 'Gal', ephesians: 'Eph', philippians: 'Phil',
  colossians: 'Col', '1-thessalonians': '1 Thess', '2-thessalonians': '2 Thess', '1-timothy': '1 Tim', '2-timothy': '2 Tim',
  revelation: 'Rev',
};
export const shortName = (book) => SHORT[book.slug] ?? null;

export const bookBySlug = (slug) => BOOKS.find((b) => b.slug === slug);
