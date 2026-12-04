# gym-prueba · revisión de sonido y ritmo + guion y datos · ronda 2 (revisor independiente)

Sobre `renders/gym-prueba-final.mp4` (44,87 s, AAC 48 kHz 193 kbps) y los stems de `assets/audio/` (la mezcla da -14,0
LUFS y -2,5 dBFS; el MP4, -13,9: el MP4 es la mezcla más el loudnorm de paso10). Para el STT se usó `herramientas/tiempos.mjs`
sobre cada `assets/voice/*.wav`, con las frases del guion como pistas y también con un guion vacío, sin pistas. También se pasó
por STT cada tramo del MP4. Las hojas de cuadros están a 2 fps y hay tiras a 5 y 15 fps en 2,2-3,6 s, 4,3-4,8 s, 20,8-21,3 s y
32,2-33,4 s. No se abrió Chrome y no se tocó nada del proyecto. Los intermedios están en el scratchpad `gp-r2/`.

## 1 · Sonido y ritmo

### Mediciones

| Qué | Resultado | Vara |
|---|---|---|
| Integrado del MP4 | **-13,9 LUFS** (LRA 7,1) | -14 ✓ |
| True peak del MP4 | **-2,5 dBTP** (sample -2,48 dBFS, flat factor 0) | ≤ -1,5 ✓ |
| Clipping en las tomas elegidas (`partes/tomas`) | 01-mauro-c pico -3,0 · 13-flor-b -7,6 · 04-flor-a -0,9 · 05-mauro-b -0,5. Todas con flat factor 0 y solo 2 muestras en el pico: **ninguna toma a 0 dBFS** | ✓ |
| Voces procesadas (`assets/voice`) | picos ≤ -1,51 dBFS (limitador), flat factor 0 | ✓ |
| Voz contra resto (medir.py, ventanas pareadas de 0,5 s) | mediana +24,2 LU, mínimo **+12,6 LU** | ≥ 6 ✓ |
| Voz contra resto, medición propia cada 100 ms con voz > -22 LUFS | mínimo **+9,5 LU** (18,1 s: narrador sobre stinger y pizzicato), siguientes +10,9 (0,4 s, sobre el tono de llamada), +11,6 (30,2 s) | ✓ |
| Tramos sin voz en el MP4 (medir-sfx.py) | máximo **-31,0 LUFS a los 29,0 s**, después -31,2 (33,5 s) y -31,5 (24,0 s) | ≤ -31 ✓ (justo) |
| Duración | 44,87 s. Parte 2 + cierre: 20,69-44,87 = 24,2 s = **54 %** | ≤ ~45 s ✓ |
| Tarjeta de cierre | "Comentá PRUEBA" de 40,58 a 43,48 = **2,90 s** | 2,5-3 ✓ |

### STT por parlamento (`tiempos.mjs`, "oyó:")

| Línea | Sola, con pistas | Sola, sin pistas | Tramo del MP4 |
|---|---|---|---|
| m1 "Flor… ¿o Flavia?" | "flor o **fría**" | "flor o **fría**" | "flor o **flyer**". El tramo "¿o Flavia?" solo, sin pistas: "**Flavia**" |
| g2 "Gomería, buenas." | exacto | exacto | – |
| m3 "Perdón." | exacto | exacto | – |
| f4 "¡Me mató! Me encantó." | "me **mato** Me encantó" | igual | igual en 4,5 s y en 20,9 s |
| m5 "¿Esa no es Flor?" | "Esa no es flor" | "Esa no es flor" | "Esa no es flor" ✓ (en r1 daba "pisano xplor") |
| g6 "Se anotó enfrente. Le escribieron al otro día." | "anotó enfrente le escribieron al otro día" | exacto | – |
| m7 / g8 | exactos | exactos | g8 exacto |
| narrador | "dos semanas antes en frente" | igual | – |
| f10 "Ah, mirá. Se acordaron." | "Ah mira se acordaron" | "Amira se acordaron" | – |
| v11 / v12 / f13 | exactos | exactos | f13 exacto |
| v14 "Comentá PRUEBA y te mando…" | "**Comenta** prueba y te mando cómo funciona para tu gimnasio" | igual | igual |
| m15 "Prueba." | exacto | exacto | exacto |

### Estado de lo de la ronda 1

