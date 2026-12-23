# ferreteria-cosito · notas del constructor (23-12) · wip en reel/ferreteria-cosito

Forma de taller-la-de-diez. Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html, assets/audio/mezcla.wav).
La escena 3D se ARMA con `./mk.sh`, que concatena `partes/tmp/t-*.js` en `assets/tres.js` (editar las partes, nunca tres.js):
- `t-head` infraestructura (utilidades, luces, manos de inserto, tarjetas, `crearGloboTel` = voz por teléfono, borde punteado) · `t-mundo` la
  ferretería (144 gavetas en tres módulos con textura, `gav(n)` = posición de una gaveta, `GAV` = la 115 que sale), el mostrador, el
  exhibidor, el ARO, `crearFlotador`, cartucho, sifón, la LIBRETA, y el consultorio (x = 40): sillón, bandeja, canilla, lámpara ·
  `t-pantallas` buscador / ficha / celular; las fotos son las piezas 3D renderizadas una vez (`foto()`) · `t-escena` personajes, posiciones,
  globos, cámaras, PLANOS · `t-poses` · `t-render`.
- Personajes: Gustavo y Susana copiados de ferreteria-google/gremio; NUEVOS `NAHUEL` y `DENTISTA` (en t-escena). `dormido(on)`:
  cachete, rubor, comisura caída y baberito. `BARB` = barbijo (la tela se mueve con la voz).

## Comandos (desde reels/ferreteria-cosito)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs           # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 / VER=cam:… portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre q3+0.3 g7+0.5     # solo 3D, tiempos relativos a los beats · ./pasada-snap.sh p1 0.5 0 · ./snap.sh "$(python3 cortes.py)" ct
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT y duración; NADIE las escuchó)
Susana Vindemiatrix · Nahuel Zubenelgenubi · Gustavo Alnilam · dentista Despina · cartel Rasalgethi. Tomas y tempos en `partes/procesar.sh`.
STT: 116 s, 56 tomas, una vez cada una (02, 04, 08 y 10 llevaron c y d). Fuera de la mezcla: 04 y 19.
Dudosas: las dormidas (05 oye "Joa", 07 "el explota", 13 "estaba ahí", 22 "nerea"): no se sabe si suenan graciosas · 08 "¿El qué?" (el STT oye
"Viki" o nada en las cuatro) · 02 (tres de cuatro oyen solo "coso"; la elegida, "qué cosa") · 10 (el "¡Ah!" no aparece en el STT) · 11 (no oye "Es").

## Duración: 52,0 s
Parte 1 0-22,33 · cartel 22,33-25,06 · parte 2 25,06-48,71 · cierre 48,71-52,03 (3,3 s). **Parte 2 + cierre 26,97 s = 52 %.** Beats: `T` en tiempos3d.js.

## Qué cambió del plan
- Recortes previstos: sin "Le pregunto a Gustavo." (se fue el plano 4; "144 gavetas" va sobre "¿Qué coso?") ni "Qué raro. Hoy no lo llaman.".
- "¿Cuál de estos cositos?" empieza sobre la pantalla del buscador y termina con Nahuel girando la tablet.
- El celular va de altavoz delante del pecho (en la oreja tapaba el cachete y la boca). La dentista no se levanta la lupa: la lleva en la frente y lo mira.
- Gustavo no la señala en "El flotador.": asiente (el dedo le tapaba la cara). El pulgar arriba de Q3 no está.
- Sin el cartel "Materiales Gustavo" (siempre salía cortado): cajas arriba de las gavetas.
- El aro cuelga del exhibidor pero en el cuadro 0 no entra en cuadro: se lo ve recién en P3 y Q2.
- El cachete hinchado es el derecho de Gustavo (el que da a cámara en el sillón).
- "Gaveta ciento quince." suena sobre la ficha y sigue mientras abre la gaveta.

## Mezcla
Mínimo voz-resto 6,1 LU, mediana 26,1. Sin voz, máximo -31,3 LUFS. Torno real CC0 (fuentes.md). La pausa del aro y la del precio, sin música.

## Pasadas propias
- Armado: celular que tapaba la boca, caras cortadas en los planos a dos, gaveta que no se notaba abierta (cámara más alta), Susana de espaldas,
  el flotador que cruzaba la cara de Nahuel, el aro escondido detrás de la cabeza en Q2, cejas enojadas de la dentista.
