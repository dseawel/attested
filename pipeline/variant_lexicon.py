"""Meanings for the words manuscripts have *instead* of the BSB's Greek.

When a manuscript reads a different word (or a different form) the evidence panel shows it as the
scribe wrote it, e.g. ΑΚΟΛΟΥΘΕΙΝ. This script finds what it means:

  1. its dictionary form, from the same spelling anywhere in CNTR's Statistical Restoration (SR.tsv),
  2. how the BSB translates that exact form elsewhere in the New Testament ("to follow"),
  3. the dictionary's short gloss (STEPBible TBESG, CC BY 4.0, Tyndale House Cambridge).

Output: public/data/variant-words.json  ->  { reading: [lemma, BSB English or "", dictionary gloss] }
Readings we can't identify (abbreviations, misspellings with no match) are left out.

Run: python3 pipeline/variant_lexicon.py <SR.tsv> <bsb greek-tsv folder> <stepbible-tbesg.json>
"""
import csv, glob, json, re, sys, unicodedata
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SR, BSB, TBESG = sys.argv[1:4]


def plain(s):
    s = unicodedata.normalize('NFD', s.lower())
    s = ''.join(c for c in s if unicodedata.category(c) != 'Mn')
    s = s.replace('ς', 'σ').replace('ϲ', 'σ')
    return re.sub(r'[^α-ω]', '', s)


def sound(s):
    # Scribes spelled by ear: fold common vowel spellings together for a second try.
    for a, b in (('ει', 'ι'), ('οι', 'ι'), ('υι', 'ι'), ('η', 'ι'), ('υ', 'ι'), ('αι', 'ε'), ('ω', 'ο'), ('μμ', 'μ'), ('νν', 'ν'), ('λλ', 'λ')):
        s = s.replace(a, b)
    return re.sub(r'ν$', '', s)  # movable nu


# 1. spelling -> dictionary form + Strong's number, from the SR
forms, sounds = defaultdict(Counter), defaultdict(Counter)
with open(SR, encoding='utf-8') as f:
    for row in csv.DictReader(f, delimiter='\t'):
        key = (row['Lemma'], int(row['ESN']) // 10)
        forms[plain(row['Koine'])][key] += 1
        sounds[sound(plain(row['Koine']))][key] += 1

# 2. spelling + Strong's number -> how the BSB renders it (the BSB's words also add more spellings)
english = defaultdict(Counter)
bsb_forms = defaultdict(Counter)
for path in glob.glob(f'{BSB}/*.tsv'):
    with open(path, encoding='utf-8') as f:
        for row in csv.DictReader(f, delimiter='\t'):
            n = int(re.sub(r'\D', '', row['strong']) or 0)
            if not n:
                continue
            bsb_forms[plain(row['greek'])][n] += 1
            e = re.sub(r'\s+', ' ', row['bsb'].replace('[', '').replace(']', '')).strip()
            if e and e not in ('-', '–'):
                english[(plain(row['greek']), n)][e] += 1

# 3. Strong's number -> short gloss and definition
lex = {}
for key, entry in json.load(open(TBESG, encoding='utf-8')).items():
    n = int(re.sub(r'\D', '', entry.get('strongsSimple') or entry.get('strongsExtended') or key) or 0)
    if n and n not in lex:
        d = re.sub(r'<ref=[^>]*>.*?</ref>', '', entry.get('definition') or '')
        d = re.sub(r'<[^>]+>', ' ', d)
        d = re.sub(r'\s+', ' ', d).replace(' ,', ',').strip()
        lex[n] = (entry.get('gloss') or '', (entry.get('lemma') or '').split(',')[0].strip())

# Every different word or form a manuscript has in our data.
readings = set()
for path in sorted((ROOT / 'public' / 'data').glob('*-[0-9][0-9].json')):
    for v in json.load(open(path))['verses']:
        for w in v.get('words') or []:
            for x in (w.get('w') or {}).values():
                if x.get('st') in ('replaced', 'form') and x.get('r'):
                    readings.add(x['r'])

out, missing = {}, []
for r in sorted(readings):
    p = plain(r)
    hit = forms.get(p) or sounds.get(sound(p))
    if hit:
        (lemma, strong), _ = hit.most_common(1)[0]
    elif bsb_forms.get(p):
        strong = bsb_forms[p].most_common(1)[0][0]
        lemma = lex.get(strong, ('', ''))[1]
    else:
        missing.append(r)
        continue
    eng = english[(p, strong)].most_common(1)[0][0] if english.get((p, strong)) else ''
    gloss = lex.get(strong, ('', ''))[0]
    out[r] = [lemma, eng, gloss]

dest = ROOT / 'public' / 'data' / 'variant-words.json'
dest.write_text(json.dumps(out, ensure_ascii=False, separators=(',', ':')))
print(f'{len(out)} of {len(readings)} readings identified ({len(out) / max(1, len(readings)):.0%}); '
      f'{dest.stat().st_size // 1024} KB. Unidentified examples: {missing[:12]}')
