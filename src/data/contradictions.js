// Origins › What did they say? › Contradictions: places where the accounts can't all be true as written.
// Each gives every side with its verse, the usual harmonization in a line, and where to see it.
// A side's ref is [book, chapter, from, to]. `see`: { sbs } an account side by side, { theme }, or { map: true }.

export const CONTRADICTIONS = [
  {
    id: 'judas', title: 'How did Judas die?', q: 'Who bought the field, and how he died',
    sides: [
      { who: 'Matthew', text: 'He throws the silver into the temple and hangs himself. The chief priests buy the potter’s field with it.', ref: ['matthew', 27, 3, 8] },
      { who: 'Acts', text: 'Judas buys a field himself with the money, falls headlong there and bursts open.', ref: ['acts', 1, 18, 19] },
    ],
    harm: 'He hanged himself, the rope or branch broke and the body burst, and the priests bought the field in his name.',
    see: { sbs: 'judas' },
  },
  {
    id: 'tomb', title: 'Who went to the tomb?', q: 'Easter morning, in four accounts',
    sides: [
      { who: 'Mark', text: 'Mary Magdalene, Mary the mother of James, and Salome. Inside, one young man in white.', ref: ['mark', 16, 1, 5] },
      { who: 'Matthew', text: 'Mary Magdalene and “the other Mary”. An angel comes down, rolls away the stone and sits on it.', ref: ['matthew', 28, 1, 5] },
      { who: 'Luke', text: 'Mary Magdalene, Joanna, Mary the mother of James and other women. Two men in radiant clothes.', ref: ['luke', 24, 1, 10] },
      { who: 'John', text: 'Mary Magdalene, alone, while it is still dark. Later she sees two angels inside.', ref: ['john', 20, 1, 12] },
    ],
    harm: 'Each writer names only the women and angels he focuses on; together they went, and more than one heavenly figure was seen.',
    see: { sbs: 'tomb' },
  },
  {
    id: 'appearances', title: 'Where did the risen Jesus appear?', q: 'Galilee, or Jerusalem',
    sides: [
      { who: 'Mark', text: 'The young man at the tomb: “He is going ahead of you into Galilee. There you will see Him.”', ref: ['mark', 16, 7, 7] },
      { who: 'Matthew', text: 'Jesus sends the disciples to Galilee, and they meet him on a mountain there.', ref: ['matthew', 28, 10, 16] },
      { who: 'Luke', text: 'He appears in and near Jerusalem that same day and tells them to stay in the city.', ref: ['luke', 24, 49, 49] },
      { who: 'John', text: 'He appears in Jerusalem that evening, and later by the Sea of Galilee.', ref: ['john', 20, 19, 19] },
    ],
    harm: 'He appeared in both places over forty days (Acts 1:3); each writer tells the part that serves his story.',
    see: { theme: 'resurrection' },
  },
  {
    id: 'paul-jerusalem', title: 'Where did Paul go after Damascus?', q: 'Straight to Jerusalem, or Arabia first',
    sides: [
      { who: 'Acts', text: 'After “many days” in Damascus he escapes to Jerusalem, where Barnabas brings him to the apostles.', ref: ['acts', 9, 23, 28] },
      { who: 'Galatians', text: 'Paul says he did not go up to Jerusalem: he went to Arabia, back to Damascus, and only after three years saw Cephas and James. “I am not lying.”', ref: ['galatians', 1, 16, 20] },
    ],
    harm: 'Acts’ “many days” covers the three years, and its “apostles” means the two Paul met.',
    see: { map: true },
  },
  {
    id: 'voice', title: 'Did Paul’s companions hear the voice?', q: 'Acts tells Paul’s conversion three times',
    sides: [
      { who: 'Acts 9', text: 'The men with him “heard the voice but did not see anyone”.', ref: ['acts', 9, 7, 7] },
      { who: 'Acts 22', text: 'They “saw the light” but did not hear the voice. The BSB translates “could not understand”, one way of reconciling the two.', ref: ['acts', 22, 9, 9] },
    ],
    harm: 'They heard a sound but not the words; the Greek verb can mean either hear or understand.',
    see: { sbs: 'paul' },
  },
  {
    id: 'joseph', title: 'Who was Joseph’s father?', q: 'Two genealogies of Jesus',
    sides: [
      { who: 'Matthew', text: '“Jacob the father of Joseph”, in a line traced through King Solomon.', ref: ['matthew', 1, 16, 16] },
      { who: 'Luke', text: '“Joseph, the son of Heli”, in a line traced through David’s son Nathan, with different names almost all the way back.', ref: ['luke', 3, 23, 23] },
    ],
    harm: 'Luke gives Mary’s line, or Joseph had a legal father and a natural one (an explanation from Julius Africanus, about 220).',
    see: { sbs: 'genealogies' },
  },
  {
    id: 'birth-year', title: 'When was Jesus born?', q: 'Under Herod, or at Quirinius’ census',
    sides: [
      { who: 'Matthew', text: 'Jesus is born while King Herod is alive. Herod died in 4 BCE.', ref: ['matthew', 2, 1, 1] },
      { who: 'Luke', text: 'He is born during the census held when Quirinius governed Syria, which the historian Josephus dates to 6 CE.', ref: ['luke', 2, 1, 2] },
    ],
    harm: 'There was an earlier census, or the Greek can mean “before Quirinius was governor”.',
    see: { sbs: 'birth' },
  },
  {
    id: 'day', title: 'Which day did Jesus die?', q: 'On Passover, or the day before',
    sides: [
      { who: 'Mark', text: 'Jesus eats the Passover meal with his disciples and is crucified the next day, on Passover itself.', ref: ['mark', 14, 12, 16] },
      { who: 'John', text: 'His accusers haven’t yet eaten the Passover, and he is condemned on “the day of Preparation”, when the lambs were killed.', ref: ['john', 19, 14, 14] },
    ],
    harm: 'Different groups followed different calendars, or “Preparation for the Passover” means the Friday of Passover week.',
    see: { sbs: 'day' },
  },
  {
    id: 'hour', title: 'At what hour?', q: 'Crucified by nine, or still on trial at noon',
    sides: [
      { who: 'Mark', text: '“It was the third hour when they crucified Him”: about nine in the morning.', ref: ['mark', 15, 25, 25] },
      { who: 'John', text: 'At “about the sixth hour”, around noon, Jesus is still before Pilate.', ref: ['john', 19, 14, 14] },
    ],
    harm: 'John counts hours from midnight, the Roman way, or the hours are rough three-hour blocks.',
    see: { sbs: 'day' },
  },
  {
    id: 'cross', title: 'Who carried the cross?', q: 'Simon of Cyrene, or Jesus himself',
    sides: [
      { who: 'Mark', text: 'The soldiers force Simon of Cyrene, passing by, to carry it.', ref: ['mark', 15, 21, 21] },
      { who: 'John', text: '“Carrying His own cross, He went out” to Golgotha. Simon isn’t mentioned.', ref: ['john', 19, 17, 17] },
    ],
    harm: 'Jesus carried it at first, and Simon took over on the way.',
    see: { sbs: 'cross' },
  },
  {
    id: 'criminals', title: 'Did both criminals mock him?', q: 'The two crucified with Jesus',
    sides: [
      { who: 'Mark', text: '“Even those who were crucified with Him berated Him.” Matthew says the same.', ref: ['mark', 15, 32, 32] },
      { who: 'Luke', text: 'One mocks him; the other rebukes him and is promised paradise.', ref: ['luke', 23, 39, 43] },
    ],
    harm: 'Both mocked at first, and one changed his mind.',
    see: { sbs: 'criminals' },
  },
  {
    id: 'last-words', title: 'What were Jesus’ last words?', q: 'Three different final sayings',
    sides: [
      { who: 'Mark', text: '“My God, My God, why have You forsaken Me?” Then a loud cry, and he dies.', ref: ['mark', 15, 34, 37] },
      { who: 'Luke', text: '“Father, into Your hands I commit My Spirit.”', ref: ['luke', 23, 46, 46] },
      { who: 'John', text: '“It is finished.”', ref: ['john', 19, 30, 30] },
    ],
    harm: 'He said all of them, and each writer recorded the one that fit his account.',
    see: { sbs: 'last-words' },
  },
  {
    id: 'sign', title: 'What did the sign on the cross say?', q: 'Four wordings of one notice',
    sides: [
      { who: 'Mark', text: 'THE KING OF THE JEWS.', ref: ['mark', 15, 26, 26] },
      { who: 'Matthew', text: 'THIS IS JESUS, THE KING OF THE JEWS.', ref: ['matthew', 27, 37, 37] },
      { who: 'Luke', text: 'THIS IS THE KING OF THE JEWS.', ref: ['luke', 23, 38, 38] },
      { who: 'John', text: 'JESUS OF NAZARETH, THE KING OF THE JEWS, written in Aramaic, Latin and Greek.', ref: ['john', 19, 19, 20] },
    ],
    harm: 'Each gives the gist, or the three languages read slightly differently. The core charge is the same.',
    see: { sbs: 'sign' },
  },
  {
    id: 'jairus', title: 'Was Jairus’ daughter dying, or dead?', q: 'When her father came to Jesus',
    sides: [
      { who: 'Mark', text: '“My little daughter is near death.” Messengers later arrive to say she has died.', ref: ['mark', 5, 23, 35] },
      { who: 'Matthew', text: '“My daughter has just died.”', ref: ['matthew', 9, 18, 18] },
    ],
    harm: 'Matthew shortens the story and folds the messengers’ news into the father’s words.',
    see: { sbs: 'jairus' },
  },
  {
    id: 'jericho', title: 'One blind man at Jericho, or two?', q: 'And coming into the town, or leaving it',
    sides: [
      { who: 'Mark', text: 'One blind beggar, Bartimaeus, as they are leaving Jericho.', ref: ['mark', 10, 46, 46] },
      { who: 'Matthew', text: 'Two blind men, as they are leaving Jericho.', ref: ['matthew', 20, 29, 30] },
      { who: 'Luke', text: 'One blind man, as Jesus draws near to Jericho.', ref: ['luke', 18, 35, 35] },
    ],
    harm: 'There were two, and Mark and Luke mention the one who spoke; Jericho had an old town and a new one, so Jesus could be leaving one and approaching the other.',
    see: { sbs: 'jericho' },
  },
  {
    id: 'temple', title: 'When did Jesus clear the temple?', q: 'At the start of his ministry, or in his last week',
    sides: [
      { who: 'Mark', text: 'In his last week in Jerusalem, the day after he arrives; it leads to the plot to kill him.', ref: ['mark', 11, 15, 18] },
      { who: 'John', text: 'At the very start, at his first Passover, two years or more earlier.', ref: ['john', 2, 13, 16] },
    ],
    harm: 'He cleared the temple twice.',
    see: { sbs: 'temple' },
  },
];
