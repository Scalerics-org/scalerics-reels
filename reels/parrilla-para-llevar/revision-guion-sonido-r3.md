# parrilla-para-llevar · revisión de GUION Y DATOS + SONIDO Y RITMO · ronda 3 (revisor independiente)

**Base.** Leí CLAUDE.md, plan.md, guion.txt, fuentes.md, descripcion.txt, portada.json, NOTAS-constructor.md (Ronda 2),
revision-guion-sonido-r2.md, gen.mjs, assets/tiempos3d.js, assets/tres.js y compositions/.

**Audio medido:**
- assets/audio/mezcla.wav y los stems (15:33).
- renders/parrilla-para-llevar.mp4 (16:14, 45,90 s, render r3).
- Las tomas de partes/rec/.

No abrí Chrome ni toqué ningún archivo del reel. Lo único que escribí es este informe.

## Veredicto: SE PUEDE ENTREGAR

No hay defectos de gravedad alta ni media en guion ni en sonido.

El remate "Se lo llevó Pérez." está bien pronunciado:
- Dice "se" (no "sí"), "llevó" (con acento en la ó) y "Pérez".
- La lectura "sí lo llevo" sale del modelo de reconocimiento es-UY, no de la voz (análisis abajo).
- No hay que regenerarlo.

Lo que queda es todo de gravedad baja y no frena la entrega.

## El remate "Se lo llevó Pérez." (assets/voice/r09.wav, 17,73-19,07 s): análisis objetivo

### 1. Reconocimiento de voz (STT de Google)
Configuración: 0,6 s de silencio adelante, 10 alternativas y **sin** lista de frases del guion (así no se sesga hacia
la respuesta correcta).

| audio | es-UY (el que usa tiempos.mjs) | es-ES | es-US |
|---|---|---|---|
| r09 entero | 1.ª "sí lo llevo Pérez" (sí 0,52 · llevo 0,60 · **Pérez 0,85**). 2.ª "se lo llevó Pérez" | **"se lo llevó Pérez"** (se 1,00 · llevó 0,87 · Pérez 0,89) | **"se lo llevó Pérez"** (se 0,99 · lo 1,00 · llevó 0,89 · Pérez 0,89), conf. 0,94 |
| 1.ª mitad (0-0,74 s, toma c) | 1.ª **"se lo llevo"** (se 0,60) | "se lo llevó" (se 0,99) | "se lo llevó" (se 0,99) |
| 2.ª mitad (0,72 s-fin, toma f) | **"Pérez"** (0,88) | - | - |

**El "Pelé" de r2 desapareció.** Ningún modelo y ninguna alternativa lo oye. La toma c sola sigue dando "peles/Pelé",
así que el empalme cumplió.

**El "sí" y el "llevo" sin tilde son un sesgo del modelo es-UY.** Esto lo muestran dos cosas:
- **Las tomas f y c, sin empalmar, también dan "sí lo llevo"** en la primera alternativa. Lo mismo pasa con es-AR y
  es-MX, que en esta API devuelven exactamente lo mismo que es-UY.
- **Ese modelo saca la tilde final en todas las palabras agudas de Raúl,** incluso las que ya se dieron por buenas:
  - r20 da "**Comenta** llevar…" (0,95).
  - r19 da "**Mira** el celular" (0,95).
  - Para es-US, "Mirá" es la 2.ª alternativa, con la misma confianza.

  El modelo no distingue el acento final, así que no sirve para juzgar "llevó".

### 2. Formantes: la vocal de "se" es /e/, no /i/
Medí con LPC de orden 12 a 10 kHz, en ventanas de 25 ms, sobre la voz de Raúl (Iapetus), y la comparé con otras vocales
suyas del reel.

