// Hover tips for Greek: what a manuscript's word means, and what an abbreviated sacred name stands for.
// The lexicon (public/data/ms-words.json, pipeline/ms_lexicon.py) maps each spelling to its
// dictionary form and STEPBible gloss.

export const plain = (s) => s.normalize('NFD').toLowerCase()
  .replace(/\p{Mn}/gu, '').replace(/[ςϲ]/g, 'σ').replace(/[^α-ω]/g, '');

// Nomina sacra: the scribes' abbreviated sacred names, by their opening letters.
const SACRED = [
  [/^ιηλ|^ισλ|^ιηρλ/, 'Ἰσραήλ', 'Israel'], [/^ιλημ|^ιερουσ|^ιλμ/, 'Ἰερουσαλήμ', 'Jerusalem'],
  [/^ι/, 'Ἰησοῦς', 'Jesus'], [/^θ/, 'θεός', 'God'], [/^κ/, 'κύριος', 'Lord'], [/^χ/, 'Χριστός', 'Christ'],
  [/^πν/, 'πνεῦμα', 'Spirit'], [/^π/, 'πατήρ', 'father'], [/^υ/, 'υἱός', 'son'], [/^αν/, 'ἄνθρωπος', 'man'],
  [/^στ|^σρ/, 'σταυρός', 'cross'], [/^ουν|^ουρ/, 'οὐρανός', 'heaven'], [/^δαδ|^δδ/, 'Δαυίδ', 'David'],
  [/^μηρ|^μρ/, 'μήτηρ', 'mother'], [/^σωρ|^σηρ|^σρι/, 'σωτήρ', 'Savior'],
];

// The same names written out in corrector notes, where the data has no "=" marker: matched whole.
// None of these spellings is an ordinary Greek word, so they're checked before the dictionary.
const SACRED_EXACT = [
  [/^(ιη?[συνι]|ιησ|ιηυ|ιηι|ιη)$/, 'Ἰησοῦς', 'Jesus'], [/^χρ?[συνω]$|^χρ$/, 'Χριστός', 'Christ'],
  [/^θ[συνω]$/, 'θεός', 'God'], [/^κ[συνωε]$/, 'κύριος', 'Lord'], [/^πν(α|σ|ι|ατα|ατι|ατων|ατοσ)$/, 'πνεῦμα', 'Spirit'],
  [/^αν(οσ|ου|ον|οι|ων|οισ|ουσ|ε)$/, 'ἄνθρωπος', 'man'], [/^(πηρ|πρσ|πρι|πρα|πρ)$/, 'πατήρ', 'father'],
  [/^(μηρ|μρσ|μρι|μρα)$/, 'μήτηρ', 'mother'], [/^υ[συνω]$|^υιε$/, 'υἱός', 'son'], [/^(ιηλ|ισλ|ιηρλ)$/, 'Ἰσραήλ', 'Israel'],
  [/^(ιλημ|ιλμ)$/, 'Ἰερουσαλήμ', 'Jerusalem'], [/^(στροσ|στρου|στρω|στρον)$/, 'σταυρός', 'cross'],
  [/^ουν(οσ|ου|ω|ον|οι|οισ|ων)$/, 'οὐρανός', 'heaven'], [/^(δαδ|δδ)$/, 'Δαυίδ', 'David'],
];
// Greek numerals: letters standing for numbers (ΙΒ = 12).
const NUM = { α: 1, β: 2, γ: 3, δ: 4, ε: 5, ϛ: 6, ζ: 7, η: 8, θ: 9, ι: 10, κ: 20, λ: 30, μ: 40, ν: 50, ξ: 60, ο: 70, π: 80, ϙ: 90, ρ: 100, σ: 200, τ: 300, υ: 400, φ: 500, χ: 600, ψ: 700, ω: 800 };
const numeral = (p) => [...p].reduce((t, c) => t + (NUM[c] ?? NaN), 0);

// raw: a manuscript token as the data has it ("~" supplied, "=" sacred name, "^"/"%" damaged letters).
export function msTip(lex, raw) {
  let t = raw;
  const supplied = t.startsWith('~');
  if (supplied) t = t.slice(1);
  const sacred = t.startsWith('=');
  if (sacred) t = t.slice(1);
  const p = plain(t.replace(/[\^%]/g, ''));
  let tip = '';
  if (sacred) {
    const hit = SACRED.find(([re]) => re.test(p));
    tip = hit ? `${hit[1]} · “${hit[2]}” (abbreviated sacred name)` : 'An abbreviated sacred name';
  } else if (t.includes('Ϗ') && p === '') {
    tip = 'καί · “and” (the scribes’ shorthand)';
  } else if (t.includes('\uFFFD')) {
    tip = 'Letters the transcription couldn’t read';
  } else if (lex && p) {
    const named = SACRED_EXACT.find(([re]) => re.test(p));
    const i = named ? null : lex.forms[p];
    if (i != null) {
      const [lemma, gloss] = lex.lemmas[i];
      tip = gloss ? `${lemma} · “${gloss}”` : lemma;
    } else if (named) {
      tip = `${named[1]} · “${named[2]}” (abbreviated sacred name)`;
    } else if (p.length <= 2 && numeral(p) > 0) {
      tip = `Probably the number ${numeral(p)}, written in letters`;
    } else {
      // Usually an unusual spelling, a scribal slip or a damaged word.
      tip = 'No definition found for this spelling';
    }
  }
  if (supplied) tip = tip ? `${tip}. Lost to damage, supplied by editors` : 'Lost to damage, supplied by editors';
  return tip || undefined;
}

// What the Greek book titles say.
const TITLES = {
  matthew: 'According to Matthew', mark: 'According to Mark', luke: 'According to Luke', john: 'According to John',
  acts: 'Acts of the Apostles', romans: 'To the Romans', '1-corinthians': 'To the Corinthians, 1',
  '2-corinthians': 'To the Corinthians, 2', galatians: 'To the Galatians', ephesians: 'To the Ephesians',
  philippians: 'To the Philippians', colossians: 'To the Colossians', '1-thessalonians': 'To the Thessalonians, 1',
  '2-thessalonians': 'To the Thessalonians, 2', '1-timothy': 'To Timothy, 1', '2-timothy': 'To Timothy, 2',
  titus: 'To Titus', philemon: 'To Philemon', hebrews: 'To the Hebrews', james: 'Of James', '1-peter': 'Of Peter, 1',
  '2-peter': 'Of Peter, 2', '1-john': 'Of John, 1', '2-john': 'Of John, 2', '3-john': 'Of John, 3', jude: 'Of Jude',
  revelation: 'Revelation of John',
};
export const titleTip = (book) => (TITLES[book.slug] ? `“${TITLES[book.slug]}”` : undefined);
