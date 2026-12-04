# corralon-cuenta · revisión de sonido y ritmo · ronda 1 (revisor independiente)

Medido sobre `assets/audio/mezcla.wav` (13:03; la regeneró `node gen.mjs` a las 13:08 y es idéntica byte a byte),
`stem-voz.wav` / `stem-resto.wav` (13:03, de la misma versión de gen.mjs) y `assets/tiempos3d.js`. El render final
(`renders/corralon-cuenta-final.mp4`) NO existía al cerrar esta revisión (la captura iba por el cuadro 93 de 1466, unos
45 min por delante): en su lugar simulé el paso 10 (`paso10.sh`: loudnorm en dos pasadas, lineal, + AAC 192k) sobre
mezcla.wav. **Hay que volver a medir sobre el MP4 cuando termine** (`python3 medir-sfx.py renders/corralon-cuenta-final.mp4
assets/audio/stem-voz.wav` y ebur128).

## Números

| medida | mezcla.wav | paso 10 simulado | vara |
|---|---|---|---|
| integrado | -14,1 LUFS | -14,0 LUFS | -14 |
| true peak | -3,0 dBFS | -3,0 dBFS | ≤ -1,5 |
| LRA | 6,1 LU | 6,1 LU | |
| clipping | no (52 muestras topan en el techo del limitador, -3,4 dBFS) | no | |
| voz − resto (tramos de 0,5 s, ventanas pareadas) | mediana +24,8 LU, mínimo +11,1 LU | | ≥ 6 |
| tramos sin voz, máximo | -32,1 LUFS (29,0 s) | -32,0 LUFS | ≤ -31 |

Todo dentro de la vara. Ojo: con loudnorm de UNA pasada (el comando del paso 10 de CLAUDE.md) los huecos sin voz suben
a -29,7 (6,0 s), -29,9 (30,0 s) y -30,3 (30,5 s): hay que usar `paso10.sh` (dos pasadas, lineal), no el comando literal.

STT (`herramientas/tiempos.mjs`) por archivo: todo coincide con el guion salvo `g2` ("peón"; el "Tu" existe: es una
sílaba de 0,10 s a 0,02-0,12, el STT lo oye en bucle), `g10` ("firma acá") y `m13` ("Ese es Pepe", sin el "¡Ah!").
STT sobre el stem de voz entero (en contexto): oye "que lo descuento" (10,4 s), "se marca" en el primer "Firmá acá."
(18,0 s), "pecas" en el segundo (27,8 s), "Bueno yo" (39,5 s) y no oye "Firmó" (7,1 s). SFX: todos reales y con
crédito; ninguno sintetizado (pizzicato-lleno es el pizzicato real con eco de ffmpeg, anotado).

## Defectos

1. **Alta · 10,12 s · la burbuja del remate "Te lo descuento." aparece 0,30 s ANTES de la voz.** `g6.wav` arranca con
   0,26 s de aire (silencedetect -38 dB: 0-0,264); el globo, su pop y el k-tono salen en T.g6 - 0,04 = 10,12 y la
   palabra suena en 10,42. Es EL remate: el que mira lee el chiste antes de oírlo. Recortar el aire de g6 en
   `procesar.sh` (`tal ... g6 "atrim=start=0.22,asetpts=PTS-STARTPTS"` o `silenceremove` a -38 dB) y volver a correr
   gen.mjs; de paso la pausa queda en ~0,95 s (ver 4).

2. **Media-alta · 18,03 s y 27,78 s · "Firmá acá." (g10) no se entiende.** Cinco tomas, cinco errores del STT
   ("fimaca", "firma k", "sirve k", "firma k" y la elegida "firma acá"); en contexto oye "se marca" (18,0) y "pecas"
   (27,8). Es la línea del remate del remate (Gustavo le pasa el cuaderno a Pepe por reflejo) y su eco en la parte 2.
   La burbuja lo salva sin sonido, pero con sonido suena a otra cosa. Retomar con más tomas y otra indicación de tono
   ("seco, articulando, dos palabras separadas: Firmá. Acá.") y elegir la que el STT oiga "firmá acá" sola Y en el stem.

