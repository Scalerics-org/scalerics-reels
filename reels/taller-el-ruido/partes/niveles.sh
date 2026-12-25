#!/bin/bash
# niveles.sh: medir.py, medir-sfx.py y, en 500 Hz-4 kHz, el TAC del termo, los "tac" de Walter y las palmadas (con el fondo 0,15 s antes)
cd "$(dirname "$0")/.."; python3 medir.py | sed -n 2p; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav | grep "pasa\|máx"
python3 - <<'P'
import re,json,subprocess
s=open('assets/tiempos3d.js').read(); g=lambda n:json.loads(re.search(r'const %s = (.*?);'%n,s).group(1)); T,A,P=g('T'),g('TAC'),[.54,1.55]
run=lambda st,n,l:(print(n,end=' ',flush=True),subprocess.run(['python3','partes/banda.py','assets/audio/stem-%s.wav'%st]+[str(round(x,2)) for x in l]))
for n,k in (('TAC P3','tac1'),('TAC Q1','tac2'),('TAC celular','tac3'),('TAC tablet','tac4')): run('resto',n,[T[k]+a for a in A['real']])
run('voz','tac Walter',[T['w1']+a for a in A['w1']]+[T['w3']+a for a in A['w3']])
for k in('w10','w10b'): run('resto','palmadas',[T[k]+p for p in P]); run('resto','  fondo',[T[k]+p-.15 for p in P])
P
