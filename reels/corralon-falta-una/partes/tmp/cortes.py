# tres cuadros (-0,03 / +0,01 / +0,07 s) alrededor de cada corte, en tandas de 36
import re, json
s = open('assets/tiempos3d.js').read(); T = json.loads(re.search(r'T = (\{.*?\})', s).group(1))
c = {v for k, v in T.items() if re.match(r'(p[1-4]|q[1-4])[a-z]?$|c$', k)} | {float(re.search(r'P%d = ([\d.]+)' % i, s).group(1)) for i in (1, 2)}
t = [x for v in sorted(c) for x in (v - .03, v + .01, v + .07)]
for i in range(0, len(t), 36): print(','.join(f'{x:.2f}' for x in t[i:i + 36]))
