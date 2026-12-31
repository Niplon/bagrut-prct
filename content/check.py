import re, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from content import SETS
def sents(p):
    p = p.replace("Dr. ", "Dr.@@")
    s = re.split(r'(?<=[.?!])\s+(?=["A-Z])|(?<=[.?!]")\s+(?=["A-Z])', p)
    return [x.replace("@@", " ") for x in s]
def norm(ok): return ok if ok and isinstance(ok[0][0], list) else [ok]
def match(txt, alts):
    w = re.findall(r"[a-z0-9']+", txt.lower())
    return any(all(any(a in w for a in g[0].split("|")) for g in alt) for alt in alts)
if __name__ == "__main__":
    for s in SETS:
        tot = 0
        for pt in s["parts"]:
            wc = sum(len(p.split()) for p in pt["paras"]); full = " ".join(pt["paras"])
            print(s["id"], pt["title"], wc, "words", len(pt["qs"]), "q", sum(q["p"] for q in pt["qs"]), "pts")
            for w, _ in pt["gloss"]: assert w in full, w
            for i, q in enumerate(pt["qs"]):
                tot += q["p"]; para = pt["paras"][q["w"]-1]; S = sents(para)
                for e in q["ev"]: assert any(e in x for x in S), (s["id"], i, e)
                if q["t"] in ("mc","two"):
                    assert len(q["tr"]) == len(q["o"]) and all((q["tr"][k] == "") == (k in q["a"]) for k in range(len(q["o"]))), (s["id"], i)
                    assert len(q["a"]) == (1 if q["t"]=="mc" else 2)
                elif q["t"] == "open":
                    q["ok"] = norm(q["ok"])
                    for a in q["ans"].split(" / "): assert match(a, q["ok"]), (s["id"], i, a)
                else:
                    for a, k in zip(q["ans"], q["ok"]): assert match(a, norm(k)), (s["id"], i, a)
                    assert not match(q["ans"][0], norm(q["ok"][1])) or not match(q["ans"][1], norm(q["ok"][0])), (s["id"], i, "swap")
        if "vocab" in s:
            for v in s["vocab"]:
                tot += 6; assert len(set(d[1] for d in v["defs"])) == 3
                for it in v["items"]: assert it.removeprefix("to ") in s["he"], it
                print("   ", [(d, v["items"][n-1]) for d, n in v["defs"]])
        if "writing" in s:
            w = s["writing"]; n = len(w["model"].split()); tot += w["pts"]; print("   model words", n); assert w["min"] <= n <= w["max"], n
        print("   total", tot); assert tot == 100, tot
