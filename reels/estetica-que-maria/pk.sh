#!/bin/bash
# pk.sh nombre plano+dt ...: pv.sh con tiempos relativos a los beats (q3a+0.3)
cd "$(dirname "$0")"; N=$1; shift
./pv.sh "$(python3 - "$@" <<'P'
import re,json,sys
T=json.loads(re.search(r'const T = (\{.*?\});',open('assets/tiempos3d.js').read()).group(1)); T['p1']=0; T['q2m']=T['m20']; T['q2i']=T['q2i']; T['fin']=float(re.search(r'P1 = ([\d.]+)',open('assets/tiempos3d.js').read()).group(1))
print(','.join('%.3f'%(T[re.split(r'[+-]',a)[0]]+float(re.search(r'[+-][\d.]+$',a).group())) for a in sys.argv[1:]))
P
)" $N
