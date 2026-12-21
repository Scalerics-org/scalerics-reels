# dist-devoluciones · notas del constructor (21-12)

Forma de dist-inventario: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D está entera en `assets/tres.js` (armada desde utilidades de dist-inventario +
rotisería, calle y camión de dist-camion + lo nuevo). Fondo navy claro `#16243d`.

## Comandos (desde reels/dist-devoluciones)
```
TOMAS="a b" bash partes/reintentar.sh      # tomas Gemini (partes/lineas.tsv); LINEAS=partes/tmp/l2.tsv TOMAS="c d" las extra
bash partes/medir-tomas.sh                 # recorta y mide UNA vez (partes/rec/medidas.tsv)
bash partes/procesar.sh                    # assets/voice/ (tomas elegidas, silencios internos, atempo)
node gen.mjs                               # todo; SINAUDIO=1 sin mezcla; MEDIR=1 stems; LIMPIO=1 sin globos ni capa plana
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./pasada.sh nombre 0.5 0.25                # capa 3D cada 0,5 s (prev.mjs, con candado)
./pasada-snap.sh nombre 0.5 0.25           # hyperframes snapshot cada 0,5 s (con candado)
./cortes.sh nombre                         # cuadro por cuadro alrededor de cada corte
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-devoluciones.mp4
bash paso10.sh                             # paso 10 → renders/dist-devoluciones-final.mp4 (audio de mezcla.wav, -14 LUFS)
node herramientas/portada.mjs dist-devoluciones   # desde la raíz, con el candado
```

## Voces (elegidas por el "oyó:" de partes/rec/medidas.tsv; nadie las escuchó)
Rubén Algenib · Héctor Sadaltager · Graciela Gacrux (P3 con filtro de teléfono) · Nico Fenrir · cartel: el narrador de los
dist-* reusado (Rasalgethi "Un sistema más tarde." ×1,25). 46 tomas medidas, 116 s de STT (tope 300).
DUDOSAS: r2 "¿Qué devoluciones?" (las 4 tomas oyeron solo "devoluciones"), r5 "¿Las del rincón?" (las 4 oyeron "la del
rincón"), r15 (oyó "ahí volvió la venta"), r17 = 17-c (oyó "ya están descontadas las": el "las" parece eco de la cola,
la energía termina en "descontadas"), r18 = 18-c (oyó "cárgalo"). Escuchar esas cinco.

## Duración y beats
49,0 s. Parte 1 0-22,67 · cartel 22,67-24,29 (1,62 s) · parte 2 24,29-45,8 · cierre 45,8-49,0 (3,2 s; línea chica desde
47,3). Parte 2 + cierre 24,71 s = 50,4 %. Beats: ver `assets/tiempos3d.js` (T).

## Cambios respecto del plan
- **La oficina está A NIVEL del depósito** (sin descanso, escalera ni baranda): con la oficina elevada de dist-inventario
  el rincón no se veía por el vidrio desde el escritorio (la baranda tapaba todo menos la punta). P3 y el cierre no van
  "en la baranda": P3 es Rubén afuera de la oficina, en el depósito, mirando el rincón; el cierre es Rubén a cámara
  delante del rincón ordenado (franja DEVOLUCIONES, estante con D-118 A MERMA / D-121 A LA VENTA, guirnalda derecha).
- Héctor no señala "por encima del hombro": está sentado frente a Rubén con el vidrio detrás de Rubén, así que señala con
  el índice hacia el vidrio sin levantar la vista de la tira.
- Cartel "Un sistema más tarde…" con el narrador reusado (la toma nueva "de devoluciones" daba 2,4 s de cartel y la parte
  2 quedaba bajo el 50 % con el tope de 49 s). La toma 13-narrador-a quedó en partes/rec.
- P4: inserto de la tablet "Stock: 0" (P4i) sobre "no hay aceite." (la tablet en la mano no se leía).
- P5/Q5: Rubén de pie junto al vidrio (no sentado: sentado no podía mirar el rincón atrás). P5r: lo vemos desde el
  depósito, a través del vidrio. "Transferido $ 364.000" es un rótulo con cola al celular de Héctor.
- Q3: Rubén en el pasillo (no "asoma por la baranda"); Darío repone de espaldas (6 cajas puestas + 4 que apoya).
- Q2 sin rótulo propio; el rótulo verde "La nota sale atada a la devolución" va en Q2n (el celular de Graciela).

## Mezcla
mezcla.wav −14,1 LUFS, pico −1,9 dBFS. medir.py: voz−resto mínimo +7,2 LU (mediana +22,9). medir-sfx: tramos sin voz ≤
−32,3 LUFS. La cama baja a casi nada en las tres pausas antes de los remates. (Se corrió el comienzo de la subida de la
cama bajo la voz 0,25 s más tarde para que no tape el arranque de n7b en 31,3.)

## Pasadas
- prev cada 0,5 s (renders/prev/p1-*) y hyperframes snapshot cada 0,5 s hasta 35,75 s (renders/snap/s-00..02; la pasada
  la cortó el tope de 30 min porque el render de taller-el-repuesto tenía el candado); 35,75-49 revisado con prev
  (renders/prev/i, j) y snapshots puntuales (renders/snap/s1, full). Cortes cuadro por cuadro: renders/prev/cortes-* (cA,
  cB, cC): sin pops ni saltos raros.
- Corregido en las pasadas: cámaras de casi todos los planos (cabezas tapando, personajes de espaldas o cortados), la tira
  (texto desbordado, mano y manga tapándola), la grúa que pasaba por la cabeza de Héctor/Rubén (más alta), el celular de
  Graciela (ahora apunta a la caja), Q2 (la cámara quedaba dentro del camión), Q2i/Q4i (fondos marrones/caras), Q3 y Q3d
  (Nico, Darío y Rubén en cuadro), el rótulo del aceite sobre la cara de Rubén, la burbuja de P1i sobre el chip,
  parpadeos mientras hablan, "Foto ✓" encimado, el cierre (cara arriba de la tarjeta).

## Dudoso / para los revisores
- Monitor de la cobranza cortado en el borde izquierdo en P1/Q4 (los montos asoman cortados).
- P2 (5,2-5,4): la grúa pasa por el marco de la puerta (un parante navy cruza un instante).
- Q1: encuadre apretado (la caja tapa medio cuerpo de Graciela; la burbuja roza el pelo).
- Q3: Darío siempre de espaldas.
- Los textos chicos diegéticos (celular de Rubén en P3, tablet en Q3) no se leen: los que importan van en insertos.
- Sin render todavía (lo hace el coordinador).
