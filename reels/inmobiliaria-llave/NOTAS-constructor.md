# inmobiliaria-llave · notas del constructor (07-12)

Forma del proyecto: la de `reels/inmobiliaria-busqueda` (gen.mjs, prev.mjs, snap.sh, medir.py, medir-sfx.py, paso10.sh,
personajes.js, partes/*.sh). Todo sale de `node gen.mjs`. La escena 3D entera está en `assets/tres.js`: se armó una vez por
tramos (`partes/tmp/tr/*.js`: utilidades, oficina y furniture de busqueda; llaves, tablero, portal, hall, Carrasco,
utilería, pantallas, poses y renderAt nuevos) y desde ahí se edita DIRECTO (los tramos ya no sirven).

## Comandos (desde reels/inmobiliaria-llave)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh <toma>         # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ d1c, r3c, narrador reusado)
python3 partes/env.py <wav> [a b]         # energía cada 20 ms (dónde cortar una toma sin pausa)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x     # solo la capa 3D; "t|px,py,pz,mx,my,mz,fov;…" prueba cámaras
./snap.sh "t1,t2,…" nombre                # snapshots con la capa HTML (con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/inmobiliaria-llave.mp4
bash paso10.sh                            # → renders/inmobiliaria-llave-final.mp4
```

## Voces (elegidas por STT y duración, NO escuchadas)
a1 01-ana-a · d1 02-diego-a (sin pausa interna) · r1 03-romina-a ×1,05 ("pe, ce": el STT oye "PS" en a y b, "bc" en c) ·
d2 04-diego-a + filtro de altavoz (STT "Isa") · r2 05-romina-b · a2 06-ana-c · **r3c = 17-romina-d "¿Y ellos?" (línea
propia desde la ronda 1; STT "ellos"; +3 dB para nivelarla con r4)** · d3 08-diego-a · r4 09-romina-b · d4 10-diego-a ·
ra 11-ramon-c (STT "para el 4 yo tengo copia") · **d1c = 18-diego-b "La tiene Romina." (línea propia desde la ronda 1; STT
"la tiene Romina", 1,06 s)** · r5 13-romina-a ×1,08 · d5 14-diego-b · d6 15-diego-a · s1 16-silvana-c ×1,1 · narrador
reusado de inmobiliaria-busqueda. Tonos de las dos líneas nuevas: partes/lineas-r1.tsv y partes/lineas-r1b.tsv.

## Duración: 46,07 s (después de la ronda 1)
Parte 1 0-20,51 · cartel 20,51-22,71 · parte 2 22,71-42,95 · cierre 42,95-46,07 (3,12 s; "Comentá" arranca 0,38 s antes en
J-cut sobre el monitor, el corte y la tarjeta caen en "LLAVES"). Parte 2 + cierre 23,36 s = 50,7 % (con el cartel 55,5 %).
Planos (s): P1 0 (cuadro 0 + push-in a Diego) · P2 2,82 (Carrasco) · P2i 3,76 (etiqueta "P. C.") · P2b 5,12 · P3 8,28
(10:40) · P4 10,30 (10:55: Diego sentado en el cantero; Romina llega corriendo) · P4r 12,47 (Romina de frente) · P4d 14,18
(la pausa y "La puerta.") · P4g 15,88 (los dos + el rótulo único arriba, 1,48 s) · P5 17,36 (desde la vereda: la hoja se
abre y sale Ramón) · P5b 18,71 (Ramón de frente) · P5c 19,71 (los dos se miran, baja el llavero) · cartel 20,51 · Q1i 22,71
(el iris abre sobre la agenda del celular) · Q1b 25,55 (vibra el celular de Romina, 0,8 s) · Q1bi 26,35 (el aviso, 1,8 s) ·
Q1be 28,15 (la etiqueta nueva) · Q1bf 29,92 ("Entero.") · Q2 31,03 (escanea y cuelga, 0,9 s) · Q2i 31,93 (la tablet, 1,8 s) ·
Q3 33,73 (el encuadre del cuadro 0) · Q3i 34,80 (inserto de la llave con la etiqueta, 0,9 s) · Q3b 35,70 (general: abren y
entran; Ramón saluda al fondo) · Q4 36,85 (por encima del hombro de Diego) · Q4d 38,57 · Q4i 40,65 (panel; completo desde
41,45: 1,5 s) · Z 42,95. Ningún plano de menos de 0,8 s (tres.js avisa "plano corto" por consola si aparece uno).

## Qué cambió respecto del plan
- "¡Llegué!" recortado (queda "¿Y ellos?", línea propia desde la ronda 1); sin el contraplano de Diego después de "¿Punta Carretas o Paso Carrasco?" (P3
  arranca con él bajando el celular). Q2 tiene solo la devolución (el retiro del sábado se sacó en la ronda 1).
- Diego en P4 está sentado en el borde del cantero de la izquierda del portal (en el escalón las piernas quedaban enterradas).
- En la parte 2 Romina lleva solo las dos llaves que sacó (PTC-07 y PCA-03, con QR): el panel dice "Afuera 2" y una es
  PCA-03 Paso Carrasco. El tablero tiene 25 ganchos con plaquita de código; PTC-07 en el gancho de arriba a la derecha.
- La PTC-07 suelta se dibuja ×2 (de dibujito) y el llavero de Romina ×1,7 (que se lea "demasiadas llaves").
- (ronda 1) P5/P5b/P5c: Diego y Romina no se mueven del cantero; Ramón sale al umbral.

## Mezcla (MEDIR=1 node gen.mjs; python3 medir.py; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav)
-14,0 LUFS, pico -5,8 dBFS. voz − resto mínimo +13,7 LU (ventanas pareadas). Sin voz: máximo -31,0 LUFS. Música:
pizzicato en la parte 1 (baja al 25 % en "La puerta." y corta seca en el stinger), pizzicato-lleno en la parte 2 (techo -40).
SFX solo de assets/sfx (+ bsb-pip de ferreteria-gremio): calle, pájaro, auto-pasa, llaves (Ramón con vel 0,8 y pasabajos),
puerta-abre, pasos, whooshes, pop, k-tick-1, click-soft, k-tono, ding, vibra, notification, k-metal-click, bsb-pip, cero,
elevador, stinger.

## Ronda 1 de revisión (director de arte + guion + sonido)
Control nuevo en tres.js: `controlCaras()` proyecta la cabeza de cada personaje visible y avisa (prev.mjs lo imprime en
"avisos") si una tarjeta o la punta de una cola la pisa; `hablar()` avisa si el globo no entra arriba de la cabeza. Barrido
cada 0,1 s de todo el reel: sin avisos (salvo 1-28 px del globo de Romina sobre la NUCA de Diego al entrar en Q4, corregido
corriéndolo 7 cm).
- Arte 1 (burbujas sobre la cara de Diego): P1/P3/Q3 con la cámara mirando más arriba (la gente más abajo), Diego 24 cm a
  la derecha, globos de Ana más chicos (84 y 74 px) y corridos a la izquierda, más aire sobre el jopo (AIRE.Diego).
- Arte 2 (llavero contra la cara de Diego): Romina lleva el llavero en la mano izquierda (la del lado de la cámara), delante
  del cuerpo; se para 1,15 m a la derecha de Diego. P4r es un plano nuevo de frente a ella (15 y 16: sin aros, la cola va a
  la boca).
- Arte 3, 9, 10, 17: P5 ya no es desde el hall. La hoja abre 83° hacia adentro y Ramón sale al umbral (nunca la cruza);
  Diego sigue sentado en el cantero y Romina al lado hasta el cartel (sin salto ni giro de 180°); P5c vuelve a los dos.
- Arte 4: un solo rótulo de tres líneas, arriba, 1,48 s.
- Arte 5-6-7: sin el retiro del sábado (Q2s, Q2si); Q1b 0,8 s, aviso a Romina 1,8 s (4 bloques grandes), tablet 1,8 s con
  "Reservada: Diego · sáb 10:00", panel completo 1,5 s. El plano corto de Diego mirando el celular (Q1) se sacó: el iris
  abre directo sobre la agenda (18 y 19); el aviso de la agenda llega hasta abajo (sin bloque gris).
- Arte 8: "Acá." → corte limpio al inserto de la llave con su etiqueta (Q3i, 0,9 s). Q3b arranca con Diego ya en la hoja.
- Arte 11: la campera cubre el hombro hasta el cuello (assets/personajes.js, perfil de la campera): sin astillas blancas.
- Arte 12-13: Q4 por encima del hombro de Diego (Romina de frente, llenan el cuadro); Q4d de frente a Diego, que ahora se
  para en (0,88, 1,2) para que el monitor de Romina no lo tape.
- Arte 14: C_P2f para "Entero.". Arte 20: textos de interfaz ≥ 36 px efectivos (ver dibujarPantD/R/MS).
- Guion: portada.png hecha (portada-src/fondo-limpio-0.05.png, VER=portada); sello "ALQUILADO ✓"; etiquetas kraft sin
  Malvín ni Pocitos ("Comercial", "Jacinto V.", "P. Batlle"; "Buceo" y "Prado" al lado de "P. C."); la fila CEN-11 es de
  Agustina; la tablet en Q4 dice "Martín y Ana · firman el lunes".
- Sonido: S1 r3c y S2 d1c como líneas propias; S3 la llave tintinea 0,42 s antes de "Acá." con techo -34; S4 puertas
  (Diego -34, Ramón -35); S5 réplicas entre personajes ≥ 0,15 s (a1→d1, d2→r2, r3c→d3, d3→r4, a1→d5, r4→d6).
- plan.md quedó como estaba (es el plan original: todavía nombra RESERVADO y el retiro del sábado).

## Ronda 2 de revisión
Duración 46,20 s · parte 1 0-20,51 · cartel 20,51-22,71 · parte 2 22,71-43,09 · cierre 43,09-46,20 · parte 2 + cierre
23,49 s = 50,8 %. Planos: P1 0 · P2 2,82 · P2i 3,76 · P2b 5,12 · P3 8,28 · P4 10,30 · P4r 12,47 · P4d 14,18 · P4g 15,88 ·
P5 17,36 · P5b 18,71 · P5c 19,71 · Q1i 22,71 · Q1b 25,69 · Q1bi 26,49 · Q1be 28,29 · Q1bf 30,06 · Q2 31,17 · Q2i 32,07 ·
Q3 33,87 · Q3i 34,94 · Q3b 35,84 · Q4 36,99 · Q4d 38,71 · Q4i 40,79 · Z 43,09. (Los tiempos de la sección "Duración" de
arriba son los de la ronda 1.)
Mezcla: -14,0 LUFS, pico -5,8, voz − resto mín. +10,6 LU, máximo sin voz -31,6. Barrido controlCaras cada 0,1 s: sin avisos.
- Regla nueva: ningún texto por debajo de y 1560 (la interfaz de Instagram lo tapa). Rótulos en y ≈ 1465-1492; "¡Esa!"
  con tope en 1554 y P2b con cámara propia más abierta (C_P2b); el cierre: tarjeta en top 1150 que sube a 950 cuando
  entra la barra de scalerics.com (top 1362); C_Z más abierto para que no tape la cara de Silvana.
- Q1i: "Aviso enviado a Romina" queda 0,95 s (Diego toca el botón 0,3 s antes de terminar la frase). El chip "Viernes,
  17:00." dura todo el plano. Ya NO hay globo de Diego: la línea "La tiene Romina" está resaltada en verde en la pantalla.
- Panel de Silvana: lienzo 1000 × 1470 (MS.H 0,5); sello RESERVADO ✓ (otra vez), sin miniatura, los tres números entran
  juntos, la comisión verde va adentro del panel (la tarjeta COMV ya no se usa).
- Tablet más chica (margen a los lados) y con el contenido repartido; aviso del celular de Romina llena la pantalla.
- P4: Romina llega antes de hablar y dice "¿Y ellos?" de 3/4 de frente; espera "La puerta." seria; cabeza de 3/4 en P4g/P5c.
  En P4r se ocultan las plantas del cantero derecho (plantasD).
- P5: la hoja se abre en el fondo de P4g (T.abre = p5 - 0,3); al corte ya está abierta y Ramón sale por el vano.
- Q3i: inserto sobre navy liso (PT y Diego ocultos): solo la llave y su etiqueta. Q3b: Diego al costado de la hoja abierta,
  Ana y Martín entran escalonados; Ramón ya no aparece en la parte 2.
- Portada: en VER=portada los tres se juntan (overrides en las poses) y Ana va de 3/4; cámara nueva.
- Sonido: segundo tintineo en el inserto (q3i + 0,44, techo -34); stinger en P1 - 0,22.


## Render final (después de la ronda 2; ronda 3 de revisión pendiente)
`check`: 0 errores. Render (SwiftShader, --workers 2, con otro render en la máquina): 10 min 31 s (captura 10 min 20 s).
`renders/inmobiliaria-llave-final.mp4`: 46,20 s, 1080x1920, 30 fps (1386 cuadros), H.264 ~4,4 Mbps. Audio: -14,1 LUFS
integrado, pico real -4,7 dBTP, LRA 6,9 LU, loudnorm lineal, sin clipping. Hoja de cuadros y cuadros 0 / cartel / panel /
último mirados: sin negros, vacíos ni textos cortados. portada.png sin cambios (cumple).

## Ronda 3 de revisión (ningún defecto alto) · render final
Duración 46,40 s · parte 1 0-20,62 · cartel 20,62-22,82 · parte 2 22,82-43,20 · cierre 43,20-46,40 (3,2 s) · parte 2 +
cierre 23,58 s = 50,8 %. Planos: P1 0 · P2 2,82 · P2i 3,76 · P2b 5,12 · P3 8,39 · P4 10,41 · P4r 12,58 · P4d 14,29 ·
P4g 15,99 · P5 17,47 · P5b 18,82 · P5c 19,82 · Q1i 22,82 · Q1b 25,80 · Q1bi 26,60 · Q1be 28,40 · Q1bf 30,17 · Q2 31,28 ·
Q2i 32,18 · Q3 33,98 · Q3i 35,05 · Q3b 35,95 · Q4 37,10 · Q4d 38,82 · Q4i 40,90 · Z 43,20.
Render: 10 min 54 s. Final: 1080x1920, 30 fps, -14,1 LUFS, pico real -5,8 dBTP, voz − resto mín. +6,4 LU, máximo sin voz
-31,1 LUFS. `check` 0 errores. Verificado con cuadros del MP4 final (renders/ver3/).
- A1/A2/A3 (llavero de Romina): `llaveroEnMano(ll, per, mira, t, mano, dy, afuera)`. En el portal el aro va agarrado por
  arriba (dy -0,08), 5 cm hacia afuera del cuerpo y con el abanico mirando hacia afuera (mira = null): las etiquetas
  cuelgan debajo del antebrazo. La mano derecha cuelga al costado en todo P4-P5c (una sola pose: de lado parecía abrazar
  el llavero y de frente era mano en la cadera). En Q1b (brazo bajo) el aro cuelga de la mano (dy -0,05).
- A4: la pastilla de "PTC-07" de la tablet mide lo que el texto. A5: la tarjeta del aviso mide 740 (termina arriba del
  rótulo), el resaltado "La tiene Romina" y "Aviso enviado" se ajustan al ancho.
- A6: el globo de Diego y el chip "Sábado, 10:00." duran hasta el corte (el chip ya no tiene salida).
- A7: rótulo "11:40 · señaron el de las once" a 54 px. A8: "que dice «P. C.»." con punto; `T.pc` = r1 + 1,02 (la voz dice
  "pe" en r1 + 1,04); el corte al inserto (`T.p2i`) no se movió: en el inserto el globo dice "que dice…" hasta `T.pc`.
- A9: la escoba se ubica por el punto del palo que va en el puño (antes, con la inclinación, quedaba al lado de la mano).
- A10: el cartel centrado de verdad (.texto con left/right -300 px y nowrap; 138 y 126 px).
- S1: d2 = 20-diego-c "¡Sí, esa!" (STT "Sí esa"; a también, b "sí Isa"; 19-diego "¡Esa es!": a sí, b y c no), +3 dB;
  globo "¡Sí, esa!". S2 "Acá." +3 dB. S3 pasos de la corrida hasta ~10,7 (5 pasos) y llaves 0,6 s. S4 puerta-abre en
  q3b - 0,14. S5 cola +0,08 s (0,2 s de aire; más rompía el cierre de 3,2 s). S6: en la parte 2 los SFX pueden subir
  hasta su techo (antes la ganancia máxima era 0 dB) y los de interfaz van con techos de -33 a -39 (sumados: -31,0 a -33
  en los tramos sin voz).
- Se deja como está (decisión del coordinador): la franja inferior del cierre, los rótulos que tapan cuerpos pero no
  caras, el fondo borroso de la tablet y el tercio inferior del formulario de la agenda.
- snap.sh busca rutas "/home…" en la salida de snapshot: en un worktree fuera de /home no encuentra los PNG (están en
  .hyperframes/artifacts/snapshots/<id>/).

## Pasada final del director de arte (08-12, sobre el render final)
Ningún defecto alto. Corregidos los dos medios: Romina en P4/P4g llevaba el aro a la altura del mentón (ALTO 0,52 → 0,42,
MEDIO 0,36 → 0,30) y en Q3b la cabeza de Ana pisaba la cara de Diego (destino PTX + 0,12, z 0,2 → PTX − 0,08, z 0,12).
Re-render: 11 min 12 s (SwiftShader, 2 workers). Final -14,1 LUFS, pico real -7,0 dBTP, 46,40 s. Quedan bajos: pelo de Romina
tocando el borde en P4g, aro cortado y agujero macizo en los insertos de la llave, fila "Reservada" que entra 0,2 s tarde en la
tablet, salto de mirada de Diego en el primer cuadro de Q4d.
