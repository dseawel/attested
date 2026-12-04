"""Build a New Testament book's data: BSB English chunks aligned to the Greek, collated against
the earliest manuscripts.

Usage: python3 pipeline/build.py <book slug> [chapter ...]     e.g.  build.py mark   build.py luke 3
       python3 pipeline/build.py --catalog                     writes the witness catalog for all books

Sources:
  BSB Greek alignment  - bsb-data/output/base/greek-tsv/<CODE>.tsv (BSB, public domain)
  BSB English text     - bsb-data/output/base/text-only/<CODE>_<ccc>_BSB.txt
  Headings/paragraphs  - bsb2usfm/temp/msb_nt_tables.tsv via pipeline/layout.py
  Manuscripts/editions - CNTR transcriptions (CC BY-SA 4.0, Alan Bunning); dates from CNTR's catalog
                         (pipeline/witnesses-cntr.tsv)
  Lemmas               - CNTR SR.tsv (CC BY 4.0)
"""
import csv, json, os, re, sys, unicodedata
from difflib import SequenceMatcher

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.environ.get("ATTESTED_SOURCES", "/home/claude")
OUT = os.environ.get("ATTESTED_OUT", os.path.join(HERE, "..", "public", "data"))
CH = 1
BOOK = 41

# slug, name (as in the BSB tables), BSB file code, CNTR book number, chapters
BOOKS = [
    ("matthew", "Matthew", "MAT", 40, 28), ("mark", "Mark", "MRK", 41, 16), ("luke", "Luke", "LUK", 42, 24),
    ("john", "John", "JHN", 43, 21), ("acts", "Acts", "ACT", 44, 28), ("romans", "Romans", "ROM", 45, 16),
    ("1-corinthians", "1 Corinthians", "1CO", 46, 16), ("2-corinthians", "2 Corinthians", "2CO", 47, 13),
    ("galatians", "Galatians", "GAL", 48, 6), ("ephesians", "Ephesians", "EPH", 49, 6),
    ("philippians", "Philippians", "PHP", 50, 4), ("colossians", "Colossians", "COL", 51, 4),
    ("1-thessalonians", "1 Thessalonians", "1TH", 52, 5), ("2-thessalonians", "2 Thessalonians", "2TH", 53, 3),
    ("1-timothy", "1 Timothy", "1TI", 54, 6), ("2-timothy", "2 Timothy", "2TI", 55, 4), ("titus", "Titus", "TIT", 56, 3),
    ("philemon", "Philemon", "PHM", 57, 1), ("hebrews", "Hebrews", "HEB", 58, 13), ("james", "James", "JAS", 59, 5),
    ("1-peter", "1 Peter", "1PE", 60, 5), ("2-peter", "2 Peter", "2PE", 61, 3), ("1-john", "1 John", "1JN", 62, 5),
    ("2-john", "2 John", "2JN", 63, 1), ("3-john", "3 John", "3JN", 64, 1), ("jude", "Jude", "JUD", 65, 1),
    ("revelation", "Revelation", "REV", 66, 22),
]

