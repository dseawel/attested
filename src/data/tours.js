// Guided tours of famous variants. Each stop opens a verse with the contested word selected
// (`ci`: the BSB phrase, by index in the verse's chunks) or, for a verse the BSB leaves out,
// that verse's evidence (`omitted: true`), so the evidence drawer shows the manuscripts.
// The notes say what the manuscripts in this app show and what scholars make of it; where the
// reasons are debated, both sides are given.

export const TOURS = [
  {
    id: 'added',
    title: 'Passages added later',
    blurb: 'Three famous passages the earliest manuscripts don’t have.',
    stops: [
      {
        book: 'mark', c: 16, v: 9, to: 20, ci: 3, title: 'The long ending of Mark',
        text: 'Sinaiticus and Vaticanus, the two oldest complete Bibles, end Mark at 16:8, with the women running from the tomb afraid. Verses 9–20 gather appearances told in the other Gospels and Acts, plus snake-handling and tongues. Most scholars think scribes added this ending to finish a Gospel that seemed to stop too abruptly.',
      },
      {
        book: 'john', c: 7, v: 53, ci: 0, title: 'The woman caught in adultery',
        text: 'John 7:53–8:11 is missing from every early manuscript of John in this app, including 𝔓66 and 𝔓75 (both around 200), Sinaiticus and Vaticanus. Later manuscripts place it here, after Luke 21:38, or at the end of John. Many scholars think it was a story that circulated on its own before finding a home in John.',
      },
      {
        book: '1-john', c: 5, v: 7, ci: 2, title: 'The Trinity verse',
        text: 'The KJV reads: “For there are three that bear record in heaven, the Father, the Word, and the Holy Ghost: and these three are one.” Those words, known as the Johannine Comma, appear in no Greek manuscript of the first thousand years. They grew up in Latin Bibles and reached Erasmus’s Greek New Testament in 1522, and from there the KJV. Compare the BSB and KJV lines in the drawer.',
      },
    ],
  },
  {
    id: 'jesus',
    title: 'Changes about Jesus',
    blurb: 'Places where scribes may have adjusted how Jesus is described. Bart Ehrman makes this case in Misquoting Jesus; others think most are accidents.',
    stops: [
      {
        book: 'mark', c: 1, v: 1, ci: 5, title: '“The Son of God”',
        text: 'Does Mark’s first line call Jesus “the Son of God”? The first hand of Codex Sinaiticus doesn’t; a later corrector added it. Scholars are split: scribes may have added the title, or skipped it by accident, since the abbreviated words look alike.',
      },
      {
        book: 'mark', c: 1, v: 41, ci: 0, title: 'Compassion or anger?',
        text: 'When the leper asks to be healed, most manuscripts say Jesus was “moved with compassion.” Codex Bezae says he was “angry.” A scribe is more likely to soften anger than invent it, so some scholars think “angry” is original. Matthew and Luke, retelling Mark, leave the emotion out altogether.',
      },
      {
        book: 'john', c: 1, v: 18, ci: 4, title: '“The only God” or “the only Son”?',
        text: 'The earliest witnesses, 𝔓66, 𝔓75, Sinaiticus and Vaticanus, call Jesus “the only God” (the BSB: “who is Himself God”). Alexandrinus and most later manuscripts read “the only Son.” One reading may stress his divinity; the other may smooth an unusual phrase.',
      },
      {
        book: 'matthew', c: 24, v: 36, ci: 13, title: '“Nor the Son”',
        text: '“No one knows the day or hour, not even the angels in heaven, nor the Son, but only the Father.” Many later manuscripts drop “nor the Son,” perhaps because it seemed to limit what Jesus knew. Washingtonianus is among them here.',
      },
      {
        book: 'luke', c: 2, v: 33, ci: 1, title: '“His father”',
        text: 'Luke writes that the child’s “father and mother” marveled. Some manuscripts, Alexandrinus among them, change “his father” to “Joseph,” perhaps to protect the virgin birth.',
      },
      {
        book: 'luke', c: 22, v: 43, to: 44, ci: 4, title: 'The bloody sweat',
        text: 'An angel strengthens Jesus, and his sweat falls like drops of blood. 𝔓75, Vaticanus and others lack both verses; Sinaiticus’s first hand and Bezae have them. Were they added to show his full humanity, or cut because a Jesus in agony seemed too weak?',
      },
      {
        book: 'luke', c: 23, v: 34, ci: 3, title: '“Father, forgive them”',
        text: '“Father, forgive them, for they do not know what they are doing.” 𝔓75, Vaticanus, Bezae and others lack it. Either a scribe added a fitting saying, or one removed it, perhaps uneasy with forgiving those who crucified him.',
      },
    ],
  },
  {
    id: 'gone',
    title: 'Verses that grew',
    blurb: 'Words and whole verses familiar from the KJV that the earliest manuscripts don’t have, which is why modern Bibles skip some verse numbers.',
    stops: [
      {
        book: 'matthew', c: 17, v: 21, omitted: true, title: 'Prayer and fasting',
        text: '“But this kind does not go out except by prayer and fasting.” Sinaiticus and Vaticanus lack the verse; Bezae, Washingtonianus and Ephraemi have it. It was probably borrowed from Mark 9:29, which itself grew the words “and fasting” (the next stop).',
      },
      {
        book: 'mark', c: 9, v: 29, ci: 7, title: '“And fasting”',
        text: '“This kind can come out only by prayer.” 𝔓45, Bezae and Alexandrinus add “and fasting”; Sinaiticus’s first hand and Vaticanus don’t. Fasting grew in importance in the early church. See the additions noted under each manuscript.',
      },
      {
        book: 'john', c: 5, v: 4, omitted: true, title: 'The angel at the pool',
        text: 'An angel stirs the water, and the first one in is healed. 𝔓66, 𝔓75, Sinaiticus and Vaticanus lack the verse; Alexandrinus has it. It explains why the sick man in verse 7 waits for the water to be stirred, which is probably why it was added.',
      },
      {
        book: 'acts', c: 8, v: 37, omitted: true, title: 'The Ethiopian’s confession',
        text: '“I believe that Jesus Christ is the Son of God.” None of the early manuscripts in this app has the verse. It appears in later ones, reads like a baptismal confession of the later church, and reached the KJV through Erasmus.',
      },
      {
        book: 'matthew', c: 6, v: 13, ci: 11, title: '“For yours is the kingdom”',
        text: 'The Lord’s Prayer ends “deliver us from the evil one.” The familiar “for yours is the kingdom and the power and the glory forever, amen” isn’t in Sinaiticus or Vaticanus; of the early witnesses here only Washingtonianus (around 400) adds it. It’s likely a closing praise added as the prayer was used in worship.',
      },
    ],
  },
];

export const tourById = (id) => TOURS.find((t) => t.id === id);
