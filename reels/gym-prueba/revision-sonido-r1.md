# gym-prueba · revisión de sonido y ritmo · ronda 1 (revisor independiente)

Medido sobre `renders/gym-prueba-final.mp4` (45,37 s video / 45,33 s audio, AAC 48 kHz estéreo 194 kbps). El audio del MP4
es `assets/audio/mezcla.wav` +0,1 dB (curvas momentáneas pareadas: mediana +0,1, rango -0,8 / +0,2), así que los stems de
`assets/audio/` valen para medir. Transcripción con Speech-to-Text (es-UY y es-AR, **sin pistas de frase**, 3 alternativas)
de cada `assets/voice/*.wav` sola y de cada tramo del MP4. Cuadros del MP4 cada 0,5 s y en los puntos dudosos. No se
regeneró nada del proyecto; intermedios en el scratchpad.

## Mediciones

| Qué | Resultado | Vara |
|---|---|---|
| Integrado del MP4 | **-13,9 LUFS**, LRA 7,1 | -14 ✓ |
| True peak del MP4 | **-2,5 dBTP** (sample peak -2,46 dBFS) | ≤ -1,5 ✓ |
| Clipping en el MP4 / mezcla | ninguno (flat factor 0, 1 muestra en el pico) | ✓ |
| Clipping en las tomas Gemini elegidas | **01-mauro-e** (m1): 17 muestras ≥ 0,998 FS, flat factor 3,2 · **13-flor-a** (f13): 18 muestras, flat factor 7,2. Las otras 13 tomas, limpias | ver 2 y 3 |
| Voz contra música + SFX (medir.py, ventanas pareadas de 0,5 s) | mediana +24,2 LU, mínimo **+6,0 a los 7,0-7,5 s** | ≥ 6 ✓ |
| Voz contra resto cuadro a cuadro (ventanas de 400 ms con voz > -22 LUFS = habla) | mínimo **+10,4 LU** (18,2 s, narrador sobre whoosh + stinger + pizzicato), luego +10,8 (10,0 s y 4,8 s) | ✓ |
| Tramos sin voz en el MP4 (medir-sfx.py) | máximo **-30,9 LUFS a los 23,5 s**; siguientes -31,2 (29,0 y 34,0 s) | ≤ -31 ✗ por 0,1 (ver 9) |
| Nivel por línea en el MP4 (integrado del tramo) | de -11,9 (m7) a -14,3 (m1); todas dentro de 2,4 LU | ✓ |
| Duración | 45,33 s; parte 2 + cierre 20,74-45,33 = 24,6 s = 54 % | ~45 s con diálogos (al límite) |

**Dónde está el +6,0:** tramo 7,0-7,5 s, cuadro 7,1 s: es la **cola** de "¡Me mató! Me encantó." (f4 termina a 6,82; la voz
ahí está a -29,2 LUFS momentáneo) contra el papel y la birome de P3 (-35,2). No hay habla en ese tramo: es un artefacto de
borde del criterio, no un problema audible. Con habla de verdad el mínimo es +10,4 LU. Los siguientes tramos bajos: +9,0
(39,0 s, cola de "…el de enfrente." contra el roce de ropa del saludo) y +9,8 (44,4 s, arranque de "Prueba." contra las
teclas y el whoosh de enviar).

## STT (sin pistas) · qué se oye

| Línea | En el reel | Sola | En la mezcla |
|---|---|---|---|
| m1 "Flor… ¿o Flavia?" | 0,25 | "flor o **flauta**" (0,86) / "flor o flor ya" / "flor o Flash" | "flor **cofradía**" |
| m1, solo el tramo 0,85-1,8 s | | "**Flavia**" (0,65) / "splavia" / "a Flavia" | |
| g2 "Gomería, buenas." | 2,34 | "gomería buenas" (0,78) | "gomería buena" |
| m3 "Perdón." | 3,72 | "perdón" (0,97) | "perdón" |
| f4 "¡Me mató! Me encantó." | 4,72 y 21,04 | "me **mato** Me encantó" / 2.ª "me mató" | igual |
| m5 "¿Esa no es Flor?" | 9,91 | "Esa no es flor" (0,82) / "pisano xplor" (0,86) | 6,5 s seguidos: "**pisano xplor**"; recortada: "Esa no es flor" |
| g6 "Se anotó enfrente. Le escribieron al otro día." | 11,11 | exacto (0,84) | exacto |
| m7 "Pero la clase se la di yo." | 13,98 | exacto (0,94) | exacto |
| g8 "Y la botella." | 16,09 | "y la botella" (0,96) | "y la botella" (0,97) |
| narrador "Dos semanas antes, enfrente." | 18,02 | "dos semanas antes en frente" | igual |
| f10 "Ah, mirá. Se acordaron." | 25,33 | "Amira se acordaron" / "Ah mira se acordaron" | igual |
| v11 "¿Pilar? Soy Vera, del estudio." | 30,18 | exacto (0,72) / "Pilar Rivera del estudio" | exacto |
| v12 "Linda botella." | 36,33 | "linda botella" (0,80) / "linda Botija" (0,89) | "linda botella" |
| f13 "Me la regaló el de enfrente." | 37,41 | exacto (0,96) | exacto |
| v14 "Comentá PRUEBA y te mando…" | 40,27 | "Comenta prueba y te mando cómo funciona para tu gimnasio" | igual |
| m15 "Prueba." | 44,36 | "prueba" (0,95) | "prueba" |

