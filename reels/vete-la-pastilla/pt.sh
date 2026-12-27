#!/bin/bash
# pt.sh nombre "p1b+0.4 rot+0.5 P2+0.3 ...": pv.sh con tiempos relativos a los beats
cd "$(dirname "$0")"
L=$(node --input-type=module -e 'import {T,P1,P2,DUR} from "./assets/tiempos3d.js"; const B={...T,P1,P2,DUR,z:0}; for(const k in B) if(Array.isArray(B[k])) B[k]=B[k][0]; console.log(process.argv[1].split(/\s+/).map(e=>{const m=e.match(/^([A-Za-z]\w*?)([+-][\d.]+)?$/); return (B[m[1]]+Number(m[2]||0)).toFixed(3)}).join(","))' "$2")
echo "$L"; ./pv.sh "$L" "$1"
