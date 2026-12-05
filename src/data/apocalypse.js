// Study › What did they say? › Apocalypse. The genre, where it appears, who it was written for,
// the debate over Jesus as an apocalyptic prophet, and how Revelation has been read.
// A summary of common scholarly positions, drafted for this app; every point that rests on a verse links to it.

// What marks a book as an apocalypse (after John J. Collins's widely used definition, 1979).
export const TRAITS = [
  { name: 'A vision, explained', text: 'A heavenly guide, usually an angel, shows the seer what is hidden and tells him what it means.', ref: ['revelation', 17, 7] },
  { name: 'Beasts are empires', text: 'Monsters with horns and heads stand for kings and kingdoms. Revelation’s sea-beast is built from the four beasts of Daniel 7.', ref: ['revelation', 13, 1] },
  { name: 'Numbers are code', text: 'Seven, twelve, “a time, times and half a time”, and the number of the beast all carry meaning.', ref: ['revelation', 13, 18] },
  { name: 'An ancient name', text: 'Most are written under the name of a hero of old, such as Daniel or Enoch. Revelation is unusual: its writer uses his own name.', ref: ['jude', 1, 14] },
  { name: 'History as prophecy', text: 'Past events are “foretold”, so the predictions still to come sound trustworthy. Daniel 11 does this with the wars of the Greek kings.' },
  { name: 'The end is near', text: 'God is about to overturn the empire and set things right, soon, within the readers’ lifetime.', ref: ['revelation', 1, 3] },
];

export const WHERE = {
  outside: [
    { name: 'Daniel 7–12', text: 'The only full apocalypse in the Hebrew Bible, which files it among the Writings, not the Prophets.' },
    { name: '1 Enoch', text: 'Visions credited to Adam’s descendant Enoch, parts from the 200s BCE. Jude quotes it as prophecy.', ref: ['jude', 1, 14] },
    { name: '4 Ezra and 2 Baruch', text: 'Jewish apocalypses written around 100, wrestling with the Temple’s destruction.' },
    { name: 'The Apocalypse of Peter', text: 'A Christian apocalypse of the 100s that some churches read as scripture, until it fell out of the canon.', canon: true },
  ],
  inside: [
    { name: 'Mark 13', text: 'Jesus’ speech on the Mount of Olives, often called the “Little Apocalypse”.', ref: ['mark', 13, 1, 37] },
    { name: 'Matthew 24–25 and Luke 21', text: 'Their reworkings of Mark 13.', ref: ['matthew', 24, 1, 51] },
    { name: '1 Thessalonians 4–5', text: 'Paul’s earliest letter: the Lord will come, and “we who are alive” will meet him.', ref: ['1-thessalonians', 4, 13, 18] },
    { name: '2 Thessalonians 2', text: 'The “man of lawlessness” must come first.', ref: ['2-thessalonians', 2, 1, 12] },
    { name: 'Revelation', text: 'The only full apocalypse in the New Testament.', ref: ['revelation', 1, 1, 8] },
  ],
};

// Who each was written for, in date order.
export const AUDIENCES = [
  { when: 'About 165 BCE', text: 'Daniel, for Jews persecuted by the Greek king Antiochus IV, who set up a pagan altar in the Temple. Most scholars date it here because its “predictions” are accurate up to his persecution and wrong about his death.' },
  { when: 'About 50', text: 'Paul, for converts in Thessalonica grieving members who had died before the Lord came back.', ref: ['1-thessalonians', 4, 15] },
  { when: 'About 70', text: 'Mark 13, as Rome crushes the Jewish revolt. Its “abomination of desolation” comes from Daniel, with a nudge to the reader to work out what it means now.', ref: ['mark', 13, 14] },
  { when: '80s', text: 'Luke rewrites the same line as “Jerusalem surrounded by armies”, which many read as a sign he wrote after the city fell.', ref: ['luke', 21, 20], gp: '216' },
  { when: 'About 95', text: 'Revelation, for seven churches in Asia Minor under Roman rule, where at least one Christian had already been killed.', ref: ['revelation', 2, 13] },
];

export const JESUS = {
  yes: {
    who: 'Albert Schweitzer (1906), E. P. Sanders, Dale Allison, Bart Ehrman',
    points: [
      { text: 'Jesus promises that some standing there will see the kingdom come,', ref: ['mark', 9, 1] },
      { text: 'and that “this generation” will see it all.', ref: ['mark', 13, 30] },
      { text: 'He was baptized by John the Baptist, who preached that “the axe lies ready at the root of the trees”,', ref: ['matthew', 3, 10] },
      { text: 'and his first followers, Paul included, expected the end in their own lifetimes.', ref: ['1-corinthians', 7, 29] },
      { text: 'Sayings that embarrassed later Christians, because the end didn’t come, are unlikely to have been made up.' },
    ],
  },
  no: {
    who: 'Marcus Borg, John Dominic Crossan, the Jesus Seminar',
    points: [
      { text: 'Jesus speaks of the kingdom as already present,', ref: ['luke', 17, 21] },
      { text: 'and his parables and wisdom sayings teach how to live now, not how to wait for the end.' },
      { text: 'The end-time sayings may come from his followers, who read his death and resurrection through Daniel.', ref: ['mark', 14, 62] },
      { text: 'The Gospel of Thomas, a sayings collection some date early, has almost no end-time teaching.' },
    ],
  },
};

// The main ways Revelation has been read.
export const READINGS = [
  { name: 'About its own time', who: 'Most academic scholars',
    text: 'A coded message of hope to churches under Rome. “Babylon” is Rome, the city on seven hills, and the beast’s number spells an emperor’s name.', ref: ['revelation', 17, 9] },
  { name: 'About the future', who: 'Popular in much of evangelical Christianity',
    text: 'Mostly events still to come before Jesus returns: a time of tribulation, the Antichrist, a final battle. Dispensational readings (the “rapture”, the Left Behind novels) belong here.', ref: ['revelation', 4, 1] },
  { name: 'A map of church history', who: 'Common from the Middle Ages to the 1800s',
    text: 'The visions run in order through history from the apostles to the end. Many Reformers read the beast as the papacy. Few hold this today.', ref: ['revelation', 13, 1] },
  { name: 'A timeless picture', who: 'Many readers, often mixed with the others',
    text: 'Not a timetable but a picture of the struggle between good and evil, and of God’s final victory, true in every age.', ref: ['revelation', 21, 4] },
];
