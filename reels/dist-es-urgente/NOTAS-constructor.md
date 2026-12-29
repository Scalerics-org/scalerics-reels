# dist-es-urgente · notas del constructor (29-12) · wip en reel/dist-es-urgente

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 luces (dep, rin, cal, tar, gra) · 02 lugares: el depósito (x = 0), el rincón de Héctor (`RIN`, x = 30), la vereda del súper (x = 100), la rotisería (`GRAL`, x = 140) · 03 tarjetas ·
04 las etiquetas (`ET`), EL MURO (`MUROS`: x, z, capas, giro, altura de la etiqueta, torcida), LAS FILAS (`HOY_P`, `C_DIAS`), el pallet de Héctor (`ponerPallet`), telaraña, tablet, manos · 05 pantallas (`dibujarDias`, `dibujarHoy`, `dibujarTab`) · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render.
**CAM_0** es el encuadre madre (P1, P2, Q2, Q4). Cajas: una sola geometría instanciada (`cajasInst`); 11 a 19 dibujos por cuadro.

## Comandos (desde reels/dist-es-urgente)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py ; python3 partes/pausas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh ni gen.mjs durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 112 s de 300, 54 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`. d1 y h9 son el mismo archivo las dos veces. Se pidieron dos tomas más (c, d) de la 08, 16, 20 y 21: el STT no reconocía las primeras.
**Dudosas:** d8 (el STT oyó "Y sí dijo cuando puedas": la "Ese." es la primera palabra; pausas recortadas) · n21 "Para ayer." (0,51 s; el STT oyó solo "ayer") · r16 "El de hoy." (0,6 s; r2 y r16 suben y caen parecido) · r5 a 1,18 · h14 a 1,14 · cartel a 1,28 ("de entrega" y "más" con los tiempos del STT) · r23 (oye "Comenta", como siempre).

## Duración: 52,37 s
Parte 1 0-21,91 · cartel 21,91-24,31 · parte 2 24,31-49,42 · cierre 2,95. **Parte 2 + cierre 28,06 s = 54 %.**

| beat | s | qué |
|---|---|---|
| P1 | 0 | d1 0,06 · r2 1,36 · pausa 0,52 · d3 2,93 |
| P2 / P2i / P2d | 4,22 / 5,19 / 7,07 | "Este." 4,64 · ¡paf! 6,01 · r5 7,29 · n6 8,74 |
| P3 / P3d / P3h | 10,32 / 12,01 / 12,90 | r7 10,44 · "Ese." 12,23 · el pallet solo, 2,1 s |
| P4 | 15,01 | h9 15,21 · pausa 0,8 sin música · h10 16,99 |
| P5 | 19,16 | plata 2,75 s · Nico 19,88 · n11 20,18 · stinger 21,61 |
| Q1 / Q1c | 24,31 / 27,26 | g13 24,43 · h14 25,86 · viernes 28,71 · barrido 29,57 · martes 30,52 · Completo 31,12 (0,95 s) |
| Q2 / Q2t | 32,07 / 34,31 | d1 32,17 · r16 33,47 · tablet 1,95 s |
| Q3 / Q3b | 36,26 / 39,62 | h9 36,48 · r17 37,66 · gira 39,00 · h18 39,74 · rótulo 40,04 (1,75 s) |
| Q4 / Q4n / Q4r / Q4p | 41,79 / 44,84 / 45,61 / 48,27 | n19 42,21 · r20 43,73 · n21 44,98 · pausa 0,92 sin música · r22 46,41 · ¡paf! 48,27 (1,15 s) |
| C | 49,42 | r23 49,44 · URGENTE 49,88 · línea final 50,67 (1,7 s) |

