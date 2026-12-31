"""content.py -> site/data.js (the page's data) and content/script.json (what record.py reads aloud).
Run: python content/build.py"""
import json, os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
from content import SETS, TOPICS
from check import sents, norm
SITE = os.path.join(HERE, "..", "site", "data.js")
def read(name): return json.load(open(os.path.join(HERE, name), encoding="utf-8"))
def write(name, data):
    with open(os.path.join(HERE, name), "w", encoding="utf-8", newline="\n") as f: json.dump(data, f, ensure_ascii=False, indent=0)
times = read("times.json")
def cur(t): return re.sub(r'(^|[\s(])"', r'\1“', t).replace('"', '”').replace("'", "’")
R = ["I","II","III","IV","V","VI"]; N = ["one","two","three","four","five","six"]
def say(t):
    t = re.sub(r"\b[Pp]aragraph (VI|IV|V|III|II|I)\b", lambda m: "paragraph " + N[R.index(m.group(1))], t)
    return t.replace("TWO","two").replace("ONE","one").replace("THREE","three").replace("Tick","Tick")
def dot(t): return t if t[-1] in ".?!" else t + "."
script, data = [], []
for s in SETS:
    d = dict(id=s["id"], paper=s["paper"], n=s["n"], parts=[]); k = 0
    for pi, pt in enumerate(s["parts"]):
        S = [[x for x in sents(p)] for p in pt["paras"]]
        for i, ss in enumerate(S):
            segs = ([[pt["title"] + ".", .8]] if i == 0 else []) + [[x, .4] for x in ss]
            script.append([f'{s["id"]}-t{pi+1}p{i+1}', segs, 1 if i == 0 else 0])
        full = [x for ss in S for x in ss]
        for w, _ in pt["gloss"]: assert any(w in x for x in full), ("gloss crosses a sentence", w)
        P = dict(title=cur(pt["title"]), paras=[[cur(x) for x in ss] for ss in S], gloss=[[cur(a), b] for a, b in pt["gloss"]], qs=[])
        for q in pt["qs"]:
            k += 1; q = dict(q); para = S[q["w"]-1]
            q["ev"] = sorted({j for e in q["ev"] for j, x in enumerate(para) if e in x}); q["q"] = cur(q["q"])
            if "o" in q: q["o"] = [cur(o) for o in q["o"]]
            if "leads" in q:
                q["leads"] = [cur(x) for x in q["leads"]]; q["ans"] = cur(q["ans"]) if isinstance(q["ans"], str) else [cur(a) for a in q["ans"]]
                q["ok"] = norm(q["ok"]) if q["t"] == "open" else [norm(o) for o in q["ok"]]; q.pop("tail", None)
            if re.match(r"[A-Z\"“]", q["why"]) and not re.search("[א-ת]", q["why"]): q["why"] = cur(q["why"])
            P["qs"].append(q)
            segs = [[f"Question {k}. Paragraph {N[q['w']-1]}.", .5], [say(q["q"]), .7]]
            if "o" in q: segs += [[f"{N[j].capitalize()}. {dot(o)}", .55] for j, o in enumerate(q["o"])]
            else:
                segs += [[q["ins"].capitalize(), .4]] + ([[l.rstrip() + "...", .4] for l in dict.fromkeys(q["leads"]) if l])
            script.append([f'{s["id"]}-q{k}', segs, None])
        d["parts"].append(P)
    if "vocab" in s:
        d["vocab"] = []
        for v in s["vocab"]:
            k += 1; d["vocab"].append(dict(t="match", p=6, items=v["items"], defs=[list(x) for x in v["defs"]], he=[s["he"][i.removeprefix("to ")] for i in v["items"]]))
            script.append([f'{s["id"]}-q{k}', [[f"Question {k}. Match three of the words to the definitions.", .6], ["The words.", .4]] + [[f"{N[j].capitalize()}. {dot(i)}", .45] for j, i in enumerate(v["items"])] + [["The definitions.", .5]] + [[dot(x[0]).capitalize(), .8] for x in v["defs"]], None])
    if "writing" in s:
        w = dict(s["writing"]); [w.__setitem__(a, cur(w[a])) for a in ("topic","model")]; w["yes"] = [cur(x) for x in w["yes"]]; w["no"] = [cur(x) for x in w["no"]]
        d["writing"] = w; script.append([f'{s["id"]}-w', [["Writing.", .4], [s["writing"]["topic"], .6], [f"Write {w['min']} to {w['max']} words.", .3]], None])
    data.append(d)
write("script.json", script)
js = "// Built from content.py by build.py. Original texts in the format of the Bagrut papers.\nconst SETS = " + json.dumps(data, ensure_ascii=False, indent=1) + ";\nconst TOPICS = " + json.dumps([cur(t) for t in TOPICS], ensure_ascii=False, indent=1) + ";\n// Start of each sentence in the recordings, in seconds.\nconst TIMES = " + json.dumps(times) + ";\n"
with open(SITE, "w", encoding="utf-8", newline="\n") as f: f.write(js)
print(len(script), "recordings,", sum(len(t.split()) for _, S, _ in script for t, _ in S), "words;", len(js), "bytes")
