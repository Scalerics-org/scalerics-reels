#!/bin/bash
# pasada.sh <desfase> <nombre>: snapshots de todo el reel cada 0,5 s (en tandas de 35) y hojas
cd "$(dirname "$0")/../.."
for k in 0 1 2; do t=$(python3 -c "print(','.join(f'{x*.5+$1:.2f}' for x in range($k*35,min(103,($k+1)*35))))"); ./snap.sh "$t" $2$k; ./hojas.sh renders/snap/$2$k; done
