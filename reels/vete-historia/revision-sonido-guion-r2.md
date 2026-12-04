# vete-historia · revisión de sonido y ritmo + guion y datos · ronda 2 (revisor independiente)

Medido sobre `renders/vete-historia-final.mp4` (42,90 s video y audio, 48 kHz estéreo) y los stems `assets/audio/stem-voz.wav` /
`stem-resto.wav` (misma corrida que `mezcla.wav`; `ganancia.txt` -0,9). No se tocó nada del proyecto. Recortes, STT, hojas de
cuadros y portada achicada en `/tmp/claude-0/-home-user-scalerics-reels/acc190c2-7610-5580-9ec6-102c0b00befe/scratchpad/vh-r2/`.
STT con `herramientas/tiempos.mjs` (es-UY) de cada parlamento recortado del MP4, con guion neutro ("zzz") y con el texto
del parlamento; las líneas dudosas también con el archivo de `assets/voice/` solo.

## 1 · Sonido y ritmo

### Mediciones
| Qué | Resultado | Vara |
|---|---|---|
| Integrado MP4 | **-14,0 LUFS**, LRA 6,6 | -14 ✓ |
| True peak MP4 | **-6,0 dBTP** (sample peak -6,65 dBFS, flat factor 0) | ≤ -1,5 ✓ |
| Clipping en la salida | ninguno | ✓ |
| Voz contra resto por tramos de 0,5 s (medir.py, ventanas pareadas) | mínimo **+10,2 LU** (14,0 s, cola de "¡Está en la ficha!"), mediana +27,6 | ≥ 6 ✓ |
| Lo mismo con máximos del tramo y umbral de voz -45 (mío) | mínimo +10,2 en habla real; único "<6" a 27,0 s es cola de voz a -42,9 (no habla) | ✓ |
| Tramos sin voz (medir-sfx.py) | máximo **-31,7 LUFS** (30,0 s, envío + vibra); 35,5 s -32,3 | ≤ -31 ✓ |
| Cama (resto) con la ganancia final | ~-37 LUFS integrado; parte 1 -33/-37 (antes -38/-44); cartel -35/-36 (antes -42,6) | ✓ |
| Corte seco de la música en P4 (13,76 s) | resto cae de -33 a **-49** en el mismo cuadro (16 dB) | ✓ (ver B5) |
| Duración | 42,90 s (antes 45,23) | ✓ |
| Cierre | plano 39,41-42,90 = 3,49 s · tarjeta "Comentá FICHA" desde 39,79 = **3,11 s** · línea chica desde 40,13 = 2,77 s | ~2,5-3 ✓ (al límite) |

