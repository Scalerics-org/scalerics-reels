# taller-la-traje-yo · notas del constructor (28-12) · wip en reel/taller-la-traje-yo

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 luces · 02 auto, taller (`ELP`/`EW`: el elevador girado y su marco) y cocina de Walter (x = 60) · 03 tarjetas · 04 objetos: `crearDisco(n)`, el viejo partido, `FRENO`, `crearCajaD`, el sedán (`SEDAN`: la misma silueta en el celular y en el llavero), llaves, maza, manos ·
05 pantallas a pantalla llena (celular y tablet) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render (`enF`: marco del freno; `BRAZO_O`: el brazo de Óscar por delante de la caja; inserto de la llave en x = 90).
**CAM_0** es el encuadre madre (P1 y Q4). P2i y Q4i son el mismo plano. Base: taller-mas-o-menos + elevador de taller-el-ruido + freno de taller-quien-autorizo.

## Comandos (desde reels/taller-la-traje-yo)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py ; python3 partes/pausas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; python3 cortes-mp4.py (pensado para 30 fps) ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, tono y onda; nadie las escuchó). STT: 98 s, 48 tomas, una vez cada una
o2, m5, o6 y w8 son el mismo archivo cada vez que vuelven; w1c y w4c, el pedazo de w1 y w4.
- **Dudosas:** o6 "¿Esto de qué auto es?" (06-e; el STT oye "autor"; en a, b y c no oye "Esto") · o14 (14-f, decía "…venga, Maxi" y se cortó antes de "Maxi" mirando la onda: escuchar que no quede un resto) ·
  w8 "Del anterior." (08-c, la que más cae de las cinco) · w16 (16-a) · o17 a 1,16 y o6 a 1,14: que no suenen apuradas · narrador (12-a, 2,1 s): poco arrastre en "tarde".
- Cartel: "de la caja" y "más" se leyeron en el espectro, no en el STT (que los adelanta).

## Duración: 51,5 s
Parte 1 0-22,49 · cartel 22,49-24,67 · parte 2 24,67-48,36 · cierre 3,14. **Parte 2 + cierre 26,83 s = 52 %.**
P1 0 · P1o 2,69 · P1w 3,51 · P1c 4,53 (la mano a la cinta) · P2 7,07 (golpes 7,27 y 7,61) · P2i 8,37 (quieto desde 9,07) · P2m 9,93 · P3 11,18 · P3i 13,57 (sedán 14,45-15,35) · P3w 15,35 (mira el auto 15,5; "Del anterior." 16,03) · P4 17,06 (sube 18,85; rótulo 19,84-22,49; a cámara 21,99) ·
Q1 24,67 · Q1i 25,29 (toca 26,65) · Q1f 27,64 (flash 27,94) · Q2 28,84 · Q2o 30,76 (toca 32,3) · Q3 32,51 · Q3w 33,91 (palmada 35,4) · Q3f 36,68 · Q4 37,98 · Q4w 40,19 · Q4i 41,29 (entra 41,63) · Q5 42,27 · Q6 43,53 (clic 43,79 y 44,05) · Q6o 44,94 · Q6k 45,66 · Q6w 46,45 (pausa 0,6) · C 48,36.

## Qué cambió del plan
- **Sale el corte de la cinta** (primer recorte previsto). La caja abierta, con la cinta cortada, queda al lado de Maxi en P2m.
- **El inserto de los agujeros:** el disco choca dos veces contra los espárragos y baja; quedan los dos a la vista, la maza arriba (4) y el disco abajo (5), ~0,85 s quietos antes del corte (el plan pedía ≥ 1,0). Se cuentan sin números. "Jefe…" arranca sobre ese plano, con franja "Maxi".
- "Acá dice." se dice sobre el celular. El rótulo de plata entra cuando la cámara ya bajó (2,65 s) y no lleva guía.
- El elevador está girado: se ven la trompa y el costado de la rueda sacada. El auto, a 1,65 m: los tres quedan abajo.
- En Q6 el auto está abajo pero fuera del elevador; en el cierre el elevador queda vacío.
- El código va en la cara de atrás de la caja (por eso no se ve en P1). · La cinta verde de la caja D4-256 está entera en P1 y Q4.
- Q5 dura 1,26 s. · El último 1,9 s lleva la línea final.

