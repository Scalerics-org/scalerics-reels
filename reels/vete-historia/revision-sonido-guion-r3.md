# vete-historia · revisión de sonido y ritmo + guion y datos · ronda 3 (revisor independiente)

Medido sobre `renders/vete-historia-final.mp4` (1080x1920, 30 fps, 43,07 s video y audio, 48 kHz) y los stems de
`assets/audio/` (verificado: el audio del MP4 es `mezcla.wav`, diferencia por ventana -0,1 dB mediana, máx 0,2). No se
tocó nada del proyecto. Recortes, STT, cuadros cada 0,5 s y portada en
`/tmp/claude-0/-home-user-scalerics-reels/acc190c2-7610-5580-9ec6-102c0b00befe/scratchpad/vh-r3/`.

## 1 · Sonido y ritmo

### Mediciones
| Qué | Resultado | Vara |
|---|---|---|
| Integrado MP4 | **-14,1 LUFS**, LRA 6,7 | -14 ✓ |
| True peak | **-6,1 dBTP** (sample peak -6,5 dBFS, flat factor 0) | ≤ -1,5 ✓ |
| Clipping | ninguno | ✓ |
| Voz contra resto por tramos de 0,5 s (`medir.py`, ventanas pareadas) | mínimo **+10,2 LU**, mediana +27,7 | ≥ 6 ✓ |
| Tramos sin voz (`medir-sfx.py`) | máximo **-31,9 LUFS** | ≤ -31 ✓ |
| Tarjeta de cierre "Comentá FICHA" | 39,99 → 43,07 = **3,08 s**; línea chica scalerics.com desde 40,29 (2,78 s) | 2,5-3 ✓ (al límite) |
| Planos | ninguno > 3 s sin cambio adentro (P5, Q2, Q5 tienen eventos internos) | ✓ |

### STT (tiempos.mjs es-UY, cada parlamento recortado del MP4; N = guion neutro, G = con el texto)
| Línea | s | Guion | Oyó |
|---|---|---|---|
| f1 | 0,35 | ¿Es alérgico a algo? | ✓ |
| v2 | 1,65 | Eso lo sabe Inés. | "eso lo Sabines" (ligadura natural, igual que r1/r2) |
| f3 | 3,83 | ¿Esto dice "alérgico" o "alegre"? | "**Tito** dice alérgico o alegre" (igual que r2) |
| b4 | 6,74 | Eso lo sabe Inés. | "eso lo saben es" |
| i5 | 8,91 | ¡¿Qué?! ¡Hay viento! | ✓ |
| b6 | 10,74 | ¿Toto es alérgico a algo? | ✓ (N "tuto") |
| i7 | 12,74 | ¡Está en la ficha! | ✓ |
| f8 | 14,56 | Hay una mancha de mate. | ✓ |
| f9 | 16,94 | Le hacemos todo de nuevo. | ✓ |
| narrador | 19,99 | Una historia clínica más tarde. | ✓ |
| f1b | 22,62 | ¿Es alérgico a algo? | ✓ |
| v11 | 23,91 | Eso lo sa… | N "y solos" · G "eso lo sé" |
| f12 | 24,66 | Al pollo. | ✓ |
| v11+f12 | 23,91-25,2 | Eso lo sa… Al pollo. | N y G: "**eso lo saca al pollo**" (r2: "eso lo salvo yo") |
| f13 | 26,09 | Y alegre. | ✓ |
| v14 | 31,28 | ¡Ay, ya me llegó! | ✓ |
| f15 | 37,16 | Bruno… ¡Pollo, no! | "Bruno pollono" (el STT junta; "Pollo" arranca a 38,20 en el stem) |
| i16 | 39,63 | Comentá FICHA y te mando cómo funciona para tu veterinaria. | ✓ ("Comenta ficha…") |

Envolvente de "Eso lo sa…" en el stem: "s" 24,37-24,46, "a" 24,47-24,55 (≈0,09 s), corte seco a 24,56, **0,10 s de
silencio**, "Al pollo." desde 24,66 con otra voz (Iapetus contra Callirrhoe). Burbujas: todas en tiempo y con el texto
del guion; "¡Pollo, no!" cambia a 38,2 con la voz a 38,20 (mirado a 10 fps); "Bruno…" 37,0-37,2; b4 visible desde 6,8.

### Estado de r2
- **S1 MEDIA "Eso lo sa…" → resuelto a BAJA**: ya no se pega ni suena "salvo yo"; hay hueco y dos voces distintas, y el
  STT de la mezcla oye "eso lo sa(ca) al pollo", o sea, la sílaba "sa" y la interrupción. Queda el matiz de B1.
- B2 (i7 con muestras a 0 dBFS en la fuente): sin cambio, sigue inaudible tras el procesado (sin clipping en la salida).
- B5/B6/B7 sin cambio (bajas, ver abajo).

### Defectos (sonido y ritmo)
- **B1 · BAJA · 24,47-24,56 s "Eso lo sa…"** · la "a" dura ~0,09 s y el STT con el texto la toma como "sé" (sin texto,
  "solos"). Con la burbuja "Eso lo sa…" y el corte seco se entiende como interrupción; no bloquea. Sugerencia (solo si
  se toca la voz por otro motivo): 0,02-0,03 s más de "a".
- **B2 · BAJA · 3,83 s f3** · "¿Esto dice…" sigue oyéndose "Tito dice" (con un perro llamado Toto). La burbuja lo
  aclara. Sin cambio obligatorio.
- **B3 · BAJA · 1,65 / 6,74 s "Eso lo sabe Inés."** · ligadura "Sabines"/"saben es": rioplatense natural; burbujas ok.
- **B4 · BAJA · 13,76 s** · el corte seco de la música se oye poco con la cama en el techo de -31 (el corte del viento
  vende el gag). Sin cambio posible dentro del techo.
