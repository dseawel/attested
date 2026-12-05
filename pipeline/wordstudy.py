"""Word studies: every place each Greek word (by Strong's number) appears, and how the BSB
translates it each time.

Renderings are tidied the same way as renderings.json (pipeline/kjv.py): words the BSB borrows from
its neighbours ("of the", "a") are folded away, and singular and plural are joined ("servant(s)").

Writes public/data/words/w-NN.json, one file per hundred Strong's numbers (G2424 is in w-24):
  { "2424": { "l": lemma, "n": count, "r": [[rendering, count], ...],
              "o": [[book, chapter, verse, word, rendering index], ...] } }
"""
import collections, glob, json, os, re

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "..", "public", "data")
BOOKS = ["matthew", "mark", "luke", "john", "acts", "romans", "1-corinthians", "2-corinthians", "galatians", "ephesians",
         "philippians", "colossians", "1-thessalonians", "2-thessalonians", "1-timothy", "2-timothy", "titus", "philemon",
         "hebrews", "james", "1-peter", "2-peter", "1-john", "2-john", "3-john", "jude", "revelation"]
LEAD = re.compile(r"^(?:(?:a|an|the|of|to|for|in|by|with|from|and|on|at|into|is|are|was|were|be|will|has|have|had|his|her|their|your|my|our|its)\s+)+", re.I)

# Little words that, standing alone for a noun or verb, are an alignment artifact, not a translation.
FUNC = {"a", "an", "the", "of", "to", "for", "in", "by", "with", "from", "and", "on", "at", "into", "as", "so", "but",
        "or", "if", "that", "this", "these", "those", "what", "which", "who", "whom", "whose", "it", "he", "she", "they",
        "him", "her", "them", "his", "its", "their", "is", "are", "was", "were", "be", "not", "then", "there", "when"}

# Words that only wrap a rendering in its sentence ("After Jesus", "about God").
WRAP = FUNC | {"after", "before", "since", "while", "about", "through", "because", "against", "among", "until",
               "toward", "towards", "over", "under", "also", "even", "now", "once", "again", "upon", "even", "all"}

def clean(e):
    if not e or e in ("-", "vvv", ". . ."):
        return None
    e = re.sub(r"[\[\]{}()]", "", e).strip()
    if not re.search(r"[A-Za-z]", e):
        return None  # punctuation left over from the alignment
    return re.sub(r"\bi\b", "I", e)

def keys_for(raw):
    """Counter of raw renderings -> {raw: tidy key}, as renderings.json tidies them."""
    core = {e: (re.sub(r"\s+", " ", LEAD.sub("", e)).strip() or e) for e in raw}
    # A name keeps its capital: judged after "the", "of" and the like are stripped ("the Christ").
    proper = sum(c for e, c in raw.items() if core[e][:1].isupper()) > 0.8 * sum(raw.values())
    if not proper:
        core = {e: k.lower() for e, k in core.items()}
    have = set(core.values())
    def fold(k):
        if k.endswith("es") and k[:-2] in have:
            return f"{k[:-2]}(es)"
        if k.endswith("s") and k[:-1] in have:
            return f"{k[:-1]}(s)"
        if k + "s" in have:
            return f"{k}(s)"
        if k + "es" in have:
            return f"{k}(es)"
        return k
    return {e: fold(k) for e, k in core.items()}

def main():
    occ = collections.defaultdict(list)     # strongs -> [(book, c, v, gi, raw english)]
    lemma = {}
    for bi, slug in enumerate(BOOKS):
        for f in sorted(glob.glob(f"{DATA}/{slug}-[0-9][0-9].json")):
            d = json.load(open(f, encoding="utf-8"))
            for v in d["verses"]:
                for gi, w in enumerate(v.get("words", [])):
                    n = str(int(re.sub(r"\D", "", w.get("s") or "") or 0))
                    if n == "0":
                        continue
                    lemma.setdefault(n, w.get("l") or w["g"])
                    occ[n].append((bi, d["chapter"], v["v"], gi, clean(w.get("e"))))
    buckets = collections.defaultdict(dict)
    for n, rows in occ.items():
        raw = collections.Counter(e for *_, e in rows if e)
        key = keys_for(raw)
        counts = collections.Counter(key[e] for *_, e in rows if e)
        # A rare rendering that just wraps a common one in a neighbour's words ("Since Paul",
        # "you a slave") is that rendering: fold it in, so "ways" counts real choices.
        main = [k for k, c in counts.most_common() if c >= 3]
        def core(k):
            return re.sub(r"\((?:e)?s\)$", "", k).lower()
        for k, c in list(counts.items()):
            if c >= 3:
                continue
            words = re.findall(r"[\w’']+", k.lower())
            hit = next((m for m in main if m != k and core(m).split() and all(t in words or t + "s" in words for t in core(m).split())), None)
            if hit:
                counts[hit] += counts.pop(k)
                key = {e: (hit if v == k else v) for e, v in key.items()}
        # A possessive is the same choice as its base word ("Jesus’" is "Jesus"), and so is the base word
        # with only little words around it ("When Jesus" is "Jesus").
        def fold_into(k, target):
            nonlocal key
            counts[target] += counts.pop(k)
            key = {e: (target if v == k else v) for e, v in key.items()}
        for k in list(counts):
            base = re.sub(r"[’']s?$", "", k).lower()
            if base != k.lower():
                target = next((m for m in counts if m != k and core(m) == base), None)
                if target:
                    fold_into(k, target)
        for k in sorted(counts, key=lambda x: counts[x]):
            if k not in counts:
                continue
            words = re.findall(r"[\w’']+", k.lower())
            if len(words) < 2:
                continue
            target = next((m for m, _ in counts.most_common() if m != k and core(m)
                           and core(m) in words and all(t in WRAP or t == core(m) for t in words)), None)
            if target:
                fold_into(k, target)
        # Where the BSB recasts the sentence ("what Jesus had said", "does he mean"), or the alignment
        # pins the word on a lone "for" or "what", there's no word-for-word rendering to count. Those
        # places go in one group (index -1, shown as "not translated word for word"), not in the ways.
        top = counts.most_common(1)[0][0].lower() if counts else ""
        main_func = top in FUNC
        loose = set()
        for k, c in counts.items():
            words = re.findall(r"[\w’']+", k.lower())
            if c <= 2 and (len(words) >= 3 or (len(words) == 1 and words[0] in FUNC and not main_func)):
                loose.add(k)
        for k in loose:
            counts.pop(k)
        order = [k for k, _ in counts.most_common()]
        idx = {k: i for i, k in enumerate(order)}
        for k in loose:
            idx[k] = -1
        buckets[int(n) // 100][n] = {
            "l": lemma[n], "n": len(rows),
            "r": [[k, counts[k]] for k in order],
            "o": [[b, c, v, gi, idx[key[e]] if e else -1] for b, c, v, gi, e in rows],
        }
    os.makedirs(f"{DATA}/words", exist_ok=True)
    for old in glob.glob(f"{DATA}/words/w-*.json"):
        os.remove(old)
    total = 0
    for b, entries in buckets.items():
        path = f"{DATA}/words/w-{b:02d}.json"
        json.dump(entries, open(path, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
        total += os.path.getsize(path)
    print(f"{len(occ)} words in {len(buckets)} files, {total // 1024} KB")

if __name__ == "__main__":
    main()
