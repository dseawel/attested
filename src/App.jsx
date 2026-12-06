import { useCallback, useEffect, useMemo, useRef, useState, useLayoutEffect } from 'react';
import TopBar from './components/TopBar.jsx';
import FloatHow from './components/FloatHow.jsx';
import TextBar from './components/TextBar.jsx';
import Books from './components/Books.jsx';
import { findMs } from './data/manuscripts.js';
import { JESUS } from './data/jesus.js';
import StudyNav from './components/StudyNav.jsx';
import { STUDY_TITLES } from './data/study.js';
import { accountById } from './data/accounts.js';
import WriterProfile from './components/WriterProfile.jsx';
import QSource from './components/QSource.jsx';
import { THREADS } from './data/threads.js';
import { CONTRADICTIONS } from './data/contradictions.js';
import { ADDITIONS } from './data/additions.js';
import { PROPHECIES } from './data/prophecies.js';
import { originsLinks } from './lib/originsLinks.js';
import Priority from './components/Priority.jsx';
import { orderById } from './data/gospels.js';
import GpPage from './components/GpPage.jsx';
import TourCard from './components/TourCard.jsx';
import TipLayer from './components/TipLayer.jsx';
import IlinToggle from './components/IlinToggle.jsx';
import { titleTip } from './lib/greekTips.js';
import WordStudy from './components/WordStudy.jsx';
import { tourById } from './data/tours.js';
import { neighbor } from './data/order.js';
import ParallelsBar from './components/ParallelsBar.jsx';
import Parallels, { takeToBooks } from './components/Parallels.jsx';
import Reader from './components/Reader.jsx';
import Pager from './components/Pager.jsx';
import HeadMark from './components/HeadMark.jsx';
import BookName from './components/BookName.jsx';
import Narrator from './components/Narrator.jsx';
import ToTop from './components/ToTop.jsx';
import InstallHint from './components/InstallHint.jsx';
import ShareButton, { Toaster } from './components/ShareButton.jsx';
import { quote, share, shareUrl, verseText } from './lib/share.js';
import { useMedia } from './hooks/useMedia.js';
import { useScrolledPast, useHasBeen, useSteadyHeader } from './hooks/useScrolledPast.js';
import EvidencePanel from './components/EvidencePanel.jsx';
import ConfidenceStrip, { ChapterStats } from './components/ConfidenceStrip.jsx';
import { stripStats } from './lib/chapterStats.js';
import { readingVerse } from './lib/readingVerse.js';
import Timeline from './components/Timeline.jsx';
import ExplainerDialog from './components/ExplainerDialog.jsx';
import { useHashRoute, lastPlace, closeExplainer } from './hooks/useHashRoute.js';
import { useCatalog, useChapter, prefetchChapter, useParallelIndex, useJson } from './hooks/useData.js';
import { usePrefs } from './hooks/usePrefs.js';
import { refLabel, aboutUrl, refToUrl } from './lib/reference.js';
import { passagesFor } from './lib/parallels.js';
import { AUDIO, bookBySlug, chapterLabel, fullName, greekName, verseLabel } from './data/books.js';
import { setPronunciation } from './lib/pronounce.js';

const isPhone = () => matchMedia('(max-width: 980px)').matches;

// Where you are, coarsely: a chapter, a Gospel passage, an Origins section or item.
function placeOf(r) {
  const tool = r.tool ?? 'text';
  if (tool === 'text') return `${r.book?.slug}:${r.chapter}`;
  if (tool === 'parallels') return `${r.passage}:${r.profile ?? ''}:${r.q ?? ''}:${r.first ?? ''}`;
  return `${r.section ?? ''}:${r.item ?? ''}`;
}

