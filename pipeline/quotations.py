"""Find the Old Testament quotations in the New Testament.

Source: the BSB footnotes (public domain) in bsb2usfm/temp/msb_nt_tables.tsv. A footnote that
names an OT verse outright ("Isaiah 40:3 (see also LXX)") marks a quotation; one that says
"See Psalm 2:1" marks an allusion. The quotation's extent comes from the BSB quote marks
already in our chapter data (chunk "pre"/"p"), and where the marks nest, the span that reads
most like the OT verse wins. The OT wording is the BSB Old Testament.

Writes public/data/quotations.json:
  { "quotes": { "mark-1": [ {id, kind, refs:[...], also:[...], lxx, dss, span:{v:[[a,b],...]}} ] },
    "ot": { "Isaiah 40:3": "A voice of one calling: ..." } }
span maps verse -> ranges of Greek word indices (inclusive), so it works in both reading modes.
"""
import csv, json, os, re, sys, collections

ROOT = os.environ.get("ATTESTED_SOURCES", "/home/claude")
HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "public", "data")

OT_BOOKS = [
    ("Genesis", "GEN"), ("Exodus", "EXO"), ("Leviticus", "LEV"), ("Numbers", "NUM"), ("Deuteronomy", "DEU"),
    ("Joshua", "JOS"), ("Judges", "JDG"), ("Ruth", "RUT"), ("1 Samuel", "1SA"), ("2 Samuel", "2SA"),
    ("1 Kings", "1KI"), ("2 Kings", "2KI"), ("1 Chronicles", "1CH"), ("2 Chronicles", "2CH"), ("Ezra", "EZR"),
    ("Nehemiah", "NEH"), ("Esther", "EST"), ("Job", "JOB"), ("Psalms", "PSA"), ("Psalm", "PSA"),
    ("Proverbs", "PRO"), ("Ecclesiastes", "ECC"), ("Song of Solomon", "SNG"), ("Isaiah", "ISA"),
    ("Jeremiah", "JER"), ("Lamentations", "LAM"), ("Ezekiel", "EZK"), ("Daniel", "DAN"), ("Hosea", "HOS"),
    ("Joel", "JOL"), ("Amos", "AMO"), ("Obadiah", "OBA"), ("Jonah", "JON"), ("Micah", "MIC"), ("Nahum", "NAM"),
    ("Habakkuk", "HAB"), ("Zephaniah", "ZEP"), ("Haggai", "HAG"), ("Zechariah", "ZEC"), ("Malachi", "MAL"),
]
CODE = dict(OT_BOOKS)
NAMES = "|".join(sorted((re.escape(n) for n, _ in OT_BOOKS), key=len, reverse=True))
REF = re.compile(rf"({NAMES}) (\d+):(\d+)(?:[–-](\d+)(?::(\d+))?)?((?:, \d+(?![:\d]))*)")

def slug(name):
    return name.lower().replace(" ", "-")

def parse_refs(text):
    out = []
    for m in REF.finditer(text):
        book, c, v, a, b, extra = m.groups()
        c, v = int(c), int(v)
        if b:      # Isaiah 52:15–53:1
            c2, v2 = int(a), int(b)
        elif a:
            c2, v2 = c, int(a)
        else:
            c2, v2 = c, v
        book = "Psalm" if book == "Psalms" else book
        out.append((book, c, v, c2, v2))
        for e in re.findall(r"\d+", extra or ""):
            out.append((book, c, int(e), c, int(e)))
    return out

def label(r):
    book, c, v, c2, v2 = r
    if (c2, v2) == (c, v):
        return f"{book} {c}:{v}"
    if c2 == c:
        return f"{book} {c}:{v}–{v2}"
    return f"{book} {c}:{v}–{c2}:{v2}"