g8 y m7, que el constructor marcó como dudosas, se entienden bien (0,94-0,97). Las dudosas de verdad son m1 y, en
contexto, m5.

## Defectos (segundo exacto · gravedad)

1. **MEDIA · 1,12-2,22 s · "¿o Flavia?" se dice sin burbuja.** La burbuja de m1 solo existe en el plano P1 (`tres.js`,
   `if (pa === "P1") etapas("m1", …)`). "¿o" arranca a ~1,24 y "Flavia" termina a ~2,0, todo dentro de P1i (el inserto
   del renglón). En pantalla queda "Flor…" hasta 1,12 y después nada (cuadros 1,3 / 1,6 / 2,0 s). Sin sonido, la
   premisa del chiste (no sabe cómo se llama) se pierde, y con sonido la palabra es la dudosa (punto 2). Sugerencia:
   mostrar la burbuja completa "Flor… ¿o [Flavia?]" también en P1i (sin cola, como f4 en P2i, o arriba del inserto).
2. **MEDIA · 1,24-2,0 s · "Flavia" se oye "flauta" en contexto.** Sola (solo ese tramo) el STT la oye "Flavia" (0,65),
   pero la frase entera da "flor o flauta" y en la mezcla "flor cofradía": la "v" y la "i" son flojas y la frase se
   presta a la lectura "flauta". Además la toma **01-mauro-e viene recortada de Gemini**: muestras a 0 dBFS en 0,45 s
   ("Flor") y 1,54-1,59 s del reel (justo en "Flavia"). Hay que ESCUCHARLA; si suena "flauta" o con chasquido, retomar
   (tono "FLA-via" bien separado) o probar 01-mauro-c/d/f, que no tienen clipping. Con el punto 1 resuelto, el texto en
   pantalla igual desambigua.
3. **MEDIA · 37,87-37,89 s · "Me la regaló…" (f13) viene recortada de Gemini.** `partes/tomas/13-flor-a.wav`: 18
   muestras a 0 dBFS seguidas (flat factor 7,2) a 0,46-0,48 s de la toma, en "rega-**ló**". El limitador de
   procesar.sh baja el nivel pero el recorte ya está en la forma de onda. Es el remate del remate. Escuchar; si se oye
   áspero, usar **13-flor-b** (1,39 s) o **13-flor-c** (1,42 s): las dos sin clipping y el STT las oye exactas
   ("me la regaló el de enfrente", 0,93 / 0,95). Duran 0,04-0,07 s más: no mueve nada que importe.
4. **MEDIA · 40,15-43,76 s · cierre largo y quieto.** C (Vera a cámara) dura 3,61 s, y la tarjeta "Comentá PRUEBA"
   queda fija de 40,59 a 43,76 = **3,17 s** sin otro cambio en pantalla que la boca (cuadros 40,5-43,5). Después C2
   (Mauro, "Prueba.") 1,57 s: cierre total 5,18 s. Vara: tarjeta de cierre 2,5-3 s y nada de más de 3 s sin cambio.
   La línea v14 sola dura 3,37 s (ya con atempo 1,08), así que el plano no baja de ~3,4 s; sugerencia: un cambio a
   mitad del plano (push-in corto a Vera, o el recuadro PRUEBA que pulsa con un pop cuando dice "gimnasio" a ~42,9 s) y
   arrancar C2 solapado con el final de "gimnasio" (−0,15 s) para que la tarjeta no pase 3 s.
5. **BAJA · 9,91-11,0 s · "¿Esa no es Flor?" (m5) en contexto se oye "pisano xplor".** Sola y recortada a la frase, el
   STT da "Esa no es flor" (0,81-0,82), pero sus alternativas con más confianza son "pisano xplor" (0,86) y "Isa no es
   flor" (0,84): el "Esa no es" sale pegado. Escuchar; la burbuja "¿Esa no es [Flor?]" está en tiempo y lo cubre.
6. **BAJA · 22,38-23,14 s · "Me encantó." (f4 repetido, Q1) sigue sonando sin burbuja.** La burbuja completa aparece a
   22,13 y se va con el corte a Q1i a 22,38 (0,25 s en pantalla); la voz sigue hasta ~23,1. En P2/P2i sí se mantiene
   (`if (pa === "P2i" && t < T.f4 + LEN.f4 + 0.1)`); en Q1i no. Como es el mismo audio que ya se leyó en P2, es menor;
   sugerencia: lo mismo que en P2i (la burbuja arriba del inserto hasta el fin de f4b) o correr Q1i a ~23,15.
