#!/bin/bash
# hojas-mp4.sh [desde=0]: un cuadro del MP4 final cada 0,5 s (renders/hm/h*.png, 8x3)
cd "$(dirname "$0")"; mkdir -p renders/hm; rm -f renders/hm/*
ffmpeg -loglevel error -y -ss ${1:-0} -i renders/parrilla-lo-que-pida-final.mp4 -vf "fps=2:round=up,scale=270:-1,drawtext=text='%{pts\:flt}':x=5:y=5:fontsize=22:fontcolor=red:box=1:boxcolor=white@0.6,tile=8x3" renders/hm/h%d.png; ls renders/hm
