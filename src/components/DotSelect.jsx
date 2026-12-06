import { useLayoutEffect, useRef, useState } from 'react';
import { GOSPELS } from '../data/gospels.js';

// A native select whose closed face shows each Gospel with a dot in its color ("● Mark → ● Matthew → ● Luke").
// The real select sits underneath with its text made invisible, so tapping still opens the device's own menu,
// and screen readers and keyboards use it as usual. The face copies the select's left padding.
const DOT = 12; // a dot and its gap, in px

export default function DotSelect({ value, onChange, options, face, id }) {
  const sel = useRef(null);
  const [pad, setPad] = useState(12);
  useLayoutEffect(() => {
    // The select's left padding includes room for the dots (see --dots in the CSS); the face starts before it.
    const read = () => sel.current && setPad((parseFloat(getComputedStyle(sel.current).paddingLeft) || 0) - (parseFloat(getComputedStyle(sel.current.parentElement).getPropertyValue('--dots')) || 0));
    read();
    window.addEventListener('resize', read);
    return () => window.removeEventListener('resize', read);
  }, [value]);
  const parts = face(value); // [[gospelId, text], ...] with separators as strings
  // Extra room the face needs beyond the plain text: the dots, and the space around each arrow.
  const dots = parts.filter((p) => Array.isArray(p)).length;
  const extra = dots * DOT + (parts.length - dots) * 10;
  return (
    <span className="dsel" style={{ '--dots': `${extra}px` }}>
      <select ref={sel} id={id} value={value} onChange={onChange}>
        {options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
      <span className="dsel-face" aria-hidden="true" style={{ paddingLeft: pad }}>
        {parts.map((p, i) => (Array.isArray(p)
          ? <span key={i} className="dsel-g"><i style={{ background: GOSPELS[p[0]].color }} />{p[1]}</span>
          : <span key={i} className="dsel-sep">{p}</span>))}
      </span>
    </span>
  );
}
