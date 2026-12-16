# titila.py <mp4> [a-b ...]: parpadeo cuadro a cuadro (z-fighting). Por cada cuadro i y cada zona (franjas de 1/10 del alto),
# compara i con sus vecinos: marca si |i - (i-1)| y |i - (i+1)| son grandes y |(i-1) - (i+1)| chico (el cuadro "salta" y vuelve).
import subprocess, sys, numpy as np
mp4 = sys.argv[1]; tramos = [tuple(map(float, a.split("-"))) for a in sys.argv[2:]] or [(0, 999)]
W, H = 108, 192
for a, b in tramos:
    raw = subprocess.run(["ffmpeg", "-loglevel", "error", "-ss", str(max(0, a - 0.05)), "-t", str(b - a + 0.1), "-i", mp4, "-vf", f"scale={W}:{H},format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
    F = np.frombuffer(raw, np.uint8).reshape(-1, H, W).astype(np.float32)
    malos = []
    for i in range(1, len(F) - 1):
        for z in range(10):
            r = slice(z * H // 10, (z + 1) * H // 10)
            d1 = np.abs(F[i][r] - F[i - 1][r]).mean(); d2 = np.abs(F[i][r] - F[i + 1][r]).mean(); d0 = np.abs(F[i - 1][r] - F[i + 1][r]).mean()
            if min(d1, d2) > 1.5 and min(d1, d2) > 2.5 * d0 + 0.6: malos.append((round(max(0, a - 0.05) + i / 30, 2), z, round(min(d1, d2), 1), round(d0, 1)))
    print(f"{a}-{b}: {len(F)} cuadros, marcados {len(malos)}", malos[:12])
