import { useEffect, useMemo, useRef, useState } from 'react';
import { BOX, LAND, NILE } from '../data/basemap.js';
import { WRITTEN, FOUND, KEPT } from '../data/places.js';
import { PAUL_PLACES, ACTS, LETTERS, LETTER_SPOTS, CONFLICTS } from '../data/paul.js';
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
  wide: { written: box(9.5, 42.8, 38.5, 34.4), found: box(24.5, 31.7, 38.5, 25.6), paul: box(9.5, 42.6, 38.5, 31.2) },
  narrow: { written: [0, 0, BOX.width, BOX.height], found: box(27.2, 33.2, 36.4, 25.5), paul: box(9.5, 43.2, 38.5, 30.6) },
};

function Ref({ r }) {
  const [slug, c, v, t = v] = r;
  const b = bookBySlug(slug);
  const vv = t > v ? `${v}–${t}` : v;
  return <a href={refToUrl({ tool: 'text', book: b, chapter: c, from: v, to: t })}>{b.chapters === 1 ? `${b.name} ${vv}` : `${b.name} ${c}:${vv}`}</a>;
}

// Paul's travels: every place either account puts him, with what Acts says and what Paul says.
const PAUL = Object.entries(PAUL_PLACES).map(([id, p]) => {
  const acts = ACTS.flatMap((j) => j.stops.filter((s) => s[0] === id).map((s) => ({ j: j.name, ref: ['acts', s[1], s[2]] })));
  const paul = [...LETTERS.flatMap((g) => g.stops.map((s) => ({ s, g }))), ...LETTER_SPOTS.map((s) => ({ s, g: null }))]
    .filter(({ s }) => s[0] === id).map(({ s }) => ({ ref: [s[1], s[2], s[3]], planned: !!s[4] }));
  const uniq = (xs) => xs.filter((x, i) => xs.findIndex((y) => y.ref.join() === x.ref.join()) === i);
  return { id, ...p, acts: uniq(acts), paul: uniq(paul), conflicts: CONFLICTS[id] ?? [] };
});