| vocal | F1 | F2 |
|---|---|---|
| **"se"** de r09 (0,13-0,20 s, 70 ms) | **360-397 Hz** | **1.700-1.740 Hz** |
| "lle" de r09, una /e/ segura de la misma frase y la misma toma (0,44-0,50 s) | 390-405 Hz | 1.650-1.710 Hz |
| "ce" de "celular", r19 | ~390 Hz | 1.550-1.570 Hz |
| "se" de "segundo", r12 | ~300 Hz | 1.750-1.770 Hz |
| **/i/ de Raúl**: "Mi" de "Mirá" (r19) | 280-375 Hz | 2.030-2.090 Hz |
| **/i/ de Raúl**: "li" de "apellido" (r12) | 235-260 Hz | 1.910-2.135 Hz |

Con estos números:
- **F2** de la vocal de "se" (≈1.720) cae en el rango de las /e/ de Raúl (1.550-1.770) y queda 300-400 Hz debajo de sus
  /i/ (1.900-2.135).
- **F1** (≈390) también es de /e/: sus /i/ quedan en 235-300.
- Es prácticamente igual a la /e/ de "lle" de la misma frase.

**Conclusión: se dice "se".**

### 3. El acento de "llevó"
Medí energía (RMS en 40 ms) y pitch (autocorrelación).

| | "lle" (0,43-0,50 s) | "vó" (0,53-0,66 s) |
|---|---|---|
| pitch | 147 → 139 Hz (plano, cayendo) | 149 → **168 Hz** (sube unos 2,9 semitonos sobre "lle") |
| energía | -8,0 dB | **-7,7 dB** (el máximo de toda la frase) |
| duración | ~70 ms | **~130 ms** (1,9 veces "lle") |

- Con un grave "llevo", el pico estaría en "lle" y "vo" caería y se acortaría. Acá pasa lo contrario: **es aguda,
  "llevó"**.
- Es el mismo patrón que tiene "Comentá" en r20, la CTA ya aprobada: "men" ~140 Hz, "tá" 198 → 220 Hz y 0,15 s. En
  "llevó" el salto es más chico, como corresponde a una afirmación seca y cansada, no a una invitación.

### 4. El empalme
- **El pitch es continuo:** "llevó" termina en 131 Hz (toma c) y "Pé" arranca en 134 Hz (toma f).
- **El hueco** entre 0,70 y 0,75 s (40-50 ms debajo de -40 dB) es el cierre de la "p" de "Pérez". Es natural y no suena
  a corte.
- **La "z/s" final** (1,01-1,22 s) queda ~9 dB debajo de las vocales de "Pérez" (en r2 eran ~15 dB). Se oye.

**Decisión: entregar así; no hay que regenerar r09.**

Para que el subtítulo no dependa del sesgo del STT, que tiempos.mjs alinee "se lo llevó" contra el guion con la lista de
frases, como ya hace. Igual, el globo de 17,73 s dice "Se lo llevó / Pérez." bien escrito (cuadro del MP4 verificado).

## Mediciones (r3)

**Volumen**
- mezcla.wav: -14,1 LUFS, true peak -2,5 dBTP, pico de muestra -3,4 dBFS, LRA 4,6 LU.
- Audio del MP4: -14,1 LUFS, TP -2,5, pico de muestra -2,9 dBFS, LRA 4,5.
- No hay clipping. El paso 10 (loudnorm -14 / -1,5) no va a tener que comprimir nada.

**Voz contra el resto** (medir.py, ventanas pareadas de 0,5 s)
- Mínimo **+12,3 LU**. Con el criterio duro (los máximos del tramo), +9,6 LU.
- Todo queda por encima de 6 LU.

**Efectos** (tramos sin voz, medir-sfx.py sobre el MP4)
- El máximo es **-31,2**. Ningún efecto pasa -31.

**Pausas en el stem de voz** (silencedetect a -45 dB)

| antes de | pausa |
|---|---|
| "Preguntale…" | 0,56 s |
| "Yo soy Pérez…" | 0,57 s |
| "Se lo llevó Pérez." | **0,87 s** |
| "Nombre, hora y pagado." | 0,53 s |
| "¿La mía, mía?" | 0,50 s |
| "Mirá el celular." | 0,64 s |

