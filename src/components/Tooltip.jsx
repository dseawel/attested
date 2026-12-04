import { useLayoutEffect, useRef, useState } from 'react';

export default function Tooltip({ state }) {
  const ref = useRef(null);
  const [pos, setPos] = useState(null);

  // Measure after render so the tooltip can sit above the word without leaving the screen.
  useLayoutEffect(() => {
    if (!state || !ref.current) return setPos(null);
    const { rect } = state;
    const w = ref.current.offsetWidth, h = ref.current.offsetHeight;
    const left = Math.min(Math.max(8, rect.left + rect.width / 2 - w / 2), innerWidth - w - 8);
    const top = rect.top > h + 16 ? rect.top - h - 8 : rect.bottom + 8;
    setPos({ left, top });
  }, [state]);

  if (!state) return null;
  return (
    <div ref={ref} className="tip" role="tooltip" style={{ left: pos?.left ?? -9999, top: pos?.top ?? 0, opacity: pos ? 1 : 0 }}>
      {state.content}
    </div>
  );
}
