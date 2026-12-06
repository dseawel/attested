// Origins › How did it reach us? › Added later: passages most Bibles still print that the earliest
// manuscripts don't have. For each: what it says, the forms it takes in the manuscripts, when it first
// appears, and what scholars conclude. `check`: a verse whose collation shows which of Attested's
// manuscripts have the passage and which lack it (only where the whole verse is the addition).
// `events`: [year, has it?, label, 'ms' a manuscript or 'w' a writer, translation or edition], for the timeline.
// A summary of standard text-critical sources, chiefly Bruce Metzger's Textual Commentary, drafted for this app.

export const ADDITIONS = [
  {
    id: 'mark-ending',
    events: [[180, true, 'Irenaeus quotes it', 'w'], [325, false, 'Eusebius: best copies end at 16:8', 'w'], [337, false, 'Vaticanus', 'ms'], [342, false, 'Sinaiticus', 'ms'], [400, true, 'Bezae', 'ms'], [400, false, 'Bobbiensis (the short ending only)', 'w'], [437, true, 'Alexandrinus', 'ms'], [437, true, 'Washingtonianus (with Freer Logion)', 'ms']], title: 'The ending of Mark', ref: ['mark', 16, 9, 20], label: 'Mark 16:9–20', sub: 'Mark 16:9–20 · four different endings',
    says: 'After the women flee the empty tomb “because they were afraid” (16:8), twelve more verses: Jesus appears to Mary Magdalene, to two travelers and to the Eleven, sends them out, promises that believers will handle snakes and drink poison unharmed, and is taken up to heaven.',
    check: ['mark', 16, 9],
    formsLabel: 'The four endings in the manuscripts',
    forms: [
      { name: 'Stops at 16:8', text: 'The two oldest complete copies end with the women’s fear. Vaticanus leaves the rest of the column blank, the only blank column in its New Testament. Eusebius and Jerome both say the most accurate copies they knew ended here.', wits: ['א 01', 'B 03'] },
      { name: 'The short ending', text: 'One sentence: the women report to Peter, and Jesus sends out “the sacred and imperishable proclamation of eternal salvation”. It stands alone in one Old Latin copy (Bobbiensis, about 400), and a few Greek copies give it before the long ending.', wits: ['k (Latin)'] },
      { name: 'The long ending', text: 'Verses 9–20, in most later copies and so in the King James Version.', wits: ['A 02', 'C 04', 'D 05', 'most later copies'] },
      { name: 'The long ending, expanded', text: 'One copy adds a speech after verse 14, the “Freer Logion”, in which the disciples blame Satan for their unbelief. Jerome knew of it too.', wits: ['W 032'] },
    ],
    first: 'Irenaeus quotes verse 19 as Mark’s around 180, so the long ending was circulating by then. Its vocabulary differs from the rest of Mark, and its appearances read like a summary of Luke and John.',
    readings: [
      { view: 'Mark ended at 16:8', summary: 'Most scholars think the long and short endings were written later to finish an ending that seemed too abrupt. Some think Mark meant to stop on the women’s silence; others that the last page was lost.', sources: ['Bruce M. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994)', 'Bart D. Ehrman, Misquoting Jesus (HarperSanFrancisco, 2005)'] },
      { view: 'The long ending is original', summary: 'A minority argue the long ending is Mark’s, pointing to how early and widely it was known.', sources: ['Nicholas P. Lunn, The Original Ending of Mark (Pickwick, 2014)', 'David Alan Black (ed.), Perspectives on the Ending of Mark: 4 Views (B&H, 2008)'] },
    ],
  },
  {
    id: 'adultery',
    events: [[150, false, '𝔓66', 'ms'], [187, false, '𝔓75', 'ms'], [230, true, 'Didascalia tells the story', 'w'], [337, false, 'Vaticanus', 'ms'], [342, false, 'Sinaiticus', 'ms'], [383, true, 'Jerome’s Vulgate', 'w'], [400, true, 'Bezae', 'ms'], [437, false, 'Washingtonianus', 'ms']], title: 'The woman caught in adultery', ref: ['john', 7, 53, 53], label: 'John 7:53–8:11', sub: 'John 7:53–8:11 · turns up in five places',
    says: '“Let him who is without sin among you be the first to throw a stone at her.” The scribes and Pharisees leave one by one, and Jesus tells the woman, “Go, and sin no more.”',
    check: ['john', 7, 53],
    formsLabel: 'Where it turns up',
    forms: [
      { name: 'Missing entirely', text: 'The earliest copies of John go straight from 7:52 to 8:12. Several early church writers who comment on John verse by verse skip it.', wits: ['𝔓66', '𝔓75', 'א 01', 'B 03', 'W 032'] },
      { name: 'After John 7:52', text: 'Where most Bibles print it. The oldest Greek copy with it is Codex Bezae, around 400.', wits: ['D 05', 'most later copies'] },
      { name: 'After John 7:36', text: 'In one later copy.', wits: ['225'] },
      { name: 'At the end of John', text: 'After 21:25, as a kind of appendix.', wits: ['family 1'] },
      { name: 'In Luke', text: 'After Luke 21:38, where it fits the scene of Jesus teaching in the temple each day.', wits: ['family 13'] },
    ],
    first: 'The story is told in a Syrian church manual of the 200s, the Didascalia, without naming a Gospel, and Papias may refer to a similar story. Jerome put it in the Latin Vulgate around 383, and Augustine thought some had cut it, afraid it made adultery look easily forgiven.',
    readings: [
      { view: 'Not originally part of John', summary: 'Almost all scholars agree it was added to John later, which is why most modern Bibles bracket it. Many think it preserves an old and possibly true story about Jesus that circulated on its own.', sources: ['Bruce M. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994)', 'Jennifer Knust and Tommy Wasserman, To Cast the First Stone (Princeton, 2019)', 'Chris Keith, The Pericope Adulterae, the Gospel of John, and the Literacy of Jesus (Brill, 2009)'] },
      { view: 'Original, and removed', summary: 'A small minority, chiefly defenders of the text found in most later manuscripts, argue it belongs to John and was cut out early, as Augustine suggested.', sources: [] },
    ],
  },
  {
    id: 'comma',
    events: [[337, false, 'Vaticanus', 'ms'], [342, false, 'Sinaiticus', 'ms'], [380, true, 'Priscillian (Latin)', 'w'], [437, false, 'Alexandrinus', 'ms'], [800, true, 'Latin Bibles', 'w'], [1350, true, 'Greek copy 629', 'ms'], [1522, true, 'Erasmus, 3rd edition', 'w']], title: 'The Trinity verse', ref: ['1-john', 5, 7, 8], sub: '1 John 5:7–8 · first in Greek in the 1300s',
    says: 'The King James reads: “For there are three that bear record in heaven, the Father, the Word, and the Holy Ghost: and these three are one. And there are three that bear witness in earth…” Modern Bibles have only the second half.',
    formsLabel: 'The two forms',
    forms: [
      { name: 'Without the heavenly witnesses', text: '“There are three that testify: the Spirit, the water, and the blood.” Every Greek copy for over a thousand years.', wits: ['א 01', 'B 03', 'A 02', 'every Greek copy before 1300'] },
      { name: 'With “the Father, the Word, and the Holy Spirit”', text: 'First in Latin, quoted around 380 by the Spanish bishop Priscillian, and in Latin Bibles from about 800. In Greek only in a handful of copies from the 1300s on, some translated from the Latin.', wits: ['629 (1300s)', '61 (about 1520)'] },
    ],
    first: 'Erasmus left it out of his Greek New Testament in 1516 and 1519. When a Greek copy containing it was produced, he included it in 1522, and from there it passed into the King James Version.',
    readings: [
      { view: 'A Latin addition', summary: 'Scholars of every tradition agree it began as an explanation in the margin of Latin copies and was later copied into the text. No early church writer uses it in the debates over the Trinity, where it would have been decisive.', sources: ['Bruce M. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994)', 'Grantley McDonald, Biblical Criticism in Early Modern Europe: Erasmus, the Johannine Comma and Trinitarian Debate (Cambridge, 2016)'] },
    ],
  },
  {
    id: 'bloody-sweat',
    events: [[155, true, 'Justin Martyr', 'w'], [180, true, 'Irenaeus', 'w'], [187, false, '𝔓75', 'ms'], [250, false, '𝔓69', 'ms'], [337, false, 'Vaticanus', 'ms'], [342, true, 'Sinaiticus', 'ms'], [400, true, 'Bezae', 'ms'], [437, false, 'Alexandrinus', 'ms']], title: 'Sweat like drops of blood', ref: ['luke', 22, 43, 44], sub: 'Luke 22:43–44 · in some early copies, not others',
    says: 'In the garden an angel strengthens Jesus, and in his anguish “His sweat became like drops of blood falling to the ground.”',
    check: ['luke', 22, 43],
    formsLabel: 'The two forms',
    forms: [
      { name: 'Without the verses', text: 'The oldest copy of Luke, and Vaticanus, go straight from Jesus’ prayer to his rising from it. Some copies that have the verses mark them as doubtful.', wits: ['𝔓75', 'B 03', 'A 02', 'W 032'] },
      { name: 'With them', text: 'Sinaiticus as first written (a later corrector marked them for deletion), Codex Bezae and most later copies. One family of copies moves them into Matthew instead.', wits: ['א 01', 'D 05', 'most later copies'] },
    ],
    first: 'Justin Martyr mentions the sweat like drops around 155, and Irenaeus soon after, so the verses were known early, whether or not Luke wrote them.',
    readings: [
      { view: 'Added', summary: 'Some argue scribes added them to stress that Jesus truly suffered in the flesh, against those who said he only seemed human. Luke elsewhere tones down Jesus’ distress, which the verses would undo.', sources: ['Bart D. Ehrman, The Orthodox Corruption of Scripture (Oxford, 1993)'] },
      { view: 'Original, and removed', summary: 'Others argue scribes removed them because a Jesus in agony seemed unworthy of him, and that the vocabulary fits Luke.', sources: ['Raymond E. Brown, The Death of the Messiah (Doubleday, 1994)'] },
    ],
  },
  {
    id: 'forgive',
    events: [[180, true, 'Irenaeus', 'w'], [187, false, '𝔓75', 'ms'], [337, false, 'Vaticanus', 'ms'], [342, true, 'Sinaiticus', 'ms'], [400, false, 'Bezae', 'ms'], [437, true, 'Alexandrinus', 'ms'], [437, false, 'Washingtonianus', 'ms']], title: '“Father, forgive them”', ref: ['luke', 23, 34, 34], sub: 'Luke 23:34 · added, or cut?',
    says: '“Father, forgive them, for they do not know what they are doing”: Jesus’ prayer from the cross, only in Luke.',
    formsLabel: 'The two forms',
    forms: [
      { name: 'Without the prayer', text: 'The oldest copy of Luke and several other early witnesses lack it; the verse begins with the soldiers dividing his clothes.', wits: ['𝔓75', 'B 03', 'D 05 (first hand)', 'W 032'] },
      { name: 'With it', text: 'Sinaiticus as first written, Alexandrinus, Ephraemi and most later copies.', wits: ['א 01', 'A 02', 'C 04', 'most later copies'] },
    ],
    first: 'Irenaeus knows the prayer around 180. It matches Stephen’s dying prayer in Acts 7:60, written by the same author.',
    readings: [
      { view: 'Cut by scribes', summary: 'Some think it is original and was removed by scribes who could not accept Jesus forgiving those they blamed for his death, at a time of hostility between Christians and Jews.', sources: ['Bart D. Ehrman, Misquoting Jesus (HarperSanFrancisco, 2005)'] },
      { view: 'Added from tradition', summary: 'Others, including the committee behind the standard Greek text, think it was not in Luke’s first copies but is a genuine early saying, and print it in double brackets.', sources: ['Bruce M. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994)'] },
    ],
  },
  {
    id: 'angel-pool',
    events: [[150, false, '𝔓66', 'ms'], [187, false, '𝔓75', 'ms'], [200, true, 'Tertullian', 'w'], [337, false, 'Vaticanus', 'ms'], [342, false, 'Sinaiticus', 'ms'], [400, false, 'Bezae', 'ms'], [437, true, 'Alexandrinus', 'ms']], title: 'The angel stirring the pool', ref: ['john', 5, 4, 4], sub: 'John 5:3–4 · an explanation added',
    says: 'At the pool of Bethesda the sick wait for the water to move, because “an angel of the Lord went down into the pool and stirred the water”, and the first one in was healed.',
    check: ['john', 5, 4],
    formsLabel: 'The two forms',
    forms: [
      { name: 'Without it', text: 'The oldest copies of John have no angel; the sick man in verse 7 simply says no one helps him into the water when it is stirred.', wits: ['𝔓66', '𝔓75', 'א 01', 'B 03', 'C 04 (first hand)', 'D 05', 'W 032'] },
      { name: 'With it', text: 'Alexandrinus and most later copies, many of which mark the verse as doubtful.', wits: ['A 02', 'most later copies'] },
    ],
    first: 'Tertullian knows the angel at the pool around 200, so the explanation was early, though not in the earliest copies of John.',
    readings: [
      { view: 'An explanation added', summary: 'Nearly all scholars see a scribe explaining why the water was stirred, drawn from a popular belief about the pool. Most modern Bibles skip from verse 3 to verse 5.', sources: ['Bruce M. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994)'] },
    ],
  },
  {
    id: 'eunuch',
    events: [[180, true, 'Irenaeus quotes it', 'w'], [212, false, '𝔓45', 'ms'], [337, false, 'Vaticanus', 'ms'], [342, false, 'Sinaiticus', 'ms'], [437, false, 'Alexandrinus', 'ms'], [550, true, 'Laudianus (E 08)', 'ms'], [1516, true, 'Erasmus', 'w']], title: 'The Ethiopian’s confession', ref: ['acts', 8, 37, 37], sub: 'Acts 8:37 · a baptism formula added',
    says: 'Before Philip baptizes the Ethiopian official: “If you believe with all your heart, you may.” “I believe that Jesus Christ is the Son of God.”',
    check: ['acts', 8, 37],
    formsLabel: 'The two forms',
    forms: [
      { name: 'Without it', text: 'The official asks what prevents him from being baptized, and Philip simply baptizes him.', wits: ['𝔓45', 'א 01', 'B 03', 'A 02', 'C 04'] },
      { name: 'With it', text: 'A sixth-century copy, some later ones and Latin copies. Erasmus took it from a Latin margin into his Greek text, and so into the King James.', wits: ['E 08', 'some later copies', 'Latin'] },
    ],
    first: 'Irenaeus quotes the confession around 180, so it was used early, probably in baptism services, before it was written into Acts.',
    readings: [
      { view: 'A baptism formula added', summary: 'Scholars agree it was added so the story would include the confession of faith that churches asked of those being baptized.', sources: ['Bruce M. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994)'] },
    ],
  },
  {
    id: 'doxology',
    events: [[100, true, 'Didache (shorter form)', 'w'], [200, false, 'Tertullian', 'w'], [235, false, 'Origen', 'w'], [250, false, 'Cyprian', 'w'], [337, false, 'Vaticanus', 'ms'], [342, false, 'Sinaiticus', 'ms'], [400, false, 'Bezae', 'ms'], [437, true, 'Washingtonianus', 'ms']], title: '“For yours is the kingdom”', ref: ['matthew', 6, 13, 13], sub: 'Matthew 6:13 · the end of the Lord’s Prayer',
    says: 'The Lord’s Prayer as many say it ends: “For yours is the kingdom and the power and the glory forever. Amen.” Modern Bibles end at “deliver us from the evil one.”',
    formsLabel: 'The forms',
    forms: [
      { name: 'No ending', text: 'The oldest copies of Matthew stop at “deliver us from evil”, and Luke’s shorter version of the prayer never has it.', wits: ['א 01', 'B 03', 'D 05'] },
      { name: '“The power and the glory”', text: 'A shorter form, without “the kingdom”, appears in the Didache, a church manual from around 100, and in some early translations.', wits: ['Didache'] },
      { name: '“The kingdom and the power and the glory”', text: 'In Washingtonianus and most later copies.', wits: ['W 032', 'most later copies'] },
    ],
    first: 'The Didache shows churches adding a closing praise when they prayed it by about 100. Origen, Tertullian and Cyprian, writing on the prayer in the 200s, comment on it without the ending.',
    readings: [
      { view: 'Added in worship', summary: 'Scholars agree the ending grew out of how the prayer was said in church, following Jewish practice of closing a prayer with praise (compare 1 Chronicles 29:11), and was then written into Matthew.', sources: ['Bruce M. Metzger, A Textual Commentary on the Greek New Testament (2nd ed., 1994)'] },
    ],
  },
];