## Mezcla y render
Voz-resto mínimo 7,3 LU (mediana 22); sin voz, máximo -31,2. La música se corta en P3w y Q6w (de -35 a -50/-57 dB).
Render de revisión (15 fps): 3 min 8 s, 773 cuadros, 51,5 s, -14,0 LUFS, pico -3,2 dBTP, lineal. check: 0 errores. Posterior al último cambio; mirado a 2 cuadros por segundo y P4 cuadro por cuadro. El que se entrega va a 30: `bash paso10.sh`.

## Pasadas propias
- Armado: texto de la caja cortado, burbujas sobre las caras en los primeros planos, celular tapado por la caja en la foto, encabezado doble en el panel, textos pegados a los tildes.
- Pasada 1 (cada 0,5 s desde 0) y un cuadro antes y después de cada corte: la mano de Óscar iba por detrás de la caja (ahora va por delante, hasta la cinta), la maza pegaba de abajo, "Compatible" cortado al deslizar, pantallas vacías en el primer cuadro de Q2, Q3 y Q3f, manos en el borde, "más tarde…" sin tiempo de leerse, "2 DISCOS" cortado en P2m.
- Pasada 2 (cada 0,5 s desde 0,25): la columna salía de la cabeza de Walter y de Óscar (Q6w y C), el celular decía "jueves" antes de pedir.
- Sobre el primer mp4 (3,75 cuadros por segundo y los cortes): el rótulo de plata tapaba la cabeza de Óscar mientras bajaba la cámara; portada con el título sobre la caja. Se volvió a renderizar.

## Dudoso
- En P1 la burbuja tapa la mitad del auto hasta los 2,7 s: el elevador se entiende recién en P1o.
- En P1 y Q4 las cabezas quedan muy juntas. · En P1w la mano tapa parte de "DE FRENO".
- "D4-256" en la caja de Q4 es chico en el plano general; se lee en Q4w.
- Q6: Walter apunta al auto, pero la llave se superpone a la trompa en pantalla: ver que no parezca que la toca.
- La pinza cuelga pegada al disco. · Q5 informa sin chiste.