- Pasada 1 (0,5 s desde 0): cartel cortado, renglón de la libreta tapado, chip sobre la libreta, en el cierre el bronce tapado por la tarjeta.
- Pasada 2 (0,5 s desde 0,25 y un cuadro antes y después de cada corte): el índice de Susana para arriba se podía leer como grosería (ahora
  señala de costado), rubor cortado en medialuna, chorrito separado de la boca, boca de Susana rota de perfil en el cuadro 0 (ahora de 3/4).
- check: 0 errores.

## Portada
`LIMPIO=1 VER=cam:0.95,1.5,3.75,-0.1,0.98,-0.1,38 SINAUDIO=1 node gen.mjs && ./snap.sh 0.9 portada` → portada-src/, después
`SINAUDIO=1 node gen.mjs` y desde la raíz `node herramientas/portada.mjs ferreteria-cosito` (necesita el mp4 final o el fondo limpio).

## Render de revisión (15 fps, r1)
52,07 s, 781 cuadros, ~25 min de render (más ~29 min esperando el candado). Sobre el mp4: -13,9 LUFS, pico -3,1 dBFS, sin voz máximo -31,2.
Mp4 mirado a 2 cuadros por segundo: sin cuadros vacíos ni texto fantasma.

## Dudoso
- Las voces (ver arriba), sobre todo las cuatro dormidas y "¿El qué?".
- P2g (5,2-8,7) es un plano largo; se mueve por el push-in y las cejas. · Q3p (42,2-48,7) es fijo a propósito (plan).
- Dentista de perfil en Q3p: se le ve un solo ojo. · Aro ~58 % del ancho en P3 (el plan pedía 60) y sin plantar en el cuadro 0.
- Cuello de la camisa/campera de Susana con borde dentado (el modelo de siempre).

## Corrección r1 (revision-arte-r1, revision-sonido-r1, revision-guion-r1 + decisiones del coordinador)
**53,0 s** · parte 1 0-23,42 · cartel 23,42-26,09 · parte 2 26,09-49,72 · cierre 49,72-53,0 (3,28) · **parte 2 + cierre 26,9 s = 51 %**. (Lo de arriba, en 52,0, es la r1 anterior.)
Manos nuevas en `t-head`: `crearMano(piel, "agarre" | "indice" | "pinza", r)`, `ponerMano` (muñeca en la punta del brazo), `agarrar` (los dedos envuelven
una varilla; devuelve el punto del puño). Flotador: `flotEn` / `flotEnGaveta`. Celular en el cuerpo: `manoC`.
- **Arte ALTAS:** A1 el celular está en la bandeja, Gustavo estira el brazo, lo agarra y lo tiene en la mano (palma atrás, pulgar en el borde) en
  P2, P2g, P2d y Q3p · A2 bombilla en la boca, la mano rodea el mate, hilo continuo (tubo) de la comisura al babero, la mancha crece donde cae.
- **Arte MEDIAS:** M1 pinza de índice y pulgar arriba del mostrador · M2 brazos al costado · M3 el flotador sale de la 115 agarrado por la varilla y se
  acuesta en el mostrador sin cruzar la cara · M4 índice, puño, muñeca y manga unidos, señala de costado · M5 manos separadas · M6 la cola va a la
  coronilla (`hablarFija`) · M7 cámara más abierta · M8 la dentista centrada.
- **Arte BAJAS:** B1 sin tablet en "¡Ese coso!" · B2 pared más alta · B3 sin lápiz · B4 título más chico y aire antes de la S · B5 mano detrás de la tablet · B6 cola
  fija · B7 el celular sigue en la mano · B8 guiño 0,44 s · B9 agarre nuevo · B10 un solo gris · B11 pechera unida, solapas y babero más alto · B12 varillas
  y uno entero · B13 cámara más cerca · B14 manos adentro.
