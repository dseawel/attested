"""Add the King James Version's English for each Greek word (field "k" in the chapter files), and
build public/data/renderings.json: every way the BSB translates each Greek word, with counts.

KJV source: tahmmee/interlinear_bibledata (public domain; KJV 1769 tagged with Strong's numbers,
from camertron/cskit-strongs-rb). The KJV was translated from a different Greek text (the Textus
Receptus), so a word in our text can have no KJV match; it is then left out.
Usage: python3 pipeline/kjv.py <path to interlinear_bibledata/x>
"""
import glob, json, os, re, sys
from collections import Counter, defaultdict, deque
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / 'public' / 'data'
SRC = Path(sys.argv[1])
FILE = {'1-corinthians': 'i_corinthians', '2-corinthians': 'ii_corinthians', '1-thessalonians': 'i_thessalonians',
        '2-thessalonians': 'ii_thessalonians', '1-timothy': 'i_timothy', '2-timothy': 'ii_timothy', '1-peter': 'i_peter',
        '2-peter': 'ii_peter', '1-john': 'i_john', '2-john': 'ii_john', '3-john': 'iii_john'}

kjv = {}  # (slug, chapter, verse) -> {strongs: deque of english}
renderings = defaultdict(Counter)
num = lambda s: str(int(re.sub(r'\D', '', s or '') or 0))


def clean(e):
    if not e or e in ('-', 'vvv', '. . .'):
        return None
    e = re.sub(r'[\[\]{}]', '', e).strip()
    return e or None


matched = total = 0
for path in sorted(glob.glob(str(DATA / '*-[0-9][0-9].json'))):
    slug, ch = re.match(r'(.+)-(\d\d)\.json', os.path.basename(path)).groups()
    ch = int(ch)
    src = SRC / f"{FILE.get(slug, slug)}.json"
    if slug not in kjv:
        kjv[slug] = {}
        for v in json.load(open(src)):
            c, vv = int(v['id'][2:5]), int(v['id'][5:8])
            q = defaultdict(deque)
            for w in sorted(v['verse'], key=lambda x: x['i']):
                if w['text'].strip():
                    q[num(w['number'])].append(w['text'].strip())
            kjv[slug][(c, vv)] = q
    data = json.load(open(path))
    for v in data['verses']:
        q = kjv[slug].get((ch, v['v']), {})
        for w in v.get('words', []):
            w.pop('k', None)
            n = num(w.get('s'))
            e = clean(w.get('e'))
            if e and n != '0':
                renderings[n][e] += 1
            total += 1
            if n in q and q[n]:
                w['k'] = q[n].popleft()
                matched += 1
    json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))

LEAD = re.compile(r"^(?:(?:a|an|the|of|to|for|in|by|with|from|and|on|at|into|is|are|was|were|be|will|has|have|had|his|her|their|your|my|our|its)\s+)+", re.I)


def tidy(cnt):
    # Fold away words the BSB borrows from neighbors ("of the", "a"), keep proper nouns' capitals,
    # and join singular and plural ("servant(s)").
    proper = sum(c for e, c in cnt.items() if e[:1].isupper()) > 0.8 * sum(cnt.values())
    merged = Counter()
    for e, c in cnt.items():
        core = re.sub(r'\s+', ' ', LEAD.sub('', e)).strip() or e
        merged[core if proper else core.lower()] += c
    out = Counter()
    for e, c in merged.items():
        if (e.endswith('s') and e[:-1] in merged) or (e.endswith('es') and e[:-2] in merged):
            continue
        if e + 's' in merged:
            out[f'{e}(s)'] += c + merged[e + 's']
        elif e + 'es' in merged:
            out[f'{e}(es)'] += c + merged[e + 'es']
        else:
            out[e] += c
    return out


out = {n: [[e, c] for e, c in tidy(cnt).most_common(8)] for n, cnt in renderings.items()}
(DATA / 'renderings.json').write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
print(f'KJV English for {matched} of {total} Greek words; renderings for {len(out)} Strong\'s numbers '
      f'({(DATA / "renderings.json").stat().st_size // 1024} KB)')
