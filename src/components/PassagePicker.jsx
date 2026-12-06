import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { GOSPELS } from '../data/gospels.js';

const SHORT = { mt: 'Mt', mk: 'Mk', lk: 'Lk' };
const ABBR = { mt: ['mt', 'matt', 'matthew'], mk: ['mk', 'mark'], lk: ['lk', 'luke'] };

// A searchable passage list. Type words from the title ("sower"), a reference ("4:3"),
// or a reference in any Gospel ("Mk 1:16") to find the passage that contains it.
export default function PassagePicker({ passages, writer, value, onPick, inputId, sources = [] }) {
  const id = useId();
  const input = useRef(null);
  const list = useRef(null);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);

  const current = passages.find((p) => p.n === value);
  const label = (p) => `${p.refs[writer]} · ${p.title}`;
  const shown = useMemo(() => filter(passages, q, writer), [passages, q, writer]);

  // When the list opens on the full set, start at the current passage.
  useEffect(() => {
    if (!open) return;
    const i = q ? 0 : Math.max(0, shown.findIndex((p) => p.n === value));
    setActive(i);
  }, [open, q, shown, value]);
  useEffect(() => {
    if (open) list.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: 'nearest' });
  }, [open, active]);

  const pick = (p) => { setOpen(false); setQ(''); input.current?.blur(); if (p && p.n !== value) onPick(p); };
  const onKey = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); if (!open) setOpen(true); else setActive((a) => Math.min(a + 1, shown.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive((a) => Math.max(a - 1, 0)); }
    else if (e.key === 'Enter') { e.preventDefault(); if (open) pick(shown[active]); else setOpen(true); }
    else if (e.key === 'Escape') { if (open) { e.preventDefault(); setOpen(false); setQ(''); } }
  };

  return (
    <div className="picker">
      <input
        ref={input}
        id={inputId ?? `${id}-in`}
        role="combobox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-autocomplete="list"
        aria-activedescendant={open && shown[active] ? `${id}-${active}` : undefined}
        autoComplete="off"
        spellCheck={false}
        value={open ? q : current ? label(current) : ''}
        placeholder={open && current ? label(current) : 'Search passages'}
        onFocus={() => { setOpen(true); setQ(''); }}
        onClick={() => setOpen(true)}
        onBlur={() => { setOpen(false); setQ(''); }}
        onChange={(e) => { setQ(e.target.value); setOpen(true); }}
        onKeyDown={onKey}
      />
      {open && (
        <ul className="picker-list" id={`${id}-list`} role="listbox" ref={list} aria-label="Passages">
          {sources.length > 0 && (
            <li className="picker-key" role="presentation" aria-hidden="true">
              {sources.map((g) => <span key={g}><i className="pk-dot src" style={{ '--c': GOSPELS[g].color }} />in {GOSPELS[g].name}</span>)}
              <span><i className="pk-dot" style={{ '--c': 'var(--mute)' }} />only {GOSPELS[writer].name}’s</span>
            </li>
          )}
          {shown.length === 0 && <li className="picker-none">No passage matches “{q}”.</li>}
          {shown.map((p, i) => (
            <li
              key={p.n}
              id={`${id}-${i}`}
              data-i={i}
              role="option"
              aria-selected={i === active}
              className={p.n === value ? 'current' : undefined}
              onMouseDown={(e) => { e.preventDefault(); pick(p); }}
              onMouseMove={() => setActive(i)}
            >
              <span className="picker-ref">{p.refs[writer]}</span>
              <span className="picker-title">{p.title}</span>
              {/* Under the reference: which of your sources have this passage, a dot in each one's color; a ring means it's your own. */}
              <span className="picker-dots" aria-hidden="true">
                {sources.filter((g) => p.refs[g]).map((g) => <i key={g} style={{ background: GOSPELS[g].color }} />)}
                {sources.length > 0 && !sources.some((g) => p.refs[g]) && <i className="own" />}
              </span>
              <span className="picker-also">
                {Object.keys(GOSPELS).filter((g) => g !== writer && p.refs[g]).map((g, k) => (
                  <span key={g}>{k > 0 && ' · '}<i className={`pk-dot${sources.includes(g) ? ' src' : ''}`} style={{ '--c': GOSPELS[g].color }} aria-hidden="true" />{SHORT[g]} {p.refs[g]}</span>
                ))}
                {sources.length > 0 && !sources.some((g) => p.refs[g]) && <span className="sr-only">Only in {GOSPELS[writer].name} among your sources</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function filter(passages, q, writer) {
  const s = q.trim().toLowerCase();
  if (!s) return passages;
  // A verse reference, optionally with a Gospel: "4:3", "mk 1:16", "luke 5:1"
  const m = s.match(/^(?:([a-z]+)\.?\s*)?(\d+)(?::(\d+))?$/);
  if (m) {
    const g = m[1] ? Object.keys(ABBR).find((k) => ABBR[k].some((a) => a.startsWith(m[1]) || m[1].startsWith(a))) : writer;
    if (g) {
      const c = +m[2], v = m[3] ? +m[3] : null;
      const hits = passages.filter((p) => {
        const sp = p.span[g];
        if (!sp) return false;
        const [c1, v1, c2, v2] = sp;
        if (v == null) return c >= c1 && c <= c2;
        return (c > c1 || (c === c1 && v >= v1)) && (c < c2 || (c === c2 && v <= v2));
      });
      if (hits.length) return hits;
    }
  }
  const words = s.split(/\s+/);
  return passages.filter((p) => {
    const hay = `${p.title} ${Object.entries(p.refs).map(([g, r]) => `${ABBR[g].join(' ')} ${r}`).join(' ')}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