Todas llegan a 0,5 s o más.

**Cierre**
- El plano C dura **3,44 s** (42,46 a 45,90) y la tarjeta, 2,75 s (desde 43,15, sobre "Comentá"). Entra en el límite de
  3,5 s.

**Sincronía**
- El audio del MP4 coincide con mezcla.wav con 0 ms de desfase (correlación 1,0 a los 4, 17, 25 y 39 s).
- Inicios de voz en el stem contra assets/tiempos3d.js:

  | línea | stem | tiempos3d.js |
  |---|---|---|
  | r04 | 4,548 | 4,54 |
  | r09 | 17,737 | 17,73 |
  | f13 | 25,539 | 25,53 |
  | p15 | 32,37 | 32,34 |
  | p17 | 34,88 | 34,87 |
  | r19 | 39,377 | 39,36 |

- En los cuadros del MP4 a 4,45/4,65, 17,65/17,85 y 39,30/39,45, cada globo aparece con su voz.

**Tono de ocupado**
- bsb-ocupado-corto.wav tiene 3 pitidos de 0,24 s con 0,18 s entre ellos. En la mezcla suenan en 8,63, 9,05 y 9,47 s.
- En la banda de 440 Hz domina el tramo: está a -3 / -4 dB del total. Se oye.

**Otros efectos de acción**
- Rings con bsb-ring.
- Tubo y cuelgue con k-metal-click + k-plastico.
- Campanita y puerta.
- Stinger en el cartel.

## Guion y datos (revisión completa)

**Lógica temporal**
- P1 12:30 → P2 12:50 (descolgado 12:50-13:30) → P3/P4 13:30 → Q2 11:40 → Q1 12:15 → Q3 12:30 → Q4 13:00 → Q6 13:10 →
  Q5 16:00.
- Los 40 min de fila y de descolgado coinciden.
- "Tres Martínez" = Jorge, Luis y Ana en la pantalla.

**Cuentas**
- 2 × 800 + 300 = 1.900
- 46 × 1.900 = 87.400
- 14 × 1.900 = 26.600

**Peso de la solución**
- Parte 2 + cierre = 23,32 s de 45,90 (50,8 %).
- Se entiende qué se compra: link con menú, hora de retiro, pago, pantalla ordenada, aviso y panel.

**Cierre**
- "Comentá LLEVAR" está en la voz (r20), en la tarjeta (s09-cierre), en la línea chica con scalerics.com y en la primera
  línea de descripcion.txt.
- La descripción trae la línea de videollamada y 6 hashtags.
- El cartel dice "Unos pedidos online más tarde…", sin "Scalerics".

**Textos visibles** (tres.js, compositions)
- La ortografía y las tildes están bien: Martínez, Pérez, Vacío, Retirás, menú, ¿cuántos?, Mirá, Comentá, Teléfono, ✓.
- Los "vacio" sin tilde de tres.js:858/863 son claves internas, no se ven.
- No hay rayas largas, emojis, "bot" ni marcas reales (el chat y el "Pagar" son genéricos).
- Hay voseo, y la descripción habla en plural ("Armamos").
- Nadie queda humillado: Pérez se resigna con humor y Fabián y Raúl quedan bien parados.

## Defectos

1. **BAJA · 31,94 s · gen.mjs:170 / s12-chip · reloj de Q3 contra el "Listo ✓" de las 12:45.**
   - **Qué pasa:** el chip de Q3 dice "Domingo, 12:30." y dentro del mismo plano la pantalla marca "12:45 · Jorge
     Martínez · Listo ✓ · avisado". Además, tirar asado a las 12:30 para las 12:45 es justo para una tira.
   - **Corrección opcional:** chip "Domingo, 12:20.". Es el punto 5 de r2, que quedó sin tocar. Se puede entregar así
     (se lee como elipsis).

