# contable-quien-presento · revisión de sonido y ritmo · ronda 1 (revisor independiente, 03-12)

**Qué se midió.** El render final todavía estaba en curso (36 %, cuadro 290/1448) al cerrar esta revisión, así que se midió
`assets/audio/mezcla.wav` (la misma que lleva el index) y se simuló la cadena de `paso10.sh` (ganancia lineal de +0,06 dB y
AAC 192k). Los stems salen de `MEDIR=1 node gen.mjs` corrido en una COPIA en el scratchpad; la `mezcla.wav` de la copia
es idéntica byte a byte a la del repo, así que los stems corresponden a la mezcla entregada. No se tocó nada del repo
salvo este archivo. Ventanas de 0,5 s con ebur128 (momentánea de 400 ms) con la ganancia final aplicada; STT de Google
(es-UY) **sin pistas de frases** sobre cada toma y sobre tramos de la mezcla.

## Números globales
| medida | valor | vara | ok |
|---|---|---|---|
| Integrado (mezcla.wav) | -14,0 LUFS (loudnorm lee -14,06) | -14 | sí |
| Pico de muestra / true peak | -4,7 dBFS / -4,7 dBTP (AAC simulado: -4,6) | ≤ -1,5 | sí |
| Clipping | 0 muestras | 0 | sí |
| Voz contra resto, peor tramo con habla (pareado en el pico de la voz) | +10,8 LU | ≥ 6 | sí |
| Voz contra resto, peor tramo (máx. contra máx.) en tramos con habla franca (voz > -20) | +9,8 LU (44,0 s) | ≥ 6 | sí |
| Resto en tramos sin voz | máx. -30,0 LUFS (19,5 s) | ≤ -31 | **no, por 1 LU** |
| LRA | 9,5 LU | - | - |
| Duración | 48,27 s | ~45 s con diálogos | **no** |
| Parte 2 + cierre | 23,99 s = 49,7 % | ≥ 50 % | **no, por poco** |
| Tarjeta de cierre (s10-palabra) | 44,87-48,37 = 3,4 s (plano C 3,64 s) | 2,5-3 s | **no** |
| Pausa antes de "Depende de quién lo abra." | 0,86 s de voz en silencio (10,27 → 11,13) | 0,8 | sí |
| Pausa antes de "El otro." | 1,04 s desde el fin de Fernández (19,12 → 20,16); 0,30 s en el primer plano (P5c 19,84) | 0,6 | sí |

Sincro voz / T (silencedetect del stem de voz contra `tiempos3d.js`): todas las líneas arrancan entre 0,01 y 0,08 s después
de su T (f1 0,18 · a1 3,02 · l1 5,14 · b1 6,54 · a2 8,26 · l2 11,13 · a3 13,52 · f2 16,66 · a4 20,16 · nar 21,72 · l3 28,35 ·
f1b 32,74 · a6 35,45 · f3 38,06 · a7 39,33 · f4 41,34 · l4 42,65 · a8 44,77). Las burbujas entran 0,04-0,06 s antes de su
voz: bien. Sonoridad por línea pareja (-13,0 a -14,4 LUFS), salvo f4 -15,6 y l4 -15,8.

## Lo que oye el STT (sin pistas)
- 0-8 s: "Adriana lo mío no vencía el 18 / lo de Fernández lo presentaste vos / Yo pensé que vos / Yo pensé que vos" ✓
- 10,8 s: **"depende de quién lo habrá"** (2.ª alternativa "lo abra") · 13,2: "Fernández el recargo lo pagamos nosotros" ✓ ·
  16,3: "Gracias Adriana y lo del bps" ✓ · 19,6: "el otro" ✓ · 21,5: "un sistema de vencimientos más tarde" ✓ · 27,9: "mío" ✓ ·
  32,5: "Adriana lo mío no vencía el 18" ✓ · 35,2: "presentado el 15 te mando el comprobante Belén el 16" ✓ · 37,8: "y lo del bps" ✓ ·
  41,0: **"y que me lo presento"** (2.ª alternativa "Y quién me lo presento") · 42,3: **"yo Lucas"** ✓ · 44,4: "Comenta vencimientos
  y te mando cómo funciona para tu estudio" ✓ (el STT no marca acentos).
- **"Yo. Lucas." SÍ tiene el "Yo."**: en `l4.wav` hay un golpe de voz de 0,08 a 0,30 s (pico -7 dBFS de RMS en 50 ms), 0,29 s de
  silencio y "Lucas" de 0,62 a 1,10. El STT no lo oía porque la toma arranca justo en la palabra; con 0,3 s de aire delante, o
  sobre la mezcla (42,3 s), oye "yo Lucas". En la mezcla el "Yo." suena en 42,73-42,95 con el resto en -35,5: audible.

## Defectos (segundo · gravedad · qué)

