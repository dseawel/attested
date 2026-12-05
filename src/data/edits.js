// Telling edits: places where the author(s) of Matthew or Luke changed Mark's wording in a way that shows
// their aims. Each: Mark's verses and theirs ([chapter, from, to]), the BSB words to mark on each side,
// and a short note. Notes describe common scholarly readings; they are drafts to revise.
// The Gospels are anonymous: "Matthew" and "Luke" name the books.

export const EDITS = {
  mt: [
    {
      id: 'could-not', title: '“Could not” becomes “did not”',
      mk: [6, 5, 5], w: [13, 58, 58],
      mkHi: ['could not perform any miracles'], wHi: ['did not do many miracles', 'because of their unbelief'],
      note: 'In Mark, Jesus is unable to work miracles in his hometown. Matthew makes it a choice and adds a reason.',
    },
    {
      id: 'carpenter', title: 'The carpenter becomes the carpenter’s son',
      mk: [6, 3, 3], w: [13, 55, 55],
      mkHi: ['the carpenter', 'the son of Mary'], wHi: ['the carpenter’s son', 'His mother’s name Mary'],
      note: 'Mark has the townspeople call Jesus a carpenter and “son of Mary”. Matthew makes the trade his father’s and names Mary only as his mother.',
    },
    {
      id: 'good', title: '“Why do you call me good?”',
      mk: [10, 18, 18], w: [19, 17, 17],
      mkHi: ['Why do you call Me good?', 'No one is good except God alone'], wHi: ['Why do you ask Me about what is good?', 'There is only One who is good'],
      note: 'In Mark, Jesus seems to turn aside being called good. Matthew rewords the question, so the remark is about goodness, not about Jesus.',
    },
    {
      id: 'care', title: 'A complaint becomes a prayer',
      mk: [4, 38, 38], w: [8, 25, 25],
      mkHi: ['Teacher, don’t You care that we are perishing?'], wHi: ['Lord, save us!'],
      note: 'Mark’s frightened disciples reproach their “Teacher”. In Matthew they call him “Lord” and ask to be saved.',
    },
    {
      id: 'worship', title: 'Hardened hearts become worship',
      mk: [6, 51, 52], w: [14, 33, 33],
      mkHi: ['utterly astounded', 'they had not understood about the loaves', 'their hearts had been hardened'], wHi: ['worshiped Him', 'Truly You are the Son of God!'],
      note: 'After Jesus walks on the water, Mark’s disciples are astonished and don’t understand. Matthew’s worship him and confess him as Son of God.',
    },
    {
      id: 'mother', title: 'The request for power moves to their mother',
      mk: [10, 35, 35], w: [20, 20, 20],
      mkHi: ['James and John, the sons of Zebedee'], wHi: ['the mother of Zebedee’s sons'],
      note: 'In Mark, James and John ask for the places of honor. Matthew has their mother make the request.',
    },
    {
      id: 'christ', title: 'Peter’s confession grows',
      mk: [8, 29, 29], w: [16, 16, 16],
      mkHi: ['You are the Christ.'], wHi: ['You are the Christ, the Son of the living God.'],
      note: 'Matthew adds “the Son of the living God”, and goes on to have Jesus bless Peter for it (16:17–19), which Mark lacks.',
    },
    {
      id: 'divorce', title: 'An exception to the rule on divorce',
      mk: [10, 11, 11], w: [19, 9, 9],
      mkHi: ['Whoever divorces his wife and marries another woman commits adultery'], wHi: ['except for sexual immorality'],
      note: 'Mark’s saying has no exceptions. Matthew adds one, here and in 5:32.',
    },
  ],
  lk: [
    {
      id: 'forsaken', title: 'The last cry changes',
      mk: [15, 34, 34], w: [23, 46, 46],
      mkHi: ['My God, My God, why have You forsaken Me?'], wHi: ['Father, into Your hands I commit My Spirit.'],
      note: 'Mark’s Jesus dies with a cry of abandonment, from Psalm 22. Luke leaves it out and gives words of trust, from Psalm 31.',
    },
    {
      id: 'centurion', title: '“Son of God” becomes “a righteous man”',
      mk: [15, 39, 39], w: [23, 47, 47],
      mkHi: ['Truly this man was the Son of God!'], wHi: ['he gave glory to God', 'Surely this was a righteous man.'],
      note: 'In Mark, the Roman centurion is the first human to call Jesus God’s Son. Luke has him declare Jesus righteous, or innocent.',
    },
    {
      id: 'gethsemane', title: 'The anguish in Gethsemane',
      mk: [14, 33, 34], w: [22, 41, 41],
      mkHi: ['deeply troubled and distressed', 'My soul is consumed with sorrow to the point of death'], wHi: [],
      note: 'Mark describes Jesus as deeply distressed and sorrowful to the point of death. Luke has none of it. (The verses about his sweat like drops of blood, 22:43–44, are missing from several of the earliest manuscripts.)',
    },
    {
      id: 'power', title: 'The kingdom no longer comes “with power”',
      mk: [9, 1, 1], w: [9, 27, 27],
      mkHi: ['arrive with power'], wHi: ['see the kingdom of God'],
      note: 'Mark says some listeners will see the kingdom come with power. Luke drops “with power”, which many scholars read as easing a prediction that hadn’t come about.',
    },
    {
      id: 'clouds', title: 'No longer “you will see”',
      mk: [14, 62, 62], w: [22, 69, 69],
      mkHi: ['you will see', 'and coming with the clouds of heaven'], wHi: ['from now on the Son of Man will be seated'],
      note: 'In Mark, Jesus tells his judges they will see him coming with the clouds. Luke drops both their seeing and the coming.',
    },
    {
      id: 'galilee', title: 'Galilee, remembered',
      mk: [16, 7, 7], w: [24, 6, 6],
      mkHi: ['He is going ahead of you into Galilee. There you will see Him'], wHi: ['Remember how He told you while He was still in Galilee'],
      note: 'Mark points the disciples to Galilee to see the risen Jesus. In Luke, Galilee is only remembered, and every appearance happens around Jerusalem.',
    },
    {
      id: 'joseph', title: '“Son of Mary” becomes “son of Joseph”',
      mk: [6, 3, 3], w: [4, 22, 22],
      mkHi: ['the carpenter, the son of Mary'], wHi: ['the son of Joseph'],
      note: 'Mark’s townspeople call Jesus Mary’s son, unusual for the time. Luke’s call him Joseph’s son.',
    },
    {
      id: 'compassion', title: 'Jesus’ feelings drop out',
      mk: [1, 41, 41], w: [5, 13, 13],
      mkHi: ['Moved with compassion'], wHi: [],
      note: 'Mark often names Jesus’ emotions; Matthew and Luke both leave this one out. Some early manuscripts of Mark read “moved with anger” here, one explanation scholars give for why both dropped it. Tap “Mark 1:41” above to see the manuscripts.',
    },
  ],
};
