# comprimir.py <in.wav> <out.wav> <deja_s> [umbral_dB]: acorta cada silencio interno (silencedetect) a `deja` segundos
import subprocess, re, sys, wave, struct
ent, sal, deja = sys.argv[1], sys.argv[2], float(sys.argv[3]); um = sys.argv[4] if len(sys.argv) > 4 else "-38"
txt = subprocess.run(["ffmpeg", "-hide_banner", "-i", ent, "-af", f"silencedetect=n={um}dB:d={deja}", "-f", "null", "-"], capture_output=True, text=True).stderr
a = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", txt)]; b = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", txt)]
w = wave.open(ent); sr = w.getframerate(); n = w.getnframes(); ch = w.getnchannels(); sw = w.getsampwidth(); dat = w.readframes(n); w.close()
mues = list(struct.unpack("<%dh" % (n * ch), dat))
cortes = [(s, e) for s, e in zip(a, b) if s > 0.03 and e < n / sr - 0.03 and e - s > deja]
out = []; pos = 0
for s, e in cortes:
    i0 = int((s + deja / 2) * sr); i1 = int((e - deja / 2) * sr)   # (r1) deja `deja` s de silencio (antes sacaba `deja`)
    out += mues[pos * ch:i0 * ch]; pos = i1
out += mues[pos * ch:]
w = wave.open(sal, "w"); w.setnchannels(ch); w.setsampwidth(sw); w.setframerate(sr); w.writeframes(struct.pack("<%dh" % len(out), *out)); w.close()
print(f"{ent}: {len(cortes)} silencios → {deja}s ({n/sr:.2f} → {len(out)/ch/sr:.2f})")
