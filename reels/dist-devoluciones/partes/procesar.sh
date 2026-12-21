#!/bin/bash
# arma las voces finales de assets/voice/ desde las tomas de partes/rec/ (recortadas a -45 dB por medir-tomas.sh),
# elegidas por el "oyó:" del STT (partes/rec/medidas.tsv, medidas UNA sola vez) y la duración. Primero se acortan los
# silencios internos (acorta), después se acelera (tempo). h1, n7, n9 y h11 se oyen dos veces con el MISMO archivo
# (parte 1 y parte 2).
cd "$(dirname "$0")/.."
mkdir -p assets/voice partes/tmp
rm -f assets/voice/*.wav
tal() { ffmpeg -loglevel error -y -i partes/rec/$1.wav -ar 48000 -ac 1 assets/voice/$2.wav; }
saca() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=PTS-STARTPTS[a];[0]atrim=$3,asetpts=PTS-STARTPTS[b];[a][b]acrossfade=d=0.01" -ar 48000 -ac 1 partes/tmp/c.wav && mv partes/tmp/c.wav assets/voice/$1.wav; }
# acorta el silencio interno n.º $2 (desde 0) de la voz $1 en $3 s (saca el centro del silencio)
acorta() { read a b <<< "$(ffmpeg -hide_banner -i assets/voice/$1.wav -af silencedetect=n=-38dB:d=0.1 -f null - 2>&1 | python3 -c '
import re,sys; t=sys.stdin.read(); i=[float(x) for x in re.findall(r"silence_start: ([\d.]+)",t)]; f=[float(x) for x in re.findall(r"silence_end: ([\d.]+)",t)]
L=[(x,y) for x,y in zip(i,f) if x>0.05]; x,y=L[int(sys.argv[1])]; c=(x+y)/2; d=float(sys.argv[2])/2; print(round(c-d,3), round(c+d,3))' $2 $3)"; saca $1 $a $b; }
tempo() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -af "atempo=$2" -ar 48000 -ac 1 partes/tmp/c.wav && mv partes/tmp/c.wav assets/voice/$1.wav; }
# ---- parte 1 ----
tal 01-hector-b   h1;  acorta h1 1 0.2;  tempo h1 1.16    # Héctor "Rubén, te pago. Menos las devoluciones." (P1 y Q4)
tal 02-ruben-a    r2                                      # (r1) Rubén "¿Qué devoluciones?" SIN atempo: el "qué" (0,06-0,15 s) está, separado por un pozo
ensancha() { ffmpeg -loglevel error -y -i assets/voice/$1.wav -filter_complex "[0]atrim=0:$2,asetpts=PTS-STARTPTS[a];[0]atrim=$2,asetpts=PTS-STARTPTS[b];anullsrc=r=48000:cl=mono,atrim=0:$3[s];[a][s][b]concat=n=3:v=0:a=1" -ar 48000 -ac 1 partes/tmp/c.wav && mv partes/tmp/c.wav assets/voice/$1.wav; }
ensancha r2 0.165 0.05                                     # (r1) 50 ms más de aire después del "qué" (las tomas nuevas 02-e/f lo pegaban más)
tal 03-hector-a   h3;  tempo h3 1.05                       # Héctor "Las del rincón."
tal 04-graciela-a g4;  acorta g4 0 0.15; tempo g4 1.16     # Graciela (altavoz) "Rubén, te descuento seis de pan dulce."
tal 05-ruben-a    r5;  tempo r5 1.05                       # Rubén "¿Las del rincón?" (las 4 tomas oyeron "la del rincón")
tal 06-graciela-a g6                                       # Graciela (altavoz) "Esas."
tal 07-nico-b     n7;  acorta n7 1 0.25; tempo n7 1.16     # Nico "Jefe, no hay aceite. ¿Pido?" (P4 y Q3)
tal 08-ruben-a    r8;  acorta r8 0 0.2;  tempo r8 1.12     # Rubén "Hay. En el rincón."
tal 09-nico-a     n9                                       # Nico "¿Eso cuenta?" (P4 y Q3)
tal 10-ruben-b    r10; acorta r10 0 0.1; tempo r10 1.08    # Rubén "Cuenta. En contra." (remate)
tal 11-hector-e   h11; acorta h11 0 0.1; tempo h11 1.06   # (r1) Héctor "Y en enero te devuelvo el pan dulce que sobre." (P5 y Q5; toma nueva, oyó "...al pan dulce que sobre")
tal 12-ruben-a    r12; tempo r12 1.06                      # Rubén "Al rincón. Se descuenta solo." (remate del remate)
# cartel: el narrador de los dist-* reusado ("Un sistema más tarde.", Rasalgethi, partes/narrador-original.wav) ×1,25.
# (r1) la toma propia 13-narrador-a ("Un sistema de devoluciones más tarde.", 2,9 s a ×1,12) se probó: con r2 sin atempo,
# r12 ×1,06 y la línea nueva de Héctor, la parte 2 + cierre quedaba < 50 % aun en 52 s. guion.txt y partes/13 dicen lo que suena.
ffmpeg -loglevel error -y -i partes/narrador-original.wav -af "atempo=1.25" -ar 48000 -ac 1 assets/voice/nar.wav
# ---- parte 2 ----
tal 14-graciela-b g14; acorta g14 1 0.15; tempo g14 1.15   # Graciela "Seis de pan dulce, aplastados. Foto y listo."
tal 15-ruben-a    r15; acorta r15 0 0.25; tempo r15 1.12   # Rubén "Hay. Volvió a la venta." (oyó "ahí volvió la venta")
tal 16-ruben-a    r16; acorta r16 0 0.15; tempo r16 1.1    # Rubén "Cuenta. A favor."
tal 17-ruben-c    r17; tempo r17 1.08                      # Rubén "Ya están descontadas." (17-c, la única con el "ya")
tal 18-ruben-c    r18; acorta r18 0 0.15; tempo r18 1.12   # Rubén "Cargalo. Se descuenta solo." (18-c oyó "cárgalo")
tal 19-ruben-b    r19; tempo r19 1.15                      # Rubén "Comentá devolución y te mando cómo funciona para tu distribuidora."
for f in assets/voice/*.wav; do printf "%s %s\n" $(basename $f .wav) $(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); done
