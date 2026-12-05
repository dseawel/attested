"""Writer profiles for Gospel Parallels: what Matthew and Luke keep, leave out, add and reword
when they use Mark, and what is Mark's alone.

Reads the word alignments in public/data/parallels/g-*.json (built by pipeline/parallels.py) and
the chapter data. The synopsis pairs stories generously (Mark 7:1-23 is matched to Luke 6:39), so
nothing here trusts a pairing as such: every measure counts the words a writer actually
reproduces. Units are the BSB's section headings.

Writes public/data/parallels/profiles.json.
"""
import collections, glob, json, math, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "public", "data")
SLUG = {"mk": "mark", "mt": "matthew", "lk": "luke"}
KEPT, PART = 0.20, 0.10          # share of a Mark section's words reproduced: kept / partly kept
OWN = 0.80                        # share of a section's words with no parallel at all: its own
LONGER_ENDING = (16, 9)           # Mark 16:9-20, absent from the earliest manuscripts

def load_passages():
    out = []
    for f in sorted(glob.glob(f"{DATA}/parallels/g-*.json")):
        g = json.load(open(f, encoding="utf-8"))
        out += list(g.values()) if isinstance(g, dict) else g
    return out

def positions(col):
    """(chapter, verse, word-in-verse) for each word of a passage column, in order."""
    return [(v["c"], v["v"], i) for v in col for i in range(len(v["words"]))]

def sections(w):
    """The book's BSB sections: heading, first and last verse, and its word keys."""
    secs = []
    for f in sorted(glob.glob(f"{DATA}/{SLUG[w]}-[0-9][0-9].json")):
        d = json.load(open(f, encoding="utf-8"))
        c = d["chapter"]
        for v in d["verses"]:
            h = d["layout"].get(str(v["v"]), {}).get("h")
            if h or not secs:
                secs.append({"title": h or "", "start": (c, v["v"]), "keys": []})
            secs[-1]["end"] = (c, v["v"])
            secs[-1]["keys"] += [(c, v["v"], i) for i in range(len(v.get("words", [])))]
    return secs

def ref(s):
    (c1, v1), (c2, v2) = s["start"], s["end"]
    return f"{c1}:{v1}" if (c1, v1) == (c2, v2) else f"{c1}:{v1}–{v2}" if c1 == c2 else f"{c1}:{v1}–{c2}:{v2}"

def ranges(verses):
    """Sorted (chapter, verse) pairs -> "7:28–29", "12:1"…, merging neighbours."""
    out = []
    for c, v in sorted(set(verses)):
        if out and out[-1][0] == c and v <= out[-1][2] + 1:
            out[-1][2] = max(out[-1][2], v)
        else:
            out.append([c, v, v])
    return [f"{c}:{a}" + (f"–{b}" if b > a else "") for c, a, b in out]

