# taller-salgo-manana · notas del constructor (31-12) · wip en reel/taller-salgo-manana

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades y luces · 02 auto (`baul: true`: cola hueca, `porton` con bisagra, `pisoF` piso falso, pozo) y manos · 03 tarjetas · 04-mundo taller, `CARGA` (siete piezas, `d` adentro / `p` en el piso, `ponerCarga(f)`), reposeras, sombrilla (`abrir(ab)`), motor (x = 90), cocina (x = 60) · 04b manos y cámara · 05 tablet y celular · 06 poses · 07 burbujas, CÁMARAS y PLANOS · 08 render y `globos()`.
**CAM_0** = encuadre madre (P1, P3, Q2, Q4, Q4r) · **CAM_M** = la correa (P4i y Q2i) · **CAM_5A → CAM_5B** = la trampa y el general · **CAM_5Q** = el general de Q4.
**La trampa:** la pared es de color plano, igual que `scene.background`; hasta 0,22 s después de que la cámara arranca, el taller y el auto están ocultos (`trampa`, 08). No ponerle sombra a la pared.

## Comandos (desde reels/taller-salgo-manana)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde partes/rec (los .wav de rec no van a git; las voces finales sí)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 81 s de 300, 38 tomas, una vez cada una
Dos tomas por línea; de la 09 y la 16 se pidieron dos más (c, d). Toma y recortes en `partes/procesar.sh`. w1, m6 y g9 son el mismo archivo cuando vuelven.
**Dudosas:** o16 "Ya está. La mirada es gratis." son DOS tomas pegadas ("Ya está." de la d, el resto de la a: el STT oyó "ya está" y "la mirada de gratis"): es el remate, oírla primero · g9 (oyó "Sí está bien acá") · o17 (oyó "Comenta", como siempre) · m5: a oyó "Dale auxilio", se usa la b.

## Duración: 51,27 s
Parte 1 0-21,64 · cartel 21,64-24,27 · parte 2 24,27-48,27 · cierre 3,0. **Parte 2 + cierre 27,0 s = 52,7 %.** Beats exactos en `T` (assets/tiempos3d.js).

| beat | s | beat | s |
|---|---|---|---|
| P1 (w1 0,05 · recorre 2,41 · o2 3,11) | 0 | Q1 (w11 24,82) / Q1g | 24,27 / 25,96 |
| P2 Maxi / P2w Walter | 4,16 / 5,94 | Q1t celular (Sí 27,99 · turno 29,08 · reserva 30,43) | 27,37 |
| P3 (17:30 · 18:10 en 8,16 · 19:00 en 9,01 · rueda 9,31) | 7,31 | Q2 (o13 31,25 · m14 32,32) / Q2i / Q2o | 31,05 / 33,62 / 34,95 |
| P4 / P4i la correa / P4o Óscar | 10,06 / 12,21 / 13,64 | Q2t tablet (fecha 37,01) / Q3 | 36,21 / 38,16 |
| P4f (FLOP 16,08) | 15,66 | Q4 (w1 40,37) / Q4e ojos (o16 43,99) | 40,31 / 42,87 |
| P5 (cámara atrás 18,44-19,34 · plata 19,24 · g9 19,89) | 16,80 | Q4r (FLOP 46,32) / Q4f (llega 46,82 · g9 46,94) / C | 45,92 / 46,46 / 48,27 |

## Qué cambió del plan
- **Los tres riesgos anduvieron** (baúl, cuadro 0, la playa que era un taller). Textos y guion hablado, sin cambios.
- **Graciela no está adentro del auto en P1 ni en Q4** (el plan lo permitía): la carga la tapaba entera.
- Walter de remera a rayas y sin campera ni corbata; Graciela de manga corta: es verano.
- **P2 son dos planos** (Maxi / Walter, que señala abajo). En P3 Walter no está.
- P3: los otros dos autos casi no se ven (los tapan la columna y el auto): las burbujas mudas salen del borde izquierdo.
- P5b: la playa va delante del auto y el auto está con la trompa hacia la cámara y el capó abierto. No están las valijas.
- La plata: cuatro renglones, 2,4 s. La burbuja final de Graciela va abajo a la izquierda, para que se vea la sombrilla.
- "BOX 1" pintado en el piso, para que la franja de abajo no quede vacía.
- El FLOP final se oye antes de verse (0,14 s) y la cámara gira hacia él. La carga pierde la sombrilla y una reposera en el medio del giro.

## Mezcla
Voz-resto mínimo 10,9 LU (10,3 con máximos del tramo; mediana 25,4); sin voz, máximo -30,7 (el salto de las cosas en 9,0 s y el FLOP de 46,5 s pasan -31 por 0,3). La música se corta seca en el FLOP de P4, en la mirada de Q4 y no vuelve hasta el cierre. `check`: 0 errores.
**Mp4 de REVISIÓN:** 15 fps, 769 cuadros, -13,9 LUFS, pico -3,1 dBTP, lineal, posterior al último cambio de imagen y sonido. Falta el de 30: `bash paso10.sh`.

## Pasadas propias
- Armado: burbujas sobre la cara de Maxi y de Óscar, auto chico, "BOX 1" cortado, vidrio del portón encima del celular a pantalla llena, heladerita tapando a Graciela, caras cortadas por el borde.
- Pasada 1 (cada 0,5 s y un cuadro por lado de cada corte): título encima de la burbuja, reposera sobre la cara de Maxi, tarjetas del cierre encimadas, "Sábado 9" al ras, sombrilla tapada en el remate final, nucas en vez de caras en el FLOP.
- Pasada 2 (mp4 anterior: cada 0,5 s y 8 cuadros por corte): la trompa y el tablero asomaban en P5a, ceja sobre los lentes, Maxi al ras. Render nuevo, mirado igual: sin defectos nuevos.

## Dudoso
- Nadie escuchó las voces (arriba).
- En P3 las cosas pasan volando por delante de Maxi y del mate de Óscar (2-4 cuadros).
- En P5b el rótulo tapa las piernas y la heladerita, y la burbuja tapa media sombrilla (se ve entera 0,7 s antes).
- Las suelas de los sentados se ven como dos cajas marrones de frente. En Q4f el borde de la sombrilla roza la frente de Óscar.
- En el encuadre madre Walter y Óscar quedan casi al ras de los costados. El celular y la tablet arrancan medio vacíos (0,6 s).
