"""Guion -> voz, tiempos por palabra, efectos y música. Uso: python3 reels/voz.py videos/<nombre>"""
import json, os, re, subprocess, sys, tarfile, unicodedata, urllib.request
from difflib import SequenceMatcher
import numpy as np, sherpa_onnx, soundfile as sf

AQUI = os.path.dirname(os.path.abspath(__file__))
MODELOS = os.environ.get("REELS_MODELOS", os.path.join(AQUI, ".modelos"))
GH = "https://github.com/k2-fsa/sherpa-onnx/releases/download/"
ASR = "sherpa-onnx-nemo-fast-conformer-ctc-es-1424"
SR = 44100
rng = np.random.default_rng(7)

def modelo(tag, nombre):
    d = os.path.join(MODELOS, nombre)
    if not os.path.isdir(d):
        os.makedirs(MODELOS, exist_ok=True)
        tmp = d + ".tar.bz2"
        print("Descargando", nombre)
        urllib.request.urlretrieve(f"{GH}{tag}/{nombre}.tar.bz2", tmp)
        with tarfile.open(tmp) as t: t.extractall(MODELOS, filter="data")
        os.remove(tmp)
    return d

def norm(p):
    s = unicodedata.normalize("NFD", p.lower())
    return re.sub(r"[^a-z0-9]", "", "".join(c for c in s if unicodedata.category(c) != "Mn"))

def crear_tts(voz):
    d = modelo("tts-models", "vits-piper-" + voz)
    v = sherpa_onnx.OfflineTtsVitsModelConfig(model=f"{d}/{voz}.onnx", tokens=f"{d}/tokens.txt", data_dir=f"{d}/espeak-ng-data")
    return sherpa_onnx.OfflineTts(sherpa_onnx.OfflineTtsConfig(model=sherpa_onnx.OfflineTtsModelConfig(vits=v, num_threads=4)))

def crear_asr():
    d = modelo("asr-models", ASR)
    m = next(f for f in ("model.int8.onnx", "model.onnx") if os.path.exists(f"{d}/{f}"))
    return sherpa_onnx.OfflineRecognizer.from_nemo_ctc(model=f"{d}/{m}", tokens=f"{d}/tokens.txt", num_threads=4)

