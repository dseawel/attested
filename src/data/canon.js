// Which early lists and Bibles included which books. Each list: who or what, when, what it is.
// Each cell: Y included, D disputed or doubted, N rejected (or "not for church reading"),
// P probably (in lines now lost), L lost (a damaged manuscript, whether it held the book is unknown),
// '' not listed. Notes explain a cell where the source says something specific.
// Sources: the lists themselves as summarized in standard references (Bruce Metzger, The Canon of
// the New Testament; Lee McDonald, The Formation of the Biblical Canon; Bart Ehrman, Lost Scriptures).

export const LISTS = [
  { id: 'marcion', name: 'Marcion', date: 'c. 140', about: 'A teacher in Rome. His list is known only from his critics: one Gospel (a shortened Luke) and ten letters of Paul.' },
  { id: 'muratorian', name: 'Muratorian Fragment', date: 'late 2nd c.?', about: 'A Latin list surviving in an 8th-century copy, its opening lines lost. Most date it to about 170–200; some argue for the 4th century.' },
  { id: 'eusebius', name: 'Eusebius', date: 'c. 325', about: 'Church History 3.25 sorts books into accepted, disputed (though known to most) and spurious.' },
  { id: 'sinaiticus', name: 'Codex Sinaiticus', date: 'c. 350', about: 'The oldest complete New Testament manuscript. It ends with Barnabas and the Shepherd of Hermas.' },
  { id: 'vaticanus', name: 'Codex Vaticanus', date: 'c. 350', about: 'A great Bible manuscript that breaks off at Hebrews 9:14; its last pages are lost.' },
  { id: 'cyril', name: 'Cyril of Jerusalem', date: 'c. 350', about: 'Catechetical Lectures 4.36: 26 books, without Revelation. Anything else, he tells new believers, is of secondary rank.' },
  { id: 'athanasius', name: 'Athanasius', date: '367', about: 'His 39th Easter letter: the first list of exactly the 27 books.' },
  { id: 'carthage', name: 'Council of Carthage', date: '397', about: 'A North African council confirming the 27 books.' },
  { id: 'alexandrinus', name: 'Codex Alexandrinus', date: '5th c.', about: 'A Bible manuscript with all 27 books, followed by 1 and 2 Clement.' },
  { id: 'peshitta', name: 'Syriac Peshitta', date: '5th c.', about: 'The Bible of the Syriac-speaking churches: 22 books.' },
];

const ALL = 'marcion muratorian eusebius sinaiticus vaticanus cyril athanasius carthage alexandrinus peshitta'.split(' ');
// A row: the default for every list, then the exceptions.
const row = (base, except = {}) => Object.fromEntries(ALL.map((l) => [l, except[l] ?? base]));
const LATER = { sinaiticus: 'Y', vaticanus: 'Y', cyril: 'Y', athanasius: 'Y', carthage: 'Y', alexandrinus: 'Y', peshitta: 'Y' };
const PAUL10 = { marcion: 'Y', muratorian: 'Y', eusebius: 'Y', ...LATER };