| r1 | Estado |
|---|---|
| 1 MEDIA · "¿o Flavia?" sin burbuja | **Resuelto.** "Flor… ¿o [Flavia?]" está desde ~1,0 s en P1i y sigue en P1b hasta que atienden (cuadros 1,0 / 1,5 / 2,0 s). |
| 2 MEDIA · m1 "flauta" y toma recortada | **El recorte está resuelto** (01-mauro-c, pico -3,0 dBFS, sin muestras a 0). Lo que se oye sigue en duda: queda como BAJA S1. |
| 3 MEDIA · f13 recortada | **Resuelto** (13-flor-b, pico -7,6, STT exacto también en la mezcla). |
| 4 MEDIA · cierre largo y quieto | **Resuelto.** La tarjeta dura 2,90 s, C2 entra 0,15 s antes del final de "gimnasio" y el cierre total baja de 5,18 a 4,73 s. |
| 5 BAJA · m5 "pisano xplor" | **Resuelto.** El STT la oye exacta sola y en la mezcla. |
| 6 BAJA · f4 sin burbuja en Q1i | **Resuelto.** La burbuja completa queda arriba de la ficha (cuadro 22,5 s). |
| 7 BAJA · sin tono de llamada | **Resuelto.** El ring con pasabanda suena de 0,05 a ~2,0 s, con el resto entre -32 y -35 LUFS, por debajo de m1. |
| 8 BAJA · f4 "mato" | Sigue: BAJA S2. |
| 9 BAJA · tramo sin voz a -30,9 | **Resuelto, pero sin margen**: queda como BAJA S4. |
| 10 BAJA · 45,33 s | **Resuelto** (44,87 s). |
| 11 BAJA · "Comentá" | Sigue: BAJA S3. |

### Burbujas, SFX y ritmo (sin defecto)
- **Burbujas:** todas coinciden en texto con su voz y entran con ella. "¡Me mató!" aparece unos 0,1 s antes de la voz, a 4,57
  con la voz a 4,67, y lo mismo en 20,9. Gomería y Pilar usan el globo de teléfono (borde punteado, tubo, cola hacia el
  celular). "Prueba." de Mauro sale a ~44,0 con la voz a 43,93.
- **SFX en las acciones visibles nuevas o cambiadas:** ring hasta que atienden; click y neumática de la gomería; tono de
  cortar; pop en cada burbuja; botella que pasa de mano y que se apoya en la planilla, más la gota; teclas de la tablet y el
  ding de "Guardado ✓"; vibración y notificación; toque y ding de "Reservado ✓"; toque de "Llamar" y los dos tonos; pop de
  Pilar y el ding de "Se anotó ✓"; un tic por fila del panel; kettlebell; roce del saludo; pop de la tarjeta PRUEBA; teclas
  del celular de Mauro, el "fiu" de enviar y un pop en la línea chica. No encontré ninguna acción visible sin sonido.
- **Planos de más de 3 s:** P4 9,46-13,81 tiene push-in y cambia de burbuja a 11,06 y 12,4. Q3v 29,98-33,48 cambia en
  30,9, 32,33 y 32,73. C 40,14-43,48 tiene la tarjeta que entra a 40,58 y late con "gimnasio". Ninguno queda quieto.
- **Pausa antes del remate:** "…se la di yo." y "Y la botella." (16,04) siguen como en r1, unos 0,6 s.

### Defectos de sonido

- **S1 · BAJA · 1,1-2,0 s · "¿o Flavia?" sigue sin oírse clara como frase.** La toma nueva no tiene clipping. Pero con
  pistas o sin pistas, la frase entera da "flor o fría", y en la mezcla "flor o flyer". Solo el tramo recortado da "Flavia".
  La burbuja ya lo resuelve en pantalla, por eso baja de MEDIA a BAJA. Sugerencia: escucharla. Si la "v" no se oye, retomar
  solo "¿o Flavia?" con el tono "FLA-via" separado y pegarla después del silencio de 0,58-0,89 s de m1.
- **S2 · BAJA · 4,67 y 20,99 s · f4 se oye "me mato".** El STT no marca acentos de forma confiable, pero en las 4 pasadas
  eligió "mato". La burbuja dice "¡Me mató!". Hay que escucharla. Es el mismo audio en P2 y en Q1, así que si se retoma,
  se arreglan los dos lugares a la vez.
- **S3 · BAJA · 40,26 s · "Comentá" sale como "Comenta" en el STT** (no distingue el acento). Escuchar que sea co-men-TÁ
  con el atempo 1,08. La tarjeta está bien escrita.
- **S4 · BAJA · 29,0 s · tramo sin voz justo en el techo (-31,0 LUFS en el MP4).** Ahí suenan el whoosh de Q3 (28,71), el pop
  del rótulo y la música abierta, y no queda margen: si el loudnorm de paso10 sube 0,1 dB, se pasa. Sugerencia: bajar 0,5
  dB el whoosh o el pop de Q3.

## 2 · Guion y datos

### Lo que cumple
- **Cuadro 0:** "GIMNASIOS" grande en verde, el chip "Viernes 30, 20:10." y Mauro con el celular en la oreja y la planilla:
  es una escena de dolor ya en curso.
- **El dolor con la plata del caso:** 12 renglones y 2 SOCIO/SOCIA ✓; 10 × $ 1.900 = $ 19.000 ✓; "12 → 2 · $ 3.800 por
  mes" ✓. En Q4 el contador pasa por 3 → $ 5.700, 6 → $ 11.400 y 8 → $ 15.200, y todas las cuentas dan con $ 1.900.
  "Mensajes después de la prueba: 0" se contesta con "Sin seguimiento: 0".
