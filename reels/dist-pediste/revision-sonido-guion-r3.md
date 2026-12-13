# dist-pediste · revisión de SONIDO Y RITMO + GUION Y DATOS · ronda 3

Sobre `renders/r3/dist-pediste-final.mp4` (45,97 s, 1080x1920, 30 fps, AAC 48 kHz estéreo). Revisor independiente; no se
tocó nada del reel. Herramientas: ffmpeg (ebur128 con true peak, astats, silencedetect), `medir.py`, `medir-sfx.py`,
envolvente propia en numpy (tramos de 5, 20 y 100 ms) de `stem-voz.wav`, `stem-resto.wav` y el audio del mp4, y 80 cuadros
del mp4 (todos los planos, con más densidad en 17,7-22,3 y 30,6-39,8). Sin Chrome ni hyperframes.

Los stems corresponden al render: duran 45,967 s los tres y la envolvente del mp4 correlaciona 0,994 con voz + resto.
**No se volvió a pasar el STT** ("oyó:"): no hay tomas nuevas en r3; los dos recortes (r2 y r10) se verificaron por
envolvente contra la toma original. Nadie escuchó el audio al oído (ni el constructor ni yo): ver B8.

## Veredicto

**Sonido: APROBADO.** Todas las medidas cumplen; ningún defecto ALTA ni MEDIA de mezcla.
**Ritmo, guion y datos: APROBADO, con 1 MEDIA residual no bloqueante** (la solución ocupa 44,7 % del reel contra "la
mitad o más") **y 8 BAJA.** Ninguna ALTA. De las 3 MEDIA de r2, dos quedaron resueltas (M1, M2) y una mejoró sin
llegar (M3). Por mi parte, el reel se puede entregar; M3 lo decide el coordinador.

## Medidas (cumplen)

| | medido | meta |
|---|---|---|
| Integrado final (mp4) | **-14,1 LUFS** | -14 ± 0,5 |
| True peak | **-2,0 dBTP** (astats: pico -2,3 dBFS, flat factor 0, 2 muestras en el pico) | ≤ -1,5, sin clipping |
| LRA | 4,4 LU | |
| Voz sobre música + SFX, tramos de 0,5 s (`medir.py`, ventanas pareadas) | mínimo **+14,0 LU**, mediana +24,3 | ≥ 6 LU |
| Ídem, chequeo propio (RMS de los stems, tramos de 0,5 s con voz) | mínimo **+15,3 dB** (33,5 s), después +16,9 (39,5) y +17,1 (27,5) | ≥ 6 |
| Máximo en tramos sin voz (`medir-sfx.py` sobre el mp4) | **-32,4 LUFS** (34,5 s, monitor Q3); después -32,8 (34,0) y -33,5 (39,0) | techo -31 |
| Cierre | 42,76-45,97 = **3,21 s**; tarjeta sobre "Comentá" (43,07); línea chica 44,52-45,97 = 1,45 s | ~3 s |
| Cola después de la última sílaba | voz termina en 45,62 → **0,35 s** | |

Pausas y pisadas (envolvente del stem de voz, umbral -50 dB):
- Nico termina 2,56 → "Darío," 2,80: **0,24 s** (en r2 eran 0,08: B4 resuelto).
- "Darío," 2,80-3,38 · silencio 0,22 s · "cargale veinte." 3,60-4,50. Silencio digital limpio en el medio, sin click. En
  Q4 (35,82-37,52) es el mismo archivo, igual de limpio.
- "cargale veinte." 4,50 → "No hay." 4,64: 0,14 s. No se pisan.
- Triángulo: 9,06 → 10,60 = **1,54 s** sin voz (plano del triángulo 9,13-10,45 = 1,32 s).
- Antes de "Quince empleados.": 13,14 → 13,76 = **0,62 s**. "Quince empleados." → "Y el stock…": 0,20 s (el corte de
  15,03 hace de pausa; igual que en r2).
- Ring 16,73 (sube ~4 dB sobre la cama en 16,8-17,1, en el hueco de voz 16,62-17,12) → "Rubén," 17,12.
- Antes de "No.": 19,76 → 20,40 = **0,64 s**, con el corte a primer plano en 19,86. "No." 20,40-20,70 · **0,6 s** ·
  "Es un equipo." 21,32-22,00 (en r2 eran ~0,85 s). El corte a la montaña cae en 22,28, 0,28 s después de la voz.
- Nico "…el papel?" 30,54 → Darío 30,68: 0,14 s, con el corte a Q2d en 30,60. No se pisan.
- "…acordar." 42,58 → "Comentá" 42,82: 0,24 s.

Recortes de silencios (lo pedido): `r2.wav` pasó de 0,61 s a 0,24 s de silencio interno y `r10.wav` de 1,02 s a 0,49 s;
en los dos el corte sacó solo el centro del silencio (las sílabas de los bordes tienen la misma envolvente que en
`partes/rec/`). El transitorio de 10 ms a -29 dB que queda en 21,18 (0,12 s antes de "Es") **no es un click de
edición**: está en la toma original (`10-ruben-a`, 1,342-1,355 s), es el ataque de la boca antes de la frase.

Duración de planos (de `assets/tiempos3d.js`, confirmada en cuadros): ninguno pasa de 3 s sin cambio salvo dos que
tienen cambios adentro: Q1i 25,73-29,16 (3,43 s: burbuja 26,03, toque 27,66, "Enviada" 27,86 + rótulo) y el cierre
(3,21 s: tarjeta 43,07, línea chica 44,52). El tramo 15,03-22,28, que en r2 era un plano de 6 a 8 s, ahora son cuatro:
P4c 1,74 · P5r 0,93 · inserto de las órdenes 2,16 · primer plano 2,42.

Voz y burbuja: en los 80 cuadros, cada burbuja dice lo mismo que `partes/*.txt` y aparece con su voz ("No." 20,4;
"No. / Es un equipo." desde 21,18, 0,14 s antes de la voz: no molesta).

## Estado de los defectos de r2

| r2 | estado en r3 |
|---|---|
| M1 plano quieto 15,2-23,6 | **Resuelto.** Cuatro planos, el más largo 2,42 s; pre-roll del ring 0,35 s. |
| M2 las tres órdenes 0,6 s | **Resuelto.** Inserto 17,70-19,86 con Nico y Darío de frente; las tres filas juntas 18,14-19,86 = 1,72 s, cada una con avatar, nombre y "Enviado"; sin la burbuja de Héctor encima. |
| M3 solución 43 % | **Mejoró, no llega.** 44,7 % (48,3 % con el cartel); 45,97 s. Ver M1 de abajo. |
| B1 frenazos del rollo | **Sin cambios** (declarado). Ver B1. |
| B2 camión sin camión | **Resuelto**: sin `bsb-camion`; rótulo verde "PAPEL HIGIÉNICO · 215" en Q4 (35,67-37,40) y fardo abierto en primer término. |
| B3 corte seco al final | **Resuelto**: 0,35 s de cola. |
| B4 Rubén pisa a Nico | **Resuelto**: 0,24 s. |
| B5 aceite "4 días → viernes" | **Resuelto**: "Quedan 48 · 60/sem · 2 días" → "En camino · viernes" (miércoles + 2), también en `fuentes.md`. |
| B6 0,2 s antes de "Y el stock…" | Sin cambios (declarado). Aceptable. |
| B7 "más tarde" / "Cinco días antes" | **Resuelto**: chip "Miércoles, 9:00. · Con el sistema" con el calendario MAYO 27. |
| B8 lectura literal de "No." | Sin cambios (declarado). Decisión del coordinador; con el inserto de las tres órdenes ahora se entiende mejor que el daño ya estaba hecho. |
| B9 documentación | **Resuelto** en `guion.txt` (encabezado r3) y NOTAS (velocidades, silencio de r10). Queda un resto: ver B7. |

## Defectos

### ALTA
Ninguno.

### MEDIA

**M1 (residual de M3 de r2) · 0-45,97 · La solución ocupa 44,7 % del reel (48,3 % contando el cartel); la regla pide
"la mitad del reel o más".** Parte 1 0-23,78 (23,78 s) · cartel 23,78-25,40 · parte 2 + cierre 25,40-45,97 (20,57 s).
Además 45,97 s queda apenas por encima de "~45 s con diálogos". No lo considero bloqueante: el aviso, la orden
aprobada, el panel "A reponer" y el resumen de la semana se ven enteros y se leen sin sonido, y cada golpe de la
parte 1 tiene su respuesta en la parte 2.
Sugerencia, si se quiere llegar: no alargar la parte 2, sacar ~2,5 s de la parte 1. Lo que menos duele: el plano P4c
(15,03-16,77) puede fundirse con P5r dejando "Y el stock lo lleva Héctor." en el primer plano de P4r (ahorra ~0,9 s);
el inserto del celular de Nico (1,27-2,12) puede ir encimado al plano general en vez de ser un plano aparte (~0,5 s);
y el triángulo aguanta 1,1 s en vez de 1,32. Con ~1,6 s menos queda en ~44,4 s y 46 % / 50 % con el cartel.

### BAJA

**B1 · 4,72 y 37,65 · Los dos frenazos del rollo siguen sin oírse** (r2 B1, no tocado). En el stem de música + SFX
por tramos de 0,1 s no hay salto en ninguno de los dos (4,3-5,3 s: -37 a -42 dB, plano; 37,4-37,9 s: -38 a -41). El de
P1 cae además debajo de "No hay." (la voz arranca en 4,64). Sugerencia: `golpecito` con techo -34 (hay 14 LU de margen
bajo la voz y 1,4 LU hasta el techo de -31 sin voz), el de P1 en 4,56 (en el hueco 4,50-4,64) y el de Q4 en 37,60.

**B2 · 17,82 / 17,98 / 18,14 · Las tres órdenes "Enviado" entran sin sonido audible.** Los tres `toque` + `pop` van a
techo -43/-45 debajo de la voz de la papelera (17,74-18,96): en el stem no se distinguen de la cama (-41 a -46 dB). Es
la acción visible central del plano nuevo. Sugerencia: techo -36 para los tres (sigue habiendo más de 12 LU bajo la
voz) o un `ding`/`noti` corto por fila.

**B3 · 34,67-35,67 · "Papelera · orden 0412 · 200 fardos · recibida ✓" se puede leer como que llegó la mercadería**,
en el mismo cuadro donde el panel dice "Papel higiénico · En camino · lunes 7:00". Sugerencia: "Papelera · orden 0412 ·
200 fardos · confirmada ✓" (o "Orden recibida por la papelera").

**B4 · 35,67 → 40,08 · El resumen "Primera semana del mes · 14 de 14 entregados" aparece pegado al plano con chip
"Lunes 1, 8:00"**, sin marca de que pasó la semana (el lunes a las 8 todavía no se entregaron 14 pedidos). Se entiende
como balance, pero la fecha en pantalla lo contradice. Sugerencia: chip chico en Q5/Q5i "Viernes 5" o título del panel
"Cierre de la primera semana".

**B5 · `fuentes.md` · Los 14 pedidos son 240 fardos ($ 312.000 a $ 1.300) y el lunes de la parte 2 hay 215**, que
ahora sí está en pantalla. Con 215 no se entregan 240 sin otra reposición en la semana. El que mira no puede hacer la
cuenta (ni 240 ni $ 1.300 aparecen en el video; "Héctor · 20 fardos" va sin precio), así que no hace falta tocar el
video. Sugerencia sin re-render: en `fuentes.md`, precio de venta $ 1.500 el fardo → 14 pedidos = 208 fardos × $ 1.500
= $ 312.000 (≤ 215) y Héctor $ 30.000.

**B6 · 27,86-29,16 · 1,3 s sin voz ni cambio** después de "Enviada a la papelera ✓" (la voz termina en 27,58 y la
siguiente entra en 29,22: 1,64 s). Da tiempo a leer el rótulo "Lo que se vende por semana + lo que tarda el proveedor",
pero es el hueco más largo de la parte 2. Si se recorta algo para M1, acá no: sirve a la solución. Solo anotado.

**B7 · `guion.txt` / `fuentes.md` · Restos de documentación.** En `guion.txt` los corchetes de escena siguen con los
tiempos estimados (lo avisa el encabezado) y el bloque Q4 todavía menciona "se va el camión de la papelera"; en
`fuentes.md` siguen listados `bsb-camion.wav` y `bsb-marcha-atras.wav`, que ya no suenan, y falta la fila de
`bsb-ring.wav` (el ring del celular en 16,75) con su número de BigSoundBank y licencia: la regla pide anotar origen y
licencia de cada sonido real.

**B8 · Voces no escuchadas al oído, y dos muy aceleradas.** r17, el cierre, va a ×1,24: 22 sílabas en 2,80 s (~7,9
síl/s) con la voz grave de Rubén; es la línea que tiene que entenderse ("Comentá REPONER…"). h7 (Héctor, ×1,2) ~6,7
síl/s; p9 (la papelera, ×1,3) ~5,7 síl/s descontando pausas, normal. Sugerencia: que el coordinador escuche 42,8-45,6 y
10,6-13,1 antes de publicar; si el cierre suena atropellado, r17 a ×1,15 (cierre de ~3,4 s).

## (B) Guion y datos: lo que cumple (verificado en cuadros del mp4)

- **Rubro en el primer segundo:** "DISTRIBUIDORAS" grande en el cuadro 0, chip "Lunes 1, 8:00 · Primera semana del
  mes", rótulo "PAPEL HIGIÉNICO · 0" y el rollo rodando: dolor en curso.
- **Números y fechas coherentes en pantalla:**
  - Héctor: "20 fardos" (burbuja, celular de Nico "Papel higiénico ×48 · 20 fardos · Entrega hoy", y "Pedido · Súper
    Héctor · 20 fardos · al camión" en 38,5).
  - "La papelera tarda 5 días · 14 pedidos sin papel · $ 312.000 · a otra distribuidora" (10,5-13,2) ↔ "14 de 14
    entregados · Sin stock 0 · Pedidos dobles 0 · $ 312.000 que se quedaron en casa" (40,1-41,7).
  - Tres órdenes de "200 fardos de papel" (Rubén, Nico, Darío) = "600 fardos · $ 630.000 parados" ↔ "200 fardos ·
    Papelera · $ 210.000" (mismo costo unitario, $ 1.050).
  - "Cinco días después. · El muelle" ↔ "La papelera tarda 5 días" ↔ "Demora 5 días".
  - Chip "Miércoles, 9:00. · Con el sistema" + calendario MAYO 27 (miércoles 27/05/2026) + 5 días = "Llega: lunes
    7:00" ↔ "En camino · 200 fardos · Llega el lunes 7:00" (Q2f) ↔ panel "En camino · lunes 7:00" ↔ "Lunes 1, 8:00" (Q4;
    1/06/2026 es lunes).
  - "Quedan 160 · Venta semanal 200 · Demora 5 días" igual en el celular y en el monitor ("Quedan 160 · 200/sem · 5
    días"). "PAPEL HIGIÉNICO · 215" = 160 − lo vendido en 5 días (~143) + 200.
  - Panel "A reponer": aceite "Quedan 48 · 60/sem · 2 días" → "En camino · viernes" (miércoles + 2); arroz "OK". El
    monitor de Q1 ya muestra dos "Aprobar" y un "OK", coherente con Q3.
  - "Todos los primeros lunes" ↔ "Lunes 1".
- **`descripcion.txt`:** primera línea "Comentá REPONER y te mando cómo funciona para tu distribuidora." · el resumen
  ("Lunes, 8 de la mañana… La papelera tarda cinco días, los pedidos se van a otro, y del susto piden los tres.")
  coincide con el video · lo que promete (aviso en el punto de pedido, orden armada, aprobar con un toque, le llega al
  proveedor, nadie pide dos veces) es lo que se ve · "Agendá una videollamada gratis en scalerics.com (link en el
  perfil)" antes de los hashtags · 6 hashtags · "Hacemos" en plural, voseo ("vendés", "aprobás").
- **Cierre "Comentá REPONER":** en la voz (43,07), en la tarjeta (recuadro verde, 43,07-45,97) y en la primera línea de
  la descripción. Línea chica "Un sistema que avisa antes de que se acabe · scalerics.com".
- **Portada (`portada.json`):** sello "DISTRIBUIDORAS", chica "Lunes, 8 de la mañana.", grande "¿Pediste?" (frase entre
  signos, una palabra), fondo limpio del triángulo, navy y verde de marca.
- **Nada prohibido:** sin "bot", "chatbot" ni "agente"; sin rayas largas ni emojis en burbujas, rótulos y
  `descripcion.txt`; sin marcas reales (Súper Héctor, Papelera, "PAPEL HIG. · 48"); sin estadísticas (todo es del
  caso, como dice `fuentes.md`); el cartel dice "Un sistema más tarde…", no "Scalerics".
- **Tono:** el picante va contra la situación ("Quince empleados. Y el stock lo lleva Héctor.", "No. Es un equipo.");
  Rubén está en la ronda de culpas, Héctor avisa de buena onda. No hay burla al que mira.
- **¿Se lo manda un dueño a otro?** Sí: "Pensé que pedías vos." con el triángulo y la montaña de 600 fardos son
  reconocibles, y ahora el inserto de las tres órdenes hace que el remate del remate se entienda sin sonido.