export const GROUPS = [
  {
    title: 'Gospels and Acts',
    rows: [
      { book: 'matthew', name: 'Matthew', cells: row('Y', { marcion: '', muratorian: 'P' }), notes: { muratorian: 'The list’s opening lines are lost; it begins mid-sentence before naming Luke “the third Gospel.”' } },
      { book: 'mark', name: 'Mark', cells: row('Y', { marcion: '', muratorian: 'P' }), notes: { muratorian: 'Probably in the lost opening lines.' } },
      { book: 'luke', name: 'Luke', cells: row('Y'), notes: { marcion: 'His own shortened version, without the birth stories.' } },
      { book: 'john', name: 'John', cells: row('Y', { marcion: '' }) },
      { book: 'acts', name: 'Acts', cells: row('Y', { marcion: '' }) },
    ],
  },
  {
    title: 'Letters of Paul',
    rows: [
      ...[['romans', 'Romans'], ['1-corinthians', '1 Corinthians'], ['2-corinthians', '2 Corinthians'], ['galatians', 'Galatians']]
        .map(([book, name]) => ({ book, name, cells: row('', PAUL10) })),
      { book: 'ephesians', name: 'Ephesians', cells: row('', PAUL10), notes: { marcion: 'Under the title “to the Laodiceans.”' } },
      ...[['philippians', 'Philippians'], ['colossians', 'Colossians'], ['1-thessalonians', '1 Thessalonians'], ['2-thessalonians', '2 Thessalonians']]
        .map(([book, name]) => ({ book, name, cells: row('', PAUL10) })),
      ...[['1-timothy', '1 Timothy'], ['2-timothy', '2 Timothy'], ['titus', 'Titus']]
        .map(([book, name]) => ({ book, name, cells: row('', { muratorian: 'Y', eusebius: 'Y', ...LATER, vaticanus: 'L' }) })),
      { book: 'philemon', name: 'Philemon', cells: row('', { ...PAUL10, vaticanus: 'L' }) },
    ],
  },
  {
    title: 'Hebrews and the general letters',
    rows: [
      { book: 'hebrews', name: 'Hebrews', cells: row('', { eusebius: 'Y', ...LATER }), notes: { eusebius: 'Counted with Paul’s letters, though he notes the church in Rome disputed it.', vaticanus: 'Breaks off at 9:14; the rest of the manuscript is lost.' } },
      { book: 'james', name: 'James', cells: row('', { eusebius: 'D', ...LATER }), notes: { eusebius: 'Disputed, though known to most.' } },
      { book: '1-peter', name: '1 Peter', cells: row('', { eusebius: 'Y', ...LATER }) },
      { book: '2-peter', name: '2 Peter', cells: row('', { eusebius: 'D', ...LATER, peshitta: '' }), notes: { eusebius: 'Disputed, though known to most.' } },
      { book: '1-john', name: '1 John', cells: row('', { muratorian: 'Y', eusebius: 'Y', ...LATER }) },
      { book: '2-john', name: '2 John', cells: row('', { muratorian: 'Y', eusebius: 'D', ...LATER, peshitta: '' }), notes: { muratorian: '“Two letters of John”; which two is unclear.', eusebius: 'Disputed, though known to most.' } },
      { book: '3-john', name: '3 John', cells: row('', { eusebius: 'D', ...LATER, peshitta: '' }), notes: { eusebius: 'Disputed, though known to most.' } },
      { book: 'jude', name: 'Jude', cells: row('', { muratorian: 'Y', eusebius: 'D', ...LATER, peshitta: '' }), notes: { eusebius: 'Disputed, though known to most.' } },
    ],
  },
  {
    title: 'Revelation',
    rows: [
      { book: 'revelation', name: 'Revelation', cells: row('', { muratorian: 'Y', eusebius: 'D', ...LATER, vaticanus: 'L', cyril: '', peshitta: '' }), notes: { eusebius: 'Accepted “if it seem proper,” and also listed among the spurious: opinion was divided.' } },
    ],
  },
  {
    title: 'Books that nearly made it',
    rows: [
      { name: 'Wisdom of Solomon', cells: row('', { muratorian: 'Y', athanasius: 'N' }), notes: { muratorian: 'Listed among the New Testament books.', athanasius: 'Recommended for reading, but not part of the canon.' } },
      { name: 'Apocalypse of Peter', cells: row('', { muratorian: 'D', eusebius: 'N' }), notes: { muratorian: '“Some of us will not allow it to be read in church.”', eusebius: 'Spurious.' } },
      { name: 'Shepherd of Hermas', cells: row('', { muratorian: 'N', eusebius: 'N', sinaiticus: 'Y', athanasius: 'N' }), notes: { muratorian: 'May be read, but not publicly in church.', eusebius: 'Spurious.', sinaiticus: 'Copied after Revelation and Barnabas.', athanasius: 'Recommended for new believers to read, but not part of the canon.' } },
      { name: 'Epistle of Barnabas', cells: row('', { eusebius: 'N', sinaiticus: 'Y' }), notes: { eusebius: 'Spurious.', sinaiticus: 'Copied right after Revelation.' } },
      { name: 'Didache', cells: row('', { eusebius: 'N', athanasius: 'N' }), notes: { eusebius: 'Spurious.', athanasius: 'Recommended for new believers to read, but not part of the canon.' } },
      { name: 'Acts of Paul', cells: row('', { eusebius: 'N' }), notes: { eusebius: 'Spurious.' } },
      { name: '1 Clement', cells: row('', { alexandrinus: 'Y' }), notes: { alexandrinus: 'Copied after Revelation.' } },
      { name: '2 Clement', cells: row('', { alexandrinus: 'Y' }), notes: { alexandrinus: 'Copied after 1 Clement; the end is lost.' } },
    ],
  },
];

// The books debated longest, in brief, each with a verse to read.
export const DEBATED = [
  { book: 'hebrews', name: 'Hebrews', ref: ['hebrews', 13, 22, 25], text: 'Anonymous. The East counted it among Paul’s letters; the West long doubted it, and the Muratorian list leaves it out. Accepted as Paul’s by the late 4th century; few scholars today think he wrote it.' },
  { book: 'james', name: 'James', ref: ['james', 2, 24, 24], text: 'Rarely quoted before the 3rd century, and “disputed” for Eusebius. Its “not by faith alone” later led Luther to call it “an epistle of straw.”' },
  { book: '2-peter', name: '2 Peter', ref: ['2-peter', 3, 15, 16], text: 'Hardly cited before the 3rd century, and its Greek differs from 1 Peter’s. It already speaks of Paul’s letters as Scripture.' },
  { book: '2-john', name: '2 and 3 John', ref: ['3-john', 1, 1, 1], text: 'Short personal notes from “the elder,” rarely quoted; disputed for Eusebius and missing from the Syriac Bible.' },
  { book: 'jude', name: 'Jude', ref: ['jude', 1, 14, 15], text: 'It quotes the book of 1 Enoch as prophecy, which led some, Jerome reports, to reject it.' },
  { book: 'revelation', name: 'Revelation', ref: ['revelation', 1, 1, 4], text: 'Widely accepted early in the West but doubted in the East, where in the 3rd century Dionysius of Alexandria argued its Greek showed a different author from John’s Gospel. Cyril leaves it out, and so does the Syriac Bible.' },
];
