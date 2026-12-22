# corralon-falta-una · notas del constructor (22-12) · sin commit

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html, assets/audio/mezcla.wav). Dos cosas se ARMAN con
partes (editar las partes, nunca el resultado):
- `./mk.sh` → `assets/tres.js` = `partes/tmp/t-head.js` (render, luces, galpón) + `t-mundo.js` (living, 49 baldosas, hueco, cajas,
  cartón, botas, muebles) + `t-elenco.js` (personajes, tarjetas) + `t-pantallas.js` (tienda, tablet, textos de globos y rótulos) +
  `t-escena.js` (cámaras `CAMS`, orden de planos) + `t-poses.js` + `t-render.js` (renderAt, dónde va cada globo).
- `python3 partes/tmp/mkgen.py` → `gen.mjs` = `g-beats.js` (tiempos) + `g-html.js` (capa plana) + `g-sonido.js` + trozos de los gen.mjs
  de corralon-camion y taller-el-rayon.

## Comandos (desde reels/corralon-falta-una)
```
bash partes/procesar.sh                    # assets/voice/ desde las tomas elegidas (no llama al STT)
python3 partes/tmp/mkgen.py; ./mk.sh; node gen.mjs   # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems
python3 medir.py; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # después de MEDIR=1
./pv.sh "t1,t2" nombre                     # solo la capa 3D · ./snap.sh "t1,t2" nombre && ./hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
FPS=15 bash paso10.sh                      # render de revisión; sin FPS va a 30
```
Portada: `LIMPIO=1 VER=portada SINAUDIO=1 node gen.mjs; FULL=1 flock /tmp/hyperframes.lock node prev.mjs 0.9 renders/prev/por` → copiar
`t-000.90.png` a `portada-src/fondo-limpio.png`, `SINAUDIO=1 node gen.mjs`, y desde la raíz `node herramientas/portada.mjs
corralon-falta-una` (necesita el mp4 final). No correrlo durante un render: cambia tiempos3d.js.

## Voces (2 tomas por línea, medidas una vez: 78 s de STT; sin oído humano)
m1 01-b · g2 02-a (la b: "una casa") · m3 03-a · g4 04-a · m5 05-a (la b: "Spring") · g6 06-b (la a sin "De") · p7 07-a · t8 08-b
(pausa 0,41 → 0,32; P4 y Q4) · m9 09-b · p11 11-b · m12 12-a (pausa → 0,24) · p13 13-a · g14 14-b (pausa → 0,36) · m15 15-b · g16
16-a · m17 17-b · g18 18-a · p19 19-b · m20 20-b · g21 21-b ×1,05 (pausa → 0,12) · narrador de tienda-paysandu ×1,05.

## Tiempos: 51,7 s
Parte 1 0-21,0 · cartel 21,0-23,39 · parte 2 23,39-48,61 · cierre 48,61-51,7. **Parte 2 + cierre 28,3 s = 55 %.** Los de cada plano, en
`assets/tiempos3d.js` (T). Pausa antes de "Es prima." 0,70 s; antes de "No lo muevas." 0,60 s; el pie levantado 0,95 s de plano.

## Decisiones y cambios respecto del plan
- **Tonos:** crema #efeee5 y tostado #c4a27a (el #c9ad8c del plan, apenas más oscuro). Se distinguen a 170 px de ancho.
- Las paredes no hacen sombra (daban medio piso gris). Vetas suaves: las primeras parecían rajaduras.
- La baldosa mide 60 x 60 de verdad: en los planos enteros de Pepe asoma un borde tostado alrededor de los zapatos. En los
  insertos las botas la tapan casi toda.
- P2e: las etiquetas van en la tapa de las cajas, sobre una lona navy, con una baldosa de cada partida.
- Q2: Gustavo está adelante del mostrador, al lado de la pila. Q4: Mónica no está en el primer plano; aparece en el sillón.
- El dedo en el celular es un anillo de toque, no una mano. La funda del celular de Mónica es verde (navy no se veía).
- El color del pantalón de Pepe en los insertos es el gris del personaje, no navy.

## Pasadas propias (snapshots con la capa HTML)
1. Cada 0,5 s desde 0,02: push-in de P1 cortaba a los dos y la burbuja tapaba a Mónica; balde y llana asomando en los cenitales; cola de
   la burbuja sobre el ojo de Gustavo (Q2); Gustavo parpadeaba hablando; caras cortadas en P2q, P3k, P4p; Tito tapado por el casco; cartel
   verde vacío un instante; el iris abría sobre el texto. Corregido.
2. Cada 0,5 s desde 0,27 + 3 cuadros en cada corte: la maza tapaba la baldosa (P2r, P3b), casco cortado en Q4p, Pepe cortado en Q1, chip
   y burbuja encimados en el cuadro 0. Corregido y vuelto a mirar en los segundos tocados.

## Render r1 (15 fps, revisión) y lo que cambió después
`FPS=15 bash paso10.sh`: captura 12 min 54 s; `renders/corralon-falta-una-final.mp4` (copia en `-r1.mp4`), 51,73 s, -13,96 LUFS, pico
-3,15 dBTP. medir-sfx sobre el mp4: máximo sin voz -31,0. Mezcla: voz-resto mediana 25,7 LU, mínimo 11,4. check: 0 errores.
**Ya corregido en las partes y en tres.js, todavía NO en el r1** (sale en el próximo render): el foco colgado asomaba detrás del chip en
el cuadro 0 (0-1,7 s); la maza cortada en el borde (6,2-7,0); el puf lejos de los pies (44,5-45,6); Mónica parpadeaba en la pausa (9,1).
Portada: hecha y mirada (fondo limpio con `CAM_PORTADA`, el hueco queda arriba del texto).

## Dudas para los revisores
- Voces sin oído humano: g4 ("Es la misma.": el STT oyó "y la misma"), m5 ("prima", sin el "Es"), p13 (sin el "Te"), g21 ("Comentá").
- En P4 el borde tostado se ve alrededor de los zapatos de Pepe antes de que levante el pie: adelanta un poco el chiste.
- P2r (8,8-9,4): techo arriba y piso liso abajo, el cuadro con menos contenido.
- El precio del pizarrón queda detrás de las burbujas de Gustavo (1,8; 38,1; 40,4 s).
- "+10 % para cortes" va a ~50 px y las etiquetas de la pila a ~40 px: lo más chico que hay que leer.

Los stems (MEDIR=1) quedaron en `renders/stems/` para no engordar el repo; medir.py los busca en assets/audio (volver a correr MEDIR=1).