## Qué cambió del plan
- **El muro:** 1 pallet arriba, 3, 4 y 3 adelante (11 contados). Se ven los once desde el cuadro 0; en la pausa la cámara retrocede muy poco: no aparece otra hilera.
- **Las etiquetas** miden 0,96 m (no 0,62): si no, no se leían en el cuadro 0. Rojo un poco más vivo (`#c4493d`).
- **La cámara madre** está a 2,95 m y mira hacia abajo: así el muro y los carteles quedan arriba de las cabezas. Los personajes se ven hasta las piernas.
- **¡Paf! de P2** cae sobre el segundo "urgente". La burbuja del inserto lleva la franja "Nico"; la de la telaraña, "Darío".
- **El rincón de Héctor** es un lugar aparte: Rubén y Darío ya están ahí en P4 y P5. Con una araña colgando.
- **P5:** Nico se asoma por atrás del pallet, no por el costado.
- **Q2:** la fila de HOY va al medio (tres hileras, como el muro) y el pallet de Héctor ocupa el lugar donde estaba el de Graciela. Los otros carteles, colgados atrás.
- **Miércoles:** los carteles pasan a JUEVES, LUNES y VIERNES (la fila del miércoles es la de HOY). La tablet de Rubén dice "Ayer · Completo".
- **Q3b** sin el Ruso ni la transpaleta (quedaban recortados por el borde). La fachada de Q3, sin el cartel del súper (se cortaba): lo dicen el chip y el cartón.
- **Q4n y Q4p** sin los carteles colgados; el cierre, con dos pallets de HOY para que se vea a Nico entero.
- Tablet de Q2t: se sumaron tres clientes inventados (fuentes.md).

## Mezcla y render
Voz-resto mínimo 13,7 LU (9,9 con máximos del tramo; mediana 23,0); sin voz, máximo -32,1. La música se corta en la pausa de P4 y en la de Q4 (de ~-35 a ~-47 dB). Mp4: -14,0 LUFS, pico -3,1 dBTP, loudnorm lineal. `check`: 0 errores (18 avisos).
El mp4 dejado es de REVISIÓN: 15 fps, 786 cuadros, 52,40 s, posterior al último cambio. El que se entrega va a 30: `bash paso10.sh`.

## Pasadas propias
- Armado: Rubén, Darío y Héctor cortados por los bordes, la etiqueta de Nico tapada por la gorra, su cara tapada por la burbuja, el rótulo de la plata sobre el cartón, la tablet cortada, cartel del súper cortado.
- Pasada 1 (cada 0,5 s con HTML): la burbuja de Graciela tapaba el renglón "Viernes", la mano de Nico tapaba la etiqueta en P5, Rubén y Darío le daban la nuca a la cámara al mirar a Nico, el celular de Héctor fuera de cuadro en Q3, el cartel VIERNES cortado en el cierre.
- Pasada 2 (mp4 de 15 fps: 8 cuadros por corte y cambio, y ampliaciones): Nico aparecía de golpe en P2, las manos del Ruso contra la boca (timón más bajo), la mano sobre los números de la tablet, etiqueta de P5 todavía tapada. Render nuevo, mirado cada 0,5 s: quedaba un pedacito de pulgar atravesando la tablet; corregido, con otro render (mirado cada 1 s y los cortes de 45,4 a 50,9).

## Dudoso
- Darío y Nico están muy cerca del borde izquierdo en el encuadre madre y en P2d.
- En P2 Nico entra por atrás de Darío: dos cuadros en que se los ve pegados.
- Las etiquetas de los costados del muro salen cortadas por el borde o quedan detrás de las cabezas; enteras y libres se leen seis o siete.
- "Miércoles 3 · Jueves 2 · Viernes 3" y las cajas de la tablet miden 48-50 px: chicos.
- En Q1, el celular ya muestra "¿Qué día?" en miniatura (no se lee en un teléfono).
- Q3: mucha fachada lisa arriba. Q3b: la burbuja pisa la boina.
- Q2t dura 1,95 s con cuatro nombres: se leen "HOY 4" y "Súper Héctor".
- Nadie escuchó las voces.

