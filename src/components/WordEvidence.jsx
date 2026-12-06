import { studyUrl, wordUrl } from '../lib/reference.js';
import { msSlug } from '../data/manuscripts.js';
import { openWithRendering } from './WordStudy.jsx';
import { useState } from 'react';
import ManuscriptLine from './ManuscriptLine.jsx';
import { msTip } from '../lib/greekTips.js';
import { useJson } from '../hooks/useData.js';
import { pronounce, SYSTEMS } from '../lib/pronounce.js';
import { choiceFor } from '../data/choices.js';
import {
  BAND_COLOR, EDITION_GROUPS, STATUS, asMajuscule, band, editionSummary, statusFor, transliterate,
} from '../lib/evidence.js';

const CLASS_LABEL = {
  1: 'Manuscripts',
  2: 'Amulets and other fragments',
  3: 'Quotations in early writers',
};

// A Strong's number's page in the Bible Hub Greek lexicon (definition, uses, and audio).
const strongsUrl = (s) => { const n = String(s ?? '').replace(/\D/g, ''); return n ? `https://biblehub.com/greek/${Number(n)}.htm` : null; };

// Everything known about one Greek word: score, editions, and each witness's reading.
export default function WordEvidence({ verse, word, catalog, place, pron = 'modern', setPron }) {
  const score = word.c;
  const b = band(score);
  const english = word.e === '-' || word.e === 'vvv' ? '(not translated)'
    : word.e === '. . .' ? '(part of the phrase)' : word.e.replace(/[[\]{}]/g, '');

  // Witnesses that cover this spot come first (oldest first); the rest fold away.
  const byDate = [...catalog.witnesses].sort((a, b) => a.mid - b.mid);
  const present = byDate.filter((w) => w.id in verse.wd);
  const covered = present.filter((w) => statusFor(word, w.id).st !== 'lacuna');
  const lost = present.filter((w) => statusFor(word, w.id).st === 'lacuna');

  return (
    <section className="gw">
      <div className="gl">
        <span className="g" lang="grc" data-tip={`${word.l ?? word.g} · BSB “${english}”`}>{word.g}</span>
        <span className="score" style={{ color: b === 'likely' ? 'var(--ink)' : BAND_COLOR[b] }}>
          {score ?? '—'}{score != null && <small> / 100</small>}
        </span>
      </div>
      <p className="say-line">
        <span className="say" title="How to say it"><b>{pronounce(word.g, pron)}</b></span>
        {setPron && (
          <span className="say-sys" role="group" aria-label="Pronunciation">
            {SYSTEMS.map((s) => (
              <button key={s.id} type="button" aria-pressed={pron === s.id} title={s.about} onClick={() => setPron(s.id)}>{s.label}</button>
            ))}
          </span>
        )}
      </p>
      <p className="meta">
        {transliterate(word.g)}
        {word.l && <> · from <span lang="grc">{word.l}</span></>}
        {' '}· {strongsUrl(word.s)
          ? <a href={strongsUrl(word.s)} target="_blank" rel="noopener" title="Open this word in the Bible Hub Greek lexicon (new tab)">Strong’s {word.s} ↗</a>
          : <>Strong’s {word.s}</>} · <a href={wordUrl(word.s)} title="Every place this word appears, and how the BSB translates it">Word study</a> · BSB “{english}”
        <br />
        {word.n} early witness{word.n === 1 ? '' : 'es'} preserve this spot
      </p>
      <Variation covered={covered} word={word} />
      {covered.length > 0 && !covered.some(isPapyrus) && (() => {
        const first = [...covered].sort((a, z) => a.lo - z.lo)[0];
        return <p className="no-pap">No papyrus survives for this spot. The evidence here starts with {first.name} ({first.sig}), {first.date}.</p>;
      })()}
      <Translation word={word} english={english} choice={place ? choiceFor(word, place.slug, place.chapter, verse.v) : null} />
      <div className="meter" aria-hidden="true"><i style={{ width: `${score ?? 0}%`, background: BAND_COLOR[b] }} /></div>

      <EditionChips ed={word.ed} />

      {[1, 2, 3].map((cls) => {
        const list = covered.filter((w) => w.cls === cls);
        if (!list.length) return null;
        return (
          <div key={cls}>
            <h4 className="msgroup">{CLASS_LABEL[cls]}{cls > 1 && <span> · count half</span>}</h4>
            <ul className="ms">
              {list.map((w) => <WitnessRow key={w.id} w={w} r={statusFor(word, w.id)} verse={verse} />)}
            </ul>
          </div>
        );
      })}
      {lost.length > 0 && (
        <p className="lostnote">Damaged or missing at this word: {lost.map((w) => w.sig).join(', ')}</p>
      )}
    </section>
  );
}

