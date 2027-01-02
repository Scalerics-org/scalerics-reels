# dist-el-que-paga · notas del constructor (02-01) · wip en reel/dist-el-que-paga

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades y luces (dep, cal, cam) · 02 **EL CARTEL DEL DUEÑO** (`retrato()`, `cartT`, `CART_H` / `CART_R`), depósito (x = 0), vereda del súper (x = 100), costado del camión (x = 200) · 03 tarjetas · 04 la pila (`KB`, `ponerPila(n, …)`), el bolsillo (`BOL_L`, `HALO`, `RAYAS`), celulares, manos · 05 pantallas (escala `CE`) · 06 personajes y poses (`puesto()`: lugares L y R; `M_OTRO`, `M_ADENTRO`, `M_CARTEL`) · 07 burbujas, rótulos, cámaras, PLANOS · 08 render y `globos()`.
**CAM_E** = encuadre madre (P1, P2, P2b, P3, Q1, Q1v, Q4); **CAM_ED**, el mismo en el depósito (Q5). P1 y Q4 usan la misma cámara, lugares y pila; cambia el push (3 %) según la duración.

## Comandos (desde reels/dist-el-que-paga)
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

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 68 s de 300, 40 tomas, una vez cada una
Dos tomas por línea; de la 01 y la 03 se pidieron dos más (en a y b el STT no oía la frase entera). Toma, tempo y recortes en `partes/procesar.sh`. u1 (P1, P2), h2 (P1, P2, P3, Q4) y u3 (P1, Q4) son el mismo archivo.
**Para oír primero:** h2 "No está." (suena cuatro veces: que no parezca burla) · u10 (el STT oyó "el celular del que pala") · h11 (oyó "me lo dejo": que se oiga de-JÓ) · h8 (oyó "se va alegrar": elisión normal) · r6 "Héctor." (que no suene a pregunta; se acortó la pausa interna de la "ct") · u1, u12 y p14 (que suenen a la misma frase). r18: oye "Comenta", como siempre.

## Duración: 52,1 s
Parte 1 0-19,89 · cartel 19,89-22,09 · parte 2 22,09-49,08 · cierre 3,0. **Parte 2 + cierre 30,0 s = 58 %.** Beats exactos en `T`.

## Qué cambió del plan
- Cartel: "Un link de pago más tarde…" (coordinador).
- **El retrato se reconoce** (probado primero): boina inclinada, lentes redondos y cejas blancas; en el de Rubén, pelado, orejas y bigote. El inserto de P2 es el cartel 3D de la puerta visto de cerca, no un lienzo aparte. En P1 se alcanza a leer si uno lo busca.
- "DISTRIBUIDORAS" dura 1,3 s (no 1,4): se va justo cuando entra "No está.", si no lo tapaba.
- Cajas de 0,35 × 0,27 × 0,26 m, para que entre la pila entre los dos. Las etiquetas "12 cajas" / "Quedan 6" / "Quedan 0" van pegadas a la base, sin guía.
- El camión es solo el costado, con "DISTRIBUIDORA / RUBÉN" en dos renglones arriba de las cabezas.
- "pagados" mide 148 px y el "14", 240 (el plan pedía 180 para todo): a 180 no entraba con aire. "Pagado ✓": la tilde va arriba, en un círculo.
- Depósito: pared azul más clara que la del plan (`#5f7eab`), para que recorte la camisa navy de Rubén.
- En el cierre el cartel está corrido 13 cm a la derecha, para que se lea al lado de la cara.
- La pila y el cartel de la portada van aparte (`LIMPIO`): sin cartel, y las dos filas de abajo lisas (se transparentaba "FIDEOS" atrás del título).

## Mezcla
Voz-resto mínimo 13,0 LU (12,3 con los máximos del tramo; mediana 22,3); sin voz, máximo -31,2. La música se corta después de "Héctor." y no vuelve hasta el cartel; se corta en el bolsillo (26,0-29,3) y en la pausa de Q5, hasta el cierre. SFX: solo de los que ya estaban en el repo.