3. **Media · 10,0-11,1 s, 40,0-41,4 s, 31,0 s, 35,5-35,8 s, 45,5-46,0 s · el limitador final aplasta los picos de
   voz 5-8 dB.** Reconstruí la mezcla antes del `alimiter=limit=0.675` (stems + bus + ganancia 1,8 dB): pico de
   +1,7 dBTP; reducción estimada de 7,6 dB en 10,43 ("Te lo DEScuento"), 8,1 dB en 40,25 ("Pago yo") y 8,0 dB en
   41,31 ("¿Algo..."), 6 dB en 31,45, 35,79 y 45,72; 70 de los 98 tramos de 0,5 s pasan por el limitador. Con
   ataque de 1 ms eso puede sonar a consonante rota justo en el remate. Escuchar 10,3-11,2 y 39,9-41,5; si se nota:
   un limitador o compresor rápido POR VOZ en `mezcla()` (p. ej. `alimiter=limit=0.5:attack=3` después del
   acompressor de `o.voz`), o subir el techo a `limit=0.84` (-1,5 dBFS, que es lo que pide la vara) en vez de 0,675.

4. **Media · 9,23-10,42 s · la pausa antes de "Te lo descuento." dura 1,19 s de voz muda** (m5 termina 9,23; P3p
   9,33-9,98 = 0,65; después 0,44 s de P4 con Gustavo callado antes de hablar, por el aire de g6). La pausa existe y
   está bien puesta, pero larga: con el arreglo 1 queda en ~0,95 s, que es lo justo. No alargar P3p.

5. **Media · 8,5-9,35 s · "la música se corta seca" en la pausa casi no se oye.** Bajo la voz la cama está a ~-30
   LUFS momentáneos contra la voz a -6/-10 (18-24 LU por debajo); al cortarse en 9,35 el resto baja de -30 a -35:
   5 dB, imperceptible en un celular. El recurso cómico se pierde. Subir la cama bajo m5 (8,1-9,3) unos 6-8 dB (sigue
   ≥ 12 LU bajo la voz; p. ej. sacarle el duck a esa línea o `extra: 6` en ese tramo) para que el corte a silencio
   + camión se note.

6. **Media · 48,87 s de duración (CLAUDE.md: con diálogos hasta ~45 s).** Recortes que no tocan los remates:
   - g6 sin aire (punto 1): -0,2 s.
   - P2 (montaje): círculos cada 0,3 s en vez de 0,4 y T.p3 = p2 + 1,9: -0,3 s.
   - P5: T.p7 = p5 + 0,35 (Pepe entra hablando): -0,2 s.
   - Q1: T.p7b = P2 + 0,2 (arranca con el iris todavía abriéndose): -0,2 s.
   - Q2: 2,97 s sin ninguna voz (28,48 → 31,45, el hueco más largo de la parte 2): T.q2 = registrado + 0,4 (-0,22),
     Q2c de 1,25 a 0,85 s (-0,4), T.m13 = q2m + 0,15 (-0,15).
   - Q3: t14 con atempo 1,14 en vez de 1,08 (-0,15); T.q3c = pide + 0,15 (-0,15); Q3c de 1,22 a 0,95 (-0,27).
   - Q4: entre "¿Algo para descontar?" (termina 42,19) y "Nada." (43,87) hay 1,67 s de estado de cuenta: la respuesta
     llega tarde y se enfría el callback. Q4c de 1,45 a 1,0 s con Pagar/Pagado adelantados: -0,45 s.
   Total ≈ -2,7 s → ~46,2 s. Para bajar de 45 hay que sacar un beat: el menos dañino es "Bueno. Pago yo." + billetera
   (39,30-41,03, -1,7 s; Q3 cierra en "No autorizado" del celular, que ya es el remate visual de Tito). No tocar
   "¿Nombre?" / "Pepe." (es el eco del "Pepe." de P5p) ni la pausa del "…" (17,31-18,09, 0,78 s: está justa).

