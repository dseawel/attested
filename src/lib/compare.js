// Side by side: which Greek words every account shares, and which appear in only one.
// Words are compared by Strong's number (the dictionary entry), so a changed tense or case still
// matches, but two different words for the same thing don't. Little words are left out.

// The article, conjunctions, prepositions, pronouns, particles and "say": present in every telling.
const LITTLE = new Set(`3588 2532 1161 1063 846 1722 1519 3754 1537 575 4314 1909 1223 3326 2596 5259 3767 235
  3756 3361 1473 4771 3739 3778 1565 5100 1510 2228 1487 5613 3704 2443 1437 3752 3753 5037 3303 4012 3844 1438
  3956 2257 2254 5216 5213 2248 3165 3427 3450 4675 4671 4571 846 3754 3762 3763 3765 3779 2532 5101 4459 3754
  1063 1161 3754 2443 3704 1352 1893 5620 2193 891 3360 5228 3713 4253 1715 1799 3694 3326 1702 3588
  3004 2036 2046`.trim().split(/\s+/));

const num = (s) => String(Number(String(s ?? '').replace(/\D/g, '')) || '');
export const isLittle = (w) => !num(w.s) || LITTLE.has(num(w.s));

// cols: for each account, its list of verses ({ words }). Returns, per column, a Map from
// Strong's number to how many accounts use it.
export function sharedCounts(cols) {
  const sets = cols.map((verses) => new Set(verses.flatMap((v) => v.words.filter((w) => !isLittle(w)).map((w) => num(w.s)))));
  const count = new Map();
  sets.forEach((set) => set.forEach((s) => count.set(s, (count.get(s) ?? 0) + 1)));
  return count;
}

// "shared": every account has the word; "only": no other account does. "" otherwise, or for little words.
export function wordMark(w, count, n) {
  if (isLittle(w)) return '';
  const k = count.get(num(w.s)) ?? 0;
  if (k >= n) return 'shared';
  return k <= 1 ? 'only' : '';
}