## Pasadas propias
- Armado: cabezas contra el borde, textos pasados de la tarjeta, puño hueco en la mano del celular, halo del bolsillo, etiqueta encima de "FIDEOS".
- Pasada 1 (snapshots cada 0,5 s): rayitas de vibración que seguían en "Me lo dejó.", rótulos y encabezados al ras, boca de Rubén debajo del bigote más fina.
- Pasada 2 (mp4 de 15 fps, cada 0,5 s y 8 cuadros por corte y cambio): "DISTRIBUIDORAS" tapaba "No está." 0,2 s, el Ruso parpadeaba en "El que paga.", la mirada de Héctor en la pausa casi no se veía. Corregido y vuelto a renderizar.
- Pasada 3 (el mp4 nuevo, igual): no salió nada más.

**Mp4 de REVISIÓN:** 15 fps, 782 cuadros, 52,13 s, -14,0 LUFS, pico -2,9 dBTP, normalización lineal, terminado 02-01 03:49 UTC, posterior al último cambio de imagen y sonido (después solo cambió la portada). `check`: 0 errores. Falta el de 30: `bash paso10.sh`.

## Dudoso
- Nadie escuchó las voces.
- Las burbujas de la derecha tapan el renglón de arriba del cartel de la puerta en P3 y Q5 (en P2 no).
- En Q4 el rótulo "$ 26.400 cobrado" tapa la fila de abajo de la pila desde 41,6.
- En Q5 "Su proveedor" tapa una esquina de la pila y las piernas.
- El celular en la mano del Ruso se ve casi de canto.
- El último quinto de las pantallas queda crema (lo tapa la interfaz de Instagram).
- 29,3-36,8: 7,5 s sin voz (Q2 y Q3), como pide el guion.

# Corrección r1 (02-01; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, cambios, dudoso)
**51,43 s** · parte 1 0-19,89 · cartel 19,89-22,09 · parte 2 22,09-48,30 · cierre 3,13 · **parte 2 + cierre 29,34 s = 57 %**. Beats en `T` y en guion.txt.
- **Textos:** chips "Otro lunes, 17:00." / "Otro lunes, 18:04." · P4 "6 días sin cobrar" · cierre "Sabés quién pagó / antes de cargar el camión". guion, plan, fuentes y descripción al día.
- **Cajas:** una sola fila de fondo, 3 x 4 = 12 y 3 x 2 = 6 (`ponerPila`, `KB` 0,19 x 0,165 x 0,24): se cuentan. En Q4, las mismas 12; el rótulo "cobrado" va arriba, sobre el toldo, y el chip de la hora sale cuando entra. La punta de la mano de adentro queda detrás de la pila, sin atravesarla.
- **Personajes (assets/personajes.js de este reel):** Ruso: pelo opaco, textura que pasa de pelo a piel en el borde; bigote angosto pegado a la nariz, boca más abajo (`bocaEl`, `bocaK`), candado que la rodea. Héctor: aro entero (`lentesR`, `lentesCerca`). Rubén: cejas adelantadas (`cejaK`). Codo un poco más grueso (tapa la unión), en todos.
- **Manos:** dedos curvos en la que sostiene el celular; sin los palitos entre nudillos en la que toca; el dedo sale antes de "Pagado".
- **Burbujas:** punta más corta, fija (no barre cuando gira la cabeza), y no pisan el cartel de la puerta. **"Su proveedor":** sin colita, sobre el chaleco, 2,0 s, sale antes de "¿Y vos quién sos?".
- **Push-in** corto en "El que paga." y "El que cobra." (5-6 %; con 9 % se cortaba el brazo del de la derecha).
- **Cierre:** las dos tarjetas desde el primer cuadro, panel más alto, PAGADO 176 px, scalerics.com 78 px (era 56).
- **Camión:** juntas fuera del nombre. **Stinger:** Rubén baja la cabeza y cierra los ojos con el golpe.
- **Voces:** r18 = 18-c (toma nueva; las dos nuevas, medidas una vez, también dieron "Comenta": en la c la "tá" es la sílaba más aguda, ~240 Hz contra ~130-155, y la más fuerte; en la 18-a era al revés). u1 -2 semitonos y u12 +1 (rubberband, misma duración; el espectro no muestra artefactos): pico 290 contra 256 Hz. Golpes de u1 y r17 atenuados (`partes/golpe.py`). STT: 76 s, 42 tomas.
- **Sonido:** música +2,6 dB en 29,3-35,9, con bajada en las entradas de pantalla para no pasar -31; cartel +0,15 / +0,2 s; música cortada entre "¿Y vos quién sos?" y el rótulo de Q4; 0,27 s de cola. Pantallas mudas: 0,80 s menos (29,3-36,0); el monto queda 1,7 s antes del toque, "Pagado" 1,2 s y la tablet 2,4 s.
- **Medidas:** voz-resto mínimo 11,2 LU (11,1 con máximos del tramo; mediana 22,3); sin voz, máximo -31,0; final -13,9 LUFS, pico -2,9 dBTP, lineal.
- **Pasada propia** (mp4 de 15 fps, cada 0,5 s y 8 cuadros por corte y cambio): salió el brazo del Ruso cortado en el push-in y el vacío de 0,13 s en el cierre; corregidos, vuelto a renderizar y mirado igual: nada más.
- **Mp4 de REVISIÓN, el que vale:** 15 fps, 772 cuadros, 51,47 s, 02-01 04:26 UTC, posterior al último cambio. `check` 0 errores. Falta el de 30: `bash paso10.sh`.
- **Sin hacer:** guion 6, 7, 8 y 9 (el informe dice dejarlos, o son de publicación) · guion 11 (ideas.md, es del coordinador) · u10 y h11: falta oírlas, no se tocaron.
- **Dudoso:** nadie escuchó las voces (primero r18 "Comentá" y u1, que pasó por el cambio de tono) · "Su proveedor" tapa el chaleco · la primera línea y el sello de la portada, con la pila más baja.