1. **10,98-12,34 s · MEDIA · "Depende de quién lo abra." puede sonar "lo habrá".** Es EL remate de la parte 1. El STT oye "habrá"
   como primera hipótesis en la toma usada (06-b), en la mezcla y en 6 de las 9 tomas generadas; "abra" sale segunda. Si
   Sadaltager acentuó la última sílaba, el chiste se pierde (y la burbuja dice "abra"). Nadie lo escuchó (NOTAS: "sin
   escuchar"). Hay que escucharlo; si suena "habrá", regenerar solo esa frase con otra redacción que fuerce la llana ("Depende
   de quién lo abre." / "Depende de quién abra la planilla.") y cambiar la burbuja a juego.
2. **41,31-42,44 s · MEDIA · "¿Y quién me lo presentó?" puede sonar "¿Y qué me lo presento?".** Con el filtro de teléfono el STT
   oye "y que me lo presento" (2.ª alternativa "Y quién…"), igual que en dos de las tres tomas crudas (16-a y 16-b); solo la
   16-c sin filtro dio "quién". Es el pie del remate final ("Yo. Lucas."): sin "quién" la respuesta no cierra. Escuchar; si
   se pierde, bajar el filtro de teléfono en esa línea (menos pasaaltos/softclip) o regenerar con "¿Y quién me lo presentó?"
   más lento. Además f4 (-15,6) y l4 (-15,8) quedan ~2 LU por debajo del resto de las líneas: subirlas 1,5-2 dB.
3. **44,87-48,37 s · MEDIA · tarjeta de cierre de 3,4 s y plano de cierre de 3,64 s** (8c: 2,5-3 s). La voz de a8 dura 3,34 s, así
   que la tarjeta no se puede acortar sin acortar la línea: acelerar a8 (atempo 1,12 → ~1,2) o arrancar la tarjeta en
   "VENCIMIENTOS" (45,1) y cortar el reel 0,2 s después de "estudio" (48,05).
4. **Todo el reel · MEDIA · 48,27 s y parte 2 + cierre = 49,7 %.** CLAUDE.md: con diálogos "hasta ~45 s", y la solución "la mitad
   del reel o más". Hoy no llega a la mitad por 0,15 s y se pasa del techo por ~3 s. Lo más barato: recortar aire de la parte 1
   (p. ej. P1b 2,75-3,0 y el tramo 4,94-5,14 entre "vos?" y "Yo pensé", P3 7,52-8,26 = 0,73 s sin voz mientras gira el monitor,
   P5f 20,80-21,64 = 0,84 s después de "El otro.") sin tocar las dos pausas de remate. Con 1-1,5 s menos en la parte 1 se cumple
   el 50 % holgado.
5. **19,40-19,80 s · BAJA-MEDIA · el tramo sin voz antes de "El otro." llega a -30,0 LUFS** (techo -31): el click de la celda "EL
   OTRO" (19,39) + el whoosh (19,15) + la música, que recién empieza a bajar en 19,54 (duck de 0,4 s de rampa). Es justo la pausa
   que tiene que quedar en seco ("nada encima de El otro."). Bajar el click 2 dB y adelantar el duck de la música al fin de f2
   (19,12), para que la pausa sea silencio de verdad.
6. **24,28-28,32 y 28,74-32,71 s · MEDIA (ritmo) · 8 s de la parte 2 casi sin voz y con la cama "duckeada" en el silencio.** Q1 quedó
   sin la línea de Adriana (a5) y Q2-Q3 solo tienen "Mío." (0,4 s). La música baja un 60 % justo donde NO hay voz (duck
   [P2+0,3 → l3-0,1] y [fin l3+0,1 → f1b]): el resto queda en -33/-37 LUFS momentáneos contra un programa de -14, o sea un
   pozo de energía de ~20 dB en el corazón de la solución (en el celular se va a sentir como que se cortó el audio). Hay SFX
   (clicks, ticks, vibra, ding), pero muy bajos (-45/-49). Sugerencias: no duckear la cama donde no hay voz (que vuelva a -37 o
   un poco más), y/o reponer a5 ("Fernández: Lucas. El BPS: Belén.", con CON_A5=1) si el largo lo permite (choca con el
   defecto 4: entonces recortar parte 1 primero). OJO: si alguien corre el paso 10 de CLAUDE.md (loudnorm dinámico) en lugar de
   `paso10.sh`, este pozo se "levanta" y los SFX de 26,0-31,5 s pasan a -27,9/-30,4 LUFS (por encima del techo -31): usar
   `paso10.sh` (ganancia lineal), como está.
7. **32,51-40,00 s · MEDIA (ritmo) · Q4 es un solo plano de 7,5 s** con la cámara de P1 casi quieta (push de ~15 cm). Cambian las
   burbujas y entra el comprobante, pero el encuadre es el mismo 7,5 s seguidos, y entre 32,71 y 35,42 (2,7 s) solo está la
   burbuja de Fernández (la misma línea que ya se oyó en el segundo 0). El callback está bien, pero conviene cortar o mover
   cámara en "Presentado el quince" (35,42) o en el comprobante (36,42), p. ej. un inserto del monitor o un push-in a Adriana.
   Igual P4 + P5 (13,37-19,19, 5,8 s) son una sola trayectoria de CAM_P4; tiene el chip rojo y dos burbujas, aceptable, pero al
   límite.
8. **39,90-40,96 s · MEDIA (sincro de burbuja) · "El dieciséis." lo dice Adriana pero la burbuja está en Belén.** El corte a Q4b
   (40,00) cae en la pausa interna de a7 (39,90-40,09) y en Q4b se llama `hablar(GL.a7, belen, …)`: la burbuja "Belén. El
   dieciséis." aparece con la cola apuntando a Belén mientras se oye la voz de Adriana decir "El dieciséis." Mover el corte a
   Q4b después del fin de a7 (40,99) o dejar la burbuja en Adriana / sin cola en Q4b.
9. **21,62-21,70 s · BAJA · la música no "se corta seca" en el stinger.** La cama de la parte 1 termina en 21,62 y otra cama de
   pizzicato arranca en 21,64 (fade-in 0,15, sólo 3 dB más baja) debajo del cartel: el corte seco que pide 8d queda tapado y se
   oye como música continua con un golpe encima. Dejar 0,3-0,5 s de nada (o solo el stinger) antes de la cama del cartel.
10. **0,00-0,55 s · BAJA · el ring del teléfono es casi inaudible** (cola de 0,4 s a -42 con pasaaltos 300 Hz, y Fernández ya habla
    en 0,18). Sin sonido no importa; con sonido, el "ring" que explica que es una llamada se pierde. Subirlo 4-5 dB o dejar
    0,15 s más de cola antes de la voz. En Q4 (32,51) el ring está a -46: aún menos.
11. **42,64-43,82 s · BAJA · "Yo. Lucas."**: se oye (ver arriba), pero el "Yo." arranca a los 0,08 s de la toma: si el recorte de
    silencios se comió el ataque, puede sonar "'o". Escuchar; si hace falta, re-recortar la toma 17-b con 0,05 s más de cabeza.
12. **44,75 s · BAJA · "Comentá" vs "Comenta"**: el STT no distingue el acento; la palabra de la acción tiene que sonar aguda. Escuchar.
13. **Varios · BAJA · SFX duplicados**: `whoosh.mp3` y `whoosh-short.mp3` pesan lo mismo (18 390 B) y `click.mp3` = `click-soft.mp3`
    (11 702 B): el "whoosh grande" del cartel y los whooshes cortos de cámara son el mismo sonido, y el click del mouse en Q1 es el
    mismo que la selección de celda. No es un error, pero el cartel pide un whoosh con más cuerpo (`whoosh-cinematic.mp3` existe).

## SFX contra acciones visibles (según gen.mjs y los T)
Cubiertas: ring (0 y 32,51) · golpe del rubro (0,25) · teclado de fondo P1 · mano que tapa el tubo (tela 2,80) · sillas que giran
(2,83, 4,98, 6,15, 10,38, 21,09) · burbujas (pop, el segundo más agudo) · monitor que gira (whoosh + 2 plásticos 7,78-8,18) ·
selección de celda "YO" (8,63) y "EL OTRO" (19,39) · chip rojo de la multa (glitch 16,16) · rótulos (pop en 12,50, 26,39, 28,02,
31,26, 43,85) · stinger + whoosh + pop por palabra del cartel · asignaciones (click + tick ×3, "cero" en 26,32) · vibra +
notificación (27,44) · Empezar (tecla + click 28,99) · Presentado ✓ (ding 29,61) · panel (8 ticks + cero 31,91) · comprobante
(whoosh + pop 36,42) · Enviado ✓ (notificación 37,80) · puño de Belén (tela 40,05) · fila "Presentado por: Lucas" (pop 41,29) ·
mano de Lucas (tela 42,44) · cuelga el tubo (plástico + metal 45,15) · tarjeta y línea chica (pops). Todos son de `assets/sfx`
(CC0 acreditados en fuentes.md); ninguno sintetizado.
Sin sonido: no encontré acciones visibles sin SFX en lo que describen el plan y tres.js (el parpadeo y el masaje de sien no lo
necesitan). Lo flojo es el NIVEL, no la falta (ver 6 y 10).

## Subtítulos / burbujas
El reel no tiene karaoke: el texto va en burbujas 3D (`crearGlobo`) con la palabra clave entre corchetes (recuadro verde).
Textos de las burbujas = guion = lo que se oye, con las salvedades 1, 2 y 8. El color/gris de las burbujas lo tiene que mirar el
director de arte sobre el MP4. Las burbujas de dos tiempos (a6: "Presentado el quince." → "+ Te mando el comprobante." en 36,47)
caen en la pausa interna de la voz: bien.

## Pendiente
Medir el MP4 final cuando termine el render (cadena esperada idéntica a la simulada: -14,0 LUFS, pico ≈ -4,6 dBFS) y confirmar
que se usó `paso10.sh` y no el loudnorm dinámico.