# Corrección r1 (29-12; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba
**53,33 s** · parte 1 0-22,59 · cartel 22,59-24,99 · parte 2 24,99-50,37 · cierre 2,96 · parte 2 + cierre 28,3 s = **53 %**. Beats en `T` (assets/tiempos3d.js).
- **VIERNES (Q4p):** etiqueta crema, letras y borde navy (`ET.vie`). La mano de Rubén entra por la derecha (`MANO_V`, `ETQ_V`), ¡paf! a 0,26 s del corte (`T.paf2`), se va, y Nico baja los ojos con el remito en la mano. En Q4 y Q4r Rubén ya no tiene el mate: una mano con la tablet y la otra libre.
- **¡Paf!:** `desde: 0` (antes se recortaba el golpe), en el contacto, las dos veces. En P2 cae entre los dos "urgente".
- **Martes de Héctor:** verde con tilde; solo cambia a "Completo". El viernes de Graciela pasa a "Queda 1 lugar" al tocarlo; su cabecera dice "10 cajas" (el monto no entraba).
- **Miércoles:** "HOY 4" con cuatro pallets, "Ayer" y "Jueves · Completo", "Viernes · 1 lugar" (fuentes.md).
- **Tablet del depósito:** "Depósito · martes", marco sin muesca (`marcoTab`), pie con puntos, un tic en el renglón 1.
- **P5:** "Se lo vendió otro" / "3 ventas así por mes"; 3,3 s; Nico asoma a 1,22 s. Sin telaraña en este plano; la etiqueta, agarrada con pulgar.
- **Vereda (Q3):** un solo plano, sin corte: Héctor gira en tres cuartos, baja el celular con la misma mano y dice "Pudiste." con la cara a la vista; el Ruso y la transpaleta siguen ahí. El cartel del súper, más chico y más abajo, llena la fachada; el chip dice "Martes, 10:30." y va abajo.
- **Tablets** agarradas con el pulgar por delante (`crearAgarre`, `ponerTablet`). **Carteles:** los tres días arriba y HOY colgado de una viga: nada se pisa ni cruza. Sin las marcas azules del piso.
- **P2:** Nico se corre a la izquierda, el rollo contra el pecho, y señala con el índice el pallet.
- **Cierre:** Rubén más cerca, cabeza y hombros; las tarjetas van sobre una franja navy de lado a lado.
- **Giros de Rubén (P4):** 35° menos, con más ojos, en ~0,4 s cada uno.
- **Bajas:** cejas de Nico más claras en Q4n y Q4p, sin la astilla del párpado de Rubén, la burbuja de "Para el viernes." se va antes de la mano, celular de P4 más adentro, URGENTE de Q4n sin tocar los bordes, n4 +1,5 dB y d3 -1 dB, línea final 0,25 s antes.
- **Voces nuevas** (STT: ver stt-uso.tsv; cada toma una vez; nadie las escuchó): "Ese de allá." sola salió corta y mal oída en las tres tomas (24-a, b, c: "y si ella", "ya", "ciudad"). **En lugar de pegarla a la c, se usa una toma nueva de la frase entera** (25-b, el STT oyó "ese día ya dijo cuando puedas"), con la pausa en 0,30 s: una sola voz, sin empalme. "Para ayer.": tomas e, f y g; el STT oyó "para hacer" en las tres (cerca de "asher"); va la e, 1,1 s.
- **No hecho:** "Entró el lunes pasado" sigue chico en la pantalla partida (ya se leyó en P3h) · no se dice en pantalla quién pone los lugares (está en la descripción).
- **Medidas:** voz-resto mínimo 10,2 LU (mediana 23,1); sin voz, máximo -32,0; mp4 -14,0 LUFS, pico -2,8 dBTP, lineal. `check`: 0 errores (antes de un último retoque en la pantalla de Graciela).
- **Render a 30 fps** (posterior al último cambio): 1601 cuadros, 53,37 s. Pasada cada 0,5 s y un cuadro antes y después de cada corte sobre snapshots; en el mp4, cada 0,5 s y 8 cuadros seguidos en cada corte y cambio. Ahí apareció el anillo del toque sobre "Martes" un cuadro antes (29,33): corregido y render rehecho; en ese último mp4 se miró ese tramo cuadro a cuadro y el resto cada 1 s.

# Retoque r2 (29-12; mismas voces, mismos cortes, 53,37 s)
- **Nico en P5:** el pulgar acostado sobre el borde de la etiqueta; ningún dedo parado.
- **"Este." (P2):** en lugar del índice, la mano abierta hacia el pallet. Se probaron tres direcciones del índice y todas se leían mal (para arriba, a su propio pecho o con la muñeca quebrada). **"Ese de allá.":** sigue el pulgar por arriba del hombro, un poco más adentro: ya no roza el borde.
- **Carteles del miércoles:** JUEVES, VIERNES, LUNES de izquierda a derecha; HOY, abajo al medio.
- **Bajas:** VIERNES girada hacia la derecha (la manga no tapa la V), la pared sin sombras (la "H"), sin líneas verdes del piso en Q4r.
- **No hecho (no se pidió):** celular de Héctor sin dedos, pulgar de Darío sobre un número de la tablet, giro de Rubén en 22,0.
- **Render a 30 fps** (posterior al último cambio): 1601 cuadros, -14,0 LUFS, pico -2,8 dBTP; voz-resto mínimo 10,2 LU; sin voz, máximo -31,8; check 0 errores. Mirado en el mp4: cada tramo tocado cuadro a cuadro (P2, P3d, P5, Q2, Q4, Q4r, Q4p; el cierre, 6 por segundo) y todo el reel cada 1 s.
