// Origins › Maps › Paul's travels, two ways: as Acts tells them, and as Paul's own letters do.
// The two don't always agree, and where they don't, both are shown with their verses.
// Every stop carries the verse that puts Paul there. lon/lat are the ancient sites. `nudge`: degrees of
// longitude a pin moves on phones, where Athens and Corinth would otherwise sit on top of each other.

export const PAUL_PLACES = {
  damascus: { name: 'Damascus', lon: 36.29, lat: 33.51, label: 'left' },
  arabia: { name: 'Arabia', lon: 36.9, lat: 32.2, label: 'left', note: 'The Nabataean kingdom, east and south of Damascus. Where in it Paul went isn’t said.' },
  jerusalem: { name: 'Jerusalem', lon: 35.23, lat: 31.78, label: 'left' },
  caesarea: { name: 'Caesarea', lon: 34.89, lat: 32.5, label: 'left', minor: true },
  tyre: { name: 'Tyre', lon: 35.2, lat: 33.27, label: 'left', minor: true },
  sidon: { name: 'Sidon', lon: 35.37, lat: 33.56, label: 'left', minor: true },
  tarsus: { name: 'Tarsus', lon: 34.9, lat: 36.92, label: 'left' },
  antioch: { name: 'Antioch', lon: 36.16, lat: 36.2, label: 'right' },
  salamis: { name: 'Salamis', lon: 33.9, lat: 35.18, label: 'right', minor: true },
  paphos: { name: 'Paphos', lon: 32.41, lat: 34.76, label: 'left', minor: true },
  perga: { name: 'Perga', lon: 30.85, lat: 36.96, label: 'left', minor: true },
  pisidia: { name: 'Pisidian Antioch', lon: 31.19, lat: 38.31, label: 'left', minor: true },
  iconium: { name: 'Iconium', lon: 32.49, lat: 37.87, label: 'right', minor: true },
  lystra: { name: 'Lystra', lon: 32.37, lat: 37.58, label: 'left', minor: true },
  derbe: { name: 'Derbe', lon: 33.36, lat: 37.35, label: 'right', minor: true },
  galatia: { name: 'Galatia', lon: 32.86, lat: 39.93, label: 'right', note: 'The region around Ancyra (Ankara). Whether Paul’s “Galatians” lived here or in the southern cities of the Roman province, like Lystra and Iconium, is debated.' },
  troas: { name: 'Troas', lon: 26.16, lat: 39.75, label: 'left', minor: true },
  philippi: { name: 'Philippi', lon: 24.28, lat: 41.01, label: 'right' },
  thessalonica: { name: 'Thessalonica', lon: 22.94, lat: 40.64, label: 'left' },
  berea: { name: 'Berea', lon: 22.2, lat: 40.52, label: 'left', minor: true },
  athens: { name: 'Athens', lon: 23.73, lat: 37.98, label: 'right', nudge: 0.7 },
  corinth: { name: 'Corinth', lon: 22.88, lat: 37.91, label: 'left', nudge: -0.6 },
  ephesus: { name: 'Ephesus', lon: 27.34, lat: 37.94, label: 'right' },
  miletus: { name: 'Miletus', lon: 27.28, lat: 37.53, label: 'left', minor: true },
  rhodes: { name: 'Rhodes', lon: 28.23, lat: 36.44, label: 'left', minor: true },
  patara: { name: 'Patara', lon: 29.32, lat: 36.27, label: 'right', minor: true },
  myra: { name: 'Myra', lon: 29.98, lat: 36.26, label: 'right', minor: true },
  crete: { name: 'Fair Havens, Crete', lon: 24.78, lat: 34.93, label: 'right', minor: true },
  malta: { name: 'Malta', lon: 14.45, lat: 35.88, label: 'right' },
  syracuse: { name: 'Syracuse', lon: 15.29, lat: 37.08, label: 'right', minor: true },
  rhegium: { name: 'Rhegium', lon: 15.65, lat: 38.11, label: 'right', minor: true },
  puteoli: { name: 'Puteoli', lon: 14.12, lat: 40.82, label: 'right', minor: true },
  rome: { name: 'Rome', lon: 12.48, lat: 41.89, label: 'right' },
  spain: { name: 'Spain', lon: 9.8, lat: 40.6, label: 'right', edge: true, note: 'Off the map to the west. Paul planned to go; whether he ever did is unknown.' },
};

