#!/bin/bash
# ks.sh nombre beat+dt ...: snap.sh (con capa HTML) con tiempos relativos a los beats
cd "$(dirname "$0")"; N=$1; shift; ./snap.sh "$(python3 - "$@" <<'P'
import re,json,sys
g=open('assets/tiempos3d.js').read(); T=json.loads(re.search(r'const T = (\{.*?\});',g).group(1)); T['p1']=0; T['P1']=float(re.search(r'P1 = ([\d.]+)',g).group(1)); T['q1']=float(re.search(r'P2 = ([\d.]+)',g).group(1))
print(','.join('%.3f'%(T[re.split(r'[+-]',a)[0]]+float(re.search(r'[+-][\d.]+$',a).group())) for a in sys.argv[1:]))
P
)" $N
