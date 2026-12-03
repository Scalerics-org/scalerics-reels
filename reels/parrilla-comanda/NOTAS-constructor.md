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