# Names we've written by hand; everything else is named from CNTR's catalog (see witness_info).
CURATED = {
    "P137": ("𝔓137", "Papyrus 137 (P.Oxy. 5345)", "Papyrus fragment"),
    "P45": ("𝔓45", "Papyrus 45 (Chester Beatty I)", "Papyrus codex of the Gospels and Acts"),
    "P46": ("𝔓46", "Papyrus 46 (Chester Beatty II)", "Papyrus codex of Paul's letters"),
    "P47": ("𝔓47", "Papyrus 47 (Chester Beatty III)", "Papyrus codex of Revelation"),
    "P66": ("𝔓66", "Papyrus 66 (Bodmer II)", "Papyrus codex of John"),
    "P72": ("𝔓72", "Papyrus 72 (Bodmer VII–VIII)", "Papyrus codex with 1–2 Peter and Jude"),
    "P75": ("𝔓75", "Papyrus 75 (Bodmer XIV–XV)", "Papyrus codex of Luke and John"),
    "P52": ("𝔓52", "Papyrus 52 (Rylands 457)", "Papyrus fragment of John"),
    "03": ("B 03", "Codex Vaticanus", "Parchment codex, whole Bible"),
    "01": ("א 01", "Codex Sinaiticus", "Parchment codex, whole Bible"),
    "032": ("W 032", "Codex Washingtonianus", "Parchment codex of the Gospels"),
    "05": ("D 05", "Codex Bezae", "Greek–Latin parchment codex of the Gospels and Acts"),
    "02": ("A 02", "Codex Alexandrinus", "Parchment codex, whole Bible"),
    "04": ("C 04", "Codex Ephraemi", "Palimpsest parchment codex"),
    "029": ("T 029", "Codex Borgianus (with 0113, 0125, 0139)", "Greek–Coptic parchment codex"),
    "61914": ("0212", "Dura Diatessaron fragment (P.Dura 10)", "Gospel harmony (Tatian's Diatessaron)"),
    "64243": ("Fayum", "Fayum Gospel fragment (P.Vindob. G 2325)", "Gospel paraphrase"),
    "140277": ("𝔗21", "Mark amulet (P.Oxy. 5073)", "Amulet"),
    "64853": ("𝔗10", "Gospel-openings amulet (BKT 6.7.1)", "Amulet"),
    "61617": ("𝔗4", "Gospel-openings amulet (PSI VI 719)", "Amulet"),
    "ClmP": ("2 Clem", "2 Clement, an early Christian sermon", "Quotation in an early writer"),
    "Orig": ("Origen", "Origen", "Quotation in an early writer"),
}
SKIP = {"Tati"}  # the same Dura fragment as 61914, listed again as a quotation


def date_label(lo, hi):
    ordn = lambda c: {1: "1st", 2: "2nd", 3: "3rd"}.get(c, f"{c}th")
    if lo % 100 == 0 and hi % 100 == 99:
        a, b = lo // 100 + 1, hi // 100 + 1
        return f"{ordn(a)} c." if a == b else f"{ordn(a)}–{ordn(b)} c."
    return f"c. {lo}–{hi}"


def catalog_rows():
    rows = []
    for line in open(os.path.join(HERE, "witnesses-cntr.tsv"), encoding="utf-8"):
        if line.startswith("#") or line.startswith("id\t") or not line.strip():
            continue
        wid, cls, material, lo, hi, alias = (line.rstrip("\n").split("\t") + [""])[:6]
        if wid not in SKIP:
            rows.append((wid, int(cls), material, int(lo), int(hi), alias))
    return rows


def witness_info(wid, cls, material, lo, hi, alias):
    """-> (id, siglum, name, date label, mid date, file, class, kind)"""
    mid = round((lo + hi) / 2)
    path = f"class {cls}/{wid}.txt"
    if wid in CURATED:
        sig, name, kind = CURATED[wid]
    elif cls == 1 and wid.startswith("P"):
        sig, name, kind = f"𝔓{wid[1:]}", f"Papyrus {wid[1:]}" + (f" ({alias})" if alias else ""), "Papyrus"
    elif cls == 1 and wid.startswith("O"):
        sig, name, kind = f"𝔒{wid[1:]}", f"Ostracon {wid[1:]}" + (f" ({alias})" if alias else ""), "Ostracon (pottery shard)"
    elif cls == 1:
        sig, name, kind = wid, f"Uncial {wid}" + (f" ({alias})" if alias else ""), f"{material} fragment"
    elif cls == 2:
        ga = re.search(r"GA ([PTO])(\d+)", alias)
        sig = ({"P": "𝔓", "T": "𝔗", "O": "𝔒"}[ga.group(1)] + ga.group(2)) if ga else f"TM {wid}"
        name = re.sub(r"\s*\(GA [^)]*\)", "", alias) or f"Fragment (Trismegistos {wid})"
        kind = {"Ostracon": "Ostracon (pottery shard)", "Stone": "Inscription"}.get(material, "Amulet or other early text")
    else:
        sig, name, kind = alias.split(",")[0], alias, "Quotation in an early writer"
    return (wid, sig, name, date_label(lo, hi), mid, path, cls, kind)


