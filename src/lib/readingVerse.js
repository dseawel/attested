// The verse the reader is looking at: the first one that reaches below the pinned header.
// null at the top of the chapter (verse 1 still on screen), so audio starts from the beginning there.
export function readingVerse() {
  const head = document.querySelector('.ch-head');
  const top = (head ? head.getBoundingClientRect().bottom : 0) + 8;
  const spans = document.querySelectorAll('.text [data-v]');
  for (const el of spans) {
    const r = el.getBoundingClientRect();
    if (r.bottom > top + 12) {
      const v = el.getAttribute('data-v');
      return v === '1' || v === spans[0]?.getAttribute('data-v') ? null : Number(v);
    }
  }
  return null;
}

// Whether a verse is on screen at all (below the pinned header).
export function verseOnScreen(v) {
  const head = document.querySelector('.ch-head');
  const top = head ? head.getBoundingClientRect().bottom : 0;
  return [...document.querySelectorAll(`.text [data-v="${v}"]`)].some((el) => {
    const r = el.getBoundingClientRect();
    return r.bottom > top && r.top < innerHeight - 80;
  });
}
