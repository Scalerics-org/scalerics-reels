# medir-huecos.py: música sola y SFX solos (momentánea, con la ganancia final + el bus) en los tramos sin voz
import subprocess, re
g = float(open("assets/audio/ganancia.txt").read()) + 6
def mom(f):
    out = subprocess.run(["ffmpeg", "-hide_banner", "-nostats", "-i", f, "-af", f"volume={g}dB,ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return [(float(a), float(b)) for a, b in re.findall(r"t:\s*([\d.]+)\s+TARGET.*?M:\s*(-?[\d.]+)", out)]
V, Mu, Sx = mom("assets/audio/stem-voz.wav"), mom("assets/audio/stem-musica.wav"), mom("assets/audio/stem-sfx.wav")
def tramo(L, a): xs = [m for t, m in L if a <= t < a + 0.5]; return max(xs) if xs else -99
t = 0.0; filas = []
while t < V[-1][0]:
    v, mu, sx = tramo(V, t), tramo(Mu, t), tramo(Sx, t)
    if v < -40: filas.append((t, mu, sx))
    t += 0.5
print("tramos sin voz:", len(filas))
for t, mu, sx in filas: print(f"{t:5.1f}s música {mu:6.1f}  sfx {sx:6.1f}")
print("SFX máx en todo el reel:", max(m for _, m in Sx))
