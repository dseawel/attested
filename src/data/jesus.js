// Origins › Who? › Jesus: what historians can say about Jesus, and on what evidence.
// Not whether Christianity is true: how secure each claim is by the ordinary methods of history.
// Claims sit in four tiers, from most secure to beyond what history can settle, on the model of
// E. P. Sanders's list of "almost indisputable facts" (Jesus and Judaism, 1985).
// A ref is [book, chapter, from, to]. `see` links to other Origins sections: { section, item, text }.
// Scholars are named with the book where they make the case, so every view can be checked.

export const TIERS = [
  { id: 'certain', label: 'Almost certain', blurb: 'Accepted by nearly all historians, religious or not.' },
  { id: 'probable', label: 'Probable', blurb: 'Accepted by most, with some doubt.' },
  { id: 'debated', label: 'Debated', blurb: 'Serious scholars land on different sides.' },
  { id: 'beyond', label: 'Beyond history', blurb: 'Questions that history’s methods can’t settle either way.' },
];

// The evidence: the sources a historian of Jesus works from.
export const EVIDENCE = [
  {
    id: 'paul', title: 'Paul’s letters', date: 'c. 50–60',
    says: 'The earliest writings about Jesus, about twenty years after his death. Paul says little about Jesus’s life, but he met Peter and “James, the Lord’s brother” in Jerusalem, and he quotes traditions he was taught: the Last Supper, and a short creed of the death, burial and appearances.',
    debated: 'Nearly all scholars agree the creed in 1 Corinthians 15:3–7 is older than Paul’s letter, and many date it to within a few years of the crucifixion. How much more Paul knew than he wrote is debated.',
    refs: [['galatians', 1, 18, 19], ['1-corinthians', 15, 3, 7], ['1-corinthians', 11, 23, 25]],
  },
  {
    id: 'gospels', title: 'The Gospels', date: 'c. 70–100',
    says: 'Four accounts written 40 to 70 years after Jesus, by authors who don’t name themselves. Matthew and Luke used Mark, and probably a shared collection of sayings (Q); John goes his own way. That gives historians several partly independent strands: Mark, Q, Matthew’s and Luke’s own material, and John.',
    debated: 'They were written to persuade, not as neutral history, and they differ in places. How much they preserve of memory, and how much of later belief, is the central question of the field.',
    see: [{ section: 'authorship', text: 'Who wrote them' }, { tool: 'parallels', text: 'How they used one another' }],
  },
  {
    id: 'josephus', title: 'Josephus', date: 'c. 93–94',
    says: 'A Jewish historian who mentions Jesus twice in his Jewish Antiquities. Once in passing, when the high priest has “the brother of Jesus who was called Christ, whose name was James” stoned (20.200). And once in a longer passage on Jesus’s execution under Pilate (18.63–64).',
    debated: 'The brief mention of James is accepted as genuine by most scholars. The longer passage reads in places like a Christian’s words (“he was the Messiah”): nearly all scholars think Christian copyists added to it, and most think Josephus wrote a shorter, neutral original.',
  },
  {
    id: 'tacitus', title: 'Tacitus', date: 'c. 116',
    says: 'The Roman historian, describing Nero’s blame of Christians for the fire of Rome in 64, explains their name: Christus “had been executed in the reign of Tiberius by the procurator Pontius Pilate” (Annals 15.44).',
    debated: 'Generally accepted as genuine, and hostile to Christians, so unlikely to be a Christian addition. Tacitus doesn’t say where he learned it, so it may repeat what Christians themselves said.',
  },
  {
    id: 'others', title: 'Other Roman writers', date: 'c. 110–120',
    says: 'Pliny the Younger, governor in Asia Minor, writes to the emperor Trajan that Christians sing hymns “to Christ as to a god” (Letters 10.96). Suetonius says Claudius expelled Jews from Rome over disturbances “at the instigation of Chrestus” (Claudius 25).',
    debated: 'These show what Christians believed by the early 2nd century, but say almost nothing about Jesus himself. Whether Suetonius’s “Chrestus” means Jesus is disputed.',
  },
  {
    id: 'method', title: 'How historians judge', date: 'method',
    says: 'Historians weigh each story with tests. Multiple attestation: is it in more than one independent source? Embarrassment: would followers have invented something awkward for them? Fit: does it fit Judaism in Galilee and Judea under Rome? Dissimilarity: does it differ from what the later church believed?',
    debated: 'Since about 2010 many scholars have questioned these tests. They point out that every memory is already an interpretation, and some prefer to ask what the earliest memories of Jesus looked like overall (Keith and Le Donne, eds., Jesus, Criteria, and the Demise of Authenticity, 2012).',
  },
];

