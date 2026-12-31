"""Records the read-aloud MP3s with Kokoro (English voice af_heart).

  python content/record.py            record only what is new or changed
  python content/record.py a1-q3 g2-w record these again
  python content/record.py --list     show what would be recorded

Needs: pip install kokoro-onnx soundfile numpy, ffmpeg on the PATH, and two files from
https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
(kokoro-v1.0.onnx and voices-v1.0.bin) in the folder models/."""
import hashlib, json, os, subprocess, sys, tempfile
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, "..")
AUDIO, MODELS = os.path.join(ROOT, "site", "audio"), os.path.join(ROOT, "models")
sys.path.insert(0, HERE)
import build  # refreshes script.json first
def key(segs): return hashlib.sha1(json.dumps(segs, ensure_ascii=False).encode("utf-8")).hexdigest()[:12]
script, done, times = build.read("script.json"), build.read("recorded.json"), build.read("times.json")
ask = [a for a in sys.argv[1:] if not a.startswith("-")]
todo = [x for x in script if (x[0] in ask if ask else done.get(x[0]) != key(x[1]) or not os.path.exists(os.path.join(AUDIO, x[0] + ".mp3")))]
print(len(todo), "to record:", " ".join(x[0] for x in todo))
if todo and "--list" not in sys.argv:
    import numpy as np, soundfile as sf
    from kokoro_onnx import Kokoro
    k = Kokoro(os.path.join(MODELS, "kokoro-v1.0.onnx"), os.path.join(MODELS, "voices-v1.0.bin"))
    for name, segs, skip in todo:
        sr, at, starts = 24000, .15, []; parts = [np.zeros(int(.15 * sr), dtype=np.float32)]
        for i, (text, pause) in enumerate(segs):
            a, sr = k.create(text.replace('"', ""), voice="af_heart", speed=0.9, lang="en-us")
            if skip is not None and i >= skip: starts.append(round(at, 2))
            parts += [a.astype(np.float32), np.zeros(int(pause * sr), dtype=np.float32)]; at += len(a) / sr + pause
        with tempfile.TemporaryDirectory() as tmp:
            wav = os.path.join(tmp, "a.wav"); sf.write(wav, np.concatenate(parts), sr)
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", wav, "-ac", "1", "-b:a", "48k", os.path.join(AUDIO, name + ".mp3")], check=True)
        if skip is not None: times[name] = starts
        done[name] = key(segs); build.write("recorded.json", done); build.write("times.json", times)
        print(name, round(at, 1), "seconds", flush=True)
    subprocess.run([sys.executable, os.path.join(HERE, "build.py")], check=True)