// The papyri: the oldest surviving copies, mostly fragments.
const isPapyrus = (w) => /^Papyrus/.test(w.kind ?? '');

function WitnessRow({ w, r, verse }) {
  const s = STATUS[r.st];
  const tokens = verse.wd[w.id];
  const notes = verse.notes?.[w.id] ?? [];
  return (
    <li>
      <div className="mh">
        <b>{w.sig}</b>
        {isPapyrus(w) && <span className="ptag" title="Copied on papyrus: among the oldest surviving copies">papyrus</span>}
        <WitnessName w={w} />
        <span className="d">{w.date}</span>
        <span className={`st ${s.tone}`}>
          {s.label}
          {r.r && r.st !== 'same' && <> <GkWord text={asMajuscule(r.r)} /></>}
        </span>
      </div>
      {r.st === 'replaced' && r.r && <VariantMeaning reading={r.r} />}
      {tokens && <ManuscriptLine tokens={tokens} hit={r.t} missing={r.st === 'omit'} />}
      {tokens === null && <p className="note">This manuscript doesn’t contain this verse.</p>}
      {notes.map((n, i) => (
        <p className="note" key={i}>
          {n.add != null
            ? <>Extra words in this verse: <GkWords text={n.add} /></>
            : <>A later corrector changed {n.o ? <GkWords text={n.o} /> : '(nothing)'} to <GkWords text={n.c} /></>}
        </p>
      ))}
      {w.link && <a className="lk" href={w.link} target="_blank" rel="noopener">Images and transcription ↗</a>}
    </li>
  );
}

// The four printed editions, in their two traditions, with tap-to-explain.
function EditionChips({ ed }) {
  const [open, setOpen] = useState(null);
  const summary = editionSummary(ed);
  const all = EDITION_GROUPS.flatMap((g) => g.items);
  const info = all.find((x) => x.id === open);
  return (
    <div className="eds">
      <h4 className="msgroup">Printed Greek editions</h4>
      {summary && <p className="ed-sum">{summary}</p>}
      {EDITION_GROUPS.map((g) => (
        <div className="ed-row" key={g.key}>
          <span className="ed-label">{g.label}</span>
          {g.items.map((e) => (
            <button
              type="button"
              key={e.id}
              className={`ed ${ed[e.id] ? 'y' : 'n'}${open === e.id ? ' open' : ''}`}
              aria-expanded={open === e.id}
              onClick={() => setOpen(open === e.id ? null : e.id)}
            >
              {ed[e.id] ? '✓' : '✗'} {e.short}
            </button>
          ))}
        </div>
      ))}
      {info && <p className="ed-info"><b>{info.name}.</b> {info.about}</p>}
    </div>
  );
}

// Manuscript words with a hover tip for what each means.
function GkWords({ text }) {
  const lex = useJson('ms-words.json').data;
  return (
    <span lang="grc">
      {text.split(' ').map((t, i) => <span key={i}>{i > 0 && ' '}<span data-tip={msTip(lex, t)}>{t}</span></span>)}
    </span>
  );
}
function GkWord({ text }) {
  const lex = useJson('ms-words.json').data;
  return <span lang="grc" data-tip={msTip(lex, text)}>{text}</span>;
}

// What a manuscript's different word means: its dictionary form, the dictionary's gloss
// (STEPBible, Tyndale House), and how the BSB translates that same form elsewhere.
// Built by pipeline/variant_lexicon.py; about two thirds of readings are identified.
function VariantMeaning({ reading }) {
  const lex = useJson('variant-words.json');
  const hit = lex.data?.[reading];
  if (!hit) return null;
  const [lemma, english, gloss] = hit;
  const bsb = english && english.toLowerCase() !== gloss.toLowerCase() ? english : '';
  return (
    <p className="variant-meaning">
      Means <b>“{gloss || english}”</b>
      {' '}(<span lang="grc">{lemma}</span>{bsb && <>; elsewhere the BSB has “{bsb}”</>})
    </p>
  );
}

