import { useEffect } from 'react';
import { band, chunkWords, gloss } from '../lib/evidence.js';
import { pronounce } from '../lib/pronounce.js';
import { choiceFor } from '../data/choices.js';
import Tooltip from './Tooltip.jsx';
import { useTooltip } from '../hooks/useTooltip.js';

// The chapter text. In English mode each BSB phrase is hoverable (shows its Greek) and selectable;
// in Greek mode each Greek word is (shows its English). Selecting opens the evidence panel.
export default function Reader({ chapter, slug, lang, interlinear, selection, onSelect, onSelectOmitted, highlight, evidence }) {
  const tip = useTooltip();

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
    if (!current || l.p || l.h) { current = { heading: l.h, verses: [] }; paragraphs.push(current); }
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

  return (
    <article className={cls} lang={greek ? 'grc' : 'en'} aria-label={`${chapter.book} chapter ${chapter.chapter}, ${greek ? 'Greek' : 'Berean Standard Bible'}`}>
      {paragraphs.map((p, pi) => (
        <section key={pi}>
          {p.heading && <h3 className="sect" lang="en">{p.heading}</h3>}
          <p>
            {p.verses.map(([v, vi]) => (
              <span key={v.v} className={inRange(v.v) ? 'hl' : undefined} data-v={v.v}>
                <span className="vn" id={`v${v.v}`}>{v.v}</span>
                {v.omitted ? (
                  <button
                    type="button"
                    lang="en"
                    className={`omitted${selection?.omitted === v.v ? ' on' : ''}`}
                    onClick={() => onSelectOmitted(v.v)}
                  >
                    [verse not in the BSB]
                  </button>
                ) : greek ? (
                  v.words.map((w, gi) => {
                    const on = selection?.vi === vi && selection?.gi === gi;
                    return (
                      <span key={gi}>
                        {gi > 0 && ' '}
                        <span className={`gk b-${band(w.c)}${on ? ' on' : ''}${choice(v, gi) ? ' tcw' : ''}`} {...wordProps(vi, gi, on, greekTip(w))}>
                          <span className="gk-g">{w.g}</span>{choice(v, gi) && mark}
                          {interlinear && <span className="gk-e" lang="en">{gloss(w.e)}</span>}
                        </span>
                      </span>
                    );
                  })
                ) : (
                  v.chunks.map((c, ci) => {
                    const on = selection?.vi === vi && selection?.ci === ci;
                    return (
                      <span key={ci}>
                        {ci > 0 && ' '}
                        {c.pre}
                        <span className={`ch b-${band(v.words[c.m].c)}${on ? ' on' : ''}${chunkWords(c).some((gi) => choice(v, gi)) ? ' tcw' : ''}`} {...wordProps(vi, ci, on, englishTip(v, c))}>
                          {c.t}{chunkWords(c).some((gi) => choice(v, gi)) && mark}
                        </span>
                        {c.p}
                      </span>
                    );
                  })
                )}{' '}
              </span>
            ))}
          </p>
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
      <div>Confidence <b>{score ?? '—'}</b>{score != null && ' / 100'} · select for manuscripts</div>
    </>
  );
}

function greekTip(word) {
  const e = gloss(word.e);
  return (
    <>
      <div className="tip-m">{pronounce(word.g)}{word.l && <> · <span lang="grc">{word.l}</span></>}</div>
      <div className="tip-e">{e === '·' ? '(not translated)' : e === '…' ? '(part of a phrase)' : `“${e}”`}</div>
      <div>Confidence <b>{word.c ?? '—'}</b>{word.c != null && ' / 100'} · select for manuscripts</div>
    </>
  );
}
