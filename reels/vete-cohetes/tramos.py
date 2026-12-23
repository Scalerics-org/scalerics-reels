# tramos.py: todos los cuadros (cada 2, a 15 fps) de los tramos tocados en r3 + antes y después de cada corte
import re,json
t=open('assets/tiempos3d.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',t).group(1)); P1=float(re.search(r'P1 = ([\d.]+)',t).group(1))
R=[(T['p2'],T['p2i']),(T['p3'],T['rot']+.2),(T['p4']-.1,T['p4s']+.2),(T['q5'],T['llega']+.15),(T['q5g'],T['w14']+.15),(T['c'],T['c']+1.1)]
x=set(); [x.add(round((int(a*30)+i)/30,3)) for a,b in R for i in range(0,int((b-a)*30)+1,2)]
for v in sorted(x): print(v)
