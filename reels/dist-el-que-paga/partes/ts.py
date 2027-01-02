# ts.py beat+dt ...: tiempos absolutos separados por coma (para snap.sh)
import re,json,sys
T=json.loads(re.search(r'const T = (\{.*?\});',open('assets/tiempos3d.js').read()).group(1))
print(','.join('%.3f'%(T[a.split('+')[0]]+float(a.split('+')[1])) for a in sys.argv[1:]))
