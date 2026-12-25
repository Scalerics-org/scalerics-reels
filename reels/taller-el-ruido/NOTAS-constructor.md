# taller-el-ruido · notas del constructor (25-12) · wip en reel/taller-el-ruido

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se
arma con `./mk.sh` (nunca tocar assets/tres.js): 01 luces · 02 auto y taller · 03 tarjetas · 04 mundo nuevo (termo, cabina de frente en x = 60, asiento de
atrás en x = 80, esquina en x = 110, `rueda()` = el termo que rueda) · 05 pantallas (celular con visor real, tablet, papel en x = 140) · 06 poses · 07 burbujas,
cámaras y PLANOS · 08 render, `globos()`, `asiento()`, cinturón y miniaturas de los videos (se sacan una vez con la misma escena).
`TAC` en gen.mjs: los tres golpes de cada voz, medidos con `partes/golpes.py`, y los del termo (0 / 0,41 / 0,82 s: el mismo ritmo).

## Comandos (desde reels/taller-el-ruido)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p3i+0.4 q3t+1   # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```
@@RESTO@@
