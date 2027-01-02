# ferreteria-no-lo-use · notas del constructor (02-01) · wip en reel/ferreteria-no-lo-use

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades, tarjetas, manos (de ferreteria-la-etiqueta) · 02 mostrador, cajas, valijas, charco, LA CASA (x = 40, `AGUJERO`, `CRUZ`, `CUADRO`), EL ESTANTE (x = 20) · 03 celular y tablet · 04 cámara · 05 personajes, **EL POLVO**, el agua, globos, cámaras, PLANOS · 06 poses (`negar`: la misma sacudida en P1, P3 y Q4) · 07 render.
**CAM_N0** = encuadre madre (P1, P3, Q2, Q2s, Q4, Q4f) · CAM_G Gustavo · CAM_W / CAM_W4 Walter desde el lado de Gustavo · CAM_T el toc, toc · CAM_AG la pared.

## Lo riesgoso (probado primero): anduvo
- **El polvo** (`05-escena.js`): `crearGranos` sortea una sola vez, con semilla, 96 granitos en cuatro tandas (una por cada ida de la cabeza); `ponerGranos` los mueve con gravedad en función pura de t, caen por los costados y quedan apoyados en la caja y el mostrador. Más 18 copitos difusos (`ponerCopos`) y la manchita (`MANCHA`), que se ve en P1, P2, P2w, P4 y todavía en P3. Colores ladrillo (#b9532f, #cc6b45, #dc8a66): sin crema, para que no parezca caspa. Se lee a 360 px de ancho.
- **Lo pegado a Walter** (`MUGRE`, `ensuciar(n)`): 0 limpio, 1 P1-P4, 2 Q2 (también la cara). Son motas chicas concentradas: con manchas grandes parecían lunares u óxido.
- **La nube** (Q2, `ponerNube`): tapa a Gustavo unos 0,35 s y baja; le quedan motas en la nariz.

## Comandos (desde reels/ferreteria-no-lo-use)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde partes/rec (los .wav de rec y tomas no van a git; las voces finales sí)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./ful.sh igual, en grande · ./cxc.sh nombre desde hasta
./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.
