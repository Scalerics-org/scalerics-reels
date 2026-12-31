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

# Corrección r1 (31-12; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, cambios, dudoso)
**52,77 s** · parte 1 0-22,36 · cartel 22,36-24,99 · parte 2 24,99-49,79 · cierre 2,98 · **parte 2 + cierre 27,78 s = 52,6 %**. Beats en `T` (assets/tiempos3d.js).
- **A1, montaje:** nada vuela. Cada cosa desaparece del baúl y cae 22 cm en su lugar del piso (`ponerCarga(f)`: f = segundos desde que salió). El rollo cae después del bolso; la azul antes que la marrón (M6); la rueda asoma del pozo y cae.
- **A2, sentados:** rodilla a 90°, pantorrilla y zapato en el piso (Walter, Graciela, Óscar); reposera más corta y baja; falda nueva. Los pies de Graciela van en el piso, no sobre la heladerita: de frente volvían a verse solo las suelas.
- **M5, la carga:** cabina más alta (`cab.scale.y`), pila hasta el techo y por encima de las cabezas, con dos piezas nuevas (rollo y pelota); Walter y Óscar 10 cm más afuera.
- **M3** llaves enganchadas al puño · **M4** la sombrilla pasa entre las dos reposeras, el bolso sin manijas adentro · **M7** en vez de los autos, dos clientes en el lugar de Walter (Sergio a las 18:10, Héctor a las 19:00, de ELENCO), mudos · **M9** la sombrilla y una reposera faltan desde Q4r · **M10** burbuja de Graciela arriba de la sombrilla.
- **M8:** la playa se ve limpia 0,72 s con la cámara quieta (~0,9 s contando el final del movimiento). Rótulo en dos renglones, abajo.
- **Bajas de arte hechas:** celular de P5a claro, giro de cabezas en el FLOP, tajos irregulares en la correa, rueda de Q2 más lenta, pie de la sombrilla, mano de Walter, textos del celular, taco de la tablet, entrada de la tarjeta, sello de la portada. En P4o, Q2o y Q4e Óscar está 30 cm más al centro (el parante blanco parecía un gorro); en P4o no se ven el rollo, la heladerita ni la rueda.
- **Guion:** chip "Antes: lunes 28 de diciembre.", "Aviso automático", "5 días antes de salir", plata = tildes × 2.400, "no salís." y "el lunes." en rojo apagado, descripción, fuentes.
- **Sonido:** tics con pasabajos y tope de pico, ninguno en la mirada; olas y gaviota +5,5 dB sobre el techo, 0,2 s casi mudos después del corte; "Ya está." +3 dB y 0,4 s de pausa; rueda, chip de la correa y línea final corridos; ambiente en el celular. Walter sonríe con la boca cerrada.
- **Medidas:** voz-resto mínimo 11,7 LU (11,3 con máximos del tramo; mediana 25,6); sin voz, máximo -30,8 (el FLOP final). `check` 0 errores. STT: nada nuevo (81 s).
- **Pasadas:** snapshots cada 0,5 s y a ambos lados de cada corte (salieron el rollo flotando sin el bolso, el parante sobre la cabeza de Óscar, el neumático en P4o); después, sobre el mp4, cada 0,5 s, los cortes y P3 cuadro por cuadro (salió la rueda cruzando el mate: corregida, render nuevo).
- **Sin hacer:** el FLOP final se sigue oyendo antes de verse · Walter no está en el general de Q4 · "La mirada es gratis." sin toma nueva ("es" se oye poco) · los puntos medidos en BAJA de guion 11 y 12.
- **Dudoso:** nadie escuchó las voces · "9 en la semana:" y "sin cobrar" miden 41 px · en P3 los clientes mudos quedan pegados al borde izquierdo · en el FLOP Walter y Óscar quedan de tres cuartos de espaldas.

# Retoque r2 (31-12; mismas voces). Manda sobre lo de arriba
**52,67 s** · parte 1 0-22,55 · cartel 22,55-25,18 · parte 2 25,18-49,68 · cierre 2,99 · parte 2 + cierre 27,49 s = **52,2 %**. Beats en `T`.
- **N1, apoyabrazos:** 7 cm más bajos y `APOYA(per, pr, silla, lado)`: el antebrazo va horizontal por encima (Walter, Graciela dos manos, Óscar). · **N2:** palma abierta detrás del teléfono (`PALMAS.wI`), el brazo llega a esa muñeca. · **N3:** palo 30 cm más alto en el piso (`estirar(e)`) y la tela sube antes de ensancharse. · **N4:** antebrazo visible desde la manga y mano con nudillos.
- **Rótulo de la plata:** tres renglones (54 px el más chico, "sin cobrar" 76), entra en 19,65 y queda 2,9 s; la burbuja, en 20,10. Q3 dura 0,2 s menos. La playa sin rótulo queda 0,31 s con la cámara quieta (~0,6 s contando el final del movimiento).
- **Bajas hechas:** llavero unido, base de la sombrilla, zapatos de Óscar enteros, "Jefe, / ¿y la de auxilio?", FLOP final 0,08 s antes de verse (la cámara sale con él), rueda de Q2 más lenta, heladerita fuera de la reposera, filas de la tablet con escala, general final más cerca y sombrilla más alta, "Ya está." +1,5 dB, fuentes.
- **Sin hacer:** la rodilla de Walter (N9), Walter en el general final, "es gratis" (sin voces nuevas).
- **Render FINAL a 30 fps, el que vale** (posterior al último cambio): h264 1080x1920 + aac, 1580 cuadros, 52,67 s, -14,0 LUFS, pico -3,0 dBTP, normalización lineal; 6 min 51 s. `check` 0 errores. Voz-resto mínimo 7,5 LU (el arranque de "Se está bien acá" sobre la cola del FLOP); sin voz, máximo -31,3.
- Mirado cada 0,5 s y 8 cuadros por corte y cambio, las nueve hojas: sin defectos nuevos. Portada rehecha.
- **Dudoso:** nadie escuchó las voces (primero "Ya está. La mirada es gratis.").