_ot = {}
def ot_text(r):
    book, c, v, c2, v2 = r
    parts = []
    for ch in range(c, c2 + 1):
        key = (book, ch)
        if key not in _ot:
            path = f"{ROOT}/bsb-data/output/base/text-only/{CODE[book]}_{ch:03d}_BSB.txt"
            _ot[key] = open(path, encoding="utf-8").read().splitlines() if os.path.exists(path) else []
        lines = _ot[key]
        lo = v if ch == c else 1
        hi = v2 if ch == c2 else len(lines)
        parts += lines[lo - 1:hi]
    return " ".join(p.strip() for p in parts if p.strip())

def classify(note):
    """-> (kind, refs, also, lxx, dss) or None. Segments split on ';'."""
    if "variant" in note:          # genealogy spellings ("a variant of Ram; see 1 Chronicles 2:9")
        return None
    plain = re.sub(r"<[^>]+>", "", note)
    quote, also = [], []
    for seg in plain.split(";"):
        s = seg.strip()
        refs = parse_refs(s)
        if not refs:
            continue
        if re.match(rf"({NAMES}) \d", s):
            quote += refs
        else:
            also += refs
    if not quote and not also:
        return None
    lxx = "LXX" in plain
    dss = "DSS" in plain
    return ("quote" if quote else "allusion"), quote, also, lxx, dss

WORD = re.compile(r"[a-z]+")
STOP = set("the a an of and to in for is it be will i you he his my your our we they them their that this with on at by as from was were are not but".split())

def words(s):
    return [w for w in WORD.findall(s.lower().replace("’s", "")) if w not in STOP]

def coverage(eng, ot):
    ow = set(words(ot))
    ew = words(eng)
    if not ew:
        return 0.0
    hit = sum(1 for w in ew if w in ow or w.rstrip("s") in ow or w + "s" in ow)
    return hit / len(ew)

