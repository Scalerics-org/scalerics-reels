# cortes.py: tiempos de un cuadro antes y uno después de cada corte (para snap.sh)
import re,json
s=open('partes/src/07-escena.js').read(); g=open('assets/tiempos3d.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1))
P1=float(re.search(r'P1 = ([\d.]+)',g).group(1)); P2=float(re.search(r'P2 = ([\d.]+)',g).group(1))
c=[T[k] for k in re.findall(r'P\("\w+", T\.(\w+), ',s)]+[P1,P2,T['p2b'],T['p2c']]
print(','.join('%.3f'%x for t in sorted(c) for x in (t-0.034,t+0.005)))
