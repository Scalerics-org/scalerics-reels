#!/bin/bash
# pk.sh nombre plano+dt ...: pv.sh con tiempos relativos a los beats (q3+0.3)
cd "$(dirname "$0")"; N=$1; shift
./pv.sh "$(python3 - "$@" <<'P'
import re,json,sys
T=json.loads(re.search(r'const T = (\{.*?\});',open('assets/tiempos3d.js').read()).group(1))
print(','.join('%.3f'%(T[a.split('+')[0]]+float(a.split('+')[1])) for a in sys.argv[1:]))
P
)" $N
