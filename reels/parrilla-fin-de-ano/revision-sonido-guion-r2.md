# parrilla-fin-de-ano · revisión de sonido, ritmo, guion y datos · ronda 2 (revisor independiente)

Material: `renders/parrilla-fin-de-ano-final.mp4` (48,32 s, h264 1080x1920 30 fps, AAC 48 kHz estéreo), `assets/audio/{mezcla,stem-voz,stem-resto}.wav`
(11:08; la mezcla coincide con el audio del mp4: diferencia momentánea media 0,10 LU, máx 1,3), `assets/tiempos3d.js`, `gen.mjs`, `guion.txt`,
`fuentes.md`, `descripcion.txt`, `portada.json` + `portada.png`, revisiones r1 y "Corrección r1" de NOTAS-constructor.md.
Medido con ffmpeg (ebur128, astats, silencedetect), `medir.py` / `medir-sfx.py`, envolvente RMS de 20 ms del stem de voz, STT
(`herramientas/tiempos.mjs`) con pista y con guion neutro, tiras a 10 fps desde 0,3 s antes de cada voz y a 30 fps en P2. No se abrió Chrome.
**No se escuchó con oído humano.**

## Veredicto
**Pasa sonido y guion, sin defectos ALTOS. 2 MEDIAS nuevas** (las dos de timing, salieron de los recortes) y 4 BAJAS. Las 5 MEDIAS de r1
(sonido M1-M2, guion 1-5) quedan resueltas o aceptables. Recomiendo corregir las 2 MEDIAS antes de entregar: son cambios de un número
en `gen.mjs` y no corren el resto.

## Medición
- **Integrado -14,0 LUFS** · **true peak -2,2 dBTP** (muestra -2,18 dBFS) · flat factor 0 · 2 muestras en el pico: sin clipping. LRA 7,5 LU.
- **Voz sobre música + SFX** (ventanas pareadas de 400 ms por tramo de 0,5 s, voz > -30 LUFS): mínimo **+6,4 LU** en 31,0 s (el arranque de
  "Dieciocho", -29,6 LUFS momentáneo, contra el chip y la tiza). Siguiente peor: +21,2 (36,5 s, campanita de Q4 contra "¡Raúl!"). Todo el
  resto del habla, +22 a +41. **Cumple.**
- **Tramos sin voz**: máximo **-31,2 LUFS** (6,5 s, chat/rótulo de P2), luego -31,3 (7,0, cajón), -31,4 (13,5 contador; 5,0 tiza). **Cumple.**
- **Pausa antes de "Muchos eran el lunes."**: "¿Hacés precio?" termina en 16,52 y el remate arranca en 17,47 → **0,95 s** de silencio de voz
  (-180 dB en el stem 17,20-17,44). El plano de las sillas 16,60-17,35 y el corte a Raúl 0,12 s antes de la voz, igual que en r1. **Bien.**
- **Aire entre parlamentos** (silencedetect -45 dB): "¡Somos dieciocho!" → "Ya sé." **0,37 s** (r1: 0,17; B5 resuelto). Q1: "Somos treinta."
  (Leandro) → "Te mando el link." (Raúl) **0,08 s** (ver B-n1). P1 "Somos treinta." → "Después te confirmo." 0,06 s (mismo personaje, igual que r1).
  "Dieciocho." → "Tres vegetarianos." 0,18 s bajo -45 dB.
- **STT**
  - "Ya sé." toma c suelta: "siase" con pista y sin pista (sheísmo, esperado). **En el mp4 (36,6-39,6 s), con guion neutro sin pista:
    "Raúl somos 18 Ya sé"** → se entiende. Envolvente: la /ʃ/ arranca en 38,80 a -35/-22 dB y llega a -17 en 38,84 (r1, toma b: -25/-40).
  - mp4 entero, con pista y sin pista: "Raúl la cena de fin de año somos 30 después te confirmo y la seña cuántos son entre 28 y vegetarianos Raúl
    somos muchos haces precio **muchos serán el lunes** una reserva con seña más tarde Raúl la cena de fin de año somos 30 te mando el link después
    te confirmo confirma cada uno **18.3 vegetarianos** Raúl somos 18 Ya sé el año que viene 40 después te confirmo ya te llegó el link Comenta grupos y
    te mando cómo funciona para tu parrilla". Coincide con el guion palabra por palabra salvo las dos BAJAS de siempre (B1 y B2 de r1). Ninguna
    frase salteada ni cambiada. (Las "interpoladas" del alineador son los números que el STT escribe en cifras.)
- **Burbujas contra voz** (tiras a 10 fps, primera aparición / arranque de voz): "Después te confirmo." 2,60/2,60 · "¿Y la seña?" 3,60/3,66 ·
  "¿Cuántos son?" 9,28/9,28 · "Entre veintiocho…" 10,04/10,04 · "¿Hacés precio?" 14,49/14,49 · "Muchos eran…" 17,47/17,47 · cartel 20,6/20,46 ·
  Q1 globo 23,45/23,45 · "Te mando el link." (globo) 25,91/25,91 · "Después te confirmo." 27,44/27,44 · "Confirma cada uno." 28,55/28,55 ·
  "Dieciocho…" 31,39/31,39 · "¡Raúl! ¡Somos dieciocho!" 36,74/36,74 · "Ya sé." 38,79/38,79 · "¡El año que viene…" 40,13/40,13 ·
  "Ya te llegó el link." 42,84/42,84 · tarjeta GRUPOS 45,46/"grupos" ~45,5. **Todos los globos en su cuadro.** El desfasaje está en la
  interfaz del celular de Q1i (M-n2).
