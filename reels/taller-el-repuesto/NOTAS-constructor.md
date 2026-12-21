# taller-el-repuesto · notas del constructor (21-12) · sin render ni commit

Proyecto con la forma de taller-quien-autorizo: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D se ARMA con `./mk.sh`, que concatena `partes/tmp/t-*.js` en
`assets/tres.js` (editar las partes y volver a correr `./mk.sh`; gen.mjs se edita directo):
- `t-cab.js` (imports) · `t-head.js` (infraestructura y taller de quien-autorizo: render, luces, auto, taller "Mecánica
  Óscar", elevador, banco, estantería, tarjetas/globos/rótulos/guías; cambios: BANCO en x 2,9 · 1,6 m de largo, cajones
  más angostos, sin la morsa porque tapaba la tablet).
- `t-mundo.js`: el hatchback de Walter (SBC 4127) EN EL PISO al lado del elevador con el capó abierto: vano motor sin el
  radiador (canal oscuro arriba, hueco negro detrás de la parrilla, dos mangueras negras sueltas con abrazaderas), el papel
  "ESPERA / RADIADOR" en el parabrisas; en Q4 el radiador puesto (aletas grises) y el capó cerrado. **La caja del radiador**
  (0,80 × 0,24 × 0,55 m, kraft con fibras, cinta por la costura, flechas "este lado arriba" en el frente) con la tapa
  impresa: etiqueta blanca "REPUESTO / RADIADOR / MECÁNICA ÓSCAR" y el remito de Hugo pegado con cinta ("REMITO · Hugo
  Repuestos · Entregado: mar 15/12 · 11:10" + firma); parte 1 con la marca del mate en la tapa. La caja aplastada (Q4m). El
  banquito nuevo (asiento navy acolchado con vivo crema, tres patas cromadas, aro). La sombrilla cerrada (palo navy, 8
  gajos verde de marca / crema, punta navy, cinta navy). La heladerita (navy, tapa crema, manija verde). Los lentes de sol
  (subidos a la cabeza). Mate y termo. Trapo, lector de código (luz y línea roja), llave con llavero verde. "HUGO
  REPUESTOS" en x = -20 (cartel, estantería con cajas del atlas, mostrador). La oficina de Walter en x = 20 (escritorio,
  pantalla "Ventas · trimestre", taza, notebook, sombrilla y heladerita apoyadas atrás, silla de oficina).
