#!/bin/bash
# ts.sh nombre beat+dt ...: snap.sh con tiempos relativos a los beats
cd "$(dirname "$0")"; N=$1; shift; ./snap.sh "$(python3 partes/ts.py "$@")" $N