# Retoque r2 (02-01; mismas voces). Manda sobre lo de arriba
**51,97 s** · parte 1 0-19,89 · cartel 19,89-22,09 · parte 2 22,09-48,85 · cierre 3,12 · **parte 2 + cierre 29,88 s = 57 %**.
- **Ruso:** boca cerrada visible de tres cuartos (`barbaBigote: false`: la regla de `ojoLejano` escondía la línea); codo fino con manga corta (sin el borde mordido); chaleco y franjas en `MeshLambertMaterial` (la rayita negra salía del mapa de entorno). Portada rehecha con eso.
- **Cierre:** "Sistema a medida: sabés / quién pagó antes de cargar".
- **Push-in de Q4** más corto (3,5-3,8 %): la boina queda a ~12 px del borde. Rótulo "cobrado" con 0,25 s más (1,6 s).
- **Sonido:** en la pausa antes de "El que paga." se cortan la música y la calle. Aviso de pago, 0,3 s más antes del toque (2,0 s). Voz-resto mínimo 13,3 LU (12,3 con máximos del tramo; mediana 22,9); sin voz, máximo -31,1.
- **Render FINAL a 30 fps, el que vale** (02-01 04:43 UTC, posterior al último cambio): h264 1080x1920 + aac 48 kHz, 1560 cuadros, 52,00 s, -14,0 LUFS, pico -2,6 dBFS (-3,0 dBTP según loudnorm), lineal. `check` 0 errores. Mirado cada 0,5 s y 8 cuadros seguidos por corte y cambio: sin defectos nuevos.
- **Sin hacer (BAJA de arte 6, 7, 8 y 9):** pata de la estantería bajo el puño del proveedor, escalón en la punta de las burbujas, patilla de los anteojos de perfil, "Martes, 10:00." cerca de las etiquetas en la portada.
- **Queda:** oír "Comentá PAGADO" (48,9), u1 (0,2), u10 (22,2) y h11 (27,5).