# Corrección r1 (28-12; las tres revisiones + decisiones del coordinador). Mandan estos tiempos y elecciones sobre lo de arriba
**51,5 s** · parte 1 0-22,76 · cartel 22,76-24,94 · parte 2 24,94-48,81 · cierre 2,69 · **parte 2 + cierre 26,56 s = 52 %**. Todos los beats, en `T` (assets/tiempos3d.js).
P2 6,99 (golpes 7,19 y 7,53) · P2i 8,29 · P2m 9,85 · P3 11,10 · P3i 13,67 · P3w 15,41 ("Del anterior." 16,09) · P4 17,33 · Q1 24,94 · Q1i 25,66 · **Q1f 27,66 (la cámara del celular, nuevo)** · Q1g 28,24 · Q2 29,06 · Q2o 30,98 · **Q2t 32,45 (el dedo toca "No le sirve", nuevo)** · Q3 32,91 · Q3w 34,16 · Q3f 36,86 · Q4 38,06 · Q4i 41,37 · Q5 42,27 · Q6 43,47 · Q6o 44,94 · Q6k 45,66 · Q6w 46,81 · C 48,81.
- **Voces:** w8 = 08-d · o6 = 06-f (huecos recortados, 1,10) · o17 = 17-e, toma nueva y más corta (1,06; el crudo termina en silencio). STT: 3 tomas nuevas, una vez cada una.
- **Llantas:** 4 agujeros a 90° en todas (`llantaT`). Portada rehecha, con el sello más abajo.
- **Q6:** Walter separado del auto, la mano sobre el paño navy, control de frente con luz roja al apretar, y un candado cerrado que salta sobre el auto con cada clic (`CANDADO`). Llavero a la vista.
- **Caja:** la etiqueta, solo código y barras; en la cocina se ve el frente ("2 DISCOS DE FRENO") y la etiqueta queda del lado de Walter: la foto se ve en la pantalla de su celular.
- **Disco viejo:** grieta en el primer golpe, mitades más tiempo en cuadro, "El viejo: se partió al salir" y los pedazos sobre el carrito en P2m. Maza más abajo y pinza más arriba.
- **P1, Q4 y P3:** Maxi más atrás y entero, cabezas separadas, cámara más abierta, burbuja sin pisar el pelo de Maxi ni de Óscar.
- **Manos de Maxi en los insertos:** `crearManoBorde` (dedos por detrás, pulgar adelante, puño y manga verdes).
- **Pantallas:** "Acá dice." sobre el dibujo del disco, recuadro de Maxi abajo de la tablet, resultados ya puestos en el primer cuadro, panel sin tocar los bordes.
- **Palmada (Q3w):** la mano arriba de la caja, a un costado, rebote más bajo. · **Cierre:** sonrisa más chica (la boca no asoma del bigote).
- **Sonido:** 0,37 s de aire después de "Del anterior." (P3w), chapa 0,2 s más tarde, glitch desde el golpe, notificación antes, "de la caja" con la voz, sonido grave propio para "Sedán rojo 2009", llaves en silencio (46,61 y 48,31, cuando la llave verde ya llegó arriba).
- **No hecho:** segunda palmada debajo de "Cerrada" (el informe la da por aceptable) · la marca "SCALERICS" de la portada sale de herramientas/portada.mjs (igual en todas) · guion 5, 6, 8 y 9 (no pedían cambio).
- Mezcla: voz-resto mínimo 11,9 LU; sin voz, máximo -31,6. check: 0 errores. Pasada propia: cada 0,5 s y un cuadro antes y después de cada corte.
- **Render final (30 fps):** 6 min 54 s, 1545 cuadros, 51,5 s, -13,95 LUFS, pico -3,1 dBTP, lineal. Posterior al último cambio. Mirado con `python3 cortes-mp4.py` (8 cuadros seguidos en cada corte y cambio): sin destellos, texto fantasma ni cuadros vacíos.
- Queda: en Q6o y Q6w la mano con la llave se cruza en pantalla con la trompa del auto, que está atrás. En P1w el celular sale de atrás de la caja. Nadie escuchó las voces nuevas.

# Retoque r2 (mismas voces, misma duración: 51,5 s; los cortes, iguales salvo Q1i 25,66 → 25,87)
- **Parpadeo de 29,767:** "Jefe…" pasa directo a "Jefe… le sobra un agujero." (mismo recuadro, sin pop). Revisados los otros pares: tres dejaban 0,01 s de margen (w7, w4c, o2 de Q4) y también pasan directo.
- **Q2:** tablet al 87 % y más arriba; el recuadro de Maxi va en la franja libre de abajo, sin tocar botones ni marco.
- **Chip "El viernes antes, 18:00.":** 1,0 s (24,87-25,87). El presupuesto dura 0,2 s menos: toque 26,90, "Mandanos foto" 27,12; la foto queda en el mismo segundo.
- **Rótulo "$ 38.400" y su golpe:** 19,99. · **"El viejo: se partió al salir":** desde el segundo golpe (7,53). · guion.txt: acotaciones del rótulo y del celular de P1.
- **Bajas de arte:** recuadro "Jefe…" de P2i más chico (la maza entera), Óscar 6 cm a la derecha en Q6o, auto corrido en Q6w (sin el "aro" del faro), "DE FRENO" entero en P1w hasta casi el final, lámpara sin sombra.
- **No hecho:** la marca de la portada (herramientas/portada.mjs, común a todos).
- **Render final (30 fps):** 7m21.566s, 1545 cuadros, 51,5 s, -13,95 LUFS, pico -3,1 dBTP, lineal; voz-resto mínimo 11,9 LU; sin voz, máximo -31,6. check: 0 errores. Posterior al último cambio; planos tocados y sus cortes, mirados cuadro a cuadro en el mp4 (28,97-30,1 entero): sin parpadeos ni huecos. En Q6o el pelo de Óscar todavía roza el de Walter.
