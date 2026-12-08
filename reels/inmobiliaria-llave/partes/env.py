# env.py <wav> [a b]: RMS en dB cada 20 ms (para encontrar dónde cortar)
import sys, subprocess, struct, math
f = sys.argv[1]; a = float(sys.argv[2]) if len(sys.argv) > 2 else 0; b = float(sys.argv[3]) if len(sys.argv) > 3 else 99
pcm = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f, "-f", "s16le", "-ac", "1", "-ar", "8000", "-"], capture_output=True).stdout
n = len(pcm) // 2; s = struct.unpack(f"<{n}h", pcm[:n*2]); W = 160
out = []
for i in range(0, n - W, W):
    t = i / 8000
    if t < a or t > b: continue
    r = math.sqrt(sum(v*v for v in s[i:i+W]) / W) / 32768
    out.append(f"{t:.2f}:{20*math.log10(r+1e-9):.0f}")
print(" ".join(out))
