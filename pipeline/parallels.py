"""Build the Parallels data: Synoptic passages in the BSB, with word-level overlap computed from the Greek.

For each parallel passage (verse ranges in Matthew, Mark and Luke) and each pair of Gospels in it,
the Greek words of one are aligned to the other (Needleman-Wunsch, order-preserving) and each word is
classed as:
    v  verbatim:  the identical Greek word form
    e  edited:    the same word (same Strong's number) in a different form (tense, case, person...)
Unmatched words are the writer's own. Small function words (the article, "and", "but") only count when
they sit next to another verbatim word, so coincidental "the"s don't inflate the overlap.

Inputs: bsb-data (BSB text + Greek alignment, public domain), pipeline/passages.json (verse ranges),
        src/data/gospels-layout.json (BSB section headings and paragraph starts).
Output: public/data/parallels/index.json and public/data/parallels/p-NNN.json
"""
from collections import Counter
import csv, json, os, re, sys, unicodedata

ROOT = os.environ.get("ATTESTED_SOURCES", "/home/claude")
HERE = os.path.dirname(os.path.abspath(__file__))
APP = os.path.dirname(HERE)
OUT = os.path.join(APP, "public", "data", "parallels")

BOOKS = {"mt": ("MAT", "Matthew"), "mk": ("MRK", "Mark"), "lk": ("LUK", "Luke")}
FUNCTION_WORDS = {"G3588", "G2532", "G1161", "G1063", "G846", "G1722", "G1519", "G3754"}  # the, and, but, for, he/him, in, into, that
# Everyday verbs and words matched only near the same spot, never from across the passage:
# another, one, how, become, answer, come, go, do, have, take, give, see, hear, know, there.
COMMON = {"G243", "G1520", "G4459", "G1096", "G611", "G2064", "G4198", "G4160", "G2192", "G2983", "G1325",
    "G3708", "G1492", "G191", "G1097", "G1563", "G3568", "G5119", "G2400"}
# Not matched when moved: the little words above, plus pronouns, "be", "say" and common prepositions and particles.
MOVE_SKIP = FUNCTION_WORDS | {"G1510", "G3004", "G2036", "G2046", "G3739", "G3778", "G1473", "G4771", "G3756", "G3361",
    "G5100", "G3956", "G1565", "G3767", "G235", "G1537", "G575", "G4314", "G1909", "G1223", "G3326", "G2596", "G5613",
    "G1438", "G3762", "G5101", "G2443", "G3704", "G1487", "G1437", "G3753", "G5037", "G3303", "G4012", "G3844", ""}