def main():
    P = load_passages()
    lex = json.load(open(f"{DATA}/lexicon.json", encoding="utf-8"))
    lemma, words_of = {}, {}       # Strong's -> a dictionary form; (writer, key) -> Strong's
    freq = collections.Counter()   # how common each word is in the Gospels
    for w in SLUG:
        for f in glob.glob(f"{DATA}/{SLUG[w]}-[0-9][0-9].json"):
            d = json.load(open(f, encoding="utf-8"))
            for v in d["verses"]:
                for i, x in enumerate(v.get("words", [])):
                    words_of[(w, (d["chapter"], v["v"], i))] = x["s"]
                    lemma.setdefault(x["s"], x.get("l") or x["g"].lower())
                    freq[x["s"]] += 1

    # Which words of each writer have a counterpart in another Gospel, and where it lands.
    link = collections.defaultdict(dict)      # (a, b) -> {key in a: key in b}
    for p in P:
        pos = {w: positions(col) for w, col in p["cols"].items()}
        for pair, pairs in p["pairs"].items():
            a, b = pair.split("|")
            for i, j, _ in pairs:
                link[(a, b)][pos[a][i]] = pos[b][j]
                link[(b, a)][pos[b][j]] = pos[a][i]

    out = {"thresholds": {"kept": KEPT, "partly": PART, "own": OWN}}
    mark = sections("mk")
    for w in ("mt", "lk"):
        other = "lk" if w == "mt" else "mt"
        to_w = link[("mk", w)]
        left, partly, kept_words, all_words = [], [], 0, 0
        for s in mark:
            n = len(s["keys"])
            if not n:
                continue
            hit = [to_w[k] for k in s["keys"] if k in to_w]
            share = len(hit) / n
            if s["start"] >= LONGER_ENDING:
                continue          # reported separately
            all_words += n
            kept_words += len(hit)
            item = {"ref": ref(s), "title": s["title"], "share": round(share, 2)}
            if hit:
                item["at"] = ranges((c, v) for c, v, _ in hit)
            if share < PART:
                left.append(item)
            elif share < KEPT:
                partly.append(item)
        # The writer's own sections: words with no counterpart in Mark or the other Gospel. The
        # synopsis misses some shared stories (the Centurion's servant), so an apparently own
        # section that shares several phrases with a section of the other Gospel counts as shared.
        other_secs = sections(other)
        common = {k for k, _ in freq.most_common(60)}
        def grams(sec, who):
            ids = [words_of[(who, k)] for k in sec["keys"]]
            ids = [x for x in ids if x not in common]
            return {(a, b) for a, b in zip(ids, ids[1:])} | {(a, b) for a, _, b in zip(ids, ids[1:], ids[2:])}
        other_grams = [(o, grams(o, other)) for o in other_secs]
        def match(sec):
            """The other Gospel's section sharing the most phrases with this one, if enough."""
            g = grams(sec, w)
            if len(g) < 4:
                return None
            shared, twin = max(((len(g & og), o) for o, og in other_grams), key=lambda t: t[0])
            return twin if shared >= 4 and shared / len(g) >= 0.12 else None
        # The BSB gives parallel stories the same heading: an own section whose heading another
        # Gospel shares is the writer's own telling of a story told differently there.
        titled = {}
        for x in ("mk", other):
            for o in (mark if x == "mk" else other_secs):
                if o["title"] and not (x == "mk" and o["start"] >= LONGER_ENDING):
                    titled.setdefault(o["title"], []).append({"w": x, "ref": ref(o)})
        own, shared_other = [], []
        for s in sections(w):
            n = len(s["keys"])
            if not n:
                continue
            free = sum(1 for k in s["keys"] if k not in link[(w, "mk")] and k not in link[(w, other)])
            with_other = sum(1 for k in s["keys"] if k in link[(w, other)] and k not in link[(w, "mk")])
            item = {"ref": ref(s), "title": s["title"], "verses": s["end"][1] - s["start"][1] + 1 if s["end"][0] == s["start"][0] else None}
            if free / n >= OWN:
                twin = match(s)
                if twin:
                    shared_other.append({**item, "other": ref(twin), "otherTitle": twin["title"]})
                else:
                    if s["title"] in titled:
                        item["versions"] = titled[s["title"]]
                    own.append(item)
            elif with_other / n >= 0.5:
                shared_other.append(item)
        out[w] = {
            "keepsOfMark": round(kept_words / all_words, 3),
            "leftOut": left, "partly": partly, "own": own, "sharedWithOther": shared_other,
            "words": habits(P, w, words_of, lemma, lex, {k for k, _ in freq.most_common(40)}),
        }

    # Mark: what is his alone (neither later Gospel keeps it), and his longer ending.
    alone, ending = [], []
    for s in mark:
        n = len(s["keys"])
        if not n:
            continue
        share = max(sum(1 for k in s["keys"] if k in link[("mk", x)]) / n for x in ("mt", "lk"))
        item = {"ref": ref(s), "title": s["title"]}
        if s["start"] >= LONGER_ENDING:
            ending.append(item)
        elif share < PART:
            alone.append(item)
    lk_cut = {y["s"] for y in out["lk"]["words"]["cuts"] + out["lk"]["words"]["style"] if y["z"] < 0}
    both = [x for x in out["mt"]["words"]["cuts"] + out["mt"]["words"]["style"] if x["z"] < 0 and x["s"] in lk_cut]
    out["mk"] = {"alone": alone, "longerEnding": ending, "cutByBoth": both}

    path = f"{DATA}/parallels/profiles.json"
    json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"{path}: {os.path.getsize(path)} bytes")
    for w in ("mt", "lk"):
        o = out[w]
        print(w, f"keeps {o['keepsOfMark']:.0%} of Mark;", len(o["leftOut"]), "left out,", len(o["partly"]), "partly,", len(o["own"]), "own,", len(o["sharedWithOther"]), "shared only with the other")