7. **Baja-media · 41,03 s · corte a Q4 + chip "Fin de mes, 18:00." sin ningún sonido.** Es el único corte de lugar/
   tiempo sin SFX (Q2c tiene la vibración, Q3 el golpe de codos, el chip de Q1 el whoosh). Agregar
   `whoosh(T.q4 - 0.05, -46)` y un pop chico al chip (`pop(T.q4 + 0.02, -44)`).

8. **Baja · 15,71 s · "¿Y vos quién sos?" pisa el final de Pepe (hueco de 0,13 s).** El guion pide "Mónica se frena en
   seco y se da vuelta" antes de hablar; sin un beat el doble take no se siente. Si se recupera tiempo con el punto 6,
   T.m8 = fin(p7) + 0,35 y un `paso` seco (frenada) en fin(p7) + 0,05.

9. **Baja · 10,42 s · "Te" débil.** g6 en contexto se oye "que lo descuento"; sola, "Te lo descuento" (es la única de
   las tres tomas que lo da). Escuchar; si se confunde, retomar junto con g10.

10. **Baja · 31,42 s · CORTE de m13 a 0,98 s.** La segunda mitad ("Ese es Pepe.") arranca en 1,05 s del archivo: el
    globo entero entra 0,07 s antes, bien. Pero el "¡Ah!" dura ~0,9 s (0,02-0,93) y el STT no lo oye ni aislado
    ("a s"): verificar a oído que suene "¡Ah!" y no "Ah, es…"; si no, el globo "¡Ah!" miente durante 1 s.

11. **Baja · 48,66 s · "corralón" termina cortado en seco.** La toma 19-gustavo-a de Gemini ya termina a -27/-34 dB (no
    hay cola) y g19 no tiene silencio final (cola 0,00 s). En la mezcla solo tiene el `fin: 0.04`. Subir el fundido a
    0,10 s (`voz("g19", T.g19, -1, { fin: 0.1 })`) o elegir la toma b (3,17 s, oyó "corralón").

12. **Baja · 45,58-48,87 s · cierre de 3,29 s** (tarjeta "Comentá CUENTA" desde 45,86: 3,0 s). En el límite de la vara
    (2,5-3 s); con DUR = fin de g19 + 0,2 queda bien, no alargar.

13. **Baja · `assets/sfx/zumbido-largo.wav` (0-19,95 s y 22,09-48,87 s, -47/-48) sin origen claro.** Otros reels
    (gym-cupo, inmobiliaria-disponible) lo reemplazaron por `zumbido.wav` ("Climate Control Low Hum", gchase,
    Freesound, CC0) porque no tenía origen anotado. Reemplazarlo igual acá o anotar el crédito en fuentes.md.

## Lo que está bien (no tocar)
- Una pop por burbuja y por mitad de línea en dos tiempos; whoosh en los cortes de cámara; tic + birome por renglón en
  P2; tachón con tiza; carpeta; carretilla real (BigSoundBank CC0) en P5, Q1, Q2m y Q4m; obturador en 28,81 con el
  flash en 28,83; ding en "encontrado", "registrado", OK y Pagado; vibración + notificación en los dos avisos al
  celular; stinger + 3 pops en el cartel; pop en CUENTA y en la línea chica.
- Las demás líneas en dos tiempos (m1 0,8 / p7 0,75 / t14 1,48 / t16 0,78 / m18 0,6) cortan en el hueco real de la voz.
- Ninguna burbuja queda en pantalla con otra voz ni se corta antes de que termine su línea (los planos cambian
  siempre después del final de cada voz).
- La pausa muda del "…" (P5p→P6, 0,78 s) tiene el largo justo.
