import { useEffect, useRef } from 'react';
import WordEvidence from './WordEvidence.jsx';
import ManuscriptLine from './ManuscriptLine.jsx';
import { chunkWords } from '../lib/evidence.js';
import { notesFor } from '../data/scholarship.js';
import { verseLabel } from '../data/books.js';
import ShareButton from './ShareButton.jsx';
import { shareUrl } from '../lib/share.js';

// The side panel (a bottom sheet on phones). Its header stays pinned while the evidence scrolls.
export default function EvidencePanel({ book, chapter, catalog, selection, open, onClose }) {
  const sheet = useSwipeDown(onClose);

  // Escape closes the panel anywhere on the page.
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [onClose]);

  let title = null, body = null, shareIt = null;
  if (selection?.omitted) {
    const v = chapter.verses.find((x) => x.v === selection.omitted);
    title = { ref: `${verseLabel(book, chapter.chapter, v.v)}`, text: 'Verse not in the BSB' };
    body = <OmittedVerse verse={v} catalog={catalog} />;
  } else if (selection?.gi != null) {
    const v = chapter.verses[selection.vi];
    const w = v.words[selection.gi];
    title = { ref: `${verseLabel(book, chapter.chapter, v.v)} · Greek`, text: w.g, greek: true };
    shareIt = { v: v.v, word: w.g, params: { g: selection.gi } };
    body = (
      <>
        <WordEvidence key={`${selection.vi}-${selection.gi}`} verse={v} word={w} catalog={catalog} />
        {notesFor(book.slug, chapter.chapter, v.v).map((n) => <GoDeeper key={n.title} note={n} />)}
      </>
    );
  } else if (selection) {
    const v = chapter.verses[selection.vi];
    const c = v.chunks[selection.ci];
    title = { ref: `${verseLabel(book, chapter.chapter, v.v)} · BSB`, text: c.t };
    shareIt = { v: v.v, word: `“${c.t}”`, params: { w: selection.ci } };
    body = (
      <>
        {chunkWords(c).map((gi) => (
          <WordEvidence key={`${selection.vi}-${gi}`} verse={v} word={v.words[gi]} catalog={catalog} />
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
          </div>
        ) : (
          <div className="panel-title"><span className="ref">Evidence</span></div>
        )}
        {shareIt && (
          <ShareButton
            className="panel-share"
            label="Share this evidence"
            get={() => ({
              title: `${verseLabel(book, chapter.chapter, shareIt.v)} · Attested`,
              text: `${shareIt.word} in ${verseLabel(book, chapter.chapter, shareIt.v)}: what do the earliest manuscripts say?`,
              url: shareUrl({ tool: 'text', book, chapter: chapter.chapter, from: shareIt.v, to: shareIt.v }, shareIt.params),
            })}
          />
        )}
        <button type="button" className="close" aria-label="Close evidence panel" onClick={onClose}>×</button>
      </div>
      <div className="panel-body" aria-live="polite">
        {body ?? <p className="hint">Select any word to see its Greek and what the earliest manuscripts say.</p>}
      </div>
    </aside>
  );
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
  const rows = [...catalog.witnesses].sort((a, b) => a.mid - b.mid).filter((w) => w.id in verse.wd);
  return (
    <div className="omitted-info">
      <p>The BSB leaves verse {verse.v} out because the oldest manuscripts don’t have it. Some copies from about 400 onward do. Here is what the early witnesses that cover this spot show.</p>
      <ul className="ms">
        {rows.map((w) => {
          const toks = verse.wd[w.id];
          return (
            <li key={w.id}>
              <div className="mh">
                <b>{w.sig}</b><span>{w.name}</span><span className="d">{w.date}</span>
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
