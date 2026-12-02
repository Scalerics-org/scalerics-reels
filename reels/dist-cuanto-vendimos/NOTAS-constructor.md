# dist-cuanto-vendimos · notas del constructor (02-12)

Proyecto con la forma de dist-vencido (gen.mjs, mezcla bus → ganancia → limitador, burbujas y rótulos 3D pegados a la
cámara, prev/prev2/snap/hojas/pt/pv, paso10.sh). Todo sale de `node gen.mjs`. La escena 3D está en `assets/tres.js`: de
dist-vencido quedan las utilidades, la oficina vidriada, la rotisería y el camión; se sacó el depósito a nivel de piso
(estibas, etiquetas, transpaleta). Nuevo: Patricia sentada en la silla de visitas, la carpeta con el formulario (canvas,
Caveat para lo escrito a mano), la pared de adelante con el corcho, la lámpara y la cinta de la calculadora (noche), la
vereda de Súper Héctor (x = 80, fondo del celular de Javi con el camión de la distribuidora), el cuaderno de Nico, la
pava, las pantallas (monitor con tres planillas, celular de Javi, catálogo de Graciela, tablet del mostrador, panel de
ventas de Rubén con pestañas, celular de Patricia) y el contador de noviembre (tarjeta que se redibuja).
`assets/personajes.js` = el de dist-vencido, sin cambios.