- **Sonido:** A1 libreta 3,0 s, 3 renglones + "… y 2 más", el segundo rótulo se suma · M1 d21 = toma b (ya medida) ×1,1 · M2 golpe de la gaveta sincronizado
  · M3 gotas con `desde` 0,22, stinger +0,57 s, P4m 1,55 s · M4 la burbuja ya sobre el buscador · M5 +0,28 s después de "hago pie." · M6 0,28 s
  antes de "Justo eso…" y 0,62 s de guiño · bajas: toque sobre "coso", tono corto y torno más opaco en la vibración, realce en 22, niveles, roce de la
  tablet, plástico del aro, cola de la voz final 0,13 s. Tiempo sacado de P2g, Q1b, Q1s, la pausa de "Ya que está…" y Q3.
- **Guion:** M1 y M2 (arriba) · B2 dentista señala el celular en la bandeja · B4 "cosito" en verde y más grande en la ficha · B5 "Buscá como te lo piden." ·
  B6 ver B8 de arte · B8 y B9 `fuentes.md` y `guion.txt`. Sin tocar: B1, B3 ("Ejtaba" queda) y B7 (el mate), que son de gusto.
- **Mezcla:** mínimo voz-resto 6,5 LU, sin voz máximo -31,2, -14,0 LUFS, pico -3,3.
- **Pasadas:** r1a y r1b (cada 0,5 s) y ct4 (un cuadro antes y después de cada corte); en la última salieron la cara de Nahuel contra el borde con el tubo, la
  pinza de Susana cortada, el bronce que atravesaba el frente de la 115 (`CORTA`) y la bocha hundida en el mostrador. check 0 errores después del último retoque.
- **Render r2** (15 fps): 53,0 s, 795 cuadros, 24 min 24 s. Mp4: -14,0 LUFS, pico -3,1 dBFS, sin voz máximo -31,1. Mirado a 2 cuadros por segundo. Portada regenerada.
  Ojo: lanzar paso10.sh como tarea de fondo de la herramienta, no con `nohup … &` (el render se cancela al cerrar la shell).
- **Queda dudoso:** voces sin oído humano · en "¡Ese coso!" la tablet no se ve (era la cuña negra) · P2g 2,9-3,4 s con el celular visto de atrás.

## Corrección r2 (última: revision-arte-r2 + revision-sonido-guion-r2) · 53,0 s, sin cambio de tiempos ni de guion
- **MEDIAS:** M1 la otra mano de Gustavo va a su costado, atrás del cuerpo (lejos de la dentista) · M2 Nahuel ya aparece con el flotador agarrado por la varilla
  (`llevar()`: la muñeca se calcula desde el punto que agarra) y lo apoya sin soltarlo · M3 el aro cuelga del antebrazo de Susana, por delante de la campera ·
  M4 cámara más abierta y a la derecha, casi sin push-in.
- **BAJAS de arte:** B1 Gustavo lo saca acostado por arriba del frente (la mano llega antes) y recién afuera lo para · B2 la mano no se suelta · B3 las bochas bajan con la
  gaveta · B4 cuatro dedos rodean el celular · B5 bombilla en la boca · B6 sin lápiz · B7 pared más grande · B8 cámara a la izquierda. **B9 (bordes dentados de la
  ropa) queda:** es del modelo de siempre.
- **BAJAS de sonido y guion:** la tablet asoma en "¡Ese coso!" y se marca la tarjeta · "Llamadas a Gustavo: 0" más bajo y más chico, el celular a la vista · hilo de mate hasta el
  corte · 22 con +1,5 dB (-11,8). Sin tocar (tiempos o guion): el celular que nadie agarra en el corte de 41,5, "más tarde…", "¿El qué?".
- Pasada r2p (cada 0,5 s) + ct5 (un cuadro antes y después de cada corte); check 0 errores después del último retoque.
- **Render FINAL** (30 fps): 53,0 s, 1590 cuadros, 54 min 36 s. Mp4: -13,9 LUFS, pico -2,7 dBFS, sin voz máximo -31,1.
  **Dos planos reemplazados después del render** (P4g, cuadros 588-656, y Q1g, 1012-1050): la bocha asomaba a través de la 115 cerrada y una válvula por abajo. Se arregló el
  código, se sacaron esos cuadros con `snap.sh` en los mismos tiempos (n/30) y se empalmaron en el mp4 crudo justo en los cortes; después `SINRENDER=1 bash paso10.sh`. Un render nuevo
  da lo mismo. check 0 errores después de este retoque.
