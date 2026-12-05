// Themes (once called Threads) follow one question through the New Testament in the order the books were written.
// Each stop is a passage (it opens in Text with its manuscript evidence); the readings set out how
// scholars interpret the whole, from more than one side, without choosing between them.

export const THREADS = [
  {
    id: 'son-of-god',
    short: 'God’s Son',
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
    short: 'The end',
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
    short: 'Jesus’ death',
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
    short: 'The risen Jesus',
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
    short: 'Family and birth',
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
    short: 'The Law',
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
  {
    id: 'god',
    short: 'Is Jesus God?',
    title: 'Is Jesus God?',
    intro: 'The earliest writers call Jesus Lord and set him beside God; the latest call him God outright. Read in order, the passages show the language growing, and in a few places the scribes who copied them pushed it further.',
    stops: [
      { slug: '1-corinthians', chapter: 8, from: 5, to: 6, says: '“One God, the Father … and one Lord, Jesus Christ”: Paul places Jesus within the Jewish confession that God is one, yet names the Father as God.' },
      { slug: 'romans', chapter: 9, from: 5, to: 5, says: 'Either “Christ, who is God over all” or “Christ. God who is over all be praised”: the early copies have no punctuation, so it depends where the editor puts the full stop.' },
      { slug: 'mark', chapter: 2, from: 5, to: 7, says: 'Jesus forgives sins, and the scribes object: “Who can forgive sins but God alone?”' },
      { slug: 'mark', chapter: 10, from: 17, to: 18, says: '“Why do you call Me good? No one is good except God alone.”' },
      { slug: 'matthew', chapter: 19, from: 16, to: 17, says: 'Matthew retells the same scene, and the question changes: “Why do you ask Me about what is good?”' },
      { slug: 'john', chapter: 1, from: 1, to: 1, says: '“In the beginning was the Word, and the Word was with God, and the Word was God.”' },
      { slug: 'john', chapter: 1, from: 18, to: 18, says: 'The oldest copies read “the only God, who is at the Father’s side”; later ones read “the only Son”. Tap the verse to see which manuscripts have which.' },
      { slug: 'john', chapter: 14, from: 28, to: 28, says: '“The Father is greater than I”, in the same Gospel that has “I and the Father are one” (10:30).' },
      { slug: 'john', chapter: 20, from: 28, to: 28, says: 'Thomas: “My Lord and my God!”' },
      { slug: '1-timothy', chapter: 3, from: 16, to: 16, says: 'The oldest copies say “who appeared in the flesh”; later scribes wrote “God appeared in the flesh”, the reading of the King James Version.' },
      { slug: '1-john', chapter: 5, from: 7, to: 8, says: 'The King James adds “the Father, the Word, and the Holy Ghost: and these three are one”. No Greek copy has those words before the Middle Ages.' },
    ],
    readings: [
      {
        view: 'A belief that grew, and that scribes reinforced',
        summary: 'Many critical scholars see Jesus moving from exalted Lord to God over the decades the books were written, and see some later copies, like those of 1 Timothy 3:16, making him God more explicitly.',
        sources: [
          'Bart D. Ehrman, How Jesus Became God (HarperOne, 2014)',
          'Bart D. Ehrman, The Orthodox Corruption of Scripture (Oxford, 1993)',
          'Maurice Casey, From Jewish Prophet to Gentile God (James Clarke, 1991)',
        ],
      },
      {
        view: 'Divine from the start, in Jewish terms',
        summary: 'Others argue that the first Christians already included Jesus in the identity of Israel’s one God, as 1 Corinthians 8:6 shows, so the later language spells out what was there from the beginning.',
        sources: [
          'Larry W. Hurtado, Lord Jesus Christ (Eerdmans, 2003)',
          'Richard Bauckham, Jesus and the God of Israel (Eerdmans, 2008)',
        ],
      },
    ],
  },
  {
    id: 'women',
    short: 'Women',
    title: 'Women in the churches',
    intro: 'Women follow Jesus, fund his work, find the empty tomb, lead house churches and are greeted as apostles. Later letters tell them to be silent. Read in order, the passages show the change, and one of the silencing passages moves around in the manuscripts.',
    stops: [
      { slug: 'galatians', chapter: 3, from: 28, to: 28, says: '“Neither Jew nor Greek, slave nor free, male nor female, for you are all one in Christ Jesus.”' },
      { slug: '1-corinthians', chapter: 11, from: 4, to: 5, says: 'Women pray and prophesy aloud in the assembly; Paul’s concern is that their heads are covered.' },
      { slug: '1-corinthians', chapter: 14, from: 33, to: 36, says: '“Women are to be silent in the churches.” Some early copies put these verses after verse 40 instead, which leads many scholars to think a scribe added them from the margin.' },
      { slug: 'romans', chapter: 16, from: 1, to: 7, says: 'Phoebe is a diakonos (deacon or servant) of the church at Cenchreae; Prisca is a coworker; Junia is “outstanding among the apostles”. Some later translations made Junia a man, Junias.' },
      { slug: 'mark', chapter: 15, from: 40, to: 41, says: 'Women who had followed Jesus since Galilee watch the crucifixion, after the men have fled.' },
      { slug: 'luke', chapter: 8, from: 1, to: 3, says: 'Mary Magdalene, Joanna, Susanna and many others support Jesus’ mission out of their own means.' },
      { slug: 'acts', chapter: 18, from: 24, to: 26, says: 'Priscilla, named before her husband, teaches the preacher Apollos “the way of God more accurately”.' },
      { slug: 'john', chapter: 20, from: 14, to: 18, says: 'Mary Magdalene is the first to see the risen Jesus and is sent to tell the disciples.' },
      { slug: '1-timothy', chapter: 2, from: 11, to: 15, says: '“I do not permit a woman to teach or to exercise authority over a man”: a letter in Paul’s name that most scholars date after him.' },
    ],
    readings: [
      {
        view: 'From partnership to restriction',
        summary: 'Many scholars see women in real leadership in Jesus’ movement and Paul’s churches, and the restrictions arriving as the churches settled into the household rules of Roman society, with 1 Corinthians 14:34–35 perhaps a later insertion.',
        sources: [
          'Elisabeth Schüssler Fiorenza, In Memory of Her (Crossroad, 1983)',
          'Gordon D. Fee, The First Epistle to the Corinthians (Eerdmans, 1987), on 14:34–35',
          'Philip B. Payne, Man and Woman, One in Christ (Zondervan, 2009)',
        ],
      },
      {
        view: 'Equal worth, different roles',
        summary: 'Others read the passages as consistent: women served widely, but the teaching and governing office was reserved for men, as 1 Timothy states and 1 Corinthians 14 applies to a particular kind of speaking.',
        sources: [
          'John Piper and Wayne Grudem (eds.), Recovering Biblical Manhood and Womanhood (Crossway, 1991)',
          'Andreas J. Köstenberger and Thomas R. Schreiner (eds.), Women in the Church (3rd ed., Crossway, 2016)',
        ],
      },
    ],
  },
  {
    id: 'supper',
    short: 'Communion',
    title: 'From the Last Supper to Communion',
    intro: 'The oldest account of the Last Supper is Paul’s, written before any Gospel, and it is already about a meal his churches repeat. Read in order, the accounts differ in their words, in the order of bread and cup, and in which night it was, and one of them changes in the manuscripts.',
    stops: [
      { slug: '1-corinthians', chapter: 10, from: 16, to: 17, says: 'The cup is a koinōnia, a sharing, in Christ’s blood: the word the King James translates “communion”. One loaf, one body.' },
      { slug: '1-corinthians', chapter: 11, from: 20, to: 22, says: 'It is still a full meal, and in Corinth some go hungry while others get drunk: “it is not the Lord’s Supper you eat.”' },
      { slug: '1-corinthians', chapter: 11, from: 23, to: 29, says: 'Paul hands on what he “received”: bread, then the cup “after supper”, “do this in remembrance of Me”, and a warning against eating “in an unworthy manner”.' },
      { slug: 'mark', chapter: 14, from: 12, to: 12, says: 'Mark makes it a Passover meal, on the day the lambs were sacrificed.' },
      { slug: 'mark', chapter: 14, from: 22, to: 25, says: 'Bread and cup, “My blood of the covenant, poured out for many”, but no command to repeat it.' },
      { slug: 'matthew', chapter: 26, from: 26, to: 29, says: 'Matthew follows Mark and adds three words: “for the forgiveness of sins”.' },
      { slug: 'luke', chapter: 22, from: 15, to: 20, says: 'Luke has a cup before the bread. Most copies add a second cup after it, close to Paul’s words; Codex Bezae and some Latin copies stop after “This is My body”, leaving one cup.' },
      { slug: 'luke', chapter: 24, from: 30, to: 35, says: 'At Emmaus the risen Jesus is recognized “in the breaking of the bread”.' },
      { slug: 'acts', chapter: 2, from: 42, to: 46, says: 'The first believers “break bread from house to house”, daily, sharing their meals.' },
      { slug: 'acts', chapter: 20, from: 7, to: 7, says: 'In Troas they gather “on the first day of the week to break bread”.' },
      { slug: 'john', chapter: 6, from: 53, to: 56, says: 'John has no bread and cup at the last meal. Instead, after feeding the five thousand, Jesus says: “unless you eat the flesh … and drink the blood of the Son of Man, you have no life in you.”' },
      { slug: 'john', chapter: 13, from: 1, to: 5, says: 'John’s last meal is “before the Passover”, and Jesus washes the disciples’ feet. He dies on the day of Preparation, when the lambs were killed (19:14).' },
      { slug: 'jude', chapter: 1, from: 12, to: 12, says: 'Jude warns of troublemakers at “your love feasts”, the shared meals later called the agape.' },
    ],
    readings: [
      {
        view: 'Several early practices, later made one',
        summary: 'Many scholars see more than one early tradition: Paul’s memorial meal, Mark’s covenant meal, the “breaking of bread” in Acts, John’s very different picture, and think the shorter text of Luke may preserve another.',
        sources: [
          'Paul F. Bradshaw, Eucharistic Origins (Oxford, 2004)',
          'Andrew B. McGowan, Ancient Christian Worship (Baker, 2014)',
          'Bart D. Ehrman, The Orthodox Corruption of Scripture (Oxford, 1993), on Luke 22:19–20',
        ],
      },
      {
        view: 'One memory, faithfully handed on',
        summary: 'Others argue the accounts go back to one remembered Passover meal, that Paul’s “received … handed on” marks careful tradition, and that the longer text of Luke is original.',
        sources: [
          'Joachim Jeremias, The Eucharistic Words of Jesus (SCM, 1966)',
          'I. Howard Marshall, Last Supper and Lord’s Supper (Paternoster, 1980)',
        ],
      },
    ],
  },
  {
    id: 'afterlife',
    short: 'After death',
    title: 'What happens after death?',
    intro: 'Paul speaks of the dead sleeping until they are raised. Later writers add fire, torment, paradise and a lake of fire. Read in order, the passages show the picture filling in, and scribes added to it too.',
    stops: [
      { slug: '1-thessalonians', chapter: 4, from: 13, to: 17, says: 'The dead are “asleep” and will rise when the Lord comes; there is no mention of hell.' },
      { slug: '1-corinthians', chapter: 15, from: 42, to: 52, says: 'The dead are raised with a “spiritual body”: “flesh and blood cannot inherit the kingdom of God.”' },
      { slug: 'philippians', chapter: 1, from: 21, to: 24, says: 'Paul would rather “depart and be with Christ”, which some read as being with him at once, before any resurrection.' },
      { slug: 'mark', chapter: 9, from: 43, to: 48, says: 'Better to lose a hand than go into Gehenna, “where their worm never dies”. Later copies repeat the line twice more as verses 44 and 46, which the oldest manuscripts lack.' },
      { slug: 'matthew', chapter: 25, from: 41, to: 46, says: '“Eternal fire prepared for the devil and his angels”, and “eternal punishment” beside “eternal life”.' },
      { slug: 'luke', chapter: 16, from: 22, to: 26, says: 'The rich man is in torment in Hades right after death, while Lazarus is at Abraham’s side across a great chasm.' },
      { slug: 'luke', chapter: 23, from: 43, to: 43, says: '“Today you will be with Me in Paradise.” With no punctuation in the early copies, some read “I tell you today, you will be …”' },
      { slug: 'john', chapter: 5, from: 28, to: 29, says: 'All in the tombs will come out: those who have done good to the resurrection of life, those who have done evil to judgment.' },
      { slug: 'revelation', chapter: 20, from: 11, to: 15, says: 'The dead are judged by their deeds; Death and Hades and anyone not in the book of life are thrown into the lake of fire, “the second death”.' },
    ],
    readings: [
      {
        view: 'Hell as a later development',
        summary: 'Many historians see the earliest writers expecting resurrection or nothing at all, and ideas of conscious punishment after death entering with the later Gospels and Revelation, drawing on Jewish and Greek ideas of the time.',
        sources: [
          'Bart D. Ehrman, Heaven and Hell: A History of the Afterlife (Simon & Schuster, 2020)',
          'Alan E. Bernstein, The Formation of Hell (Cornell, 1993)',
        ],
      },
      {
        view: 'Eternal punishment, taught throughout',
        summary: 'The traditional reading takes “eternal punishment” in Matthew and the lake of fire in Revelation as consistent with the rest of the New Testament: a conscious, unending judgment.',
        sources: [
          'Christopher W. Morgan and Robert A. Peterson (eds.), Hell Under Fire (Zondervan, 2004)',
        ],
      },
      {
        view: 'Destruction, or restoration',
        summary: 'Others read the same texts as the final destruction of the wicked, the “second death”, rather than endless torment; still others as a purifying judgment that ends in the restoration of all.',
        sources: [
          'Edward William Fudge, The Fire That Consumes (3rd ed., Cascade, 2011)',
          'David Bentley Hart, That All Shall Be Saved (Yale, 2019)',
        ],
      },
    ],
  },
  {
    id: 'saved',
    short: 'Salvation',
    title: 'What must I do to be saved?',
    intro: 'A jailer in Acts asks it outright. The answers vary: believe, confess Jesus as Lord, repent and be baptized, be born again, keep the commandments, care for the least, endure to the end. And one man is promised paradise having done none of these. Read in order, the passages show the range. (On faith and the Law, see Keep the Law or not?)',
    stops: [
      { slug: 'romans', chapter: 5, from: 18, to: 18, says: 'As one trespass brought condemnation to all, one act of righteousness brings “justification and life for all men”.' },
      { slug: 'romans', chapter: 10, from: 9, to: 10, says: 'Confess “Jesus is Lord” and believe God raised him, and you will be saved.' },
      { slug: 'romans', chapter: 11, from: 25, to: 32, says: '“All Israel will be saved”, and God has bound everyone over to disobedience “so that He may have mercy on everyone”.' },
      { slug: 'mark', chapter: 10, from: 17, to: 27, says: 'Asked how to inherit eternal life, Jesus points to the commandments and to selling everything. “Who then can be saved?” “All things are possible with God.”' },
      { slug: 'mark', chapter: 13, from: 13, to: 13, says: '“The one who perseveres to the end will be saved.”' },
      { slug: 'matthew', chapter: 25, from: 31, to: 46, says: 'The nations are judged by one thing: what they did for “the least of these”. Belief is never mentioned.' },
      { slug: 'luke', chapter: 23, from: 39, to: 43, says: 'A man crucified beside Jesus, who hasn’t been baptized, confessed a creed or done good works, asks only to be remembered: “Today you will be with Me in Paradise.”' },
      { slug: 'acts', chapter: 2, from: 37, to: 38, says: '“Repent and be baptized, every one of you … for the forgiveness of your sins.”' },
      { slug: 'acts', chapter: 16, from: 30, to: 31, says: 'The jailer asks, “What must I do to be saved?” Paul and Silas: “Believe in the Lord Jesus.”' },
      { slug: 'john', chapter: 3, from: 3, to: 5, says: 'No one sees the kingdom of God unless he is “born again”, or “from above” (the Greek means both), “of water and the Spirit”.' },
      { slug: 'john', chapter: 3, from: 16, to: 18, says: 'Whoever believes is not condemned; whoever does not believe is condemned already.' },
      { slug: 'john', chapter: 14, from: 6, to: 6, says: '“No one comes to the Father except through Me.”' },
      { slug: 'ephesians', chapter: 2, from: 8, to: 10, says: 'Saved by grace through faith, “not by works”, yet created “for good works”.' },
      { slug: '1-timothy', chapter: 4, from: 10, to: 10, says: 'God is “the Savior of everyone, and especially of those who believe”.' },
      { slug: 'mark', chapter: 16, from: 15, to: 16, says: '“Whoever believes and is baptized will be saved.” This comes from Mark’s longer ending, which the two oldest complete copies don’t have.' },
    ],
    readings: [
      {
        view: 'Several answers that don’t fully agree',
        summary: 'Many scholars see real diversity: Paul’s faith, Matthew’s deeds, John’s belief, and passages that hope for everyone, and do not think they can all be fitted into one system.',
        sources: [
          'James D. G. Dunn, Unity and Diversity in the New Testament (SCM, 1977)',
          'Heikki Räisänen, Paul and the Law (Mohr Siebeck, 1983)',
        ],
      },
      {
        view: 'Faith in Christ, shown in deeds',
        summary: 'The traditional reading holds that salvation comes through faith in Christ, that baptism, endurance and the deeds of Matthew 25 follow from that faith, and that the thief on the cross shows faith is enough. Traditions differ on how much weight baptism carries.',
        sources: [
          'Christopher W. Morgan and Robert A. Peterson (eds.), Faith Comes by Hearing (IVP, 2008)',
          'N. T. Wright, Justification (IVP, 2009)',
        ],
      },
      {
        view: 'In the end, everyone',
        summary: 'Christian universalists read the “all” passages in Romans, 1 Corinthians and 1 Timothy as the New Testament’s final word: God’s mercy will reach everyone.',
        sources: [
          'Thomas Talbott, The Inescapable Love of God (2nd ed., Cascade, 2014)',
          'David Bentley Hart, That All Shall Be Saved (Yale, 2019)',
        ],
      },
    ],
  },
  {
    id: 'wealth',
    short: 'Rich and poor',
    title: 'Rich and poor',
    intro: 'Sell everything, share everything, or give generously from what you keep? Read in order, the writers ask different things of the rich, and the Gospel writers reshape Jesus’ sayings about money.',
    stops: [
      { slug: 'galatians', chapter: 2, from: 10, to: 10, says: 'The Jerusalem leaders ask only one thing of Paul: “remember the poor”.' },
      { slug: '2-corinthians', chapter: 8, from: 9, to: 15, says: 'Paul’s collection for Jerusalem: “your surplus will meet their need … This way there will be equality.”' },
      { slug: 'mark', chapter: 10, from: 21, to: 25, says: '“Sell everything you own and give to the poor.” Then: a camel through the eye of a needle.' },
      { slug: 'matthew', chapter: 5, from: 3, to: 3, says: '“Blessed are the poor in spirit.”' },
      { slug: 'luke', chapter: 6, from: 20, to: 24, says: '“Blessed are you who are poor”, and then a woe Matthew doesn’t have: “woe to you who are rich”.' },
      { slug: 'luke', chapter: 12, from: 16, to: 21, says: 'The rich fool builds bigger barns, and dies that night.' },
      { slug: 'luke', chapter: 19, from: 8, to: 9, says: 'Zacchaeus gives half, not all, and “salvation has come to this house”.' },
      { slug: 'acts', chapter: 4, from: 32, to: 35, says: 'The first believers hold everything in common, and “there were no needy ones among them”.' },
      { slug: 'james', chapter: 5, from: 1, to: 6, says: '“Come now, you who are rich, weep and wail”: your wealth has rotted and the wages you held back cry out.' },
      { slug: '1-timothy', chapter: 6, from: 9, to: 10, says: '“The love of money is the root of all kinds of evil.”' },
      { slug: '1-timothy', chapter: 6, from: 17, to: 19, says: 'The rich are told not to give it all away but to be generous and not proud.' },
    ],
    readings: [
      {
        view: 'A radical demand, softened over time',
        summary: 'Many scholars see Jesus’ earliest followers giving up property altogether, and later writers, as wealthier people joined the churches, turning renunciation into generosity.',
        sources: [
          'Gerd Theissen, Sociology of Early Palestinian Christianity (Fortress, 1978)',
          'Justo L. González, Faith and Wealth (Harper & Row, 1990)',
        ],
      },
      {
        view: 'Stewardship, not renunciation',
        summary: 'Others read the radical sayings as aimed at particular people and moments, and the New Testament as a whole teaching generous, accountable use of wealth.',
        sources: [
          'Craig L. Blomberg, Neither Poverty nor Riches (IVP, 1999)',
          'Luke Timothy Johnson, Sharing Possessions (Fortress, 1981)',
        ],
      },
    ],
  },
  {
    id: 'slavery',
    short: 'Slavery',
    title: 'Slavery',
    intro: 'Slavery was everywhere in the Roman world, and the New Testament never condemns it outright. Read in order, the passages move from Paul’s “neither slave nor free” to household rules telling slaves to obey even harsh masters.',
    stops: [
      { slug: '1-corinthians', chapter: 7, from: 20, to: 24, says: '“If you can gain your freedom, take the opportunity.” The Greek can also mean the opposite, “make the most of your condition”, and translations split.' },
      { slug: 'galatians', chapter: 3, from: 28, to: 28, says: '“Neither … slave nor free”, all one in Christ.' },
      { slug: 'philemon', chapter: 1, from: 15, to: 17, says: 'Paul sends the slave Onesimus back to his master, asking that he be received “no longer as a slave, but … as a beloved brother”.' },
      { slug: 'mark', chapter: 10, from: 42, to: 45, says: 'Whoever wants to be first “must be the slave of all”.' },
      { slug: 'luke', chapter: 17, from: 7, to: 10, says: 'Jesus’ parable takes slavery for granted: a slave who has done his work should say, “we have only done our duty”.' },
      { slug: 'colossians', chapter: 3, from: 22, to: 25, says: '“Slaves, obey your earthly masters in everything.”' },
      { slug: 'colossians', chapter: 4, from: 1, to: 1, says: 'Masters must be fair, since they too have a Master.' },
      { slug: 'ephesians', chapter: 6, from: 5, to: 9, says: 'Slaves obey “as you would obey Christ”; masters stop threatening.' },
      { slug: '1-peter', chapter: 2, from: 18, to: 21, says: 'Submit even to masters who are harsh, following Christ who suffered unjustly.' },
      { slug: 'titus', chapter: 2, from: 9, to: 10, says: 'Slaves should please their masters in everything and not talk back.' },
      { slug: 'revelation', chapter: 18, from: 11, to: 13, says: 'Among the cargoes of doomed “Babylon”: “bodies and souls” of people.' },
    ],
    readings: [
      {
        view: 'Accepted, then reinforced',
        summary: 'Many historians see the churches accepting slavery as part of the household, and the later letters strengthening masters’ authority, which is how these texts were used to defend slavery in the American South.',
        sources: [
          'Jennifer A. Glancy, Slavery in Early Christianity (Oxford, 2002)',
          'J. Albert Harrill, Slaves in the New Testament (Fortress, 2006)',
          'Mark A. Noll, The Civil War as a Theological Crisis (North Carolina, 2006)',
        ],
      },
      {
        view: 'Seeds of abolition',
        summary: 'Others argue that “neither slave nor free”, Philemon and the call to treat slaves as brothers set principles that, worked out over time, led Christians to oppose slavery.',
        sources: [
          'William J. Webb, Slaves, Women and Homosexuals (IVP, 2001)',
        ],
      },
    ],
  },
];