7. **BAJA · 0-2,34 s · el llamado no suena a llamado.** Mauro tiene el celular en la oreja desde el cuadro 0 y el que
   atiende es la gomería (2,34), pero antes no hay tono de llamada: solo ventilador y la música apagada; el click de
   levantar (2,16) se oye apenas. `bsb-ring.wav` está copiado y sin usar (la función `ring()` existe). Un tono de
   llamada telefónico bajo ("tuuu… tuuu", pasabanda como el de la gomería) entre 0,1 y 2,1 s, por debajo de m1, ayuda a
   entender el chiste "llamó y era una gomería".
8. **BAJA · f4 "¡Me mató!" (4,72 y 21,04 s):** el STT la oye "me **mato**" como primera opción (y "mató" segunda): sin
   tilde audible puede sonar "me mato". Escuchar el acento; la burbuja dice "¡Me mató!".
9. **BAJA · 23,5-24,0 s · tramo sin voz a -30,9 LUFS en el MP4** (techo -31). En la mezcla da -31,0; el +0,1 lo agrega
   el loudnorm de paso10 (final -13,9). Coinciden el toque + ding de "Guardado ✓" (23,29 / 23,38), la cola de la música
   abierta de Q1 y el whoosh de Q2 (23,83). Bajar 0,5 dB el ding de 23,38 o el whoosh de 23,83 deja margen.
10. **BAJA · duración 45,33 s**: al límite de "~45 s con diálogos" (el plan estimaba 43,6). No es por sí solo un
    defecto, pero el cierre (punto 4) es el lugar natural de donde sacar ~0,5-1 s.
11. **BAJA · 40,27 s · "Comentá" (v14):** el STT siempre devuelve "Comenta"; no distingue el acento. Escuchar que sea
    co-men-TÁ (voseo), sobre todo con el atempo 1,08.

## Sin defecto

- **Mezcla y niveles:** -13,9 LUFS, -2,5 dBTP, sin clipping en el MP4; las 16 líneas entre -11,9 y -14,3 LUFS (ninguna
  queda abajo). Voz ≥ +6 LU en todos los tramos (el +6,0 es la cola de f4 en P3, sin habla).
- **Pausa antes del remate:** fin de "…se la di yo." 15,44 → "Y la botella." 16,09 = 0,65 s ✓. "Me la regaló el de
  enfrente." entra 0,15 s después de "Linda botella." ✓.
- **SFX reales en las acciones visibles** (todos de `assets/sfx`, sin sintetizar): click de atender 2,16 + neumática de la
  gomería y pasabanda de teléfono · tono de cortar 4,25 · birome 4,44 · botella que pasa de mano 4,97 · botella sobre la
  planilla 6,18 + gota 6,71 · papel 7,13 + birome de los círculos 7,46 + pop por rótulo 7,16/7,86/8,56 · puerta 9,49 +
  calle y grillos · sorbo 17,25 · cartel: whoosh, stinger, pop por renglón, pizzicato · teclas de la tablet + ding
  "Guardado ✓" 23,38 · vibra + notificación 24,33/24,48 · toque "Sí, guardame" 27,81 + ding "Reservado ✓" · toque
  "Llamar" 29,81 + dos tonos · pop de la burbuja de Pilar 32,36 + ding "Se anotó ✓" 32,78 · birome roja 33,78 + un tic por
  fila del panel + ding · kettlebell 36,18 · roce del saludo 38,88 · whoosh + pop en PRUEBA 40,61 · teclas del celular de
  Mauro + "fiu" de enviar 44,38. Ventilador y música de spinning apagada en lo de Mauro / abierta en lo de Vera: la
  diferencia de ambiente entre los dos locales se oye.
- **Burbujas = voz:** todas las líneas coinciden en texto con su burbuja y entran con la voz (pop -0,04 s); los cambios de
  etapa (CORTE) caen en los silencios reales de m1 0,99 · f4 1,09 · g6 1,36 · f10 0,92 · v11 0,71 (verificados con la
  envolvente). Las excepciones son los puntos 1 y 6.
- **Cartel** 17,98-20,74 = 2,76 s, "antes," y "enfrente…" entran con la voz del narrador.
- **Planos de más de 3 s:** P4 9,51-13,86 (4,35 s, push-in continuo y burbujas que cambian a 11,07 / 12,47), P4b 3,17 s
  (cambia a 16,09), Q3v 3,50 s (cambios a 30,89 / 32,34 / 32,78), Q5 3,40 s (cambios a 37,37 / 38,88): todos con cambios
  adentro, aceptables. El único quieto de más es C (punto 4).
