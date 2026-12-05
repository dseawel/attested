// "Choices" pages for Gospel Parallels: a short reading of what each Gospel's author(s) did.
// The Gospels are anonymous; "Mark", "Matthew" and "Luke" name the books, not known people.
// DRAFT: written from mainstream scholarship (e.g. Bart Ehrman, The New Testament: A Historical
// Introduction; Raymond Brown, An Introduction to the New Testament), for Dan to rewrite in his
// own voice. Every point names the verses it rests on, so a reader can check it.
// The measured parts (what was kept, left out, added, reworded) come from
// public/data/parallels/profiles.json, built by pipeline/profiles.py.

export const WRITERS = {
  mk: {
    name: 'Mark',
    lede: 'The earliest Gospel, and the rawest: fast, urgent, and willing to show Jesus’ limits and his followers’ failures.',
    points: [
      { text: 'Everything happens “immediately”: the word appears over 40 times, and the later Gospels cut most of them.', refs: [['mk', '1:10–12']] },
      { text: 'This Jesus has edges: he gets angry, and at Nazareth he “could not” do miracles.', refs: [['mk', '3:5'], ['mk', '6:5']] },
      { text: 'The disciples rarely understand. “Do you still have no faith?”', refs: [['mk', '4:40'], ['mk', '8:17–21']] },
      { text: 'Jesus keeps telling people to keep quiet about who he is, a puzzle scholars call the “messianic secret.”', refs: [['mk', '1:44'], ['mk', '8:30']] },
      { text: 'On the cross he cries, “My God, my God, why have you forsaken me?”', refs: [['mk', '15:34']] },
      { text: 'The earliest manuscripts end at 16:8, with the women running from the tomb afraid. The endings after it were added later.', refs: [['mk', '16:8']] },
    ],
  },
  mt: {
    name: 'Matthew',
    lede: 'Mark retold for a Jewish-Christian community: Jesus as the fulfillment of Israel’s scriptures and the true teacher of its Law, in sharp conflict with the Pharisees.',
    points: [
      { text: 'Again and again, “this happened to fulfill what was spoken by the prophet.”', refs: [['mt', '1:22–23'], ['mt', '2:15'], ['mt', '8:17']] },
      { text: 'Jesus has not come to abolish the Law but to fulfill it, teaching from a mountain like a new Moses.', refs: [['mt', '5:1'], ['mt', '5:17–20']] },
      { text: 'The Pharisees are “hypocrites,” with a whole chapter of woes, likely reflecting the community’s rivalry with the synagogue after 70 CE.', refs: [['mt', '23:13–33']] },
      { text: 'The only Gospel to speak of the “church,” with rules for its life together.', refs: [['mt', '16:18'], ['mt', '18:15–17']] },
      { text: 'Judgment and reward run through the parables found only here: the weeds, the net, the sheep and the goats.', refs: [['mt', '13:24–30'], ['mt', '25:31–46']] },
      { text: 'It softens Mark. “No faith” becomes “little faith”; Jesus “could not” becomes “did not.”', refs: [['mt', '8:26'], ['mt', '13:58']] },
    ],
  },
  lk: {
    name: 'Luke',
    lede: 'An “orderly account” for a Gentile reader, the first of two volumes with Acts: good news for outsiders, the poor and women, and a Jesus who dies innocent and at peace.',
    points: [
      { text: 'The author(s) write as historians, addressing “most excellent Theophilus.”', refs: [['lk', '1:1–4']] },
      { text: 'Reversal: the mighty brought down and the humble lifted up; the rich man and Lazarus.', refs: [['lk', '1:51–53'], ['lk', '16:19–31']] },
      { text: 'Outsiders are the heroes of the stories found only here: a Samaritan, a tax collector, a prodigal son, a sinful woman.', refs: [['lk', '10:25–37'], ['lk', '19:1–10'], ['lk', '15:11–32'], ['lk', '7:36–50']] },
      { text: 'Women travel with Jesus and support him from their own means.', refs: [['lk', '8:1–3'], ['lk', '10:38–42']] },
      { text: 'Jesus dies innocent: Pilate says so three times, and the centurion calls him “righteous.” His last words are trust, not abandonment.', refs: [['lk', '23:4'], ['lk', '23:47'], ['lk', '23:46']] },
      { text: 'It tidies Mark: Galilee’s “sea” becomes a lake, and a whole stretch of Mark (6:45–8:26) is skipped, known as the Great Omission.', refs: [['lk', '5:1'], ['mk', '6:45–8:26']] },
    ],
  },
};

// Shown on every page: the names are tradition's, not the books' own.
export const writersNames = (name) => `The Gospels are anonymous: none names its author. Their titles come from second-century tradition, so here “${name}” means the book, and “the author(s)” whoever wrote it.`;
export const WRITERS_SOURCE = 'A summary of common scholarly readings, drafted for this app. Your reading may differ: every point links to its verses.';