def habits(P, w, words_of, lemma, lex, function, top=12):
    """Words the writer uses more (adds) or less (cuts) than Mark in the stories they share.

    Weighted log-odds with an informative Dirichlet prior (Monroe, Colaresi & Quinn 2008):
    it ranks words by how much the two writers differ, without letting rare words or very
    common ones dominate. Only passages where the writer really follows Mark count.
    """
    cw, cm = collections.Counter(), collections.Counter()
    where_w, where_m = collections.defaultdict(list), collections.defaultdict(list)
    for p in P:
        if "mk" not in p["cols"] or w not in p["cols"]:
            continue
        mk_n = sum(len(v["words"]) for v in p["cols"]["mk"])
        pairs = p["pairs"].get(f"mk|{w}", [])
        if not mk_n or len({i for i, _, _ in pairs}) / mk_n < 0.15:
            continue
        for v in p["cols"]["mk"]:
            for x in v["words"]:
                cm[x["s"]] += 1
                where_m[x["s"]].append(p["n"])
        for v in p["cols"][w]:
            for x in v["words"]:
                cw[x["s"]] += 1
                where_w[x["s"]].append(p["n"])
    prior = cw + cm
    a0 = 500.0
    tot_p = sum(prior.values())
    nw, nm = sum(cw.values()), sum(cm.values())
    scores = []
    for s in prior:
        a = a0 * prior[s] / tot_p
        lw = math.log((cw[s] + a) / (nw + a0 - cw[s] - a))
        lm = math.log((cm[s] + a) / (nm + a0 - cm[s] - a))
        var = 1 / (cw[s] + a) + 1 / (cm[s] + a)
        scores.append(((lw - lm) / math.sqrt(var), s))
    def item(z, s, where):
        num = re.sub(r"\D", "", str(s)).lstrip("0")
        # Passages where the gap is widest, as examples to open.
        diff = collections.Counter(where_w[s]); diff.subtract(collections.Counter(where_m[s]))
        ex = [n for n, d in sorted(diff.items(), key=lambda kv: kv[1] if where == "cut" else -kv[1])[:3]
              if (d < 0 if where == "cut" else d > 0)]
        return {"s": s, "l": lemma.get(s, ""), "gloss": lex.get(num, ""), "mk": cm[s], "w": cw[s], "z": round(z, 1), "eg": ex}
    scores.sort()
    # Small, frequent words (and, but, the, you) say how a writer tells a story: style. The rest
    # say what they talk about: vocabulary.
    vocab = [(z, s) for z, s in scores if s not in function]
    style = [(z, s) for z, s in scores if s in function and abs(z) >= 3]
    adds = [item(z, s, "add") for z, s in reversed(vocab[-top:]) if z > 2]
    cuts = [item(z, s, "cut") for z, s in vocab[:top] if z < -2]
    style = [item(z, s, "add" if z > 0 else "cut") for z, s in sorted(style, key=lambda t: -abs(t[0]))][:6]
    return {"adds": adds, "cuts": cuts, "style": style}

if __name__ == "__main__":
    main()