Planos (scdet + T): ninguno > 3 s sin cambio adentro. P5 16,69-19,94 = 3,25 s (voz, 2 rótulos, ¡Guau!) · Q2 25,33-28,97 =
3,64 s (Y alegre, ladrido, desliza, gira, chip del estudio) · Q5 36,05-39,41 = 3,36 s (bolsa, olfateo, "Bruno…", "¡Pollo,
no!", guarda) · resto ≤ 2,6 s. Ok.

### STT (MP4, neutro / con guion; "solo" = archivo de assets/voice)
| Línea | s | Guion | Oyó |
|---|---|---|---|
| f1 | 0,35 | ¿Es alérgico a algo? | ✓ |
| v2 | 1,65 | Eso lo sabe Inés. | "y solo Sabines" / "eso lo Sabines" (igual que r1, ligadura) |
| f3 | 3,83 | ¿Esto dice "alérgico" o "alegre"? | "**Tito** dice alérgico o alegre" (mezcla y solo; toma nueva 03-fede-e) |
| b4 | 6,74 | Eso lo sabe Inés. | ✓ |
| i5 | 8,91 | ¡¿Qué?! ¡Hay viento! | ✓ |
| b6 | 10,74 | ¿Toto es alérgico a algo? | "tuto/toto es alérgico a algo" ✓ |
| i7 | 12,74 | ¡Está en la ficha! | ✓ |
| f8 | 14,56 | Hay una mancha de mate. | ✓ |
| f9 | 16,94 | Le hacemos todo de nuevo. | ✓ |
| narrador | 19,99 | Una historia clínica más tarde. | ✓ (r1 "pura" resuelto) |
| f1b | 22,62 | ¿Es alérgico a algo? | ✓ |
| v11 | 23,91 | Eso lo sa… | solo: "**eso lo sé**" · mezcla sola: "piso losa" · v11+f12 en la mezcla: "**eso lo salvo yo**" |
| f12 | 24,50 | Al pollo. | solo "al pollo" ✓ · mezcla desde 24,52 "el pollo" |
| f13 | 25,93 | Y alegre. | ✓ |
| v14 | 31,12 | ¡Ay, ya me llegó! | ✓ |
| f15 | 37,00 | Bruno… ¡Pollo, no! | "Bruno pollono"; el tramo 37,8-39,0 solo: "**pollo no**" ✓ |
| i16 | 39,47 | Comentá FICHA y te mando cómo funciona para tu veterinaria. | ✓ |

Burbujas contra la voz: todas en tiempo (≤ 0,1 s) y con el texto del guion. "Bruno…" 37,0 = voz 37,0; "¡Pollo, no!" 38,0 =
"Pollo" a 38,03 (envolvente: "Bruno" 0-0,6 s del archivo, silencio 0,6-1,02, "Pollo no" 1,03-1,80) → r1 #2 resuelto.
"¡¿Qué?!" 9,0 / "¡Hay viento!" 9,5 ✓. "o alegre?" 5,48 con la "o" a ~5,55 ✓ (la primera línea "¿Esto dice 'alérgico'"
aparece entera a 4,0 y "alérgico" suena ~4,9: normal para una burbuja de línea entera).

### Estado de las MEDIAS de r1
1. f15 "Pollo no" flojo → **resuelto** (la P se oye: el STT oye "pollo no" en el tramo).
2. burbuja "Pollo no." adelantada 0,4 s → **resuelto** (38,0 contra 38,03).
3. "Eso lo sa…" → **no resuelto** (ver S1).
4. f8 recortada → **resuelto** (08-fede-g: pico -2,9, flat 0).
5. narrador recortado → **resuelto** (10-narrador-b: pico -1,2, flat 0; STT "una historia…").
6. cama 24 LU abajo → **resuelto dentro del techo** (música a -31 de tope; mediana voz-resto 27,6 y la cama ~5 dB más
   arriba en parte 1 y ~7 dB en el cartel; el corte de P4 cae 16 dB). Más no se puede sin pasar el techo de -31.
7. cierre 3,9 s → **resuelto** (plano 3,49, tarjeta 3,11).

### Defectos (sonido y ritmo)
- **S1 · MEDIA · 23,91-24,6 s "Eso lo sa…" + "Al pollo."** · v11 es v2 cortada a 0,61 s: tiene la "s" (0,46-0,55) y solo
  **0,05 s de "a"**; f12 entra 0,02 s antes del final, así que la "a" de Vero y el "Al" de Fede se pegan: el STT oye "eso lo
  **salvo yo**" en la mezcla y "eso lo **sé**" en el archivo solo. Si suena "eso lo sé", Vero dice lo contrario y el callback
  se rompe; si suena "eso lo sal-pollo", no se percibe la interrupción. La burbuja lo salva sin sonido, con sonido es el
  primer chiste de la parte 2. Sugerencia: cortar a 0,64-0,66 s (≈0,1 s de "a", antes de la "b"), corte seco (≤ 0,012 s) y
  que "Al pollo." entre 0,08-0,12 s después (o que pise 0,1 s pero 3 dB más fuerte) para que se oigan dos voces distintas;
  escuchar, no fiarse solo del STT.
- **B1 · BAJA · 3,83 s f3 "¿Esto dice…"** · la toma nueva (03-fede-e) arranca "¿Esto" muy corto (0,03-0,12 s del archivo, y un
  hueco) y el STT oye "**Tito** dice" en solo y en mezcla (r1: "esto dice" solo). Con el perro llamado Toto puede sonar a
  "¿Toto dice…?". La burbuja está bien. Si se rehace, que "¿Esto" tenga las dos sílabas enteras.
- **B2 · BAJA · 12,74-12,79 s i7** · `07-ines-a` sigue con 9 muestras a 0 dBFS (0,039-0,046 s y 0,398 s del archivo, flat 4,4).
  Pasa por el compresor y el limitador de voz, pocas muestras, con viento: casi seguro inaudible. Las b/c el STT las oye mal;
  se puede bajar 1 dB la fuente antes de procesar (no arregla lo cortado) o dejar.
- **B3 · BAJA · 1,65 s v2 "Eso lo sabe Inés."** · sigue el "Sabines" del STT (b4 a 6,74 s se oye limpio). Natural en
  rioplatense; el chiste es la repetición. Sin cambio necesario.
- **B4 · BAJA · 32,75-37,0 s, 4,25 s sin diálogo** (fin de "¡Ay, ya me llegó!" → "Bruno…"): Q4 es mudo a propósito y tiene
  SFX (pop, plástico, sorbo); bajó de 4,6 a 4,25 s. Ok.
- **B5 · BAJA · 13,76 s el corte de la música** · ahora cae 16 dB, pero con la voz ~20 LU arriba el pizzicato en un celular
  se oye bajo; el gag lo vende más el corte del viento que el de la música. Está en el tope de -31: sin cambio posible salvo
  sumar un "tic"/disco rayado CC0 corto en el corte (≤ -31).
- **B6 · BAJA · SFX que faltan** (heredados de r1): (a) 16,69-19,94 "Sala de espera: llena" sin murmullo de sala; (b) 38,9-39,4
  Toto ofendido sin gemido; (c) 26,72 el ladrido de Q2 suena con el inserto del celular en pantalla (Toto fuera de cuadro:
  aceptable como off).
- **B7 · BAJA · 14 whooshes del mismo archivo** (3 menos que r1, algunos con `vel` 1,2-1,4). Aceptable; variar si sobra tiempo.

## 2 · Guion y datos

### Lo que está bien
- Cuadro 0: "VETERINARIAS" gigante + "Sábado, 10:15. Guardia." sobre la escena en curso; pregunta a 0,35 s ✓.
- Dolor del caso: "Consulta: 40 minutos" y "Sala de espera: llena" (19,0 s, en rojo apagado) y en la parte 2 "Consulta:
  40 → 12 minutos" (32,8 s), coherente con Hoy 10:15 → receta 10:27 → aviso 10:31 ✓. Se sacó el "$ 2.800" y el estudio
  repetido por una picadura (r1 #4 resuelto); en Q2 "El estudio del 3 nov: en la ficha ✓" cierra el "ver estudio 3/11 →".
- Cartón "Obs.: muy bueno," (r1 #3 resuelto); la mancha ya no se ve antes de P4 (4,0-5,5 s encuadran la mitad izquierda: r1
  #8 resuelto).
- Coherencia de datos: 18,4 kg en cartón y celular, vacunas 12/3 = "12 mar · Antirrábica", control 12 oct, 3 nov estudio
  firmado por Dra. Inés, "Picadura de abeja" en P1, en la ficha y en la receta ✓.
- Sin drogas ni dosis (la receta es un PDF "Indicaciones del Dr. Fede adentro") ✓. Sin logos ni colores de marcas (chat
  "Veterinaria Inés" genérico) ✓. Sin bot/chatbot, sin rayas largas, voseo ✓. El cartel no dice Scalerics ✓.
- Remate de la parte 2 legible sin sonido (r1 #2 resuelto): rótulo "Premios de pollo", bolsa de frente, burbujas "Bruno…" y
  "¡Pollo, no!" en tiempo, Toto con la lengua afuera y después ofendido.
- "Atendido en guardia" entero (r1 #9) y "Y alegre." arriba del celular sin tapar filas (r1 #10) ✓.
- FICHA: en pantalla (39,8 s), en la voz (i16, STT ✓) y primera línea de `descripcion.txt` ✓; videollamada antes de los 6
  hashtags ✓. Cierre con callback ("¡Está en la ficha!" → Inés en la playa dice FICHA) ✓.
- ¿Un veterinario se lo manda a otro? Sí: "Eso lo sabe Inés." dos veces, la mancha de mate y la dueña que sí está de
  vacaciones son de cualquier clínica con suplente de sábado.
- Portada (r1 #1 ALTA resuelta): `portada.png` 1080x1920 desde `portada-src/fondo-limpio.png` (t 0,4, sin burbujas), Fede,
  Toto y Vero llenando la mitad de arriba; chica "Sábado de guardia.", grande "¿Es alérgico?" (2 palabras, entre signos),
  sello VETERINARIAS en verde, navy, velo 11,18,32, sin la "nota" de borrador; todo entre y 285 y 1635 ✓.

### Defectos (guion y datos)
- **G1 · MEDIA · 23,91-24,6 s** · el mismo S1: con sonido "Eso lo sa…" puede oírse "eso lo sé"/"eso lo sal pollo" y el
  callback de la parte 2 pierde la interrupción. Ver sugerencia en S1.
- **G2 · MEDIA · 18,4-19,94 s rótulo "Sala de espera: llena"** · la línea guía termina en la cabeza/oreja de Vero (punto a
  x≈395, y≈440 en el cuadro de 19,2 s a 540 px), no en la puerta; y por la puerta se ve una persona y un perrito, no una
  sala "llena". El ojo lee "Vero = sala de espera llena". Sugerencia: llevar la guía a la puerta/la gente del fondo (o sin
  guía), y que se vean 3-4 personas con mascotas por la puerta; si no, "Sala de espera: esperando".
- **G3 · BAJA · todo el reel** · solución (parte 2 + cierre) 22,32-42,90 = 20,6 s = **48 %** (53,5 % con el cartel). Está
  en "la mitad o más" contando el cartel; sin él, 1 punto abajo. Aceptable; si se recorta algo de la parte 1 (P5 3,25 s),
  pasa el 50 %.
- **G4 · BAJA · 2,5 / 8,1 / 34,5 s coherencia de chips**: "La Dra. Inés: de vacaciones." · "Inés, de vacaciones." (coma) ·
  "Inés: de vacaciones. De verdad.". Unificar con dos puntos ("Inés: de vacaciones.").
- **G5 · BAJA · 36,1-39,4 s** · el punto de la línea guía de "Premios de pollo" cae sobre la "E" de "PREMIOS" en la bolsa
  (se lee "PR·MIOS"). Bajar el punto al borde de la bolsa.
- **G6 · BAJA · portada** · el hocico hinchado / la roncha de Toto casi no se nota en la portada (el dolor es la pregunta;
  ok), y Fede de frente con los lentes grandes se ve bien. Sin cambio necesario.
- **G7 · BAJA · rotación** · 4.º reel de veterinaria en 17 días con el mismo elenco: que la próxima noche no tenga veterinaria
  (anotarlo en Hechos).

## Resumen
16 puntos: 0 ALTAS · 3 MEDIAS (S1/G1 son el mismo problema: "Eso lo sa…" pegado a "Al pollo."; G2 guía de "Sala de espera:
llena" apuntando a Vero y sala poco llena) · 13 BAJAS. De r1 quedan resueltas todas las MEDIAS de sonido salvo "Eso lo sa…",
y de guion la ALTA (portada) y 5 de 6 MEDIAS.
