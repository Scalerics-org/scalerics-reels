cd /home/user/scalerics-reels/reels/dist-un-paquete
LIMPIO=1 VER=cam:5.34,1.3,-6.95,5.38,0.77,-3.7,53 SINAUDIO=1 node gen.mjs | grep listo; ./snap.sh 20.0 portada; cp renders/snap/portada/frame-00*.png portada-src/fondo-limpio-20.0.png
SINAUDIO=1 node gen.mjs | grep listo
FPS=15 bash paso10.sh
cd ../..; flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-un-paquete