export const JESUS = [
  // Almost certain
  {
    id: 'existed', tier: 'certain', title: 'Jesus existed', short: 'He existed',
    says: 'A Jewish man named Jesus lived in Galilee and Judea in the early 1st century.',
    refs: [['galatians', 1, 18, 19], ['mark', 6, 3, 3]],
    why: 'Paul knew Jesus’s brother James and his follower Peter personally, within a few years of the crucifixion. Josephus and Tacitus, neither of them Christian, mention him. And the earliest sources record things followers would hardly invent, such as his baptism by John and his death on a cross.',
    views: [
      { who: 'Nearly all specialists', text: 'Christian, Jewish and non-religious alike: Jesus existed. Bart Ehrman, an agnostic, wrote a book defending it (Did Jesus Exist?, 2012).' },
      { who: 'Mythicists', text: 'A small group argues that Jesus began as a heavenly figure later placed in history (Richard Carrier, On the Historicity of Jesus, 2014). Almost all scholars of antiquity reject this.' },
    ],
    sources: ['Bart Ehrman, Did Jesus Exist? (2012)', 'Robert Van Voorst, Jesus Outside the New Testament (2000)', 'Richard Carrier, On the Historicity of Jesus (2014)'],
  },
  {
    id: 'nazareth', tier: 'certain', title: 'From Nazareth in Galilee', short: 'From Nazareth',
    says: 'He grew up in Nazareth, a small village in Galilee, in a Jewish family.',
    refs: [['mark', 1, 9, 9], ['mark', 6, 1, 3], ['john', 1, 45, 46]],
    why: 'Every Gospel ties him to Nazareth, an obscure village that was no help to the claim he was the Messiah. John even records the sneer, “Can anything good come from Nazareth?”',
    views: [{ who: 'Broadly agreed', text: 'His birthplace is another question (see Born in Bethlehem?).' }],
    see: [{ section: 'jesus', item: 'bethlehem', text: 'Born in Bethlehem?' }],
    sources: ['E. P. Sanders, The Historical Figure of Jesus (1993)', 'John P. Meier, A Marginal Jew, vol. 1 (1991)'],
  },
  {
    id: 'baptism', tier: 'certain', title: 'Baptized by John', short: 'Baptized by John',
    says: 'He was baptized by John the Baptist, and his own work began in John’s movement.',
    refs: [['mark', 1, 9, 11], ['matthew', 3, 13, 15], ['luke', 3, 21, 22]],
    why: 'An awkward story for followers to invent: the greater one baptized by the lesser, in a baptism for the forgiveness of sins. You can watch the Gospels soften it. In Matthew, John protests first; Luke mentions the baptism only in passing; John’s Gospel never says it happened.',
    views: [{ who: 'Broadly agreed', text: 'Scholars differ on what it meant to Jesus, not whether it happened.' }],
    sources: ['E. P. Sanders, Jesus and Judaism (1985)', 'John P. Meier, A Marginal Jew, vol. 2 (1994)'],
  },
  {
    id: 'kingdom', tier: 'certain', title: 'Preached the kingdom of God', short: 'The kingdom of God',
    says: 'His central message was the coming kingdom of God.',
    refs: [['mark', 1, 14, 15], ['luke', 11, 20, 20], ['matthew', 6, 9, 10]],
    why: 'It runs through every early strand (Mark, the sayings shared by Matthew and Luke, and each one’s own material), and it is rare in Paul’s letters, so it is not simply the later church speaking.',
    views: [{ who: 'Debated', text: 'What he meant by it, whether a coming act of God soon or a present reality, is debated. See Did he expect the end soon?' }],
    see: [{ section: 'jesus', item: 'apocalyptic', text: 'Did he expect the end soon?' }],
    sources: ['E. P. Sanders, Jesus and Judaism (1985)', 'John P. Meier, A Marginal Jew, vol. 2 (1994)'],
  },
  {
    id: 'healer', tier: 'certain', title: 'Known as a healer and exorcist', short: 'Healer and exorcist',
    says: 'People in his own lifetime saw him as a healer and exorcist.',
    refs: [['mark', 1, 32, 34], ['mark', 3, 22, 22], ['luke', 11, 20, 20]],
    why: 'Healings and exorcisms appear in every Gospel strand, and even his opponents grant them: they say he casts out demons by Beelzebul. John Meier concludes it has as much support as almost anything we can say about him.',
    views: [{ who: 'A distinction', text: 'This says what people believed they saw. Whether God acted is a separate question (see Miracles as acts of God). Many historians treat the “nature miracles”, such as walking on water, differently from healings.' }],
    see: [{ section: 'jesus', item: 'miracles', text: 'Miracles as acts of God' }],
    sources: ['John P. Meier, A Marginal Jew, vol. 2 (1994)', 'Graham Twelftree, Jesus the Miracle Worker (1999)'],
  },
  {
    id: 'twelve', tier: 'certain', title: 'Called twelve disciples', short: 'The twelve',
    says: 'He gathered an inner group of twelve, a number that recalls the twelve tribes of Israel.',
    refs: [['1-corinthians', 15, 5, 5], ['mark', 3, 13, 19]],
    why: 'Paul’s creed already speaks of “the Twelve”, and the Gospels name them, though their lists don’t quite match. Including Judas, who betrayed him, among them is not something followers would invent.',
    views: [{ who: 'Broadly agreed', text: 'Sanders read the twelve as a sign that Jesus expected Israel to be restored.' }],
    sources: ['E. P. Sanders, Jesus and Judaism (1985)', 'John P. Meier, A Marginal Jew, vol. 3 (2001)'],
  },
  {
    id: 'temple', tier: 'certain', title: 'A disturbance in the temple', short: 'The temple',
    says: 'In Jerusalem, at Passover, he did something dramatic in the temple courts that alarmed the authorities.',
    refs: [['mark', 11, 15, 18], ['john', 2, 13, 16]],
    why: 'Mark and John both report it, though at opposite ends of his career, and it explains why the temple authorities acted against him that week.',
    views: [
      { who: 'E. P. Sanders', text: 'A symbolic act predicting the temple’s destruction and renewal, not a protest against commerce.' },
      { who: 'Others', text: 'A protest against corruption, or a smaller incident the Gospels enlarged.' },
    ],
    sources: ['E. P. Sanders, Jesus and Judaism (1985)', 'Paula Fredriksen, Jesus of Nazareth, King of the Jews (1999)'],
  },
  {
    id: 'crucified', tier: 'certain', title: 'Crucified under Pontius Pilate', short: 'Crucified',
    says: 'He was crucified by the Romans under Pilate, governor of Judea from 26 to 36, as “King of the Jews”.',
    refs: [['mark', 15, 15, 15], ['mark', 15, 26, 26], ['1-corinthians', 2, 2, 2]],
    why: 'The best-attested event of his life: in every Gospel, in Paul, and in Josephus and Tacitus. A crucified Messiah was “a stumbling block”, as Paul admits (1 Corinthians 1:23), so no follower would invent it. Rome crucified rebels, and the charge on the cross was political.',
    views: [{ who: 'Broadly agreed', text: 'Paula Fredriksen calls it perhaps the one undisputed fact. What led to it is debated: see Did he claim to be the Messiah?' }],
    see: [{ section: 'jesus', item: 'messiah', text: 'Did he claim to be the Messiah?' }, { section: 'contradictions', item: 'day', text: 'Which day did he die?' }],
    sources: ['Paula Fredriksen, Jesus of Nazareth, King of the Jews (1999)', 'Raymond Brown, The Death of the Messiah (1994)'],
  },
  {
    id: 'appeared', tier: 'certain', title: 'His followers believed he appeared to them', short: 'The appearances',
    says: 'Soon after his death, his followers, and some who had not followed him, came to believe they had seen him alive.',
    refs: [['1-corinthians', 15, 3, 8], ['galatians', 1, 15, 16]],
    why: 'Paul’s creed lists the appearances within a few years of the crucifixion, and Paul claims one himself. The movement survived the death of its leader, which needs an explanation.',
    views: [{ who: 'Broadly agreed', text: 'Historians agree on the belief and the experiences. What caused them is the question of the resurrection, beyond history’s reach (see The resurrection).' }],
    see: [{ section: 'jesus', item: 'resurrection', text: 'The resurrection' }],
    sources: ['E. P. Sanders, The Historical Figure of Jesus (1993)', 'Bart Ehrman, How Jesus Became God (2014)', 'Dale Allison, The Resurrection of Jesus (2021)'],
  },
  // Probable
  {
    id: 'james', tier: 'probable', title: 'He had brothers, among them James', short: 'His brother James',
    says: 'He had brothers and sisters. One brother, James, later led the Jerusalem church.',
    refs: [['mark', 6, 3, 3], ['galatians', 1, 19, 19], ['1-corinthians', 15, 7, 7]],
    why: 'Paul met James and calls him “the Lord’s brother”; Josephus independently calls him “the brother of Jesus who was called Christ”. Mark names four brothers.',
    views: [{ who: 'A later question', text: 'Catholic and Orthodox tradition reads “brothers” as cousins or Joseph’s sons from an earlier marriage, to keep Mary a virgin. Most historians take the word in its plain sense.' }],
    sources: ['John P. Meier, A Marginal Jew, vol. 1 (1991)', 'Josephus, Jewish Antiquities 20.200'],
  },
  {
    id: 'sinners', tier: 'probable', title: 'Ate with tax collectors and sinners', short: 'Tax collectors and sinners',
    says: 'He was known for eating with people others shunned, and was criticized for it.',
    refs: [['mark', 2, 15, 17], ['luke', 7, 34, 34]],
    why: 'The insult “a glutton and a drunkard, a friend of tax collectors and sinners” is not something followers would invent, and it is in both Mark and the shared sayings.',
    views: [{ who: 'E. P. Sanders', text: 'The offense was offering God’s kingdom to the wicked without first requiring the usual repentance, not table manners.' }],
    sources: ['E. P. Sanders, Jesus and Judaism (1985)'],
  },
  {
    id: 'women', tier: 'probable', title: 'Women among his followers', short: 'Women followers',
    says: 'Women, among them Mary Magdalene, followed him and supported his group.',
    refs: [['luke', 8, 1, 3], ['mark', 15, 40, 41]],
    why: 'Several strands name women followers, and Mary Magdalene is at the cross and the tomb in every Gospel. In that culture women were poor witnesses, so naming them was not an obvious invention.',
    views: [{ who: 'Broadly agreed', text: 'How large their role was is debated.' }],
    sources: ['Richard Bauckham, Gospel Women (2002)'],
  },
  {
    id: 'supper', tier: 'probable', title: 'A last meal with his followers', short: 'The Last Supper',
    says: 'On his last night he shared a meal with his followers and gave the bread and cup a meaning tied to his death and the kingdom.',
    refs: [['1-corinthians', 11, 23, 25], ['mark', 14, 22, 25]],
    why: 'Paul passes it on as a tradition he received, writing in the 50s, and Mark tells it too, in similar words.',
    views: [{ who: 'Debated', text: 'Whether it was a Passover meal (Mark) or the night before Passover (John), and how much of the wording goes back to Jesus.' }],
    see: [{ section: 'contradictions', item: 'day', text: 'Which day did he die?' }],
    sources: ['John P. Meier, A Marginal Jew, vol. 1 (1991)', 'Joachim Jeremias, The Eucharistic Words of Jesus (1966)'],
  },
  // Debated
  {
    id: 'bethlehem', tier: 'debated', title: 'Born in Bethlehem?', short: 'Bethlehem',
    says: 'Matthew and Luke say he was born in Bethlehem, the town of King David.',
    refs: [['matthew', 2, 1, 6], ['luke', 2, 1, 7], ['john', 7, 41, 42]],
    why: 'Only the two birth stories say so, and they don’t agree on how: in Matthew the family lives in Bethlehem and later moves to Nazareth; in Luke they live in Nazareth and travel to Bethlehem for a census that is hard to fit with known history. Mark and John don’t mention it, and in John the crowd assumes he isn’t from Bethlehem. A Messiah was expected from David’s town.',
    views: [
      { who: 'Many critical scholars', text: 'Probably born in Nazareth; Bethlehem expresses a belief that he was David’s heir. John Meier calls it “a theological affirmation” in the form of a narrative.' },
      { who: 'Others', text: 'Two independent accounts agree on Bethlehem despite their differences, which counts for something.' },
    ],
    see: [{ section: 'contradictions', item: 'birth-year', text: 'When was he born?' }, { section: 'prophecy', text: 'Prophecy fulfilled?' }],
    sources: ['Raymond Brown, The Birth of the Messiah (1977, rev. 1993)', 'John P. Meier, A Marginal Jew, vol. 1 (1991)'],
  },
  {
    id: 'messiah', tier: 'debated', title: 'Did he claim to be the Messiah?', short: 'Messiah?',
    says: 'The Gospels have him accept the title, cautiously, and the Romans crucified him as “King of the Jews”.',
    refs: [['mark', 8, 27, 30], ['mark', 14, 61, 62], ['mark', 15, 2, 2]],
    why: 'The charge on the cross needs an explanation, but in the Gospels he rarely claims the title openly, and the later church had every reason to put it on his lips.',
    views: [
      { who: 'Paula Fredriksen', text: 'He did not claim it; crowds at Passover hailed him as Messiah, and Pilate crucified him to end their hopes.' },
      { who: 'Bart Ehrman', text: 'He told his disciples privately he would be king in the coming kingdom, and Judas betrayed that to the authorities.' },
      { who: 'N. T. Wright, Dale Allison', text: 'He saw himself in an exalted role and acted it out, as in the entry to Jerusalem.' },
    ],
    sources: ['Paula Fredriksen, Jesus of Nazareth, King of the Jews (1999)', 'Bart Ehrman, How Jesus Became God (2014)', 'N. T. Wright, Jesus and the Victory of God (1996)', 'Dale Allison, Constructing Jesus (2010)'],
  },
  {
    id: 'apocalyptic', tier: 'debated', title: 'Did he expect the end soon?', short: 'The end soon?',
    says: 'Sayings in the Gospels predict that God would soon transform the world, within his hearers’ lifetime.',
    refs: [['mark', 9, 1, 1], ['mark', 13, 24, 30], ['1-thessalonians', 4, 15, 17]],
    why: 'He began with John the Baptist, who preached a coming judgment, and his followers after him, Paul among them, expected the end soon. A prediction that didn’t come true is not something the church would invent.',
    views: [
      { who: 'Most scholars', text: 'Yes, an apocalyptic prophet (Albert Schweitzer, E. P. Sanders, Bart Ehrman, Dale Allison, Paula Fredriksen).' },
      { who: 'A strong minority', text: 'No, a teacher of wisdom whose kingdom was present, and the end-time sayings came from the later church (John Dominic Crossan, Marcus Borg, the Jesus Seminar).' },
    ],
    see: [{ section: 'apocalypse', text: 'What is an apocalypse?' }],
    sources: ['Bart Ehrman, Jesus: Apocalyptic Prophet of the New Millennium (1999)', 'Dale Allison, Constructing Jesus (2010)', 'John Dominic Crossan, The Historical Jesus (1991)'],
  },
  {
    id: 'tomb', tier: 'debated', title: 'Was the tomb found empty?', short: 'The empty tomb',
    says: 'The Gospels say women found his tomb empty on the third day.',
    refs: [['mark', 16, 1, 8], ['john', 20, 1, 2], ['1-corinthians', 15, 3, 4]],
    why: 'Mark and John both tell it, probably independently, and women as the finders would be an odd invention. But Paul’s creed says “buried” and “raised” without mentioning a tomb, and the accounts differ in detail.',
    views: [
      { who: 'Probably empty', text: 'Dale Allison, after weighing the case against it, leans toward a tomb that was found empty. N. T. Wright argues the tomb and the appearances together explain early belief.' },
      { who: 'Doubtful', text: 'Bart Ehrman and John Dominic Crossan think Romans rarely allowed crucified men a proper burial, so the story may have grown later.' },
    ],
    see: [{ section: 'contradictions', item: 'tomb', text: 'Who went to the tomb?' }],
    sources: ['Dale Allison, The Resurrection of Jesus (2021)', 'N. T. Wright, The Resurrection of the Son of God (2003)', 'Bart Ehrman, How Jesus Became God (2014)', 'John Dominic Crossan, Who Killed Jesus? (1995)'],
  },
  {
    id: 'sayings', tier: 'debated', title: 'How many of the sayings are his?', short: 'His words',
    says: 'The Gospels give long speeches; John’s differ in style from the others’ entirely.',
    refs: [['matthew', 5, 1, 12], ['john', 8, 58, 58]],
    why: 'Sayings were passed on by memory and retold for new settings. Short, memorable sayings and parables in the first three Gospels are usually judged closest to Jesus; the long speeches of John, furthest.',
    views: [
      { who: 'The Jesus Seminar', text: 'Voted that under a fifth of the sayings go back to him.' },
      { who: 'Memory approach', text: 'Asks what general impression the earliest memories give, rather than sorting single sayings (James Dunn, Jesus Remembered, 2003).' },
    ],
    see: [{ tool: 'parallels', text: 'Compare the Gospels in Gospel Parallels' }],
    sources: ['Robert Funk and the Jesus Seminar, The Five Gospels (1993)', 'James Dunn, Jesus Remembered (2003)'],
  },
  // Beyond history
  {
    id: 'resurrection', tier: 'beyond', title: 'The resurrection', short: 'The resurrection',
    says: 'Christian faith holds that God raised Jesus bodily from the dead.',
    refs: [['1-corinthians', 15, 12, 20], ['luke', 24, 36, 43]],
    why: 'Historians can examine the evidence for the experiences and the beliefs. Whether a dead man was raised by God depends on whether you think such events can happen, which history alone can’t decide.',
    views: [
      { who: 'N. T. Wright, Michael Licona', text: 'The resurrection is the best historical explanation of the empty tomb, the appearances and the rise of the church.' },
      { who: 'Bart Ehrman', text: 'A historian can say the disciples believed it, but can never conclude a miracle is the most probable explanation.' },
      { who: 'Dale Allison', text: 'A believer who finds the evidence strong but not compelling, and says reason alone won’t settle it.' },
    ],
    sources: ['N. T. Wright, The Resurrection of the Son of God (2003)', 'Michael Licona, The Resurrection of Jesus: A New Historiographical Approach (2010)', 'Bart Ehrman, How Jesus Became God (2014)', 'Dale Allison, The Resurrection of Jesus (2021)'],
  },
  {
    id: 'miracles', tier: 'beyond', title: 'Miracles as acts of God', short: 'Miracles',
    says: 'The Gospels present his healings and wonders as signs of God’s power.',
    refs: [['mark', 2, 1, 12], ['john', 2, 11, 11]],
    why: 'Historians can say people experienced healings and attributed them to him. Whether God was acting is a question of philosophy and faith. John Meier, a Catholic priest, holds that a historian as historian can’t decide it either way.',
    views: [
      { who: 'Believers', text: 'God acted through him, as the Gospels say.' },
      { who: 'Skeptics', text: 'Psychosomatic healing, reputation and later legend explain the stories.' },
    ],
    see: [{ section: 'jesus', item: 'healer', text: 'Known as a healer and exorcist' }],
    sources: ['John P. Meier, A Marginal Jew, vol. 2 (1994)', 'Craig Keener, Miracles (2011)'],
  },
  {
    id: 'virgin', tier: 'beyond', title: 'The virgin birth', short: 'The virgin birth',
    says: 'Matthew and Luke say Mary conceived Jesus without a human father.',
    refs: [['matthew', 1, 18, 25], ['luke', 1, 26, 35]],
    why: 'Only the two birth stories say it, independently. Paul calls Jesus “born of a woman” without comment, and Mark and John don’t mention it. Whether it happened is a matter of faith; historians can only trace when the belief appears.',
    views: [
      { who: 'Traditional', text: 'Two independent accounts preserve a family tradition.' },
      { who: 'Critical', text: 'The stories express belief in Jesus as Son of God, shaped by Isaiah 7:14 in its Greek translation.' },
    ],
    see: [{ section: 'prophecy', item: 'virgin', text: 'Prophecy: the virgin' }],
    sources: ['Raymond Brown, The Birth of the Messiah (1977, rev. 1993)'],
  },
];
