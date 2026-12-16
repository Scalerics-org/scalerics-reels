# dist-inventario · revisión de sonido, ritmo, guion y datos · ronda 2 (16-12)

Revisor independiente. No toqué nada, no corrí tiempos.mjs ni Chrome. Medí sobre `renders/dist-inventario-final.mp4`
(45,467 s, 1080x1920, 30 fps, AAC 48 kHz 192k) y sobre los stems `assets/audio/stem-voz.wav` / `stem-resto.wav`. Los
stems están al día con el mp4: mezcla, stems, tiempos3d.js y compositions son de las 11:22, el render de las 11:33 y el
final de las 11:35. Además, el audio del render menos mezcla.wav da un residuo de −41,9 dB RMS: están en sincro.

## Veredicto
**Pasa, con un bug chico que conviene arreglar antes de entregar** (defecto 1: un comentario de gen.mjs se comió un SFX).
No hay ninguna voz perdida: las 17 líneas (16 de voz + el narrador) suenan en su ventana. La mezcla cumple todas las
varas. De los 12 puntos de guion r1 y los 12 de sonido r1 no queda nada abierto de gravedad media o más.

## Mediciones del MP4 final
| Qué | Valor | Vara | |
|---|---|---|---|
| Integrado | **−14,1 LUFS** | −14 | ok |
| True peak | **−2,1 dBTP** (sample peak −2,3) | ≤ −1,5 | ok |
| Clipping | flat factor 0 | 0 | ok |
| LRA | 4,4 LU | | ok |
| Voz − resto por tramos de 0,5 s (medir.py, ventanas pareadas) | **mínimo +6,5**, mediana +23,7, ningún tramo < 6 | ≥ 6 | ok (el mínimo es la cola de r13 ~32,5 s) |
| SFX/cama sin voz (medir-sfx.py sobre el MP4) | **máximo −31,4** (33,0 s), después −32,2 (24,5) y −32,3 (8,5) | ≤ −31 | ok (antes −31,2) |
| Duración | 45,47 s | ~45 s con diálogos | ok |

### Cada parlamento en su ventana (integrado del tramo: MP4 / stem de voz / stem resto)
| Línea | Ventana | MP4 | voz | resto |
|---|---|---|---|---|
| r1 "Cada uno, su planilla. Y a las nueve, la cena." | 0,15-3,03 | −13,8 | −14,8 | −36,7 |
| n2 "Treinta y ocho." | 3,49-4,33 | −12,0 | −12,2 | −37,4 |
| d3 "Cuarenta y uno." | 4,73-5,75 | −13,0 | −13,5 | −36,8 |
| r4 "¿El mismo pallet?" | 6,53-7,72 | −13,0 | −14,2 | −37,2 |
| c6 "Rubén, ¿y el inventario?" (teléfono) | 10,14-11,70 | −15,4 | −16,9 | −41,8 |
| r7 "Tengo cuatro. Elegí uno." | 12,32-14,57 | −14,1 | −14,8 | −45,6 |
| n8 "Jefe, ¿y la cena?" | 14,94-16,41 | −12,0 | −13,2 | −41,1 |
| r9 "Abrí una de galletitas. Total, nadie sabe cuántas hay." | 17,13-20,34 | −12,7 | −13,5 | −39,4 |
| nar "Un sistema más tarde." | 20,79-22,49 | −13,0 | −14,5 | −37,7 |
| r10 "Cada uno, su pasillo." | 22,66-24,13 | −13,2 | −14,5 | −36,3 |
| n2b "Treinta y ocho." | 25,29-26,13 | −11,9 | −12,2 | −35,9 |
| d11 "¿Recontamos?" | 26,95-27,98 | −13,4 | −14,4 | −36,2 |
| r12 "No. Coincide." | 28,12-29,73 | −14,0 | −15,7 | −36,7 |
| r13 "¿Tres? Esas sí: recuenten." | 29,99-32,30 | −14,0 | −15,8 | −35,6 |
| c6b "Rubén, ¿y el inventario?" | 33,70-35,26 | −15,4 | −16,9 | −36,5 |
| r14 "Ya te llegó. No tenés que elegir." | 35,38-37,44 | −13,3 | −14,1 | −36,3 |
| n15 "Jefe, ¿y la cena?" | 37,74-39,28 | −12,7 | −13,1 | −36,6 |
| r16 "A las nueve. Y las galletitas, contadas." | 39,38-42,23 | −14,3 | −15,4 | −36,8 |
| r17 "Comentá INVENTARIO y te mando cómo funciona para tu distribuidora." | 42,54-45,39 | −13,9 | −15,1 | −35,5 |

