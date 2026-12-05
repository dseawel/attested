// How to say a Greek word, spelled out in English letters with the stressed syllable in capitals:
// λόγος -> LOH-gos. Two systems:
//   erasmian: the pronunciation most New Testament Greek courses teach (letters kept distinct)
//   modern:   how a Greek speaker reads it today (many vowels merge: η, ι, υ, ει, οι all say "ee")
// Rule-based, from the spelling and the accent marks; a rare word may come out a little off.

const ACUTE = '́', GRAVE = '̀', CIRC = '͂', ROUGH = '̔', DIAER = '̈';
const VOWELS = new Set('αεηιουω');
const DIPH = new Set(['αι', 'ει', 'οι', 'υι', 'αυ', 'ευ', 'ηυ', 'ου']);
const FRONT = new Set(['ε', 'η', 'ι', 'υ', 'αι', 'ει', 'οι', 'υι']); // vowels γ softens before (modern)
const VOICELESS = new Set('θκξπστφχψ');
// Consonant pairs that stay together between vowels (a stop before λ or ρ); others split.
const ONSETS = new Set(['βλ', 'βρ', 'γλ', 'γρ', 'δρ', 'θλ', 'θρ', 'κλ', 'κρ', 'πλ', 'πρ', 'τρ', 'φλ', 'φρ', 'χλ', 'χρ']);

// Split a word into letters, each with its marks: { ch, stress, rough, diaer }.
function letters(word) {
  const out = [];
  for (const c of word.normalize('NFD').toLowerCase()) {
    if (/[Ͱ-Ͽ]/.test(c)) out.push({ ch: c === 'ς' ? 'σ' : c, stress: false, rough: false, diaer: false });
    else if (!out.length) continue;
    else if (c === ACUTE || c === GRAVE || c === CIRC) out[out.length - 1].stress = true;
    else if (c === ROUGH) out[out.length - 1].rough = true;
    else if (c === DIAER) out[out.length - 1].diaer = true;
  }
  return out;
}

// Group letters into sounds: a vowel or diphthong (V) or a consonant (C).
function units(ls) {
  const u = [];
  for (let i = 0; i < ls.length; i++) {
    const a = ls[i], b = ls[i + 1];
    if (VOWELS.has(a.ch)) {
      if (b && DIPH.has(a.ch + b.ch) && !b.diaer) {
        u.push({ t: 'V', s: a.ch + b.ch, stress: a.stress || b.stress, rough: a.rough || b.rough });
        i++;
      } else u.push({ t: 'V', s: a.ch, stress: a.stress, rough: a.rough });
    } else u.push({ t: 'C', s: a.ch, rough: a.rough });
  }
  return u;
}

// Syllables: each holds one vowel; consonants between vowels split by the onset rules.
function syllables(u) {
  const vs = u.map((x, i) => (x.t === 'V' ? i : -1)).filter((i) => i >= 0);
  if (!vs.length) return [u];
  const cuts = [0];
  for (let k = 1; k < vs.length; k++) {
    const between = u.slice(vs[k - 1] + 1, vs[k]);
    let take = between.length; // consonants that go with the next vowel
    if (between.length >= 2) {
      const last2 = between.slice(-2).map((x) => x.s).join('');
      take = ONSETS.has(last2) && between[between.length - 2].s !== between[between.length - 1].s ? 2 : 1;
    }
    cuts.push(vs[k] - Math.min(take, between.length));
  }
  return cuts.map((c, k) => u.slice(c, cuts[k + 1] ?? u.length));
}

