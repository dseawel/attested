// Authorship of the letters in Paul's name whose authorship is disputed: the case for Paul and the
// case against, as scholars make them. DRAFT, for Dan to rewrite. Each point names its verses
// ([book, chapter, from, to]) so a reader can check it. The measured evidence comes from
// public/data/authorship.json (pipeline/authorship.py).

export const DISPUTED = [
  {
    book: 'ephesians', name: 'Ephesians',
    view: 'Most critical scholars think a follower of Paul wrote it; many others defend Paul.',
    against: [
      { text: 'Long, piled-up sentences unlike Paul’s: 1:3–14 is a single sentence in Greek.', ref: ['ephesians', 1, 3, 14] },
      { text: 'It reads as if to strangers (“I have heard of your faith”), though Acts says Paul spent years in Ephesus.', ref: ['ephesians', 1, 15, 15] },
      { text: '“In Ephesus” is missing from the earliest manuscripts, so it may first have been a general letter.', ref: ['ephesians', 1, 1, 1], evidence: true },
      { text: 'Salvation is already complete (“you have been saved”), where Paul usually speaks of it as future.', ref: ['ephesians', 2, 8, 8] },
      { text: 'It follows Colossians closely, often word for word.', ref: ['ephesians', 6, 21, 22] },
    ],
    for: [
      { text: 'It names Paul as its author, and its vocabulary sits within Paul’s own range (see the chart).', ref: ['ephesians', 1, 1, 1] },
      { text: 'Grace through faith, not works, is Paul’s gospel in a sentence.', ref: ['ephesians', 2, 8, 9] },
      { text: 'A different style could come from a secretary, or from a circular letter meant for many churches.', ref: ['ephesians', 3, 1, 3] },
    ],
  },
  {
    book: 'colossians', name: 'Colossians',
    view: 'Scholars are divided; some think Timothy, named as co-sender, wrote it for Paul.',
    against: [
      { text: 'Christ as the one in whom all things were created and hold together: a more cosmic picture than Paul’s other letters.', ref: ['colossians', 1, 15, 20] },
      { text: 'Believers have already been raised with Christ, where Romans says “we will be.”', ref: ['colossians', 2, 12, 12] },
      { text: 'A household code for wives, children and slaves, of a kind more common in later letters.', ref: ['colossians', 3, 18, 22] },
    ],
    for: [
      { text: 'Its greetings name the same people as Philemon, a letter no one doubts (Onesimus, Archippus, Epaphras).', ref: ['colossians', 4, 7, 17] },
      { text: 'Its vocabulary sits within Paul’s own range (see the chart).', ref: ['colossians', 1, 1, 2] },
      { text: 'Timothy is named as co-sender, which could explain differences in style.', ref: ['colossians', 1, 1, 1] },
    ],
  },
  {
    book: '2-thessalonians', name: '2 Thessalonians',
    view: 'Scholars are closely divided.',
    against: [
      { text: 'Signs must come first, a rebellion and the “man of lawlessness,” where 1 Thessalonians says the day comes suddenly, like a thief.', ref: ['2-thessalonians', 2, 1, 4] },
      { text: 'It follows the outline and wording of 1 Thessalonians closely, as an imitator might.', ref: ['2-thessalonians', 1, 1, 4] },
      { text: 'It warns against letters falsely claiming to be from Paul, and insists on his signature: unusual emphasis if genuine, a clever touch if not.', ref: ['2-thessalonians', 3, 17, 17] },
    ],
    for: [
      { text: 'Its vocabulary sits squarely within Paul’s range, among the closest of all (see the chart).', ref: ['2-thessalonians', 1, 1, 2] },
      { text: 'It could be Paul correcting a misunderstanding of his first letter soon after writing it.', ref: ['2-thessalonians', 2, 1, 2] },
    ],
  },
  {
    book: '1-timothy', name: '1 Timothy', group: 'pastorals',
    view: 'Most critical scholars think the three Pastoral Letters were written after Paul’s death; others defend Paul.',
    against: [
      { text: 'About 29% of its words in any stretch never appear in Paul’s other letters, more than letters nobody thinks Paul wrote (see the chart).', ref: ['1-timothy', 1, 3, 7] },
      { text: 'Words Paul never uses: “godliness,” “sound” teaching, God as “Savior.”', ref: ['1-timothy', 2, 1, 4] },
      { text: 'Church offices are settled, with qualifications for overseers and deacons.', ref: ['1-timothy', 3, 1, 13] },
      { text: 'Women must learn in silence and may not teach, where Paul greets women as coworkers and a deacon.', ref: ['1-timothy', 2, 11, 15] },
      { text: '“The faith” has become a body of teaching to guard.', ref: ['1-timothy', 6, 20, 21] },
    ],
    for: [
      { text: 'Written to a single coworker on church order, it would naturally use different words.', ref: ['1-timothy', 1, 1, 2] },
      { text: 'Paul may have used a secretary, and been older, facing new problems.', ref: ['1-timothy', 1, 12, 16] },
    ],
  },
  {
    book: '2-timothy', name: '2 Timothy', group: 'pastorals',
    view: 'Usually grouped with 1 Timothy and Titus, though some scholars think it the most likely of the three to be Paul’s.',
    against: [
      { text: 'Its vocabulary is as far from Paul’s as 1 Timothy’s (see the chart).', ref: ['2-timothy', 1, 3, 7] },
      { text: 'Jesus’ “appearing” (epiphaneia), where Paul’s own letters speak of his “coming” (parousia).', ref: ['2-timothy', 4, 1, 1] },
    ],
    for: [
      { text: 'Vivid personal details are hard to imagine inventing: a cloak left at Troas, the books and parchments.', ref: ['2-timothy', 4, 9, 13] },
      { text: '“Only Luke is with me”: perhaps Luke helped write it.', ref: ['2-timothy', 4, 11, 11] },
      { text: 'A farewell from prison, as Paul faced death.', ref: ['2-timothy', 4, 6, 8] },
    ],
  },
  {
    book: 'titus', name: 'Titus', group: 'pastorals',
    view: 'Usually grouped with 1 and 2 Timothy.',
    against: [
      { text: 'Its vocabulary is as far from Paul’s as 1 and 2 Timothy’s (see the chart).', ref: ['titus', 1, 1, 4] },
      { text: 'God and Jesus are both called “Savior” again and again, a title Paul uses only once.', ref: ['titus', 2, 10, 14] },
      { text: 'Elders are appointed in every town, with set qualifications.', ref: ['titus', 1, 5, 9] },
    ],
    for: [
      { text: 'It could reflect a mission on Crete not recorded in Acts, after the end of Acts.', ref: ['titus', 1, 5, 5] },
    ],
  },
];

export const AUTHORSHIP_NOTES = [
  'Writing in a famous teacher’s name was a known practice in the ancient world, and not always meant to deceive.',
  'Paul used secretaries (Romans 16:22) and named co-senders, so style alone can’t prove or disprove authorship.',
  'The earliest copy of Paul’s letters, 𝔓46 (about 200 CE), doesn’t include 1–2 Timothy or Titus, though its last pages are lost.',
];
