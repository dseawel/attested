import { useCallback, useEffect, useState } from 'react';

// Hover tooltips only make sense with a mouse; on touch, tapping opens the panel instead.
const canHover = () => matchMedia('(hover: hover) and (pointer: fine)').matches;

export function useTooltip() {
  const [state, setState] = useState(null); // { rect, content }
  const show = useCallback((el, content) => {
    if (canHover()) setState({ rect: el.getBoundingClientRect(), content });
  }, []);
  const hide = useCallback(() => setState(null), []);
  useEffect(() => {
    if (!state) return;
    addEventListener('scroll', hide, { passive: true });
    return () => removeEventListener('scroll', hide);
  }, [state, hide]);
  return { state, show, hide };
}
