# parrilla-comanda · notas del constructor (03-12)

Proyecto con la forma de resto-reservas: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: el set de la parrilla de Raúl de resto-reservas
(parrilla, brasero, campana, mostrador, pizarra ahora "SÁBADO", puerta con campanita, lámparas, salón con comensales) y
todo lo nuevo de este reel. `assets/personajes.js` = el de resto-reservas + `ELENCO.susana` (nueva).

## Comandos (desde reels/parrilla-comanda)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (atempo donde hace falta)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x        # solo la capa 3D (acepta "t|cam;t|cam")
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre            # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/parrilla-comanda.mp4
bash paso10.sh                            # → renders/parrilla-comanda-final.mp4
```
Portada: `VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs <t> renders/prev/por`
→ `portada-src/fondo-limpio.png`; después `SINAUDIO=1 node gen.mjs` y, desde la raíz,
`flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-comanda`.

## Voces (partes/procesar.sh) — elegidas por STT y duración, no escuchadas
Raúl **Iapetus** · Fabián **Achird** · Susana **Sulafat** (no Gacrux: Graciela/Gacrux está en tienda-paysandu) · cartel
**Rasalgethi**. s1 01-susana-c (atempo 1,22) · f1 02-fabian-c · s2 03b-susana-c (la 03 salía "y lo muestro") · f2
04-fabian-c · s3 03b-susana-b · f3 05-fabian-a (atempo 1,18) · r1 06-raul-a · f4 07-fabian-c (STT "sale": conviene
escucharla) · s4 08-susana-c (atempo 1,08) · r2 09-raul-a · narrador 10-c · r3 11-raul-b · f5 12-fabian-c ("tela marco"
en STT) · s5 13-susana-a · f6 14-fabian-b (STT "salió") · r4 15-raul-c · r5 16-raul-b (atempo 1,08; STT "comentá con
banda" = COMANDA mal transcripto: escucharla).

## Objetos nuevos
Mesa 9 para 4 (tres sillas del lado del fondo + Jimena en la cabecera derecha), entraña (BoxGeometry curvada en S con
textura de fibra y marcas de parrilla; cruda / cocida), riel de comandas con 14 papelitos que se mecen, la comanda de la
mesa 9 (cae planeando y queda abajo de la tabla, con grasa desde que aterriza), libreta + birome, tabla de servir con
pivote en el borde derecho (se levanta del lado de la manija), pantalla de comandas vertical colgada en el lugar del riel
(parte 2), platos de entraña y provoleta, abrigos (campera del módulo) para las cuatro en P5.

## Tiempos (49,47 s; parte 2 + cierre 24,5 s = 50 %)
P1 0-3,65 (mesa 9, pedido, libreta + inserto del papel) · P2 3,65-4,65 (riel + estante, la hoja se engancha) · P2b
4,65-6,85 (el papel se suelta 5,55 y queda abajo de la tabla 6,45; rótulo "15 comandas colgadas") · P3 6,85-9,34
(22:05, "¿Y lo nuestro?" / "Ya sale.") · P4 9,34 (Susana, mano arriba) · P4b 10,65 (contraplano por encima del hombro de
Raúl: "Raúl, ¿y la de la nueve?") · P4c 12,31 ("¿Qué nueve?", tira las entrañas 13,23) · P5 13,78 (22:40, de pie con los
abrigos, "Ya sale…") · P5b 15,2 ("Ya salimos nosotros." 15,58) · P5c 17,08 (se van, rótulo $ 6.000, campanita) · P6 18,38
(la tabla se levanta, la comanda) · P6b 19,16 (inserto del papel engrasado) · P6c 19,84 ("Ya salió." 20,22, rótulo "2
entrañas, para nadie") · cartel 22,25-24,93 · Q1 24,93 (21:40 otra vez) · Q1i 25,98 (celular: toques, Enviada 28,27,
"¡Ya sale!") · Q2 29,12 (pantalla, cae la mesa 9 30,02, "Nueve. Jugosas.") · Q3 32,19 (pantalla de cerca: mesa 12 roja,
avisos, Lista) · Q4 35,39 (mesa 3: "¿Hay entraña?", "Queda una…", agotada) · Q5 38,62 (21:54, platos, "¿Ya?" / "Ya
salió.", "Mesa 9 · 14 min · Entregada ✓") · Q6i 41,71 (panel de la noche) · Q6 43,56 (la tabla por costumbre,
"Costumbre.") · C 45,64 ("Comentá COMANDA…").

## Mezcla
TECHO por efecto -43,5 (antes del bus +6 y la ganancia a -14), cama de música -44, ambientes en loop -48: así los tramos
sin voz quedan en -31 en la mezcla final (medir-sfx). Voz-resto mínimo +12,6 LU (medir.py). La música se corta antes de
"Ya salimos nosotros." y vuelve recién después, y se va otra vez antes de "Ya salió.".

## Pasadas propias
- r0-1 (prev 3D): P1/P2/P3/P4b/P5 tapados por cabezas (cámaras demasiado bajas y cerca); entrañas fusionadas en la
  parrilla (se veían siempre crudas: se excluyeron de `fusionar(PARR)`); P4c se quedaba hasta el final (P4d = 999 en PLANOS).
- r0-2: mesa con las tres del lado del fondo (Mariana tapaba a Susana); cámara del cuadro 0 más alta; P2 con el estante de
  botellas (pared lisa); la tabla con pivote lateral (el levantado tapaba el papel); Q2 sin pasar por arriba de las cabezas;
  Q4 en la mesa sin comensal de frente; Q5 con Fabián en la cabecera libre; cartel con "de comandas" más chico (se cortaba).

## Render r0 (03-12)
1 render, 3306 s (~55 min, 1485 cuadros, 2 workers, SwiftShader; incluye la espera del candado mientras renderizaba
tienda-paysandu). paso10 → `renders/parrilla-comanda-final.mp4` 49,51 s, -14,0 LUFS, pico -2,1 dBFS. `check --json`: ok,
0 errores. Portada: `portada.png` desde `portada-src/fondo-limpio.png` (t 9,5, CAM_PORTADA), "Sábado, 22:25." / "¿Y lo
nuestro?" / PARRILLAS.
- Después del render (NO está en el mp4 r0): en P4c las entrañas que tira Raúl caían desde 35 cm y la de adelante cruzaba
  por delante de la cara en el primer plano (~13,3 s); ahora caen desde 14 cm.
- Pendiente de escuchar: f4 "Ya sale…" (07-fabian-c, el STT oyó "sale") y r5 "COMANDA" (el STT oyó "con banda").

## Corrección r1 (revisiones de arte, sonido y guion r1)
Duración 46,0 s · parte 1 0-21,46 · cartel 21,46-23,78 · parte 2 23,78-42,51 · cierre (Raúl) 42,51-46,0, tarjeta desde
"comanda" 42,97 (3,03 s). Parte 2 + cierre = 22,2 s (48 %): para bajar a 46 s no alcanzó con recortar la parte 1.
- **Caras:** P4 primer plano frontal de Susana (Nélida queda afuera); Q5 Fabián en la cabecera izquierda a ~0,9 m de
  Susana y cámara frontal; P5c ya no muestra a las cuatro yéndose (se fundían las cabezas y Nélida se veía pelada de
  espaldas): es la mesa 9 vacía con las sillas corridas, el rótulo de $ 6.000 y la campanita; P6/Q6 Raúl ya no levanta la
  tabla delante de su cara: la corre hacia él sobre el mostrador (con las dos entrañas encima en P6) y abajo queda la
  comanda (P6) o nada (Q6); portada con Nélida y Mariana corridas a la derecha solo en el fondo limpio.
- **Comanda que cae:** P2 con el riel entero debajo del chip y el brazo de Fabián entrando; rótulo "15 comandas colgadas"
  abajo con guía (sin repetir la hora); P2b primer plano del papel en el riel (≈ 27 % del ancho), lo sigue en la caída,
  aterriza al costado de la tabla y se desliza abajo (sin atravesarla); queda la esquina afuera con rótulo "La comanda de
  la mesa 9" y guía.
- **Entraña:** lonja de 36 × 12 cm con marcas de parrilla en diagonal más marcadas; en P6 las dos sobre la tabla con el
  rótulo "2 entrañas jugosas, listas"; en Q5 en los platos.
- **Raúl "¿Qué nueve?":** cejas arriba y apenas preocupadas, sin el ceño (la pose de tirar las entrañas también).
- **P1:** burbuja de Susana a la izquierda y el papel de la libreta más chico abajo a la derecha (no se tapan). **P3:** Fabián
  cruza adelante de la mesa con los platos. **P4b:** sin la nuca de Raúl, cámara baja (el riel no cruza la cabeza de
  Fabián) y sin parpadeo al empezar a hablar.
- **Pantalla:** reloj que avanza con la mesa 9 (21:40 → 21:4x), la mesa 12 sube de a un minuto y se pone en rojo al
  pasar 20 ("hace 20 min" en el aviso), plurales ("2 Entrañas", "2 Tiras", "2 Chorizos"), clave por cuadro (sin el
  parpadeo 21:44 → 21:40), Q2 con la burbuja abajo de la cara y el rótulo arriba, Q3 con la pantalla más abajo; en Q6
  "Sin comandas activas · Hoy: 61 comandas ✓" y luz de local cerrado.
- **Datos:** panel "Entraña: agotada a las 21:50"; descripción "terminó abajo de la tabla de servir".
- **Textos chicos:** stock del celular 40 px, "Celular de Fabián" 44, stock de Q4 50, tarjeta "Mesa 9 · 14 min /
  Entregada ✓" más grande. Rótulo de Q4 desde que entra el celular (≥ 1,2 s). Susana sin aros (de espaldas parecían un
  glitch).
- **Sonido:** r5 nueva en minúscula (16b-raul-c, STT neutro "comanda"), con los silencios internos comprimidos y atempo
  1,15 (3,23 s); s1 sin atempo 1,22 (1,15 y la pausa interna recortada: el STT oye "2 entrañas"); 70 ms de aire antes del
  "Ya" de s4; f4 -2,5 dB con fundido; narrador atempo 1,12; sin la copia doble del pizzicato en Q3; toques del celular,
  birome y chisporroteo con nivel propio (se oían tapados); el salón queda muy bajo hasta "Ya salió.". Plan de recorte del
  revisor de sonido aplicado. Medido: voz-resto mínimo +11,6 LU; tramos sin voz máx -31,2.
- Después de la primera pasada del render r1 se rehízo P3 (Fabián con los platos en la cabecera izquierda, encuadre de P5)
  y se separaron más las sillas del fondo (Susana / Nélida / Mariana a 0,57 y 0,43 m): render r1 definitivo 3138 s
  (~52 min). Final 46,02 s, -14,0 LUFS, pico -2,1 dBFS. Portada con "¿Y lo nuestro?" partido "¿Y / LO NUESTRO?"
  (escala_grande 0,78; el punto de la ¿ ya no cae sobre la N) y el sello debajo de y 285.

## Corrección r2
46,03 s · parte 1 0-20,81 · cartel 20,81-23,13 · parte 2 23,13-42,61 · tarjeta desde "comanda" (2,96 s). Parte 2 + cierre
= 22,9 s (50 %).
- P5: Fabián en (-0,98, 0,12) y Susana girada hacia él; cámara más atrás que los separa (≥ 25° entre las caras).
- P5b: primer plano frontal de Susana (cámara del lado donde mira): los dos ojos, sin la ceja sobre el flequillo.
- P6: rótulo "2 entrañas jugosas, listas" a la derecha con guía que no cruza la cara; cejas neutras (también en Q6); la
  comanda arranca tapada por la tabla (corrida a -0,17) y aparece al correrla; el inserto P6b apunta al papel; la tabla
  vuelve recién después del corte (no entra en el inserto).
- Q2: rótulo abajo (no tapa el encabezado ni el reloj). Q5: pantalla en 21:54 / 14 min y la mesa 9 sale de la lista con
  "Entregada". Q4: el cliente tiene boca y la mueve con "¿Hay entraña?"; "agotada" 50 px.
- Q6: cámara sin la pantalla de comandas; Q6b inserto del mostrador vacío donde estaba la comanda (mismo encuadre que
  P6b, 0,6 s, pantalla oculta solo en ese inserto); Q6c "Costumbre." en primer plano. Panel completo 1,7 s.
- P4c: Raúl ya de frente en el primer cuadro (sin el giro de golpe).
- Ritmo: recortes de la parte 1 del revisor de sonido (s2 +0,25, p4 +0,2, p5 +0,25, levanta +0,35, P6b 0,55), coma de f3
  recortada, DUR −0,05; "Dos" con 60 ms de aire antes del recorte de silencios (STT "2 entrañas").
- Sonido: pops en los rótulos de la comanda y de las entrañas; "Lista" y su aviso +2 dB. Voz-resto mínimo +22,9 LU; tramos
  sin voz máx -31,4.
- Render r2: 2975 s (~50 min). Final 46,08 s, -14,0 LUFS, pico -2,4 dBTP. **paso10.sh cambiado:** ganancia lineal pura
  (volume a -14 medido) y AAC 192k con `-cutoff 16000`: el codificador AAC de ffmpeg generaba un sobrepico a 0 dBFS en el
  arranque de "Dos entrañas" de Q1 (24,74 s) aunque la mezcla estaba en -3 dBFS; con el corte en 16 kHz desaparece.
  Portada sin cambios (nada de lo tocado la afecta). Revisado a 30 fps: P4c (11,85), P5 (12,75-14,25), P5b, P6-P6b
  (17,0-18,8) y Q6-Q6c (40,3-41,8).

## Retoque r3 (arte r3 + sonido/guion r3)
- Q6: sin el inserto del mostrador (se leía como pantalla marrón con una media luna). Un solo plano 3/4 alto (cámara
  quieta en el salón, fov 60) con Raúl, la tabla que se corre, el mostrador vacío con la mancha de grasa donde estuvo la
  comanda y la pantalla de comandas entera ("Sin comandas activas · Hoy: 61 comandas ✓"); después "Costumbre." en el
  primer plano.
- P6: la caja "2 entrañas jugosas, listas" abajo a la derecha, sobre el mostrador, con la guía corta que no toca la cara;
  Raúl mira la comanda cuando aparece.
- Sonido sin tocar (la mezcla es la de r2).