2. **BAJA · 9,47-9,70 s · gen.mjs:338 · el tercer pitido de ocupado entra 0,16 s en el plano de la fila.**
   - **Qué pasa:** P3 empieza a los 9,54 s y el pitido sigue sonando.
   - **Corrección opcional:** `dur: 0.92` en esa línea (que termine en 9,55) o arrancarlo 0,1 s antes. Casi
     imperceptible.

3. **BAJA · 19,9-20,35 s · casi mudo antes del stinger.**
   - **Qué pasa:** el MP4 baja a -35 / -36,5 LUFS momentáneos.
   - **Por qué es baja:** está mejor que en r2 (-36,2 en el tramo entero) y la pantalla tiene el rótulo. Es aceptable.
   - **Corrección opcional:** subir 2-3 dB la cama en ese tramo.

4. **BAJA · r09 · "Pérez" queda 2,6 dB debajo de "Se lo llevó".**
   - **Medición:** en el stem de voz, la media de "Pérez" da -22,2 dB y la de "Se lo llevó", -19,6 dB.
   - **Por qué es baja:** es una caída natural de final de frase en un remate seco, y queda a más de 30 LU sobre el
     resto. Se entiende.
   - **Corrección:** ninguna. Si se quiere, +2 dB desde 0,74 s del archivo.

5. **BAJA · documentación desactualizada** (no se ve en el video).
   - fuentes.md:47 dice "se usan 0,9 s" del tono de ocupado. Hoy se usa `bsb-ocupado-corto.wav`, recortado de #1610 en
     3 pitidos: anotarlo.
   - fuentes.md:19 dice "retirado 13:20". En el reel es 13:30.
   - plan.md:11, 97 y 149 y los corchetes de guion.txt:17 siguen diciendo "13:20".
   - **Corrección:** actualizar el texto. No cambia nada del video.

6. **BAJA · 45,90 s,** apenas por encima del "~45 s" para reels con diálogo. La solución + cierre es el 50,8 %. Es
   aceptable.

7. **BAJA · portada.json:** `grande` "¿Martínez?" es una sola palabra (la regla pide 2-3). Es la frase que se escucha y
   está entre signos. Es aceptable (igual que en r2).

8. **Nota (no es un defecto) · r05 "Descolgalo."**
   - **Qué pasa:** sin la lista de frases, es-UY oye "descolgada lo" y es-US, "descolgarlo" (con baja confianza).
   - **Por qué no es un defecto:** es el mismo sesgo contra el voseo, que el modelo no tiene en su vocabulario. Con la
     lista de frases, tiempos.mjs lo oyó bien en r2, y el globo dice "Descolgalo.".

### Ronda 2, punto por punto
- **1 ("Pelé"):** resuelto con el empalme. El "sí lo llevo" es sesgo del STT (ver el análisis).
- **2 (pausa antes de "Preguntale…"):** resuelto. Pasó de 0,40 a 0,56 s.
- **3 (ocupado de un solo pitido):** resuelto. Ahora son 3 pitidos del archivo real (queda el detalle del punto 2 de
  arriba).
- **4 (hueco antes del stinger):** mejorado. Queda bajo (punto 3 de arriba).
- **5 (reloj de Q3):** sin cambios. Es opcional (punto 1 de arriba).
- **6 y 7 (duración y portada):** se mantienen, son aceptables.
- **8 (comentarios "13:20"):** tres.js quedó corregido. plan.md, guion.txt y fuentes.md siguen con 13:20 (punto 5 de
  arriba).

## Veredicto final
**Se puede entregar.**
- No hay defectos de gravedad alta ni media en guion ni en sonido.
- El remate "Se lo llevó Pérez." es correcto en lo acústico: la vocal es /e/, la sílaba fuerte es "vó" y "Pérez" lo oyen
  bien todos los modelos.
- La mezcla cumple todos los topes: voz +12,3 LU, efectos ≤ -31,2, -14,1 LUFS, sin clipping.
- Los 7 puntos bajos son opcionales o de documentación.
