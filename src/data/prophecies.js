// Origins › What did they say? › Prophecy: passages where a Gospel says Jesus "fulfilled" the Old Testament,
// set beside what the Old Testament passage says in its own setting. The Old Testament is summarized, not
// quoted, since Attested carries only the New Testament. `ref` is the New Testament passage.
// A summary of common scholarly positions, drafted for this app; every New Testament point links to its verses.

export const PROPHECIES = [
  {
    id: 'virgin', title: 'A virgin will conceive', ref: ['matthew', 1, 22, 23], ot: 'Isaiah 7:14',
    nt: 'Mary’s pregnancy “took place to fulfill what the Lord had said through the prophet: ‘Behold, the virgin will be with child and will give birth to a son.’”',
    context: 'About 735 BCE, King Ahaz of Judah fears an attack by Israel and Syria. Isaiah gives him a sign: a young woman will have a son, and before the boy is old enough to know right from wrong, the two kings Ahaz fears will be gone (Isaiah 7:14–16). The next chapter tells of a child born to Isaiah himself as a similar sign.',
    word: { he: ['ʿalmāh', 'a young woman'], gr: ['parthenos', 'virgin'], note: 'Isaiah’s Hebrew word means a young woman of marriageable age; it doesn’t say whether she is a virgin. Matthew quotes the Greek translation, the Septuagint, which used parthenos, usually “virgin”.' },
    readings: [
      { view: 'Reading Jesus into Scripture', summary: 'Many scholars think Isaiah meant a sign for his own day, and that Matthew, like other Jewish interpreters of his time, read older Scripture as a pattern pointing to his own story rather than as a prediction.', sources: ['Raymond E. Brown, The Birth of the Messiah (updated ed., Doubleday, 1993)', 'Bart D. Ehrman, Jesus, Interrupted (HarperOne, 2009)'] },
      { view: 'A prophecy with two horizons', summary: 'Others read a near sign for Ahaz and a fuller meaning that Isaiah’s later promises of a royal child (chapters 9 and 11) point toward, fulfilled in Jesus.', sources: ['John N. Oswalt, The Book of Isaiah, Chapters 1–39 (Eerdmans, 1986)', 'Craig L. Blomberg, “Matthew,” in G. K. Beale and D. A. Carson (eds.), Commentary on the New Testament Use of the Old Testament (Baker, 2007)'] },
    ],
  },
  {
    id: 'egypt', title: 'Out of Egypt', ref: ['matthew', 2, 14, 15], ot: 'Hosea 11:1',
    nt: 'The family flees to Egypt and stays until Herod dies, which “fulfilled what the Lord had spoken through the prophet: ‘Out of Egypt I called My Son.’”',
    context: 'Hosea looks back, not ahead: “When Israel was a child, I loved him, and out of Egypt I called My son.” The son is the nation of Israel and the event is the Exodus. The next verse goes on to Israel’s turning to other gods.',
    readings: [
      { view: 'Reading Jesus into Scripture', summary: 'Hosea describes the past, so Matthew is not claiming a prediction came true but drawing a parallel: Jesus relives Israel’s story, from Egypt to the wilderness to the mountain.', sources: ['Raymond E. Brown, The Birth of the Messiah (updated ed., Doubleday, 1993)'] },
      { view: 'Typology, intended by God', summary: 'Traditional readers agree it is a pattern rather than a prediction, but see the pattern as designed: Israel as God’s son foreshadows Jesus as God’s Son.', sources: ['Craig L. Blomberg, “Matthew,” in G. K. Beale and D. A. Carson (eds.), Commentary on the New Testament Use of the Old Testament (Baker, 2007)'] },
    ],
  },
  {
    id: 'rachel', title: 'Rachel weeping', ref: ['matthew', 2, 16, 18], ot: 'Jeremiah 31:15',
    nt: 'Herod kills the boys of Bethlehem, fulfilling Jeremiah: “Rachel weeping for her children … because they are no more.”',
    context: 'Jeremiah pictures Rachel, one of Israel’s founding mothers, weeping at Ramah as her descendants are taken into exile. The next verses tell her to stop weeping, because they will come back. No other ancient source, including the historian Josephus, who records many of Herod’s cruelties, mentions a massacre at Bethlehem.',
    readings: [
      { view: 'A scene built from Scripture', summary: 'Many scholars think the massacre is not history but a story shaped by Scripture and by the tale of Pharaoh killing the Hebrew boys when Moses was born.', sources: ['Raymond E. Brown, The Birth of the Messiah (updated ed., Doubleday, 1993)'] },
      { view: 'A small event, echoed in Scripture', summary: 'Others argue that a handful of children in a small village would hardly be recorded, and that Matthew links real grief to Israel’s earlier grief and hope.', sources: ['R. T. France, The Gospel of Matthew (Eerdmans, 2007)'] },
    ],
  },
  {
    id: 'nazarene', title: 'He will be called a Nazarene', ref: ['matthew', 2, 23, 23], ot: 'no such verse',
    nt: 'The family settles in Nazareth, and “so was fulfilled what was spoken through the prophets: ‘He will be called a Nazarene.’”',
    context: 'No passage in the Old Testament says this, and Nazareth is never mentioned in it. Matthew says “the prophets”, plural, as if pointing to a general theme rather than one verse.',
    readings: [
      { view: 'A play on words', summary: 'Most think Matthew is punning on the Hebrew netser, “branch”, from the messianic “shoot from the stump of Jesse” (Isaiah 11:1), or on the Nazirite vow of Samson, “set apart to God from the womb” (Judges 13:5).', sources: ['W. D. Davies and Dale C. Allison, The Gospel According to Saint Matthew, vol. 1 (T&T Clark, 1988)'] },
      { view: 'A theme, or a lost source', summary: 'Others read it as summing up prophecies that the Messiah would be despised, as a Nazarene from a backwater village was, or as quoting a source we no longer have.', sources: ['R. T. France, The Gospel of Matthew (Eerdmans, 2007)'] },
    ],
  },
  {
    id: 'donkey', title: 'Riding on a donkey, and a colt', ref: ['matthew', 21, 2, 7], ot: 'Zechariah 9:9',
    nt: 'Jesus has the disciples bring a donkey and her colt; they put their cloaks on them, and he sits on them, fulfilling “riding on a donkey, on a colt, the foal of a donkey.”',
    context: 'Zechariah’s line is Hebrew poetry, which says one thing twice: one animal, described two ways. Mark, Luke and John have Jesus ride a single colt. Only Matthew has two animals.',
    readings: [
      { view: 'Reading the poetry literally', summary: 'Many scholars think Matthew took the parallel lines as two animals and told the scene to match, which shows how closely he shaped events to the text.', sources: ['Bart D. Ehrman, Jesus, Interrupted (HarperOne, 2009)', 'W. D. Davies and Dale C. Allison, The Gospel According to Saint Matthew, vol. 3 (T&T Clark, 1997)'] },
      { view: 'Both were there', summary: 'Others argue the colt’s mother came along, as an unbroken colt would need, and Matthew mentions both to bring out the prophecy’s wording.', sources: ['Craig L. Blomberg, “Matthew,” in G. K. Beale and D. A. Carson (eds.), Commentary on the New Testament Use of the Old Testament (Baker, 2007)'] },
    ],
  },
  {
    id: 'silver', title: 'Thirty pieces of silver', ref: ['matthew', 27, 9, 10], ot: 'Zechariah 11:12–13, credited to Jeremiah',
    nt: 'The priests buy the potter’s field with Judas’ money, fulfilling “what was spoken through Jeremiah the prophet: ‘They took the thirty pieces of silver…’”',
    context: 'The words come mostly from Zechariah, where a shepherd is paid thirty pieces of silver and throws them to the potter in the temple. Jeremiah has a potter (chapters 18–19) and buys a field (chapter 32), but not thirty pieces of silver. Some later copies of Matthew change “Jeremiah” to “Zechariah” or drop the name.',
    readings: [
      { view: 'A mistake', summary: 'Some scholars see Matthew, or the collection of proof texts he used, simply naming the wrong prophet.', sources: ['Bart D. Ehrman, Jesus, Interrupted (HarperOne, 2009)'] },
      { view: 'A blended quotation', summary: 'Others think Matthew deliberately combined Zechariah with Jeremiah’s potter and field, and named the more famous prophet, as was sometimes done with combined quotations (compare Mark 1:2–3).', sources: ['R. T. France, The Gospel of Matthew (Eerdmans, 2007)', 'Craig L. Blomberg, “Matthew,” in G. K. Beale and D. A. Carson (eds.), Commentary on the New Testament Use of the Old Testament (Baker, 2007)'] },
    ],
  },
];
