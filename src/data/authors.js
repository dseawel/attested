// Study › Who wrote it? Beyond Paul's letters: the Gospels, the other letters and Revelation.
// For each book: what the book itself says, what early tradition says, and where scholars stand,
// every point tied to a verse. A summary of common positions, drafted for this app.

// Which books name their author, and which don't.
export const NAMED = ['Paul’s 13 letters', 'James', '1 and 2 Peter', 'Jude', 'Revelation (“John”)'];
export const UNNAMED = ['Matthew, Mark, Luke and John', 'Acts', 'Hebrews', '1 John', '2 and 3 John (“the elder”)'];

export const GOSPELS = [
  {
    name: 'Mark',
    says: [{ text: 'Begins “The beginning of the gospel of Jesus Christ” and never names its writer.', ref: ['mark', 1, 1] }],
    tradition: [{ text: 'Papias (early 100s, quoted by Eusebius) says Mark was Peter’s interpreter and wrote down what Peter remembered, “though not in order”.' }],
    scholars: [{ text: 'The writer is unknown. A link to someone named Mark is possible but can’t be checked. Most date it around 70, close to the destruction of the Temple.', ref: ['mark', 13, 2] }],
  },
  {
    name: 'Matthew',
    says: [
      { text: 'Never names its writer. It calls the tax collector “Matthew” where Mark calls him “Levi”, but tells the story in the third person.', ref: ['matthew', 9, 9] },
    ],
    tradition: [{ text: 'Papias says Matthew arranged the sayings “in the Hebrew language”. From the 100s the church read this Gospel as his.' }],
    scholars: [{ text: 'Most think our Matthew was written in Greek and copies much of Mark’s Greek word for word, which an eyewitness apostle would hardly need. The writer is unknown, probably a Jewish follower of Jesus writing in the 80s.' }],
  },
  {
    name: 'Luke (and Acts)',
    says: [
      { text: 'The writer isn’t an eyewitness: he relies on what was “handed down to us by the initial eyewitnesses”, and writes for Theophilus.', ref: ['luke', 1, 2] },
      { text: 'Parts of Acts switch to “we”, as if the writer travelled with Paul.', ref: ['acts', 16, 10] },
    ],
    tradition: [{ text: 'Luke, Paul’s companion, “the beloved physician”.', ref: ['colossians', 4, 14] }],
    scholars: [{ text: 'Divided. The “we” passages may be the writer’s own memories, a travel diary he used, or a storytelling device. Acts’ picture of Paul differs from Paul’s letters in places, which makes some doubt a close companion wrote it.' }],
  },
  {
    name: 'John',
    says: [
      { text: 'Credits “the disciple whom Jesus loved”, never named, and adds “we know that his testimony is true”: someone else is speaking about him.', ref: ['john', 21, 24] },
    ],
    tradition: [{ text: 'Irenaeus (about 180) says John, the Lord’s disciple, wrote it in Ephesus.' }],
    scholars: [{ text: 'Most think it took shape in a circle around the beloved disciple’s memory, finished by others late in the first century. Who the beloved disciple was is debated.' }],
  },
];

// How four anonymous books came to carry names.
export const NAMING = [
  { when: 'Written', text: 'The Gospels circulate without names. None of them says who wrote it.' },
  { when: 'Early 100s', text: 'Papias, a bishop in Asia Minor, links books to Mark and Matthew. His words survive only in quotations by Eusebius.' },
  { when: 'About 180', text: 'Irenaeus names all four and argues there can be only four Gospels, no more and no fewer.' },
  { when: 'About 200', text: 'The oldest surviving copies with titles: P75 ends Luke with “Gospel according to Luke”, and P66 is headed “Gospel according to John”.' },
  { when: 'The debate', text: 'Martin Hengel argued the titles were in use before 100, since every copy that has one gives the same four names. Others think they were added in the 100s, when churches had several Gospels and needed to tell them apart. Either way, “according to” names a tradition, not a signature.' },
];