def norm(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn").replace("ς", "σ")
    return re.sub(r"[^α-ω]", "", s)


# ---------------------------------------------------------------- BSB text, by verse
def load_book(code):
    rows = list(csv.DictReader(open(f"{ROOT}/bsb-data/output/base/greek-tsv/{code}.tsv", encoding="utf-8"), delimiter="\t"))
    by_ch = {}
    for r in rows:
        by_ch.setdefault(int(r["chapter"]), {}).setdefault(int(r["verse"]), []).append(r)
    verses = {}
    for ch, vs in by_ch.items():
        lines = open(f"{ROOT}/bsb-data/output/base/text-only/{code}_{ch:03d}_BSB.txt", encoding="utf-8").read().splitlines()
        nums = sorted(vs)
        eng = dict(zip(nums, lines)) if len(nums) == len(lines) else {}
        for v, vrows in vs.items():
            verses[(ch, v)] = verse_data(vrows, eng.get(v, ""))
    return verses


def verse_data(vrows, text):
    greek = sorted(vrows, key=lambda r: int(r["sort"]))
    gidx = {r["sort"]: i for i, r in enumerate(greek)}
    words = [{"g": r["greek"], "s": r["strong"], "e": r["bsb"].strip()} for r in greek]
    chunks, pending = [], []
    for r in vrows:  # BSB English order
        e, gi = r["bsb"].strip(), gidx[r["sort"]]
        if e in ("-", "vvv", ""):
            pending.append(gi); continue
        if e == ". . .":
            (chunks[-1]["g"] if chunks else pending).append(gi); continue
        chunks.append({"t": e, "g": [gi] + pending, "m": gi}); pending = []
    if pending and chunks:
        chunks[-1]["g"].extend(pending)
    pos = 0
    for c in chunks:  # recover the BSB's punctuation and quotation marks
        raw = re.sub(r"\s+", " ", c["t"]).strip()
        idx = -1
        for plain in (re.sub(r"[\[\]{}]", "", raw), re.sub(r"\s+", " ", re.sub(r"\{[^}]*\}", "", re.sub(r"[\[\]]", "", raw))).strip()):
            if plain:
                idx = text.find(plain, pos)
                if idx >= 0:
                    break
        if idx >= 0:
            pre = text[pos:idx].strip()
            if pre and not re.search(r"[A-Za-z]", pre):
                c["pre"] = pre
            c["t"] = text[idx: idx + len(plain)]
            pos = idx + len(plain)
            m = re.match(r"[^\sA-Za-z“‘—]*(?:\s+[”’]+)?", text[pos:])
            pos += len(m.group(0))
            if m.group(0).strip():
                c["p"] = m.group(0).replace(" ", "")
        else:
            c["t"] = re.sub(r"[\[\]{}]", "", raw)
        if c["g"] == [c["m"]]:
            del c["g"]
    return {"words": words, "chunks": chunks}


# ---------------------------------------------------------------- alignment
def align(a, b):
    """Order-preserving alignment of two word lists. Returns {ai: (bi, cls)}."""
    n, m = len(a), len(b)
    GAP = -0.4
    S = [[0.0] * (m + 1) for _ in range(n + 1)]
    P = [[0] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        S[i][0] = S[i - 1][0] + GAP; P[i][0] = 1
    for j in range(1, m + 1):
        S[0][j] = S[0][j - 1] + GAP; P[0][j] = 2
    for i in range(1, n + 1):
        wa = a[i - 1]
        for j in range(1, m + 1):
            wb = b[j - 1]
            if wa["n"] == wb["n"]:
                sc = 2.0 if wa["s"] not in FUNCTION_WORDS else 0.8
            elif wa["s"] == wb["s"] and wa["s"] != "G3588":
                sc = 1.0
            else:
                sc = -1.0
            d = S[i - 1][j - 1] + sc
            u = S[i - 1][j] + GAP
            l = S[i][j - 1] + GAP
            best = max(d, u, l)
            S[i][j] = best
            P[i][j] = 0 if best == d else (1 if best == u else 2)
    i, j, out = n, m, {}
    while i > 0 or j > 0:
        p = P[i][j] if i > 0 and j > 0 else (1 if i > 0 else 2)
        if p == 0:
            wa, wb = a[i - 1], b[j - 1]
            if wa["n"] == wb["n"]:
                out[i - 1] = (j - 1, "v")
            elif wa["s"] == wb["s"] and wa["s"] != "G3588":
                out[i - 1] = (j - 1, "e")
            i -= 1; j -= 1
        elif p == 1:
            i -= 1
        else:
            j -= 1
    # a lone function word that happens to match is not evidence of copying
    for ai in list(out):
        bi, c = out[ai]
        if a[ai]["s"] in FUNCTION_WORDS and c == "v":
            if not (out.get(ai - 1, (0, ""))[1] == "v" or out.get(ai + 1, (0, ""))[1] == "v"):
                del out[ai]
    # Second pass: words a writer moved. The in-order alignment can't match a word that was taken
    # but put somewhere else in the sentence ("Jesus was baptized" for "Jesus came ... and was
    # baptized"). Match the words still left over, one to one, to the same word in the other text,
    # nearest position first; ordinary little words are left out so chance matches don't count.
    used = {bi for bi, _ in out.values()}
    sa = Counter(w["s"] for w in a); sb = Counter(w["s"] for w in b)
    for want in ("v", "e"):
        for ai, wa in enumerate(a):
            if ai in out or wa["s"] in MOVE_SKIP:
                continue
            best = None
            for bi, wb in enumerate(b):
                if bi in used:
                    continue
                # Same dictionary word, and for "verbatim" the same spelling too (ἕν "one" isn't ἐν "in").
                ok = wa["s"] == wb["s"] and (wa["n"] == wb["n"] if want == "v" else True)
                dist = abs(ai / max(n, 1) - bi / max(m, 1))
                # A word used once on each side is a safe match wherever it sits; a word that recurs
                # must come from about the same point in the passage.
                once = sa[wa["s"]] == 1 and sb[wb["s"]] == 1 and wa["s"] not in COMMON
                if ok and (once or dist <= 0.3) and (best is None or dist < best[0]):
                    best = (dist, bi)
            if best:
                out[ai] = (best[1], want)
                used.add(best[1])
    return out


# ---------------------------------------------------------------- passages
def verse_list(p, b):
    c1, v1 = p.get(f"{b}c1"), p.get(f"{b}v1")
    if not c1 or not v1:
        return []
    c2 = p.get(f"{b}c2") or c1
    v2 = p.get(f"{b}v2") or v1
    out = []
    for c in range(c1, c2 + 1):
        lo = v1 if c == c1 else 1
        hi = v2 if c == c2 else 200
        out += [(c, v) for v in range(lo, hi + 1)]
    return out


GROUP = 20


def main():
    texts = {b: load_book(code) for b, (code, _) in BOOKS.items()}
    layout = json.load(open(os.path.join(APP, "src", "data", "gospels-layout.json"), encoding="utf-8"))
    passages = json.load(open(os.path.join(HERE, "passages.json"), encoding="utf-8"))
    os.makedirs(OUT, exist_ok=True)

    def heading_before(b, c, v):
        L = layout[BOOKS[b][1]]
        while c >= 1:
            for vv in range(v, 0, -1):
                h = L.get(str(c), {}).get(str(vv), {}).get("h")
                if h:
                    return h
            c -= 1; v = 200
        return None

    index, seen_titles, seen_spans, full = [], {}, set(), {}
    for p in passages:
        if p.get("hidden"):
            continue
        n = str(p["intersection"])  # e.g. "12" or "237a"
        p = {**p, **RANGE_FIXES.get(n, {})}
        fid = n.zfill(3) if n.isdigit() else n.rjust(4, "0")
        present = [b for b in ("mk", "mt", "lk") if verse_list(p, b)]
        if len(present) < 2:
            continue  # material in only one Gospel has nothing to compare
        cols, flat = {}, {}
        for b in present:
            vs = [(c, v) for c, v in verse_list(p, b) if (c, v) in texts[b]]
            verses, words = [], []
            for c, v in vs:
                d = texts[b][(c, v)]
                base = len(words)
                for w in d["words"]:
                    words.append({"n": norm(w["g"]), "s": w["s"]})
                para = layout[BOOKS[b][1]].get(str(c), {}).get(str(v), {}).get("p")
                verses.append({"c": c, "v": v, "o": base, "p": 1 if para else 0, "words": d["words"], "chunks": d["chunks"]})
            cols[b] = verses
            flat[b] = words
        pairs = {}
        for i, a in enumerate(present):
            for b in present[i + 1:]:
                al = align(flat[a], flat[b])
                pairs[f"{a}|{b}"] = [[ai, bi, c] for ai, (bi, c) in sorted(al.items())]
        # Title: a BSB heading that starts exactly here, else the passage table's own title.
        title = None
        for b in present:
            first = cols[b][0]
            h = layout[BOOKS[b][1]].get(str(first["c"]), {}).get(str(first["v"]), {}).get("h")
            if h:
                title = h; break
        title = title or clean_title(p.get("title", "")) or heading_before(present[0], cols[present[0]][0]["c"], cols[present[0]][0]["v"])
        key = json.dumps({b: [cols[b][0]["c"], cols[b][0]["v"], cols[b][-1]["c"], cols[b][-1]["v"]] for b in present}, sort_keys=True)
        if key in seen_spans:
            continue  # the same parallel listed twice
        seen_spans.add(key)
        if title in seen_titles:
            seen_titles[title] += 1
            title = f"{title} (part {seen_titles[title]})"
        else:
            seen_titles[title] = 1
        refs = {b: ref(cols[b]) for b in present}
        full[fid] = {"n": n, "title": title, "refs": refs, "cols": cols, "pairs": pairs}
        index.append({"n": n, "f": fid, "g": len(index) // GROUP, "title": title, "refs": refs,
                      "span": {b: [cols[b][0]["c"], cols[b][0]["v"], cols[b][-1]["c"], cols[b][-1]["v"]] for b in present}})
    # Passages are stored GROUP to a file (fewer files to host; neighbors arrive together).
    for old in os.listdir(OUT):
        if old.startswith(("p-", "g-")):
            os.remove(os.path.join(OUT, old))
    for g in range((len(index) + GROUP - 1) // GROUP):
        members = {e["f"]: full[e["f"]] for e in index if e["g"] == g}
        json.dump(members, open(os.path.join(OUT, f"g-{g:02d}.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    json.dump({"passages": index}, open(os.path.join(OUT, "index.json"), "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"{len(index)} passages written to {OUT}")


TYPOS = {"Spinit": "Spirit", "Blesedness": "Blessedness", "Johns'": "John's",
         "John's Preaching about the Coming One John's Imprisonment": "John's Preaching about the Coming One"}

# Corrections to the passage table's verse ranges (checked against Throckmorton and the text).
RANGE_FIXES = {
    "7": {"lkv2": 38},  # Luke's genealogy runs 3:23-38, not 3:23-28
}


def clean_title(t):
    t = re.sub(r"\s+", " ", t).strip()
    for a, b in TYPOS.items():
        t = t.replace(a, b)
    return t


def ref(verses):
    a, z = verses[0], verses[-1]
    if (a["c"], a["v"]) == (z["c"], z["v"]):
        return f"{a['c']}:{a['v']}"
    if a["c"] == z["c"]:
        return f"{a['c']}:{a['v']}–{z['v']}"
    return f"{a['c']}:{a['v']}–{z['c']}:{z['v']}"


if __name__ == "__main__":
    main()
