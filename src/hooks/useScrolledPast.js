import { useEffect, useLayoutEffect, useRef, useState } from 'react';

// True once the page has scrolled more than `px` pixels; false again near the top.
// The gap between the two stops a shrinking header from flickering at the threshold.
export function useScrolledPast(px, back = Math.round(px / 3)) {
  const [past, setPast] = useState(() => scrollY > px);
  useEffect(() => {
    const on = () => setPast((p) => (p ? scrollY > back : scrollY > px));
    addEventListener('scroll', on, { passive: true });
    return () => removeEventListener('scroll', on);
  }, [px, back]);
  return past;
}

// True once `on` has been true: the header only fades back to full size after it has shrunk once.
export function useHasBeen(on) {
  const [was, setWas] = useState(on);
  useEffect(() => { if (on) setWas(true); }, [on]);
  return was;
}

// Publishes an element's height as a CSS variable on <html>, so things below it can sit under it.
export function usePublishHeight(ref, name) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const set = () => document.documentElement.style.setProperty(name, `${el.offsetHeight}px`);
    const ro = new ResizeObserver(set);
    ro.observe(el);
    set();
    return () => { ro.disconnect(); document.documentElement.style.removeProperty(name); };
  });
}

// A pinned header that shrinks would pull the page up by the height it loses; the browser then
// shifts the scroll position to compensate, which can flip the header straight back (a flicker
// at the threshold). So while it's compact, the header keeps that height as space below it:
// nothing under it moves, and the threshold stays put.
export function useSteadyHeader(ref, compact) {
  const full = useRef(0);
  const base = useRef(null);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (base.current == null) base.current = parseFloat(getComputedStyle(el).marginBottom) || 0;
    const fit = () => {
      if (!compact) { full.current = el.offsetHeight; el.style.marginBottom = ''; return; }
      el.style.marginBottom = `${Math.max(base.current, base.current + full.current - el.offsetHeight)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }); // every render: the header may mount after a loading state
}