- **Solución**: parte 2 + cierre 23,13-48,30 = 25,17 s (**52 %**). Interfaz en pantalla desde 24,63 (Q1 repite 1,5 s el cuadro 0): 23,7 s (49 %).
  Cumple ("la mitad o más") contando la parte 2; la interfaz ya no tarda 2,8 s como en r1.

## Estado de r1
### Sonido r1
| # | punto | estado |
|---|---|---|
| M1 | duración 50,4 s | **Resuelto en lo posible**: 48,32 s (recortes de aire + opciones a y b). Sigue arriba de ~45 s; aceptable con diálogo de 4 personajes y 52 % de solución. |
| M2 | "Ya sé." toma b | **Resuelto**: toma c, /ʃ/ audible, el STT en contexto oye "Ya sé" sin pista. |
| B1 | "muchoseran" | **No resuelto** (no se regeneró; STT "muchos serán"). Sigue BAJA: la burbuja lo dice. |
| B2 | "18.3 vegetarianos" | **Parcial**: valle 0,18 s bajo -45 dB (NOTAS dice ~0,25); el STT todavía lo junta. BAJA. |
| B3 | noti del link y tiza inaudibles | **Tiza resuelta** (último trazo después de la voz). **Noti**: ahora se oye, pero cae 1 s antes de que Raúl diga "Te mando el link." (M-n2). |
| B4 | "Después te confirmo." débil | Sin cambio; se oye bien en el mp4. OK. |
| B5 | "Ya sé." pisando | **Resuelto**: 0,37 s. |
| B6 | risa de Fabián en Q5c | No hecho (opcional). Sigue sin sonido 43,86-45,06 salvo vibración + pop. |

### Guion r1
| # | punto | estado |
|---|---|---|
| 1 | "Asado comprado: para 18" no cierra | **Resuelto**: "Asado: 7,5 kg · sobró 0 ✓" (38,6-40,0), cierra con el panel ("Asado a pedir: 7,5 kg") y con "sobraron 7,5 kg" de la parte 1. |
| 2 | Q4 parece una mesa de 30 | **Resuelto en el rótulo**: "30 cubiertos · 30 personas ✓ / Leandro 18 · grupo de 8 · grupo de 4" (callback del rojo "30 cubiertos / 18 personas"). La separación de las mesas en la imagen se lee poco a tamaño celular (las tres siguen en fila hacia el fondo); lo juzga arte, el rótulo ya lo explica. La 2.ª línea del rótulo mide ~26 px (BAJA de arte). |
| 3 | portada con la mesa llena | **Resuelto**: punta vacía con platos en el medio, los 18 arriba a la izquierda. |
| 4 | largo y solución tardía | **Resuelto en lo posible** (ver M1 y Solución). |
| 5 | "Ya sé." "siase" | **Resuelto** (ver M2). "Comentá GRUPOS" ok. |
| 6 | rótulo "2 grupos" antes de tiempo | **Resuelto el orden** (entra en 6,90, después de "Lleno, disculpá" 6,85), **pero ahora dura 0,33 s** (M-n1). |
| 7 | "Sábado, 0:40." | **Resuelto**: "Sábado, 23:50." (40,0-45,06). Coherente con fuentes.md. |
| 8 | "¿Y la seña?" sin respuesta | Sin cambio; se sostiene con "Seña: no". OK. |
| 9 | cierre 3,25 s | **No resuelto**: 45,06-48,30 = 3,24 s (BAJA). |
| 10 | `#findeaño` | Sin cambio (opcional). |

## Defectos nuevos

### Gravedad alta
Ninguno.

### Gravedad media
**M-n1 · 6,90-7,23 · el rótulo "Le dijo que no a 2 grupos (14 personas)" se ve 0,33 s (10 cuadros).** Entra en 6,90 y a los ~7,23 la cámara
deja el chat y cae el cajón; el rótulo se va con el chat. Son 8 palabras: no se leen en un tercio de segundo, y es una de las tres
"plata del dolor" (14 personas rechazadas). Viene de `T.rotNo = T.p2 + 0.95` con `T.cae = T.p2 + 1.0` (en r1 entraba antes y duraba más).
Sugerencia: que el rótulo quede ≥ 1,0 s; p. ej. `T.cae = T.rotNo + 0.9` (+0,85 s) o, sin sumar tiempo, mantener el rótulo encima del plano
del cajón hasta que entra "Asado para 30: 15 kg" (los dos juntos, uno arriba del otro, 7,3-8,15).