_coverage = {}
def books_in(path):
    if path not in _coverage:
        found = set()
        for line in open(f"{ROOT}/transcriptions/{path}", encoding="utf-8"):
            if line[:8].isdigit():
                found.add(int(line[:2]))
        _coverage[path] = found
    return _coverage[path]


def witnesses_for(book_num):
    out = []
    for row in catalog_rows():
        w = witness_info(*row)
        if book_num in books_in(w[5]):
            out.append(w)
    return sorted(out, key=lambda w: (w[6], w[4]))


WITNESSES = []
CLASS_FACTOR = {1: 1.0, 2: 0.5, 3: 0.5}


def link_for(w):
    wid, cls = w[0], w[6]
    if cls == 1 and wid.startswith("P") and wid[1:].isdigit():
        return f"https://ntvmr.uni-muenster.de/manuscript-workspace?docID={10000 + int(wid[1:])}"
    if cls == 1 and wid.isdigit():
        return f"https://ntvmr.uni-muenster.de/manuscript-workspace?docID={20000 + int(wid)}"
    if cls == 2:
        return f"https://www.trismegistos.org/text/{wid}"
    return None


EDITIONS = [
    ("SR", "Statistical Restoration (CNTR, 2022)", "critical texts/SR.txt"),
    ("WH", "Westcott–Hort (1881)", "critical texts/WH.txt"),
    ("RP", "Robinson–Pierpont Byzantine (2005)", "critical texts/RP.txt"),
    ("TR", "Textus Receptus (KJV's Greek)", "critical texts/KJTR.txt"),
]


def weight(mid, cls=1):
    return round(max(0.25, min(1.0, (600 - mid) / 400)) * CLASS_FACTOR[cls], 3)


NS = {  # nomina sacra expansions
    "θσ": "θεοσ", "θυ": "θεου", "θω": "θεω", "θν": "θεον",
    "ισ": "ιησουσ", "ιυ": "ιησου", "ιν": "ιησουν", "ιησ": "ιησουσ", "ιηυ": "ιησου", "ιηυσ": "ιησουσ",
    "πνα": "πνευμα", "πνι": "πνευματι", "πνσ": "πνευματοσ", "πνασι": "πνευμασι", "πνευνα": "πνευμα",
    "πνατι": "πνευματι", "πνατα": "πνευματα", "πνασ": "πνευματοσ",
    "κσ": "κυριοσ", "κυ": "κυριου", "κε": "κυριε", "κω": "κυριω", "κν": "κυριον",
    "χσ": "χριστοσ", "χυ": "χριστου", "χρυ": "χριστου", "χν": "χριστον", "χω": "χριστω",
    "ανοσ": "ανθρωποσ", "ανων": "ανθρωπων", "ανου": "ανθρωπου", "ανοισ": "ανθρωποισ",
    "πρα": "πατερα", "πηρ": "πατηρ", "πρσ": "πατροσ",
    "υυ": "υιου", "υσ": "υιοσ", "υν": "υιον", "υε": "υιε",
    "ουνουσ": "ουρανουσ", "ουνων": "ουρανων", "ουνου": "ουρανου", "ουνοσ": "ουρανοσ",
}
NUMS = {"μ": "τεσσερακοντα"}


def strip_acc(s):
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(c for c in s if unicodedata.category(c) != "Mn")
    s = s.replace("ς", "σ").replace("ϲ", "σ")
    return re.sub(r"[^α-ω]", "", s)


def phon(s):
    for a, b in (("ει", "ι"), ("η", "ι"), ("οι", "ι"), ("υι", "ι"), ("αι", "ε"), ("ω", "ο"), ("ου", "ο")):
        s = s.replace(a, b)
    s = re.sub(r"(.)\1", r"\1", s)          # doubled letters
    s = re.sub(r"(ε|ι)ν$", r"\1", s)        # movable nu
    return s


