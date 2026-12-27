#!/bin/bash
# pk.sh nombre plano+dt ...: pv.sh con tiempos relativos a los beats (q3+0.3; p1 = 0)
cd "$(dirname "$0")"; N=$1; shift
./pv.sh "$(python3 partes/ts.py "$@")" $N
