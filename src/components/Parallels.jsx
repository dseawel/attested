import { useEffect, useMemo, useRef, useState } from 'react';
import { aboutUrl, gpFirstUrl } from '../lib/reference.js';
import { useScrolledPast, useHasBeen, usePublishHeight, useSteadyHeader } from '../hooks/useScrolledPast.js';
import Tooltip from './Tooltip.jsx';
import Pager from './Pager.jsx';
import HeadMark from './HeadMark.jsx';
import ShareButton from './ShareButton.jsx';
import { shareUrl } from '../lib/share.js';
import { useTooltip } from '../hooks/useTooltip.js';
import { usePassage, useJson } from '../hooks/useData.js';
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
        <BookBar list={list} writer={writer} sources={sourcesFor(order, writer)} current={passageId}
          go={(n) => go({ tool: 'parallels', passage: n, writer })} />
        <Summary result={result} writer={writer} sources={sources} allSources={allSources} meta={meta} order={order}
          more={!!prefs.gpmore} setMore={(m) => setPrefs({ gpmore: m })} />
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

// Under the whole-Gospel bar: one line, the key, and the rest (full numbers, what shared wording does and
// doesn't show, the credit) under More.
function Summary({ result, writer, sources, allSources, meta, order, more, setMore }) {
  const W = GOSPELS[writer];
  const credit = (
    <p className="gp-credit">Passage divisions after Burton H. Throckmorton Jr., <BookLink id="throckmorton">Gospel Parallels</BookLink> (Thomas Nelson, 1992) · <a href={aboutUrl('parallels')}>How it works</a></p>
  );
  const bar = (line) => (
    <div className="ev-sum">
      <span>{line}</span>
      <button type="button" className="ev-more" aria-label="More: this passage’s numbers, what they show, and sources" aria-expanded={more} aria-controls="gp-details" onClick={() => setMore(!more)}>
        More
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
    </div>
  );
  if (!allSources.length) {
    const first = order.order[0] === writer;
    return (
      <>
        {bar(first ? <>{W.name} wrote first in this order, so there’s nothing to compare.</> : <>{W.name} {meta.refs[writer]} is {W.name}’s own in this order.</>)}
        {more && (
          <div id="gp-details" className="ev-details">
            <p className="par-sum">
              {first
                ? <>In the order {order.label}, {W.name} wrote first, so it has no earlier Gospel to copy here. Choose a later Gospel to write, or another order.</>
                : <>None of {W.name}’s sources in this order has this passage.</>}
            </p>
            {credit}
          </div>
        )}
      </>
    );
  }
  if (!result) return null;
  const { stats } = result;
  const names = sources.map((s) => GOSPELS[s].name).join(' and ');
  return (
    <>
      {bar(sources.length ? <>{pct(stats.v, stats.total)}% shared word for word with {names}</> : <>All sources are switched off.</>)}
      {sources.length > 0 && (
        <div className="par-key">
          {sources.map((s) => (
            <span key={s}><i className="sw-copy" style={{ '--c': GOSPELS[s].color }} />with {GOSPELS[s].name}</span>
          ))}
          {sources.length > 1 && <span><i className="sw-both" style={{ '--c': GOSPELS[sources[0]].color, '--c2': GOSPELS[sources[1]].color }} />in both</span>}
          <span><i className="sw-adapt" />same word, changed form</span>
        </div>
      )}
      {more && (
        <div id="gp-details" className="ev-details">
          <h3>This passage</h3>
          <p className="par-sum">
            {W.name} {meta.refs[writer]} has <b>{stats.total}</b> Greek words.
            {sources.length ? <> <b>{stats.v}</b> ({pct(stats.v, stats.total)}%) are shared word for word with {names}, <b>{stats.e}</b> share a word in another form, and the rest are {W.name}’s own.</> : null}
          </p>
          {sources.length > 0 && (
            <>
              <h3>What it shows</h3>
              <p className="par-hyp">
                Shared wording shows these Gospels are related, not who copied whom. In the order you chose ({order.label}), that means {W.name} took it from {names}.{' '}
                <a href={gpFirstUrl()}>Which came first?</a>
              </p>
            </>
          )}
          {credit}
        </div>
      )}
    </>
  );
}