def sim(a, b):
    if a == b:
        return 1.0, "same"
    if phon(a) == phon(b):
        return 0.9, "spelling"
    r = SequenceMatcher(None, phon(a), phon(b)).ratio()
    if r >= 0.72 and min(len(a), len(b)) >= 3 and a[0] == b[0]:
        return 0.6, "form"
    return 0.0, None


# ---------------- witness parsing ----------------
def parse_witness_line(text):
    """Return tokens [{n: normalized, d: display segments, ns, sup}], corrections, lost_start, lost_end."""
    corrections = []

    def corr(m):
        corrections.append((m.group(1).replace("/", "").strip(), m.group(2).replace("/", "").strip()))
        return " " + m.group(1) + " "
    text = re.sub(r"x\{([^}]*)\}\s*[ab]?\{([^}]*)\}", corr, text)
    text = text.replace("{", "").replace("}", "")
    words = [w for w in re.split(r"\s+", text) if w]
    first_word = next((i for i, w in enumerate(words) if re.search(r"[α-ω]", w)), None)
    lost_start = any("*" in w for w in words[: (first_word or 0) + 1] if not re.search(r"[α-ω]", w)) or (
        first_word is not None and words[first_word].lstrip("\\|/&0123456789").startswith("*"))
    last_word = max((i for i, w in enumerate(words) if re.search(r"[α-ω]", w)), default=None)
    lost_end = last_word is not None and words[last_word].rstrip("\\|/&").endswith("*") or any(
        "*" in w for w in words[(last_word or 0) + 1:])
    toks = []
    for w in words:
        w = re.sub(r"[\\|/&*\[\]_⋄¶0-9]", "", w)
        if not re.search(r"[α-ω]", w):
            continue
        supplied = "~" in w
        vid = w.startswith("+")
        w = w.replace("~", "").replace("+", "")
        ns = w.startswith("=")
        num = w.startswith("$")
        w = w.lstrip("=$")
        # display segments: letters with flags (missing ^ / damaged %)
        segs, missing, total = [], 0, 0
        i = 0
        while i < len(w):
            c = w[i]
            if c in "^%":
                i += 1
                continue
            flag = w[i + 1] if i + 1 < len(w) and w[i + 1] in "^%" else ""
            ch = "ν" if c == "¯" else c
            total += 1
            if flag == "^":
                missing += 1
            segs.append([ch, flag])
            i += 1
        raw = "".join(c for c, _ in segs)
        n = raw
        if ns:
            n = NS.get(raw, raw)
        if num:
            n = NUMS.get(raw, raw)
        mostly_missing = total and missing / total > 0.6
        toks.append({"n": n, "raw": raw, "ns": ns, "num": num, "sup": supplied or bool(mostly_missing),
                     "vid": vid, "segs": segs})
    return toks, corrections, lost_start, lost_end


_texts = {}
def load_verses(path):
    """This chapter's verses from a transcription file ({verse: text}); files are read once per book."""
    key = (path, BOOK)
    if key not in _texts:
        book = {}
        for line in open(f"{ROOT}/transcriptions/{path}", encoding="utf-8"):
            m = re.match(r"(\d{8}) (.*)", line.rstrip("\n"))
            if m and m.group(1).startswith(f"{BOOK}"):
                book.setdefault(int(m.group(1)[2:5]), {})[int(m.group(1)[5:])] = m.group(2)
        _texts[key] = book
    return _texts[key].get(CH, {})


def ns_match(base, tok):
    """Fallback for nomina sacra: contracted form keeps first and last letters."""
    r = tok["raw"]
    return tok["ns"] and base[:1] == r[:1] and base[-1:] == r[-1:]


