#!/bin/bash
# ver-mp4.sh: hojas del mp4 final en renders/v/ (m = 3,75 cuadros por segundo; c = 6 cuadros seguidos alrededor de cada corte)
cd "$(dirname "$0")/.."; mkdir -p renders/v; rm -f renders/v/*; F=renders/estetica-estoy-llegando-final.mp4
ffmpeg -loglevel error -y -i $F -vf "fps=3.75,scale=216:-1,drawtext=text='%{pts\:flt}':x=4:y=4:fontsize=20:fontcolor=red,tile=10x5" renders/v/m%d.png
python3 - <<'P'
import subprocess
ts=sorted(set(float(x) for x in subprocess.run(['python3','cortes.py'],capture_output=True,text=True).stdout.split(',')[1::2]))
e='+'.join(f'between(n,{round(t*30)-3},{round(t*30)+2})' for t in ts)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','renders/estetica-estoy-llegando-final.mp4','-vf',f"select='{e}',scale=160:-1,drawtext=text='%{{pts\\:flt}}':x=3:y=3:fontsize=16:fontcolor=red,tile=12x8",'-vsync','0','renders/v/c%d.png'])
P
