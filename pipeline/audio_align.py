"""Time the BSB audio narration against the text, verse by verse and phrase by phrase.

Input:  speech-recognition output with word times for each chapter (pipeline/audio_asr.py,
        PocketSphinx's bundled US English model), and the chapter JSON the app already uses.
Output: public/data/audio/mark-NN.json  ->  {"d": duration, "v": [[verse, start, end, [chunk starts...]], ...]}
        Times are seconds. Chunk starts line up with the English chunks the Reader shows.

The recognizer gets many words wrong, so we don't trust it word for word: we line its words up
with the real text (Needleman-Wunsch, as in the manuscript pipeline) and only take times from
words that match, filling the gaps in between by spreading them evenly.
"""
import json, re, sys, difflib
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ASR = Path('/home/claude/audio/asr')
BOOK = 'mark'
NAME = '{ch:03d}.json'  # how the recognizer's files are named in ASR
OUT = ROOT / 'public' / 'data' / 'audio'
NUM = {'1': 'one', '2': 'two', '3': 'three', '4': 'four', '5': 'five', '6': 'six', '7': 'seven', '8': 'eight', '9': 'nine', '10': 'ten', '12': 'twelve'}


def tokens(text):
    out = []
    for w in re.findall(r"[A-Za-z0-9’']+", text):
        w = w.lower().replace('’', "'")
        out.append(NUM.get(w, w))
    return out


def similar(a, b):
    if a == b:
        return 2
    if len(a) > 3 and len(b) > 3 and difflib.SequenceMatcher(None, a, b).ratio() >= 0.75:
        return 1
    return -1


def align(ref, hyp):
    """Global alignment; returns {ref index: hyp index} for matched pairs."""
    n, m = len(ref), len(hyp)
    gap = -1
    # Banded DP would be faster, but a chapter is ~1,000 words: a full table is fine.
    score = [[0] * (m + 1) for _ in range(n + 1)]
    back = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        score[i][0] = i * gap; back[i][0] = 1
    for j in range(1, m + 1):
        score[0][j] = j * gap; back[0][j] = 2
    for i in range(1, n + 1):
        ri = ref[i - 1]; row = score[i]; prev = score[i - 1]; brow = back[i]
        for j in range(1, m + 1):
            d = prev[j - 1] + similar(ri, hyp[j - 1])
            u = prev[j] + gap
            l = row[j - 1] + gap
            if d >= u and d >= l:
                row[j] = d; brow[j] = 0
            elif u >= l:
                row[j] = u; brow[j] = 1
            else:
                row[j] = l; brow[j] = 2
    pairs = {}
    i, j = n, m
    while i > 0 or j > 0:
        b = back[i][j]
        if i > 0 and j > 0 and b == 0:
            if similar(ref[i - 1], hyp[j - 1]) > 0:
                pairs[i - 1] = j - 1
            i -= 1; j -= 1
        elif i > 0 and (j == 0 or b == 1):
            i -= 1
        else:
            j -= 1
    return pairs


def chapter(ch):
    data = json.loads((ROOT / 'public' / 'data' / f'{BOOK}-{ch:02d}.json').read_text())
    segs = json.loads((ASR / NAME.format(ch=ch)).read_text())
    hyp, times = [], []
    for w, s, e in segs:
        w = re.sub(r'\(\d+\)$', '', w)
        if w.startswith('<') or w.startswith('[') or w == '<sil>':
            continue
        hyp.append(w.lower()); times.append((s / 100, e / 100))
    duration = segs[-1][2] / 100 if segs else 0

    # Reference words, each tagged with its verse and English chunk.
    ref, tags = [], []
    for v in data['verses']:
        for ci, c in enumerate(v.get('chunks') or []):
            for t in tokens(f"{c.get('pre', '')}{c['t']}{c.get('p', '')}"):
                ref.append(t); tags.append((v['v'], ci))
    pairs = align(ref, hyp)

    # Start time for every reference word: matched ones from the recognizer, the rest spread out.
    start = [None] * len(ref)
    for ri, hi in pairs.items():
        start[ri] = times[hi][0]
    known = [i for i, t in enumerate(start) if t is not None]
    if not known:
        raise SystemExit(f'chapter {ch}: nothing matched')
    for i in range(len(ref)):
        if start[i] is None:
            before = max((k for k in known if k < i), default=None)
            after = min((k for k in known if k > i), default=None)
            if before is None:
                start[i] = start[after]
            elif after is None:
                start[i] = start[before] + 0.3 * (i - before)
            else:
                start[i] = start[before] + (start[after] - start[before]) * (i - before) / (after - before)

    verses = []
    for v in data['verses']:
        idx = [i for i, (vv, _) in enumerate(tags) if vv == v['v']]
        if not idx:
            continue
        chunks = {}
        for i in idx:
            chunks.setdefault(tags[i][1], round(start[i], 2))
        verses.append([v['v'], round(max(0, start[idx[0]] - 0.15), 2), None, [chunks.get(c) for c in range(max(chunks) + 1)]])
    for k, item in enumerate(verses):
        item[2] = verses[k + 1][1] if k + 1 < len(verses) else round(duration, 2)
    matched = len(pairs) / max(1, len(ref))
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / f'{BOOK}-{ch:02d}.json').write_text(json.dumps({'d': round(duration, 2), 'v': verses}, separators=(',', ':')))
    print(f'{BOOK} {ch}: {len(ref)} words, {matched:.0%} matched by the recognizer, {len(verses)} verses timed')
    return matched


if __name__ == '__main__':
    # python3 audio_align.py <asr folder> <book slug> <file name pattern> [chapters...]
    #   e.g. audio_align.py ~/attested-audio/asr luke '42-luk-{ch:02d}.json'
    ASR = Path(sys.argv[1]) if len(sys.argv) > 1 else ASR
    BOOK = sys.argv[2] if len(sys.argv) > 2 else BOOK
    NAME = sys.argv[3] if len(sys.argv) > 3 else NAME
    chs = [int(a) for a in sys.argv[4:]]
    if not chs:
        chs = sorted(int(p.stem[-2:] if '{ch:02d}' in NAME else p.stem[-3:]) for p in ASR.glob(NAME.replace('{ch:02d}', '[0-9][0-9]').replace('{ch:03d}', '[0-9][0-9][0-9]')))
    for ch in chs:
        if (ASR / NAME.format(ch=ch)).exists() and (ROOT / 'public' / 'data' / f'{BOOK}-{ch:02d}.json').exists():
            chapter(ch)