// How this word is put into English: the King James here, every way the BSB renders it across the
// New Testament, and, for words marked ◆, the choice a translator has to make.
function Translation({ word, english, choice }) {
  const { data: renderings } = useJson('renderings.json');
  const n = String(Number(String(word.s ?? '').replace(/\D/g, '')) || '');
  const all = renderings?.[n] ?? [];
  const total = all.reduce((t, [, c]) => t + c, 0);
  return (
    <div className="tr">
      {choice && (
        <div className="tr-choice">
          <span className="tr-tag">◆ Translation choice</span>
          <p className="tr-range">{choice.range}</p>
          <p className="tr-opts">Rendered as: {choice.options.map((o, i) => <span key={o}>{i > 0 && ' · '}<b>{o}</b></span>)}</p>
          <p className="tr-why">{choice.why}</p>
          <p className="tr-src">Sources: {choice.sources.join('; ')}</p>
        </div>
      )}
      <dl className="tr-here">
        <dt>BSB here</dt><dd>{english}</dd>
        <dt>KJV (1611)</dt><dd>{word.k ?? <span className="tr-none">no matching word (the KJV follows a later Greek text)</span>}</dd>
      </dl>
      {all.length > 1 && (
        <p className="tr-else">
          <span className="tr-k">The BSB elsewhere ({total}×):</span>{' '}
          {all.slice(0, 6).map(([e, c]) => (
            <a key={e} className="tr-chip" href={wordUrl(word.s)} onClick={() => openWithRendering(e)}
              title={`Every place the BSB translates this word “${e}”`}>{e} <small>{c}</small></a>
          ))}
        </p>
      )}
    </div>
  );
}

// The manuscript's name links to a readable write-up (Wikipedia: its history, where it's kept, why
// it matters). Wikipedia's search with go=Go opens the article when one exists, else the results.
// (Photos and transcription have their own link under each row.)
const ABOUT_TITLE = {
  Barn: 'Epistle of Barnabas', ClmP: 'Second Epistle of Clement', ClmR: 'First Epistle of Clement',
  ClmA: 'Clement of Alexandria', AthA: 'Athanasius of Alexandria', MrcA: 'Marcellus of Ancyra',
  TheA: 'Theophilus of Alexandria',
};
function aboutTitle(w) {
  if (ABOUT_TITLE[w.id]) return ABOUT_TITLE[w.id];
  const n = w.name.replace(/\s*\(.*\)$/, '').trim();
  if (/^(Papyrus|Uncial) \S+$/.test(n) || n.startsWith('Codex ')) return n;
  for (const [k, t] of [['Irenaeus', 'Irenaeus'], ['Melito', 'Melito of Sardis'], ['Origen', 'Origen'], ['Theonas', 'Theonas of Alexandria'], ['Dura', 'Dura-Europos church'], ['Chester Beatty', 'Chester Beatty Papyri'], ['Fayum', 'Fayum Fragment']]) {
    if (w.name.startsWith(k)) return t;
  }
  return null;
}
// The manuscript's name opens its profile in Origins.
export function WitnessName({ w }) {
  return <a className="ms-link" href={studyUrl('manuscripts', msSlug(w))} title={`About ${w.name}: date, what survives, where it is now`}>{w.name}</a>;
}
// Wikipedia, on the profile page.
export function WikiLink({ w }) {
  const t = aboutTitle(w);
  if (!t) return null;
  return <a href={`https://en.wikipedia.org/wiki/Special:Search?go=Go&search=${encodeURIComponent(t)}`} target="_blank" rel="noopener">About it on Wikipedia ↗</a>;
}

// What kind of difference the manuscripts show here, so a spelling wobble doesn't read like a missing word.
function Variation({ covered, word }) {
  if (!covered.length) return null;
  const n = { spelling: 0, order: 0, form: 0, replaced: 0, omit: 0 };
  for (const w of covered) { const st = statusFor(word, w.id).st; if (st in n) n[st]++; }
  const parts = [];
  if (n.omit) parts.push(`${n.omit} leave${n.omit === 1 ? 's' : ''} it out`);
  if (n.replaced) parts.push(`${n.replaced} ha${n.replaced === 1 ? 's' : 've'} a different word`);
  if (n.form) parts.push(`${n.form} use${n.form === 1 ? 's' : ''} another form of it`);
  if (n.spelling) parts.push(`${n.spelling} spell${n.spelling === 1 ? 's' : ''} it differently`);
  if (n.order) parts.push(`${n.order} put${n.order === 1 ? 's' : ''} it in another order`);
  const kind = n.omit || n.replaced ? ['major', 'A different word, or none, in some copies'] : n.form ? ['form', 'Another form in some copies'] : n.spelling || n.order ? ['minor', 'Only spelling or word order differs'] : ['none', 'No variation'];
  return (
    <p className={`variation v-${kind[0]}`}>
      <b>{kind[1]}.</b>{' '}
      {parts.length ? <>Of the copies that preserve it, {parts.join(', ')}.</> : <>Every copy that preserves it has the same word.</>}
    </p>
  );
}
