# tienda-paysandu · notas del constructor (03-12, al día con la corrección r1)

Proyecto con la forma de tienda-tenes-stock: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: se reusaron del base el depósito de
"Casa Pao · Importados" (piso, paredes, franja, estantería), el living de Graciela, Paola, Mica y Graciela, los celulares,
las tarjetas pegadas a la cámara (globos, rótulos, guías), la cámara por planos y las poses. Se sacaron las freidoras, la
mesa de fotos, el aro de luz, el cuaderno, el local, Walter y la historia. Las cajas de la pared son genéricas ("CASA PAO ·
IMPORTADOS" con flechas, sin producto).

## Objetos nuevos (assets/tres.js)
mesa de despacho (tapa de madera, patas navy3) · cajitas de regalo kraft con cinta verde y moño (`crearCajita`, pilas con
semilla y `fusionar`: lunes tapada, jueves casi vacía, parte 2 con etiqueta impresa) · etiquetas grandes con textura viva
(`dibujarEtiqueta`: a mano en Caveat que se escribe letra por letra, o impresa con "Pagado ✓" y código de barras) ·
marcador navy en la mano de Mica · rollo de etiquetas · pilar con el reloj de pared (`crearReloj`, 8:00 → 13:00) · carro de
despacho con cajitas (quedó de utilería; el plano del carro se sacó por tiempo) · impresora térmica navy con la tira que
sale · tablet en atril (mira a Paola y a Mica, detrás de la mesa) · mochila verde de Mica (Q5) · EL MAPA (x = -40): Uruguay
extruido (tapa crema, cantos navy3) sobre piso navy, río Negro, puntos de Montevideo y Paysandú, ruta roja que aparece
detrás de la cajita que vuela · lámpara luna (esfera con cráteres emisiva, luz puntual cálida) y caja de regalo abierta
en la mesita del living.

## Comandos (desde reels/tienda-paysandu)
```
TOMAS="a b c" bash partes/reintentar.sh        # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                      # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                         # assets/voice/ desde las tomas elegidas
node gen.mjs                                    # todo; SINAUDIO=1 sin mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                                # voz contra resto por tramos de 0,5 s (después de MEDIR=1)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre
./pv.sh "t1,t2,…" nombre                        # solo la capa 3D (prev.mjs con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/tienda-paysandu.mp4
bash paso10.sh                                  # paso 10 → renders/tienda-paysandu-final.mp4
```

## Voces (partes/procesar.sh) · Paola Aoede · Mica Zephyr · Graciela Gacrux · cartel Rasalgethi (toma de hacen-envios)
Elegidas por STT y duración (no se escucharon): pa1 01-paola-b (hueco 0,6-1,0 → 0,24, atempo 1,08) · pa2 02-paola-b ·
g1 04-graciela-c (chat, atempo 1,12) · pa3 05-paola-a · g2 06-graciela-c (chat, 1,1) · pa4 07-paola-a (la pausita queda) ·
g3 08-graciela-c (chat, hueco) · mi2 09-mica-a (1,12) · pa5 10-paola-a (hueco) · g4 12-graciela-a (hueco, 1,07) · mi3
13-mica-a (hueco 0,74-1,4) · g5 14-graciela-c (hueco) · pa6 15-paola-c (hueco, 1,06) · mi4 16-mica-a · pa7 17-paola-a.
- **Cambio de texto:** "¡La calle, Pao!" → **"¡Paola! ¡Es la calle!"**: en las tres tomas el STT oía "Lacalle Pou"
  (el apellido del expresidente). Se rehizo la línea 08 y se cambió en guion, plan, ganchos y burbuja.
- **"De alguien que compró." va en burbuja muda** (regla del coordinador: la parte 1 pasa de 20,5 s). 03-mica-a quedó
  elegida por si se vuelve a la voz.
- Para escuchar: "llevala" (el STT oye "se va la voz"), "Pao" en 04 (el STT no lo oye con el filtro de chat), "De" en 13.

## Tiempos (gen.mjs) · 48,97 s
- parte 1 0-20,98: P1 0 (cuadro 0) · P1i 2,23 etiqueta · P2 3,15 · P2i 3,80 transferencias · P2c 4,95 (burbuja muda) · P2b
  5,84 reloj + rótulo · P4 6,62 jueves · P4i 8,62 seguimiento · P4r 9,92 · P4c 11,87 (pausa 0,4 s, "Tocaron" en 12,27) ·
  P4b 14,40 mapa (viaje 14,5-15,7) · P5 16,75 · P5i 17,22 · P5r 18,88 ("Caminando", Mica se mira los pies 19,93)
- cartel 20,98-23,43
- parte 2 + cierre 23,43-48,97 (25,54 s, 52 %): Q1 23,43 · Q1i 24,03 (campos 24,18-25,8, Pagado 26,33) · Q2 26,93 · Q2i
  29,25 · Q3 30,67 impresora · Q3i 31,57 · Q3t 32,42 (0 → 38) · Q4 33,72 · Q4i 35,47 aviso · Q4b 36,3 timbre · Q4c 38,31
  lámpara · Q5 39,16 · Q5i 39,66 · Q5r 41,27 · Q5b 43,43 · QC 45,51 (3,46 s)
- Más largo que los del 01-02/12 (45-47 s): 10 parlamentos en la parte 1 y 3 callbacks con audio reusado.

## Sonido
Mezcla -14 LUFS, pico -4,2 dBTP (mezcla.wav). Voz contra resto: mínimo 7,8 LU en los tramos con voz. Sin voz: máximo
-31,3 (se bajó el "+5 dB en tramos sin voz" a +2: el reloj y la impresora pasaban -31). Sumados bsb-timbre, bsb-impresora y
bsb-marcador (fuentes.md).

## Pasadas de snapshots (pv.sh / snap.sh)
- Pasada 1 (capa 3D): P1 con Mica tapada por la pila y Paola cortada → pila a la izquierda, Mica y Paola reubicadas,
  cámara frontal; P1i y P5i con la cámara dentro de la cabeza de Mica → inserto de la etiqueta desde adelante y arriba y
  Mica escondida en el inserto; manos tapando la pantalla en P2i/P4i/Q1i/Q4i → se esconde a quien sostiene; P2 y P4c
  demasiado cerca; P5 con Mica cortada (Paola pasó detrás de la mesa); mapa sin Montevideo a la vista al final.
- Pasada 2 (todo, cada 1 s): etiquetas a mano con PAYSANDÚ y COLONIA? cortadas en el borde → la letra se achica para
  entrar; chip "Jueves" pisando la burbuja → burbujas de P4 más abajo; Q2 con Paola de espaldas → Paola detrás de la mesa
  al lado de Mica y la tablet girada hacia ellas; Q1i con la burbuja tapando "Pagar"; Q4c con la cabeza cortada;
  mochila invisible (verde, más atrás, sin girar).
- Pasada 3 (todo, cada 0,5 s): P4c todavía muy cerca; caja intrusa en P5i (pila del jueves movida); mano de Paola en
  Q5i; Q5b con la burbuja tapando la cara de Mica → cámara más lejos y más alta; manos cortadas en el cierre.

## Render y portada
- Render `renders/tienda-paysandu.mp4`: 12,2 min (captura 11 min 59 s, 1470 cuadros, 2 workers). Paso 10 (`bash paso10.sh`):
  `renders/tienda-paysandu-final.mp4`, 49,0 s, -13,95 LUFS, TP -4,9 dBTP. Hoja del final: `renders/hoja-final.png`.
- Portada: fondo limpio con `VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs
  1.5 renders/prev/por` → `portada-src/fondo-limpio.png` (Mica escribe la etiqueta, Paola con el celular, los regalos);
  `node herramientas/portada.mjs tienda-paysandu` (desde la raíz) → `portada.png`: "Lunes, 8:00." / "¿A Paysandú?" / sello
  TIENDAS ONLINE. El texto roza el mentón de Mica.


## Corrección r1 (revisiones `revision-*-r1.md` + decisiones del coordinador)
**Estado nuevo: 45,8 s** · parte 1 0-20,59 · cartel 20,59-22,89 (2,3 s, narrador con atempo 1,17) · parte 2 22,89-42,83 ·
cierre 42,83-45,8 (2,97 s). Parte 2 + cierre 22,91 s (50 %). Lo de "Tiempos (gen.mjs) · 48,97 s" de arriba es la versión vieja.
- **Fuera las transferencias sin nombre** (repetía inmobiliaria-alquileres): sin pa2, mi1 ni mi3; Q2 es un inserto mudo de
  la tablet ("Cada pedido entra pago y con nombre"). El rótulo del reloj dice "38 direcciones / a mano, hasta las 13:00".
- **Tiempos:** P1i 2,23 (la etiqueta "Ciudad: PAYSANDÚ" entera y quieta 2,68-4,0) · P2b 4,0 reloj · P4 5,2 · P4i 7,2 · P4r
  8,5 · P4c 10,45 (pausa 0,6 s, "Tocaron." en 11,05) · P4b 13,18 mapa (viaje 13,28-14,48; "más de 370 km" desde 14,28 y
  "Reenvío: $ 390" desde 14,98, hasta 16,23) · P5 16,23 · P5i 16,65 · P5r 18,29 · Q1 22,89 · Q1i 23,49 · Q2 26,39 · Q3
  27,84 · Q3i 28,74 · Q3t 29,69 · Q4 30,99 · Q4i 32,81 · Q4b 33,61 · Q4c 35,62 · Q5 36,62 · Q5i 37,12 · Q5r 38,66 · Q5b
  40,82 · QC 42,83.
- **Voces:** g3 = 08-graciela-a (STT "Paola es la calle"; tres tramos con 0,1 s entre medio, atempo 1,2) · pa5 =
  10-paola-b (la "sh" de "llevala" con más energía; el STT sigue oyendo "se va la voz") · pa7 atempo 1,1 · mi2 1,16.
- **ALTA, el pelo de Mica:** peinado "coletaAlta" con `sinFlequillo` (mechas en la nuca y los costados, sin casquete
  pelado) y Mica girada de 3/4 hacia cámara en la punta de la mesa (ME giro 0,6); cámara de P5/Q5 corrida para separar
  su cabeza de la de Paola.
- **Paola en los remates:** ceja levantada asimétrica y media sonrisa (sin ceño) en "Tocaron.", "Esa llevala vos." y
  "Sale con el resto."; tranquila mirando la tablet en Q2.
- **Mapa:** Uruguay con ~40 puntos; Argentina y Brasil como losas navy3 claras (DoubleSide): el agua dibuja el río
  Uruguay y el Río de la Plata; río Negro grueso celeste; sin la losa de agua (el escalón); el país entero en cuadro; la
  cajita sin sombra.
- **Living:** lámpara con brillo propio, halo y luz puntual fuerte; caja con papel de seda crema, cinta verde y la tapa
  plana con su moño; sin la taza (se metía en la caja).
- **Insertos:** celular de la compra al 76 % (corrido abajo para que el rótulo no tape la cabecera) y del aviso al 80 %;
  etiqueta impresa al 40 %; rótulos y burbujas en el borde vacío; la tablet con dos pedidos y letras de 62-130 px.
- **Otros:** Q3 sin Mica (la cara cortada arriba); cierre con la cara más arriba; el aviso sin el cuadro vacío; "Compra
  hecha" y la tilde del mapa dentro del celular; la etiqueta impresa aparece al salir de la impresora; el seguimiento dice
  "Jueves 16:40 · Paysandú"; pop en el rótulo de los campos.
- **Mezcla:** el duck de la música no tomaba la primera voz de la parte 2 (el filtro descartaba la frase pegada al cartel):
  arreglado (`b > x[1] && a < x[1] + dur`), el duck de la parte 2 en 0,3. Voz contra resto mínimo 7,9 LU; sin voz máximo
  -31,3; -14 LUFS, pico -4,7 dBTP. Impresora, ding del pago y Q2 más bajos.
- **Portada (`grande` queda "¿A Paysandú?"):** modo VER=portada con Mica parada mostrando la etiqueta PAYSANDÚ a cámara
  (×2,3, las manos abajo para no taparla) y Paola entera; zoom 1,0, foco 20 %. `portada-src/fondo-limpio.png` nuevo.
- Vistas previas de esta ronda: `renders/prev/r1`, `r2`, `r3`, `por`.
- **Render r1:** `check` ok (0 errores) · render 12,1 min (captura 11 min 41 s) · `paso10.sh` → `renders/tienda-paysandu-final.mp4`
  45,80 s, -13,94 LUFS, TP -4,45 dBTP · hoja a 2 cuadros por segundo: `renders/hoja-final.png` · portada rehecha con la
  cámara de portada corrida a la derecha (Paola entera, Mica con la etiqueta, el texto debajo de las caras).

## Corrección r2 (revisiones `revision-*-r2.md`)
**45,73 s** · parte 1 0-20,51 · cartel 20,51-22,81 · parte 2 22,81-42,75 · cierre 42,75-45,73 (2,98 s) · parte 2 + cierre 50 %.
- Seguimiento (7,2-8,5): la tarjeta de "Entregado" más alta, con "Jueves 16:40" (46 px) y "Paysandú" (64 px) cada uno en su
  línea (≥ 40 px en el inserto).
- "¡El timbre! ¡El de casa!" (Q4b): plano más abierto y más alto (la cabeza entera), la burbuja fija arriba de la cabeza
  con la cola a la boca, Graciela gira menos (los anteojos no sobresalen).
- pa5 = 10-paola-c (la [ʃ] más fuerte, recomendada por sonido), hueco 1,22-1,47 → 0,18 s, atempo 1,06 (2,05 s).
- BAJAs: la tablet con dos contadores ("Para despachar" / "Despachados", rótulos de 72 px); las burbujas de Mica ("¿Y
  Colonia 1450?" y "championes") fijas arriba con la cola a la boca, sin dar vuelta la cola ni pisar el pelo; "¿COLONIA?"
  con su signo; Graciela sin ceño en el timbre y en la lámpara; el ding del contador cuando llega a 38 (cuenta + 0,96);
  la etiqueta impresa cae cuando termina de salir la tira (saleEtq = q3 + 0,96; inserto Q3i desde q3 + 1,0); el río
  Negro arriba del bisel de la silueta (ahora se ve); en la compra la burbuja de Graciela va arriba y el rótulo abajo,
  que se va antes del pin: "Pagar" se ve antes del toque; el rótulo de Q2 dice "Cada pedido entra pago y con la
  dirección bien".
- guion.txt con los tiempos nuevos y la línea chica real; comentario de gen.mjs (P1, el chip) al día.
- Portada sin cambios (nada de lo tocado la afecta).
- Vistas previas: `renders/prev/r4`, `r5`.
- **Render r2:** `check` 0 errores · render 11,4 min · `paso10.sh` → `renders/tienda-paysandu-final.mp4` 45,78 s, -13,94 LUFS,
  TP -4,98 dBTP. Cuadros del mp4 en los tramos tocados: `renders/hoja-r2.png`. Mezcla: voz ≥ 13,4 LU sobre el resto,
  sin voz máximo -31,2.

## Corrección r3 (`revision-arte-r3.md`, 3 MEDIA)
- Impresora: una sola tira (T.imprime = q3 + 0,1) del ancho de la etiqueta y con su textura (clon, revelada desde la punta
  en 0,45 s); en saleEtq = q3 + 0,62 la etiqueta arranca exactamente en la pose de la tira y cae girando a la mesa en
  0,2 s (sin cambio de cuadro). Un solo sonido de impresora y un "papel" al apoyarse.
- Inserto de la etiqueta impresa (Q3i) al 88 % del ancho (llena 0,32): "Pagado ✓" y el código de barras enteros.
- Texto fantasma: "Comentá ENVÍOS" arranca en el corte (T.palabra = qc + 0,01); el chip "Otro lunes, 8:00." termina antes
  del corte a Q3.
- Extras: la burbuja de Graciela en la compra más chica y el celular más abajo (no tapa la cabecera); Graciela sin guiño
  con la lámpara.
- **Render r3:** `check` 0 errores · render 12,9 min · `renders/tienda-paysandu-final.mp4` 45,78 s, -13,94 LUFS, TP -4,98.
  Revisado cuadro a cuadro a 30 fps: 27,6-30,0 (`renders/f30/a.png`) y 42,5-43,0 (`renders/f30/b.png`): la tira sale y cae
  sin saltos, el chip se va antes del corte, la tarjeta del cierre entra recién en el primer cuadro de Paola.
