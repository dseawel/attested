// Names for the Study tool's sections: nav labels and page titles.
export const LABELS = { timeline: 'Timeline', threads: 'Themes', tours: 'Variants', 'side-by-side': 'Side by side', contradictions: 'Contradictions', prophecy: 'Prophecy', apocalypse: 'Apocalypse', maps: 'Maps', added: 'Added later', manuscripts: 'Manuscripts', jesus: 'Jesus', authorship: 'Authorship', canon: 'Canon', choices: 'Translation choices' };
export const STUDY_TITLES = {
  timeline: 'The New Testament on a timeline', threads: 'Themes', tours: 'Famous variants',
  'side-by-side': 'Side by side', contradictions: 'Contradictions', prophecy: 'Prophecy fulfilled?', apocalypse: 'What is an apocalypse?', added: 'Added later', manuscripts: 'Manuscripts', jesus: 'What can historians know about Jesus?', maps: 'Maps', authorship: 'Who wrote the New Testament?', canon: 'The canon: which books, and when', choices: 'Translation choices',
};

// Study is organized by the questions people bring to the New Testament. Each question holds its sections,
// in page order.
export const GROUPS = [
  { id: 'who', label: 'Who?', short: 'Who', sections: ['authorship', 'jesus'] },
  { id: 'when', label: 'When?', short: 'When', sections: ['timeline'] },
  { id: 'where', label: 'Where?', short: 'Where', sections: ['maps'] },
  { id: 'what', label: 'What did they say?', short: 'What', sections: ['threads', 'contradictions', 'prophecy', 'side-by-side', 'apocalypse'] },
  { id: 'how', label: 'How did it reach us?', short: 'How', sections: ['canon', 'added', 'manuscripts', 'tours', 'choices'] },
];
export const groupOf = (section) => GROUPS.find((g) => g.sections.includes(section)) ?? GROUPS[0];
