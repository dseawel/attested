"""Authorship evidence for the letters in Paul's name whose authorship is disputed.

Two measures, both from the Greek (Strong's numbers in the chapter data), each with baselines:

1. New vocabulary, on equal samples. For a letter, take many random 600-word stretches and count
   the share of distinct words in each that appear nowhere in Paul's undisputed letters (leaving
   the letter itself out when it is one of them). Equal samples matter: long letters naturally
   use more rare words. Paul's own letters and letters nobody thinks Paul wrote (Hebrews, James,
   1 Peter, 1 John) give the baselines.
2. Marker words: rates per 1,000 words of words scholars point to.

Plus a caution: Burrows' Delta on the most common words, the standard style test, does not
separate Paul from the control letters at these lengths, so it can't settle the question.

Writes public/data/authorship.json.
"""
import collections, glob, json, os, random, statistics as st

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "public", "data")
UNDISPUTED = ["romans", "1-corinthians", "2-corinthians", "galatians", "philippians", "1-thessalonians", "philemon"]
DISPUTED = ["ephesians", "colossians", "2-thessalonians", "1-timothy", "2-timothy", "titus"]
CONTROLS = ["hebrews", "james", "1-peter", "1-john"]
SAMPLE, ROUNDS = 600, 400
MARKERS = [  # Strong's, dictionary form, English
    ("G2150", "εὐσέβεια", "godliness"), ("G5198", "ὑγιαίνω", "sound (of teaching)"),
    ("G4990", "σωτήρ", "Savior"), ("G2015", "ἐπιφάνεια", "appearing (of Jesus)"),
    ("G3952", "παρουσία", "coming (of Jesus)"), ("G686", "ἄρα", "so then"),
    ("G3551", "νόμος", "law"), ("G4561", "σάρξ", "flesh"),
]

def words(slug):
    out = []
    for f in sorted(glob.glob(f"{DATA}/{slug}-[0-9][0-9].json")):
        for v in json.load(open(f, encoding="utf-8"))["verses"]:
            out += [w["s"] for w in v.get("words", [])]
    return out

def main():
    random.seed(7)
    W = {b: words(b) for b in UNDISPUTED + DISPUTED + CONTROLS}

    def new_vocab(b):
        ref = set()
        for u in UNDISPUTED:
            if u != b:
                ref.update(W[u])
        w = W[b]
        if len(w) < SAMPLE:
            return None
        vals = []
        for _ in range(ROUNDS):
            i = random.randrange(0, len(w) - SAMPLE + 1)
            s = set(w[i:i + SAMPLE])
            vals.append(100 * sum(1 for x in s if x not in ref) / len(s))
        return {"mean": round(st.mean(vals), 1), "lo": round(sorted(vals)[ROUNDS // 20], 1), "hi": round(sorted(vals)[-ROUNDS // 20], 1)}

    letters = []
    for group, books in (("undisputed", UNDISPUTED), ("disputed", DISPUTED), ("control", CONTROLS)):
        for b in books:
            v = new_vocab(b)
            if v:
                letters.append({"book": b, "group": group, "words": len(W[b]), **v})

    markers = []
    for s, lemma, gloss in MARKERS:
        rates = {}
        for b in UNDISPUTED + DISPUTED + ["hebrews"]:
            c = collections.Counter(W[b])
            rates[b] = round(1000 * c[s] / len(W[b]), 2)
        markers.append({"s": s, "l": lemma, "gloss": gloss, "per1000": rates})

    # The caution: Delta on the 80 most common words, 1,000-word chunks, against the undisputed letters.
    chunks = []
    for b, w in W.items():
        if len(w) < 1000:
            chunks.append((b, w))
        for i in range(0, len(w) - 999, 1000):
            chunks.append((b, w[i:i + 1000]))
    common = collections.Counter(x for w in W.values() for x in w)
    top = [s for s, _ in common.most_common(80)]
    freq = [[collections.Counter(w)[s] / len(w) for s in top] for _, w in chunks]
    mu = [st.mean(c) for c in zip(*freq)]
    sd = [st.pstdev(c) or 1e-9 for c in zip(*freq)]
    z = [[(x - m) / d for x, m, d in zip(f, mu, sd)] for f in freq]
    delta = collections.defaultdict(list)
    for i, (b, _) in enumerate(chunks):
        ref = [z[j] for j, (o, _) in enumerate(chunks) if o in UNDISPUTED and o != b]
        cent = [st.mean(c) for c in zip(*ref)]
        delta[b].append(sum(abs(x - y) for x, y in zip(z[i], cent)) / len(top))
    style = [{"book": b, "group": ("undisputed" if b in UNDISPUTED else "disputed" if b in DISPUTED else "control"),
              "delta": round(st.mean(v), 2)} for b, v in delta.items()]

    out = {"sample": SAMPLE, "letters": letters, "markers": markers, "style": style}
    path = f"{DATA}/authorship.json"
    json.dump(out, open(path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    for x in letters:
        print(f"{x['group']:10} {x['book']:16} {x['mean']:5.1f}%  ({x['lo']}–{x['hi']})")
    print(path, os.path.getsize(path), "bytes")

if __name__ == "__main__":
    main()
