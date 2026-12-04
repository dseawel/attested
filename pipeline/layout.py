"""Section headings and paragraph breaks for every New Testament chapter, from the BSB's
MSB tables (bsb2usfm/temp/msb_nt_tables.tsv, public domain).

Output: {"Book Name": {"chapter": {"verse": {"h": heading, "p": 1}}}} — the same shape as
src/data/mark-layout.json. Used by build.py to put each chapter's layout in its data file.
"""
import csv, html, json, re, sys

SRC = sys.argv[1] if len(sys.argv) > 1 else '/home/claude/bsb2usfm/temp/msb_nt_tables.tsv'
OUT = sys.argv[2] if len(sys.argv) > 2 else None

csv.field_size_limit(10 ** 9)
layout = {}
with open(SRC, encoding='utf-8', errors='replace') as f:
    rows = csv.reader(f, delimiter='\t')
    head = next(rows)
    iv, ih, ip, inum = head.index('VerseId'), head.index('Hdg'), head.index('Par'), head.index('Verse')
    refs = {}  # the table's verse number -> (book, chapter, verse); only a verse's first row names it
    for r in rows:
        if len(r) <= ip:
            continue
        m = re.match(r'(.+?) (\d+):(\d+)$', r[iv].strip())
        if m:
            refs[r[inum]] = (m.group(1), m.group(2), m.group(3))
        if r[inum] not in refs:
            continue
        book, c, v = refs[r[inum]]
        if not m and (r[ip].strip() or r[ih].strip()):
            # A break inside a verse: the reader starts the new paragraph at the next verse.
            v = str(int(v) + 1)
        cell = layout.setdefault(book, {}).setdefault(c, {})
        h = re.sub(r'<[^>]+>', '', r[ih].replace('|', '"')).strip()
        if h:
            cell.setdefault(v, {})['h'] = html.unescape(h)
        if r[ip].strip() or h:
            cell.setdefault(v, {})['p'] = 1

if OUT:
    json.dump(layout, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False)
print(len(layout), 'books:', ', '.join(layout))
