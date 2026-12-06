import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { readingVerse, verseOnScreen } from '../lib/readingVerse.js';
import { useJson } from '../hooks/useData.js';
import { chapterLabel, verseLabel } from '../data/books.js';

const RATES = [1, 1.25, 1.5, 0.75];
const pad = (n) => String(n).padStart(2, '0');
const clock = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}` : '0:00');

// The audio reader: Bob Souer's public-domain BSB narration, with the verse (and, in English,
// the phrase) being read highlighted in the text, and the page following along.
// Timings come from pipeline/audio_align.py. Tapping a verse number jumps the audio there.
export default function Narrator({ book, chapter, go, seek, onClose, onPlaying, onStop }) {
  const audio = useRef(null);
  const timingsPath = `audio/${book.slug}-${pad(chapter)}.json`;
  const loaded = useJson(timingsPath);
  // Only this chapter's timings: never the previous chapter's while the new ones load.
  const timings = { data: loaded.path === timingsPath ? loaded.data : null };
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [rate, setRate] = useState(1);
  const [verse, setVerse] = useState(null);
  const autoplay = useRef(true); // opening the player starts it; finishing a chapter carries on
  const userScrolled = useRef(0);
  const src = `./audio/${book.slug}-${pad(chapter)}.mp3`;

  // Whether audio is actually coming out: a new src stops the old one without a pause event,
  // so this is kept by hand and checked when the chapter changes.
  const live = useRef(false);
  const show = (on) => { live.current = on; setPlaying(on); onPlaying?.(on); };

  // New chapter (by the arrows, the menus, a tour or the end of the last one): start it from the
  // top, playing if the old one was. A layout effect, so it runs before the old audio's events.
  useLayoutEffect(() => {
    const a = audio.current;
    a.playbackRate = rate;
    setTime(0);
    setVerse(null); // the intro ("Mark, chapter 6") plays before verse 1: show just the chapter until then
    if (autoplay.current || live.current) a.play().catch(() => show(false));
    else show(false);
    autoplay.current = false;
  }, [src]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => { audio.current.playbackRate = rate; }, [rate]);

  // Highlight what's being read, and follow it down the page.
  useEffect(() => {
    const v = timings.data?.v;
    if (!v) return undefined;
    let raf = 0;
    let lastVerse = null;
    let lastChunk = null;
    const tick = () => {
      const t = audio.current.currentTime;
      setTime(t);
      let lo = 0, hi = v.length - 1, k = -1;
      while (lo <= hi) { const mid = (lo + hi) >> 1; if (v[mid][1] <= t) { k = mid; lo = mid + 1; } else hi = mid - 1; }
      const cur = k >= 0 ? v[k] : null;
      // A verse can be split in pieces (a quotation set off mid-verse), so mark every piece.
      const vEls = cur ? [...document.querySelectorAll(`.text [data-v="${cur[0]}"]`)] : [];
      const vEl = vEls[0] ?? null;
      if (vEl !== lastVerse) {
        document.querySelectorAll('.text .speaking').forEach((el) => el.classList.remove('speaking'));
        vEls.forEach((el) => el.classList.add('speaking'));
        lastVerse = vEl;
        setVerse(cur?.[0] ?? null);
        if (vEl && Date.now() - userScrolled.current > 4000) {
          const r = vEl.getBoundingClientRect();
          const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) || 0;
          if (r.top < top + 90 || r.bottom > innerHeight - 110) vEl.scrollIntoView({ block: 'center', behavior: 'smooth' });
        }
      }
      let ci = -1;
      if (cur) cur[3].forEach((s, i) => { if (s != null && s <= t) ci = i; });
      const cEl = cur && ci >= 0 ? document.querySelector(`.text [data-v="${cur[0]}"] [data-ci="${ci}"]`) : null;
      if (cEl !== lastChunk) {
        lastChunk?.classList.remove('speaking-word');
        cEl?.classList.add('speaking-word');
        lastChunk = cEl;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      document.querySelectorAll('.text .speaking').forEach((el) => el.classList.remove('speaking'));
      lastChunk?.classList.remove('speaking-word');
    };
  }, [timings.data]);

  // Your own scrolling pauses the follow-along for a few seconds.
  useEffect(() => {
    const mark = () => { userScrolled.current = Date.now(); };
    addEventListener('wheel', mark, { passive: true });
    addEventListener('touchmove', mark, { passive: true });
    return () => { removeEventListener('wheel', mark); removeEventListener('touchmove', mark); };
  }, []);

  // "Listen from here" in the verse menu: start at that verse once its timings are in.
  // Or, reopening the player where it was stopped, at that moment.
  const sought = useRef(null);
  useEffect(() => {
    if (seek?.t != null) {
      if (sought.current === seek.n) return;
      sought.current = seek.n;
      audio.current.currentTime = seek.t;
      audio.current.play().catch(() => {});
      return;
    }
    const row = seek && timings.data?.v.find((x) => x[0] === seek.v);
    if (!row) return;
    audio.current.currentTime = row[1];
    audio.current.play().catch(() => {});
  }, [seek, timings.data]);

  // When the player goes away (closed, or the tab changed), say where it stopped.
  const stopRef = useRef(onStop);
  stopRef.current = onStop;
  useEffect(() => {
    const a = audio.current;
    return () => { a.pause(); stopRef.current?.(a.currentTime); };
  }, []);

  useEffect(() => {
    document.documentElement.classList.add('has-player');
    return () => document.documentElement.classList.remove('has-player');
  }, []);

  const toggleRef = useRef(null);
  // The header's play/pause button (phones) talks to the player through this event.
  useEffect(() => {
    const pp = () => toggleRef.current();
    addEventListener('attested:playpause', pp);
    return () => removeEventListener('attested:playpause', pp);
  }, []);

  // Lock-screen and headphone controls.
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    navigator.mediaSession.metadata = new MediaMetadata({ title: chapterLabel(book, chapter), artist: 'Bob Souer', album: 'Berean Standard Bible · Attested' });
    const a = audio.current;
    navigator.mediaSession.setActionHandler('play', () => a.play());
    navigator.mediaSession.setActionHandler('pause', () => a.pause());
    navigator.mediaSession.setActionHandler('seekbackward', () => { a.currentTime -= 10; });
    navigator.mediaSession.setActionHandler('seekforward', () => { a.currentTime += 10; });
    navigator.mediaSession.setActionHandler('previoustrack', chapter > 1 ? () => { autoplay.current = true; go({ tool: 'text', book, chapter: chapter - 1 }); } : null);
    navigator.mediaSession.setActionHandler('nexttrack', chapter < book.chapters ? () => { autoplay.current = true; go({ tool: 'text', book, chapter: chapter + 1 }); } : null);
  }, [book, chapter, go]);

  const ended = () => {
    if (chapter < book.chapters) { autoplay.current = true; go({ tool: 'text', book, chapter: chapter + 1 }); }
    else setPlaying(false);
  };
  // Resuming after scrolling away from the verse being read: start at the verse on screen instead.
  const resumeHere = () => {
    const here = readingVerse();
    if (!here || (verse != null && verseOnScreen(verse))) return;
    const row = timings.data?.v.find((x) => String(x[0]) === String(here));
    if (row) audio.current.currentTime = row[1];
  };
  toggleRef.current = () => toggle();
  const toggle = () => {
    if (audio.current.paused) { resumeHere(); audio.current.play(); } else audio.current.pause();
  };
  const skip = (s) => { audio.current.currentTime = Math.max(0, audio.current.currentTime + s); };
  const duration = timings.data?.d ?? audio.current?.duration;

  return (
    <div className="narrator" role="region" aria-label="Audio reader">
      <audio
        ref={audio}
        src={src}
        preload="metadata"
        onPlay={() => show(true)}
        onPause={() => { if (!audio.current.ended || chapter >= book.chapters) show(false); }}
        onEnded={ended}
      />
      <div className="nar-controls">
        <button type="button" className="nar-btn" onClick={() => skip(-10)} aria-label="Back 10 seconds" title="Back 10 seconds">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><text x="12" y="15.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="currentColor">10</text></svg>
        </button>
        <button type="button" className="nar-play" onClick={toggle} aria-label={playing ? 'Pause' : 'Play'}>
          {playing
            ? <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>
            : <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>}
        </button>
        <button type="button" className="nar-btn" onClick={() => skip(10)} aria-label="Forward 10 seconds" title="Forward 10 seconds">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M20 12a8 8 0 1 1-2.4-5.7M20 4v4h-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /><text x="12" y="15.5" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="currentColor">10</text></svg>
        </button>
      </div>
      <div className="nar-mid">
        <div className="nar-now">
          <b>{verse ? verseLabel(book, chapter, verse) : chapterLabel(book, chapter)}</b>
          <span className="nar-credit">Read by Bob Souer</span>
        </div>
        <input
          className="nar-seek"
          type="range"
          min="0"
          max={duration || 0}
          step="0.1"
          value={time}
          onChange={(e) => { audio.current.currentTime = Number(e.target.value); }}
          aria-label="Position"
          aria-valuetext={`${clock(time)} of ${clock(duration)}`}
          style={{ '--p': duration ? `${(time / duration) * 100}%` : '0%' }}
        />
      </div>
      <span className="nar-time" aria-hidden="true">{clock(time)}</span>
      <button type="button" className="nar-btn nar-rate" onClick={() => setRate(RATES[(RATES.indexOf(rate) + 1) % RATES.length])} aria-label={`Speed ${rate}×`} title="Speed">
        {rate}×
      </button>
      <button type="button" className="nar-btn" onClick={onClose} aria-label="Close the audio reader" title="Close">
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>
    </div>
  );
}
