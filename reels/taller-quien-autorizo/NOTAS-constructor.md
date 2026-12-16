# taller-quien-autorizo · notas del constructor (16-12)

Proyecto con la forma de taller-te-transfiero: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D está en `assets/tres.js`, que se ARMA concatenando las partes de
`partes/tmp/` (editar ahí y volver a concatenar; o editar `assets/tres.js` directo y dejar de usar las partes):
```
cat partes/tmp/t-head.js partes/tmp/t-mundo.js partes/tmp/t-pantallas.js partes/tmp/t-escena.js partes/tmp/t-poses.js partes/tmp/t-render.js > assets/tres.js
```
- `t-head.js`: infraestructura de taller-te-transfiero (render, luces, auto, taller "Mecánica Óscar", elevador, banco,
  estantería, manos de inserto, tarjetas/globos/rótulos/guías). Cambio: `tick()` con save/restore (el texto después del
  tilde salía verde sobre verde).
- `t-mundo.js`: el auto de Walter arriba del elevador (CAR_Y 0,78) con la rueda delantera izquierda sacada: **FRENO** (disco
  con rayas y borde oxidado, campana con 4 espárragos, pinza roja apagada con ventana, la pastilla: chapa de acero brillante
  sin material y el filo raspado), el **hueco** de la rueda (semicírculo oscuro), la rueda acostada en el piso, la
  **linterna** de Maxi (haz cónico aditivo + SpotLight suave), la orden de papel 1.640, la **boleta** "Correa · $ 5.400", el
  **reloj de pared** (arriba del portón, a la izquierda), y la **oficina de Walter** en x = 20 (pantalla "Ventas ·
  trimestre", mesa de madera clara, taza, cuaderno, sillas; en la oficina el sol y su sombra se mudan a la mesa).
- `t-pantallas.js`: celular de Óscar ("Walter · llamando…"), celular de Walter (dorso con cámara; brillo azulado en el
  borde cuando vibra boca abajo; llamada entrante "Mecánica Óscar · llamando…" → "Llamada rechazada · 6 llamadas
  perdidas"; chat genérico con la FOTO, "Pastillas delanteras: en el hierro.", "Cambio: $ 9.200", "Total con lo pedido:
  $ 16.500", [Aprobar] [Solo lo pedido] → "Aprobado ✓ 10:42 · queda en la orden"), la tablet de mano (orden 1.640 con lo
  pedido, el recuadro "Encontrado" con la foto, [Enviar a Walter] → "Enviado 9:42 · Esperando aprobación…"; y en Q4 el
  registro "Aprobado por Walter 10:42 · martes 15/12 · con foto") y la tablet del atril (Q3t: "Aprobado por Walter · 10:42"
  y el panel **"Esperando aprobación"** con tres autos). `dibujarFoto()` es la misma foto en las tres pantallas. Distinto de
  taller-esta-pronto: orden de trabajo en tablet, panel de espera, registro con hora; no es un botón suelto en un chat.
- `t-escena.js` (cámaras, PLANOS, personajes, globos), `t-poses.js`, `t-render.js` (renderAt).
- `assets/personajes.js` = el de taller-te-transfiero (Óscar, Maxi, Walter, Graciela = ELENCO.clienta). Los dos compañeros
  de la reunión son DEFECTO con otra ropa, siempre de espaldas.

## Comandos (desde reels/taller-quien-autorizo)
```
TOMAS="a b c" bash partes/reintentar.sh    # tomas Gemini (20 líneas × 3 = 60, ya hechas)
bash partes/medir-tomas.sh                 # recorta y mide "oyó:" UNA vez (partes/rec/medidas.tsv; ya hecho, no repetir)
bash partes/procesar.sh                    # assets/voice/ desde las tomas elegidas (no llama al STT: las palabras de o20 y
                                           # del narrador salen de partes/tmp/pal-*.json escaladas por el atempo)
node gen.mjs                               # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                           # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py <mp4 o mezcla.wav> assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre        # snapshots con el candado
./pv.sh "t1,t2,…" nombre                   # solo la capa 3D (prev.mjs con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/taller-quien-autorizo.mp4
bash paso10.sh                             # paso 10 (loudnorm en dos pasadas) → renders/taller-quien-autorizo-final.mp4
```
Portada: `portada-src/fondo-limpio.png` ya está (LIMPIO=1 VER=portada, snapshot en 18,56: el plano a dos de P3w, Walter con
las manos abiertas, Óscar y Maxi, el elevador atrás). portada.json: t 18,56, zoom 1,2, foco 45 % (el auto arriba casi no
se ve en ese cuadro: si la portada pide "el objeto que duele", alternativa = P1 en 1,0 con la rueda sacada y la linterna).
Ojo: después de LIMPIO=1 hay que volver a correr `SINAUDIO=1 node gen.mjs` (ya hecho: tiempos3d.js tiene LIMPIO = false).

## Voces (partes/procesar.sh; "oyó:" en partes/rec/medidas.tsv, medido una sola vez; elegidas por STT y duración, sin oído humano)
Óscar Charon · Walter Umbriel · Maxi Puck · narrador Rasalgethi (toma nueva). Graciela muda (burbuja "¿Hay lugar?").
m1 01-maxi-c ×1,12 (pausa de "Jefe," a 0,2) · o2 02-oscar-b · m3 03-maxi-b · w4 04-walter-b · o5 05-oscar-c · m6 06-maxi-c ·
w7 07-walter-b ×1,1 (la única que dice "Óscar"; pausa 0,18) · o8 08-oscar-b (STT: "llamé 5 veces": el "Te" suena suave en
las tres) · w9 09-walter-a · w10 10-walter-a ("sí Yo siempre digo que sí") · w11 11-walter-c ×1,1 (pausas a 0,14 y 0,28) ·
narrador 12-narrador-c ×1,1 · o13 13-oscar-c ×1,08 ("cárgalo": el STT pone el acento; revisar con oído) · m14 14-maxi-a
("pasa a Graciela") · w15 15-walter-a (susurro, +2,5 dB en la mezcla) · w16 16-walter-b ×1,1 (pausa 0,24) · o17
17-oscar-a ×1,06 (la micro pausa después de "Vos." queda en 0,32) · w18 18-walter-b ×1,06 · o19 19-oscar-c (la única que
dice "con hora") · o20 20-oscar-b ×1,1. m1 se reusa igual en Q1.

## Duración y planos (s): 54,63
Parte 1 0-25,04 · cartel 25,04-27,77 · parte 2 27,77-51,39 · cierre 51,39-54,63 (APROBADO 51,74; línea chica 53,03).
Parte 2 + cierre 26,86 s (49 %; con el cartel 54 %). **Más largo que los ~46 s del plan**: las 20 líneas suman ~33 s de
voz aun con atempo 1,06-1,12 en las largas. Ya recortado: sin la burbuja de Daniel (su camioneta pasa de largo en P2r, sin
plano propio), sin el plano del elevador que baja (Q1b) ni el del auto de Graciela subiendo (Q2e): el rótulo de Q2 pasó a
Q3t ("Mientras esperaba, el elevador trabajó / Elevador parado: 0 horas"), y en Q4/C el auto de Graciela está arriba del
elevador y el de Walter abajo, listo.
P1 0 (TALLERES MECÁNICOS + "Martes, 9:40.", Maxi con la linterna, el auto arriba; push-in a la pinza, etiqueta "Pastilla:
en el hierro" 2,01) · P1v 3,16 (inserto: el celular boca abajo vibra y se corre, borde iluminado, tono de llamada) · P1n
4,41 ("No atiende.", celular en la oreja) · P1m 5,38 (Maxi se encoge de hombros) · FL 7,08 (gris azulado + viñeta, chip "La
otra vez.", Walter con la boleta) · P1e 8,77 ("Esperamos.", Óscar mira para arriba) · P2 9,84 (general: reloj 10:00 → 12:30)
· P2g 10,46 (Graciela "¿Hay lugar?" / "Está Walter.") · P2r 12,14 (reloj → 18:05, pasa la camioneta, rótulo rojo 12,49) ·
P3 13,89 ("18:10.", Walter entra: "¡Óscar!") · P3a 15,11 · P3o 16,24 · P3w 17,71 · P3p 19,05 (la pausa, 0,78 s, música
cortada) · P3c 19,83 (remate) · P3l 21,47 (Óscar marca; vibra el de Walter 21,97) · P3i 22,27 (inserto "Mecánica Óscar ·
llamando", "Uh, el taller.", corta 23,95) · P3u 24,25 ("Después llamo.") · cartel · Q1 27,77 · Q1o 30,75 ("Sacale
foto…") · Q1f 32,92 (flash 33,2) · Q1t 33,52 (orden 1.640, Enviar 34,52, Enviado 34,8) · Q2 35,42 ("10:00.", "Pasá,
Graciela.") · Q3 37,03 ("10:42.", la reunión) · Q3i 37,73 (chat, Aprobar 38,98) · Q3w 39,68 ("Aprobado.", se tapa la boca;
el compañero gira) · Q3t 40,79 (tablet del atril: "Aprobado por Walter · 10:42"; panel 41,74; rótulo 42,09) · Q4 43,54
("18:10.") · Q4o 45,65 ("Vos.") · Q4i 46,42 (registro "10:42") · Q4w 48,18 ("¡Viste!…", puño arriba) · Q4c 49,98 · C 51,39.

## Mezcla
Como taller-te-transfiero (TECHO -38 antes del bus +6, CAMA 7,5, HUECO_K 0,42). `MEDIR=1 node gen.mjs` + medir.py: mediana
voz-resto 29,2 LU, **mínimo 14,1 LU** en tramos con voz. medir-sfx.py sobre mezcla.wav: **máximo sin voz -32,3 LUFS**.
mezcla.wav: -14,2 LUFS, pico -2,7 dBFS. Falta medir sobre el mp4 final (paso10).
SFX nuevos (todos reales, anotados en fuentes.md): k-tono (tono de la llamada), bsb-foto (obturador), bsb-murmullo
(reunión). Sin tono de "llamada rechazada" (el toque es click-soft).

## Pasadas propias (sin render; snapshots del preview con el candado)
- Armado (pv.sh a-h): los personajes miden ~1,4 m con cabezas de 0,6: las cámaras de primer plano a 1,4 m cortaban las
  caras → todas a ~2,4-3 m y la mira a 1,2; el general no mostraba el auto (portrait angosto) → cámara a z 4,6 mirando al
  elevador, reloj movido a la izquierda del portón; Maxi y Óscar quedaban de espaldas en P1/P1n/P3o/P1e → cheat a cámara y
  P1e desde adelante a la izquierda; el celular de Óscar quedaba en el mentón → en la oreja (cabeza local 0,33/0,27);
  la pinza se quemaba con la luz focal → foco 1,3 y haz más suave; el brillo del celular boca abajo se leía como un papel
  (rotación al revés) → orientado y azulado con borde difuso.
- Pasada 1 (renders/snap/p1, cada 0,5 s desde 0): primeros planos con la burbuja sobre la frente → `sobre` 140 (P1e 190);
  Walter cortado en el plano a dos → WAL_3 x -1,95 y CAM_D fov 56; la pausa P3p con Óscar de nuca → Maxi al lado de Óscar y
  cámara de frente; "por Walter · 10:42" y "10:42 · queda en la orden" invisibles (verde sobre verde, el bug de tick());
  Q1t: el rótulo tapaba el botón → rótulo arriba (cy 275) y tablet al 60 %; Q2: el auto de Walter estacionado tapaba a
  Graciela → no se ve en Q2 (está atrás en Q4); el dedo en alto de "¡Viste!" se podía leer mal → puño arriba.
- Pasada 2 (renders/snap/p2, cada 0,5 s desde 0,25): el celular del inserto P1v cortado en el borde → cámara cenital
  centrada; Óscar de nuca en "Esperamos." → frente; CAM_OM corrida.
- Pasada 3 (renders/snap/p3, cada 0,5 s desde 0): sin cortes, sin texto fantasma, burbujas fuera de las caras.
- `check --json`: 0 errores.
Hojas: `renders/snap/p1/h0…h96.png`, `renders/snap/p2/h0…h96.png`, `renders/snap/p3/h0…h96.png`; capa 3D `renders/prev/a…h`.

## Lo que queda dudoso (para los revisores)
- Duración 54,6 s (plan ~46). Lo que se puede sacar sin tocar el chiste: P1m (Maxi, 1,6 s) quedaría sin contraplano; el
  plano de la reunión Q3 (0,7 s) arrancando directo en el chat.
- La pinza es una pieza roja en bloques: se lee como freno junto al disco y la etiqueta, pero no es una pinza "de catálogo";
  la pastilla en sí es una chapa clara chica que asoma por la ventana (se lee mejor en la FOTO de las pantallas).
- P1: el auto arriba se ve de frente arriba a la izquierda, no llena la mitad de arriba (Maxi y la rueda ocupan el centro).
- El general P2/P2r tiene piso vacío en el tercio de abajo (el rótulo lo ocupa en P2r).
- Q1f: Maxi de espaldas sacando la foto (plano sobre el hombro), la tablet chica; el flash es una capa blanca HTML.
- Q4c: Óscar baja la tablet de canto (se ve el dorso negro) en "Y ahora queda con hora."
- Voces sin oído humano: o8 ("Te" suave), o13 ("cárgalo"), m14 ("pasa a Graciela").
- guion.txt no se actualizó con los recortes (Daniel sin burbuja, Q2 sin el plano del elevador, rótulo de Q2 en Q3t).

## Corrección r1 (revision-arte-r1.md, revision-sonido-r1.md, revision-guion-r1.md + decisiones del coordinador) · sin render ni commit
**Duración 54,63 → 51,00 s** · parte 1 0-22,87 · cartel 22,87-25,50 (narrador + 0,05) · parte 2 25,50-47,99 · cierre
47,99-51,00 (3,0 s) · **parte 2 + cierre 25,50 s = 50,0 %**. Planos nuevos (s): P1 0 · P1v 3,02 · P1n 4,02 · P1m 4,91 · FL 6,56
· P1e 8,06 · P2 8,94 · P2g 9,36 · P2d 10,90 · P2r 11,52 · P3 12,77 (un solo plano) · P3o 14,82 · P3w 16,23 · P3p 17,50 ·
P3c 18,25 · P3l 19,79 · P3i 20,29 (corta 21,93) · P3u 22,23 · Q1 25,50 · Q1o 28,46 · Q1f 30,23 (flash 30,53) · Q1t 30,83 ·
Q2 32,63 · Q3i 34,49 (Aprobar 35,54) · Q3w 36,24 · Q3t 37,32 (panel 38,17, rótulo 38,47) · Q4 40,02 · Q4o 42,13 · Q4i 43,02
· Q4w 44,78 · Q4c 46,58 · C 47,99.
Recortes: "¡Óscar! ¿Todavía arriba?" en un plano; montaje con el reloj más corto (P2 0,42 s, rótulo 1,25 s); la vibración
de Walter 0,13 s después de marcar (antes 0,5); sin el plano de la reunión (Q3 arranca en el chat con el chip "10:42.");
Q1t 1,8 s; aire entre líneas de la parte 1 ajustado; atempo 1,06 en o2, w4, o5, m6, o8, w9; cierre 3,0 s. No se tocó la
pausa del remate (0,75 s) ni "Walter siempre dice que sí".
- **o13 nueva** (decisión 2): "Sacale foto y bajá el auto." (partes/13-oscar.txt, partes/lineas-r1.tsv, tono con "ba-JÁ").
  Tomas 13-oscar-d/e/f medidas una vez (medidas.tsv): d "sacale foto y bájale Auto", e "sacale foto y baja la Auto",
  **f "sacale foto y baja el auto"** (1,69 s) → elegida. El STT no pone tildes (lo mismo con "Comentá"); sin oído humano.
  Las tomas viejas de la 13 están en partes/tomas-viejas/. Burbuja y guion.txt al día.
- **Daniel** (decisión 3): P2d, su camioneta llega por la calle, frena frente al portón 0,6 s con la burbuja muda "¿Hay
  lugar?" (cola a la ventanilla) y sigue (motor + whoosh). Chips "12:30." (Graciela) y "15:40." (Daniel).
- **Panel** (guion 9, 10): el renglón de Daniel pasó a Graciela "SAF 2290 · Filtro de aire $ 1.900 · Solo lo pedido 10:20";
  Sergio "Enviado 10:35". **Llamada rechazada** sin "6 llamadas perdidas" (guion 11). fuentes.md al día.
- Línea chica (guion 6): "Lo que encontrás en el elevador, / aprobado por WhatsApp, con foto". **Portada** (guion 13):
  chica "Pastillas en el hierro.", fondo limpio nuevo (P1 con CAM_PORTADA: el auto arriba con la rueda sacada y la pinza,
  Maxi con la linterna, el reloj), t 1,2, zoom 1,1, foco 40 %. guion.txt reescrito con los recortes (guion 14).
### Arte
- A1: el chip "La otra vez." ahora crema sobre navy y la viñeta del recuerdo va DEBAJO de los chips (la viñeta lo apagaba).
- A2: el reloj (R 0,44) en la pared detrás del elevador, a 3,0 m, fuera del rollo del portón; el general nuevo (CAM_GEN) es
  cerrado: el auto arriba llena el ancho y el reloj entero arriba, sin piso vacío. Chips de hora en el montaje.
- M1: el remate con cámara nueva CAM_WC (3/4 de frente) y cheat 0,85; la mano en el pecho por delante de la solapa.
- M2: Walter con cheat 0,62 en los planos a dos y 0,85 en sus primeros planos.
- M3: Graciela ya no se da vuelta (pone cara de "uh").
- M4: pulgar 3D (dos falanges con uña) que entra desde el borde y toca el rojo; la mano detrás del borde izquierdo (sin la
  bolita del pulgar de inserto); sin el anillo de pulso.
- M5: Walter y los compañeros sentados con y = -0,1 (cadera sobre el asiento a 0,46) y las sillas debajo.
- M6: la mano de costado delante de la boca (-0,13, 0,6, 0,5), sin entrar en la cara.
- M7: el dorso de la tablet es navy con borde crema, cámara y etiqueta verde "MECÁNICA ÓSCAR".
- M8: Q1f por encima del hombro derecho de Maxi: la tablet como cámara con el visor (la pastilla, esquinas, obturador) llena
  la mitad del cuadro y al lado se ve la pinza de verdad.
- M9: P3 más cerca (Walter termina a ~2,6 m de cámara).
- Bajas: B1 boleta con "MECÁNICA ÓSCAR" entero y el monto arriba del pulgar; B2 celular de Óscar sobre la oreja del lado de
  cámara; B3 sin el plano de la reunión; B5 "Enviado 9:42 / Esperando aprobación…" crema y verde sobre navy, ≥ 46 px; B6 las
  tablets agarradas del borde; B7 push final 0,06; B8 Óscar fuera de P1/Q1; B9 en la pausa se miran de perfil entre ellos.
  B4 (el chat que sube) no lo pude reproducir en el preview (el celular queda quieto y centrado).
### Sonido
- 2: pops del cartel en MAS y MAS + 0,18. 3: vibraciones -34/-35 y tono -36/-37 antes del techo (tono también en P3l). 4:
  HUECO_K 0,42 → 0,3. 5/6: empalmes de o17 (b 1,000) y w11 (b 0,760) con fundido de entrada de 10 ms en cada segmento después
  de un silencio (procesar.sh, v()). 7: m3 -3 dB, w7 +1,5, w11/o13/o17 +0,5. 8: w15 -0,5. 9: cierre 3,0 s. 10: la burbuja de
  Graciela en Q2 0,77 s. 11: sin cortes con burbuja vieja: P3 es un plano solo y Q4i arranca 0,02 s después del silencio de
  o17. 13: whoosh + tres tics en el salto a 18:10. 14: elevador.wav al bajar (fuera de cuadro, Q1t). 15: k-cloth_2 en el puño
  de "¡Viste!". 16: el texto del cartel se va a dur - 0,14 (después de "tarde.").
- Medido (MEDIR=1 + medir.py, sobre mezcla.wav): -14,1 LUFS, pico -3,1 dBFS, mediana voz-resto 29,1 LU; máximo sin voz
  -31,4 LUFS (35,5-36,0, el chat). medir.py marca 30,5 s con +4,7 LU: es la cola de la ventana de 400 ms de o13 (termina en
  30,21; el stem de voz da -29,5, apenas arriba del umbral de -30) contra el obturador de la foto (ya bajado a techo -42); no
  hay voz real en ese tramo. Todos los demás tramos con voz ≥ 11 LU.
- `check --json`: 0 errores. Snapshots de lo que cambió cada 0,5 s: `renders/snap/r1/h0.png`, `h24.png`, `h48.png`, `h72.png`
  (+ `renders/snap/r1b`, `r1c`: el chip del recuerdo y la pausa P3p corregidos); capa 3D `renders/prev/i`, `j`, `k`.
### Lo dudoso que queda
- o13 sin oído humano ("baja"/"bajá": el STT nunca pone la tilde).
- El pulgar 3D se lee como dedo grande, piel lisa; la mano detrás casi no se ve.
- La mano de Walter en Q3w queda de costado sobre la mejilla y la boca (se le ve la sonrisa): se lee como secreto, no tapa
  del todo.
- La burbuja de Daniel dura 0,56 s (10,96-11,52).

## Corrección r2 (revision-arte-r2.md, revision-sonido-guion-r2.md) · sin render ni commit
Duración y planos sin cambios: **51,00 s**, parte 2 + cierre 50,0 % (Q4i ahora en o17 + CORTE - 0,02 = 43,00).
- **ALTA sonido:** en gen.mjs el comentario de w7 se había tragado `voz("o8", T.o8); voz("w9", T.w9);` (o8 y w9 no sonaban).
  Ahora van en su propia línea. Revisé gen.mjs y todas las partes de tres.js con un script (código detrás de `//`): había un
  segundo caso en t-poses.js (P3c: la mano izquierda de Walter quedaba comentada) y uno que hice yo en esta ronda
  (t-render.js, el celular de Óscar); los tres corregidos y el script ya no encuentra ninguno.
  Medido: o8 -14,1 LUFS, w9 -14,7, w10 -12,0; **pausa del remate: silencio de voz 17,39-18,31 (0,92 s)**, -36,1 LUFS.
- **ALTA arte N1/N2 (Walter de frente):** el cheat del cuerpo no se veía porque `mirar()` le devolvía la cabeza a Óscar con
  lim 0,8. Ahora el cuerpo va 80 % a cámara y la cabeza mira a Óscar con lim 0,3 → 3/4 de frente con la boca a la vista en
  P3w, P3c (el remate: cara grande de frente), Q4 y Q4w. En P3 mira el auto con la cabeza (lim 0,45) y el giro dura ≥ 10
  cuadros. Verificado con snapshots de la página completa (hyperframes snapshot, no prev.mjs): `renders/snap/r2/h0.png`
  (12,8-19,8), `h24.png` (40,0-46,6).
- N3: sin la mano: susurra agachado sobre el celular, mirando de reojo (inclina 0,16, cabeza baja). N4: sin el pie (era la
  base de la columna detrás), las manos a los costados de la tablet y el obturador a la derecha, a la vista (los puños se
  ven grandes por estar cerca de cámara). N5: el celular de Óscar en la oreja del lado de cámara (derecha en P1n, izquierda
  en P3l/P3u) con la pantalla hacia afuera. N6: Daniel (ELENCO.daniel) al volante, del lado de cámara, con anteojos, la
  burbuja con cola a su boca; cámara más cerrada (CAM_DANV). N7: el general más bajo (el auto sube en cuadro): el rótulo ya
  no tapa la patente; la guía va a la columna del elevador.
- N8: el chat queda centrado hasta el corte (verificado 35,5-36,0). N9: sin la mano de Maxi en Q1t. N10: el push-in de P1/Q1
  entra por la izquierda de Maxi (CAM_P1B -1,65) y arranca recién en pas - 0,2 (antes había un push lento que lo cortaba);
  la burbuja de Maxi se va cuando arranca. N11: cierre sin Maxi, cámara 0,15 más atrás y la mira 0,05 más arriba. N12: la
  tablet de Óscar ×1,35 y el giro en 0,22 s. N13: en Q4o solo "Vos."; en Q4i la burbuja entera desde el corte. N14: lo dejé.
- Sonido: w15 -2 dB (antes -0,5), w7 +2,5 (antes +1,5), w11 +0,5 (antes -0,5), m3 -4 (antes -3). k-cloth_1 cuando Walter
  guarda el celular (P3u) y k-cloth_2 cuando gira el compañero (Q3w).
- fuentes.md: motor.mp3 (looneybits, OpenGameArt, CC0) y k-cloth_1/2 (Kenney, CC0); "bajá el auto". descripcion.txt: "Jefe,
  las pastillas de adelante: en el hierro."
- Medido (MEDIR=1, medir.py, medir-sfx.py sobre mezcla.wav): -14,2 LUFS, pico -3,1 dBFS, mediana voz-resto 29,4 LU, mínimo
  en tramos con voz ≥ 6 salvo el falso positivo de 30,5 s (cola de la ventana de o13 contra el obturador, ver r1); máximo
  sin voz -31,4 LUFS.
- `check --json`: 0 errores. Snapshots de lo tocado: `renders/snap/r2/h0.png`, `h24.png`, `h48.png`, `renders/snap/r2b/hoja.png`;
  capa 3D `renders/prev/l`.
- Falta (no es del constructor): `portada.png` (paso 10b, después del render). Lo dudoso: los puños de Maxi en Q1f se ven
  grandes; el celular de Óscar en P1n se ve en ángulo, no de frente.

## Arreglo final (revision-arte-r3.md) · sin render ni commit
Tiempos sin cambios (51,00 s; parte 2 + cierre 50,0 %). Audio: solo dos whoosh nuevos en el corte a la pinza (P1p y Q1p);
mezcla re-medida: -14,2 LUFS, pico -3,1 dBFS, mediana voz-resto 29,4 LU, máximo sin voz -31,4 LUFS (el 30,5 s sigue siendo
el falso positivo de la cola de o13).
- **A-R3-1 (Daniel):** sacado. La camioneta tiene los vidrios de la cabina oscuros (0x141a26, metálico) con dos reflejos crema
  en las ventanillas del lado de cámara; la burbuja "¿Hay lugar?" apunta a la ventanilla del conductor. No queda nada del
  cuerpo (el personaje no se dibuja en ningún plano).
- **M-R3-1 (P1n):** la misma pose de P3u: Óscar de frente, la cabeza apenas hacia Maxi, el celular en la oreja izquierda (la
  del lado de cámara) con el codo para abajo; CAM_ON más abierta (fov 40, más atrás): mano y celular enteros en cuadro.
- **M-R3-2 (Q1f):** la tablet estirada hacia la derecha de la cabeza de Maxi, las manos en los bordes laterales; la cámara
  detrás de la tablet (fov 34): la cabeza queda fuera de cuadro y el visor llena ~85 % del ancho, obturador a la vista.
- Bajas: el push-in de P1/Q1 ahora es un corte a la pinza (planos P1p/Q1p, con whoosh): Maxi ya no queda cortado; la burbuja
  de Maxi sigue hasta el final de "en el hierro." como "[en el hierro.]" arriba, sin cola (y 560 con el rubro, 215 en Q1);
  Q1t: la orden aparece en la tablet del atril del banco (apoyada); Q4i: la tablet en las manos de verdad de Óscar, las manos
  debajo del borde (unidas a las mangas), la tablet un poco más abajo; Q3w: el celular en la mesa delante de Walter con
  "Aprobado ✓"; P3l/P3u: el codo de Óscar para abajo y adelante, no pasa delante de la cara de Maxi.
- Verificado con `hyperframes snapshot` (página completa) cada 0,1 s en 1,7-2,8 · 4,0-4,9 · 10,9-11,5 · 22,3-22,9 · 27,2-28,3
  · 30,2-32,6 · 36,2-37,3 · 43,0-44,8: `renders/snap/fin/h0…h96.png`, `renders/snap/fin2/h0.png`, `h24.png`,
  `renders/snap/fin3/hoja.png` (Q4i corregido). `check --json`: 0 errores.
- Queda: detrás de la tablet de Q4i asoma desenfocada la cabeza de Óscar arriba a la derecha (es él quien la sostiene).