def main():
    rows = list(csv.reader(open(f"{ROOT}/bsb2usfm/temp/msb_nt_tables.tsv", encoding="utf-8"), delimiter="\t"))
    h = rows[0]
    fi, vi, ei = h.index("footnotes"), h.index("VerseId"), h.index(" MSB version ")
    notes = []   # (book, ch, v, english, note)
    cur = None
    for r in rows[1:]:
        if len(r) <= fi:
            continue
        if r[vi]:
            cur = r[vi]
        if r[fi] and REF.search(re.sub(r"<[^>]+>", "", r[fi])):
            book, cv = cur.rsplit(" ", 1)
            c, v = map(int, cv.split(":"))
            notes.append((book, c, v, r[ei].strip(), r[fi]))

    # The n-th quotation footnote in a verse usually closes at the n-th closing quote mark.
    order, seen = {}, collections.Counter()
    tally = collections.Counter((b, c, v) for b, c, v, _, n in notes if classify(n) and classify(n)[0] == "quote")
    for b, c, v, e, n in notes:
        order[(b, c, v, e, n)] = (seen[(b, c, v)], tally[(b, c, v)])
        if classify(n) and classify(n)[0] == "quote":
            seen[(b, c, v)] += 1

    chapters = {}
    def chapter(book, c):
        k = f"{slug(book)}-{c:02d}"
        if k not in chapters:
            chapters[k] = json.load(open(f"{DATA}/{k}.json", encoding="utf-8"))
        return chapters[k]

    out = collections.defaultdict(list)
    ot = {}
    stats = collections.Counter()
    for book, c, v, eng, note in notes:
        cl = classify(note)
        if not cl:
            stats["skipped"] += 1
            continue
        kind, quote, also, lxx, dss = cl
        refs = quote or also
        also = also if quote else []
        data = chapter(book, c)
        verses = data["verses"]
        flat = [(vv["v"], ci, ch) for vv in verses for ci, ch in enumerate(vv.get("chunks", []))]
        vidx = [i for i, (vn, _, _) in enumerate(flat) if vn == v]
        if not vidx:
            stats["noverse"] += 1
            continue
        span = None
        if kind == "quote":
            ref_text = " ".join(ot_text(r) for r in refs)
            norm = lambda s: re.sub(r"[\[\]]", "", s).strip().lower()
            same = [i for i in vidx if norm(flat[i][2]["t"]) == norm(eng)]
            closers = [i for i in vidx if re.search("[’”]", flat[i][2].get("p", ""))]
            nth, count = order[(book, c, v, eng, note)]
            if not [i for i in same if i in closers] and count > 1 and len(closers) >= count:
                same = [closers[nth]]
            pick = [i for i in same if i in closers] or [i for i in closers if not same or i > same[-1] - 2] or closers
            end = pick[-1] if pick else None
            if end is not None:
                p = flat[end][2].get("p", "")
                cands = []
                for mark in re.findall("[’”]", p):
                    opener = "‘" if mark == "’" else "“"
                    for i in range(end, max(-1, end - 160), -1):
                        if opener in flat[i][2].get("pre", ""):
                            cands.append(i)
                            break
                best = None
                for start in cands:
                    text = " ".join(flat[i][2]["t"] for i in range(start, end + 1))
                    cov = coverage(text, ref_text)
                    # The closest match to the OT wording wins; on a near tie, the longer span
                    # (Mark 1:3 keeps "A voice of one calling"; Matthew 4:4 drops "It is written").
                    if best is None or cov > best[1] + 0.05 or (abs(cov - best[1]) <= 0.05 and start < best[0]):
                        best = (start, cov)
                if best:
                    start, cov = best
                    if cov < 0.3:
                        stats["lowcover"] += 1
                    span = collections.defaultdict(set)
                    for i in range(start, end + 1):
                        vn, _, ch = flat[i]
                        span[vn].update(ch["g"] if "g" in ch else [ch["m"]])
                    stats["spanned"] += 1
            if span is None:
                stats["nospan"] += 1
        for r in refs + also:
            ot[label(r)] = ot_text(r)
        item = {"v": v, "kind": kind, "refs": [label(r) for r in refs]}
        if also:
            item["also"] = [label(r) for r in also]
        if lxx:
            item["lxx"] = 1
        if dss:
            item["dss"] = 1
        if span:
            item["span"] = {str(k): ranges(sorted(s)) for k, s in sorted(span.items())}
        key = f"{slug(book)}-{c}"
        # Merge a second footnote on the same verse (Matthew 1:23: quote + "See Isaiah 8:8, 8:10").
        prev = next((q for q in out[key] if q["v"] == v), None)
        if prev and kind == "allusion" and prev["kind"] == "quote":
            prev.setdefault("also", []).extend(x for x in item["refs"] if x not in prev["refs"])
            continue
        # Same words, two sources: a blended quotation (Romans 9:33 joins Isaiah 8:14 and 28:16).
        twin = next((q for q in out[key] if q["v"] == v and span and q.get("span") == item.get("span")), None)
        if twin:
            twin["refs"] += [x for x in item["refs"] if x not in twin["refs"]]
            twin["blend"] = 1
            twin["lxx"] = twin.get("lxx") or item.get("lxx")
            continue
        out[key].append(item)
        stats[kind] += 1
    for key, items in out.items():
        for i, q in enumerate(items):
            n = sum(x["v"] == q["v"] for x in items[:i])
            q["id"] = f"{key}-{q['v']}" + (f"-{n + 1}" if sum(x["v"] == q["v"] for x in items) > 1 else "")
            if not q.get("lxx"):
                q.pop("lxx", None)
    res = {"quotes": dict(out), "ot": ot}
    path = f"{DATA}/quotations.json"
    json.dump(res, open(path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(dict(stats), os.path.getsize(path), "bytes", file=sys.stderr)

def ranges(xs):
    out = []
    for x in xs:
        if out and x == out[-1][1] + 1:
            out[-1][1] = x
        else:
            out.append([x, x])
    return out

if __name__ == "__main__":
    main()