export default function Maps() {
  const [layer, setLayer] = useState('written');
  const [pick, setPick] = useState(null);
  const [telling, setTelling] = useState('acts'); // Paul's travels: as Acts tells them, or as Paul does
  const [only, setOnly] = useState(null); // one of Acts' journeys on its own
  const catalog = useCatalog();
  const narrow = useMedia('(max-width: 600px)');
  const VIEW = VIEWS[narrow ? 'narrow' : 'wide'];
  const wits = catalog.data?.witnesses ?? [];
  const found = useMemo(() => FOUND.map((p) => ({
    ...p,
    wits: wits.filter((w) => (p.match ? p.match.test(w.name) : p.ids.includes(w.id))).sort((a, b) => a.mid - b.mid),
  })), [wits]);
  const places = layer === 'written'
    ? WRITTEN.map((p) => ({ ...p, sure: p.items.some((i) => i.sure) }))
    : layer === 'paul'
      ? PAUL.filter((p) => (telling === 'acts'
        ? (only ? ACTS.find((j) => j.id === only).stops.some((s) => s[0] === p.id) : p.acts.length)
        : p.paul.length || p.conflicts.length))
        .map((p) => ({ ...p, sure: true, minor: p.minor && !p.conflicts.length }))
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
  const at = (p) => { const [x, y] = xy(p.lon + (narrow && p.nudge ? p.nudge : 0), p.lat); const v = VIEW[layer]; return [(x - v[0]) / v[2], (y - v[1]) / v[3]]; };

  return (
    <>
      <p className="study-eyebrow">Where?</p>
      <h2 id="maps-h">Maps</h2>
      <p className="books-sub">
        {layer === 'written'
          ? 'Where the books were sent and written. Most of the New Testament is letters, and many name their readers. Where they were written is often a guess.'
          : layer === 'paul'
            ? 'Paul’s travels, two ways. Acts tells a tidy story of journeys. Paul’s letters, written decades earlier, mention places in passing, and in a few spots they disagree with Acts.'
            : 'Where the copies survived. Almost all of the earliest come from Egypt, where the dry sand preserved papyrus.'}
      </p>
      <div className={`maps-bar ${layer}`}>
        <div className="seg" role="group" aria-label="Map">
          <button type="button" aria-pressed={layer === 'written'} onClick={() => switchTo('written')}>Written and sent</button>
          <button type="button" aria-pressed={layer === 'paul'} onClick={() => switchTo('paul')}>Paul’s travels</button>
          <button type="button" aria-pressed={layer === 'found'} onClick={() => switchTo('found')}>Where the copies survived</button>
        </div>
        {layer !== 'paul' && <span className="maps-key"><i className="mk-dot sure" /> stated in the text{layer === 'found' ? ' or documented' : ''} <i className="mk-dot" /> tradition or best guess</span>}
      </div>
      {layer === 'paul' && (
        <div className="maps-bar paul-bar">
          <span className="sub-label" aria-hidden="true">Told by</span>
          <div className="seg seg-sub" role="group" aria-label="Whose account">
            <button type="button" aria-pressed={telling === 'acts'} onClick={() => { setTelling('acts'); setPick(null); setOnly(null); }}>As Acts tells it</button>
            <button type="button" aria-pressed={telling === 'paul'} onClick={() => { setTelling('paul'); setPick(null); setOnly(null); }}>As Paul tells it</button>
          </div>
          <span className="maps-key">
            {telling === 'acts'
              ? ACTS.map((j) => (
                <button key={j.id} type="button" className={`pk pk-${j.id}${only && only !== j.id ? ' off' : ''}`} aria-pressed={only === j.id}
                  onClick={() => setOnly(only === j.id ? null : j.id)}><i />{j.name}</button>
              ))
              : <><span className="pk pk-paul"><i />He says he went</span><span className="pk pk-paul planned"><i />Planned</span></>}
            <span className="pk-x"><b>≠</b>The accounts disagree</span>
          </span>
        </div>
      )}
      <div className={`maps-frame ${layer}`} ref={frame}>
        <svg viewBox={VIEW[layer].join(' ')} role="img" aria-label={layer === 'found' ? 'Map of Egypt and Sinai' : 'Map of the eastern Mediterranean'}>
          <rect width={BOX.width} height={BOX.height} className="mp-sea" />
          <path d={LAND} className="mp-land" />
          <path d={NILE} className="mp-nile" />
          {[['ITALY', 13.6, 41.2], ['GREECE', 21.6, 39.6], ['ASIA MINOR', 31.2, 38.8], ['SYRIA', 37.2, 34.8], ['EGYPT', 28.4, 27.2], ['JUDEA', 35.4, 31.2]].map(([t, lo, la]) => {
            const [x, y] = xy(lo, la);
            return <text key={t} x={x} y={y} className="mp-region">{t}</text>;
          })}
          {layer === 'paul' && <PaulRoutes telling={telling} only={only} narrow={narrow} />}
          {layer !== 'found'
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
            <button key={p.id} type="button" className={`mp-pin${p.sure ? ' sure' : ''}${p.minor ? ' minor' : ''}${p.conflicts?.length ? ' clash' : ''}${on ? ' on' : ''} lbl-${p.label ?? 'none'}`}
              style={{ left: `${100 * fx}%`, top: `${100 * fy}%` }}
              aria-pressed={on} aria-label={p.name} onClick={() => setPick(on ? null : p.id)}>
              <i aria-hidden="true">{p.conflicts?.length ? '≠' : null}</i>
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
            {cur && layer === 'paul' && <PaulPop p={cur} telling={telling} />}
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
      <p className="maps-hint">{layer === 'paul' ? `Tap a place to see what Acts and Paul each say about it. Places marked ≠ are where they disagree.${telling === 'acts' ? ' Tap a journey in the key to see it on its own.' : ''}` : `Tap a place to see what happened there${layer === 'found' ? ' and which copies came from it' : ''}.`}</p>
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

// The routes, drawn in map units. Lines keep their width however the map is scaled.
function PaulRoutes({ telling, only, narrow }) {
  const pt = (id) => { const p = PAUL_PLACES[id]; return xy(p.lon + (narrow && p.nudge ? p.nudge : 0), p.lat).join(','); };
  if (telling === 'acts') {
    return ACTS.map((j) => <polyline key={j.id} className={`mp-route pr-${j.id}${only && only !== j.id ? ' off' : ''}`} points={j.stops.map((s) => pt(s[0])).join(' ')} />);
  }
  return LETTERS.flatMap((g) => g.stops.slice(1).map((s, i) => (
    <line key={`${g.id}-${i}`} className={`mp-route pr-paul${s[4] ? ' planned' : ''}`}
      x1={pt(g.stops[i][0]).split(',')[0]} y1={pt(g.stops[i][0]).split(',')[1]} x2={pt(s[0]).split(',')[0]} y2={pt(s[0]).split(',')[1]} />
  )));
}

function PaulPop({ p, telling }) {
  const actsList = p.acts.length > 0 && (
    <div className={`pp-side${telling === 'acts' ? ' on' : ''}`}>
      <h4>Acts</h4>
      <p>{p.acts.map((a, i) => <span key={i}>{i > 0 && ' · '}{a.j} <Ref r={a.ref} /></span>)}</p>
    </div>
  );
  const paulList = p.paul.length > 0 && (
    <div className={`pp-side${telling === 'paul' ? ' on' : ''}`}>
      <h4>Paul’s letters</h4>
      <p>{p.paul.map((a, i) => <span key={i}>{i > 0 && ' · '}{a.planned && 'Planned '}<Ref r={a.ref} /></span>)}</p>
    </div>
  );
  return (
    <>
      <h3>{p.name}</h3>
      {p.note && <p className="pp-note">{p.note}</p>}
      {p.conflicts.map((c) => (
        <div key={c.topic} className="pp-clash">
          <h4><b>≠</b> {c.topic}</h4>
          <dl>
            <div><dt>Acts</dt><dd>{c.acts.text} <Ref r={c.acts.ref} /></dd></div>
            <div><dt>Paul</dt><dd>{c.paul.text} <Ref r={c.paul.ref} /></dd></div>
          </dl>
        </div>
      ))}
      {(actsList || paulList) && <div className="pp-sides">{telling === 'acts' ? <>{actsList}{paulList}</> : <>{paulList}{actsList}</>}</div>}
      {!p.acts.length && <p className="pp-note">Acts never mentions {p.id === 'spain' ? 'Spain' : 'it'}.</p>}
      {!p.paul.length && <p className="pp-note">Paul’s letters never mention it.</p>}
    </>
  );
}