def oir(asr, x, sr):
    s = asr.create_stream(); s.accept_waveform(sr, np.concatenate([np.zeros(sr // 2, np.float32), x, np.zeros(sr // 2, np.float32)])); asr.decode_stream(s)
    pal = []
    for tok, t in zip(s.result.tokens, s.result.timestamps):
        t = max(0.0, t - .5)  # silencio añadido al inicio
        if tok[0] in " ▁" or not pal: pal.append([tok.strip(" ▁"), t])
        else: pal[-1][1:] = [pal[-1][1]]; pal[-1][0] += tok
    return [p for p in pal if norm(p[0])]

def tiempos(palabras, oidas, dur):
    """Inicio de cada palabra: el reconocido si coincide, si no interpolado por longitud."""
    a, b = [norm(p) for p in palabras], [norm(p[0]) for p in oidas]
    ini = [None] * len(a); ini[0] = 0.0
    for i, j, n in SequenceMatcher(None, a, b, False).get_matching_blocks():
        for k in range(n): ini[i + k] = max(0.0, oidas[j + k][1] - 0.04)
    pts = [i for i, v in enumerate(ini) if v is not None] + [len(a)]
    val = ini + [dur]
    for p, q in zip(pts, pts[1:]):
        peso = np.cumsum([0] + [len(x) + 2 for x in a[p:q]])
        for k in range(p + 1, q): ini[k] = val[p] + (val[q] - val[p]) * peso[k - p] / peso[-1]
    return ini

# ---- efectos sintetizados: sin derechos de terceros
def T(d): return np.arange(int(d * SR)) / SR
def ruido(d, lo, hi):
    n = int(d * SR); f = np.fft.rfft(rng.standard_normal(n)); q = np.fft.rfftfreq(n, 1 / SR)
    x = np.fft.irfft(f * ((q > lo) & (q < hi)), n); return x / np.abs(x).max()
def pings(d, n, lo, hi, disp):
    out = np.zeros(int(d * SR))
    for _ in range(n):
        i = int(rng.uniform(0, disp) * SR); t = T(d)[: len(out) - i]
        out[i:] += rng.uniform(.3, 1) * np.sin(2 * np.pi * rng.uniform(lo, hi) * t) * np.exp(-t * rng.uniform(18, 50))
    return out / np.abs(out).max()
def efecto(n):
    if n == "whoosh": t = T(.5); return .35 * ruido(.5, 300, 3500) * np.sin(np.pi * t / .5) ** 2
    if n == "golpe": t = T(.6); return .8 * np.sin(2*np.pi*(70*t + 6*(1-np.exp(-t*30)))) * np.exp(-t*12) + .28 * pings(.6, 6, 1500, 4200, .004)
    if n == "sello": t = T(.35); return .75 * np.sin(2*np.pi*85*t) * np.exp(-t*20) + .3 * ruido(.35, 200, 2500) * np.exp(-t*45)
    if n == "ding": t = T(1.1); return .28 * (np.sin(2*np.pi*1046*t) + .6*np.sin(2*np.pi*1568*t)) * np.exp(-t*5)
    if n == "tic": t = T(.08); return .5 * ruido(.08, 1500, 7000) * np.exp(-t*70)
    if n == "fuego": t = T(1.8); return .3 * ruido(1.8, 60, 700) * np.sin(np.pi*t/1.8)
    if n == "aire": t = T(1.5); return .28 * ruido(1.5, 1500, 9000) * np.minimum(t*20, 1) * np.exp(-t*2)
    if n == "subida": t = T(.9); return .16 * np.sin(2*np.pi*(260*t + 330*t*t)) * np.sin(np.pi*t/.9)
    if n == "quiebre": t = T(1.2); return .4 * pings(1.2, 70, 2200, 9000, .5) + .35 * ruido(1.2, 1800, 12000) * np.exp(-t*14)
    raise SystemExit("Efecto desconocido: " + n)

def musica(dur, bucle=False):
    out = np.zeros(int(dur * SR) + SR); beat = 60 / 104
    if bucle: beat = dur / (16 * max(1, round(dur / (16 * beat))))  # vueltas completas de acordes
    acordes = [(110, 130.8, 164.8), (87.3, 110, 130.8), (130.8, 164.8, 196), (98, 123.5, 146.8)]
    k = 0
    while k * beat < dur - .01:
        i = int(k * beat * SR); ac = acordes[(k // 4) % 4]; t = T(beat)
        out[i:i+len(t)] += .5 * np.sin(2*np.pi*(48*t + 3*(1-np.exp(-t*35)))) * np.exp(-t*11)
        if k % 4 == 0:
            tp = T(beat*4); env = np.minimum(tp*4, 1) * np.minimum((beat*4-tp)*4, 1)
            y = env * sum(np.sin(2*np.pi*f*tp) + .4*np.sin(2*np.pi*f*2.003*tp) for f in ac) * .09
            m = min(len(y), len(out)-i); out[i:i+m] += y[:m]
        for m in range(2):
            j = i + int(m * beat / 2 * SR); tt = T(.25)
            y = .13 * np.sin(2*np.pi*ac[(k*2+m) % 3]*4*tt) * np.exp(-tt*16); out[j:j+len(y)] += y[:max(0, len(out)-j)]
        k += 1
    n = int(dur * SR)
    if bucle: out[:SR // 2] += out[n:n + SR // 2]; return out[:n]  # la cola suena al volver a empezar
    out = out[:n]; f = int(.8 * SR); out[-f:] *= np.linspace(1, 0, f); return out

def main(carpeta):
    g = json.load(open(f"{carpeta}/guion.json", encoding="utf-8"))
    tts, asr = crear_tts(g["voz"]), crear_asr()
    os.makedirs(f"{carpeta}/salida", exist_ok=True)
    t0, escenas, voz, efx = 0.0, [], [], []
    for e in g["escenas"]:
        pal = e["texto"].split(); decir = g.get("decir", {})  # "decir": cómo se pronuncia una palabra
        dichas = [re.sub(r"\w+", lambda m: decir.get(m[0], m[0]), p, count=1).split() for p in pal]
        frase = " ".join(" ".join(d) for d in dichas); mejor = None
        for _ in range(g.get("tomas", 14)):  # la voz varía en cada toma: se queda la que mejor se entiende
            a = tts.generate(frase, sid=0, speed=g.get("velocidad", 1.0)); x = np.array(a.samples, dtype=np.float32)
            act = np.where(np.abs(x) > .01 * np.abs(x).max())[0]; x = x[max(0, act[0]-500): act[-1]+1800]
            oidas = oir(asr, x, a.sample_rate)
            nota = SequenceMatcher(None, norm(frase), norm("".join(p[0] for p in oidas)), False).ratio()
            if mejor is None or nota > mejor[0]: mejor = (nota, x, oidas)
            if nota == 1: break
        nota, x, oidas = mejor; dv = len(x) / a.sample_rate
        todos = tiempos([w for d in dichas for w in d], oidas, dv); pos = np.cumsum([0] + [len(d) for d in dichas])
        ini = [todos[k] for k in pos[:-1]]; dur = dv + e.get("pausa", .16)
        print(f"{t0:6.2f}s {e['id']:8} {nota:.0%} oído: {' '.join(p[0] for p in oidas)}")
        claves = {norm(c) for c in e.get("clave", [])}
        escenas.append({"id": e["id"], "color": e["color"], "ini": t0, "dur": dur,
                        "palabras": [{"t": p, "ini": round(i, 3), "clave": norm(p) in claves} for p, i in zip(pal, ini)]})
        y = np.interp(np.arange(int(dv*SR))/SR, np.arange(len(x))/a.sample_rate, x)
        voz.append((t0, y / np.abs(y).max() * .85))
        for nombre, cuando, mas in e.get("sfx", []):
            base = 0 if cuando == "inicio" else ini[[norm(p) for p in pal].index(norm(cuando))]
            efx.append((t0 + base + mas, efecto(nombre)))
        t0 += dur
    N = int(t0 * SR); v, s = np.zeros(N), np.zeros(N)
    for dst, items in ((v, voz), (s, efx)):
        for t, y in items:
            i = int(t*SR); y = y[:max(0, N-i)]; dst[i:i+len(y)] += y
    env = np.convolve(np.abs(v), np.ones(4410)/4410, "same"); duck = 1 - .55*np.clip(env*8, 0, 1)
    mezcla = v + .5*s + .3*musica(t0, g.get("bucle", False))[:N]*duck
    sf.write(f"{carpeta}/salida/audio.wav", mezcla/np.abs(mezcla).max()*.95, SR)
    json.dump({"dur": t0, "bucle": g.get("bucle", False), "escenas": escenas}, open(f"{carpeta}/salida/tiempos.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"Total {t0:.1f}s")

if __name__ == "__main__": main(sys.argv[1].rstrip("/"))
