"""A short English meaning for every Greek word in the app, by Strong's number.

Input:  STEPBible's TBESG lexicon as JSON (Translators Brief lexicon of Extended Strongs for Greek,
        CC BY 4.0, Tyndale House Cambridge) and the chapter files in public/data.
Output: public/data/lexicon.json  ->  {"746": "beginning", ...}
Usage:  python3 pipeline/lexicon.py <tbesg.json>
"""
import glob, json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
used = set()
for path in glob.glob(str(ROOT / 'public/data/*-[0-9][0-9].json')):
    for v in json.load(open(path))['verses']:
        for w in v.get('words', []):
            n = re.sub(r'\D', '', w.get('s') or '')
            if n: used.add(int(n))

lex = {}
for key, entry in json.load(open(sys.argv[1], encoding='utf-8')).items():
    n = int(re.sub(r'\D', '', entry.get('strongsSimple') or entry.get('strongsExtended') or key) or 0)
    gloss = (entry.get('gloss') or '').strip()
    if n in used and gloss and n not in lex:
        lex[n] = gloss
out = ROOT / 'public/data/lexicon.json'
out.write_text(json.dumps({str(k): lex[k] for k in sorted(lex)}, ensure_ascii=False, separators=(',', ':')))
print(f'{len(lex)} of {len(used)} words have a gloss; {out.stat().st_size // 1024} KB')
