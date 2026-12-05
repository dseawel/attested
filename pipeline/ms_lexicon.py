"""What each word in the manuscript lines means, for the hover tips in the evidence panel.

Every word any manuscript has in our data (its line of text, its extra words, its corrections) is
looked up the same way as variant_lexicon.py: its spelling in CNTR's Statistical Restoration (SR.tsv)
gives the dictionary form and Strong's number, with a second try that folds the vowel spellings
scribes confused; the Strong's number gives STEPBible's short gloss (TBESG, CC BY 4.0, Tyndale House).
Sacred-name abbreviations are expanded in the app, not here.

Output: public/data/ms-words.json  ->  { "lemmas": [[lemma, gloss], ...], "forms": { plain spelling: lemma index } }

Run: python3 pipeline/ms_lexicon.py <SR.tsv> <stepbible-tbesg.json>
"""
import csv, json, re, sys, unicodedata
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SR, TBESG = sys.argv[1:3]


def plain(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    s = s.replace('ς', 'σ').replace('ϲ', 'σ')
    return re.sub(r'[^α-ω]', '', s)


def sound(s):
    # Scribes spelled by ear, and an augment may be missing: fold those together for a second try.
    s = s.replace('ηυ', 'ευ')
    for a, b in (('ει', 'ι'), ('οι', 'ι'), ('υι', 'ι'), ('η', 'ι'), ('υ', 'ι'), ('αι', 'ε'), ('ω', 'ο'), ('μμ', 'μ'), ('νν', 'ν'), ('λλ', 'λ')):
        s = s.replace(a, b)
    return re.sub(r'ν$', '', s)


forms, sounds = defaultdict(Counter), defaultdict(Counter)
with open(SR, encoding='utf-8') as f:
    for row in csv.DictReader(f, delimiter='\t'):
        key = (row['Lemma'], int(row['ESN']) // 10)
        forms[plain(row['Koine'])][key] += 1
        sounds[sound(plain(row['Koine']))][key] += 1

gloss = {}
for key, entry in json.load(open(TBESG, encoding='utf-8')).items():
    n = int(re.sub(r'\D', '', entry.get('strongsSimple') or entry.get('strongsExtended') or key) or 0)
    if n and n not in gloss:
        gloss[n] = entry.get('gloss') or ''

words = set()
for path in sorted((ROOT / 'public' / 'data').glob('*-[0-9][0-9].json')):
    for v in json.load(open(path))['verses']:
        for toks in (v.get('wd') or {}).values():
            for t in toks or []:
                t = t.lstrip('~')
                if not t.startswith('='):
                    words.add(plain(t.replace('^', '').replace('%', '')))
        for notes in (v.get('notes') or {}).values():
            for n in notes:
                for k in ('add', 'o', 'c'):
                    words.update(plain(x) for x in (n.get(k) or '').split())
words.discard('')

lemmas, index, out, missing = [], {}, {}, 0
for p in sorted(words):
    hit = forms.get(p) or sounds.get(sound(p))
    if not hit:
        missing += 1
        continue
    (lemma, strong), _ = hit.most_common(1)[0]
    key = (lemma, gloss.get(strong, ''))
    if key not in index:
        index[key] = len(lemmas)
        lemmas.append(list(key))
    out[p] = index[key]

dest = ROOT / 'public' / 'data' / 'ms-words.json'
dest.write_text(json.dumps({'lemmas': lemmas, 'forms': out}, ensure_ascii=False, separators=(',', ':')))
print(f'{len(out)} of {len(words)} spellings identified ({len(out) / len(words):.0%}), {len(lemmas)} dictionary words; '
      f'{dest.stat().st_size // 1024} KB')
