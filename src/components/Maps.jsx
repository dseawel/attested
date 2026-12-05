import { useEffect, useMemo, useRef, useState } from 'react';
import { BOX, LAND, NILE } from '../data/basemap.js';
import { WRITTEN, FOUND, KEPT } from '../data/places.js';
import { bookBySlug } from '../data/books.js';
import { refToUrl } from '../lib/reference.js';
import { useCatalog } from '../hooks/useData.js';
import { useMedia } from '../hooks/useMedia.js';

// Study › Maps: where the books were written and sent, and where the copies we read them from were found.
// One map with two layers. Solid dots: the text (or the find) says so. Hollow: tradition or best guess.

const xy = (lon, lat) => [(lon - BOX.W) * BOX.K * BOX.PX, (BOX.N - lat) * BOX.PX];
// What each layer shows: the whole eastern Mediterranean, or zoomed to Egypt and Sinai where the copies were found.
// Wide, short crops on bigger screens (so the map doesn't push everything below it out of sight);
// taller ones on phones, where a wide crop would be too small to tap.
const box = (w, n, e, s) => { const [x0, y0] = xy(w, n); const [x1, y1] = xy(e, s); return [x0, y0, x1 - x0, y1 - y0]; };
const VIEWS = {
  wide: { written: box(9.5, 42.8, 38.5, 34.4), found: box(24.5, 31.7, 38.5, 25.6) },
  narrow: { written: [0, 0, BOX.width, BOX.height], found: box(27.2, 33.2, 36.4, 25.5) },
};

function Ref({ r }) {
  const [slug, c, v] = r;
  const b = bookBySlug(slug);
  return <a href={refToUrl({ tool: 'text', book: b, chapter: c, from: v, to: v })}>{b.chapters === 1 ? `${b.name} ${v}` : `${b.name} ${c}:${v}`}</a>;
}

