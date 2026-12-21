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

## Ronda 1 de corrección (21-12, sobre revision-arte-r1, revision-sonido-r1, revision-guion-r1)
**50,77 s.** Parte 1 0-23,61 · cartel 23,61-25,23 (1,62) · parte 2 25,23-47,33 · cierre 47,33-50,77 (3,44 s; 0,3 s de cola
después de la voz). Parte 2 + cierre 25,54 s = 50,3 %. Pausas: 0,52 / 0,62 / 0,72 s (sin tocar).
- Voz: r2 = 02-ruben-a SIN atempo + 50 ms de aire después del "qué" (las tomas nuevas 02-e/f, medidas una vez, también
  oyeron solo "devoluciones" y por envolvente pegan el "qué": la -a es la que lo separa). h11 = toma nueva 11-hector-e
  "Y en enero te devuelvo el pan dulce que sobre." (oyó "…al pan dulce que sobre"), ×1,06. r12 ×1,06. STT total 125 s.
  Cartel: se probó la toma "Un sistema de devoluciones más tarde" (2,9 s): con lo anterior daba < 50 % aun a 52 s;
  queda "Un sistema más tarde." y guion.txt + partes/13 dicen eso.
- A1 luz de frente en el depósito (frenteDep) y relleno en la oficina (frenteOfi): Rubén de piel normal en P3.
  P5r ya no es a través del vidrio (Rubén sentado, primer plano con luz de la oficina).
- A2 P5: Rubén sentado, Héctor de pie en la puerta (1,1 m de distancia, sin taparse). Q5: Héctor ya del otro lado de la
  puerta, otro plano (de frente, más cerca).
- A3 / guion M4: "DEVOLUCIONES" se ajusta al cartón con margen (pila, P2-P5c y portada).
- M1 P3b sin la nuca de Rubén (cámara alta). M2 la burbuja de Héctor se apaga en el corte; grúa por el centro de la
  puerta (sube por encima de Héctor). M3 Q2n el celular en la mano de Graciela con la rotisería atrás. M4 la confirmación
  reemplaza toda la ficha, "La retira el chofer hoy" adentro. M5 Q4 encuadre que muestra el rincón vacío (estante con
  D-118 A MERMA / D-121 A LA VENTA arriba, franja) por el vidrio. M6 Q3 más abierto (Nico, Darío de 3/4 apoyando cajas,
  Rubén), push-in en "Volvió a la venta." M7 Q4i la mano agarra el celular; "Pagado" más arriba. M8 cierre con el estante
  alto y las dos etiquetas grandes detrás de Rubén. M9 / guion M1: burbujas del altavoz con "Graciela · en altavoz" y la
  cola al celular ("Esas." también).
- Guion M2 rótulo "Aceite ×10: devuelto, descontado… y el stock dice 0". M3 "hoy". M5 línea nueva de Héctor + motivo
  "Sobrante de fiestas" en el formulario.
- Sonido: cama sin pozo en la solución (enviada → Q3) y en la revelación del rincón (HUECO 0,5 ahí), scan/caja más
  presentes; las cajas de Darío a -46; burbuja de n9b se va 0,1 s antes de "Cuenta."; cola final 0,3 s.
- Bajos: B1 la mano de la tira sin el pulgar suelto; B3 Rubén entra sin cruzar a Nico; B4 "Hay. En el rincón." fija; B5
  cinta corrida (se lee "PAN DULCE ×12"), más abollada; B6 sin calendario en los insertos del monitor, subtextos 60 px
  de lienzo; B7 textos del celular ≥ 46-48 px de lienzo; B8 Q2 más cerca; guion B1 NC con margen; B2 el 0 tachado en
  diagonal. NO: B2 de arte (monitor de cobranza cortado en el borde de P1: el revisor dijo que no molesta y correrlo
  cambiaba el cuadro 0).
- Mezcla: -14,1 LUFS, pico -1,9; voz−resto mínimo +6,1 LU; sin voz ≤ -31,1. check: 0 errores.

## Ronda 2 (21-12, sobre revision-arte-r2 y revision-sonido-guion-r2)
**50,3 s** (antes 50,77). Parte 1 0-23,37 · cartel 23,37-24,99 · parte 2 24,99-47,09 · cierre 47,09-50,3 (3,21 s: el corte
cae en el arranque de la voz, cola 0,12). Parte 2 + cierre 25,31 s = 50,3 % (igual). Para compensar el cierre más corto:
grúa 1,12 → 1,0 s, P4 entra 0,04 s antes, el final de la parte 1 0,38 → 0,3 s. Pausas de los remates sin tocar.
- Arte M1 renglones del retiro a 46 px con la tilde corrida afuera. M2 P4 y P4d más abiertos: Nico y Rubén enteros
  (sin el parpadeo de Rubén en P4d). M3 el push-in de Q3 termina centrado (Nico y Rubén adentro), Q3d más abierto.
  M4 plano nuevo Q4v (sin sumar tiempo, sobre "Ya están descontadas."): el rincón vacío por el vidrio, carteles D-118 A
  MERMA / D-121 A LA VENTA colgados en la pared (grandes), estante y franja. M5 cierre: Rubén centrado, los carteles arriba
  de su cabeza (ya no tapa "A MERMA").
- Sonido M1: la cama sube a ~-28 LUFS en 28,8-32,3 (tramo de cama musical; los efectos siguen bajo su techo). B1 golpe de
  caja a -38 al asentarse la grúa. B2 cierre 3,21 s.
- Guion M2 barras del panel corridas (no pisan "Mal enviado"). B3/B9 "Pagado" sin dedo encima, Rubén y el vidrio atrás del
  celular. B5 chips del monitor iguales; el 0 sin tachar. B6 descripcion.txt "el pan dulce que sobró". portada.json sin
  "nota"; fondo limpio nuevo (estrella dentro de y ≥ 285, queda debajo del sello DISTRIBUIDORAS) y portada.png regenerada.
- Bajos de arte: B5 P5 más abierto (Rubén entero); B6 calendario y reloj corridos a la izquierda (no quedan cortados en P5/
  P5r); B10 barras. NO: B1 parante en la grúa (cambiar la trayectoria arriesga más que lo que arregla), B8 caja crema (es la
  del plan: crema con franja navy).
- Mezcla: -14,1 LUFS, pico -1,9; voz−resto pareado mínimo +6,1 (criterio viejo 3,5 en 10,5 s: la cola de "Esas." contra el
  whoosh de P4, no es habla). check 0 errores.
