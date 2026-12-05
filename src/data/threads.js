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
  {
    id: 'end',
    title: 'When will the end come?',
    intro: 'The earliest writings expect the end very soon, within their readers’ lifetimes. Read in order, the passages show how later writers handled the wait.',
    stops: [
      { slug: '1-thessalonians', chapter: 4, from: 15, to: 17, says: 'Paul writes as if he expects to be among “we who are alive and remain” when the Lord comes down from heaven.' },
      { slug: '1-corinthians', chapter: 7, from: 29, to: 31, says: '“The time is short”: married people should live as if they were not, because the present form of this world is passing away.' },
      { slug: 'mark', chapter: 9, from: 1, to: 1, says: 'Some standing here will not die before they see the kingdom of God come with power.' },
      { slug: 'mark', chapter: 13, from: 24, to: 30, says: 'After signs in the sky, the Son of Man comes on the clouds, and “this generation will not pass away” until all these things happen.' },
      { slug: 'luke', chapter: 21, from: 20, to: 24, says: 'Luke ties the warning to Jerusalem surrounded by armies, then adds an open-ended time: “until the times of the Gentiles are fulfilled.”' },
      { slug: 'john', chapter: 21, from: 20, to: 23, says: 'A rumor that the beloved disciple would not die before Jesus returns is corrected: Jesus did not say that.' },
      { slug: '2-peter', chapter: 3, from: 3, to: 9, says: 'Scoffers ask, “Where is the promise of his coming?” The answer: with the Lord a day is like a thousand years, and he is patient.' },
    ],
    readings: [
      {
        view: 'An urgent hope, reworked as the end was delayed',
        summary: 'Many scholars think Jesus and his first followers expected the end within their lifetimes, and that later writings, from Luke to 2 Peter, adjust the hope as the years pass.',
        sources: [
          'Albert Schweitzer, The Quest of the Historical Jesus (1906)',
          'Dale C. Allison Jr., Jesus of Nazareth: Millenarian Prophet (Fortress, 1998)',
          'Bart D. Ehrman, Jesus: Apocalyptic Prophet of the New Millennium (Oxford, 1999)',
        ],
      },
      {
        view: 'The kingdom already arriving, and a different timetable',
        summary: 'Others read the “coming” sayings as about the kingdom already breaking in, or about the fall of Jerusalem in 70, so the passages describe events within that generation rather than a mistaken end of the world.',
        sources: [
          'C. H. Dodd, The Parables of the Kingdom (1935)',
          'N. T. Wright, Jesus and the Victory of God (Fortress, 1996)',
        ],
      },
    ],
  },
  {
    id: 'blame',
    title: 'Who was responsible for Jesus’ death?',
    intro: 'Jesus was crucified, a Roman punishment, under the Roman governor Pontius Pilate. Read in order, the accounts place the responsibility differently.',
    stops: [
      { slug: '1-thessalonians', chapter: 2, from: 14, to: 16, says: 'Paul writes of “the Jews, who killed both the Lord Jesus and their own prophets.” Some scholars think these verses were added after 70; most think Paul wrote them.' },
      { slug: 'mark', chapter: 15, from: 6, to: 15, says: 'The chief priests stir up the crowd, and Pilate, “wishing to satisfy the crowd,” releases Barabbas and has Jesus flogged and crucified.' },
      { slug: 'matthew', chapter: 27, from: 24, to: 25, says: 'Only Matthew has Pilate wash his hands, and the people answer, “His blood be on us and on our children.”' },
      { slug: 'luke', chapter: 23, from: 13, to: 25, says: 'Pilate declares Jesus innocent three times (23:4, 14, 22) before giving in to their demand.' },
      { slug: 'john', chapter: 19, from: 12, to: 16, says: 'The chief priests say, “We have no king but Caesar,” and Pilate hands Jesus over “to them” to be crucified.' },
      { slug: 'acts', chapter: 3, from: 13, to: 17, says: 'Peter tells the people of Jerusalem that they killed the Author of life, though Pilate had decided to release him, and adds that they acted in ignorance.' },
    ],
    readings: [
      {
        view: 'Rome’s role played down over time',
        summary: 'Many scholars see Pilate grow more reluctant and the Jewish authorities and crowds more responsible from Mark to John, reflecting a young church that was parting from the synagogue and wanted to be seen as no threat to Rome.',
        sources: [
          'Raymond E. Brown, The Death of the Messiah (Doubleday, 1994)',
          'John Dominic Crossan, Who Killed Jesus? (HarperSanFrancisco, 1995)',
        ],
      },
      {
        view: 'A Roman execution, with the temple leaders involved',
        summary: 'Others stress that the accounts agree on the core: temple authorities handed Jesus over and Rome executed him. On this reading the differences are of emphasis, and none of the texts blames all Jews of every time, as later Christians did.',
        sources: [
          'E. P. Sanders, Jesus and Judaism (Fortress, 1985)',
          'Paula Fredriksen, Jesus of Nazareth, King of the Jews (Knopf, 1999)',
        ],
      },
    ],
  },
  {
    id: 'risen',
    title: 'What did the risen Jesus look like?',
    intro: 'The earliest writer lists appearances and speaks of a “spiritual body.” Read in order, the later stories describe Jesus in more and more physical terms.',
    stops: [
      { slug: '1-corinthians', chapter: 15, from: 3, to: 8, says: 'Paul’s list of appearances, the earliest: to Cephas, the Twelve, more than five hundred, James, and last to Paul himself, in the same breath.' },
      { slug: '1-corinthians', chapter: 15, from: 42, to: 50, says: 'The body is sown a natural body and raised a “spiritual body”: “flesh and blood cannot inherit the kingdom of God.”' },
      { slug: 'mark', chapter: 16, from: 1, to: 8, says: 'An empty tomb and a young man’s message, but no appearance: the earliest manuscripts end here, with the women afraid.' },
      { slug: 'matthew', chapter: 28, from: 9, to: 17, says: 'The women take hold of his feet. In Galilee the disciples worship him, “but some doubted.”' },
      { slug: 'luke', chapter: 24, from: 36, to: 43, says: '“A spirit does not have flesh and bones, as you see I have.” Jesus eats a piece of broiled fish in front of them.' },
      { slug: 'john', chapter: 20, from: 24, to: 29, says: 'Thomas is invited to put his finger in the nail marks and his hand into Jesus’ side.' },
      { slug: 'acts', chapter: 9, from: 3, to: 7, says: 'Paul’s own encounter, as Acts tells it: a light from heaven and a voice.' },
    ],
    readings: [
      {
        view: 'Stories that grow more physical',
        summary: 'Many critical scholars see a development from visionary appearances, as Paul describes them, to tangible bodies that eat and can be touched, perhaps in answer to people who said the disciples had seen a ghost.',
        sources: [
          'Dale C. Allison Jr., Resurrecting Jesus (T&T Clark, 2005)',
          'Géza Vermes, The Resurrection (Doubleday, 2008)',
          'Bart D. Ehrman, How Jesus Became God (HarperOne, 2014)',
        ],
      },
      {
        view: 'One belief in a transformed body',
        summary: 'Others argue that Paul’s “spiritual body” means a body animated by God’s Spirit, not a non-physical one, so all the accounts share the belief that Jesus was raised bodily, in a transformed body.',
        sources: [
          'N. T. Wright, The Resurrection of the Son of God (Fortress, 2003)',
        ],
      },
    ],
  },
  {
    id: 'family',
    title: 'Jesus’ family and birth',
    intro: 'Two Gospels tell of a virgin birth. Read in order, the earlier writings mention Jesus’ mother, brothers and father in other ways.',
    stops: [
      { slug: 'galatians', chapter: 4, from: 4, to: 4, says: '“God sent His Son, born of a woman, born under the law.” Paul also mentions James, “the Lord’s brother” (1:19).' },
      { slug: 'romans', chapter: 1, from: 3, to: 3, says: 'Jesus was “a descendant of David according to the flesh.”' },
      { slug: 'mark', chapter: 3, from: 20, to: 35, says: 'His family come to take him, saying “He is out of his mind.” When told his mother and brothers are outside, Jesus names his disciples as his family.' },
      { slug: 'mark', chapter: 6, from: 3, to: 3, says: 'The townspeople call him “the son of Mary” and name four brothers and his sisters. Mark tells no birth story.' },
      { slug: 'matthew', chapter: 1, from: 18, to: 25, says: 'Mary is found to be with child by the Holy Spirit before she and Joseph come together, fulfilling Isaiah 7:14 as Matthew reads it.' },
      { slug: 'luke', chapter: 1, from: 26, to: 35, says: 'The angel Gabriel tells Mary, a virgin, that she will conceive by the Holy Spirit.' },
      { slug: 'luke', chapter: 2, from: 41, to: 51, says: 'Yet Mary calls Joseph Jesus’ father: “your father and I have been anxiously searching for you.”' },
      { slug: 'john', chapter: 1, from: 45, to: 46, says: 'Philip describes him as “Jesus of Nazareth, the son of Joseph.” John has no birth story; his brothers do not believe in him (7:5).' },
    ],
    readings: [
      {
        view: 'A later tradition',
        summary: 'Many critical scholars note that the virgin birth appears only in Matthew and Luke, in accounts that differ greatly, and that Paul, Mark and John speak of Jesus’ family without it.',
        sources: [
          'Raymond E. Brown, The Birth of the Messiah (Doubleday, rev. ed. 1993)',
          'Andrew T. Lincoln, Born of a Virgin? (Eerdmans, 2013)',
        ],
      },
      {
        view: 'Silence is not denial',
        summary: 'Others argue that Paul, Mark and John had no reason to recount Jesus’ birth, and that Matthew and Luke independently share the core: a virgin conception, Mary and Joseph, and Bethlehem.',
        sources: [
          'J. Gresham Machen, The Virgin Birth of Christ (1930)',
          'Raymond E. Brown, The Birth of the Messiah, on what the two accounts share',
        ],
      },
    ],
  },
  {
    id: 'law',
    title: 'Keep the Law or not?',
    intro: 'Must followers of Jesus keep the Jewish Law: circumcision, food laws, the Sabbath? Read in order, the writers answer differently, and some of them argue with each other.',
    stops: [
      { slug: 'galatians', chapter: 2, from: 11, to: 16, says: 'Paul confronts Peter at Antioch for withdrawing from Gentile tables after “certain men came from James”: a person is justified not by works of the law but by faith.' },
      { slug: 'galatians', chapter: 5, from: 2, to: 6, says: 'If you let yourselves be circumcised, Christ will be of no value to you.' },
      { slug: 'romans', chapter: 3, from: 28, to: 31, says: 'Justified by faith apart from works of the law, and yet “we uphold the law.”' },
      { slug: 'mark', chapter: 7, from: 14, to: 19, says: 'Nothing that goes into a person can defile them. Mark adds an aside: “Thus all foods are clean.”' },
      { slug: 'matthew', chapter: 5, from: 17, to: 20, says: 'Not the smallest letter or stroke of the Law will pass away, and whoever relaxes the least commandment will be called least in the kingdom.' },
      { slug: 'matthew', chapter: 15, from: 15, to: 20, says: 'Matthew retells Mark’s scene without “Thus all foods are clean”: it ends with eating with unwashed hands.' },
      { slug: 'acts', chapter: 15, from: 19, to: 29, says: 'The Jerusalem council asks Gentile believers only to avoid idol food, blood, strangled animals and sexual immorality.' },
      { slug: 'james', chapter: 2, from: 14, to: 24, says: '“A man is justified by his deeds and not by faith alone”: the only place the phrase “faith alone” appears in the Bible.' },
    ],
    readings: [
      {
        view: 'A real disagreement',
        summary: 'Many scholars see a genuine conflict between Paul and the Jerusalem church over the Law, visible in Galatians, softened in Acts, and answered in James, perhaps directly against followers of Paul.',
        sources: [
          'James D. G. Dunn, The Partings of the Ways (SCM, 1991)',
          'E. P. Sanders, Paul, the Law, and the Jewish People (Fortress, 1983)',
        ],
      },
      {
        view: 'Different questions, compatible answers',
        summary: 'Others argue that Paul opposed the Law as a badge Gentiles had to wear to belong, while James opposed a faith that does nothing, so the two are not answering the same question.',
        sources: [
          'N. T. Wright, Paul and the Faithfulness of God (Fortress, 2013)',
          'Richard Bauckham, James (Routledge, 1999)',
        ],
      },
    ],
  },
];