export default function Maps() {
  const [layer, setLayer] = useState('written');
  const [pick, setPick] = useState(null);
  const catalog = useCatalog();
  const VIEW = VIEWS[useMedia('(max-width: 600px)') ? 'narrow' : 'wide'];
  const wits = catalog.data?.witnesses ?? [];
  const found = useMemo(() => FOUND.map((p) => ({
    ...p,
    wits: wits.filter((w) => (p.match ? p.match.test(w.name) : p.ids.includes(w.id))).sort((a, b) => a.mid - b.mid),
  })), [wits]);
  const places = layer === 'written'
    ? WRITTEN.map((p) => ({ ...p, sure: p.items.some((i) => i.sure) }))
    : found;
  const cur = places.find((p) => p.id === pick);
  const switchTo = (l) => { setLayer(l); setPick(null); };
  // The popup sits at the tapped place, kept inside the map, above the dot when it's low on the map.
  const frame = useRef(null);
  const [size, setSize] = useState({ w: 0, h: 0 });
  useEffect(() => {
    const el = frame.current;
    if (!el) return undefined;
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!pick) return undefined;
    const away = (e) => { if (!e.target.closest?.('.mp-pop, .mp-pin')) setPick(null); };
    const esc = (e) => { if (e.key === 'Escape') setPick(null); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [pick]);
  const at = (p) => { const [x, y] = xy(p.lon, p.lat); const v = VIEW[layer]; return [(x - v[0]) / v[2], (y - v[1]) / v[3]]; };

  return (
    <>
      <p className="study-eyebrow">Where?</p>
      <h2 id="maps-h">Maps</h2>
      <p className="books-sub">
        {layer === 'written'
          ? 'Where the books were sent and written. Most of the New Testament is letters, and many name their readers. Where they were written is often a guess.'
          : 'Where the copies survived. Almost all of the earliest come from Egypt, where the dry sand preserved papyrus.'}
      </p>
      <div className={`maps-bar ${layer}`}>
        <div className="seg" role="group" aria-label="Map">
          <button type="button" aria-pressed={layer === 'written'} onClick={() => switchTo('written')}>Written and sent</button>
          <button type="button" aria-pressed={layer === 'found'} onClick={() => switchTo('found')}>Where the copies survived</button>
        </div>
        <span className="maps-key"><i className="mk-dot sure" /> stated in the text{layer === 'found' ? ' or documented' : ''} <i className="mk-dot" /> tradition or best guess</span>
      </div>
      <div className={`maps-frame ${layer}`} ref={frame}>
        <svg viewBox={VIEW[layer].join(' ')} role="img" aria-label={layer === 'written' ? 'Map of the eastern Mediterranean' : 'Map of Egypt and Sinai'}>
          <rect width={BOX.width} height={BOX.height} className="mp-sea" />
          <path d={LAND} className="mp-land" />
          <path d={NILE} className="mp-nile" />
          {[['ITALY', 13.6, 41.2], ['GREECE', 21.6, 39.6], ['ASIA MINOR', 31.2, 38.8], ['SYRIA', 37.2, 34.8], ['EGYPT', 28.4, 27.2], ['JUDEA', 35.4, 31.2]].map(([t, lo, la]) => {
            const [x, y] = xy(lo, la);
            return <text key={t} x={x} y={y} className="mp-region">{t}</text>;
          })}
          {layer === 'written'
            ? <text x={xy(18.4, 35.6)[0]} y={xy(18.4, 35.6)[1]} className="mp-sea-name">MEDITERRANEAN SEA</text>
            : <>
              <text x={xy(29.6, 32.5)[0]} y={xy(29.6, 32.5)[1]} className="mp-sea-name">MEDITERRANEAN</text>
              {[['NILE', 31.6, 27.2], ['SINAI', 33.9, 29.6], ['RED SEA', 34.6, 26.6]].map(([t, lo, la]) => (
                <text key={t} x={xy(lo, la)[0]} y={xy(lo, la)[1]} className="mp-region">{t}</text>
              ))}
            </>}
        </svg>
        {places.map((p) => {
          const [fx, fy] = at(p);
          const on = pick === p.id;
          return (
            <button key={p.id} type="button" className={`mp-pin${p.sure ? ' sure' : ''}${p.minor ? ' minor' : ''}${on ? ' on' : ''} lbl-${p.label ?? 'none'}`}
              style={{ left: `${100 * fx}%`, top: `${100 * fy}%` }}
              aria-pressed={on} aria-label={p.name} onClick={() => setPick(on ? null : p.id)}>
              <i aria-hidden="true" />
              {(!p.minor || on) && <span>{p.short ?? p.name}</span>}
            </button>
          );
        })}
        {cur && (() => {
          const [fx, fy] = at(cur);
          const w = Math.min(320, size.w - 16);
          const left = Math.max(8, Math.min(fx * size.w - w / 2, size.w - w - 8));
          const below = fy < 0.55;
          const style = below ? { left, width: w, top: fy * size.h + 18 } : { left, width: w, bottom: (1 - fy) * size.h + 18 };
          return (
            <div className={`mp-pop${below ? '' : ' up'}`} style={style} role="dialog" aria-label={cur.name}>
              <button type="button" className="close mp-pop-x" aria-label="Close" onClick={() => setPick(null)}>×</button>
            {cur && layer === 'written' && (
              <>
                <h3>{cur.name}</h3>
                <ul>
                  {cur.items.map((it) => (
                    <li key={it.text} className={it.sure ? 'sure' : undefined}>
                      <i className={`mk-dot${it.sure ? ' sure' : ''}`} aria-label={it.sure ? 'Stated in the text' : 'Tradition or best guess'} />
                      <span>{it.text} <Ref r={it.ref} /></span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {cur && layer === 'found' && (
              <>
                <h3>{cur.name}{!cur.sure && <small> · by the most accepted account</small>}</h3>
                <p>{cur.text}</p>
                {cur.wits.length > 0 && (
                  <>
                    <p className="maps-count">{cur.wits.length === 1 ? 'One manuscript' : `${cur.wits.length} manuscripts`} in Attested {cur.wits.length === 1 ? 'comes' : 'come'} from here:</p>
                    <ul className="maps-wits">
                      {cur.wits.map((w) => (
                        <li key={w.id}>
                          {w.link ? <a href={w.link} target="_blank" rel="noopener">{w.sig}</a> : <b>{w.sig}</b>}
                          <span>{w.date}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </>
            )}
            </div>
          );
        })()}
      </div>
      <p className="maps-hint">Tap a place to see what happened there{layer === 'found' ? ' and which copies came from it' : ''}.</p>
      {layer === 'found' && (
        <>
          <p className="books-sub maps-note">Most other early papyri were bought from dealers in Egypt, so exactly where they were found is unknown.</p>
          <h3 className="cn-h3">Where the best-known copies are kept today</h3>
          <dl className="maps-kept">
            {KEPT.map((k) => <div key={k.place}><dt>{k.place}</dt><dd>{k.what}</dd></div>)}
          </dl>
        </>
      )}
      <p className="au-src">Coastlines from Natural Earth (public domain). Places from the books themselves; traditions and proposals as given in standard introductions to the New Testament.</p>
    </>
  );
}
