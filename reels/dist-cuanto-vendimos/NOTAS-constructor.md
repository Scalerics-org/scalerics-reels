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