export default function App() {
  const [route, go] = useHashRoute();
  const [prefs, setPrefs] = usePrefs();
  const allWitnesses = useCatalog();
  const { book, chapter: chNum } = route;
  // The witnesses for this book: the catalog covers the whole New Testament.
  const catalog = useMemo(() => {
    if (!allWitnesses.data) return allWitnesses;
    const slug = route.tool === 'parallels' ? 'mark' : (book?.slug ?? 'mark');
    return { ...allWitnesses, data: { ...allWitnesses.data, witnesses: allWitnesses.data.witnesses.filter((w) => !w.books || w.books.includes(slug)) } };
  }, [allWitnesses, book?.slug, route.tool]);
  const isText = route.tool === 'text' || (!route.tool && !!route.book);
  const isStudy = route.tool === 'study';
  const isPar = route.tool === 'parallels';
  // Gospel Parallels lays two or three Gospels side by side, so it needs a wide screen:
  // a tablet, a computer, or a large phone turned sideways.
  setPronunciation(prefs.pron); // tooltips and the evidence panel spell Greek out this way
  const wide = useMedia('(min-width: 700px)');
  // Once you scroll, the tool bar folds to one line of small text (its chevron opens it again).
  // Same thresholds as each tool's own header, so the two fold together.
  const scrolledText = useScrolledPast(90);
  const scrolledPar = useScrolledPast(120);
  const barScrolled = isText ? scrolledText : scrolledPar;
  const [barOpen, setBarOpen] = useState(false);
  useEffect(() => { if (!barScrolled) setBarOpen(false); }, [barScrolled]);
  const barFolded = wide && barScrolled && !barOpen && !isStudy;
  // Clicking a value in the folded bar unfolds it and opens that control (its menu or picker).
  const [openTarget, setOpenTarget] = useState(null);
  const unfold = useCallback((target) => { setBarOpen(true); setOpenTarget(target ?? null); }, []);
  useEffect(() => {
    if (barFolded || !openTarget) return;
    const el = document.getElementById(openTarget);
    setOpenTarget(null);
    if (!el) return;
    el.focus();
    try { el.showPicker?.(); } catch { /* some browsers only open menus on a direct click */ }
  }, [barFolded, openTarget]);
  const chapter = useChapter(!isText ? null : book?.slug, chNum);
  const GP_OF = { mark: 'mk', matthew: 'mt', luke: 'lk' };
  const parIndex = useParallelIndex(route.tool === 'parallels' || (isText && !!GP_OF[book?.slug]));
  const writer = route.writer ?? prefs.pwriter ?? 'lk';
  const passageId = route.tool === 'parallels' ? (route.passage ?? defaultPassage(parIndex.data, writer)) : null;
  // Where the × on a Go deeper page returns: the passage you were reading.
  const gpBack = passageId ? { href: refToUrl({ tool: 'parallels', passage: passageId, writer }),
    label: parIndex.data?.passages.find((x) => x.n === passageId)?.title ?? 'the passage' } : null;
  const data = chapter.data;

  // selection: { vi, ci } (English phrase) | { vi, gi } (Greek word) | { omitted: verseNumber }
  const [selection, setSelection] = useState(null);
  // The audio reader (Bob Souer's BSB narration, every book).
  const [listening, setListening] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [seek, setSeek] = useState(null); // { v, n }: ask the player to start at verse v
  const [verseMenu, setVerseMenu] = useState(null); // { v, x, y }: the menu by a tapped verse number
  const hasAudio = isText && !!book && AUDIO.has(book.slug);
  // Leaving the New Testament tab stops the audio and closes the player; where it stopped is kept,
  // so Listen on the same chapter picks up there.
  const stoppedAt = useRef(null); // { slug, chapter, t }
  useEffect(() => {
    if (!isText && listening) { setListening(false); setPlaying(false); }
  }, [isText]); // eslint-disable-line react-hooks/exhaustive-deps
  const panelOpen = selection != null;

  // Guided tours (data/tours.js): the current stop, and the selection to open once its chapter loads.
  const [tour, setTour] = useState(null); // { id, i }
  const pendingStop = useRef(null);
  const stopSelection = useCallback((d, st) => {
    const vi = d.verses.findIndex((v) => v.v === st.v);
    if (vi < 0) return null;
    if (st.omitted) return { omitted: st.v };
    const chunks = d.verses[vi].chunks ?? [];
    // A word study opens a verse at a Greek word (gi); a tour stop at a BSB phrase (ci).
    const ci = st.gi != null ? Math.max(0, chunks.findIndex((c) => c.m === st.gi || c.g?.includes(st.gi))) : (st.ci ?? 0);
    if (prefs.lang === 'gr') return { vi, gi: st.gi ?? chunks[ci]?.m ?? 0 };
    return { vi, ci };
  }, [prefs.lang]);
  // Open a verse with one Greek word selected (from a word study).
  const openWord = useCallback((slug, c, v, gi) => {
    const st = { book: slug, c, v, gi };
    setTour(null);
    if (data && book?.slug === slug && chNum === c) setSelection(stopSelection(data, st));
    else pendingStop.current = st;
    go({ tool: 'text', book: bookBySlug(slug), chapter: c, from: v, to: v });
  }, [data, book, chNum, go, stopSelection]);
  const goStop = useCallback((id, i) => {
    const st = tourById(id)?.stops[i];
    if (!st) return;
    setTour({ id, i });
    const b = bookBySlug(st.book);
    if (data && book?.slug === st.book && chNum === st.c) setSelection(stopSelection(data, st));
    else pendingStop.current = st;
    go({ tool: 'text', book: b, chapter: st.c, from: st.v, to: st.to ?? st.v });
  }, [data, book, chNum, go, stopSelection]);

  // A new chapter starts as a plain reading page. Switching language keeps the evidence open:
  // the selected English phrase becomes its main Greek word, and a Greek word its English phrase.
  const seenData = useRef(data);
  useEffect(() => {
    const sameChapter = seenData.current === data;
    seenData.current = data;
    if (sameChapter && data) {
      setSelection((sel) => {
        if (!sel || sel.omitted || sel.quote) return sel;
        const v = data.verses[sel.vi];
        if (!v?.chunks) return null;
        if (prefs.lang === 'gr' && sel.ci != null) return { vi: sel.vi, gi: v.chunks[sel.ci]?.m ?? 0 };
        if (prefs.lang !== 'gr' && sel.gi != null) {
          const ci = v.chunks.findIndex((c) => c.m === sel.gi || c.g?.includes(sel.gi));
          return ci >= 0 ? { vi: sel.vi, ci } : null;
        }
        return sel;
      });
      return;
    }
    const st = pendingStop.current;
    if (st && data && book?.slug === st.book && data.chapter === st.c) {
      pendingStop.current = null;
      setSelection(stopSelection(data, st));
      return;
    }
    setSelection(null);
    if (!data || !book) return;
    if (chNum > 1) prefetchChapter(book.slug, chNum - 1);
    if (chNum < book.chapters) prefetchChapter(book.slug, chNum + 1);
  }, [data, prefs.lang]); // eslint-disable-line react-hooks/exhaustive-deps

  // A new chapter or passage starts at the top (verse 1), unless the link points at a verse.
  useEffect(() => {
    if (route.tool === 'parallels' && passageId && takeToBooks()) {
      // From the buttons under the columns: land on the new passage's columns, just under the pinned headers.
      window.scrollTo({ top: 0, behavior: 'instant' });
      requestAnimationFrame(() => requestAnimationFrame(() => {
        const el = [...document.querySelectorAll('.par-tabs, .desk')].find((e) => e.offsetParent);
        const head = document.querySelector('.par-head');
        if (!el) return;
        const top = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--top')) || 0;
        window.scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scrollY - top - 72), behavior: 'instant' });
        // The passage header shrinks once scrolled; then line the columns up right under it.
        setTimeout(() => {
          // (On short screens the passage header isn't pinned; then just clear the top bar.)
          const hb = head ? head.getBoundingClientRect().bottom : 0;
          const under = hb > 0 ? hb : top;
          window.scrollBy({ top: el.getBoundingClientRect().top - under - 10, behavior: 'instant' });
        }, 260);
      }));
      return;
    }
    if (!route.from && route.tool !== 'study') window.scrollTo({ top: 0, behavior: 'instant' }); // Study scrolls to its own sections
  }, [book?.slug, chNum, passageId, route.tool, !!route.books, route.word, route.profile, route.q, route.first]); // eslint-disable-line react-hooks/exhaustive-deps

  // A shared link can open one word's evidence: /mark/8/34?w=12. A link to a verse the BSB leaves out
  // (like John 5:4) opens what the manuscripts show there, since the text itself has nothing to read.
  const opened = useRef(false);
  const openedOmit = useRef(null);
  useEffect(() => {
    if (!data || !route.from) return;
    const vi = data.verses.findIndex((v) => v.v === route.from);
    if (vi < 0) return;
    const key = `${data.book}-${data.chapter}-${route.from}`;
    if (data.verses[vi].omitted && openedOmit.current !== key) { openedOmit.current = key; setSelection({ omitted: route.from }); return; }
    if (opened.current) return;
    opened.current = true;
    const q = new URLSearchParams(location.search);
    if (q.has('w')) setSelection({ vi, ci: Number(q.get('w')) });
    else if (q.has('g')) { setPrefs({ lang: 'gr' }); setSelection({ vi, gi: Number(q.get('g')) }); }
  }, [data, route.from]); // eslint-disable-line react-hooks/exhaustive-deps

  // Tapping a verse number opens a small menu: share the verse, or listen from there.
  useEffect(() => {
    if (!isText) return undefined;
    const onClick = (e) => {
      const vn = e.target.closest?.('.text .vn');
      if (!vn) { if (!e.target.closest?.('.verse-menu')) setVerseMenu(null); return; }
      const r = vn.getBoundingClientRect();
      setVerseMenu({ v: Number(vn.id.slice(1)), x: r.left, y: r.bottom, sy: scrollY });
    };
    // Scrolling away closes it (a nudge of a few pixels doesn't).
    const onScroll = () => setVerseMenu((m) => (m && Math.abs(scrollY - m.sy) > 40 ? null : m));
    document.addEventListener('click', onClick);
    addEventListener('scroll', onScroll, { passive: true });
    return () => { document.removeEventListener('click', onClick); removeEventListener('scroll', onScroll); };
  }, [isText]);

  // Old Testament quotations, for every chapter (one small file, loaded with the first chapter).
  const quotations = useJson(isText ? 'quotations.json' : null).data;
  const quotes = book && quotations ? quotations.quotes[`${book.slug}-${chNum}`] : null;

  const select = useCallback((s) => setSelection(s), []);
  const selectOmitted = useCallback((v) => setSelection({ omitted: v }), []);
  // Closing the evidence panel also ends a tour that is under way.
  const close = useCallback(() => { setSelection(null); setTour(null); }, []);

  // Phones: the evidence sheet rises over the lower part of the screen. Keep the tapped word in view above it.
  useEffect(() => {
    if (!selection || selection.vi == null || !matchMedia('(max-width: 760px)').matches) return undefined;
    const key = selection.gi != null ? `[data-gi="${selection.gi}"]` : selection.ci != null ? `[data-ci="${selection.ci}"]` : '';
    const t = setTimeout(() => {
      const el = document.querySelector(`.text [data-vi="${selection.vi}"]${key}`);
      const sheet = document.querySelector('.panel.open');
      if (!el || !sheet) return;
      const r = el.getBoundingClientRect();
      const head = [...document.querySelectorAll('header, .ch-head')].filter((e) => /sticky|fixed/.test(getComputedStyle(e).position))
        .reduce((m, e) => Math.max(m, e.getBoundingClientRect().bottom), 0);
      const bottom = sheet.getBoundingClientRect().top;
      if (r.top >= head + 8 && r.bottom <= bottom - 12) return;
      // Put it a third of the way down the space between the header and the sheet.
      scrollBy({ top: r.top - (head + (bottom - head) / 3), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }, 320);
    return () => clearTimeout(t);
  }, [selection]);

  // ← / → step through words once one is selected.
  useEffect(() => {
    const onKey = (e) => {
      if (!data || !selection || selection.omitted || selection.quote || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      if (e.target.closest?.('input, select, textarea')) return;
      const next = step(data, selection, e.key === 'ArrowRight' ? 1 : -1);
      if (!next) return;
      e.preventDefault();
      setSelection(next);
      const key = next.gi != null ? `[data-gi="${next.gi}"]` : `[data-ci="${next.ci}"]`;
      const el = document.querySelector(`[data-vi="${next.vi}"]${key}`);
      el?.focus({ preventScroll: true });
      el?.scrollIntoView({ block: 'nearest' });
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [data, selection]);

  // The chapter before or after this one, crossing books in the reader's chosen order.
  const chapterStep = (dir) => {
    if (!book) return null;
    const n = neighbor(book, chNum, dir, prefs.border);
    return n ? { label: chapterLabel(n.book, n.chapter), book: n.book, chapter: n.chapter, go: () => go({ tool: 'text', ...n }) } : null;
  };

  const title = route.about ? 'How it works · Attested'
    : route.books ? 'The New Testament, in canon or written order · Attested'
    : route.word ? `Word study: Strong’s G${route.word} · Attested`
    : isStudy ? `${route.section === 'side-by-side' && route.item && accountById(route.item) ? `${accountById(route.item).title}, side by side`
      : route.section === 'threads' && THREADS.find((t) => t.id === route.item) ? `${THREADS.find((t) => t.id === route.item).title} · Themes`
      : route.section === 'contradictions' && CONTRADICTIONS.find((t) => t.id === route.item) ? `${CONTRADICTIONS.find((t) => t.id === route.item).title} · Contradictions`
      : route.section === 'prophecy' && PROPHECIES.find((t) => t.id === route.item) ? `${PROPHECIES.find((t) => t.id === route.item).title} · Prophecy`
      : route.section === 'added' && ADDITIONS.find((t) => t.id === route.item) ? `${ADDITIONS.find((t) => t.id === route.item).title} · Added later`
      : route.section === 'jesus' && JESUS.find((t) => t.id === route.item) ? `${JESUS.find((t) => t.id === route.item).title} · Jesus`
      : route.section === 'manuscripts' && findMs(allWitnesses.data?.witnesses, route.item) ? `${findMs(allWitnesses.data.witnesses, route.item).name} · Manuscripts`
      : STUDY_TITLES[route.section] ?? 'Origins'} · Attested`
    : isText ? `${refLabel({ book, chapter: chNum })} (${fullName(book)}) · Attested`
    : isPar && route.q ? 'What about Q? · Gospel Parallels · Attested'
    : isPar && route.first ? 'Which Gospel came first? · Gospel Parallels · Attested'
    : route.profile ? `Author’s choices: the Gospel of ${{ mk: 'Mark', mt: 'Matthew', lk: 'Luke' }[route.profile]} · Gospel Parallels · Attested`
    : `${parIndex.data?.passages.find((p) => p.n === passageId)?.title ?? 'Gospel Parallels'} · Gospel Parallels · Attested`;
  const closeAbout = useCallback(() => closeExplainer(route.tool ?? 'text'), [route.tool]);
  useEffect(() => { document.title = title; }, [title]);

  // Jumping between tools (reader, Gospel Parallels, Origins) by a link in the page (not the header's tool
  // switcher, and not the browser's own back button): remember where you were, so the
  // place you land offers the way back. From the reader, that's the verse the link sat in (or the one you
  // were reading). Following the way back clears it, rather than offering a way forward again.
  const [cameFrom, setCameFrom] = useState(null);
  const here = useRef(null);
  const tappedVerse = useRef(null);
  const viaBack = useRef(false);
  const viaLink = useRef(false);
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.('a[href]');
      if (!a) return;
      viaLink.current = !a.closest('.toprow, .came-from');
      if (!isText) return;
      const vEl = a.closest('[data-v]');
      tappedVerse.current = vEl ? Number(vEl.getAttribute('data-v')) : readingVerse();
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [isText]);
  useEffect(() => {
    if (route.about) return; // How it works opens over the page: not a move
    const tool = route.tool ?? 'text';
    const prev = here.current;
    const place = placeOf(route);
    if (prev && prev.tool === tool && prev.place !== place) setCameFrom(null); // moved on: the way back no longer applies
    if (prev && prev.tool !== tool) {
      if (viaBack.current || !viaLink.current) setCameFrom(null);
      else if (prev.tool === 'text' && prev.book) {
        const v = tappedVerse.current;
        setCameFrom({ href: refToUrl({ tool: 'text', book: prev.book, chapter: prev.chapter, ...(v ? { from: v, to: v } : {}) }), label: `${chapterLabel(prev.book, prev.chapter)}${v ? `:${v}` : ''}` });
      } else setCameFrom({ href: prev.href, label: prev.label });
      viaBack.current = false;
      tappedVerse.current = null;
    }
    viaLink.current = false;
    here.current = { tool, place, href: refToUrl(route), label: title.replace(/ · Attested$/, '').replace(/ \(.*\)$/, ''), book: isText ? book : null, chapter: chNum };
  }, [route, title]); // eslint-disable-line react-hooks/exhaustive-deps

  if (catalog.error) return <Failure what="the manuscript list" />;

  return (
    <>
      <TopBar route={route} compact={barFolded}>
        {isStudy ? <StudyNav section={route.section} />
          : isText
          ? <TextBar route={route} go={go} order={prefs.border} folded={barFolded}
            interlinear={prefs.lang === 'gr' ? !!prefs.interlinear : null} setInterlinear={(interlinear) => setPrefs({ interlinear })} />
          : !wide ? null
          : <ParallelsBar route={route} go={go} prefs={prefs} setPrefs={setPrefs} index={parIndex.data} writer={writer} passageId={passageId}
            folded={barFolded} onUnfold={unfold} />}
      </TopBar>
      {isText && !route.books && !route.word && <FirstVisitHint />}
      <TipLayer />
      <FloatHow section={isPar ? 'parallels' : route.tool === 'study' ? 'study' : undefined} />
      {route.about && catalog.data && <ExplainerDialog catalog={catalog.data} book={book} anchor={route.anchor} onClose={closeAbout} />}
      {isText && route.word ? (
        <WordStudy n={route.word} onOpen={openWord}
          back={book ? { href: refToUrl({ tool: 'text', book, chapter: chNum }), label: chapterLabel(book, chNum) } : null} />
      ) : isText && route.books ? (
        <Books order={prefs.border} setOrder={(border) => setPrefs({ border })}
          back={book ? { href: refToUrl({ tool: 'text', book, chapter: chNum }), label: chapterLabel(book, chNum) } : null} />
      ) : isStudy ? (
        <Books order={prefs.border} setOrder={(border) => setPrefs({ border })} onTour={goStop}
          section={route.section} item={route.item} lang={prefs.lang} setLang={(l) => setPrefs({ lang: l })} />
      ) : isPar && route.q ? (
        <GpPage id="q-h" title="What about Q?" back={gpBack}
          share={{ title: 'What about Q? · Attested', text: 'Did Matthew and Luke share a lost source, or did Luke copy Matthew? The evidence for and against Q, measured in the Greek:', url: shareUrl({ tool: 'parallels', q: true }) }}>
          <QSource heading={false} />
        </GpPage>
      ) : isPar && route.first ? (
        <GpPage id="first-h" title="Which Gospel came first?" back={gpBack}
          share={{ title: 'Which Gospel came first? · Attested', text: 'Mark first, Matthew first or Luke first? The orders scholars have proposed for the first three Gospels, and why:', url: shareUrl({ tool: 'parallels', first: true }) }}>
          <Priority heading={false} current={prefs.porder}
            onTry={(porder) => {
              // Like the order selector: you author the Gospel written last in the new order.
              const last = orderById(porder).order.at(-1);
              setPrefs({ porder, pwriter: last });
              const here = parIndex.data?.passages.find((x) => x.n === passageId);
              go({ tool: 'parallels', passage: here?.refs[last] ? passageId : null, writer: last });
            }} />
        </GpPage>
      ) : isPar && route.profile ? (
        <WriterProfile writer={route.profile} index={parIndex.data}
          back={passageId ? { href: refToUrl({ tool: 'parallels', passage: passageId, writer }), label: parIndex.data?.passages.find((x) => x.n === passageId)?.title ?? 'the passage' } : null} />
      ) : isPar ? (
        !wide ? <NeedsWide go={go} /> : <main id="main" className="par-wrap">
          {parIndex.error && <Failure what="the list of parallels" />}
          {parIndex.data
            ? <Parallels key={`${passageId}-${writer}`} index={parIndex.data} passageId={passageId} writer={writer} prefs={prefs} setPrefs={setPrefs} go={go} />
            : !parIndex.error && <p className="loading">Loading parallels…</p>}
        </main>
      ) : (
        <main id="main"
          className={`wrap${panelOpen ? ' with-panel' : ''}`}
          onClick={(e) => {
            // On phones, tapping the text outside any word closes the sheet.
            if (panelOpen && isPhone() && !e.target.closest('.ch, .gk, .omitted, .panel')) close();
          }}
        >
          <div className="main-col">
            <ChapterHead book={book} chNum={chNum} data={data} catalog={catalog.data} prefs={prefs} setPrefs={setPrefs}
              listen={hasAudio ? { on: listening, playing, toggle: () => {
                if (!listening) {
                  // Start where they're reading. At the top of the chapter, pick up where the audio last stopped, or start.
                  const here = readingVerse();
                  const at = stoppedAt.current;
                  setSeek(here ? { v: here, n: Date.now() }
                    : at && at.slug === book.slug && at.chapter === chNum ? { t: at.t, n: Date.now() } : null);
                }
                setListening((l) => !l);
              } } : null}
              jump={<TextBar route={route} go={go} order={prefs.border} idPrefix="jump-" how={false} search={false} />} />
            {chapter.error && <Failure what={chapterLabel(book, chNum)} />}
            {!data && !chapter.error && <p className="loading">Loading {chapterLabel(book, chNum)}…</p>}
            <Pager
              prev={chapterStep(-1)}
              next={chapterStep(1)}
              keys={!selection}
            >
              {data && catalog.data && (
                <Reader
                  chapter={data}
                  slug={book.slug}
                  lang={prefs.lang}
                  interlinear={prefs.interlinear}
                  evidence
                  selection={selection}
                  onSelect={select}
                  onSelectOmitted={selectOmitted}
                  quotes={quotes}
                  marks={prefs.pdots === false ? (prefs.marks === false ? null : originsLinks(book.slug, chNum))
                    : withParallels(prefs.marks === false ? null : originsLinks(book.slug, chNum), parIndex.data, book.slug, chNum, orderById(prefs.porder)?.order)}
                  highlight={route.from ? { from: route.from, to: route.to } : null}
                />
              )}
            </Pager>
            <ChapterNav prev={chapterStep(-1)} next={chapterStep(1)} />
          </div>
          {data && catalog.data && (
            <EvidencePanel
              book={book}
              chapter={data}
              catalog={catalog.data}
              selection={selection}
              open={panelOpen}
              onClose={close}
              quotes={quotes}
              ot={quotations?.ot}
              top={tour && <TourCard key={`${tour.id}-${tour.i}`} tour={tour} onGo={(i) => goStop(tour.id, i)} onEnd={() => setTour(null)} />}
              pron={prefs.pron}
              setPron={(pron) => setPrefs({ pron, pronChosen: true })}
            />
          )}
        </main>
      )}
      {verseMenu && isText && data && (
        <VerseMenu
          at={verseMenu}
          book={book}
          chapter={chNum}
          verse={data.verses.find((v) => v.v === verseMenu.v)}
          canListen={hasAudio}
          onListen={() => { setListening(true); setSeek({ v: verseMenu.v, n: Date.now() }); setVerseMenu(null); }}
          onDone={() => setVerseMenu(null)}
        />
      )}
      {tour && isText && !route.books && !route.word && !panelOpen && (
        <TourCard tour={tour} compact onGo={(i) => goStop(tour.id, i)} onEnd={() => setTour(null)} />
      )}
      <Toaster />
      {cameFrom && !route.about && (
        <div className="came-from">
          <a className="cf-link" href={cameFrom.href} onClick={() => { viaBack.current = true; }}><span aria-hidden="true">←</span> Back to {cameFrom.label}</a>
          <button type="button" className="cf-x" aria-label="Dismiss" onClick={() => setCameFrom(null)}>×</button>
        </div>
      )}
      {isText && !route.books && !route.word && !tour && <ToTop />}
      <InstallHint chapterKey={isText && book ? `${book.slug} ${chNum}` : null} quiet={!!selection || listening || !!tour || !!route.about} />
      {listening && hasAudio && <Narrator book={book} chapter={chNum} go={go} seek={seek} onPlaying={setPlaying}
        onStop={(t) => { stoppedAt.current = { slug: book.slug, chapter: chNum, t }; }} onClose={() => { setListening(false); setPlaying(false); }} />}
    </>
  );
}

// Reading-first: the chapter title and a few quiet controls, pinned under the top bar.
// Once you scroll a little they shrink; the evidence key, strip and timeline below scroll away.
// The one line under the chapter's bar: how much is unanimous, and how early the copies begin.
// The reader's markers, plus one at the start of each passage Gospel Parallels covers in Matthew, Mark and
// Luke: which of the three Gospels have it, linking to it in Gospel Parallels from this Gospel's side.
const GP_WRITER = { mark: 'mk', matthew: 'mt', luke: 'lk' };
const GP_NAME = { mk: 'Mark', mt: 'Matthew', lk: 'Luke' };
function withParallels(marks, index, slug, chapter, order = ['mk', 'mt', 'lk']) {
  const g = GP_WRITER[slug];
  if (!g || !index) return marks;
  const out = new Map(marks ?? []);
  for (const p of index.passages) {
    const sp = p.span?.[g];
    if (!sp || sp[0] !== chapter) continue;
    const others = ['mk', 'mt', 'lk'].filter((x) => x !== g && p.span[x]);
    if (!others.length) continue;
    const mark = { kind: 'parallel', has: { mk: !!p.span.mk, mt: !!p.span.mt, lk: !!p.span.lk },
      label: `Also in ${others.map((x) => GP_NAME[x]).join(' and ')}: open “${p.title}” in Gospel Parallels`,
      // Opened from the side of the last Gospel to write it (in the chosen order), so the earlier ones show as its sources.
      href: refToUrl({ tool: 'parallels', passage: p.n, writer: [...(order ?? ['mk', 'mt', 'lk'])].reverse().find((x) => p.span[x]) ?? g }) };
    out.set(sp[1], [mark, ...(out.get(sp[1]) ?? []).filter((m) => m.kind !== 'parallel')]);
  }
  return out;
}

function ChapterSummary({ chapter, catalog }) {
  const s = stripStats(chapter, catalog);
  const ws = [...(catalog?.witnesses ?? [])].sort((a, b) => a.lo - b.lo);
  const earliest = ws.find((w) => w.cls === 1) ?? ws[0];
  return (
    <>
      {Math.round((100 * s.full) / (s.words || 1))}% of words read the same in every early copy
      {earliest && <> · earliest copy {earliest.date}</>}
    </>
  );
}

function ChapterHead({ book, chNum, data, catalog, prefs, setPrefs, jump, listen }) {
  const greek = prefs.lang === 'gr';
  // On phones the full header is tall. It scrolls away like the page, and turns into the pinned compact bar
  // only once just a bar's height of it is left on screen, so the space it keeps below it is already off
  // screen and nothing jumps or gapes. Wider screens shrink it in place after a short scroll.
  const phone = useMedia('(max-width: 760px)');
  const headRef = useRef(null);
  const [swap, setSwap] = useState(90);
  const compact = useScrolledPast(phone ? swap : 90, phone ? swap - 8 : 30);
  const settled = useHasBeen(compact);
  const barH = useRef(52);
  useLayoutEffect(() => {
    const el = headRef.current;
    if (!phone || !el) return;
    if (compact) { barH.current = el.offsetHeight; return; }
    const at = Math.max(90, Math.round(el.getBoundingClientRect().top + scrollY + el.offsetHeight - barH.current));
    if (at !== swap) setSwap(at);
  });
  useSteadyHeader(headRef, compact);
  // On phones the top bar (with the book, chapter and search) scrolls away; once it has,
  // a chevron in this pinned header opens those controls here.
  const [jumpOpen, setJumpOpen] = useState(false);
  useEffect(() => { setJumpOpen(false); }, [chNum, book.slug, compact]);
  return (
    <>
      <header className={`ch-head${compact ? ' compact' : ''}${settled ? ' settled' : ''}`} ref={headRef}>
        <div className="ch-title">
          <div className="head-left">
            <HeadMark />
            <h1 lang={greek ? 'grc' : undefined} className={greek ? 'gr-title' : undefined}>
              <span className="bk" data-tip={greek ? titleTip(book) : undefined}>{greek ? greekName(book) : <BookName book={book} />}</span>{greek && <span className="sr-only"> ({titleTip(book)})</span>}{book.chapters > 1 && <> <span className="cn">{chNum}</span></>}
            </h1>
            <button type="button" className={`jump-toggle${jumpOpen ? ' open' : ''}`} aria-expanded={jumpOpen} aria-controls="jump-panel"
              aria-label={jumpOpen ? 'Hide book and chapter' : 'Go to another chapter or verse'} onClick={() => setJumpOpen((o) => !o)}>
              <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
          <div className="reading-controls">
            <div className="seg" role="group" aria-label="Reading language">
              <button type="button" aria-pressed={prefs.lang === 'en'} onClick={() => setPrefs({ lang: 'en' })}>English</button>
              <button type="button" aria-pressed={prefs.lang === 'gr'} onClick={() => setPrefs({ lang: 'gr' })} lang="grc">Ἑλληνικά</button>
            </div>
            {listen && (
              <button type="button" className="pill listen" aria-pressed={listen.on} onClick={listen.toggle} title="Listen to this chapter, read by Bob Souer">
                <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                Listen
              </button>
            )}
            <ShareButton
              className="ch-share"
              label={`Share ${chapterLabel(book, chNum)}`}
              get={() => ({ title: `${chapterLabel(book, chNum)} · Attested`, text: greek ? `${chapterLabel(book, chNum)} in Greek, with the manuscript evidence behind every word:` : `${chapterLabel(book, chNum)} (BSB), with the manuscript evidence behind every word:`, url: shareUrl({ tool: 'text', book, chapter: chNum }) })}
            />
            {listen && (
              // Phones, once the header has shrunk: a round play/pause button in place of the BSB link.
              <button
                type="button"
                className="listen-icon"
                aria-label={listen.on && listen.playing ? 'Pause the audio' : 'Listen to this chapter'}
                onClick={() => (listen.on ? dispatchEvent(new Event('attested:playpause')) : listen.toggle())}
              >
                {listen.on && listen.playing
                  ? <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" /><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" /></svg>
                  : <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>}
              </button>
            )}
            {!greek && <a className="pill bsb" href={aboutUrl('bsb')} title="Berean Standard Bible: what it is and why Attested uses it" aria-label="BSB: about the Berean Standard Bible">BSB<span className="q-sm" aria-hidden="true">?</span></a>}
          </div>
        </div>
        {jumpOpen && <div id="jump-panel" className="jump-panel">{jump}</div>}
        {/* Phones: under the title (the tool bar's BSB spot is too tight there). */}
        {greek && <IlinToggle className="under-title" checked={prefs.interlinear} onChange={(interlinear) => setPrefs({ interlinear })} />}
      </header>
      {(
        <div id="evidence-tools" className="evidence-tools">
          {data && <ConfidenceStrip chapter={data} catalog={catalog} />}
          <div className="ev-sum">
            <span>{data && <ChapterSummary chapter={data} catalog={catalog} />}</span>
            <button type="button" className="ev-more" aria-label="More: this chapter’s numbers, timeline and what shows in the text" aria-expanded={!!prefs.details} aria-controls="ev-details" onClick={() => setPrefs({ details: !prefs.details })}>
              More
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </div>
          <div className="key ev-key" role="group" aria-label="Key to the underlines">
            <span><i className="sw b-likely" />70–89 likely</span>
            <span><i className="sw b-contested" />50–69 contested</span>
            <span><i className="sw b-doubtful" />under 50 doubtful</span>
            <span>no line: 90+</span>
            <span><i className="sw-tc">◆</i>translation choice</span>
            {/* These two are also switches: tick them off to hide them in the text. */}
            {['mark', 'matthew', 'luke'].includes(book.slug) && (
              <button type="button" className="lg-tog" aria-pressed={prefs.pdots !== false} onClick={() => setPrefs({ pdots: prefs.pdots === false })}
                title="Show or hide the dots at passages the other Gospels share">
                <i className="lg-box" aria-hidden="true" />
                <span className="par-mark" aria-hidden="true"><i className="pd-mk on" /><i className="pd-mt on" /><i className="pd-lk on" /></span>Parallels
              </button>
            )}
            <button type="button" className="lg-tog" aria-pressed={prefs.marks !== false} onClick={() => setPrefs({ marks: prefs.marks === false })}
              title="Show or hide the links to where Origins discusses a verse">
              <i className="lg-box" aria-hidden="true" />
              <span className="ol-mark lg-ol"><span aria-hidden="true">≠ ◇ ↺</span> Origins notes</span>
            </button>
          </div>
          {prefs.details && (
            <div id="ev-details" className="ev-details">
              <h3>This chapter</h3>
              {data && <ChapterStats chapter={data} catalog={catalog} />}
              <h3>Copies over time</h3>
              {catalog && <Timeline catalog={catalog} book={book} compact />}
            </div>
          )}
        </div>
      )}
    </>
  );
}


// The menu by a tapped verse number.
function VerseMenu({ at, book, chapter, verse, canListen, onListen, onDone }) {
  if (!verse) return null;
  const ref = verseLabel(book, chapter, verse.v);
  const doShare = () => {
    onDone();
    share({
      title: `${ref} · Attested`,
      text: verse.chunks ? `${ref} (BSB): ${quote(verseText(verse))}\nSee the manuscripts behind every word:` : `${ref}: a verse the earliest manuscripts don’t have. See the evidence:`,
      url: shareUrl({ tool: 'text', book, chapter, from: verse.v, to: verse.v }),
    });
  };
  const left = Math.min(Math.max(8, at.x - 8), innerWidth - 228);
  return (
    <div className="verse-menu" role="menu" style={{ left, top: at.y + 6 - (scrollY - at.sy) }}>
      <button type="button" role="menuitem" onClick={doShare}>
        <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" /></svg>
        Share {ref}
      </button>
      {canListen && verse.chunks && (
        <button type="button" role="menuitem" onClick={onListen}>
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" /></svg>
          Listen from here
        </button>
      )}
    </div>
  );
}

function NeedsWide({ go }) {
  return (
    <main id="main" className="needs-wide">
      {/* A phone turning from upright to sideways. */}
      <svg className="turn-phone" viewBox="0 0 96 96" width="88" height="88" aria-hidden="true">
        <path className="turn-arrow" d="M78 16a34 34 0 0 1 8 28" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <path className="turn-arrow" d="M81 38l5 7 6-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <g className="turn-body">
          <rect x="34" y="20" width="28" height="50" rx="5" fill="none" stroke="currentColor" strokeWidth="3.5" />
          <line x1="44" y1="62" x2="52" y2="62" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
      <h1>Gospel Parallels needs a wider screen</h1>
      <p>
        It lays Matthew, Mark and Luke side by side, so you can watch one writer copy from another.
        Open it on a computer or tablet, or turn a large phone sideways.
      </p>
      <p className="needs-wide-actions">
        <button type="button" className="btn" onClick={() => go({ tool: 'text', ...lastPlace('text'), from: null, to: null })}>Read the New Testament instead</button>
        <a href={aboutUrl('parallels')}>How Gospel Parallels works</a>
      </p>
    </main>
  );
}

// The previous/next chapter buttons at the end of the page (they cross into the next book).
function ChapterNav({ prev, next }) {
  return (
    <nav className="ch-nav" aria-label="Chapters">
      {prev ? <button type="button" aria-label={`Previous: ${prev.label}`} onClick={prev.go}>← <NavLabel {...prev} /></button> : <span />}
      {next ? <button type="button" aria-label={`Next: ${next.label}`} onClick={next.go}><NavLabel {...next} /> →</button> : <span />}
    </nav>
  );
}

function NavLabel({ book, chapter }) {
  return <span aria-hidden="true"><BookName book={book} />{book.chapters > 1 && ` ${chapter}`}</span>;
}

function FirstVisitHint() {
  const KEY = 'attested-hint-dismissed';
  const [show, setShow] = useState(() => { try { return !localStorage.getItem(KEY); } catch { return true; } });
  if (!show) return null;
  const dismiss = () => { setShow(false); try { localStorage.setItem(KEY, '1'); } catch { /* storage unavailable */ } };
  return (
    <aside className="hint-bar" aria-label="Tip">
      <span>
        Underlined words are where the ancient manuscripts disagree. Tap any word to see them.{' '}
        <a href={aboutUrl()} onClick={dismiss}>How it works</a>
      </span>
      <button type="button" aria-label="Dismiss" onClick={dismiss}>×</button>
    </aside>
  );
}

function Failure({ what }) {
  return <p className="failure">Couldn’t load {what}. Check your connection and reload the page.</p>;
}

// Opening Parallels without a passage starts at the Baptism of Jesus (passage 6),
// else the writer's first passage.
const HOME_PASSAGE = '6';
function defaultPassage(index, writer) {
  if (!index) return null;
  const ps = passagesFor(index, writer);
  return (ps.find((p) => p.n === HOME_PASSAGE) ?? ps[0])?.n ?? null;
}

// Move the selection one word (Greek) or phrase (English) forward or back, across verses.
function step(data, sel, dir) {
  const greek = sel.gi != null;
  const len = (v) => (v.omitted ? 0 : greek ? v.words.length : v.chunks.length);
  let vi = sel.vi;
  let i = (greek ? sel.gi : sel.ci) + dir;
  while (vi >= 0 && vi < data.verses.length) {
    if (i >= 0 && i < len(data.verses[vi])) return greek ? { vi, gi: i } : { vi, ci: i };
    vi += dir;
    if (vi < 0 || vi >= data.verses.length) return null;
    i = dir > 0 ? 0 : len(data.verses[vi]) - 1;
  }
  return null;
}
