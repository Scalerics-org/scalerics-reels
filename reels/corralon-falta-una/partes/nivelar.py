# nivelar.py: mide la momentánea máxima de cada línea en assets/audio/stem-voz.wav (después de MEDIR=1 node gen.mjs) y corrige
# partes/ganancias.json hacia -11,5 LUFS en la mezcla final. Correr dos veces, con gen.mjs en el medio.
import subprocess, re, json, os
g = float(open("assets/audio/ganancia.txt").read()); s = open("assets/tiempos3d.js").read()
T = json.loads(re.search(r"T = (\{.*?\})", s).group(1)); L = json.loads(re.search(r"LEN = (\{.*?\})", s).group(1))
o = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", "assets/audio/stem-voz.wav", "-af", f"volume={g}dB,ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
M = [(float(a), float(b)) for a, b in re.findall(r"t:\s*([\d.]+)\s+TARGET.*?M:\s*(-?[\d.]+)", o)]
p = "partes/ganancias.json"; G = json.load(open(p)) if os.path.exists(p) else {}
for k in L:
    if k == "nar": continue
    m = max(v for t, v in M if T[k] + 0.1 <= t <= T[k] + L[k] + 0.2); d = -11.5 - m; G[k] = round(G.get(k, -1) + max(-4, min(4, d * 1.4)), 2); print(k, round(m, 1), "->", G[k])
json.dump(G, open(p, "w"))
