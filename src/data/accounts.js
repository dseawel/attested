// Side by side: accounts of the same event, shown in columns with no commentary. Each column
// is one book's telling: one or more verse ranges, [chapter, from, to].

export const ACCOUNTS = [
  {
    id: 'genealogies', title: 'The genealogy of Jesus',
    cols: [{ book: 'matthew', ranges: [[1, 1, 17]] }, { book: 'luke', ranges: [[3, 23, 38]] }],
  },
  {
    id: 'birth', title: 'The birth and childhood of Jesus',
    cols: [{ book: 'matthew', ranges: [[1, 18, 25], [2, 1, 23]] }, { book: 'luke', ranges: [[2, 1, 40]] }],
  },
  {
    id: 'temptations', title: 'The temptations',
    cols: [{ book: 'matthew', ranges: [[4, 1, 11]] }, { book: 'luke', ranges: [[4, 1, 13]] }],
  },
  {
    id: 'demoniacs', title: 'The demoniac at the tombs',
    cols: [{ book: 'mark', ranges: [[5, 1, 5]] }, { book: 'matthew', ranges: [[8, 28, 29]] }, { book: 'luke', ranges: [[8, 26, 28]] }],
  },
  {
    id: 'jairus', title: 'Jairus’s daughter',
    cols: [{ book: 'mark', ranges: [[5, 22, 23], [5, 35, 35]] }, { book: 'matthew', ranges: [[9, 18, 18]] }, { book: 'luke', ranges: [[8, 41, 42], [8, 49, 49]] }],
  },
  {
    id: 'jericho', title: 'The blind man at Jericho',
    cols: [{ book: 'mark', ranges: [[10, 46, 47]] }, { book: 'matthew', ranges: [[20, 29, 30]] }, { book: 'luke', ranges: [[18, 35, 38]] }],
  },
  {
    id: 'temple', title: 'Jesus clears the temple',
    cols: [{ book: 'mark', ranges: [[11, 11, 11], [11, 15, 17]] }, { book: 'john', ranges: [[2, 13, 17]] }],
  },
  {
    id: 'day', title: 'The day Jesus died',
    cols: [{ book: 'mark', ranges: [[14, 12, 17], [15, 25, 25]] }, { book: 'john', ranges: [[18, 28, 28], [19, 14, 14], [19, 31, 31]] }],
  },
  {
    id: 'judas', title: 'The death of Judas',
    cols: [{ book: 'matthew', ranges: [[27, 3, 10]] }, { book: 'acts', ranges: [[1, 16, 20]] }],
  },
  {
    id: 'cross', title: 'Carrying the cross',
    cols: [{ book: 'mark', ranges: [[15, 20, 22]] }, { book: 'matthew', ranges: [[27, 31, 33]] }, { book: 'luke', ranges: [[23, 26, 26]] }, { book: 'john', ranges: [[19, 16, 17]] }],
  },
  {
    id: 'criminals', title: 'The two crucified with Jesus',
    cols: [{ book: 'mark', ranges: [[15, 27, 32]] }, { book: 'matthew', ranges: [[27, 38, 44]] }, { book: 'luke', ranges: [[23, 32, 33], [23, 39, 43]] }, { book: 'john', ranges: [[19, 18, 18]] }],
  },
  {
    id: 'sign', title: 'The sign on the cross',
    cols: [{ book: 'matthew', ranges: [[27, 37, 37]] }, { book: 'mark', ranges: [[15, 26, 26]] }, { book: 'luke', ranges: [[23, 38, 38]] }, { book: 'john', ranges: [[19, 19, 20]] }],
  },
  {
    id: 'last-words', title: 'Jesus’ last words',
    cols: [{ book: 'mark', ranges: [[15, 33, 37]] }, { book: 'matthew', ranges: [[27, 45, 50]] }, { book: 'luke', ranges: [[23, 44, 46]] }, { book: 'john', ranges: [[19, 28, 30]] }],
  },
  {
    id: 'tomb', title: 'The empty tomb',
    cols: [{ book: 'mark', ranges: [[16, 1, 8]] }, { book: 'matthew', ranges: [[28, 1, 10]] }, { book: 'luke', ranges: [[24, 1, 12]] }, { book: 'john', ranges: [[20, 1, 18]] }],
  },
  {
    id: 'paul', title: 'Paul on the road to Damascus',
    cols: [{ book: 'acts', ranges: [[9, 3, 9]], label: 'Acts 9' }, { book: 'acts', ranges: [[22, 6, 11]], label: 'Acts 22' }, { book: 'acts', ranges: [[26, 12, 18]], label: 'Acts 26' }],
  },
];

export const accountById = (id) => ACCOUNTS.find((a) => a.id === id);
