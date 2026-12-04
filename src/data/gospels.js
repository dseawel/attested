// The three Synoptic Gospels as the Parallels tool uses them.
export const GOSPELS = {
  mk: { id: 'mk', name: 'Mark', color: 'var(--mk)' },
  mt: { id: 'mt', name: 'Matthew', color: 'var(--mt)' },
  lk: { id: 'lk', name: 'Luke', color: 'var(--lk)' },
};

// The six possible orders of writing. Each later Gospel is shown using the earlier ones as sources.
// Named theories are noted where one matches; the most widely held view, the Two-Source Hypothesis,
// has Matthew and Luke using Mark independently: pick Mark first and switch off the other source.
export const ORDERS = [
  { id: 'mk-mt-lk', order: ['mk', 'mt', 'lk'], label: 'Mark → Matthew → Luke', note: 'Markan priority; Luke also knew Matthew (the Farrer hypothesis, argued by Mark Goodacre)' },
  { id: 'mk-lk-mt', order: ['mk', 'lk', 'mt'], label: 'Mark → Luke → Matthew', note: 'Markan priority; Matthew also knew Luke (the Wilke hypothesis)' },
  { id: 'mt-mk-lk', order: ['mt', 'mk', 'lk'], label: 'Matthew → Mark → Luke', note: 'The traditional order (often called the Augustinian hypothesis)' },
  { id: 'mt-lk-mk', order: ['mt', 'lk', 'mk'], label: 'Matthew → Luke → Mark', note: 'Mark wrote last, combining the others (the Griesbach or Two-Gospel hypothesis)' },
  { id: 'lk-mt-mk', order: ['lk', 'mt', 'mk'], label: 'Luke → Matthew → Mark', note: 'Rarely proposed' },
  { id: 'lk-mk-mt', order: ['lk', 'mk', 'mt'], label: 'Luke → Mark → Matthew', note: 'Rarely proposed' },
];
export const orderById = (id) => ORDERS.find((o) => o.id === id) ?? ORDERS[0];
