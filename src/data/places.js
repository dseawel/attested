// Study › Maps. Each place lists what happened there, each with the verse it rests on.
// `sure`: the text itself says so (a solid dot), or it's tradition / scholars' best guess (a hollow dot).
// lon/lat are the ancient site (or, for a region, its capital).

export const WRITTEN = [
  { id: 'rome', name: 'Rome', lon: 12.48, lat: 41.89, label: 'right', items: [
    { sure: true, text: 'Paul’s letter to the Romans was sent here.', ref: ['romans', 1, 7] },
    { sure: true, text: '2 Timothy pictures Paul as a prisoner here.', ref: ['2-timothy', 1, 17] },
    { sure: false, text: '1 Peter sends greetings from “Babylon”, which many read as a code name for Rome.', ref: ['1-peter', 5, 13] },
    { sure: false, text: 'Early tradition (Papias, Irenaeus) says Mark was written here; many scholars suggest Syria or Galilee instead.', ref: ['mark', 1, 1] },
  ] },
  { id: 'thessalonica', name: 'Thessalonica', lon: 22.94, lat: 40.64, label: 'left', items: [
    { sure: true, text: '1 Thessalonians was sent here: probably the oldest book in the New Testament, about 49–50 CE.', ref: ['1-thessalonians', 1, 1] },
    { sure: true, text: '2 Thessalonians was sent here (whether Paul wrote it is disputed).', ref: ['2-thessalonians', 1, 1] },
  ] },
  { id: 'philippi', name: 'Philippi', lon: 24.28, lat: 41.01, label: 'right', items: [
    { sure: true, text: 'Philippians was sent here, written from prison. Where Paul was held isn’t said: Rome, Ephesus and Caesarea are all proposed.', ref: ['philippians', 1, 1] },
  ] },
  { id: 'corinth', name: 'Corinth', lon: 22.88, lat: 37.91, label: 'left', items: [
    { sure: true, text: '1 Corinthians was sent here.', ref: ['1-corinthians', 1, 2] },
    { sure: true, text: '2 Corinthians was sent here.', ref: ['2-corinthians', 1, 1] },
    { sure: false, text: 'Romans was probably written here or nearby: it commends Phoebe of Cenchreae, Corinth’s port.', ref: ['romans', 16, 1] },
  ] },
  { id: 'crete', name: 'Crete', lon: 24.95, lat: 35.06, label: 'right', items: [
    { sure: true, text: 'Titus was left on Crete to organize its churches.', ref: ['titus', 1, 5] },
  ] },
  { id: 'patmos', name: 'Patmos', lon: 26.55, lat: 37.31, label: 'left', items: [
    { sure: true, text: 'Revelation: “I, John … was on the island called Patmos.”', ref: ['revelation', 1, 9] },
  ] },
  { id: 'ephesus', name: 'Ephesus', lon: 27.34, lat: 37.94, label: 'left', items: [
    { sure: true, text: 'Paul wrote 1 Corinthians here.', ref: ['1-corinthians', 16, 8] },
    { sure: true, text: 'The first of Revelation’s letters to seven churches.', ref: ['revelation', 2, 1] },
    { sure: true, text: '1 Timothy: Timothy was left here.', ref: ['1-timothy', 1, 3] },
    { sure: false, text: 'Ephesians: the words “in Ephesus” are missing from the oldest copies, so it may first have been a letter for several churches. See the evidence.', ref: ['ephesians', 1, 1] },
    { sure: false, text: 'Tradition (Irenaeus) places John’s Gospel here.', ref: ['john', 1, 1] },
  ] },
  { id: 'smyrna', name: 'Smyrna', lon: 27.14, lat: 38.42, minor: true, items: [
    { sure: true, text: 'One of Revelation’s seven churches.', ref: ['revelation', 2, 8] },
  ] },
  { id: 'pergamum', name: 'Pergamum', lon: 27.18, lat: 39.13, minor: true, items: [
    { sure: true, text: 'One of Revelation’s seven churches.', ref: ['revelation', 2, 12] },
  ] },
  { id: 'thyatira', name: 'Thyatira', lon: 27.84, lat: 38.92, minor: true, items: [
    { sure: true, text: 'One of Revelation’s seven churches.', ref: ['revelation', 2, 18] },
  ] },
  { id: 'sardis', name: 'Sardis', lon: 28.04, lat: 38.49, minor: true, items: [
    { sure: true, text: 'One of Revelation’s seven churches.', ref: ['revelation', 3, 1] },
  ] },
  { id: 'philadelphia', name: 'Philadelphia', lon: 28.52, lat: 38.35, minor: true, items: [
    { sure: true, text: 'One of Revelation’s seven churches.', ref: ['revelation', 3, 7] },
  ] },
  { id: 'colossae', name: 'Colossae and Laodicea', lon: 29.18, lat: 37.81, label: 'right', short: 'Colossae', items: [
    { sure: true, text: 'Colossians was sent to Colossae (whether Paul wrote it is disputed).', ref: ['colossians', 1, 2] },
    { sure: true, text: 'It mentions a letter to nearby Laodicea, now lost.', ref: ['colossians', 4, 16] },
    { sure: true, text: 'Laodicea is the last of Revelation’s seven churches.', ref: ['revelation', 3, 14] },
    { sure: false, text: 'Philemon probably lived in Colossae: his slave Onesimus is called “one of you” there.', ref: ['colossians', 4, 9] },
  ] },
  { id: 'galatia', name: 'Galatia', lon: 32.86, lat: 39.93, label: 'right', items: [
    { sure: true, text: 'Galatians was sent to “the churches of Galatia”, a region (shown at its capital, Ancyra).', ref: ['galatians', 1, 2] },
    { sure: true, text: '1 Peter was sent to believers across Asia Minor, Galatia among them.', ref: ['1-peter', 1, 1] },
  ] },
  { id: 'antioch', name: 'Antioch', lon: 36.16, lat: 36.2, label: 'left', items: [
    { sure: false, text: 'Many scholars think Matthew was written here, though the evidence is indirect.', ref: ['matthew', 1, 1] },
  ] },
];

