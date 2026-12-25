#!/bin/bash
# cxc.sh nombre desde hasta: la capa 3D cuadro por cuadro (30 fps), hojas de 24 (8x3) en renders/prev/<nombre>/cN.png
cd "$(dirname "$0")"
flock /tmp/hyperframes.lock node prev.mjs "$(python3 -c "
a,b=$2,$3
i=round(a*30)
print(','.join('%.4f'%(k/30+.001) for k in range(i,round(b*30))))")" renders/prev/$1 2>&1 | grep "ERROR"
rm -f renders/prev/$1/hoja.png; ffmpeg -loglevel error -y -pattern_type glob -i "renders/prev/$1/t-*.png" -vf "scale=250:-1,drawtext=text='%{n}':x=5:y=5:fontsize=24:fontcolor=red,tile=8x3" renders/prev/$1/c%d.png; ls renders/prev/$1 | grep ^c