## Comandos (desde reels/dist-cuanto-vendimos)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas (partes/lineas.tsv)
bash partes/medir-tomas.sh                # recorta y mide "oyó:"
bash partes/procesar.sh                   # assets/voice/
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana ni burbujas
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-cuanto-vendimos.mp4
bash paso10.sh                            # → renders/dist-cuanto-vendimos-final.mp4
```

## Voces (elegidas por STT, duración y f0; NO se escucharon)
pa1 01-patricia-c (Pulcherrima; P1 y Q2, MISMO archivo) · r2 02-ruben-c (104 Hz) · pa3 03-patricia-c (única donde el STT
oye "me") · r4 04-ruben-a atempo 1,17 (STT "38 42 36") · pa5 05-patricia-b (P3 y Q2) · r6 06-ruben-c (105 Hz) · pa7
07-patricia-b (P4 y Q4) · r8 08-ruben-c (STT "calienta más agua") · narrador 09-narrador-c ("Un panel de ventas más
tarde", toma nueva) · r10 10-ruben-c · r11 11-ruben-c con el hueco interno 0,8 → 0,3 s (STT "mandé el año Nico apaga la
pava": conviene escuchar el "Te") · r12 12-ruben-c atempo 1,1.

## Mezcla
-14,2 LUFS · pico -3,2 dBFS · mediana voz-resto +24,8 LU · mínimo +8,3 LU (ventanas pareadas) · tramos sin voz máx
-31,2 LUFS. Cama pizzicato (se corta en la pausa antes de "aproximadamente"), ambiente de oficina/calle/rotisería/
depósito. Sin SFX nuevos (todo de assets/sfx). No hay sonido de pava silbando (no hay archivo CC0 a mano).

## Pasadas
- Armado (renders/prev/a1-a6, c1-c2, n1, q4n): cámaras de P1 (Patricia tapaba a Rubén), contraplano de Patricia (el
  monitor la tapaba), monitor ilegible → recorrido de la cámara por las tres columnas (los totales a ~200 px) y vuelta al
  plano de las tres; insertos de celular más grandes y bajados para que el contador no tape el encabezado; pestañas con
  "Hoy"; la birome del formulario sin mano (una birome larga que sale de cuadro); noche sin el depósito iluminado detrás.
- Pasada 1 (renders/snap/pasa1, cada 0,5 s desde 0,02): DISTRIBUIDORAS más grande; el chip tapaba "¿Me mostrás?" (la
  capa del rubro termina en P1b); "Perfecto." duplicado en P4 (bug de burbuja); la vuelta al plano de las tres planillas
  llegaba tarde; calculadora/teclado/termo tapando el celular en Q4i; birome de Patricia flotando en el cierre; Nico no se
  veía en Q4w → plano nuevo Q4n (Rubén a la izquierda, Nico detrás del vidrio dándose vuelta); techo -31 superado en el
  montaje y las pestañas → la cama baja ahí.
- Pasada 2 (renders/snap/pasa2, desde 0,27): apertura de P2 casi vacía → la cámara arranca desde el lado de Patricia y se
  ve el monitor girar; bola de mano en la tablet → la mano solo aparece al tocar; insertos del panel un poco más arriba
  para que el rótulo no tape las barras.
`check --json`: 0 errores.

## Dudoso / para los revisores
- Largo 45,9 s (parte 2 + cierre 51 %): justo en "la mitad o más".
- La burbuja "¿Cuál pongo?" en Q2i tapa las pestañas del panel (el número se lee entero).
- Nico dormido de noche quedó afuera (no entraba en el plano); la noche es Rubén con la calculadora, la cinta y el rótulo.
- La pava se ve poco (en P4r/Q4n Nico está detrás del vidrio, de espaldas al irse).

## Ronda 1 de corrección (sobre renders/revision-r1.mp4) · 45,2 s · parte 1 0-19,15 · parte 2 + cierre 21,45-45,17 (53 %)
- Arte: Q4n partido en Q4n (primer plano de Rubén, sin parante sobre la cara) + Q4p (0,8 s, Nico en la puerta abierta con
  la pava humeante, se da vuelta); noche de frente a la altura de los ojos, sin Patricia; las tres planillas con margen
  (columnas y plano final); formulario más grande con la mano de Patricia (muñeca, manga, birome) que sigue lo escrito y
  "aproximadamente" entero 0,5 s; manos nuevas de inserto (manoNueva/tocaEn2: palma, índice, pulgar, muñeca, manga);
  rótulo del mostrador recién después del ✓; apertura de P2 con Rubén en cuadro; textos medidos con ajustar (hecho, boton,
  pestañas, subtítulos, filas de Hoy con "$ 4.500"); Nico fuera de P4r; calendario oculto en los generales; camión de culata
  (sin el cartel cortado); carpeta fuera de los insertos (el "PRE"); panel en "Hoy" hasta tocar "Últimos 12 meses"; mate en
  el cierre; barras de 12 meses con ago-nov del panel; "$ 4.096.300" con espacio; push-in en P1 y en los primeros planos de
  Rubén; cartel con burbujas dentro del cuadro y letras visibles desde la entrada; tarjeta de cierre ~3,0 s.
- Guion/datos: "planillas" (no Excel) en pantalla, descripción y guion; noche "9:00 → 21:40 · y van por agosto"; chip
  "Noviembre."; producto en cajas coherente (aceite 186 cajas; Javi 20 cajas a $ 3.740); Graciela agrega pan rallado
  (4 productos, $ 38.600); portada nueva (contraplano de Patricia, ver portada.json).
- Voces: pa3 toma b; huecos internos más cortos en r2, r4 (atempo 1,2), pa7, r8; r12 atempo 1,17.
- Mezcla: CAMA 6; GV por línea (Patricia +1, pa7 -1, r8 -2, r10 -3,5, r11 -2); SFX que se perdían a -34/-35 (sorbo, tics,
  celular que se desliza, pasos, pops de VENTAS -33 y de scalerics.com -34); montaje y pestañas con duck suave 0,22;
  noche con ambiente hasta el cartel y pop en el rótulo; cama de la parte 2 en dos tramos con fundido antes de las
  pestañas. -14,2 LUFS · voz-resto mín. +6,7 LU · sin voz máx. -31,0.

## Ronda 2 de corrección (sobre renders/revision-r2.mp4) · 46,3 s · parte 1 0-19,59 · parte 2 + cierre 22,14-46,33 (52 %)
- Arte: Q4p sin el giro de espaldas (Nico gira ~40°, la pava a la cintura, sale de cuadro, sin vapor, aire a la derecha);
  mano de la birome nueva (índice sobre la birome, pulgar del otro lado, más chica, abajo a la derecha) y ✓ pegado al número;
  P2: el monitor más cerca de Rubén (MON -0,5/-1,15) y su mano lo gira; las planillas sin ".xlsx"; el plano de las tres desde
  más arriba con el cuaderno de Nico (cae) y el celular de Javi apoyado y vibrando (pedidos "sin cargar") en el tercio de
  abajo; sin calendario ni reloj en P2; noche con las manos separadas (izquierda en el escritorio, derecha en la
  calculadora), el reloj de pared movido detrás de Rubén (21:40 en cuadro), el celular dice 21:40, rótulo arriba a la
  derecha; Q2s nuevo (inserto: la mano de Rubén desliza el celular sobre el escritorio); Q4d nuevo (inserto: vibra el
  celular de Patricia con el PDF); Hoy: 6 pedidos $ 41.200 → 7 $ 45.700, filas de 38-44 px; sin el pie "Total" en
  vendedor; celular de Javi lleno ("Con su lista de precios ✓"); cartel con las burbujas lejos de "tarde…"; portada con
  "separacion" 34, sello más abajo y sin el hombro de Rubén.
- Sonido: la cama de la parte 2 es una sola en loop (la vuelta cae sobre "Hay uno solo."), sin hueco ni duck en los tramos
  sin voz, +5 dB: ~-24/-25 LUFS en el montaje y las pestañas; cada efecto de la solución a ~-31; sorbo en la pausa de
  "Cuatro millones. … Redondo." (pausa 0,45 s); tics de los totales en los huecos de r4 (el total cambia ahí); cuaderno y
  vibración en el plano de las tres; deslizar a fin(pa1b)+0,05; notificación de Patricia antes de r11 (+0,35 s); VENTAS y
  scalerics.com entran (con su pop) en las pausas de r12; "Comentá" arranca sobre Nico (corte J) → cierre 2,97 s; papel
  antes de "Perfecto"; stinger 0,25 s antes del narrador; pa3 +3 dB en 4-8 kHz. -14,0 LUFS · LRA 10,1 · voz-resto mín.
  +14,4 · paso10 con LRA=20 → "normalization_type": "linear".

## Ronda 3 (retoque final sobre renders/revision-r3.mp4) · 46,3 s, tiempos sin cambios
Monitor: en P2 se acerca a Rubén (-0,4/-1,22) y su mano agarra el canto más cercano mientras gira (de π a 0,62); la apertura
dura hasta que termina el giro y corta directo a la primera columna (sin mano delante de las planillas). Columnas con su
encabezado y "Tres ocho…" abajo. Plano de las tres: celular de Javi y cuaderno sobre el escritorio adelante, rótulo más
chico arriba. Pestañas del panel en dos renglones de 40 px; el dedo toca cada chip (tocaEn2 ahora respeta la escala del
celular). Q2s: la mano de Rubén sobre el celular, se mueven juntos. Textos ≥ 44 px (catálogo, "sin cargar", notificación
de Patricia grande sobre navy). Bombilla del mate más corta y al costado (en el sorbo gira y llega a la boca). Pava de acero
claro. ✓ del formulario a la derecha. Portada: Patricia de frente sin Rubén delante (PORTADA=1). gen.mjs: el techo por
efecto se respeta hasta -35 (TECHO_MAX) y la cama hace un duck corto (0,3) en cada ✓/ding.
