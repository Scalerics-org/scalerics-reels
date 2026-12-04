# dist-sidra · notas del constructor (04-12)

Proyecto con la forma de dist-armado: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` y se edita DIRECTO (se armó una vez concatenando
`partes/tmp/t3/*.js`: no volver a concatenar). `assets/personajes.js` es el de dist-armado sin cambios (Rubén, Darío,
Graciela = `clienta`, Héctor, Nico = `empleado`, Marta = `duena` con campera navy en vez del delantal).

## Comandos (desde reels/dist-sidra)
```
TOMAS="a b c" bash partes/reintentar.sh                    # tomas Gemini (partes/lineas.tsv)
LINEAS=partes/lineas-r.tsv TOMAS="a b c" bash partes/reintentar.sh   # retomas 11b, 13b, 16b
bash partes/medir-tomas.sh [toma]                          # recorta silencios a partes/rec/ y mide "oyó:"
bash partes/procesar.sh                                     # assets/voice/ desde las tomas elegidas (atempo)
node gen.mjs                    # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana; Q4_EXTRA=s
python3 medir.py                # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x        # solo la capa 3D ("t|cam;t|cam"; FULL=1 a 1080)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre            # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-sidra.mp4
bash paso10.sh                  # → renders/dist-sidra-final.mp4 (loudnorm en dos pasadas, crf 16)
```
Antes de commitear: borrar `assets/audio/stem-*.wav` (MEDIR). Portada: NO hecha (portada.json es el borrador del
guionista, t 12,4 = la grúa de P4; ver "Dudoso"). Para el fondo limpio:
`LIMPIO=1 SINAUDIO=1 VER=cam:<px,py,pz,mx,my,mz,fov> node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs <t> renders/prev/por`
→ `portada-src/fondo-limpio.png`, después `SINAUDIO=1 node gen.mjs`.

## Voces (partes/procesar.sh) · elegidas por STT y duración, NO escuchadas
Rubén **Algenib** · Héctor **Sadaltager** · Nico **Fenrir** · Graciela **Gacrux** · Marta **Aoede** · Darío **Schedar** ·
cartel **Rasalgethi**. Tomas: h1 01-hector-a (atempo 1,12, con filtro de teléfono en la mezcla) · r1 02-ruben-a (1,08) ·
g1 03-graciela-c (1,1) · n1 04-nico-b · r2 07-ruben-b (1,1) · d2 08-dario-b (1,1) ·
n2 09-nico-b · n3 10-nico-c (1,05) · h2 11-hector-a (1,12) ·
h3 **13b**-hector-a ("Conseguí en otro lado.", el recorte de voces.md) · h4 14-hector-c · narrador 15-narrador-b (1,08) ·
n4 **16b**-nico-b ("Esa es de Héctor. Te reservo otra.", el recorte) · d3 17-dario-c · r4 18-ruben-a (1,1) · h5 19-hector-a
(1,05) · r5 20-ruben-c (1,12). Parte 2 con el MISMO archivo: h1, r1, h2. Desde el recorte no se usan 05-marta, 06-dario ni
12-ruben (quedan sus tomas en partes/).
"oyó:" con el texto del guion = guion salvo: **h2 "Rubén, ¿y mi sidra?"** (las 6 tomas, también las 11b con "SI-dra",
dan "me sida"/"misil": ESCUCHAR), **r2** "la de Thor" (= "la de Héctor", escuchar), **d3** "vector" (= "De Héctor"), r5 "comentar reserva" (escuchar el "Comentá").

## Duración y planos (s): 49,8 (versión recortada, 04-12)
Recorte pedido por el coordinador (total ≤ 50 s, parte 2 + cierre ≥ 47 %, sin tocar las pausas de los remates):
fuera r3 "Héctor…" y el primer plano P4r; P3 mudo (sin m1 ni d1: Marta señala, Darío mira su costado y escribe MARTA, la
burbuja "Ahora es suya." sin voz 1,25 s); Q2 entra directo al celular de Nico (sin repetir a Graciela ni la pantalla
partida); Q3 sin la pregunta de Marta (Darío le habla directo); Q3i y Q4 más cortos; cartel 2,09 s; h2 y r5 con atempo
1,12. "Mandame dos cajas." entra (con `CON_H5=0 node gen.mjs` sale y Héctor levanta el puño mudo: 49,2 s pero 46 %).
Pausas de los remates intactas: 0,4 s + la grúa (1,0 s) antes de "Le queda un costado."; 0,49 s antes de "¿Te vendo?".
Parte 1 0-24,28 · cartel 24,28-26,37 · parte 2 + cierre 26,37-49,8 = 23,43 s (**47,05 %**).
P1 0 (DISTRIBUIDORAS + "1 de diciembre."; recuadro de la llamada con Héctor; Rubén escribe HÉCTOR) · P2 4,14 (partida:
Graciela / Nico pega GRACIELA sin mirar) · P3 8,07 (mudo: Marta señala, Darío escribe MARTA) · P3o 9,67 (órbita, rótulo
"1 pallet · 100 cajas") · P4 10,79 ("23 de diciembre, 7:00."; r2 / d2 / n2; grúa 15,31 con "Prometidas: 300 cajas · Hay:
100"; Nico rodea) · P4n 16,31 ("Tranquilo, jefe. Le queda un costado.") · P5 18,92 (partida: Héctor en las cajas grises /
Rubén al teléfono; "Rubén, ¿y mi sidra?" / "Conseguí en otro lado.") · P5h 21,56 ("¿Te vendo?" 21,99, palmada; rótulo de la
plata 22,98) · cartel 24,28 · Q1 26,37 (el encuadre de P1, el mismo audio) · Q1i 28,5 (Disponible 100 → Reservado ✓; "Héctor.
Es tuyo.") · Q1p 30,49 (etiquetas impresas; "Cada pedido de fiestas reserva stock con nombre") · Q2i 31,84 (celular de
Nico: Reservado Súper Héctor → "Esa es de Héctor. Te reservo otra." → A pedido ✓; "Antes de prometer, ve lo que hay") ·
Q3 34,73 (Darío con la tablet: "De Héctor. De los cuatro lados.") · Q3i 36,79 (Faltan 200 → Pedido ✓ · Llega el 15) · Q4
38,39 (grúa sobre tres pallets) · Q4m 39,24 (panel; los valores finales desde 39,85) · Q5 40,59 (partida: "Rubén, ¿y mi
sidra?" / "En el camión. ¿Te vendo pan dulce?" / "Mandame dos cajas." 44,55) · Q5i 45,58 (+ Pan dulce × 2 ✓) · C 46,33
(tarjeta RESERVA sobre "Comentá"; línea chica 48,0).

## Mezcla (MEDIR=1 node gen.mjs + medir.py)
mezcla.wav -14 LUFS. Voz contra resto: mediana +24,1 LU, mínimo +10,8. Tramos sin voz: máximo -31,9 LUFS. SFX reales (créditos en fuentes.md): fibra (bsb-fibron), cinta + pop en cada cartón, ruedas de la zorra, pasos,
whoosh en órbita y grúa, glitch con el rótulo rojo, vibra, palmada en la caja, stinger después de "¿Te vendo?", clicks y
notificación en los celulares, ticks y cero en el panel, el camión. Música pizzicato de los dist-*, cortada en el stinger.

## Pasadas propias
prev a-g (capa 3D) y snapshots cada 0,5 s p1, p2, p3 (renders/snap). Corregido: P1 demasiado cerca y Rubén tapando el
cartón (cámara más atrás, push-in corto, cartón más a la izquierda); la burbuja de Héctor pisaba el recuadro y la cara de
Rubén (debajo del recuadro, en tres líneas); Marta cortada y de espaldas en P3 (más cerca del pallet, mira a cámara, señala
con la izquierda); cámaras fuera del depósito en Q4 y el cierre (la pared z -2,6) → pallets de Q4 en fila hacia el fondo y
Rubén del cierre más adentro; la grúa de P4 metida en una guirnalda (estrella en primer plano) → desde la esquina -x/+z;
el mate de P4r con la bombilla en el bigote (más abajo); Héctor cortado arriba en P5/P5h/Q5 y burbujas sobre caras en las
partidas (miras más altas); el panel con "38 de 38" pisando el texto; tilde sobre "Reservado"; "200 cajas" y "Sin stock:
aviso a Rubén" que no entraban; la tablet de Darío de canto (ahora mira a cámara); Marta y Darío asomando arriba del pallet
en la órbita (se ocultan desde el costado de HÉCTOR); el marco y el chip de la llamada asomando sobre el inserto de Q1.
`check --json`: ok, 0 errores.

## Dudoso / para los revisores
- 49,8 s y 47 %: justo en los límites del recorte.
- Recorte, pasada propia cada 0,5 s (renders/snap/r1) y control de los arreglos (renders/snap/r2): Marta y Darío ya no se
  cruzan delante de la órbita (se ocultan durante P3o); Graciela parpadeaba al hablar; "más tarde…" del cartel entra antes
  (0,95 s) para leerse con el cartel de 2,1 s; Q1 con la cámara del cuadro 0 (la burbuja de Héctor no pisa a Rubén); el
  panel cuenta en 0,35 s y deja 38 de 38 / Sin sidra 0 quietos 1,0 s.
- La grúa de P4 queda con la cabeza de Rubén grande abajo a la derecha (está debajo de la cámara, frente a HÉCTOR).
- La grúa de P4 muestra HÉCTOR y el costado de MARTA de canto; GRACIELA queda del lado de Nico (los tres cartones juntos se
  ven en la órbita de P3, no en la grúa: con cartones en costados verticales no hay un punto de vista que muestre tres).
- En P1 Rubén escribe con el brazo izquierdo estirado (de perfil); se lee como escribir, pero el brazo es largo.
- Insertos de celular a ~52 % del alto (el plan pedía ≥ 60 %): más grande pisaba la burbuja de arriba y el rótulo de abajo.
- Al final de la órbita (12,7-13,3) asoma arriba del pallet el parante navy del portón del fondo (no es un objeto suelto).
- En la pantalla partida de P2 y Q2 Nico queda chico (plano entero); en P5 abajo Rubén queda grande.
- Voces sin escuchar: h2 "¿y mi sidra?" (el STT oye "sida" en las 6 tomas), r2, r5 "Comentá".
- Render final y portada NO hechos.

## Ronda 1 (04-12) · correcciones de revision-arte-r1, revision-sonido-r1 y revision-guion-r1
**51,83 s · parte 2 + cierre 23,9 s (46,1 %)** · P1 0 · P2 4,38 · P3 8,31 · P3o 9,73 · P4 11,98 · P4d 13,8 · P4c 15,56 ·
P4g 16,39 · P4n 17,24 · P5 20,1 · P5h 23,2 · cartel 25,84 · Q1 27,93 · Q1i 30,26 · Q1p 32,1 · Q2 33,45 · Q2i 34,25 · Q3 36,37 ·
Q3i 38,43 · Q4 40,13 · Q4m 40,98 · Q5 42,83 · Q5i 47,78 · C 48,53 · línea chica 50,03.
Voces nuevas: h2 = `partes/rec/11c-hector-pegado.wav` (el "sidra?" de h1, 1,78 s en adelante, pegado sobre el "sida" de
11-hector-a en 0,98 s; el STT sin contexto oye "Rubén y me sidra"); r2 = **07b-ruben-b** (retoma con "la de HÉC-tor",
atempo 1,06; el STT sin contexto oye "Darío carga la de Héctor"; sin aire al principio); n4 = 16b-nico-b recortada a
-60 dB (`16b-nico-bs`: el STT ahora oye "esa es de Héctor te reservo otra"); n3 con 0,25 s más de aire en el hueco
interno (procesar.sh) → 0,40 s antes de "Le queda un costado.". Mezcla: -14 LUFS, voz-resto mínimo +7,3 LU (mediana
+25), sin voz máximo -31,0.
Lo que se hizo y lo que no está en la respuesta al coordinador (por número de informe). Cuadros: renders/snap/r3 (cada 0,5 s)
y renders/snap/r4 (los cortes retocados), prev r1a-r1d.

## Ronda 2 (04-12)
**51,97 s · parte 2 + cierre 24,09 s (46,4 %)**. Voces: n4 = `16b-nico-cs` (toma c recortada a -45 dB, atempo 1,08, sin aire;
STT sin contexto "esa es de Héctor te reservo otra"); h2 = `11d-hector-pegado` (11-hector-a con adeclip y atempo 1,12 hasta
0,90 s + el "sidra?" de h1 desde 1,80 s, `acrossfade=d=0.012`; STT sin contexto "Rubén y me sidra" en las 9 variantes
probadas, ninguna "mis"); adeclip en h1, h2 y h3. Mezcla: -14 LUFS, voz-resto mínimo +14,8 LU, sin voz máximo -31,9.
Arte: la grúa de P4 no dibuja la guirnalda cercana (era lo que atravesaba); P4d desde +x con MARTA detrás de Darío y P4c
desde -x (pasando la escalera) con GRACIELA detrás de Nico; el cartón GRACIELA entero (el recorte de la escritura medía
en el espacio sin escalar) y 0,12 m más adentro del costado; órbita 2,15 s con 0,5 s quieto en MARTA, HÉCTOR y GRACIELA;
el celular de Nico en Q2 en su mano (el gesto del costado liso ya no se aplica fuera de P4); insertos con una mano con
pulgar y tres dedos (crearManoCel) en lugar del brazo; Q3i y Q5i delante del escritorio (monitor, termo y mate);
pantalla de Q5i llena ("Sale hoy · 23/12 · En el camión ✓") y 1,15 s; el rótulo "Prometidas" se va 0,08 s antes de la
burbuja de Nico; P5 arriba más abierto (cartel del súper y cajas grises); la burbuja de "Mandame dos cajas." a la
izquierda; sin el mate cortado en Q1p. Rótulo "Te avisa el 9, / no el 23" arriba en Q3i. Whoosh en el corte Q1p → Q2.
Pasadas: renders/snap/s1 (cada 0,5 s) y s2 (cortes retocados), prev r2a-r2c (grúa cuadro a cuadro 16,4-17,2).

## Ronda 3 (04-12)
**50,77 s · parte 2 + cierre 23,88 s (47,0 %)** · P1 0 · P2 4,14 · P3 8,07 · P3o 9,37 (órbita hasta 10,92, rótulo 10,32) ·
P4 11,32 · P4d 13,14 · P4c 14,9 · P4g 15,73 · P4n 16,58 · P5 19,44 · P5h 22,43 (h4 22,92, rótulo de la plata 23,65) ·
cartel 24,8 · Q1 26,89 · Q1i 29,22 · Q1p 31,06 · Q2 32,41 · Q2i 33,21 · Q3 35,38 · Q3i 37,44 · Q4 39,14 · Q4m 39,99 ·
Q5 41,69 (h5 45,5) · Q5i 46,53 · C 47,68 (tarjeta 47,71, línea chica 48,97; cierre 3,09 s).
- **paso10.sh** nuevo: el audio sale de `assets/audio/mezcla.wav` (no del AAC del render), `volume=` lineal = -14 − I medido
  (ebur128), sin loudnorm, AAC 192k 48 kHz, mismo video. Imprime I y TP del final y falla si TP > -1,5 o |I+14| > 0,3.
  Simulado sobre la mezcla nueva: AAC -14,1 LUFS, TP -2,7 dBTP. Lazo de gen.mjs con tolerancia 0,1 LU (mezcla.wav -14,0).
- Mezcla (MEDIR=1 + medir.py + medir-sfx.py, también sobre el AAC simulado): voz-resto mediana +24,6, mínimo +14,1 LU; sin
  voz máximo -31,7 LUFS. Stems borrados.
- Portada: `portada-src/fondo-limpio.png` = LIMPIO a 23,4 s (P5h, Héctor grande con el celular sobre las cajas grises,
  boca abierta); portada.json con la forma de anotamelo (t 23,4). portada.mjs NO corrido.
- Q3i "Te avisa a tiempo, / no el 23" (en tres.js, ROTU.avisa; gen.mjs no lo toca).
- Recortes: órbita 2,15 → 1,55 s (q = 0,3 s en cada cartón; MARTA, HÉCTOR y GRACIELA se leen en los snapshots cada 0,1 s,
  renders/snap/r3a); rótulo de la plata entra 0,05 s antes del fin de h4 (la burbuja "¿Te vendo?" queda hasta el cartel)
  y el cartel 1,15 s después; P2 = fin(r1) + 0,08; r5 con atempo 1,17 (antes 1,12) y colas 0,05/0,08 → cierre 3,09 s.
  Pausas de los remates sin tocar.
- Bajas: reloj de pared en 7:00 durante Q4/Q4m (11:20 el resto); botón "Cubierto: 300 de 300"; "Sidra · 100 cajas";
  "Va en el camión ✓"; cámara de abajo de Q5 frenada en k 0,6 (panel entero, "38 de 38"); chip "23 de diciembre." de P5 en
  la mitad de abajo (y 990), ya no tapa AUTOSERVICIO; "de 100" de Q2i a 60 px.
- No hecho: burbuja "Mandame dos cajas." sobre DISTRIBUIDORA (más abajo tapaba la cara de Héctor; vuelve a -300/-60,
  aceptable para arte); subtítulo "Graciela pide 100 cajas" del celular de Nico (no entra más grande en el ancho);
  "s" de h2: STT sin contexto sobre la voz sola da "sidra" con el empalme actual y "fibra/libra" recortando 30-40 ms → sin
  cambio. r5 "Comentá" sigue sonando "Comenta" al STT.
- check: ok, 0 hallazgos. Render final NO hecho (lo hace el coordinador: render + `bash paso10.sh`).
- **Retoque final (revision-arte-final.md):** P5 arriba con la cámara mirando más alto (mira y 1,75 → 2,1; Héctor más abajo
  en su mitad) y las burbujas h2/h3 más arriba (minY 130, sobre 30): la cola queda en la boina y se ve la cara entera
  (renders/snap/fin). Q5: el mate del escritorio (`mateM`) se oculta en Q5 (Rubén tiene el suyo en la mano); en Q3i y Q5i
  sigue. Q1i "Héctor. Es tuyo." sin cambio (subirla pisaba el chip "1 de diciembre."). Sin cambios de audio; check ok, 0 errores (solo warnings e info).
