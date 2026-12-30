# ts.py beat+dt / beat-dt ...: tiempos absolutos separados por coma (para snap.sh). p1 = 0, fin = el cartel
import re,json,sys
s=open('assets/tiempos3d.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',s).group(1)); T['p1']=0; T['fin']=float(re.search(r'P1 = ([\d.]+)',s).group(1))
print(','.join('%.3f'%(T[re.split(r'[+-]',a)[0]]+float(re.search(r'[+-][\d.]+$',a).group())) for a in sys.argv[1:]))
