# inmobiliaria-alquileres · revisión de sonido y ritmo · ronda 1 (revisor independiente)

Material: `renders/inmobiliaria-alquileres-final.mp4` (46,50 s, AAC 48 kHz estéreo, 197 kb/s), `assets/audio/mezcla.wav`,
`stem-voz.wav` / `stem-resto.wav` (los que ya estaban, 10:55; no regeneré nada), `assets/voice/*.wav`, `partes/tomas/`.
Medido con ffmpeg (ebur128, astats, silencedetect) + numpy, STT con `herramientas/tiempos.mjs` y tiras de cuadros del MP4 con
ffmpeg para la sincronía. **No se escuchó: todo es por niveles, envolvente, tono (f0) y STT.** Trabajo en
`renders/qa-son-r1/` (tramos.txt, stt/, f/*.png, scripts).

## Lo que pasa
- **Integrado -14,1 LUFS**, **true peak -5,1 dBTP** (pico de muestra -5,7 dBFS), LRA 7,4 LU, flat factor 0: sin clipping.
  El audio del MP4 es la mezcla.wav (diferencia ≤ 0,2 LU por tramo).
- **Voz contra música + SFX**, tramos de 0,5 s (ventanas pareadas, como medir.py): mínimo **+12,8 LU** (13,5 s, arranque de
  "me entraron dos" sobre la vibración) y +13,0 (18,5 s); el resto +18 a +44. Ningún tramo con voz por debajo de 6 LU.
- **Techo por efecto:** máximo en tramos sin voz **-32,0 LUFS** (42,5 s); ninguno pasa -31. Único tramo donde el "resto"
  suma -29,9 es 21,0-21,5 (stinger + whoosh + música + pops del cartel), con el narrador 19 LU arriba: no es falla.
- Sin huecos de silencio digital raros: los únicos < -50 dB son la pausa buscada antes de "Una." (8,34-8,84, con los dos
  tics) y 20,61-20,77 (antes del cartel).
- Todos los SFX son archivos de `assets/sfx` (idénticos byte a byte a los de `inmobiliaria-disponible`) y `bgm/pizzicato.wav`;
  nada sintetizado.
- Ningún atempo pasa de ×1,15 (el máximo es al1, justo ×1,15). Ninguna voz queda cortada por la mezcla (el `fin` es de 0,04 s
  sobre el largo completo).
- "oyó:" de las voces finales, igual al texto: 01, 02, 04, 05, 06, 08 (sin tilde), 09, 10, 11, 12, 13, 14, 16, 18, 19, 20.
- **03 "Diego, ¿Agustina pagó?" (s2): NO hace falta regenerar.** El STT oye "Diego Agustín apagó" (y sobre la mezcla,
  "Diego Agustina pavos"), pero es la misma cadena de sonidos. En la señal: "-TI-na" 0,79-0,97 con el pico de tono (hasta
  380 Hz) en "ti" (acento de "Agustina", no de "Agustín"); cierre de la /p/ de 40 ms en 0,98-1,01; "pagó" 1,02-1,33 con la
  /g/ suave en 1,08 y la "ó" final larga (240 ms) subiendo de 165 a 400 Hz (pregunta, aguda). Dice lo que tiene que decir.
- **17 "Esta." (d6): NO hace falta regenerar.** Primera sílaba 0,02-0,12 a -11 dB con tono claro (190 Hz); segunda 0,27-0,40
  a -14/-26 dB, cayendo y casi sin voz: el acento está en la primera ("ESta", no "esTÁ"). El STT escribe "está" porque no
  tiene contexto. La "ta" queda débil; con la burbuja alcanza.
- 15 "Tres de treinta mil." (d5): suelto oye "de 30.000", en la mezcla oye "3 de 30000". Pasa.
- Sincronía con la imagen (tiras en `renders/qa-son-r1/f/`): burbuja y voz de don Alberto desde el cuadro 0 (voz 0,12); toque
  y cartel "Silenciado" 1,92; renglón nuevo del extracto y ding 18,15; capuchón 20,43; "más tarde…" entra con "más"
  (22,18); toque en "Pagar ahora" 24,67 y ding de "Pago recibido" 24,97; recordatorios 32,35-32,83; contador 42 → 45 con
  sus tics 33,45-33,95; "18 → 0" 42,10. Todo en su lugar.
- Pausas de comedia: 0,65 s antes de "Una." (música callada, dos tics) y 0,72 s entre el ding y "Entró una." (música cortada
  seca): bien las dos.

## Defectos

### Gravedad alta
Ninguno de sonido.

### Gravedad media
1. **1,92-2,96 s · Silvana dice "Ya le confirmo." con la llamada silenciada.** El toque de "Silenciar" suena en 1,92 y el
   cartel "Silenciado" queda en pantalla desde 1,9; la línea arranca en 2,04 y la dice entera con el cartel puesto. Se lo
   dice a don Alberto, que no la oye. Sugerencia: invertir el orden: "Ya le confirmo." primero (≈1,70-2,60) y el toque +
   "Silenciado" después (≈2,70-2,90), justo antes de girar hacia Diego (3,02). Hay que mover `T.sil`, la burbuja y el SFX
   juntos. (Avisar también al de guion y al de arte.)
2. **31,3-36,6 s · 5,3 s sin voz en el corazón de la solución (cola de Q2c + Q3 + Q4a), y muy bajos.** Entre "Esta."
   (termina 31,25) y "Silvana, me depositaste." (36,58) la mezcla queda en -33 a -45 LUFS momentáneos (Q3, 32,0-34,0: -36 a
   -45; el mínimo -45,0 en 32,6), o sea 22-33 LU por debajo del diálogo (-10/-12). En el celular parece que se cortó el
   audio justo cuando se ve el producto (recordatorios, contador a 45, liquidación). gen.mjs baja 3 dB los SFX de Q3 "para no
   pasar el techo", pero están 6-14 dB debajo del techo. Sugerencia: sacar ese -3 y el duck 0,45 de la música en Q3-Q4a
   (cama a ~-33), subir whoosh de recordatorios, notificación, tics y ding a -34/-32; o mejor, una línea corta encima de Q3
   (Diego: "Ni los llamé." / Silvana: "Solo.") para que no haya 5 s mudos.
3. **23,7-25,7 s · mismo problema, más corto, en Q1i (el chat de Agustina):** 2 s en -33/-42 (24,0-24,1: -42) con el toque y
   el ding de "Pago recibido" a -34. Subir toque y ding a -32 y la cama +3 dB en ese tramo.
4. **9,75 s · 07 "Paga siempre." (s4): REGENERAR.** La voz final se oye "**para** siempre le deposito" (3 pasadas de STT sobre
   el archivo y 1 sobre la mezcla, siempre igual); en 4 de las 5 tomas el STT ni siquiera oye la primera palabra. En la
   señal la consonante del medio es una caída de apenas 5 dB durante ~40 ms (0,10-0,14), sin oclusión: una /g/ muy floja
   que se confunde con /r/. "Para siempre le deposito" cambia el sentido. Sugerencia: regenerar con el sujeto adelante para
   que la palabra tenga apoyo ("Ella paga siempre. Le deposito." o "Agustina paga siempre.") y sin atempo; aceptar solo una
   toma donde el STT oiga "paga".
5. **42,93 s · 21 "Comentá ALQUILER…" (s8): conviene REGENERAR (o escucharla antes de decidir).** No es "comenta": la "tá"
   existe y es la sílaba más aguda y larga (0,30-0,53, 320-364 Hz). El problema es otro: la "á" se funde con la "a" de
   "alquiler" en una sola vocal ("comentálquiler", por eso el STT oye "comment alquiler" en las 4 pasadas), ALQUILER dura
   0,4 s y cae a 150-240 Hz (no es la palabra marcada de la frase) y toda la línea va a ~7 sílabas por segundo (3,33 s). Es la
   palabra que el reel le pide al que mira. Sugerencia: toma nueva con pausa escrita ("Comentá: ALQUILER. Y te mando cómo
   funciona para tu inmobiliaria."), sin atempo, y ganar el tiempo con el punto 6.
6. **42,90-46,50 s · el cierre dura 3,60 s** (tope 3 s) **y el total 46,50 s.** Entre el fin de "Con nombre y todo."
   (41,55) y "Comentá" (42,93) hay 1,4 s sin voz sobre Q4c. Sugerencia: adelantar la voz de Silvana como J-cut sobre el
   panel (arrancar en ~42,45, después del "0" de 42,10) y cortar a Z en 43,2-43,3: el plano de cierre queda en ~3,0 s aunque
   la línea nueva dure 3,6 s, y el total baja a ~46,0. Hoy además quedan solo 0,13 s entre el final del archivo de voz y el
   último cuadro (0,24 s desde la última sílaba): dejar ≥ 0,3 s.
7. **12,89-13,39 s · "Depositado dos veces · $ 25.800 de más" está 0,5 s en pantalla** (P4c dura 0,60 s) y no hay línea de
   voz que lo diga: es el remate de la escena y el que mira sin leer rápido se lo pierde (después solo queda "me entraron
   dos"). Sugerencia: P4c a ~1,1 s (sacar 0,25 s a P2i, que dura 2,41, y 0,25 s a P5b, 2,35) o dejar el rótulo puesto sobre
   el arranque de P5 hasta 13,9. El k-tick + pop de 12,84-12,89 están bien.
8. **`fuentes.md` no tiene ningún crédito de música ni de SFX** (lo dice el constructor). Copiar la sección "Música y
   efectos" de `reels/inmobiliaria-disponible/fuentes.md` (pizzicato, vibra, stinger, tic-real, zumbido, Kenney, biblioteca
   del molde) y agregar los que este reel usa y esa lista no nombra: `papel.wav` ("Paper slide", Kingofgamers_cz, Freesound,
   CC0, de reels/anotamelo), `cero.mp3`, `k-creak.wav`, `k-page-turn.wav`, `k-tick-1.wav` (Kenney, CC0).

### Gravedad baja
9. **Clic de una muestra al arrancar 12 parlamentos.** `rec()` de `partes/procesar.sh` (silenceremove con
   start_silence=0.02) deja UNA muestra en cero a los 20 ms de cada voz (muestra 960; 15-17 ms en las que llevan atempo).
   En la mezcla es un salto de hasta 0,4 de fondo de escala: 18,891 (0,38, "Entró"), 42,951 (0,30), 9,771 (0,26), 7,108
   (0,21), 11,441, 4,741, 15,537, 25,787, 8,941, 29,137, 20,801, 3,096. Lo tapa el ataque de la voz, pero es un defecto
   real. Arreglo: `afade=t=in:d=0.008` después del recorte, o start_silence=0.
10. **17,44 s · "Con su nombre." (s5) termina cortada.** La toma cruda 10-silvana-b ya viene cortada por Gemini: el archivo
    termina con la "e" de "nombre" todavía a -22/-25 dB (las otras terminan en < -53 dB). Con el fundido de 40 ms y "¡Cómo
    no!" entrando 0,09 s después casi no se nota; si se regenera algo de Silvana, usar la toma a o c (el STT las oye bien)
    o agregar un fundido de 80 ms.
11. **38,26-41,70 s · Q4s dura 3,44 s en el mismo encuadre** (cambian tres burbujas y la cara). Aguanta por el diálogo; si
    se quiere, un corte al celular en "Una." (39,76).
12. **0-20,74 s · la parte 1 dura 20,74 s** (tope 20) y parte 2 + cierre es 50,2 %: justo. Con el punto 6 no cambia; si hace
    falta, salen 0,3 s de P2i.
13. **22,68-23,30 s · "tarde" del narrador:** no se corta en el audio, pero el texto del cartel se va en 22,81 y el iris ya
    abre mientras se dice (la palabra empieza en 22,68) y la cola (estirada) sigue 0,13 s sobre el palier, encima del clic
    de la puerta (23,19) y la vibración (23,27). Sugerencia: adelantar el narrador 0,15 s o correr la vibración + aviso a
    23,45.
14. **20,36-20,74 s · solo 0,38 s entre "Sin nombre." y el cartel** (el pop del capuchón en 20,43). El remate del remate
    respira poco; si sobra tiempo por otro lado, +0,2 s acá.
15. **0,12 y 13,75 / 36,58 / 39,76 s · don Alberto queda 4-6 LU debajo de los demás** (-14/-17 LUFS momentáneos contra
    -9/-12 de Silvana y Diego) por el filtro de altavoz + `volume=-2dB`. Es la primera línea del reel (el gancho). Subir
    las al* +2 dB.
16. **8,92 s · "Una." (d2) queda en -17,7** (los vecinos en -10/-11) y dura 0,40 s. Es chiquita a propósito, pero es el
    remate: +3 dB.
17. **18,15 s · el ding del remate queda en -33 LUFS** con la cola de "¡Cómo no!" (hasta 17,96) recién terminada: es el
    sonido más importante de la parte 1 y está 20 LU debajo de las voces. Está en el techo permitido (-32); se puede dejar
    0,1-0,15 s más de aire antes (ding en 18,25) para que se despegue.
18. **0,0-1,5 s · Silvana tiene el resaltador en la mano en el cuadro 0 y no hay ningún sonido de resaltador** (solo el
    papel en 0,02). No hay archivo para eso en `assets/sfx`; si en algún cuadro se ve que marca, haría falta uno real CC0
    (con crédito). Si no marca, nada.
19. **13,42-13,67 s · el celular vibra 0,3 s y ya está atendido** (y 36,23-36,50). Sirve; con el punto 7 se le puede dar
    0,2 s más.
20. `s4`, `s2`, `s8` (tomas de Erinome) llegan con 2-32 muestras a fondo de escala: no se oye, la cadena comprime y limita
    después.

## Ritmo (planos y duración, de NOTAS / tiempos3d.js)
P1 1,58 · P1b 1,44 · P2 1,56 · P2i 2,41 · P3 1,48 · P3b 1,16 (pausa) · P4 1,99 · P4b 1,17 · **P4c 0,60** · P5 2,01 ·
P5b 2,35 · P6 1,02 · P6b 1,97 · cartel 2,43 · Q1 0,60 · Q1i 1,92 · Q1b 1,37 · Q2 0,55 · Q2i 1,43 · Q2b 1,49 · Q2c 1,52 ·
Q3 2,30 (día 5 1,30 + día 9 1,00) · Q4a 1,85 · Q4b 2,06 · **Q4s 3,44** · Q4c 1,20 · **Z 3,60**.
- Ningún plano de más de 3 s salvo Q4s y Z. Parte 1 20,74 s; cartel 2,43; parte 2 + cierre 23,33 s (50,2 %); total 46,50.
- Solapes de voces: "Listo, le deposité." entra en 11,42 y la última sílaba de Silvana termina en 11,48: 0,06 s reales, no
  se pisan. "¡Cómo no!" (17,53-17,96) entra limpio y queda en off sobre el corte al monitor (17,75): funciona como L-cut.
- Lo más flojo del ritmo es la parte 2 entre 31,3 y 36,6 (punto 2) y el cierre apurado (puntos 5 y 6).

## Voces a regenerar
- **07 (s4): sí.** · **21 (s8): recomendado** (como mínimo, que alguien la escuche). · 03 y 17: no. · 10 (s5): cambiar de
  toma o fundido si se toca algo de Silvana.
