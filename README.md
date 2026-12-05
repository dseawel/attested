# Attested

Two tools for reading the New Testament against its evidence:

- **Text**: read the BSB and see the manuscript evidence beneath every word: the Greek behind it, a confidence score, and what each early manuscript actually says. Covers Mark.
- **Parallels**: sit at a Gospel writer's desk. Choose the Gospel you're writing (Matthew, Mark or Luke) and the order they were written in; your sources appear beside your text with every word you took from them highlighted, computed from the Greek. Covers 195 Synoptic passages.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # static site in dist/ (works from any folder)
```

## Addresses

On attested.study the app uses real paths: `/mark/1`, `/mark/1/2-4`, `/gp`, `/gp/11`, `/gp/11/luke`, `/how-it-works#bsb`. Anywhere without a server that sends every path to the app (a file, a preview, an artifact) it falls back to hash links (`#mark-1-2-4`, `#parallels-11-luke`, `#about-bsb`). `src/lib/reference.js` decides which (`PATH_MODE`) and converts both ways; `refToUrl()` and `aboutUrl()` give the right link for the current mode.

## How the code is organized

```
src/
  App.jsx                  page shell: routing, selection state, chapter header/nav
  hooks/
    useHashRoute.js        the URL hash is the source of truth (#mark-1-2-4, #about)
    useData.js             fetches + caches public/data/*.json
    useTooltip.js          hover tooltip state (mouse only)
    usePrefs.js            reading prefs: English/Greek, interlinear, Evidence (localStorage)
  lib/
    reference.js           parses "Mk 1:2-4", "1 cor 13"; hash <-> reference
    evidence.js            score bands, status labels, edition groups, transliteration
  data/
    books.js               the 27 books, aliases, which are available
    scholarship.js         dated, cited composition estimates; Go-deeper notes; reading list
    mark-layout.json       BSB section headings and paragraph starts
  components/
    TopBar.jsx             name, book/chapter selects, ReferenceSearch, How it works
    ReferenceSearch.jsx    the "Go to…" box with book suggestions
    Reader.jsx             the chapter text; each English chunk is hoverable/selectable
    ConfidenceStrip.jsx    one sliver per Greek word, colored by score
    EvidencePanel.jsx      side panel / phone bottom sheet with pinned header
    WordEvidence.jsx       one Greek word: score, editions, every witness's reading
    ManuscriptLine.jsx     a manuscript's verse drawn in capitals as the scribe wrote it
    Timeline.jsx           composition date vs. manuscript dates (mini + full)
    About.jsx              the explainer page
pipeline/
  build.py                 builds public/data/ from the open sources (see below)
public/data/
  witnesses.json           catalog of manuscripts, amulets, quotations; weights; links
  mark-01.json … mark-16.json
```

## The chapter data format

Each `mark-NN.json` has `verses`. A verse is either `{ v, omitted: true, wd }` (a verse the BSB leaves out, such as 7:16) or:

- `words`: the Greek words in Greek order. Each has `g` (Greek), `s` (Strong's), `l` (lemma), `e` (BSB gloss), `c` (score 0–100), `n` (how many witnesses preserve the spot), `ed` (which editions include it: SR, WH, RP, TR), and `w`, a map of witness id to `{ st, t?, r? }`:
  - `st`: `same`, `spelling`, `order`, `form`, `replaced`, `omit`, `unq` (not quoted), `lacuna`
  - `t`: the index of the matching token in that witness's verse; `r`: the witness's reading if different
- `chunks`: the English in BSB order. `t` is the text, `m` the main Greek word index, `g` other Greek words behind it, `pre`/`p` punctuation.
- `wd`: each witness's tokens for the verse (`~` = supplied by editors, `=` = sacred-name abbreviation, `^` after a letter = missing, `%` = damaged).
- `notes`: corrections by later scribes, and extra words a manuscript adds.

## Gospel Parallels data

`pipeline/parallels.py` reads `pipeline/passages.json` (the table of parallel passages, from the gospelorigin project, adapted from Burton H. Throckmorton Jr., *Gospel Parallels: A Comparison of the Synoptic Gospels*, 5th ed., Thomas Nelson, 1992; only the passage divisions are used, none of the book's NRSV text) and the BSB's Greek, aligns the Greek of each pair of Gospels in a passage (identical forms first, then same Strong's number), and writes `public/data/parallels/`. Titles use the BSB's section heading where one begins at the passage, else the table's title. `src/lib/parallels.js` combines the pairs for the chosen writer and order.

## Translation data

`pipeline/kjv.py` adds the King James Version's English for each Greek word (field `k` in the chapter files) and builds `public/data/renderings.json`, every way the BSB translates each Greek word, with counts. The KJV is public domain; its Strong's tagging comes from tahmmee/interlinear_bibledata (public domain, from camertron/cskit-strongs-rb). Run it after rebuilding chapters: `python3 pipeline/kjv.py <interlinear_bibledata/x>`. The words marked ◆ (translation choices) are written by hand in `src/data/choices.js`.

## Audio

Every book is read by Bob Souer (public-domain BSB narration from Bible Hub). To refresh a book:
convert each chapter MP3 to 16 kHz mono raw audio, run `pipeline/audio_asr.py` on each (PocketSphinx
speech recognition with word times; `pip install pocketsphinx`), then
`python3 pipeline/audio_align.py <asr folder> <slug> '<file pattern, e.g. 40-mat-{ch:02d}.json>'`,
which lines the recognized words up with the BSB text and writes `public/data/audio/<slug>-NN.json`.
Re-encode the MP3s for the web with `ffmpeg -i in.mp3 -ac 1 -ar 24000 -b:a 48k public/audio/<slug>-NN.mp3`.

## Logo

`brand/` holds the logo as outlined SVGs (mark, wordmark, lockup, icons). Regenerate with `python3 brand/make_logo.py <EBGaramond[wght].ttf>` and `python3 brand/render_icons.py`. Typeface: EB Garamond Medium (SIL Open Font License); wordmark tracked +0.36em.

## Installable and offline

`public/manifest.webmanifest`, the icons and `public/sw.js` make Attested installable ("Add to Home Screen" on iPhone) and readable offline. The service worker only registers in production builds.

## Deploying

See [DEPLOYMENT.md](DEPLOYMENT.md): Namecheap domain, Cloudflare DNS + Pages, GitHub Actions CI.

## Rebuilding the data

```bash
git clone https://github.com/Center-for-New-Testament-Restoration/transcriptions
git clone https://github.com/Center-for-New-Testament-Restoration/SR
git clone https://github.com/BSB-publishing/bsb-data
ATTESTED_SOURCES=/path/to/folder/with/those/clones python3 pipeline/build.py 1   # chapter 1
```

`build.py` aligns each witness's words to the BSB's Greek (Needleman–Wunsch with spelling-aware matching), labels each word, and computes the score:

- weight = clamp((600 − date) ÷ 400, 0.25, 1), halved for amulets, fragments and quotations
- score = weighted share of witnesses that read the word (spelling/order count as agreement, a different form as half; damaged spots and loose quotations that skip a word are left out)

## Licenses

- BSB text, alignment, headings: public domain.
- CNTR transcriptions: CC BY-SA 4.0, Alan Bunning, Center for New Testament Restoration. The data in `public/data` is derived from them and shared under the same license.
- CNTR Statistical Restoration: CC BY 4.0.