- **B5 · BAJA · SFX que faltan (heredados)** · murmullo de sala en P5 (16,7-19,9, con "Sala de espera: llena") y gemido de
  Toto ofendido (38,9-39,4). Ladrido de 26,88 en off sobre el inserto del celular: aceptable.
- **B6 · BAJA · tarjeta de cierre 3,08 s** · en el borde superior de la vara; ok.

## 2 · Guion y datos

### Lo que está bien
- Cuadro 0: "VETERINARIAS" gigante + "Sábado, 10:15. Guardia." sobre la escena en curso (Fede, Toto, Vero); pregunta a
  0,35 s; "Picadura de abeja" y "Fede · suplente de los sábados" desde 0,5-1,0 s ✓.
- Dolor con costo del caso: "Consulta: 40 minutos" + "Sala de espera: llena" (18,4-19,9) → "Consulta: 40 → 12 minutos"
  (33,0); horas coherentes 10:15 → receta 10:27 → aviso 10:31 ✓. Sin estadísticas inventadas.
- Solución en pantalla (historia clínica con ALERGIA: POLLO, Carácter: alegre, consultas y estudios firmados, receta en
  PDF que le llega a Vero, aviso mudo a Inés) ✓. Parte 2 + cierre 22,32-43,07 = 20,75 s = 48 % (53,6 % con el cartel).
- Coherencia de datos entre cartón, celular y receta: 18,4 kg, vacunas 12/3, 3 nov estudio, control 12 oct, picadura
  de abeja, Dra. Inés / Dr. Fede ✓. Sin drogas ni dosis ("Medicación: ninguna", "Indicaciones del Dr. Fede adentro") ✓.
  Sin marcas ni logos en pantalla; el cartel no dice Scalerics ✓. Voseo; sin "bot", sin rayas largas ✓.
- FICHA: tarjeta (40,0), voz (STT ✓) y línea 1 de `descripcion.txt` ✓; "Agendá una videollamada gratis en scalerics.com
  (link en el perfil)" antes de los 6 hashtags ✓. Callback: "¡Está en la ficha!" → la ficha que ahora sí se lee →
  Inés en la playa dice "FICHA" ✓. Remate "Bruno… ¡Pollo, no!" legible sin sonido ✓.
- Ortografía de todos los textos (cuadros cada 0,5 s): sin errores. Chips de Inés unificados con dos puntos ("Inés: de
  vacaciones." / "Inés: de vacaciones. De verdad."; el primero "La Dra. Inés: de vacaciones." presenta el título) ✓.
- Portada: 1080x1920, fondo limpio con Fede, Toto y Vero en la mitad de arriba, chica "Sábado de guardia.", grande
  "¿Es alérgico?", sello VETERINARIAS verde, navy, todo entre y 285 y 1635 ✓.

### Defectos (guion y datos)
- **G1 · MEDIA · 18,4-19,9 s, rótulo "Sala de espera: llena"** · **sigue sin resolver (r2 G2)**: en el render final la
  línea guía termina en la oreja/cabeza de Vero (punto en x≈886, y≈936 del cuadro de 19,2 s a 1080 px, justo donde
  estaría un aro), y la gente de la sala queda tapada detrás de Vero (se ve medio cuerpo de una persona de verde y un
  perrito). El ojo lee "Vero = sala de espera llena". Las NOTAS dicen que la guía va a la gente (ZS -3,3), pero el
  encuadre final no lo muestra. Sugerencia: llevar el punto a la persona de verde/puerta de la derecha (x≈1000-1040,
  y≈900-1000), o mover Vero/cámara para que se vean 3-4 personas con mascotas; si no, sacar la guía.
- **G2 · BAJA · 36,5-39,4 s** · la línea guía de "Premios de pollo" cruza la "S" de PREMIOS y pasa entre las L de POLLO,
  y el borde de la mesa tapa la mitad de abajo de "PREMIOS". El chip lo dice igual. Sugerencia: punto en la esquina
  superior izquierda de la bolsa y la bolsa 5-10 cm más arriba.
- **G3 · BAJA · 25,5-27,4 s** · la tarjeta "Hoy 10:15 · Guardia" queda vacía (recuadro verde sin texto) ~1,9 s antes de
  escribirse; se lee como fila rota. Sugerencia: que empiece con "Picadura de abeja…" ya visible o que aparezca la fila con
  el tipeo.
- **G4 · BAJA · 27,5-29,0 s** · fila "12 mar · Vacunas · Antirrábica" con chip "Normal ✓": una vacuna no es "normal".
  Sugerencia: "Aplicada ✓".
- **G5 · BAJA · portada** · "¿ES / ÁLÉRGICO?" con interlineado muy justo: la tilde de la É toca la S de "ES" y la cola del
  "¿" cae sobre la A, que parece "Á". A tamaño de grilla se lee bien. Sugerencia: 10-15 px más de interlineado en `grande`.
- **G6 · BAJA · ritmo de la solución** · 48 % sin el cartel (53,6 % con él). Aceptable.
- **G7 · BAJA · rotación** · otro reel de veterinaria con el mismo elenco: que el próximo no sea veterinaria.

## Resumen
13 puntos: **0 ALTAS · 1 MEDIA** (G1: guía de "Sala de espera: llena" sigue terminando en la oreja de Vero y la sala no
se ve llena, 18,4-19,9 s) · 12 BAJAS. De las MEDIAS de r2: "Eso lo sa…" resuelta (queda baja); la guía de la sala no.
Mezcla en vara: -14,1 LUFS, -6,1 dBTP, voz ≥ +10,2 LU, sin voz ≤ -31,9, cierre 3,08 s.
