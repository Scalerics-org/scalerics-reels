cd /home/user/scalerics-reels/reels/dist-un-paquete
flock /tmp/hyperframes.lock node prev.mjs "8.3,8.6" renders/prev/cf 5.4,1.32,-1.05,5.4,1.24,-2.05,36
flock /tmp/hyperframes.lock node prev.mjs "8.3,8.6" renders/prev/c3 6.2,1.35,-1.3,5.4,1.24,-2.05,36
flock /tmp/hyperframes.lock node prev.mjs "8.3" renders/prev/cp 6.45,1.3,-2.1,5.4,1.24,-2.05,36
flock /tmp/hyperframes.lock node prev.mjs "8.3" renders/prev/ci 4.3,1.4,-1.75,5.4,1.24,-2.05,36
ffmpeg -loglevel error -y -i renders/prev/cf/hoja.png -i renders/prev/c3/hoja.png -i renders/prev/cp/hoja.png -i renders/prev/ci/hoja.png -filter_complex "hstack=4,scale=iw*1.2:-1" renders/prev/cerca.png
