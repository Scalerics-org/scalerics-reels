# parrilla-lo-que-pida · notas del constructor (02-01) · wip en reel/parrilla-lo-que-pida

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades y el salón (pared navy claro, mantel crema) · 02 la mesa de Walter, **EL CHIMICHURRI** (`salsaT`, `crearBol`), **LA COCINA** (x = `KX` = 40), frasco, balanza (`dibujarVis`), escamas de orégano · 02b entrecot entero con papas · 03 la tablet (`dibReceta`, `dibCosto`, `dibLista`) · 04 personajes, camisa de playa, lentes, sombrero, globos, cámaras, PLANOS · 05 poses · 06 render.
**`escucha(per, base, punto, u, lado)`** (05): acomoda al personaje para que la oreja quede exacta en `punto` y deja las manos apoyadas donde estaban. Sirve para el bol, el entrecot y Raúl (`lado` -1). P1 y Q4 usan la misma llamada: misma pose.
**CAM_B** = encuadre madre (P1, P2, P4, Q1, Q2, Q4) · CAM_V visor y Fabián · CAM_P / CAM_PP el plato · CAM_B3 los dos escuchando.

## Comandos (desde reels/parrilla-lo-que-pida)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde partes/rec
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./ful.sh igual, en grande · ./cxc.sh nombre desde hasta
./snap.sh "$(python3 cortes.py)" ct ; bash partes/portada.sh
FPS=15 bash paso10.sh ; ./hojas-mp4.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, tono y duración; NADIE las escuchó). STT: 85 s de 300, 56 tomas, una vez cada una
Dos tomas por línea; de 01, 10 y 17 se pidieron dos más (`partes/lineas-r.tsv`). Toma, tempo y recortes en `partes/procesar.sh`.
**Para oír primero:** w17 "Este es." (el STT oyó solo "este" en las cuatro tomas; en la onda la segunda palabra está) · r13 "El carnicero, Fabián." (oyó sin el "El") · f6 "¿Ajo?" (0,47 s) · r5 "Ahí te avisa." (final áspero) · r25 (oyó "Comenta", como siempre).

## Duración: 53,0 s (beats en `T` y en guion.txt)
Parte 1 0-21,32 · cartel 21,32-23,64 · parte 2 23,64-50,21 · cierre 2,79. **Parte 2 + cierre 29,4 s = 55 %.**

## Qué cambió del plan
- **Sin la mano detrás de la oreja:** la oreja que escucha queda contra el bol; una mano ahí tapaba el hueco. La mano queda apoyada al lado del bol. A 360 px se lee "está escuchando".
- **El plato va en el medio y el bol pasa al lado de Raúl (P5)**, no a la izquierda: así Fabián repite la pose de P1 y el cuerpo no cruza el bol. En Q3 no hay bol ni balanza: entrecot y tablet.
- Sombrero colgado a la espalda y lentes en la cabeza en P4, P5 y Q4. En Q4 no se los saca con la mano: se le bajan a los ojos al irse. Sin frasco en Q4 (le tapaba la boca).
- **Por duración (salía 56 s):** Q2 arranca con 0,42 s; "Cuatrocientos diez." empieza sobre la tablet (0,45 s); "Otro bocado" de Walter quedó en mirar la cazuelita.
- En Q3, antes de la pregunta, la tablet muestra la lista "Tus platos": con el costo a la vista se adelantaba la respuesta.
- "Te cuesta" y el título están desde el primer cuadro junto al $ 410; "Antes" y el aviso entran a los 0,8 y 1,0 s.
- P5: el rótulo de plata va sobre el plano de los dos, Fabián todavía con la oreja en el entrecot.

## Pasadas propias
- Armado: caras de perfil sin boca (tope de giro, `teatro`), chimichurri que parecía sopa, pecho de Fabián sobre el bol, puño contra la nariz de Raúl, pan delante de la cara de Walter, rótulos sobre el visor y el plato, lentes contra el jopo.
- Pasada 1 (mp4 de 15 fps, cada 0,5 s y 8 cuadros por corte y cambio): "Lo que pida." debajo de "PARRILLAS", manos hundidas en la mesada al bajar, $ 410 a la vista antes de tiempo, "Tiene razón." que saltaba al enderezarse, orégano poco visible, pan cortado en "Raúl.".
- Pasada 2 (igual, sobre el segundo mp4): "Listo" encima de "Paso 3 de 6", recuadros verdes pegados en dos burbujas. Corregido y vuelto a renderizar.

## Mezcla
Voz-resto mínimo 6,1 LU (es el arranque de "¿Y este…?" en 36,9; el resto, ≥ 9; mediana 23,4); sin voz, máximo -31,7. La música se corta en cada oreja, en la pausa de "Raúl." y después de "¿Ajo?". `check`: 0 errores.
**Mp4 de REVISIÓN:** 15 fps, 795 cuadros, 53,0 s, -14,0 LUFS, pico -2,9 dBTP, lineal, 02-01 07:02 UTC, posterior al último cambio; mirado cada 0,5 s. Render de 15 fps: ~4 min. Falta el de 30: `bash paso10.sh`.

## Dudoso
- Nadie escuchó las voces.
- El glup (45,4) es una burbujita chica en el bol: se oye más de lo que se ve.
- En Q4, al escuchar los dos, el marco de los lentes roza el jopo de Fabián.
- El chaleco de Fabián apoya en el borde de la mesada cuando baja la oreja.
- La parte baja de la cocina son las puertas del mueble, lisas.
- $ 410 el plato: que lo mire Juan o un parrillero.

