import { useEffect, useRef, useState } from 'react';

// One floating tip for the whole app: any element with data-tip shows it on hover, tap or focus.
// Fixed position, so it isn't clipped by scrolling panels.
export default function TipLayer() {
  const [tip, setTip] = useState(null);
  const cur = useRef(null);
  useEffect(() => {
    const show = (e) => {
      const el = e.target.closest?.('[data-tip]');
      if (el === cur.current) return;
      cur.current = el;
      if (!el) { setTip(null); return; }
      const r = el.getBoundingClientRect();
      const below = r.top < 70;
      setTip({ text: el.dataset.tip, x: Math.min(Math.max(r.left + r.width / 2, 130), innerWidth - 130), y: below ? r.bottom + 8 : r.top - 8, below });
    };
    const hide = () => { cur.current = null; setTip(null); };
    document.addEventListener('mouseover', show);
    document.addEventListener('focusin', show); // keyboard users get the same tips
    document.addEventListener('focusout', hide);
    addEventListener('scroll', hide, true);
    return () => {
      document.removeEventListener('mouseover', show);
      document.removeEventListener('focusin', show);
      document.removeEventListener('focusout', hide);
      removeEventListener('scroll', hide, true);
    };
  }, []);
  if (!tip) return null;
  return <div className={`tip-layer${tip.below ? ' below' : ''}`} role="tooltip" style={{ left: tip.x, top: tip.y }}>{tip.text}</div>;
}
