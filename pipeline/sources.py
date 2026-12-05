"""Measurements for Study › Q and other sources, from the Gospel Parallels data.

Reads public/data/parallels/g-*.json (built by parallels.py) and writes public/data/sources.json:
  double   passages in Matthew and Luke but not Mark (the "double tradition"), with how much of
           Luke's wording matches Matthew's word for word
  overlap  passages where Mark has a version, but Matthew and Luke agree with each other more than
           either agrees with Mark (the "Mark-Q overlaps")
  minor    passages taken from Mark where Matthew and Luke still share wording Mark doesn't have
           (the "minor agreements"), counted in Greek words
"""
import glob, json, os

HERE = os.path.dirname(os.path.abspath(__file__))
PAR = os.path.join(HERE, "..", "public", "data", "parallels")
OUT = os.path.join(HERE, "..", "public", "data", "sources.json")
LITTLE = {"G3588", "G2532", "G1161", "G1063", "G846", "G1722", "G1519", "G3754"}  # the, and, but, for, he, in, into, that


def words(p, g):
    return [w for v in p["cols"][g] for w in v["words"]]


def main():
    ps = {}
    for f in glob.glob(os.path.join(PAR, "g-*.json")):
        ps.update(json.load(open(f, encoding="utf-8")))
    order = sorted(ps.values(), key=lambda p: (int("".join(c for c in p["n"] if c.isdigit())), p["n"]))
    double, overlap, minor, seen = [], [], [], set()
    for p in order:
        c, pr = p["cols"], p["pairs"]
        key = json.dumps(p["refs"], sort_keys=True)
        if key in seen:
            continue
        seen.add(key)
        if "mt" in c and "lk" in c and "mk" not in c:
            L = words(p, "lk")
            same = sum(1 for _, _, k in pr["mt|lk"] if k == "v")
            double.append({"n": p["n"], "title": p["title"], "refs": p["refs"], "words": len(L), "same": same,
                           "pct": round(100 * same / max(len(L), 1))})
        elif all(g in c for g in ("mk", "mt", "lk")):
            mt_mk = {b for _, b, _ in pr["mk|mt"]}
            lk_mk = {b for _, b, _ in pr["mk|lk"]}
            M, L = words(p, "mt"), words(p, "lk")
            hits = [(a, b) for a, b, k in pr["mt|lk"]
                    if k == "v" and a not in mt_mk and b not in lk_mk and M[a]["s"] not in LITTLE]
            mkmt = sum(1 for *_, k in pr["mk|mt"] if k == "v")
            mklk = sum(1 for *_, k in pr["mk|lk"] if k == "v")
            row = {"n": p["n"], "title": p["title"], "refs": p["refs"], "agree": len(hits)}
            # More shared between Matthew and Luke alone than with Mark: a second version, not edits of Mark.
            if len(hits) >= 5 and len(hits) > 0.5 * min(mkmt, mklk):
                overlap.append({**row, "withMark": min(mkmt, mklk)})
            elif hits:
                minor.append({**row, "words": [M[a]["g"] for a, _ in hits]})
    # Mark's favourite connective: εὐθύς / εὐθέως, "immediately" (not the adjective "straight").
    imm = {}
    for g, book in (("mt", "matthew"), ("mk", "mark"), ("lk", "luke")):
        n = words_ = 0
        for f in sorted(glob.glob(os.path.join(HERE, "..", "public", "data", f"{book}-[0-9][0-9].json"))):
            for v in json.load(open(f, encoding="utf-8"))["verses"]:
                for w in v.get("words", []):
                    words_ += 1
                    if w["s"] in ("G2117", "G2112") and "straight" not in w["e"].lower():
                        n += 1
        imm[g] = {"n": n, "words": words_}
    total = sum(d["words"] for d in double)
    same = sum(d["same"] for d in double)
    out = {"double": double, "doubleWords": total, "doublePct": round(100 * same / max(total, 1)),
           "overlap": overlap, "minor": minor, "minorWords": sum(m["agree"] for m in minor),
           "immediately": imm}
    json.dump(out, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
    print(f"{len(double)} double-tradition passages ({out['doublePct']}% word for word), "
          f"{len(overlap)} Mark-Q overlaps, {len(minor)} passages with minor agreements ({out['minorWords']} words)")


if __name__ == "__main__":
    main()