// Acts: a stop is [place, chapter, verse].
export const ACTS = [
  { id: 'early', name: 'Early years', stops: [['damascus', 9, 19], ['jerusalem', 9, 26], ['caesarea', 9, 30], ['tarsus', 9, 30], ['antioch', 11, 26], ['jerusalem', 11, 30], ['antioch', 12, 25]] },
  { id: 'j1', name: 'First journey', stops: [['antioch', 13, 4], ['salamis', 13, 5], ['paphos', 13, 6], ['perga', 13, 13], ['pisidia', 13, 14], ['iconium', 13, 51], ['lystra', 14, 6], ['derbe', 14, 20], ['lystra', 14, 21], ['iconium', 14, 21], ['pisidia', 14, 21], ['perga', 14, 25], ['antioch', 14, 26], ['jerusalem', 15, 2], ['antioch', 15, 30]] },
  { id: 'j2', name: 'Second journey', stops: [['antioch', 15, 36], ['tarsus', 15, 41], ['derbe', 16, 1], ['lystra', 16, 1], ['troas', 16, 8], ['philippi', 16, 12], ['thessalonica', 17, 1], ['berea', 17, 10], ['athens', 17, 15], ['corinth', 18, 1], ['ephesus', 18, 19], ['caesarea', 18, 22], ['jerusalem', 18, 22], ['antioch', 18, 22]] },
  { id: 'j3', name: 'Third journey', stops: [['antioch', 18, 23], ['galatia', 18, 23], ['ephesus', 19, 1], ['philippi', 20, 1], ['corinth', 20, 2], ['philippi', 20, 6], ['troas', 20, 6], ['miletus', 20, 15], ['rhodes', 21, 1], ['patara', 21, 1], ['tyre', 21, 3], ['caesarea', 21, 8], ['jerusalem', 21, 15]] },
  { id: 'rome', name: 'To Rome, as a prisoner', stops: [['caesarea', 24, 27], ['sidon', 27, 3], ['myra', 27, 5], ['crete', 27, 8], ['malta', 28, 1], ['syracuse', 28, 12], ['rhegium', 28, 13], ['puteoli', 28, 13], ['rome', 28, 16]] },
];

// Paul's letters: what he says himself. A stop is [place, book, chapter, verse, planned?].
// Only the early years come in a stated order; the rest are grouped by letter.
export const LETTERS = [
  { id: 'gal', name: 'His early years (Galatians 1–2)', stops: [['damascus', 'galatians', 1, 17], ['arabia', 'galatians', 1, 17], ['damascus', 'galatians', 1, 17], ['jerusalem', 'galatians', 1, 18], ['tarsus', 'galatians', 1, 21], ['antioch', 'galatians', 1, 21], ['jerusalem', 'galatians', 2, 1], ['antioch', 'galatians', 2, 11]] },
  { id: 'thess', name: 'Macedonia and Greece (1 Thessalonians)', stops: [['philippi', '1-thessalonians', 2, 2], ['thessalonica', '1-thessalonians', 2, 2], ['athens', '1-thessalonians', 3, 1]] },
  { id: 'cor', name: 'Ephesus and Corinth (1 and 2 Corinthians)', stops: [['corinth', '2-corinthians', 11, 9], ['ephesus', '1-corinthians', 16, 8], ['corinth', '2-corinthians', 2, 1], ['ephesus', '1-corinthians', 16, 8], ['troas', '2-corinthians', 2, 12], ['philippi', '2-corinthians', 2, 13], ['corinth', '2-corinthians', 13, 1]] },
  { id: 'rom', name: 'His plans (Romans 15)', stops: [['corinth', 'romans', 15, 26], ['jerusalem', 'romans', 15, 25, true], ['rome', 'romans', 15, 24, true], ['spain', 'romans', 15, 28, true]] },
];
// Places Paul mentions with no route to draw.
export const LETTER_SPOTS = [['galatia', 'galatians', 4, 13]];

// Where the two accounts disagree. Each side gives its verse.
export const CONFLICTS = {
  damascus: [
    { topic: 'Where he went first',
      acts: { text: 'Paul stays in Damascus some days, then goes to Jerusalem.', ref: ['acts', 9, 19] },
      paul: { text: 'He did not go to Jerusalem: he went to Arabia, came back to Damascus, and reached Jerusalem only after three years.', ref: ['galatians', 1, 17, 18] } },
    { topic: 'Who tried to arrest him',
      acts: { text: 'The Jews of Damascus plot to kill him; he escapes over the wall in a basket.', ref: ['acts', 9, 23] },
      paul: { text: 'King Aretas’ governor guarded the city to arrest him; he escaped in a basket.', ref: ['2-corinthians', 11, 32, 33] } },
  ],
  jerusalem: [
    { topic: 'His first visit',
      acts: { text: 'Barnabas brings him to “the apostles”, and he moves about Jerusalem freely, preaching.', ref: ['acts', 9, 27, 28] },
      paul: { text: 'Fifteen days, seeing only Cephas and James, and still unknown by face to the churches of Judea. He swears he isn’t lying.', ref: ['galatians', 1, 18, 22] } },
    { topic: 'How many visits',
      acts: { text: 'A second visit bringing famine relief, before the meeting about circumcision.', ref: ['acts', 11, 30] },
      paul: { text: 'His next visit came fourteen years later. Scholars disagree on which visit in Acts this matches.', ref: ['galatians', 2, 1] } },
  ],
  athens: [
    { topic: 'Where Timothy was',
      acts: { text: 'Silas and Timothy stay behind in Berea and rejoin Paul only in Corinth.', ref: ['acts', 17, 14, 15] },
      paul: { text: 'Paul writes as if Timothy was with him in Athens: he sent Timothy from there back to Thessalonica.', ref: ['1-thessalonians', 3, 1, 2] } },
  ],
  corinth: [
    { topic: 'How many visits',
      acts: { text: 'Two stays: when he founds the church, and three months in Greece years later.', ref: ['acts', 20, 2, 3] },
      paul: { text: 'A “painful visit” Acts doesn’t mention, and then “the third time I am coming to you”.', ref: ['2-corinthians', 13, 1] } },
  ],
};
