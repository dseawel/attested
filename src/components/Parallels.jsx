import { useEffect, useMemo, useRef, useState } from 'react';
import { aboutUrl } from '../lib/reference.js';
import { useScrolledPast, useHasBeen, usePublishHeight, useSteadyHeader } from '../hooks/useScrolledPast.js';
import Tooltip from './Tooltip.jsx';
import Pager from './Pager.jsx';
import HeadMark from './HeadMark.jsx';
import ShareButton from './ShareButton.jsx';
import { shareUrl } from '../lib/share.js';
import { useTooltip } from '../hooks/useTooltip.js';
import { usePassage } from '../hooks/useData.js';
import { GOSPELS, orderById } from '../data/gospels.js';
import { analyze, chunkMatch, pct, sourcesFor, wordMatch, passagesFor } from '../lib/parallels.js';
import { bookBySlug, greekName } from '../data/books.js';
import { titleTip } from '../lib/greekTips.js';
import BookLink from './BookLink.jsx';

const SLUG = { mt: 'matthew', mk: 'mark', lk: 'luke' };
// The Gospel's name, as the Greek manuscripts title it when reading in Greek (Κατὰ Μᾶρκον).
const gospelName = (g, lang) => (lang === 'gr' ? greekName(bookBySlug(SLUG[g])) : GOSPELS[g].name);
import { gloss } from '../lib/evidence.js';
import { pronounce } from '../lib/pronounce.js';

// One parallel passage, seen from the desk of the Gospel writer you choose:
// your sources on the left, your Gospel on the right, with the words you took highlighted.
// The ← → buttons under the columns open the next passage at its columns, not at the top of the page,
// so the books stay in view as you step through. App's scroll-to-top asks here first.
let toBooks = false;
export const takeToBooks = () => { const t = toBooks; toBooks = false; return t; };

