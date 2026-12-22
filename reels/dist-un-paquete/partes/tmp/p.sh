cd /home/user/scalerics-reels/reels/dist-un-paquete
ts(){ python3 -c "print(','.join('%.2f'%($1+i*0.5) for i in range(int(($2-$1)/0.5)+1)))"; }
P=$1; o=$2
./snap.sh "$(ts $o 26.2)" ${P}a; ./snap.sh "$(ts $(python3 -c "print(26.5+$o)") 52.45)" ${P}b; ./hojas.sh renders/snap/${P}a; ./hojas.sh renders/snap/${P}b