- **Fechas de enero de 2026:** martes 13, miércoles 14, jueves 15, viernes 16 y viernes 30 caen en esos días ✓. El mensaje
  del jueves a las 10:00 dice "ayer" ✓, la respuesta es de las 10:01 ✓, "Lunes 19:00" coincide con "Funcional 19:00" ✓, y
  el celular "099 412 873" empieza con el "099 4" de la planilla ✓.
- **La solución ocupa el 54 %** del reel y se entiende qué se compra: la ficha en la tablet, el mensaje que sale solo al
  otro día, la lista con el recordatorio y "Llamar", y el panel Pruebas → socios. No promete de más ("Lo escribe la dueña
  una vez").
- **PRUEBA** está en la voz, en la tarjeta (2,9 s, con recuadro verde), en la caja de comentarios de Mauro y en la primera
  línea de `descripcion.txt` ("Comentá PRUEBA y te mando cómo funciona para tu gimnasio.", igual que la voz) ✓.
- **El cierre hace callback:** Mauro, con la planilla en el mostrador, escribe PRUEBA. Queda bien parado: dio bien la
  clase, regaló la botella y se pone las pilas. Vera es amable y lo saluda. El cartel no dice Scalerics.
- **Marcas:** ninguna ni ningún logo. El chat ya no parece WhatsApp: el avatar es una "V" de marca, el subtítulo dice
  "Funcional" en vez de "en línea", no hay doble tilde y el fondo es crema. WhatsApp solo aparece nombrado en la
  descripción, como canal.
- **Ortografía y voseo** en burbujas, rótulos y tarjetas: correctos ("Comentá", "guardame", "mirá", "Agregá").
- **¿Un dueño de gimnasio se lo manda a otro?** Sí. "Pero la clase se la di yo." / "Y la botella." y "Me la regaló el de
  enfrente." pegan.
- **Portada:** `grande` es "¿Flor? ¿Flavia?", `chica` es "Viernes, 20:10." y `sello` es GIMNASIOS. Fondo #0b1220, velo
  11,18,32 y verde #5ce611, como en `anotamelo`. El fondo limpio es Mauro con el celular y la planilla, que llena la mitad
  de arriba, sin burbujas ni chip. Todo queda dentro del recorte 4:5 (el borde de abajo de "¿FLAVIA?" está a ~1600 de 1635).

### Estado de lo de la ronda 1

| r1 | Estado |
|---|---|
| 1 ALTA · "¿o Flavia?" no está en pantalla | **Resuelto.** |
| 2 MEDIA · la burbuja de la gomería parece de Mauro | **Resuelto.** Ahora es un globo de teléfono (borde punteado, tubo, cola hacia el celular). |
| 3 BAJA · Pilar | **Resuelto**, con el mismo globo de teléfono. |
| 4 MEDIA · faltaba la portada | **Resuelto** (ver arriba). |
| 5 BAJA · "te mandamos" en la descripción | **Resuelto** ("te mando"). |
| 6 BAJA · la línea chica final ≥ 1,5 s | **Sigue**, como G1. |
| 7 BAJA · "$ 19.000 que no entraron" | No se tocó: sigue como G2. |
| 8 BAJA · chat parecido a WhatsApp | **Resuelto.** |
| 9 BAJA · bufanda de Graciela | **Resuelto** (toalla verde lisa). |
| 10 BAJA · "VERA" cortado en P4 | **Resuelto.** "VERA · FUNCIONAL" se lee entero de 9,5 a 11 s. |
| 11 BAJA · "Fin de enero." pisaba la planilla | **Resuelto** (a la derecha, sobre la costura). |
| 12 BAJA · 45,4 s | **Resuelto** (44,87 s). |
| 13 BAJA · ideas.md (tercer reel de gimnasios; "promo" en la línea de En curso) | Le toca al coordinador: al pasar el reel a Hechos, sacar "la promo". |

### Defectos de guion

- **G1 · BAJA · 43,48-44,87 s · la línea chica "Pruebas con seguimiento automático · scalerics.com" se ve 1,39 s**, por
  debajo del ~1,5 s de 8d. Sugerencia: alargar el final 0,15-0,2 s (sigue por debajo de 45 s) o hacer entrar la línea
  con C2 sin fade.
- **G2 · BAJA · 8,5-10,5 s · "$ 19.000 por mes que no entraron"** da por hecho que los 10 se habrían anotado (Vera, con
  seguimiento, anota 8 de 12). No es una estadística inventada y se puede aceptar. Una opción más honesta: "$ 19.000 por
  mes que quedaron en la planilla".
- **G3 · BAJA · 43,9-44,87 s · la caja de comentarios dice "Agregá un comentari…"**: el botón de enviar corta el
  placeholder. Sugerencia: "Comentá…" o un placeholder más corto.

## Conteo
Sonido: 4 (0 ALTA, 0 MEDIA, 4 BAJA). Guion y datos: 3 (0 ALTA, 0 MEDIA, 3 BAJA), más la nota de ideas.md para el
coordinador. Todas las MEDIA y la ALTA de la ronda 1 están resueltas.