export const OTHER_LETTERS = [
  {
    name: 'Hebrews',
    says: [{ text: 'Names no writer at all, though Paul opens every letter with his name. It mentions “our brother Timothy”.', ref: ['hebrews', 13, 23] }],
    tradition: [{ text: 'Eastern churches counted it as Paul’s (P46, about 200, puts it right after Romans); Rome long did not. Tertullian named Barnabas. Origen weighed the options and concluded: “who wrote the epistle, in truth, God knows.”' }],
    scholars: [{ text: 'Almost all agree Paul didn’t write it: its Greek and its way of arguing are different. Apollos, Barnabas, Priscilla and others have been proposed. No one knows.' }],
  },
  {
    name: 'James',
    says: [{ text: '“James, a servant of God and of the Lord Jesus Christ”: it doesn’t say which James.', ref: ['james', 1, 1] }],
    tradition: [{ text: 'James “the Lord’s brother”, leader of the church in Jerusalem.', ref: ['galatians', 1, 19] }],
    scholars: [{ text: 'Divided. Against: its polished Greek, and its slow acceptance (Eusebius still lists it as disputed). For: a Jerusalem leader could have had skilled help, and Greek was widely spoken in Galilee.' }],
  },
  {
    name: '1 Peter',
    says: [
      { text: 'Names Peter as its writer, and was written “through Silvanus”, perhaps a secretary.', ref: ['1-peter', 5, 12] },
    ],
    tradition: [{ text: 'Peter, writing from “Babylon”, often read as Rome.', ref: ['1-peter', 5, 13] }],
    scholars: [{ text: 'Divided. Its fine Greek and its quotations from the Greek Old Testament seem unlike a Galilean fisherman; a secretary could explain both. Many date it after Peter’s death, in the 70s to 90s.' }],
  },
  {
    name: '2 Peter',
    says: [{ text: 'Claims Peter as writer and an eyewitness of Jesus’ majesty.', ref: ['2-peter', 1, 16] }],
    tradition: [{ text: 'Accepted slowly: Origen and Eusebius both knew it was doubted.' }],
    scholars: [
      { text: 'Most think it was written in Peter’s name after his death, perhaps the latest book in the New Testament (early 100s). It treats Paul’s letters as “Scriptures”,', ref: ['2-peter', 3, 16] },
      { text: 'treats the death of “our fathers”, often read as the first Christians, as long past,', ref: ['2-peter', 3, 4] },
      { text: 'and reworks much of Jude.', ref: ['jude', 1, 4] },
    ],
  },
  {
    name: '1, 2 and 3 John',
    says: [
      { text: '1 John names no writer. 2 and 3 John come from “the elder”.', ref: ['2-john', 1, 1] },
    ],
    tradition: [{ text: 'John the apostle. Papias also mentions a “John the Elder”, which may be a second John.' }],
    scholars: [{ text: 'They come from the same circle as the Gospel of John. Whether the elder is the apostle, another John or someone else is debated.' }],
  },
  {
    name: 'Jude',
    says: [{ text: '“Jude, a servant of Jesus Christ and a brother of James.”', ref: ['jude', 1, 1] }],
    tradition: [{ text: 'Judas, one of Jesus’ brothers.', ref: ['mark', 6, 3] }],
    scholars: [{ text: 'Divided. It quotes the Book of Enoch as prophecy, which troubled early readers and slowed its acceptance.', ref: ['jude', 1, 14] }],
  },
];

export const REVELATION = {
  says: [
    { text: 'Its writer gives his name, John, more than once,', ref: ['revelation', 1, 1] },
    { text: 'and says he was on Patmos “because of the word of God”. He never calls himself an apostle.', ref: ['revelation', 1, 9] },
    { text: 'He speaks of “the twelve apostles of the Lamb” as figures he looks back on.', ref: ['revelation', 21, 14] },
  ],
  tradition: [{ text: 'Justin Martyr (about 155) and Irenaeus identify him as John the apostle. In the mid-200s Dionysius, bishop of Alexandria, disagreed: the book’s Greek and style are so unlike the Gospel of John that its writer, he argued, was another John. He noted two tombs of John at Ephesus.' }],
  scholars: [{ text: 'Most agree with Dionysius: a Christian prophet named John, not the apostle and not the writer of John’s Gospel. Some traditional scholars still hold that the apostle wrote it. It’s usually dated about 95, under the emperor Domitian; some argue for the late 60s, under Nero.' }],
};
