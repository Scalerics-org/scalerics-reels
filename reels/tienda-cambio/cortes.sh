#!/bin/bash
# cortes.sh: cuadros a 30 fps (pasos de 0,033 s, ±0,1 s) alrededor de cada corte; hojas en renders/snap/cortes-N/
cd "$(dirname "$0")"
LISTA=$(node -e '
const s=require("fs").readFileSync("assets/tiempos3d.js","utf8"); const T=JSON.parse(s.match(/export const T = (\{.*\});/)[1]); const P1=+s.match(/P1 = ([\d.]+)/)[1], P2=+s.match(/P2 = ([\d.]+)/)[1];
const c=[T.p1b,T.p1c,T.p1d,T.p1e,T.p2,T.p2c,T.p3,T.p3d,T.p4,T.p4b,T.p4c,T.p4i,T.p4e,T.p4f,T.p4g,P1,P2,T.q1t,T.q1i,T.q1b,T.toca1,T.conf,T.q2,T.q2i,T.q2c,T.q2d,T.q3,T.q3i,T.q3e,T.q4,T.q4c,T.q4g,T.qc];
console.log(c.map(x=>[-3,-2,-1,0,1,2,3].map(k=>(Math.round(x*30)/30+k/30).toFixed(3)).join(",")).join(" "))')
i=0; lote=""; n=0
for g in $LISTA; do lote="$lote${lote:+,}$g"; n=$((n+1)); if [ $n = 6 ]; then ./snap.sh "$lote" cortes-$i > /dev/null 2>&1; ffmpeg -loglevel error -y -pattern_type glob -i "renders/snap/cortes-$i/frame-*.png" -vf "scale=240:-1,tile=7x6" -frames:v 1 renders/snap/cortes-$i/hoja.png; i=$((i+1)); lote=""; n=0; fi; done
[ -n "$lote" ] && { ./snap.sh "$lote" cortes-$i > /dev/null 2>&1; ffmpeg -loglevel error -y -pattern_type glob -i "renders/snap/cortes-$i/frame-*.png" -vf "scale=240:-1,tile=7x6" -frames:v 1 renders/snap/cortes-$i/hoja.png; }
ls renders/snap/cortes-*/hoja.png
