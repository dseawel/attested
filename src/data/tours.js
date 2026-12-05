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
  {
    id: 'small',
    title: 'Small changes, big stakes',
    blurb: 'A letter, a stroke or a word that changes the meaning: the number of the beast, whether “God” appeared in the flesh, and whether Jesus told the truth.',
    stops: [
      {
        book: 'revelation', c: 13, v: 18, ci: 18, title: '666 or 616?',
        text: '𝔓115, the oldest surviving copy of this verse (late 200s), writes the number as three Greek letters, ΧΙϹ: 616. Codex Ephraemi spells out “six hundred and sixteen.” 𝔓47 and Sinaiticus have 666 (𝔓47 as the letters ΧΞϹ). Irenaeus, around 180, already knew of copies with 616 and rejected them. One explanation scholars give: “Nero Caesar” spelled in Hebrew letters adds up to 666, and its Latin spelling to 616.',
      },
      {
        book: '1-timothy', c: 3, v: 16, ci: 6, title: '“He” or “God” appeared in the flesh?',
        text: 'The BSB reads “He appeared in the flesh”: the Greek ὅς, “who.” In capitals that is ΟΣ, while “God,” abbreviated, is ΘΣ with a line above: one stroke apart. In Codex Alexandrinus a later hand turned ΟΣ into ΘΣ (see the corrector’s note). Later manuscripts and the KJV read “God was manifest in the flesh.” Most scholars think “who” is original.',
      },
      {
        book: 'john', c: 7, v: 8, ci: 6, title: '“Not” or “not yet”?',
        text: 'Jesus tells his brothers he is not going up to the festival, then goes (7:10). The earliest copies here, 𝔓66, 𝔓75 and Vaticanus, have him say “not yet,” which removes the problem; Sinaiticus and Bezae have “not.” Many scholars think “not” is original, since a scribe would more likely smooth over the inconsistency than create it, even though “not yet” is in the oldest copies.',
      },
      {
        book: '1-corinthians', c: 13, v: 3, ci: 6, title: '“Boast” or “be burned”?',
        text: 'The KJV has “though I give my body to be burned”; the BSB, “surrender my body that I may exult.” The two Greek verbs, καυχήσωμαι and καυθήσομαι, differ by a single letter. 𝔓46, Vaticanus, Sinaiticus and Alexandrinus read “boast”; Codex Ephraemi reads “be burned.” Most modern translations now follow “boast.”',
      },
      {
        book: 'hebrews', c: 2, v: 9, ci: 15, title: '“By the grace of God” or “apart from God”?',
        text: 'Every early manuscript here reads that Jesus tasted death “by the grace of God” (χάριτι). But Origen, in the 200s, knew copies reading “apart from God” (χωρίς), and a few later manuscripts still do. Some scholars, Bart Ehrman among them, argue “apart from God” is original and was softened because it seemed to say Jesus died forsaken. Most think it began as a slip or a note in the margin.',
      },
    ],
  },
  {
    id: 'harmony',
    title: 'Scribes harmonizing the Gospels',
    blurb: 'Places where copyists made one Gospel say what another says, or fixed what looked like a mistake.',
    stops: [
      {
        book: 'mark', c: 1, v: 2, ci: 3, title: '“Isaiah” or “the prophets”?',
        text: 'Mark credits the quotation to Isaiah, but its first line is from Malachi 3:1. Codex Alexandrinus and Washingtonianus read “in the prophets” instead. Most scholars think “Isaiah” is original and was corrected by scribes who noticed.',
      },
      {
        book: 'luke', c: 11, v: 2, to: 4, ci: 6, title: 'Luke’s Lord’s Prayer grows',
        text: 'Luke’s version of the Lord’s Prayer is shorter than Matthew’s (6:9–13). 𝔓75 and Vaticanus keep it short. Sinaiticus, Alexandrinus, Ephraemi, Washingtonianus and Bezae add “your will be done, on earth as in heaven,” and most of them “but deliver us from the evil one,” matching Matthew. See the extra words in each manuscript’s notes.',
      },
      {
        book: 'matthew', c: 19, v: 17, ci: 0, title: '“Why do you call me good?” comes back',
        text: 'Matthew rewords Mark’s “Why do you call me good?” (see the telling edits in Gospel Parallels). Vaticanus, Sinaiticus and Bezae keep Matthew’s wording. Washingtonianus and Ephraemi put Mark’s back: “Why do you call me good? No one is good except God.”',
      },
      {
        book: 'matthew', c: 27, v: 49, ci: 4, title: 'The spear, borrowed from John',
        text: 'Vaticanus, Sinaiticus and Ephraemi add: “And another took a spear and pierced his side, and out came water and blood.” The words are from John 19:34, but here they come before Jesus dies, not after. Most scholars think they were added early, and the BSB leaves them out. See the extra words in those manuscripts’ notes.',
      },
      {
        book: 'mark', c: 15, v: 28, omitted: true, title: 'A prophecy fulfilled',
        text: 'Later manuscripts add: “And the Scripture was fulfilled that says, ‘He was counted among the lawless’” (Isaiah 53:12). None of the early manuscripts here has it. Luke has Jesus quote the same verse (22:37), and scribes likely brought it into Mark from there.',
      },
    ],
  },
  {
    id: 'women',
    title: 'Women in the early copies',
    blurb: 'A woman apostle, a wife named before her husband, and leading women who became wives: where copyists changed how women appear.',
    stops: [
      {
        book: 'romans', c: 16, v: 7, ci: 3, title: 'Junia, “outstanding among the apostles”',
        text: 'Early manuscripts have no accents, so ΙΟΥΝΙΑΝ can be read as Junia, a common woman’s name, or Junias, a man’s name found nowhere else. Early Christian writers read a woman; from the Middle Ages many Bibles printed “Junias.” 𝔓46, the oldest copy, reads ΙΟΥΛΙΑΝ, “Julia”: also a woman. Most scholars now read Junia (see Eldon Jay Epp, Junia: The First Woman Apostle, 2005).',
      },
      {
        book: 'acts', c: 18, v: 26, ci: 8, title: 'Priscilla named first',
        text: 'Acts usually names Priscilla before her husband Aquila, unusual in its time, and many think it shows she was the more prominent. Here Codex Bezae swaps the order to “Aquila and Priscilla.”',
      },
      {
        book: 'acts', c: 17, v: 4, ci: 18, title: '“Leading women” become “wives of leading men”',
        text: 'In Thessalonica, “quite a few leading women” join Paul. Codex Bezae reads “wives of the leading men” instead.',
      },
      {
        book: 'acts', c: 17, v: 12, ci: 10, title: 'Men moved first',
        text: 'In Berea, “prominent Greek women” believe, “and men.” Codex Bezae rewords the verse so the men come first and “prominent” goes with them. Scholars have pointed to a pattern of such changes in Bezae’s text of Acts (Ben Witherington, “The Anti-Feminist Tendencies of the ‘Western’ Text in Acts,” 1984).',
      },
      {
        book: '1-corinthians', c: 14, v: 34, to: 35, ci: 0, title: '“Women are to be silent”: in the right place?',
        text: 'Every early manuscript here has these verses in this place. But Codex Claromontanus (500s) and other Western copies put them after verse 40, and they seem to interrupt a passage about prophecy. Some scholars think they began as a note in the margin, later copied into the text at two different points; others think Paul wrote them here.',
      },
    ],
  },
];

export const tourById = (id) => TOURS.find((t) => t.id === id);