export default function Parallels({ index, passageId, writer, prefs, setPrefs, go }) {
  const meta = index.passages.find((p) => p.n === passageId);
  const { data: passage, error } = usePassage(meta);
  const order = orderById(prefs.porder);
  const [off, setOff] = useState(() => new Set()); // sources switched off by the reader
  const [tab, setTab] = useState(writer); // which column shows on phones
  useEffect(() => setTab(writer), [writer, passageId]);

  const list = passagesFor(index, writer);
  const i = list.findIndex((p) => p.n === passageId);
  const prev = list[i - 1], next = list[i + 1];

  const allSources = sourcesFor(order, writer).filter((s) => passage?.cols[s]);
  const sources = allSources.filter((s) => !off.has(s));
  const result = useMemo(
    () => (passage && passage.cols[writer] ? analyze(passage, writer, sources) : null),
    [passage, writer, sources.join()], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const links = useMemo(
    () => (passage && passage.cols[writer] ? linkWords(passage, writer, sources) : null),
    [passage, writer, sources.join()], // eslint-disable-line react-hooks/exhaustive-deps
  );
  const deskRef = useRef(null);
  const [pin, setPin] = useState(0); // bumps each time a word is clicked (or the click is cleared)
  const lit = useLinkedHighlight(deskRef, links, () => setPin((n) => n + 1));
  const jumps = useOffscreenMatches(deskRef, pin);
  useColumnHeights(deskRef, passage);

  const headRef = useRef(null);
  const compact = useScrolledPast(120);
  const settled = useHasBeen(compact);
  usePublishHeight(headRef, '--phead');
  useSteadyHeader(headRef, compact);

  if (!meta) return <p className="loading">Choose a passage above.</p>;
  if (error) return <p className="failure">Couldn’t load this passage. Check your connection and reload.</p>;
  if (!passage) return <p className="loading">Loading…</p>;
  if (!passage.cols[writer]) {
    const here = Object.keys(passage.cols);
    return (
      <div className="par">
        <h1 className="par-h1">{meta.title}</h1>
        <p className="par-sum">{GOSPELS[writer].name} has no version of this passage. Write it as:</p>
        <div className="reading-controls">
          {here.map((g) => <button key={g} type="button" className="pill" onClick={() => go({ tool: 'parallels', passage: meta.n, writer: g })}>{GOSPELS[g].name}</button>)}
        </div>
      </div>
    );
  }

  const columns = [...allSources, writer];
  const toggle = (s) => setOff((o) => { const n = new Set(o); n.has(s) ? n.delete(s) : n.add(s); return n; });
  const W = GOSPELS[writer];

  return (
    <div className="par">
      <header className={`par-head${compact ? ' compact' : ''}${settled ? ' settled' : ''}`} ref={headRef}>
        <div className="ch-title">
          <div className="head-left">
            <HeadMark />
            {/* On narrower screens the passage arrows sit beside the title instead of the desk. */}
            <button type="button" className="title-chev" disabled={!prev} onClick={() => prev && go({ tool: 'parallels', passage: prev.n, writer })}
              aria-label={prev ? `Previous: ${prev.title}` : 'No previous passage'} title={prev?.title}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
            <h1>{meta.title}</h1>
            <button type="button" className="title-chev" disabled={!next} onClick={() => next && go({ tool: 'parallels', passage: next.n, writer })}
              aria-label={next ? `Next: ${next.title}` : 'No next passage'} title={next?.title}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
          <div className="reading-controls">
            <div className="seg" role="group" aria-label="Reading language">
              <button type="button" aria-pressed={prefs.lang !== 'gr'} onClick={() => setPrefs({ lang: 'en' })}>English</button>
              <button type="button" aria-pressed={prefs.lang === 'gr'} onClick={() => setPrefs({ lang: 'gr' })} lang="grc">Ἑλληνικά</button>
            </div>
            <ShareButton
              label="Share this passage"
              get={() => ({
                title: `${meta.title} · Gospel Parallels · Attested`,
                text: `${meta.title} (${Object.entries(meta.refs).map(([g, r]) => `${GOSPELS[g].name} ${r}`).join(', ')}): see, word by word in the Greek, how the Gospels’ authors used one another.`,
                url: shareUrl({ tool: 'parallels', passage: meta.n, writer }),
              })}
            />
          </div>
        </div>
        <p className="translation">
          {prefs.lang !== 'gr' && <>Berean Standard Bible · <a href={aboutUrl('bsb')}>Why this translation?</a><br /></>}
          Passage divisions after Burton H. Throckmorton Jr., <BookLink id="throckmorton">Gospel Parallels</BookLink> (Thomas Nelson, 1992) · <a href={aboutUrl('parallels')}>How it works</a>
        </p>
        <Summary result={result} writer={writer} sources={sources} allSources={allSources} meta={meta} order={order} verses={passage.cols[writer]} />
      </header>

      <div className="par-tabs seg" role="group" aria-label="Show column">
        {columns.map((g) => (
          <button key={g} type="button" aria-pressed={tab === g} onClick={() => setTab(g)}>
            <span lang={prefs.lang === 'gr' ? 'grc' : undefined} data-tip={prefs.lang === 'gr' ? titleTip(bookBySlug(SLUG[g])) : undefined}>{gospelName(g, prefs.lang)}</span>{g === writer ? ' (you)' : ''}
          </button>
        ))}
      </div>

      <Pager
        prev={prev ? { label: prev.title, go: () => go({ tool: 'parallels', passage: prev.n, writer }) } : null}
        next={next ? { label: next.title, go: () => go({ tool: 'parallels', passage: next.n, writer }) } : null}
      >
      <div className="desk" ref={deskRef} {...lit}>
      <div className="par-cols" style={{ '--ns': allSources.length }}>
        {columns.map((g) => {
          const isWriter = g === writer;
          const map = isWriter ? result.forWriter : (result.forSource[g] ?? new Map());
          const st = result.stats.bySource[g];
          return (
            <section key={g} className={`par-col ${isWriter ? 'page' : 'book'}${tab === g ? ' show' : ''}${!isWriter && off.has(g) ? ' off' : ''}`} data-g={g}>
              <header className="par-col-head">
                <h2>
                  <span className="gname">
                    <span className="dot" style={{ background: GOSPELS[g].color }} />
                    <span lang={prefs.lang === 'gr' ? 'grc' : undefined} data-tip={prefs.lang === 'gr' ? titleTip(bookBySlug(SLUG[g])) : undefined}>{gospelName(g, prefs.lang)}</span>
                  </span>
                  <span className="ref">{meta.refs[g]}</span>
                </h2>
                {isWriter ? (
                  <p className="role">Your page · you are writing {W.name}</p>
                ) : (
                  <label className="role tog small">
                    <input type="checkbox" checked={!off.has(g)} onChange={() => toggle(g)} />
                    On your desk{st && !off.has(g) ? ` · ${pct(st.v + st.e, st.total)}% used` : ''}
                  </label>
                )}
                {jumps[g] && (
                  <button type="button" className={`jump-tag ${jumps[g].dir}`} onClick={(e) => { e.stopPropagation(); jumps[g].el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>
                    {jumps[g].dir === 'up' ? '↑ Match above' : '↓ Match below'}
                  </button>
                )}
              </header>
              <Column verses={passage.cols[g]} map={map} gospel={g} isWriter={isWriter} lang={prefs.lang} />
            </section>
          );
        })}
      </div>
      </div>
        <nav className="ch-nav" aria-label="Passages">
          {prev ? <button type="button" onClick={() => { toBooks = true; go({ tool: 'parallels', passage: prev.n, writer }); }}>← {prev.title}</button> : <span />}
          {next ? <button type="button" onClick={() => { toBooks = true; go({ tool: 'parallels', passage: next.n, writer }); }}>{next.title} →</button> : <span />}
        </nav>
      </Pager>

    </div>
  );
}

function Summary({ result, writer, sources, allSources, meta, order, verses }) {
  const W = GOSPELS[writer];
  if (!allSources.length) {
    const first = order.order[0] === writer;
    return (
      <p className="par-sum">
        {first
          ? <>In the order {order.label}, {W.name} wrote first, so it has no earlier Gospel to copy here. Choose a later Gospel to write, or another order.</>
          : <>None of {W.name}’s sources in this order has this passage. {W.name} {meta.refs[writer]} is {W.name}’s own here.</>}
      </p>
    );
  }
  if (!result) return null;
  const { stats } = result;
  const names = sources.map((s) => GOSPELS[s].name).join(' and ');
  return (
    <>
      <p className="par-sum">
        {W.name} {meta.refs[writer]} has <b>{stats.total}</b> Greek words.
        {sources.length ? <> <b>{stats.v}</b> ({pct(stats.v, stats.total)}%) are word for word from {names}, <b>{stats.e}</b> are adapted, and the rest are {W.name}’s own.</> : <> All sources are switched off.</>}
      </p>
      {sources.length > 0 && <CopyStrip verses={verses} map={result.forWriter} writer={writer} />}
      <div className="par-key">
        {sources.map((s) => (
          <span key={s}><i className="sw-copy" style={{ '--c': GOSPELS[s].color }} />word for word from {GOSPELS[s].name}</span>
        ))}
        {sources.length > 1 && <span><i className="sw-both" style={{ '--c': GOSPELS[sources[0]].color, '--c2': GOSPELS[sources[1]].color }} />in both</span>}
        <span><i className="sw-adapt" />same word, changed form</span>
      </div>
    </>
  );
}

// Like the confidence strip over a chapter: one sliver per Greek word of the passage you're writing,
// in order, colored by where it came from. Tap a sliver to go to its verse in your column.
function CopyStrip({ verses, map, writer }) {
  const [hv, setHv] = useState(null); // the verse under the pointer: its slivers stand out, the rest fade
  const words = verses.flatMap((v) => v.words.map((w, gi) => ({ v, w, m: wordMatch(v, gi, map) })));
  const key = (v) => `${v.c}:${v.v}`;
  const look = (m) => {
    if (!m) return undefined;
    const c = GOSPELS[m.from?.[0]]?.color;
    if (m.from?.length > 1) return { background: `linear-gradient(to bottom, ${c} 50%, ${GOSPELS[m.from[1]].color} 50%)` };
    return { background: `color-mix(in srgb, ${c} ${m.cls === 'v' ? 80 : 32}%, transparent)` };
  };
  const jump = (v) => {
    const col = document.querySelector(`.par-col[data-g="${writer}"]`);
    const el = [...(col?.querySelectorAll('.vn') ?? [])].find((n) => n.textContent === key(v));
    el?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  };
  // What the hovered verse holds, for the line under the strip.
  const sel = hv && words.filter((x) => key(x.v) === hv);
  const from = sel && Object.entries(sel.reduce((acc, x) => { if (x.m) for (const g of x.m.from ?? []) acc[g] = (acc[g] ?? 0) + 1; return acc; }, {}));
  return (
    <>
      <div className={`strip copy-strip${hv ? ' hov' : ''}`} role="img" aria-label="Every Greek word of your passage, in order, colored by the source it was copied from"
        onMouseLeave={() => setHv(null)}>
        {words.map(({ v, w, m }, i) => (
          <i key={i} className={hv === key(v) ? 'on' : undefined} style={look(m)} onMouseEnter={() => setHv(key(v))}
            title={`${key(v)} ${w.g}${m ? (m.cls === 'v' ? ' · word for word' : ' · changed form') : ' · your own'}`} onClick={() => jump(v)} />
        ))}
      </div>
      <p className="copy-strip-note" aria-hidden="true">
        {sel ? <>Verse <b>{hv}</b>: {sel.length} words{from.length ? <>, {from.map(([g, n]) => `${n} from ${GOSPELS[g].name}`).join(', ')}</> : ', all your own'}. Click to go there.</> : '\u00a0'}
      </p>
    </>
  );
}

// One Gospel's text in the passage, highlighted by what was copied.
function Column({ verses, map, gospel, isWriter, lang }) {
  const tip = useTooltip();
  const greek = lang === 'gr';
  const color = (m) => (m ? GOSPELS[isWriter ? m.from?.[0] : gospel]?.color : undefined);
  // A word that came from two sources at once wears both their colors, split top and bottom.
  const both = (m) => isWriter && m?.from?.length > 1;
  const look = (m) => (both(m) ? { '--c': color(m), '--c2': GOSPELS[m.from[1]].color } : { '--c': color(m) });
  const cls = (m) => (m ? `pm pm-${m.cls}${both(m) ? ' pm-both' : ''}` : '');
  const describe = (m) => {
    if (!m) return isWriter ? 'Your own words' : 'Not used by the writer';
    const from = isWriter ? m.from.map((s) => GOSPELS[s].name).join(' and ') : null;
    if (m.cls === 'v') return isWriter ? `Word for word from ${from}${m.from.length > 1 ? ' (both have it)' : ''}` : 'Copied word for word';
    return isWriter ? `Adapted from ${from} (same word, different form)` : 'Used, in a different form';
  };

  return (
    <div className={`par-text${greek ? ' greek' : ''}`} lang={greek ? 'grc' : 'en'}>
      {verses.map((v) => (
        <span key={`${v.c}:${v.v}`}>
          <span className="vn">{v.c}:{v.v}</span>
          {greek
            ? v.words.map((w, gi) => {
              const m = wordMatch(v, gi, map);
              return (
                <span key={gi}>
                  {gi > 0 && ' '}
                  <span className={cls(m)} style={look(m)} data-k={`${gospel}:${v.o + gi}`}
                    onMouseEnter={(e) => tip.show(e.currentTarget, <><div className="tip-m">{pronounce(w.g)}</div><div className="tip-e">“{gloss(w.e)}”</div><div>{describe(m)}</div></>)}
                    onMouseLeave={tip.hide}>{w.g}</span>
                </span>
              );
            })
            : v.chunks.map((c, ci) => {
              const m = chunkMatch(v, c, map);
              const ids = [c.m, ...(c.g ?? [])].sort((a, b) => a - b);
              return (
                <span key={ci}>
                  {ci > 0 && ' '}{c.pre}
                  <span className={cls(m)} style={look(m)} data-k={ids.map((x) => `${gospel}:${v.o + x}`).join(' ')}
                    onMouseEnter={(e) => tip.show(e.currentTarget, <>
                      <div className="tip-g">{ids.map((x) => v.words[x].g).join(' ')}</div>
                      <div className="tip-m">{ids.map((x) => pronounce(v.words[x].g)).join(' ')}</div>
                      <div>{describe(m)}</div>
                    </>)}
                    onMouseLeave={tip.hide}>{c.t}</span>
                  {c.p}
                </span>
              );
            })}{' '}
        </span>
      ))}
      <Tooltip state={tip.state} />
    </div>
  );
}

// Which words are tied to which: the writer's word <-> the source word it came from.
// Keys look like "mk:12" (Gospel and Greek word index within the passage).
function linkWords(passage, writer, sources) {
  const links = new Map();
  const add = (a, b) => { if (!links.has(a)) links.set(a, new Set()); links.get(a).add(b); };
  for (const s of sources) {
    const key = passage.pairs[`${writer}|${s}`] ? `${writer}|${s}` : `${s}|${writer}`;
    const writerFirst = key.startsWith(writer);
    for (const [a, b] of passage.pairs[key] ?? []) {
      const [wi, si] = writerFirst ? [a, b] : [b, a];
      add(`${writer}:${wi}`, `${s}:${si}`);
      add(`${s}:${si}`, `${writer}:${wi}`);
    }
  }
  return links;
}

// Hover (or tap) a copied word and its partners light up in every book on the desk:
// on your page, the source words it came from; in a source, where your page used it
// and the matching words in any other source.
function useLinkedHighlight(deskRef, links, onPin) {
  const pinned = useRef(null);
  const clear = () => deskRef.current?.querySelectorAll('.lit, .lit-self').forEach((el) => el.classList.remove('lit', 'lit-self', 'pinned'));
  const light = (el) => {
    clear();
    const own = el?.dataset.k?.split(' ') ?? [];
    if (!links || !own.some((k) => links.has(k))) return;
    const hot = new Set();
    for (const k of own) {
      for (const n of links.get(k) ?? []) {
        hot.add(n);
        for (const n2 of links.get(n) ?? []) hot.add(n2); // a source word -> the writer -> the other source
      }
    }
    own.forEach((k) => hot.delete(k));
    el.classList.add('lit-self');
    deskRef.current.querySelectorAll('[data-k]').forEach((x) => {
      if (x !== el && x.dataset.k.split(' ').some((k) => hot.has(k))) x.classList.add('lit');
    });
  };
  const target = (e) => e.target.closest?.('[data-k]');
  return {
    onMouseOver: (e) => { if (!pinned.current) light(target(e)); },
    onMouseLeave: () => { if (!pinned.current) clear(); },
    onClick: (e) => {
      // Taps (phones, tablets) keep the highlight until you tap elsewhere.
      const el = target(e);
      if (el && el !== pinned.current && el.classList.contains('pm')) { pinned.current = el; light(el); el.classList.add('pinned'); }
      else { pinned.current = null; clear(); }
      onPin?.();
    },
  };
}

// Shorter columns stay in view while the tallest one scrolls (see .par-col in index.css):
// each column's height goes into --colh, so a column taller than the screen pins by its bottom.
function useColumnHeights(deskRef, passage) {
  useEffect(() => {
    const cols = [...(deskRef.current?.querySelectorAll('.par-col') ?? [])];
    const ro = new ResizeObserver((entries) => {
      for (const e of entries) e.target.style.setProperty('--colh', `${e.target.offsetHeight}px`);
    });
    cols.forEach((c) => ro.observe(c));
    return () => ro.disconnect();
  }, [deskRef, passage]);
}

// After you click a word, a column whose matching words are all off screen gets a small
// "Match above / below" tag; clicking it scrolls the match into view.
function useOffscreenMatches(deskRef, pin) {
  const [jumps, setJumps] = useState({});
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      const desk = deskRef.current;
      const out = {};
      if (desk?.querySelector('.pinned')) {
        const top = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) || 0)
          + (parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--phead')) || 0);
        for (const col of desk.querySelectorAll('.par-col')) {
          const hits = [...col.querySelectorAll('.lit')];
          if (!hits.length) continue;
          const head = col.querySelector('.par-col-head')?.getBoundingClientRect().bottom ?? top;
          const floor = Math.max(top, head);
          if (hits.some((el) => { const r = el.getBoundingClientRect(); return r.bottom > floor && r.top < innerHeight; })) continue;
          const first = hits[0];
          out[col.dataset.g] = { dir: first.getBoundingClientRect().top < floor ? 'up' : 'down', el: first };
        }
      }
      setJumps((prev) => (JSON.stringify(Object.entries(prev).map(([k, v]) => [k, v.dir])) === JSON.stringify(Object.entries(out).map(([k, v]) => [k, v.dir])) ? prev : out));
    };
    const soon = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    addEventListener('scroll', soon, { passive: true });
    addEventListener('resize', soon);
    return () => { removeEventListener('scroll', soon); removeEventListener('resize', soon); cancelAnimationFrame(raf); };
  }, [deskRef, pin]);
  return jumps;
}