const ERAS_C = { β: 'b', γ: 'g', δ: 'd', ζ: 'z', θ: 'th', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'ks', π: 'p', ρ: 'r', σ: 's', τ: 't', φ: 'f', χ: 'kh', ψ: 'ps' };
const ERAS_OPEN = { α: 'ah', ε: 'eh', η: 'ay', ι: 'ee', ο: 'oh', υ: 'oo', ω: 'oh', αι: 'ai', ει: 'ay', οι: 'oy', υι: 'wee', αυ: 'ow', ευ: 'yoo', ηυ: 'yoo', ου: 'oo' };
const ERAS_SHUT = { ...ERAS_OPEN, α: 'a', ε: 'e', ι: 'i', ο: 'o' };
const MOD_C = { β: 'v', γ: 'gh', δ: 'dh', ζ: 'z', θ: 'th', κ: 'k', λ: 'l', μ: 'm', ν: 'n', ξ: 'ks', π: 'p', ρ: 'r', σ: 's', τ: 't', φ: 'f', χ: 'kh', ψ: 'ps' };
const MOD_V = { α: 'ah', ε: 'eh', η: 'ee', ι: 'ee', ο: 'oh', υ: 'ee', ω: 'oh', αι: 'eh', ει: 'ee', οι: 'ee', υι: 'ee', ου: 'oo' };

function sayErasmian(u, sy) {
  const flat = sy.flat();
  return sy.map((s) => {
    const shut = s[s.length - 1].t === 'C';
    let out = '';
    s.forEach((x) => {
      const i = flat.indexOf(x), next = flat[i + 1];
      if (x.rough) out += 'h';
      if (x.t === 'V') out += (shut ? ERAS_SHUT : ERAS_OPEN)[x.s] ?? x.s;
      else if (x.s === 'γ' && next && 'γκξχ'.includes(next.s)) out += 'n'; // γγ, γκ: "ng", "nk"
      else out += ERAS_C[x.s] ?? x.s;
    });
    return { text: out, stress: s.some((x) => x.stress) };
  });
}

function sayModern(u, sy) {
  const flat = sy.flat();
  return sy.map((s) => {
    let out = '';
    s.forEach((x) => {
      const i = flat.indexOf(x), prev = flat[i - 1], next = flat[i + 1];
      if (x.t === 'V') {
        if (['αυ', 'ευ', 'ηυ'].includes(x.s)) {
          const voiceless = !next || VOICELESS.has(next.s);
          out += { αυ: 'ah', ευ: 'eh', ηυ: 'ee' }[x.s] + (voiceless ? 'f' : 'v');
        } else out += MOD_V[x.s] ?? x.s;
        return;
      }
      if (x.s === 'γ' && next && 'γκξχ'.includes(next.s)) { out += 'n'; return; } // γγ "ng", γκ "ng(g)"
      if ((x.s === 'κ' || x.s === 'γ') && prev?.s === 'γ') { out += 'g'; return; }
      if (x.s === 'γ' && next && FRONT.has(next.s)) { out += 'y'; return; }
      if (x.s === 'π' && prev?.s === 'μ') { out += 'b'; return; }
      if (x.s === 'τ' && prev?.s === 'ν') { out += 'd'; return; }
      if (x.s === 'μ' && next?.s === 'π' && i === 0) return; // word-initial μπ: "b"
      if (x.s === 'ν' && next?.s === 'τ' && i === 0) return; // word-initial ντ: "d"
      out += MOD_C[x.s] ?? x.s;
    });
    return { text: out, stress: s.some((x) => x.stress) };
  });
}

// The reader's chosen system, set by the app from their preferences (so tooltips can use it).
let current = 'erasmian';
export const setPronunciation = (system) => { current = system === 'modern' ? 'modern' : 'erasmian'; };

// "doo-NAY-seh-tai". Returns '' for anything that isn't a Greek word.
export function pronounce(word, system = current) {
  const ls = letters(word ?? '');
  if (!ls.length) return '';
  const u = units(ls);
  const sy = syllables(u);
  const parts = (system === 'modern' ? sayModern : sayErasmian)(u, sy);
  // A word followed by an enclitic can carry a second accent (δυνήσεταί τις); its own is the first.
  const stressed = parts.length > 1 ? parts.findIndex((p) => p.stress) : -1;
  return parts.map((p, i) => (i === stressed ? p.text.toUpperCase() : p.text)).join('-');
}

export const SYSTEMS = [
  { id: 'erasmian', label: 'Erasmian', about: 'The pronunciation most New Testament Greek courses teach.' },
  { id: 'modern', label: 'Modern Greek', about: 'How a Greek speaker reads it today.' },
];
