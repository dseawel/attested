// The numbers behind the bar, shared by its summary line and the full sentence under Key and details.
export function stripStats(chapter, catalog) {
  const papyri = new Set((catalog?.witnesses ?? []).filter((w) => /^Papyrus/.test(w.kind ?? '')).map((w) => w.id));
  const words = chapter.verses.flatMap((v) => (v.words ?? []).map((w) => ({ v: v.v, w })));
  const papVerses = new Set(chapter.verses.filter((v) => Object.entries(v.wd ?? {}).some(([id, t]) => papyri.has(id) && Array.isArray(t) && t.length)).map((v) => v.v));
  return {
    papyri: papyri.size > 0, papVerses: papVerses.size, verses: chapter.verses.length, words: words.length,
    full: words.filter((x) => x.w.c === 100).length, divided: words.filter((x) => x.w.c != null && x.w.c < 70).length,
  };
}