# Corrección r1 (02-01; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, cambios, dudoso)
**53,27 s** · parte 1 0-21,18 · cartel 21,18-23,50 · parte 2 23,50-50,48 · cierre 2,79 · **parte 2 + cierre 29,8 s = 56 %**. Beats en `T` y en guion.txt.
- **Oreja:** `escucha` orienta la cabeza en el mundo (`EAR`: hacia dónde mira la oreja de abajo; `COR`: la coronilla) y la interpola por cuaternión. La oreja asoma entera sobre el borde, sin tocar, y crece 50 % en el gesto, con su hueco oscuro. Misma pose en el bol, el entrecot, Q4 (Raúl en espejo) y la portada. Probada a 360 px.
- **"Este sí es."** (w17 = toma 26-walter-a, tempo 1,2): el STT oyó "este si es" en las dos.
- **Q1:** tablet en el atril con "__ g" y [Anotar]; después de "¿Viste que pedía?" va a pantalla llena (`dibAnota`, plano Q1n) con el dedo de Fabián. Es la versión con inserto: en el encuadre madre el brazo cruzaba el bol.
- **Q2:** Fabián echa orégano 0,94 s (9 → 12 g) y la tablet baja a 1,2 s, con [Listo] tocado.
- **Plata:** un recuadro que crece, con música grave hasta el stinger, que sigue debajo del cartel.
- **Q3:** "Te cuesta en mercadería", aviso a los 0,42 s, push-in hasta el corte.
- **Despedida:** 0,36 s quietos, se enderezan, lentes, 0,25 s quieto y sale (1,06 s). **Walter:** pan mordido, cachete inflado, mira a la parrilla (a la izquierda).
- Sin cuchara en Q4, frasco destapado con la tapa adelante, pedacito verde (era el ribete del delantal) en azul, mano por arriba del bol, cabezas separadas, glup el doble con aro, chips hasta el corte, cordón del sombrero, cartel "PARRILLA RAÚL" en el frente (afuera en P5 con la plata y en el cierre).
- **Sonido:** orégano en P4, silencios con el fuego 3-4 dB abajo en 0,2 s, aire después de los remates y antes de Q1.
- **Sin hacer:** el mechón de la sien sigue al lado de la oreja · de espaldas a la pared el sombrero todavía se ve como un disco (el cordón y la copa se ven al irse) · B7 y B9 de guion son del que publica · $ 410, que lo mire un parrillero.
- STT: 89 s de 300, 58 tomas, una vez cada una.
- **Medidas:** voz-resto mínimo 14,7 LU (12,0 con máximos del tramo; mediana 23,0); sin voz, máximo -31,0.
- **Pasada propia** (dos mp4 de 15 fps, cada 0,5 s y 8 cuadros por corte y cambio). Salieron en el primero: la cabeza se iba para el lado contrario a mitad de camino, "PARRILLA RAÚL" cortado en el push-in, media tablet vacía en Q3, el cartel asomando en la portada. Corregidos y vuelto a mirar.
- **Mp4 de REVISIÓN, el que vale:** 15 fps, 53,27 s, -14,0 LUFS, pico -3,0 dBTP, lineal, 02-01 07:27 UTC. Después solo se tocó el fondo de la portada (cartel oculto con LIMPIO). Falta el de 30: `bash paso10.sh`.
- **Dudoso:** nadie escuchó las voces (primero "Este sí es.") · el recuadro de la plata tapa el borde de abajo del plato · `cuchara`, tapa y frasco cambian de lugar entre P1 y Q1 (es otro miércoles).
- `check` después de la corrección r1: 0 errores.

# Retoque r2 y render FINAL (02-01; mismas voces y duración). Manda sobre lo de arriba
- **Walter:** se sacó el cachete (achicado y hundido seguía pareciendo un bulto); quedan el pan mordido y la boca que mastica. **Sombrero y cordón:** afuera (inclinado parecía un rollo de estera); camisa y lentes alcanzan.
- "Fabián lo anota:"; "12 g" en gris 0,24 s antes del toque; aro detrás del texto. Glup con `desde: 0.23`: suena en 45,32, con la burbuja.
- Plata: la cámara baja, el recuadro queda donde estaba y el plato se ve entero. Cola de "El carnicero" al pelo. Push-in de Q1 más abierto: la oreja de Raúl y el cartel, enteros. Hueco de la oreja más oscuro. Tablet del costo 1,72 s (sale de Q2, 0,78 s). "Este sí es." 1,5 dB más baja.
- **Render FINAL a 30 fps, el que vale:** h264 1080x1920 + aac 48 kHz, 1598 cuadros, 53,27 s, -14,0 LUFS, pico -3,1 dBTP, lineal, 02-01 07:48 UTC, posterior al último cambio. Parte 2 + cierre 56 %. `check` 0 errores. Voz-resto mínimo 7,9 LU (dos tramos sueltos, 32,5 y 38,5 s: colas y arranques de voz contra un efecto; mediana 23,1); sin voz, máximo -31,3. STT 89 s.
- Mirado cada 0,5 s, 8 cuadros seguidos por corte y cambio, y cuadro por cuadro Walter (7,8 y 32,5), el toque y la despedida. Sin defectos nuevos.
- **Queda:** oír las voces (32,8-35,8 y 48,1-50,3 primero) · $ 410, un parrillero · en el cuadro 38,37-38,6 la tablet muestra solo el $ 410.