def align(base, toks):
    """Needleman-Wunsch. base: list of normalized words; toks: witness tokens. Returns list of (bi, ti, kind)."""
    n, m = len(base), len(toks)
    GAP = -0.45
    S = [[0.0] * (m + 1) for _ in range(n + 1)]
    P = [[None] * (m + 1) for _ in range(n + 1)]
    for i in range(1, n + 1):
        S[i][0] = S[i - 1][0] + GAP; P[i][0] = "u"
    for j in range(1, m + 1):
        S[0][j] = S[0][j - 1] + GAP; P[0][j] = "l"
    cache = {}
    for i in range(1, n + 1):
        for j in range(1, m + 1):
            s, k = sim(base[i - 1], toks[j - 1]["n"])
            if not k and ns_match(base[i - 1], toks[j - 1]):
                s, k = 0.9, "same"
            cache[(i, j)] = k
            d = S[i - 1][j - 1] + (s if k else -1.0)
            u = S[i - 1][j] + GAP
            l = S[i][j - 1] + GAP
            best = max(d, u, l)
            S[i][j] = best
            P[i][j] = "d" if best == d else ("u" if best == u else "l")
    i, j, out = n, m, []
    while i > 0 or j > 0:
        p = P[i][j]
        if p == "d":
            out.append((i - 1, j - 1, cache[(i, j)] or "replaced")); i -= 1; j -= 1
        elif p == "u":
            out.append((i - 1, None, "gap")); i -= 1
        else:
            out.append((None, j - 1, "extra")); j -= 1
    out = out[::-1]
    # pair gaps with extras between the same anchors as substitutions
    res, seg = [], []
    def flush():
        g = [x for x in seg if x[2] == "gap"]
        e = [x for x in seg if x[2] == "extra"]
        if g and len(g) == len(e):
            for a, b in zip(g, e):
                res.append((a[0], b[1], "replaced"))
        else:
            res.extend(seg)
    for x in out:
        if x[2] in ("gap", "extra"):
            seg.append(x)
        else:
            flush(); seg = []; res.append(x)
    flush()
    return res


def seg_display(tok):
    return [[c.upper().replace("Σ", "Ϲ"), f] for c, f in tok["segs"]]


