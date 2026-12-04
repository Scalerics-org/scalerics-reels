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
g1 03-graciela-c (1,1) · n1 04-nico-b · m1 05-marta-b (1,14) · d1 06-dario-a · r2 07-ruben-b (1,1) · d2 08-dario-b (1,1) ·
n2 09-nico-b · n3 10-nico-c (1,05) · h2 11-hector-a (1,08) · r3 12-ruben-a (1,25: era un "Héctor…" de 1,6 s) ·
h3 **13b**-hector-a ("Conseguí en otro lado.", el recorte de voces.md) · h4 14-hector-c · narrador 15-narrador-b (1,08) ·
n4 **16b**-nico-b ("Esa es de Héctor. Te reservo otra.", el recorte) · d3 17-dario-c · r4 18-ruben-a (1,1) · h5 19-hector-a
(1,05) · r5 20-ruben-c (1,08). Parte 2 con el MISMO archivo: h1, r1, g1, m1, h2.
"oyó:" con el texto del guion = guion salvo: **h2 "Rubén, ¿y mi sidra?"** (las 6 tomas, también las 11b con "SI-dra",
dan "me sida"/"misil": ESCUCHAR), **r2** "la de Thor" (= "la de Héctor", escuchar), **d3** "vector" (= "De Héctor"), d1
"ahora escucha" (= "es suya"), m1 "es a sidra" (= "esa sidra"), r5 "comentar reserva" (escuchar el "Comentá").

## Duración y planos (s): 61,93
**Muy por encima de los ~44 del plan y de los ~45 de CLAUDE.md**: el guion tiene ~122 palabras habladas y las voces reales
suman ~46 s solas (el plan estimaba 0,34 s por palabra). Ya están los dos recortes de voces.md, atempo 1,05-1,14 en las
voces lentas y huecos de 0,04-0,08 s entre líneas; sin tocar las pausas antes de los remates (0,4 s de silencio + la grúa
antes de "Le queda un costado.", 0,49 s antes de "¿Te vendo?").
Parte 1 0-29,66 · cartel 29,66-32,08 · parte 2 + cierre 32,08-61,93 = 29,85 s (**48 %**; Q4 ya estirado 0,6 s hasta 2,9 s:
más de 3 s de panel sin voz no). P1 0 (DISTRIBUIDORAS + "1 de diciembre.", Rubén con el celular al oído junto al pallet,
recuadro de la llamada con Héctor arriba a la derecha; escribe HÉCTOR a fibra desde 2,1 y lo aprieta) · P2 4,32 (pantalla
partida: Graciela al teléfono / Nico contra el costado -x, pega GRACIELA sin mirar 7,7) · P3 8,43 (el muelle: Marta con la
bolsa del pan dulce señala, Darío mira su costado liso y escribe MARTA) · P3o 11,87 (órbita de 270° con pausa en cada
costado: MARTA → HÉCTOR → GRACIELA → liso; rótulo "1 pallet · 100 cajas") · P4 13,42 ("23 de diciembre, 7:00.": los tres
llegan; "Darío, cargá…" / "¿Héctor? Es de Marta." / "De Graciela."; grúa 18,06 con el rótulo rojo "Prometidas: 300 cajas ·
Hay: 100"; Nico rodea por atrás) · P4n 19,26 (Nico en el costado liso: "Tranquilo, jefe. Le queda un costado.") · P4r 21,83
(primer plano de Rubén) · P5 22,33 (pantalla partida: Héctor sentado en las cajas grises / Rubén al teléfono junto al
pallet) · P5h 26,39 (Héctor solo: "¿Te vendo?", la palmada en la caja, rótulo de la plata) · cartel 29,66 · Q1 32,08 (el
encuadre de P1 con el mismo audio, celular en la mano) · Q1i 34,23 (el celular: Disponible 100 → Reservar → Confirmar →
Reservado ✓ · Disponible 0; "Héctor. Es tuyo.") · Q1p 36,29 (las etiquetas impresas en los costados; rótulo "Cada pedido de
fiestas reserva stock con nombre") · Q2 37,69 (la misma partida, Nico lee el celular) · Q2i 39,9 (Disponible 0 · Reservado:
Súper Héctor → "Esa es de Héctor. Te reservo otra." → Reservar a pedido ✓; rótulo "Antes de prometer, ve lo que hay") · Q3
42,84 (el muelle: Darío con la tablet señala la etiqueta: "De Héctor. De los cuatro lados.") · Q3i 47,08 (celular de Rubén:
Faltan 200 → Pedir 200 al proveedor → Pedido ✓ · Llega el 15; rótulo "Si lo prometido pasa lo que hay, avisa el 9, no el
23") · Q4 49,18 (grúa sobre los tres pallets etiquetados en fila, con la etiqueta también arriba) · Q4m 50,58 (el panel:
38 clientes · 1.240 cajas · 38 de 38 · Sin sidra 0) · Q5 52,18 (partida: Héctor en la vereda, el camión de la distribuidora
estaciona atrás / Rubén en la oficina con el mate: "En el camión. ¿Te vendo pan dulce?" / "Mandame dos cajas.") · Q5i 57,31
(+ Agregar → Pan dulce × 2 cajas ✓) · C 58,26 (Rubén a cámara frente a los pallets, tarjeta RESERVA sobre "Comentá"; línea
chica "Lo que prometés, reservado con nombre · scalerics.com" 60,03).

## Mezcla (MEDIR=1 node gen.mjs + medir.py)
mezcla.wav -14,2 LUFS, pico -2,8 dBFS. Voz contra resto: mediana +23,6 LU, mínimo +10,1. Tramos sin voz: máximo -32,4
LUFS. SFX reales (créditos en fuentes.md): fibra (bsb-fibron), cinta + pop en cada cartón, ruedas de la zorra, pasos,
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
- **61,9 s** (ver arriba). Si hay que bajar, lo que más rinde sin tocar el chiste: sacar Q4/Q4m (2,9 s), sacar "Héctor…"
  (r3, 1,3 s) y el primer plano P4r (0,5 s), o que la parte 2 no repita entero "Rubén, ¿me apartás…" (2,1 s) y "Nico, ¿y la
  sidra…?" (2,0 s). Eso es decisión de guion.
- Parte 2 + cierre 48 % (no 50 %).
- La grúa de P4 muestra HÉCTOR y el costado de MARTA de canto; GRACIELA queda del lado de Nico (los tres cartones juntos se
  ven en la órbita de P3, no en la grúa: con cartones en costados verticales no hay un punto de vista que muestre tres).
- En P1 Rubén escribe con el brazo izquierdo estirado (de perfil); se lee como escribir, pero el brazo es largo.
- Insertos de celular a ~52 % del alto (el plan pedía ≥ 60 %): más grande pisaba la burbuja de arriba y el rótulo de abajo.
- Al final de la órbita (12,7-13,3) asoma arriba del pallet el parante navy del portón del fondo (no es un objeto suelto).
- En la pantalla partida de P2 y Q2 Nico queda chico (plano entero); en P5 abajo Rubén queda grande.
- Voces sin escuchar: h2 "¿y mi sidra?" (el STT oye "sida" en las 6 tomas), r2, r5 "Comentá".
- Render final y portada NO hechos.