**M-n2 · 24,63-25,90 · en el celular de Q1i el link llega antes de que Raúl diga "Te mando el link."** Desde el primer cuadro del inserto (24,63)
el chat ya muestra el mensaje de Raúl "Te mando el link", y la tarjeta "Cena de grupo · Reservar" entra en 24,93 con la notificación (-35),
mientras Leandro todavía está diciendo "Somos treinta." (24,70-25,85). La voz de Raúl llega en 25,90, 1 s después de la noti. Con sonido se
oye: noti → "Somos treinta" → "Te mando el link", al revés de la lógica. Causa: `T.link = T.q1i + 0.3` quedó atado al corte cuando el corte
se adelantó (r1), y `T.v11` va después de v01a. Sugerencia: el chat arranca vacío (o solo con el globo de Leandro), y el mensaje
"Te mando el link" + la tarjeta + la noti entran con la voz: `T.link = T.v11 + 0.55` (después de "link"); `T.toque`/`T.pagada` ya cuelgan
de v11 y no se mueven.

### Gravedad baja
**B-n1 · 25,82-25,91 · Raúl contesta 0,08 s después de que Leandro termina "Somos treinta."** Cambio de personaje sin aire: suena pisado.
`T.v11 = T.v01a_b + LEN.v01a + 0.25` (+0,2 s; si se hace M-n2, se corre todo junto).
**B-n2 · 45,06-48,30 · cierre de 3,24 s** (8c: 2,5-3). Sigue de r1.
**B-n3 · 33,32 y 17,47 · "18.3 vegetarianos" / "muchos serán"** (B1-B2 de r1): se entienden con la burbuja y la pizarra; no regenerar solo por esto.
**B-n4 · 43,86-45,06 · Q5c: "Fabián se ríe" sin sonido** (opcional, B6 de r1).

## Cosas pedidas en esta ronda
- **Q1 nuevo ¿se entiende?** Sí. 23,13-24,63 el encuadre y el chip del cuadro 0 con el globo de Leandro; el corte al celular cae justo antes de
  "Somos" (24,63 vs 24,70), y arriba del inserto queda el globo "Leandro · Raúl, la cena de fin de año. Somos treinta." hasta 25,85; en 25,91
  cambia a "Raúl · Te mando el link." Se lee como "lo mismo de antes, ahora con el celular". Lo único que molesta es M-n2 (el link adelantado).
- **Rótulos nuevos**: "30 cubiertos · 30 personas ✓" (36,68-38,49) cuenta bien (18 + 8 + 4) y es callback del rojo de P4 ✓. "Asado: 7,5 kg ·
  sobró 0 ✓" (38,59-40,0) cierra con "Asado a pedir: 7,5 kg" y con "sobraron 7,5 kg" ✓. "Sábado, 23:50." (40,0-45,06) ✓, coherente con fuentes.md.
  Panel Q3 (33,9-36,48): "15 asado · 3 parrillada de verduras · Asado a pedir: 7,5 kg", "Lugares libres el sábado: 12", "30 lugares vendidos" ✓.
  Seña $ 9.000 (20 % de $ 45.000) y "$ 1.500 por persona" ✓. Ortografía ok.
- **SFX en acciones visibles**: chips (tic), whooshes de cámara, tiza P1d y Q2b, pops de rótulos, cajón (madera -34), campanitas, contador,
  stinger, toque + "cero" de "Seña paga", vibración + tic de cada confirmación, aviso/ding/pops de Q3, pinza Q4b, toque de Raúl, vibración + pop
  del aviso 2027, pop de GRUPOS: todos presentes y atados a `T`. Fuera de lugar solo la noti del link (M-n2). Sin sonido: la risa de Fabián (B-n4).
- **Escenas de más de 3 s**: P1 3,54 (cambia la burbuja a 2,6), Q1i 3,77 (cambia algo cada 0,3-1 s), C 3,24. Nada queda quieto más de ~2,5 s.
- **Guion y datos**: fuentes.md sigue al día (sin datos externos salvo los 500 g/persona, con dos fuentes); nada de agente de IA ni "bot";
  sin marcas; voseo y plural correctos; GRUPOS en pantalla, en la voz y en la línea 1 de `descripcion.txt`, con la línea de videollamada antes de
  los hashtags. Cierre con callback ("Después te confirmo" → "Ya te llegó el link") ✓.

## Portada: la `chica`
**Quedarse con "Reservaron 30. Vinieron 18."** El punto 7 pide `chica` = "el contexto en 2-4 palabras" y los ejemplos son de hora/día, pero
entre los cuatro que pasaron las 2.000 vistas también está "Vive enfrente." (contexto que no es hora). Acá el `grande` "¿Hacés precio?" solo
no dice nada del dolor (es un regateo cualquiera); con "Sábado, 21:30." el dueño no sabe por qué duele. "Reservaron 30. Vinieron 18." son 4
palabras, pone el dolor y la plata implícita, y se apoya en la imagen (las sillas vacías con platos en el medio): el que tiene parrilla lo
entiende en un vistazo y el "¿Hacés precio?" se vuelve el chiste. Único reparo menor: la `chica` sale casi tan grande como el `grande` y le
compite; si se puede, achicarla un poco. Todo entre y 285 y 1635; sello PARRILLAS verde, navy, sin texto del video asomando.
