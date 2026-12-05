# parrilla-fin-de-ano · notas del constructor (05-12)

Proyecto con la forma de parrilla-comanda: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: el set de la parrilla de Raúl
(parrilla, brasero, campana, mostrador, estante de botellas, puerta con campanita, lámparas, mesas chicas) con el salón
alargado (pared del frente en z = 9) y todo lo nuevo de este reel. `assets/personajes.js` = el de parrilla-comanda +
`ELENCO.leandro` (nuevo: pelo castaño corto, barba de dos días, saco gris abierto, camisa crema; la credencial con cinta
verde apagado y tarjeta lisa la pone tres.js).

## Comandos (desde reels/parrilla-fin-de-ano)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (compresión de silencios + atempo)
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz
bash pv.sh "t1,t2" nombre                 # solo la capa 3D (con el candado); prev.mjs acepta "t|cam;t|cam"
./snap.sh "t1,t2,…" nombre                # snapshots con el candado
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/parrilla-fin-de-ano.mp4
bash paso10.sh                            # → renders/parrilla-fin-de-ano-final.mp4
```
Portada: `VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 14.5 renders/prev/por`
→ `portada-src/fondo-limpio.png`; después `SINAUDIO=1 node gen.mjs` y, desde la raíz,
`flock /tmp/hyperframes.lock node herramientas/portada.mjs parrilla-fin-de-ano` (pide el mp4 final).

## Recorte contra el guion aprobado (por las voces reales)
Con las tomas de Gemini (más lentas que lo estimado: "Somos de confianza" 2,0 s en vez de 1,3; "Raúl, la cena…" 2,6
en vez de 2,4…) el guion entero daba **58,3 s** con la parte 2 en 45 %. Para quedar cerca de lo que Juan tolera y con la
solución en la mitad o más:
- Afuera **"¡Raúl! ¡Somos de confianza!"** (el plan ya lo daba como recorte posible): después de "¿Y la seña?" Raúl
  escribe el 30 sin contestar y el rótulo "Seña: no" deja el dolor.
- Afuera **el bloque P5** (la puerta a las 0:40, "Poné dieciocho." y el 40 tachado): era el remate del remate; con él la
  parte 1 no bajaba de 26 s. Q5 se sostiene sola ("¡El año que viene, cuarenta! Después te confirmo." / "Ya te llegó el
  link.") y el remate de la parte 1 pasa a ser "Muchos eran el lunes." + los rótulos de plata.
- P2 en un solo plano (chat + cajón) y el chat de Leandro arriba del plano de la pizarra (P3), sin insertos aparte.
- Voces de Leandro con atempo 1,12-1,2 (personaje rápido) y Raúl 1,05-1,1 en las largas.
Resultado: **50,37 s**, parte 2 + cierre 26,0 s (52 %).

## Tiempos (50,37 s)
P1 0-3,54 (Leandro: "Raúl, la cena…" / "Después te confirmo.") · P1b 3,54 ("¿Y la seña?") · P1d 4,50 (la pizarra:
SÁB 19 / FIN DE AÑO / 30, "Seña: no") · P2 5,95 (chat de los dos grupos, el cajón cae 7,0) · P3 8,60 (jueves: chat de
Leandro, Fabián borra el 30, "¿Cuántos son?" 9,9) · P3b 10,56 ("Entre veintiocho y vegetarianos.") · P4 12,85 (la mesa
larga, contador 13,1-14,2 hasta 18, rótulo 30/18) · P4b 15,36 ("¿Hacés precio?") · P4c 17,60 (la pausa: las 12 sillas
vacías) · P4d 18,35 ("Muchos eran el lunes.", rótulos 20,03 y 20,43) · cartel 21,68-24,38 · Q1 24,38 (el mismo audio) ·
Q1i 27,15 (el link, Pagar seña 28,40, "Seña paga" 28,60) · Q1c 29,69 ("Confirma cada uno.") · Q2 31,07 (la tablet) · Q2b
32,52 (pizarra: "¿Cuántos son?" / "Dieciocho. Tres vegetarianos.", 18 · 3 VEG.) · Q3 35,45 (Grupos de diciembre) · Q4
38,45 (mesas 18 · 8 · 4 llenas, "¡Somos dieciocho!") · Q4b 40,46 ("Ya sé.") · Q5 41,86 (la puerta) · Q5b 44,40 ("Ya te llegó
el link.") · Q5c 45,72 (el aviso en el celular de Leandro) · C 47,12 ("Comentá GRUPOS…", tarjeta desde "grupos").

## Objetos nuevos
Mesa larga en tres tramos (A: 18 lugares, B: 8, C: 4; en Q4 B y C se corren 0,34 / 0,68 m y quedan tres mesas), 30
sillas, 30 cubiertos (plato, tenedor, cuchillo, copa), paneras y sifones; 29 comensales (crearComensal a escala 0,8, cada
uno fusionado) que se sientan de a uno en P4 (bajan 0,22 m desde el pasillo); cajón de carnicería de listones con papel de
estraza y 6 tiras crudas; pizarra de tiza dibujada a mano por estado (ponerPizarra: escribe renglón por renglón, la mancha
del trapo, "18 / 3 VEG."); tiza en la mano de Raúl y de Fabián, trapo en la mano de Fabián cuando borra; credencial de
Leandro; tablet de Raúl en el mostrador (parte 2); celular de Raúl (mostrador, pizarra, mano) y de Leandro (Q5c, vibra).
Insertos: celular de Leandro (Q1i) y tablet (Q2, Q3). Tarjetas: chats (P2, P3), contador (P4), aviso (Q5c).
De día (lunes, jueves): lámparas apagadas, luz de la calle, fuego y humo apagados, sillas arriba de las mesas chicas, la
mesa larga no está. De noche: todo encendido y la mesa larga puesta.

## Mezcla
TECHO por efecto -43,5 (antes del bus +6 y la ganancia a -14), cama -44, ambientes en loop -48 (como parrilla-comanda).
Contador de P4: tics a -51 (18 en 1,1 s se suman). Medido: voz-resto mínimo +6,3 LU (35,5 s, el final de "Dieciocho…"
contra el aviso de Q3; el resto ≥ +9); tramos sin voz máximo -31,0. La música se va antes de "Muchos eran el lunes." y
vuelve con los rótulos.

## Pasadas propias
- r0 (prev 3D): primeros planos demasiado cerca (fov 34 a 1,4 m: la cara llenaba todo) → cámara a 1,95 m. P1: la cabeza
  de Leandro tapaba a Raúl → Raúl a x -0,12, Leandro a 0,8 y cámara desde la izquierda. P4b: la cámara estaba en el lugar de
  Raúl y quedaba adentro de la cabeza de Leandro; después, desde la derecha, Leandro tapaba a Raúl → cámara alta desde el
  pasillo (0,32, 2,0, 0,95). P4c: el paneo por encima del hombro mostraba nucas de comensales y no las sillas vacías → plano
  propio de las 12 sillas con cubiertos y los 18 al fondo. P4 general: la mesa a la izquierda, mucho piso vacío y la lámpara
  del medio tapando la parrilla → cámara alta centrada y sin lámpara sobre la cabecera. Q5: Leandro y Fabián cortados →
  cámara más atrás. Tablet movida a la derecha del mostrador (tapaba a Raúl en los primeros planos).
- p1 (snapshots compuestos, 41 cuadros): el globo "¿Y la seña?" chocaba con la caja PARRILLAS → PARRILLAS solo en P1 y chip
  "Lunes 7, 11:00." de P1b a P2. Q1i: "Sábado 19 reservado" se salía del recuadro y "Seña paga" tapaba "$ 9.000" → panel
  más chico debajo. Q3: "número final: 18" se cortaba a la derecha → 37 px. Q2b: Raúl y Fabián cortados en los bordes y el
  globo de Raúl sobre su cabeza → cámara más atrás y globo más arriba. Chat de Leandro (P3) abajo, para no tapar la pizarra.
- check: 0 errores (avisos: capa3d con canvas adentro, GPU stall de SwiftShader, "nada cambia" de la capa HTML: la 3D sí
  se mueve).

## Render r0 (05-12)
1 render, 2172 s (~36 min, 1511 cuadros, 2 workers, SwiftShader, con la otra construcción corriendo en paralelo). paso10 →
`renders/parrilla-fin-de-ano-final.mp4` 50,37 s, -14,0 LUFS, pico -2,2 dBFS. `check --json`: ok, 0 errores.
- Segunda pasada propia sobre el MP4 final (hoja a 2 fps, 101 cuadros): sin cortes vacíos, textos cortados ni personajes
  que se crucen; el contador llega a 18 y queda en crema, la pizarra cambia por plano (RESERVAS / SÁB 19 · FIN DE AÑO · 30 →
  mancha → limpia en Q1 → 18 · 3 VEG. en Q2b y Q5). Falta la revisión cuadro por cuadro a 30 fps alrededor de cada corte
  (para los revisores).
- Portada: `portada.png` desde `portada-src/fondo-limpio.png` (t 14,5, CAM_PORTADA: la mesa larga desde el costado de la
  punta, los 18 apretados al fondo, Raúl en la parrilla) · "Reservaron 30. Vinieron 18." (con espacios duros: dos renglones)
  / "¿Hacés precio?" / PARRILLAS. Todo entre y 285 y 1635.
- Pendiente de escuchar: v15 "Ya sé." (el STT oye "siase" en las tres tomas) y v17 "Comentá" (el STT no marca el acento).
