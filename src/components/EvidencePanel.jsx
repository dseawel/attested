import { useEffect, useRef, useState } from 'react';
import WordEvidence, { WitnessName } from './WordEvidence.jsx';
import ManuscriptLine from './ManuscriptLine.jsx';
import { chunkWords } from '../lib/evidence.js';
import { notesFor } from '../data/scholarship.js';
import { verseLabel } from '../data/books.js';
import { useJson } from '../hooks/useData.js';
import { englishFor } from '../lib/evidence.js';

// The side panel (a bottom sheet on phones). Its header stays pinned while the evidence scrolls.
export default function EvidencePanel({ book, chapter, catalog, selection, open, onClose, quotes, ot, top = null, pron = 'modern', setPron }) {
  const sheet = useSwipeDown(onClose);

  // Each time the panel opens, or shows a different word, it starts from the top.
  const bodyRef = useRef(null);
  const selKey = selection ? `${selection.quote ?? ''}-${selection.omitted ?? ''}-${selection.vi}-${selection.gi}-${selection.ci}` : '';
  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = 0; }, [selKey, open]);

  // Escape closes the panel anywhere on the page.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [onClose]);

  // A short dictionary meaning for each Greek word (STEPBible), loaded once a Greek word is chosen.
  const lexicon = useJson(selection?.gi != null ? 'lexicon.json' : null).data;

  let title = null, body = null;
  const quote = selection?.quote ? quotes?.find((q) => q.id === selection.quote) : null;
  // A selection from the previous chapter can arrive with the new one for a moment: skip it.
  const stale = selection && (selection.omitted ? !chapter.verses.some((x) => x.v === selection.omitted) : selection.vi != null && !chapter.verses[selection.vi]);
  if (stale) {
    // nothing to show yet
  } else if (quote) {
    title = { ref: `${verseLabel(book, chapter.chapter, quote.v)} · ${quote.kind === 'quote' ? 'Quotation' : 'Echo'}`, text: quote.refs.join(' + ') };
    body = <QuoteCard quote={quote} chapter={chapter} ot={ot ?? {}} />;
  } else if (selection?.omitted) {
    const v = chapter.verses.find((x) => x.v === selection.omitted);
    title = { ref: `${verseLabel(book, chapter.chapter, v.v)}`, text: 'Verse not in the BSB' };
    body = <OmittedVerse verse={v} catalog={catalog} />;
  } else if (selection?.gi != null) {
    const v = chapter.verses[selection.vi];
    const w = v.words[selection.gi];
    const meaning = lexicon?.[String(w.s).replace(/\D/g, '')];
    // When the BSB folds this word into a phrase, show the phrase it belongs to.
    const phrase = v.chunks.find((c) => c.m === selection.gi || c.g?.includes(selection.gi))?.t;
    title = { ref: `${verseLabel(book, chapter.chapter, v.v)} · Greek`, text: w.g, greek: true, bsb: englishFor(w) ?? phrase, meaning };
    body = (
      <>
        <WordEvidence key={`${selection.vi}-${selection.gi}`} verse={v} word={w} catalog={catalog} place={{ slug: book.slug, chapter: chapter.chapter }} pron={pron} setPron={setPron} />
        {notesFor(book.slug, chapter.chapter, v.v).map((n) => <GoDeeper key={n.title} note={n} />)}
      </>
    );
  } else if (selection) {
    const v = chapter.verses[selection.vi];
    const c = v.chunks[selection.ci];
    title = { ref: `${verseLabel(book, chapter.chapter, v.v)} · BSB`, text: c.t };
    body = (
      <>
        {chunkWords(c).map((gi) => (
          <WordEvidence key={`${selection.vi}-${gi}`} verse={v} word={v.words[gi]} catalog={catalog} place={{ slug: book.slug, chapter: chapter.chapter }} pron={pron} setPron={setPron} />
        ))}
        {notesFor(book.slug, chapter.chapter, v.v).map((n) => <GoDeeper key={n.title} note={n} />)}
      </>
    );
  }

  return (
    <aside className={`panel${open ? ' open' : ''}`} aria-label="Manuscript evidence" ref={sheet.ref}>
      <div className="panel-head" {...sheet.handlers}>
        <span className="grab" aria-hidden="true" />
        {title ? (
          <div className="panel-title">
            <span className="ref">{title.ref}</span>
            <span className="eng" lang={title.greek ? 'grc' : undefined}>{title.text}</span>
            {title.greek && (title.bsb || title.meaning) && (
              <span className="gloss-line">
                {title.bsb && <>BSB <b>“{title.bsb}”</b></>}
                {title.bsb && title.meaning && ' · '}
                {title.meaning && <>means <b>{title.meaning}</b></>}
              </span>
            )}
          </div>
        ) : (
          <div className="panel-title"><span className="ref">Evidence</span></div>
        )}
        <button type="button" className="close" aria-label="Close evidence panel" onClick={onClose}>×</button>
      </div>
      <div className="panel-body" aria-live="polite" ref={bodyRef}>
        {top}
        {body ?? <p className="hint">Select any word to see its Greek and what the earliest manuscripts say.</p>}
      </div>
    </aside>
  );
}

