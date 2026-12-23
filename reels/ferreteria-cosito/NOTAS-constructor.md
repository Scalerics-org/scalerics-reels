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