_lemma = None
def lemmas():
    global _lemma
    if _lemma is None:
        _lemma = {}
        for r in csv.DictReader(open(f"{ROOT}/SR/SR.tsv", encoding="utf-8"), delimiter="\t"):
            if r.get("ESN") and r["ESN"].isdigit():
                _lemma.setdefault(int(r["ESN"]) // 10, r["Lemma"])
    return _lemma


_layout = None
def layout_for(name, ch):
    global _layout
    if _layout is None:
        path = os.path.join(HERE, "nt-layout.json")
        if not os.path.exists(path):
            import subprocess
            subprocess.run([sys.executable, os.path.join(HERE, "layout.py"), f"{ROOT}/bsb2usfm/temp/msb_nt_tables.tsv", path], check=True)
        _layout = json.load(open(path, encoding="utf-8"))
    return _layout.get(name, {}).get(str(ch), {})


def main(slug, book_name, code, all_rows):
    rows = [r for r in all_rows if r["chapter"] == str(CH)]
    eng_lines = open(f"{ROOT}/bsb-data/output/base/text-only/{code}_{CH:03d}_BSB.txt", encoding="utf-8").read().splitlines()
    vnums = sorted({int(r["verse"]) for r in rows})
    assert len(vnums) == len(eng_lines), (CH, len(vnums), len(eng_lines))
    eng = dict(zip(vnums, eng_lines))

    lemma = lemmas()

    wit_text = {w[0]: load_verses(w[5]) for w in WITNESSES}
    ed_text = {e[0]: load_verses(e[2]) for e in EDITIONS}

    verses = []
    for v in range(1, max(vnums) + 1):
        if v not in eng:  # verse the BSB leaves out (later addition)
            wd = {}
            for wid, *_ in WITNESSES:
                line = wit_text[wid].get(v)
                if line is None:
                    continue
                if line.strip() == "-":
                    wd[wid] = None
                else:
                    toks = parse_witness_line(line)[0]
                    wd[wid] = [("~" if t["sup"] else "") + ("=" if t["ns"] else "") + "".join(c + f for c, f in seg_display(t)) for t in toks]
            verses.append({"v": v, "omitted": True, "wd": wd})
            continue
        vrows = [r for r in rows if int(r["verse"]) == v]
        greek_order = sorted(vrows, key=lambda r: int(r["sort"]))
        gidx = {r["sort"]: i for i, r in enumerate(greek_order)}
        base = [strip_acc(r["greek"]) for r in greek_order]
        words = [{"g": r["greek"], "s": r["strong"], "l": lemma.get(int(r["strong"][1:]), "") if r["strong"][1:].isdigit() else "",
                  "e": r["bsb"].strip(), "w": {}, "ed": {}} for r in greek_order]

        wdisp, wnotes = {}, {}
        for wid, sig, name, dl, mid, _, cls, kind in WITNESSES:
            line = wit_text[wid].get(v)
            if line is None:
                continue
            if line.strip() == "-":  # witness exists here but has no such verse
                wdisp[wid] = None
                for wd in words:
                    wd["w"][wid] = {"st": "omit"}
                continue
            toks, corrs, lost_s, lost_e = parse_witness_line(line)
            wdisp[wid] = [("~" if t["sup"] else "") + ("=" if t["ns"] else "") + "".join(c + f for c, f in seg_display(t)) for t in toks]
            if corrs:
                wnotes[wid] = [{"o": " ".join(a.upper() for a in o.split()), "c": c.upper().replace("=", "")} for o, c in corrs]
            al = align(base, toks)
            matched_t = {ti for bi, ti, k in al if bi is not None and ti is not None}
            covered = [bi for bi, ti, k in al if bi is not None and ti is not None]
            lo, hi = (min(covered), max(covered)) if covered else (None, None)
            extras = [ti for bi, ti, k in al if bi is None]
            for bi, ti, k in al:
                if bi is None:
                    continue
                wd = words[bi]
                if ti is not None and toks[ti]["sup"]:
                    wd["w"][wid] = {"st": "lacuna", "t": ti}
                    continue
                if k == "gap":
                    if lo is None or (lost_s and bi < lo) or (lost_e and bi > hi):
                        wd["w"][wid] = {"st": "lacuna"}
                        continue
                    hit = next((t for t in extras if t not in matched_t and not toks[t]["sup"] and sim(base[bi], toks[t]["n"])[1] in ("same", "spelling")), None)
                    if hit is not None:
                        matched_t.add(hit)
                        wd["w"][wid] = {"st": "order", "t": hit}
                    else:
                        # loose quotations often skip words: not evidence against
                        wd["w"][wid] = {"st": "omit" if cls < 3 else "unq"}
                elif k == "replaced":
                    wd["w"][wid] = {"st": "replaced", "t": ti, "r": toks[ti]["n"]}
                else:
                    e = {"st": k, "t": ti}
                    if k != "same":
                        e["r"] = toks[ti]["n"]
                    wd["w"][wid] = e
            adds = [ti for ti in extras if ti not in matched_t and not toks[ti]["sup"]]
            if adds and cls == 1:
                wnotes.setdefault(wid, [])
                wnotes[wid].append({"add": " ".join(toks[t]["raw"].upper().replace("Σ", "Ϲ") for t in adds)})

        for eid, _, _ in EDITIONS:
            line = ed_text[eid].get(v, "")
            toks = [{"n": strip_acc(w), "raw": w, "ns": False} for w in line.split() if strip_acc(w)]
            for bi, ti, k in align(base, toks):
                if bi is not None:
                    words[bi]["ed"][eid] = 1 if k in ("same", "spelling") else 0

        for wd in words:
            num = den = 0.0
            n_ev = 0
            for wid, sig, name, dl, mid, _, cls, kind in WITNESSES:
                st = wd["w"].get(wid, {}).get("st", "lacuna")
                if st in ("lacuna", "unq"):
                    continue
                w = weight(mid, cls)
                n_ev += 1
                den += w
                num += w * {"same": 1, "spelling": 1, "order": 1, "form": 0.5}.get(st, 0)
            wd["c"] = round(100 * num / den) if den else None
            wd["n"] = n_ev
            wd["w"] = {k: x for k, x in wd["w"].items() if x["st"] != "lacuna" or "t" in x}

        chunks, pending = [], []
        for r in vrows:
            e = r["bsb"].strip()
            gi = gidx[r["sort"]]
            if e in ("-", "vvv", ""):
                pending.append(gi)
                continue
            if e == ". . .":
                if chunks:
                    chunks[-1]["g"].append(gi)
                else:
                    pending.append(gi)
                continue
            chunks.append({"t": e, "g": [gi] + pending, "m": gi, "p": ""})
            pending = []
        if pending and chunks:
            chunks[-1]["g"].extend(pending)

        text = eng[v]
        pos = 0
        for c in chunks:
            raw = re.sub(r"\s+", " ", c["t"]).strip()
            cands = [re.sub(r"[\[\]{}]", "", raw), re.sub(r"\s+", " ", re.sub(r"\{[^}]*\}", "", re.sub(r"[\[\]]", "", raw))).strip(),
                     re.sub(r"[\[\]{}()]", "", raw)]
            idx = -1
            for plain in cands:
                if not plain:
                    continue
                idx = text.find(plain, pos)
                if idx < 0:
                    idx = text.lower().find(plain.lower(), pos)
                if idx >= 0:
                    break
            if idx >= 0:
                pre = text[pos:idx].strip()
                c["pre"] = pre if pre and not re.search(r"[A-Za-z]", pre) else ""
                c["t"] = text[idx: idx + len(plain)]
                pos = idx + len(plain)
                m = re.match(r"[^\sA-Za-z“‘—]*(?:\s+[”’]+)?", text[pos:])
                pos += len(m.group(0))
                c["p"] = m.group(0).replace(" ", "")
            else:
                c["t"], c["pre"] = plain, ""
                print(f"warn {CH}:{v} chunk not found: {plain!r}", file=sys.stderr)
            if not c["pre"]:
                del c["pre"]
            if not c["p"]:
                del c["p"]
            if c["g"] == [c["m"]]:
                del c["g"]
        verses.append({"v": v, "words": words, "chunks": chunks, "wd": wdisp, "notes": wnotes})

    out = f"{OUT}/{slug}-{CH:02d}.json"
    os.makedirs(os.path.dirname(out), exist_ok=True)
    data = {"book": book_name, "chapter": CH, "verses": verses, "layout": layout_for(book_name, CH)}
    json.dump(data, open(out, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"{book_name} {CH}: {sum(len(v.get('words', [])) for v in verses)} words, {len(WITNESSES)} witnesses, {os.path.getsize(out)//1024} KB")


def write_catalog():
    """One catalog for the whole New Testament; each witness lists the books it has text for."""
    nums = {b[3]: b[0] for b in BOOKS}
    ws = []
    for row in catalog_rows():
        w = witness_info(*row)
        books = sorted(nums[n] for n in books_in(w[5]) if n in nums)
        if not books:
            continue
        ws.append({"id": w[0], "sig": w[1], "name": w[2], "date": w[3], "mid": w[4], "cls": w[6], "kind": w[7],
                   "lo": row[3], "hi": row[4], "link": link_for(w), "wt": weight(w[4], w[6]), "books": books})
    cat = {"witnesses": ws, "editions": [{"id": e[0], "name": e[1]} for e in EDITIONS]}
    json.dump(cat, open(f"{OUT}/witnesses.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"catalog: {len(ws)} witnesses")


def build_book(slug, chapters=None):
    global BOOK, CH, WITNESSES
    b = next(x for x in BOOKS if x[0] == slug)
    _, name, code, num, n_ch = b
    BOOK = num
    WITNESSES = witnesses_for(num)
    all_rows = list(csv.DictReader(open(f"{ROOT}/bsb-data/output/base/greek-tsv/{code}.tsv", encoding="utf-8"), delimiter="\t"))
    for ch in chapters or range(1, n_ch + 1):
        CH = ch
        main(slug, name, code, all_rows)


if __name__ == "__main__":
    args = sys.argv[1:]
    if not args or args[0] == "--catalog":
        write_catalog()
    elif args[0] == "--all":
        for b in BOOKS:
            build_book(b[0])
        write_catalog()
    else:
        build_book(args[0], [int(a) for a in args[1:]] or None)