En gen.mjs hay 17 llamadas `voz(...)` más el `s("voice/nar.wav", …, { voz: true })`, todas ejecutables. Las 16 de
VOCES están, y r5 ya no está (se sacó a propósito). "No." en el mp4 da −16 dB RMS (28,12-28,55), y "Coincide." −15,9.
Darío ya pesa como Nico: −13,0 contra −12,0, a 1 LU (antes había 2,5 LU de diferencia).

## Código pegado detrás de `//` (lo que pasó en el otro reel)
Busqué `//` seguido de código en gen.mjs y en tres.js. Hay **un caso**, en gen.mjs:304:
```
voz("d3", T.d3, 3.5);   // (r1) +2,5 dB: pesa igual que "Treinta y ocho." lapicera(r2(fin("d3") + 0.0));
```
Antes de la ronda 1 era `voz("d3", T.d3, 1); lapicera(r2(fin("d3") + 0.0));` (commit 99dfcb57). Al poner el comentario
quedó comentada la **lapicera de Darío anotando el 41** (5,75 s): en el MP4, a 5,75-6,05 s el nivel es de −33,8 dB RMS, sin
el rayón. Nico sí tiene el suyo (4,35 s), así que el intercambio "38 / 41" queda desparejo. Ninguna voz quedó comentada.

## Defectos (segundo · gravedad · corrección)

1. **5,75 · media-baja (bug) · falta la lapicera de Darío** (ver arriba). Corrección: en gen.mjs:304 pasar
   `lapicera(r2(fin("d3") + 0.0));` a una línea propia, antes del comentario, y regenerar la mezcla con `node gen.mjs`
   (MEDIR=1 para los stems) y paso10. **El video no cambia**: alcanza con re-muxear el audio (paso10.sh toma
   mezcla.wav), sin volver a renderizar. Después, medir otra vez medir-sfx.py: el tramo 5,5-6,0 tiene voz, así que no
   debería tocar el techo.

2. **33,58-37,54 · baja · Q4 sigue siendo un plano de 3,96 s.** La corrección de r1 agregó un push-in en la mitad de abajo
   desde 35,28 ("Ya te llegó.") y el "recibido 11:41" en 34,70, así que algo cambia cada 1-1,7 s. La mitad de arriba (el
   contador) está fija los 3,96 s. Si el director de arte no lo marca, dejarlo así.

3. **guion.txt · baja · encabezado y tiempos viejos.** Dice "17 tomas … 87 palabras habladas" (ahora son 16 líneas y
   86 palabras) y los corchetes de tiempos son los del plan de 48 s (por ejemplo "[16,6-21,2 · P5"). Los textos
   hablados, los rótulos ("12 empleados", "40 planillas") y la nota "(r1) sin Recuenten." están al día. Corrección:
   actualizar el encabezado; los tiempos son opcionales.