// Across the top: the whole Gospel you're writing, passage by passage in its own order, each as wide as its
// Greek, filled from the top with what it took from each source (word for word, then adapted) and gray for
// the writer's own. The current passage is marked; click any other to go there.
function BookBar({ list, writer, sources, current, go }) {
  const { data: sum } = useJson('parallels/summary.json');
  const [hv, setHv] = useState(null);
  if (!sum || !list.length) return null;
  const rows = list.map((p) => {
    const r = sum[p.n]?.[writer];
    const t = r?.t ?? 0;
    const have = sources.filter((s) => p.refs[s]);
    const c = have.length ? r?.[have.join('+')] ?? r?.[[...have].reverse().join('+')] : null;
    // Bands from the top: first source, second source, both, adapted; the rest is the writer's own.
    let parts = [];
    if (c && have.length === 1) parts = [[have[0], c[0]], ['e', c[3]]];
    else if (c) {
      const [a, b] = r[have.join('+')] ? have : [...have].reverse();
      parts = [[a, c[0]], [b, c[1]], ['both', c[2]], ['e', c[3]]];
    }
    const copied = parts.reduce((n, [k, x]) => n + (k === 'e' ? 0 : x), 0);
    return { p, t, parts, have, copied };
  });
  const cur = rows.find((r) => r.p.n === hv) ?? null;
  const fill = (k) => (k === 'both' ? `linear-gradient(to right, ${GOSPELS[sources[0]]?.color} 50%, ${GOSPELS[sources[1]]?.color} 50%)`
    : k === 'e' ? 'color-mix(in srgb, var(--ink) 22%, transparent)' : `color-mix(in srgb, ${GOSPELS[k].color} 85%, transparent)`);
  return (
    <div className="bookbar-wrap">
      <div className={`bookbar${hv ? ' hov' : ''}`} onMouseLeave={() => setHv(null)} role="navigation" aria-label={`Every passage of ${GOSPELS[writer].name}`}>
        {rows.map(({ p, t, parts }) => (
          <a key={p.n} href={`#${p.n}`} className={`bb-p${p.n === current ? ' cur' : ''}${hv === p.n ? ' on' : ''}`} style={{ flexGrow: t || 1 }}
            aria-label={`${p.refs[writer]} ${p.title}`} aria-current={p.n === current ? 'page' : undefined}
            onMouseEnter={() => setHv(p.n)} onFocus={() => setHv(p.n)} onClick={(e) => { e.preventDefault(); go(p.n); }}>
            {parts.map(([k, x]) => x > 0 && <i key={k} style={{ height: `${(100 * x) / (t || 1)}%`, background: fill(k) }} />)}
          </a>
        ))}
      </div>
      <p className="bookbar-note" aria-live="polite">
        {cur
          ? <><b>{cur.p.refs[writer]}</b> {cur.p.title}: {cur.have.length ? `${Math.round((100 * cur.copied) / (cur.t || 1))}% shared word for word with ${cur.have.map((s) => GOSPELS[s].name).join(' and ')}` : sources.length ? `only in ${GOSPELS[writer].name} among your sources` : 'no earlier Gospel in this order'}</>
          : null}
      </p>
    </div>
  );
}

// Down the right edge of your page, a map of the whole passage that stays in view as you read: one sliver
// per Greek word, colored by where it came from, each verse sized to its share of the page. A frame marks
// the part of the page on screen. Hover a verse to mark it in the text; click to go to it.
function SideStrip({ verses, map, box, hv, setHv }) {
  const [spans, setSpans] = useState([]); // each verse's place on the page, as a fraction of the page
  const [view, setView] = useState(null); // the part of the page on screen, as fractions
  const [short, setShort] = useState(false); // the whole page fits on screen: no map needed
  useEffect(() => {
    const el = box.current;
    if (!el) return undefined;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      const H = rect.height || 1;
      const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) || 0;
      setShort(H < (window.innerHeight - top) * 0.8);
      setSpans([...el.querySelectorAll('[data-vk]')].map((n) => {
        const r = n.getClientRects();
        return r.length ? { k: n.dataset.vk, y: (r[0].top - rect.top) / H, h: (r[r.length - 1].bottom - r[0].top) / H } : null;
      }).filter(Boolean));
    };
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) || 0;
      const a = Math.max(0, (top - rect.top) / rect.height);
      const b = Math.min(1, (window.innerHeight - rect.top) / rect.height);
      setView(b > a ? { a, b } : null);
    };
    measure(); onScroll();
    const ro = new ResizeObserver(() => { measure(); onScroll(); });
    ro.observe(el);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { ro.disconnect(); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); };
  }, [box, verses, map]);
  const look = (m) => {
    if (!m) return undefined;
    const c = GOSPELS[m.from?.[0]]?.color;
    if (m.from?.length > 1) return { background: `linear-gradient(to right, ${c} 50%, ${GOSPELS[m.from[1]].color} 50%)` };
    return { background: `color-mix(in srgb, ${c} ${m.cls === 'v' ? 80 : 32}%, transparent)` };
  };
  const go = (k) => box.current?.querySelector(`[data-vk="${k}"]`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  const pct = (x) => `${(x * 100).toFixed(3)}%`;
  if (short) return null;
  return (
    <div className="vstrip" aria-hidden="true">
      <div className={`vs-map${hv ? ' hov' : ''}`} onMouseLeave={() => setHv(null)}>
        {view && <span className="vs-view" style={{ top: pct(view.a), height: pct(view.b - view.a) }} />}
        {spans.map((s) => {
          const v = verses.find((x) => `${x.c}:${x.v}` === s.k);
          if (!v) return null;
          return (
            <div key={s.k} className={`vs-verse${hv === s.k ? ' on' : ''}`} style={{ top: pct(s.y), height: pct(s.h) }}
              onMouseEnter={() => setHv(s.k)} onClick={() => go(s.k)} title={`${s.k}: go to this verse`}>
              {v.words.map((w, gi) => <i key={gi} style={look(wordMatch(v, gi, map))} />)}
              {hv === s.k && <b className="vs-label">{s.k}</b>}
            </div>
          );
        })}
      </div>
    </div>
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
    if (m.cls === 'v') return isWriter ? `Shared word for word with ${from}${m.from.length > 1 ? ' (both have it)' : ''}` : 'Shared word for word with the writer';
    return isWriter ? `Same word as ${from}, in another form` : 'Shared with the writer, in another form';
  };

  const box = useRef(null);
  const [hv, setHv] = useState(null);
  return (
    <div className="par-text-wrap" ref={box}>
    {isWriter && <SideStrip verses={verses} map={map} box={box} hv={hv} setHv={setHv} />}
    <div className={`par-text${greek ? ' greek' : ''}`} lang={greek ? 'grc' : 'en'}>
      {verses.map((v) => (
        <span key={`${v.c}:${v.v}`} data-vk={isWriter ? `${v.c}:${v.v}` : undefined} className={isWriter && hv === `${v.c}:${v.v}` ? 'vs-hl' : undefined}>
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