// Where our copies were found. Witness ids come from the manuscript list (witnesses.json);
// `match` picks them out by name.
export const FOUND = [
  { id: 'oxyrhynchus', name: 'Oxyrhynchus', lon: 30.65, lat: 28.53, label: 'left', sure: true, match: /P\.\s?Oxy/,
    text: 'The town’s rubbish heaps held hundreds of thousands of papyrus scraps, dug up between 1896 and 1907. More of Attested’s manuscripts come from here than from anywhere else.' },
  { id: 'antinoopolis', name: 'Antinoopolis', lon: 30.88, lat: 27.81, label: 'right', sure: true, match: /P\.\s?Ant\./,
    text: 'A city on the Nile whose excavated papyri are published as P. Ant.' },
  { id: 'sinai', name: 'St Catherine’s, Sinai', lon: 33.98, lat: 28.56, label: 'right', sure: true, ids: ['01', '0323'],
    text: 'Codex Sinaiticus, one of the two oldest complete Bibles, was found at this monastery between 1844 and 1859. A Syriac palimpsest (reused parchment) with Greek beneath was found here in 1892.' },
  { id: 'dishna', name: 'Near Dishna', lon: 32.47, lat: 26.13, label: 'right', sure: false, ids: ['P66', 'P72', 'P75'],
    text: 'The Bodmer papyri, among them P66 and P75 of John and Luke, were found here in 1952, by the most accepted account.' },
];

// Where the best-known copies are kept today (off this map, mostly in Europe).
export const KEPT = [
  { place: 'Vatican Library, Rome', what: 'Codex Vaticanus; P75 (since 2007); P72’s 1–2 Peter' },
  { place: 'British Library, London', what: 'Codex Sinaiticus (most of it; other leaves are in Leipzig, St Petersburg and at Sinai) and Codex Alexandrinus' },
  { place: 'Chester Beatty Library, Dublin', what: 'P45, P46 and P47 (some leaves of P46 are at the University of Michigan)' },
  { place: 'Bodmer Library, near Geneva', what: 'P66, and P72’s Jude' },
  { place: 'John Rylands Library, Manchester', what: 'P52, the earliest fragment of John, and P32' },
  { place: 'Oxford', what: 'Most of the Oxyrhynchus papyri, owned by the Egypt Exploration Society' },
  { place: 'Freer Gallery, Washington DC', what: 'Codex Washingtonianus' },
];