4. **Q1 (celular de Rubén) · baja · "12 pasillos · 12 personas" no está en fuentes.md ni en guion.txt.** Ahora cierra con
   "Cada uno, su pasillo." (guion r1 #4 resuelto), pero fuentes.md, en "Números del caso", no tiene la cifra de 12
   pasillos. Corrección: sumar la línea "12 pasillos, uno por empleado (parte 2)".

5. **P2 (las hojas de Nico y Darío) · muy baja · "Aceite girasol ×12" sin "900 ml"** en las planillas de papel
   (tres.js:502 y 511). El panel ya dice "Aceite girasol 900 ml ×12" (guion r1 #9 resuelto). En papel, a mano, pasa; solo
   para que sea igual en los dos lados.

6. **Comentarios viejos, sin efecto en pantalla · muy baja:** tres.js:7 todavía dice "Recuenten." en la parte 1, gen.mjs:5
   "Comentá REPONER" y tres.js:242 "ENERO" (el calendario dice DICIEMBRE). No se ven en el reel.

7. **Portada · pendiente (no es defecto del reel):** `portada.png` todavía no existe. portada.json ya tiene zoom 1,15 y
   foco 45 % (guion r1 #12). Falta `node herramientas/portada.mjs dist-inventario` con el candado y mirarla: que las tablas
   38/41 queden arriba del velo y que no asome ninguna burbuja.

## Lo de la ronda 1, uno por uno

### revision-guion-r1
| # | Estado |
|---|---|
| 1 "No. Coincide." pegado | **Resuelto.** El silencio interno de r12 es de 0,49 s en el archivo y de 0,48 s en el stem (28,56-29,03). En el MP4 la pausa queda a −31,5 dB RMS (stem de voz −75), limpia entre "No." (−16) y "Coincide." (−15,9). Burbuja "No." / "[Coincide.]". |
| 2 r5 "Recuenten." | **Resuelto.** Se sacó: el r5 ya no está en VOCES, después del asentimiento (7,74, roce de tela) viene el corte seco al reloj en 8,24, y "recuenten" se oye solo en Q3 (r13-c, el STT oyó "recuenten"). |
| 3 "elegí uno" parecido a dist-cuanto-vendimos | Sin cambio, como estaba previsto (no bloquea). No se agregó "¿cuál pongo?". |
| 4 "4 pasillos · 12 personas" | **Resuelto** en pantalla ("12 pasillos · 12 personas", Pasillo A Javi / B Nico / C Darío / D Mica). Falta en fuentes.md (defecto 4). |
| 5 "12 personas · $ 54.000" | **Resuelto.** El rótulo dice "12 empleados · 17 horas / $ 54.000 en horas extra", y fuentes.md: 12 × 9 × $ 500 = $ 54.000, Rubén aparte. |
| 6 duración 48 s y cierre de 3,36 s | **Resuelto.** 45,47 s. Cierre 42,48-45,47 = **2,99 s**, la tarjeta "Comentá" 42,66-45,47 = 2,81 s y la línea chica 44,02-45,47 = 1,45 s. |
| 7 "38 planillas" | **Resuelto.** Dice "40 planillas · a mano en enero" en tres.js, guion.txt y fuentes.md (plan.md conserva el 38, pero es el plan histórico). |
| 8 "Elegí uno." | Se deja, como estaba previsto. |
| 9 aceite sin unidad | **Resuelto** en el panel ("Aceite girasol 900 ml ×12"). En el papel sigue sin unidad (defecto 5). |
| 10 línea chica | ok |
| 11 DISTRIBUIDORAS a 96 px | **Resuelto** a 108 px según NOTAS (lo verifica el arte). |
| 12 portada | Resuelto en el json. Falta generar portada.png (defecto 7). |

### revision-sonido-r1
| # | Estado |
|---|---|
| 1 cierre de 3,36 s | **Resuelto**: 2,99 s. |
| 2 r5 | **Resuelto**: se sacó la línea. |
| 3 48 s | **Resuelto**: 45,47 s (P2i 0,62 · Q1g 0,80 · Q3b 1,26 · P3+P3b 1,52). |
| 4 r17 a ×1,26 | **Resuelto**: toma nueva 17-c ("ritmo ágil", oyó "Comenta inventario y te mando cómo funciona para tu distribuidora", medida una sola vez) a ×1,15, 2,85 s. El acento de "Comentá" no se puede saber por el STT: escucharla una vez. |
| 5 d3 más bajo que n2 | **Resuelto**: −13,0 contra −12,0. Al corregirlo se comió la lapicera (defecto 1). |
| 6 Q4 de 3,96 s | Parcial: hay un push-in abajo desde 35,28 (defecto 2). |
| 7 huecos al filo de −31 | **Resuelto**: el máximo en el MP4 es −31,4. |
| 8 el remate pisa el CTA | **Resuelto**: "contadas." termina 42,19 y "Comentá" arranca 42,54 (0,35 s de aire). El corte a C cae en 42,48, dentro de la pausa. |
| 9 respuestas rápidas | Sin cambio (está bien): entre "¿Recontamos?" y "No." hay 0,20 s y entre c6b y "Ya te llegó." 0,12 s. |
| 10 SFX que faltaban | **Resuelto**: el crujido CC0 de Darío (bsb-masticar, en fuentes.md con autor, sitio y licencia) en 19,2 y 20,1, y tres clics + ticks de escaneo en Q1g (24,42 / 24,67 / 24,85). |
| 11 hueco de burbuja de 8,2 | **Resuelto** (ya no está r5). |
| 12 la cama muy baja | **Resuelto**: el duck bajo la voz va de 0,35 a 0,12 y el mínimo de voz-resto sigue en +6,5. |

## Pausas de los remates (stem de voz, silencio a −45 dB)
- Entre el fin de c6 y "Tengo cuatro.": **0,68 s** (11,64-12,33), con el inserto de la planilla tachada (vara ≥ 0,6) ok.
- Entre "Tengo cuatro." y "Elegí uno.": **0,51 s** ok.
- Entre "¿y la cena?" y "Abrí una de galletitas.": **0,76 s** (16,38-17,14), con el cúter (vara ≥ 0,7) ok.
- Entre "No." y "Coincide.": **0,48-0,49 s** ok (ver guion #1).
- Entre "¿Tres?" y "Esas sí": 0,39 s ok. Entre r16 y r17: 0,35 s ok.

## Planos (duración, de tiempos3d.js)
P1 2,41 · P1c 0,80 · P2 2,60 · P2i 0,62 · P2r 1,81 · P3 0,90 · P3b 0,62 · P4 1,72 · P4t 0,78 · P4r 2,53 · P5 1,66 ·
P5b 0,62 · P5c 1,52 · P5d 2,30 · cartel 1,62 · Q1 1,66 · Q1g 0,80 · Q2 1,18 · Q2i 0,72 · Q2d 1,15 · Q2r 1,85 · Q3 2,45 ·
Q3b 1,26 · **Q4 3,96** (con el push-in en 1,70, defecto 2) · Q5 1,78 · Q5b 0,89 · Q5p 2,27 · **C 2,99**. Todos los demás
duran 3 s o menos.

**Proporción:** la parte 2 más el cierre van de 22,51 a 45,47 = 22,96 s = **50,5 %** (con el cartel, 54 %). Cumple el
50 %, pero por poco: si una corrección alarga la parte 1, se pierde.

## SFX contra acciones visibles
Están: los papeles del reparto (0,55 / 1,25), whoosh + tick del corcho, la lapicera de Nico, page-turn y pop del inserto,
el roce de tela del asentimiento, el whoosh + 4 ticks del reloj, el volante que cae (papel), el pop del rótulo de horas y
los 4 tachones de lapicera. De noche, el reloj y la nave; vibra y atiende el celular, el teléfono del contador, el papel
de la planilla tachada, el cúter (bsb-cinta) y las solapas, el plástico de los paquetes, el crujido de la mordida, el
stinger y el pop del rótulo de 40 planillas. En el cartel, whoosh + pops. Después: pasos y escaneos en Q1g, el escaneo
(click + tick), el ding de "Coincide", los 3 ticks de las diferencias, los dings de 0 y de cerrado, el toque de "Mandar",
la noti de "Enviado", glitch + pop de la partida, la noti de recibido, la persiana (bsb-cortina), el ding del "38 ✓", los
pops de la tarjeta y de la línea chica, el tick de los chips y un pop en cada burbuja.
**Falta solo la lapicera de Darío (5,75)** (defecto 1). Que Darío guarde la lapicera en Q2r no tiene sonido: es un
detalle opcional.

## Coherencia de textos (guion.txt, burbujas, rótulos, panel, línea chica, descripcion.txt, fuentes.md)
- Las burbujas coinciden palabra por palabra con lo que se dice, y el STT de las tomas elegidas coincide (medidas.tsv: r1-c,
  n2-a, d3-a, r4-a, c6-b, r7-b, n8-a, r9-a, r10-a, d11-b, r12, r13-c, r14-a, n15-b, r16-a, r17-c).
- Los números cierran: 1.240 = 1.237 + 3. Aceite 52 ✓, arroz 30 ✓, fideos 60 ajustado → 0 diferencias, 1.240 coinciden.
  Cerrado 11:40, recibido 11:41, abren 12:00, horas extra $ 0. Parte 1: 7:00 → 21:00 (el volante cae) → 22:40 → 23:50.
  El pallet: 38 / 41 / 39 / 43 tachados y 38 ✓. Rótulos "12 empleados · 17 horas · $ 54.000" y "40 planillas"; fuentes.md
  igual.
- descripcion.txt: arranca con "Comentá INVENTARIO y te mando cómo funciona para tu distribuidora." ✓, igual que la voz y
  la tarjeta. Tiene la línea de videollamada ✓ y 6 hashtags ✓. "doce personas con planillas hasta medianoche" cuadra con
  los 12 empleados y 23:50. El servicio que describe es el de fuentes.md ("Lo que se dice del producto").
- El cartel dice "Un sistema más tarde…", sin Scalerics ✓. La línea chica dice "Un sistema que sabe cuánto tenés ·
  scalerics.com" ✓. No hay "bot", "agente" ni marcas ✓.
- Ortografía: Comentá, Elegí, cuántas, Recontá/Recontás, Escaneá, llegó, tenés, Rubén, Darío, AÑO, vacía. Bien en todo,
  sin rayas largas ni emojis.