- `t-pantallas.js`: chat "Hugo Repuestos" (vie 11/12, audio 0:42 · 9:12, "Sin respuesta"), llamada saliente "Hugo
  Repuestos · en llamada" y entrante "Mecánica Óscar · en llamada" (Hugo), el aviso a Walter (chat genérico "Mecánica
  Óscar", sin logo ni verde de WhatsApp: "Hola Walter. Llegó tu radiador. Tu auto sale mañana a las 12."), y la tablet del
  atril: la orden 1.652 ([Pedir al proveedor] → "Pedido a: Hugo Repuestos · Pidió: Óscar · lun 14/12 · 8:32 · Llega: mar
  15/12" → "Esperando repuesto"), "Recibido ✓ · Avisado por WhatsApp: Maxi ✓ · Walter ✓", el panel "Esperando repuesto"
  (Walter llegó ✓ verde · Sergio atrasado 1 día en rojo apagado que pulsa · [Avisar a Sergio] → "Avisado ✓ 11:14" · Daniel
  llega jue 17/12 crema) y el panel corto "2 · con fecha y aviso" del cierre.
- `t-escena.js` (cámaras, PLANOS, personajes, globos, rótulos) · `t-poses.js` · `t-render.js` (renderAt).
- `assets/personajes.js` = el de taller-quien-autorizo (Óscar, Maxi, Walter, Hugo). No se agregó ningún personaje.

## Comandos (desde reels/taller-el-repuesto)
```
TOMAS="a b" bash partes/reintentar.sh      # tomas Gemini (26 líneas × 2 = 52, ya hechas)
bash partes/medir-tomas.sh                 # recorta y mide "oyó:" UNA vez (partes/rec/medidas.tsv; ya hecho, no repetir)
bash partes/procesar.sh                    # assets/voice/ desde las tomas elegidas (no llama al STT)
./mk.sh                                    # arma assets/tres.js con partes/tmp/t-*.js
node gen.mjs                               # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                           # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre        # snapshots con el candado
./pv.sh "t1,t2,…" nombre                   # solo la capa 3D (prev.mjs con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
bash paso10.sh                             # ver abajo
```

## Voces (elegidas por STT y duración, sin oído humano; "oyó:" en partes/rec/medidas.tsv, medido una sola vez)
Óscar Charon · Walter Umbriel · Maxi Puck · Hugo Sadachbia · narrador Rasalgethi. Graciela, Sergio y Daniel sin voz.
w1 01-walter-b (STT "llegó el rallador"; pausa de "Óscar," a 0,2) · o2 02-oscar-a ×1,08 (STT "Maxi llevo": las dos tomas
salieron flojas en "llegó") · m3 03-maxi-a · o4 04-oscar-a · o5 05-oscar-a ×1,05 · w6 06-walter-a (se usa el martes y en
P3) · o7 07-oscar-a · w8 08-walter-b ×1,05 · o9 09-oscar-a (-2,5 dB: el "Mañana." del jueves más bajito) · o10
10-oscar-b ×1,1 (la única que dice "Hugo"; pausas recortadas) · h11 11-hugo-a · m12 12-maxi-a (la pausa de "Jefe…"
queda en 0,38) · o13 13-oscar-a (pausa 0,32) · narrador 14-narrador-a ×1,08 · o15 15-oscar-b ×1,05 · m16 16-maxi-b · o17
17-oscar-b (pausa de "Yo." a 0,28; STT "yo dice que") · h18 18-hugo-a · w19 19-walter-a · o20 20-oscar-a ×1,05 · w21
21-walter-a · o22 22-oscar-b · w23 23-walter-a · m24 24-maxi-b · o25 25-oscar-a ("tírala"; micro pausa 0,28) · o26
26-oscar-b ×1,06 (STT "Comenta llegó…": el STT no pone tildes).
**STT gastado: 115 s** (52 tomas medidas una vez; stt-uso.tsv). Nada medido dos veces ni variantes.

## Duración y partes: 58,57 s
Parte 1 0-26,78 · cartel 26,78-29,33 (2,55 s) · parte 2 29,33-55,29 (25,96 s) · cierre 55,29-58,57 (3,28 s; LLEGÓ en
55,67; línea chica desde 56,97). **Parte 2 + cierre 29,24 s = 50 % del total (52 % sin el cartel).**
Planos (s): P1 0 (TALLERES MECÁNICOS + "Lunes, 8:30." hasta 1,68; el general con el auto de capó abierto abajo a la
izquierda, Walter con la mochila en el portón, Óscar con el mate) · P1o 1,68 · P1m 3,11 · P1x 4,08 · P1p 5,34 (la pausa,
0,5 s) · P1c 5,84 (inserto del chat, 0,8 s) · P1g 6,64 ("Mañana llega, Walter.", pulgar, se va) · P2a 8,61 (Martes) ·
P2c 10,01 (Jueves: lentes, sombrilla al hombro, heladerita; rótulo rojo 11,85) · P3 13,30 (Viernes, 9:00, celular en la
oreja) · P3h 16,66 (Hugo en su mostrador) · P3p 18,06 (la pausa: Óscar levanta la vista, plano del punto de vista de
Maxi; música cortada) · P3m 18,56 (Maxi baja la vista; "Jefe… está sentado arriba." 19,01) · P3s 21,69 (Óscar se para;
crujido de cartón) · P3k 22,39 (push-in a la tapa: RADIADOR + remito, 1,25 s) · P3w 23,64 ("¿Llegó?" / "Recién,
Walter. Recién."; Óscar se pone entre la caja y Walter) · P3x 26,23 (Maxi a cámara) · cartel · Q1 29,33 · Q1t 30,93
(inserto de la orden; Pedir 31,35; tarjeta 31,60; "Esperando repuesto" 32,05) · Q1d 32,93 · Q2 35,66 (Martes, 11:10:
Hugo apoya la caja 36,21; pip 37,37) · Q2t 37,77 (Recibido ✓, avisos 38,37/38,62) · Q2w 39,22 (celular de Walter, aviso
39,47) · Q2p 40,87 ("¡Llegó!") · Q3 42,20 (panel; toca 43,84; Avisado 44,06) · Q4 44,71 (Miércoles, 12:00) · Q4d 46,66
(llave 46,92; "¡A La Paloma!" 47,91) · Q4a 49,21 (sale el de Walter, entra el de Graciela, rótulo verde 49,96) · Q4m 51,06
(caja aplastada) · Q4b 52,68 (se sienta en el banquito 53,68) · C 55,29.

## Qué se recortó o cambió del plan
- **El miércoles del montaje, fuera** (primer recorte del plan): las tomas reales dieron la parte 1 en ~28 s. Quedan martes
  (mochila) y jueves (lentes subidos a la cabeza, sombrilla, heladerita). guion.txt al día.
- **Aun así quedó en 58,6 s** (plan ~51,8): las 26 líneas suman ~39 s de voz. No se tocó lo que el plan dice que no se toca
  (la pausa antes de "Jefe…" quedó en 1,0 s de silencio; el push-in a la etiqueta 1,25 s; la caja visible bajo Óscar en el
  montaje; el "¿Llegó?" justo después de la revelación). Si hace falta acortar, lo siguiente del plan: Q3 sin la línea
  de Óscar (o20, ~2,3 s; el panel se entiende con el rótulo) y el inserto de Hugo en P3 (queda su voz sobre Óscar).
- La palabra del cierre: **LLEGÓ** (decisión del coordinador): partes/26-oscar.txt, el tono de lineas.tsv, la tarjeta,
  la primera línea de descripcion.txt y guion.txt.
- La sombrilla en el montaje y en P3w va al hombro IZQUIERDO (el derecho lo tapaba el capó abierto desde el general); en
  Q4 al derecho, y en "¡A La Paloma!" la levanta casi vertical. No cruza la cabeza ni el marco del portón (verificado en
  los snapshots).
- Los lentes de sol van subidos a la cabeza (no en los ojos) desde el jueves.
- El inserto del chat con Hugo agrega "Sin respuesta" en rojo apagado debajo del audio (para que se entienda en 0,8 s).
- Q1 no es el encuadre del cuadro 0 sino un plano medio de Óscar en la tablet (desde el general se veía de espaldas y
  sin la tablet). Q4a (los autos) con una cámara propia desde la derecha, sin Óscar.
- El remito y la etiqueta están en la TAPA (no en el costado): así se leen enteros en el push-in desde arriba; mientras
  Óscar está sentado, la cámara del viernes está baja y la tapa se ve rasante (no se lee antes del remate).

## Mezcla
Como taller-quien-autorizo (TECHO -38 antes del bus +6, CAMA 7,5, HUECO_K 0,3). `MEDIR=1 node gen.mjs` + medir.py:
mediana voz-resto 29,6 LU, **mínimo 6,0 LU** en tramos con voz (37,5 s: la cola de "Óscar, el radiador." contra el pip;
se bajaron el pip a -42 y los dings de la tablet a -43/-46). medir-sfx.py: **máximo sin voz -31,3 LUFS**. mezcla.wav:
-14,0 LUFS, pico -2,5 dBFS. Falta medir sobre el mp4 final (paso 10).
SFX en cada acción: whoosh en los cortes, tono de llamada, plástico del celular y la tablet, sorbo de mate, ropa (sombrilla,
pulgar, puño), heladerita, cartón que cruje (P3s) y que se apoya (Q2), pip del lector, dings y tics de la tablet,
notificación, llaves, motor del auto que sale, auto que entra, cinta (caja aplastada), clic metálico del banquito, stinger
y pops del cartel. La música se corta seca en la pausa de P3p. Ningún SFX nuevo (fuentes.md al día).

## Pasadas propias (sin render; snapshots de la página completa con el candado)
- Armado (renders/prev/a…d, g*, c*): el general del principio ponía a Walter detrás de Óscar y al auto cortado → el
  auto a la izquierda (x -0,5, sale en diagonal por el portón), Walter en x 1,05, Maxi detrás del banco, cámara general
  nueva (-0,45, 1,75, 2,4 → 1,3, 0,95, -3,4, fov 50): el capó abierto con el vano vacío abajo a la izquierda. Contraplanos de
  P1 rehechos (Óscar quedaba de espaldas; la cámara de Maxi quedaba dentro de la cabeza de Óscar). La morsa del banco
  tapaba la mitad de la tablet en los insertos → fuera; los personajes no se dibujan en los insertos.
- Pasada 1 (renders/snap/p1, cada 0,5 s): Óscar de espaldas en P1 y Q1, el teléfono de P3 no se veía (giro de 3/4 con el
  lado del celular a cámara), P3p de nuca (ahora es el punto de vista de Maxi), sombrilla sin la tela a la vista,
  "ESPERA RADIADOR" quedaba con el auto armado, patas del banquito sueltas, chat de Walter chico (ahora llena 74-90 %).
- Pasada 2 (renders/snap/p2, cada 0,5 s desde 0,25): Óscar cortado en el borde derecho del general, Maxi tapando a Hugo
  en Q2, Q1d con las caras pegadas, Walter con el brazo sobre la cabeza en "¡A La Paloma!", la mano de Óscar asomando
  en el push-in de la caja.
- Pasada 3 (renders/snap/p3, cada 0,5 s) y cortes cuadro a cuadro (renders/snap/cortes, ±2 cuadros en los 31 cortes):
  sin texto fantasma ni cuadros vacíos; burbujas encimadas 1-2 cuadros en los cambios de hablante (corregido: la anterior
  se va 0,05 s antes); la burbuja de Maxi seguía en P3s con la cola al borde (sacada); la caja de Hugo ya estaba a la
  altura del banco al empezar Q2 (ahora la trae más arriba y la baja).
- Después de la pasada 3 solo hubo retoques chicos verificados con pv.sh (Q1, Q2, Q4d, sombrilla); no hubo una cuarta
  pasada completa de página.
- `check --json`: 0 errores (avisos: dead_stretch de la capa HTML, que no ve el canvas 3D; los de WebGL de siempre).

## Portada
`portada-src/fondo-limpio-JUEVES.png` (LIMPIO=1 VER=portada, snapshot en 11,5; después se volvió a correr
`SINAUDIO=1 node gen.mjs`, tiempos3d.js tiene LIMPIO = false): Walter con lentes, sombrilla y heladerita en el portón,
Óscar sentado en la caja con el mate (de espaldas a 3/4) en la mitad de abajo. portada.json: t 11,5, zoom 1,0, foco 35 %,
textos del guionista ("Jueves, otra vez." / "¿Y el radiador?" / TALLERES). Falta correr `node herramientas/portada.mjs
taller-el-repuesto` (paso 10b) y mirarla.

## Lo que queda dudoso (para los revisores)
- Duración 58,6 s (plan 51,8): ver recortes posibles arriba.
- Voces sin oído humano: o2 ("Maxi, ¿llegó?": el STT oyó "llevo"), w1 ("radiador"/"rallador"), o17 ("Dice acá"), o25
  ("Tirala" con tilde de más del STT), el acento de "Comentá"/"LLEGÓ" en o26.
- P1p (la pausa, 0,5 s): Óscar y Maxi se ven chicos y lejos (están a 2 m en diagonal; el plano a dos es abierto).
- Q1: Óscar de perfil con la tablet al costado; no repite el encuadre del cuadro 0.
- Q4a: el auto de Walter sale y entra el de Graciela con una cámara nueva; el auto queda en el borde izquierdo.
- Walter en el general se ve chico (cabeza ~110 px) en el portón; en P1 hay un push-in lento hacia él.
- La sombrilla en Q4 (Walter caminando hacia cámara) se ve grande en diagonal sobre su hombro.
- El brazo del inserto del chat (P1c) es un cilindro navy que entra por abajo a la izquierda.

## Corrección r1 (revision-arte-r1.md, revision-sonido-r1.md, revision-guion-r1.md + decisiones del coordinador)
**Duración 58,57 → 53,23 s** · parte 1 0-24,05 · cartel 24,05-26,60 · parte 2 26,60-50,24 · cierre 50,24-53,23 (2,99 s) ·
**parte 2 + cierre 26,63 s = 50,0 %** (52,6 % sin el cartel). Se mantuvo "¡Óscar! Vine a las doce." / "Y sale a las doce."
(sin ellos la parte 2 bajaba del 50 %).
Recortes: "¿Sale o no sale?" fuera (o10 nueva: "Hugo, ¿y el radiador de Walter?", tomas 10-oscar-c/d medidas una vez,
elegida la c); "Mañana llega, Walter." corta sobre el pulgar; P1p 0,4 y el chat 0,7; rótulo del jueves 1,0 s; el push-in a la
tapa arranca mientras Óscar se para (un solo movimiento de cámara, 1,85 s en total, la tapa legible 1,4 s); sin el plano de
Maxi a cámara (stinger sobre "Recién."); Q1t 1,6; Q2t/Q2w acortados; Q3 sin la línea de Óscar (o20, panel mudo con el
rótulo); Q4a solo entra el de Graciela; cierre 2,99 s. La pausa antes de "Jefe…": 0,91 s sin voz.
- **Voces:** w1 empalmada ("Óscar, ¿llegó" de 01-walter-b + "el radiador?" de 01-walter-d, toma nueva medida una vez; ver
  procesar.sh); o17 empalmada ("Yo." de la b + "Dice acá." de la a, ya medidas); o26 ×1,1; o13/o15/o25/o26 +1,5 dB; m16
  -2,5 dB (en vez de -3: con -3 quedaba dentro del pop/ding; se quitó el pop de su burbuja y el ding de "Esperando
  repuesto" bajó). **STT total 125 s** (4 tomas nuevas).
- **Música (alto):** la cama del montaje en loop llega entera hasta T.p3p y corta seca; bajo "Te lo dejé el martes." el
  ambiente del mostrador (calle-tramo -50, lp 1800); en la pausa, nada; la calle vuelve en T.p3s; sin el whoosh de T.p3m.
  Duck de la música bajo la voz 0,5 → 0,6.
- **A1:** Hugo con el celular en la mano contra la oreja, la pantalla "Mecánica Óscar · en llamada" hacia cámara, 3/4.
- **M1** caja aplastada en las dos manos de Maxi, adelante. **M2** Q2 cámara alta: se ven las manos de Hugo con la caja y la
  tapa; el lector ×1,7 (sigue chico, ver dudoso). **M3** P1p más cerrado: los dos enteros, sin el árbol. **M4** P3w primer
  plano de Walter con la sombrilla ("¿Llegó?") y P3r contraplano: Óscar de pie DELANTE de la caja (desde el portón) con
  sonrisa forzada. **M5** Q1 por encima del hombro: la tablet entera, el dedo en el botón. **M6** Óscar se para en cuadro
  (0,5 s) y da un paso atrás detrás de la caja; la cámara sube a la tapa. **M7** sombrilla de Q4 más vertical y afuera, cámara
  nueva con los dos enteros. **M8** rótulo de Q3 arriba. **M9** rótulo del jueves abajo a la izquierda con guía al auto.
  **M10** cejas: de perfil se angostan y se hunden (personajes.js, ojoLejano).
- **Bajos:** B1 papel "ESPERA RADIADOR" más grande; B2 cartel de Hugo más bajo (entra entero); B4 rotulitos de la tablet a
  52-60 px de lienzo (≥ 36 px en pantalla) y el cursor sin pisar "proveedor"; B5 cierre más abierto (cabeza entera) y la tilde
  de LLEGÓ dentro del recuadro; B7 pantalla de la oficina fuera de cuadro; B8 resuelto (no sale el auto de Walter); B9 la hora
  en crema; B10 Óscar mira a Maxi en "Tirala.". B3 y B6 sin cambios (B6 ya no aplica: P3w es otro plano).
- **Guion:** chips "Martes, 18:00." y "Jueves, 18:00."; Q1 "Viernes, 17:00." y "Pidió: Óscar · vie 11/12 · 17:02";
  plan.md con LLEGÓ; portada.json sin "nota"; descripcion.txt "Toda la semana así, cinco días… Se pidió por un audio y nadie
  sabe quién ni cuándo."
- **Portada:** fondo limpio nuevo (CAM_PORTADA: Walter con lentes y sombrilla y Óscar de cara, arriba), zoom 1,08, foco
  36 %; portada.png hecha y mirada.
- Mezcla (MEDIR=1): -14,1 LUFS, pico -3,0, mediana voz-resto 30,8, mínimo 6,0 LU; máximo sin voz -31,2.
- check: 0 errores. Snapshots: renders/snap/r1 (cada 0,5 s desde 0,25), renders/snap/o10.
- Dudoso: el lector de Maxi en Q2 se lee poco; o10/w1 sin oído humano (w1 es un empalme de dos tomas).

## Corrección r2 (revision-arte-r2.md, revision-sonido-guion-r2.md)
Duración 53,17 s · parte 1 0-24,00 · cartel 24,00-26,55 · parte 2 26,55-50,19 · cierre 50,19-53,17 (2,98 s) · parte 2 +
cierre 26,62 s = 50,1 %. (P3s +0,25 s para pararse entero; compensado con P3k→P3w 1,2 s y el chat 0,65 s.)
- **A1** la burbuja "Mañana." del jueves vive hasta el fin de o9 + 0,1 s.
- **A2** P3s: Óscar se para hacia adelante sin inclinarse sobre la tapa (las manos en las rodillas hasta que está casi
  parado), y después da un paso al costado izquierdo (OSC_K 0,82 / -1,95); termina antes del cambio a P3k (sin salto). En
  P3k queda parado en el mismo lugar. P3r (después del plano de Walter) ya está detrás de la caja.
- **M1 (arte)** Q2: cámara nueva (mostrador al tercio de abajo), la caja a la altura del pecho de Hugo, la burbuja más
  arriba, el lector crema con franja verde ×2,2. **M2** P1p desde el costado (fov 66): los dos enteros. **M3** portada: fondo
  limpio nuevo (Walter con la sombrilla arriba a la izquierda, Óscar entero de 3/4 a la derecha), chica "Jueves, 18:00." (un
  renglón), zoom 1,0, foco 40 %; portada.png rehecha y mirada. **M4** Q1t: la orden con tres renglones grises (líquido
  refrigerante, mano de obra, mangueras) antes de la tarjeta.
- **Sonido/guion** M1 w1 re-empalmada en la /r/ de "radiador" (b hasta 1,142 con su "el" + d desde 0,975), sin STT. M2 el
  audio del chat de la parte 1 dice 17:02. Bajos: sin el pop de "Jefe…" (la pausa queda muda), room tone (calle -58, lp
  1200) bajo m12, m16 -3,5 dB, h11 +1 dB, la cama de la parte 2 desde 0,8 (la costura del loop cae en otro lugar).
- Bajos de arte: "11:14" a 56 px, el mate a la altura del pecho en el cierre, "Pedido." con el toque (T.pide = q1t + 0,12),
  guías más gruesas (20/10), llave ×2,2, burbuja de "¡A La Paloma!" más a la derecha. El papel "ESPERA RADIADOR" en el
  capó se probó y se leía espejado y cortado desde el general: queda apagado (B1 sin cambio).
- Mezcla (MEDIR=1): -14,1 LUFS, pico -3,0, mínimo voz-resto 8,4 LU, máximo sin voz -31,3.

## Corrección r3 (revision-arte-r3.md, revision-sonido-guion-r3.md)
Duración 53,20 s · P1 24,02 · P2 26,57 · cierre 50,21 (2,99 s) · parte 2 + cierre 26,63 s = 50,06 %.
- **A1** P3w: Óscar se queda al costado (OSC_K) durante el plano de Walter y la cámara nueva [1,2, 1,45, -2,6 → Walter]
  queda detrás de él: la cara de Walter entera. P3s no se tocó; P3r sigue arrancando detrás de la caja.
- **M1** "Tirala. / Me compré / un banquito." en tres renglones (no toca los bordes). **M2** Q2: cámara desde arriba;
  Hugo, después de apoyar la caja, da un paso a su izquierda y apoya las manos en el banco (torso y brazos a la vista); sin
  las llaves sueltas del banco (los "palitos"). **M3** Q4a: cámara baja y cerrada sobre el lugar: el auto de Graciela
  entra y queda grande y entero.
- Bajos: Q1d más abierto (Maxi entero); cartel de Hugo más chico y más bajo; P3p corrido para que el celular no se corte;
  w1 con crossfade de 12 ms en la /r/ (y los primeros 50 ms de d a -3 dB); Q1t arranca 0,2 s antes: la tablet dice
  "Pedido" antes que la burbuja (q1d = q1t + 1,8 para no cambiar la duración).
- Mezcla: -14,1 LUFS (mezcla.wav), mínimo voz-resto 9,9 LU, máximo sin voz -31,4.