// An Old Testament quotation or echo: the NT words, the OT passage (BSB, from the Hebrew), and
// whether the wording follows the Greek OT. Sources are the BSB footnotes.
function QuoteCard({ quote, chapter, ot }) {
  const words = [];
  for (const v of chapter.verses) {
    const ranges = quote.span?.[v.v];
    if (!ranges || !v.chunks) continue;
    const inSpan = (g) => ranges.some(([a, b]) => g >= a && g <= b);
    for (const c of v.chunks) if (chunkWords(c).some(inSpan)) words.push(`${c.pre ?? ''}${c.t}${c.p ?? ''}`);
  }
  const passage = (ref) => (
    <section key={ref} className="qc-ot">
      <h4>{ref} <a href={otUrl(ref)} target="_blank" rel="noopener">Read in context ↗</a></h4>
      {ot[ref] && <Passage text={ot[ref]} />}
    </section>
  );
  return (
    <div className="qcard">
      {(quote.lxx || quote.dss || quote.blend) && (
        <p className="qc-tags">
          {quote.lxx && <span>Follows the Greek OT (LXX)</span>}
          {quote.dss && <span>Matches the Dead Sea Scrolls</span>}
          {quote.blend && <span>Two passages blended</span>}
        </p>
      )}
      {words.length > 0 && (
        <section className="qc-nt">
          <h4>The New Testament words</h4>
          <blockquote>{words.join(' ')}</blockquote>
        </section>
      )}
      {quote.refs.map(passage)}
      <div className="qc-notes">
        {quote.kind !== 'quote' && <p>Not a word-for-word quotation. The BSB points to this passage as the background the writer is echoing.</p>}
        {quote.lxx && <p>The wording matches the Septuagint (LXX), the Greek translation of the Hebrew scriptures that most early Christians read. The Old Testament text above is translated from the Hebrew, so where the two differ, that is often why.</p>}
        {quote.dss && <p>The wording matches a reading found in the Dead Sea Scrolls rather than the later standard Hebrew text.</p>}
        {quote.blend && <p>The writer joins these passages into a single quotation.</p>}
      </div>
      {quote.also?.length > 0 && (
        <details className="qc-also">
          <summary>See also {quote.also.join(', ')}</summary>
          {quote.also.map(passage)}
        </details>
      )}
      <p className="qc-src">Sources noted in the BSB footnotes. Old Testament text: BSB.</p>
    </div>
  );
}

// Long passages (an echo of a whole law code) start trimmed.
function Passage({ text }) {
  const [all, setAll] = useState(false);
  const long = text.length > 520;
  const cut = long && !all ? `${text.slice(0, text.lastIndexOf(' ', 480))}…` : text;
  return (
    <>
      <blockquote>{cut}</blockquote>
      {long && <button type="button" className="qc-more" onClick={() => setAll((a) => !a)}>{all ? 'Show less' : 'Show the whole passage'}</button>}
    </>
  );
}

function otUrl(ref) {
  const m = ref.match(/^(.+?) (\d+):/);
  const book = m[1] === 'Psalm' ? 'psalms' : m[1] === 'Song of Solomon' ? 'songs' : m[1].toLowerCase().replace(/ /g, '_');
  return `https://biblehub.com/bsb/${book}/${m[2]}.htm`;
}

function GoDeeper({ note }) {
  return (
    <section className="deeper">
      <h4>Go deeper: {note.title}</h4>
      <p>{note.body}</p>
      <ul>
        {note.links.map((l) => (
          <li key={l.label}>{l.url ? <a href={l.url} target="_blank" rel="noopener">{l.label} ↗</a> : l.label}</li>
        ))}
      </ul>
    </section>
  );
}

// Verses like Mark 7:16 that the BSB omits because the earliest manuscripts lack them.
function OmittedVerse({ verse, catalog }) {
  // An empty entry means that copy doesn't survive at this spot, so it's left out.
  const rows = [...catalog.witnesses].sort((a, b) => a.mid - b.mid).filter((w) => w.id in verse.wd && !(Array.isArray(verse.wd[w.id]) && !verse.wd[w.id].length));
  return (
    <div className="omitted-info">
      <p>The BSB leaves verse {verse.v} out because the oldest manuscripts don’t have it. Some copies from about 400 onward do. Here is what the early witnesses that cover this spot show.</p>
      <ul className="ms">
        {rows.map((w) => {
          const toks = verse.wd[w.id];
          return (
            <li key={w.id}>
              <div className="mh">
                <b>{w.sig}</b><WitnessName w={w} /><span className="d">{w.date}</span>
                <span className={`st ${toks ? 'agree' : 'differ'}`}>{toks ? 'Has this verse' : 'Doesn’t have it'}</span>
              </div>
              {toks && <ManuscriptLine tokens={toks} />}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

// Drag the sheet's header down to dismiss it (phones only; harmless elsewhere).
function useSwipeDown(onClose) {
  const ref = useRef(null);
  const start = useRef(null);
  const handlers = {
    onTouchStart: (e) => { start.current = e.touches[0].clientY; },
    onTouchMove: (e) => {
      if (start.current == null || !ref.current) return;
      const dy = Math.max(0, e.touches[0].clientY - start.current);
      ref.current.style.transform = `translateY(${dy}px)`;
      ref.current.style.transition = 'none';
    },
    onTouchEnd: (e) => {
      if (start.current == null || !ref.current) return;
      const dy = e.changedTouches[0].clientY - start.current;
      ref.current.style.transform = '';
      ref.current.style.transition = '';
      start.current = null;
      if (dy > 80) onClose();
    },
  };
  return { ref, handlers };
}
