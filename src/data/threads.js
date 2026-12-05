// Threads follow one question through the New Testament in the order the books were written.
// Each stop is a passage (it opens in Text with its manuscript evidence); the readings set out how
// scholars interpret the whole, from more than one side, without choosing between them.

export const THREADS = [
  {
    id: 'son-of-god',
    title: 'When does Jesus become God’s Son?',
    intro: 'Every New Testament writer calls Jesus God’s Son, but they point to different moments: his resurrection, his baptism, his birth, or before the world began. Read in the order they were written, the passages raise a question scholars still debate.',
    stops: [
      { slug: 'romans', chapter: 1, from: 3, to: 4, says: 'Descended from David by birth, and declared (or appointed) Son of God in power by the resurrection. The Greek word, horizō, can mean either.' },
      { slug: 'philippians', chapter: 2, from: 5, to: 11, says: 'Christ was in the form of God, emptied himself to become human, and was then exalted. Many scholars think Paul is quoting an even older hymn.' },
      { slug: 'mark', chapter: 1, from: 9, to: 11, says: 'At his baptism a voice from heaven says, “You are My beloved Son.” Mark has no birth story.' },
      { slug: 'matthew', chapter: 1, from: 18, to: 23, says: 'Jesus is conceived by the Holy Spirit, and Matthew reads it as the fulfillment of Isaiah.' },
      { slug: 'luke', chapter: 1, from: 31, to: 35, says: 'Because the Holy Spirit will come upon Mary, the child will be called the Son of God.' },
      { slug: 'john', chapter: 1, from: 1, to: 14, says: 'The Word was with God and was God from the beginning, and became flesh.' },
    ],
    readings: [
      {
        view: 'An idea that developed over time',
        summary: 'Many critical scholars see the moment of Jesus’s sonship moving earlier with each writing: from the resurrection, to the baptism, to the birth, to before creation.',
        sources: [
          'Bart D. Ehrman, How Jesus Became God (HarperOne, 2014)',
          'James D. G. Dunn, Christology in the Making (SCM, 1980)',
        ],
      },
      {
        view: 'One belief, told with different emphases',
        summary: 'Others argue that Jesus was worshiped as divine very early, as Philippians 2 already shows within about 25 years, so each writer stresses a different moment of a belief they shared.',
        sources: [
          'Larry W. Hurtado, Lord Jesus Christ (Eerdmans, 2003)',
          'Richard Bauckham, Jesus and the God of Israel (Eerdmans, 2008)',
          'Michael F. Bird and others, How God Became Jesus (Zondervan, 2014)',
        ],
      },
    ],
  },
];
