import PassageHistory from './PassageHistory.jsx';
import { useEffect, useMemo } from 'react';
import { band, chunkWords, gloss } from '../lib/evidence.js';
import { pronounce } from '../lib/pronounce.js';
import { choiceFor } from '../data/choices.js';
import Tooltip from './Tooltip.jsx';
import { useTooltip } from '../hooks/useTooltip.js';

// The chapter text. In English mode each BSB phrase is hoverable (shows its Greek) and selectable;
// in Greek mode each Greek word is (shows its English). Selecting opens the evidence panel.
export default function Reader({ chapter, slug, lang, interlinear, selection, onSelect, onSelectOmitted, highlight, evidence, quotes, marks }) {
  const tip = useTooltip();

  // Old Testament quotations (data/quotations.json): "verse:greekIndex" -> quotation.
  const quoteAt = useMemo(() => {
    const m = new Map();
    for (const q of quotes ?? []) {
      for (const [v, ranges] of Object.entries(q.span ?? {})) {
        for (const [a, b] of ranges) for (let g = a; g <= b; g++) m.set(`${v}:${g}`, q);
      }
    }
    return m;
  }, [quotes]);

  // Scroll a highlighted verse range into view when the route asks for one.
  useEffect(() => {
    if (!highlight?.from) return;
    document.getElementById(`v${highlight.from}`)?.scrollIntoView({ block: 'center', behavior: 'smooth' });
  }, [highlight?.from, highlight?.to, chapter.chapter]);

  // Group verses into paragraphs; a paragraph may open with a section heading.
  // Paragraph starts and section headings come with each chapter (from the Berean tables, public domain).
  const layout = chapter.layout ?? {};
  const paragraphs = [];
  let current = null;
  chapter.verses.forEach((v, vi) => {
    const l = layout[v.v] ?? {};
    // A passage Added later covers starts a new paragraph, so its history strip can sit right above it.
    const added = marks?.get(v.v)?.find((m) => m.kind === 'added');
    if (!current || l.p || l.h || added) { current = { heading: l.h, verses: [], added: added?.id }; paragraphs.push(current); }
    current.verses.push([v, vi]);
  });

  const inRange = (n) => highlight?.from && n >= highlight.from && n <= (highlight.to ?? highlight.from);
  const greek = lang === 'gr';
  // ◆ marks a word where the English takes a judgment call (see data/choices.js).
  const choice = (v, gi) => (slug ? choiceFor(v.words[gi], slug, chapter.chapter, v.v) : null);
  // A small ◆ after the word (which is also tinted purple; see .tcw in index.css).
  const mark = <sup className="tc" aria-label="translation choice" title="Translation choice: select the word to see it">◆</sup>;
  const cls = ['text', evidence ? 'shade-full' : 'shade-soft', greek && 'greek', greek && interlinear && 'interlinear']
    .filter(Boolean).join(' ');

  // One handler set for every selectable word, whatever the language.
  const wordProps = (vi, key, isOn, content) => ({
    tabIndex: 0,
    role: 'button',
    'aria-pressed': isOn,
    'data-vi': vi,
    [`data-${greek ? 'gi' : 'ci'}`]: key,
    onClick: () => { tip.hide(); onSelect(greek ? { vi, gi: key } : { vi, ci: key }); },
    onKeyDown: (e) => {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(greek ? { vi, gi: key } : { vi, ci: key }); }
    },
    onMouseEnter: (e) => tip.show(e.currentTarget, content),
    onMouseLeave: tip.hide,
  });

  // Each verse becomes a list of tokens (its number, then its phrases or words), each tagged with
  // the quotation it belongs to, so a quotation can be set off as its own block mid-paragraph.
  const verseTokens = (v, vi) => {
    const toks = [];
    if (v.omitted) {
      toks.push({ v: v.v, node: (
        <button key="om" type="button" lang="en" className={`omitted${selection?.omitted === v.v ? ' on' : ''}`} onClick={() => onSelectOmitted(v.v)}>
          [verse not in the BSB]
        </button>
      ) });
    } else if (greek) {
      v.words.forEach((w, gi) => {
        const on = selection?.vi === vi && selection?.gi === gi;
        toks.push({ v: v.v, q: quoteAt.get(`${v.v}:${gi}`), node: (
          <span key={gi}>
            {gi > 0 && ' '}
            <span className={`gk b-${band(w.c)}${on ? ' on' : ''}${choice(v, gi) ? ' tcw' : ''}`} {...wordProps(vi, gi, on, greekTip(w))}>
              <span className="gk-g">{w.g}</span>{choice(v, gi) && mark}
              {interlinear && <span className="gk-e" lang="en">{gloss(w.e)}</span>}
            </span>
          </span>
        ) });
      });
    } else {
      v.chunks.forEach((c, ci) => {
        const on = selection?.vi === vi && selection?.ci === ci;
        const q = chunkWords(c).map((gi) => quoteAt.get(`${v.v}:${gi}`)).find(Boolean);
        toks.push({ v: v.v, q, node: (
          <span key={ci}>
            {ci > 0 && ' '}
            {c.pre}
            <span className={`ch b-${band(v.words[c.m].c)}${on ? ' on' : ''}${chunkWords(c).some((gi) => choice(v, gi)) ? ' tcw' : ''}`} {...wordProps(vi, ci, on, englishTip(v, c))}>
              {c.t}{chunkWords(c).some((gi) => choice(v, gi)) && mark}
            </span>
            {c.p}
          </span>
        ) });
      });
    }
    // Allusions, and quotations whose exact words aren't marked, get a small source tag at the verse's end.
    const loose = (quotes ?? []).filter((q) => q.v === v.v && !q.span);
    const last = toks[toks.length - 1]?.q;
    loose.forEach((q) => toks.push({ v: v.v, q: last, node: (
      <button key={q.id} type="button" lang="en" className={`q-chip${selection?.quote === q.id ? ' on' : ''}`}
        onClick={() => onSelect({ quote: q.id })} title={q.kind === 'quote' ? 'Quotes the Old Testament' : 'Echoes the Old Testament'}>
        {q.kind === 'quote' ? '' : 'cf. '}{q.refs[0]}{q.refs.length > 1 ? ' +' : ''}
      </button>
    ) }));
    // Where Origins discusses this verse: small links at the verse's end (switchable in the key above the text).
    const ms = marks?.get(v.v);
    if (ms) {
      const lastQ = toks[toks.length - 1]?.q;
      ms.filter((m) => m.kind !== 'added' && m.kind !== 'parallel').forEach((m) => toks.push({ v: v.v, q: lastQ, node: (
        <a key={m.href} lang="en" className={`ol-mark ol-${m.kind}`} href={m.href}>
          <span aria-hidden="true">{{ added: '+', contradiction: '≠', theme: '◇', prophecy: '↺' }[m.kind]}</span>
          {m.kind === 'contradiction' ? <><span className="sr-only">Contradiction: </span>{m.label}</> : m.label}
        </a>
      ) }));
    }
    toks.unshift({ v: v.v, q: toks[0]?.q, node: <span key="vn" className="vn" id={`v${v.v}`}>{v.v}</span> });
    // Gospel Parallels has this passage: dots for Mark, Matthew and Luke, filled where each has it.
    const par = ms?.find((m) => m.kind === 'parallel');
    if (par) toks.unshift({ v: v.v, q: toks[0]?.q, node: (
      <a key="par" lang="en" className="par-mark" href={par.href} title={par.label} aria-label={par.label}>
        {['mk', 'mt', 'lk'].map((g) => <i key={g} className={`pd-${g}${par.has[g] ? ' on' : ''}`} />)}
      </a>
    ) });
    toks.push({ v: v.v, q: toks[toks.length - 1]?.q, node: <span key="sp">{' '}</span> });
    return toks;
  };

  // Group neighbouring tokens: by quotation (a block), then by verse (for highlights and narration).
  const runs = (toks) => {
    const out = [];
    for (const t of toks) {
      const r = out[out.length - 1];
      if (r && r.q === t.q) r.toks.push(t); else out.push({ q: t.q, toks: [t] });
    }
    return out;
  };
  const verses = (toks) => {
    const out = [];
    for (const t of toks) {
      const r = out[out.length - 1];
      if (r && r.v === t.v) r.nodes.push(t.node); else out.push({ v: t.v, nodes: [t.node] });
    }
    return out.map((r, i) => <span key={`${r.v}-${i}`} className={inRange(r.v) ? 'hl' : undefined} data-v={r.v}>{r.nodes}</span>);
  };
  const renderRun = (r, i) => {
    if (!r.q) return <span key={i}>{verses(r.toks)}</span>;
    const q = r.q;
    return (
      <span key={i} className={`qb${selection?.quote === q.id ? ' on' : ''}`}>
        <button type="button" lang="en" className="qb-src" onClick={() => onSelect({ quote: q.id })} aria-label={`${q.refs.join(' + ')}${q.lxx ? ' · Greek OT' : ''}: show the source of this quotation`}>
          {q.refs.join(' + ')}{q.lxx && <span className="qb-lxx"> · Greek OT</span>}
        </button>
        {verses(r.toks)}
      </span>
    );
  };

  return (
    <article className={cls} lang={greek ? 'grc' : 'en'} aria-label={`${chapter.book} chapter ${chapter.chapter}, ${greek ? 'Greek' : 'Berean Standard Bible'}`}>
      {paragraphs.map((p, pi) => (
        <section key={pi}>
          {p.heading && <h2 className="sect" lang="en">{p.heading}</h2>}
          {p.added && <PassageHistory id={p.added} />}
          <p>{runs(p.verses.flatMap(([v, vi]) => verseTokens(v, vi))).map(renderRun)}</p>
        </section>
      ))}
      <Tooltip state={tip.state} />
    </article>
  );
}

function englishTip(verse, chunk) {
  const ids = chunkWords(chunk).sort((a, b) => a - b);
  const score = verse.words[chunk.m].c;
  return (
    <>
      <div className="tip-g">{ids.map((i) => verse.words[i].g).join(' ')}</div>
      <div className="tip-m">{ids.map((i) => pronounce(verse.words[i].g)).join(' ')}</div>
      <div>Attestation <b>{score ?? '—'}</b>{score != null && ' / 100'} · select for manuscripts</div>
    </>
  );
}

function greekTip(word) {
  const e = gloss(word.e);
  return (
    <>
      <div className="tip-m">{pronounce(word.g)}{word.l && <> · <span lang="grc">{word.l}</span></>}</div>
      <div className="tip-e">{e === '·' ? '(not translated)' : e === '…' ? '(part of a phrase)' : `“${e}”`}</div>
      <div>Attestation <b>{word.c ?? '—'}</b>{word.c != null && ' / 100'} · select for manuscripts</div>
    </>
  );
}

