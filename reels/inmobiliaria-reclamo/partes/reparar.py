# (r3) reparar.py <wav...>: interpola las muestras sueltas caídas a ~0 entre dos vecinas grandes del mismo signo
# (vienen de algunas tomas de Gemini; el clic de los 20 ms ya lo saca rec() en procesar.sh). Reescribe el archivo.
import subprocess, sys, array
for f in sys.argv[1:]:
    b = subprocess.run(["ffmpeg", "-loglevel", "error", "-i", f, "-f", "s16le", "-ac", "1", "-ar", "48000", "-"], capture_output=True).stdout
    x = array.array("h"); x.frombytes(b); n = 0
    for i in range(1, len(x) - 1):
        p, c, q = x[i - 1], x[i], x[i + 1]
        if abs(p) > 300 and abs(q) > 300 and (p > 0) == (q > 0) and abs(c) < 0.2 * min(abs(p), abs(q)): x[i] = (p + q) // 2; n += 1
    if n:
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-f", "s16le", "-ar", "48000", "-ac", "1", "-i", "-", f], input=x.tobytes(), check=True)
        print(f, "reparadas", n)
