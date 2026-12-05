# taller-filtro · revisión de sonido y ritmo · ronda 1 (revisor independiente)

Material: `renders/taller-filtro-final.mp4` (47,02 s, AAC 48 kHz estéreo, 1080x1920 30 fps), `assets/audio/stem-voz.wav` /
`stem-resto.wav` / `mezcla.wav` (11:02:39-42, la mezcla del remux de 11:02:47 que entra en el final de 11:04), `assets/voice/*.wav`,
`partes/rec/*.wav`, `partes/rec/medidas.tsv`, `gen.mjs`, `assets/tiempos3d.js`.
Medido con ffmpeg (ebur128, astats, silencedetect), envolventes RMS de 50 ms y f0 por autocorrelación (numpy), STT con
`herramientas/tiempos.mjs` (cada voz suelta con el texto del parlamento como pista, otra vez con un guion neutro sin pista, y
tramos cortados del mp4 final). Hojas de cuadros cada 0,5 s (4 hojas de 12 s).
**Nadie lo escuchó con oído humano. Todo sale de niveles, envolvente, tono y STT.**

## Veredicto
**Se puede entregar en sonido. Hay correcciones MEDIAS recomendadas antes de entregar.** No hay defectos ALTOS: loudness,
picos, voz sobre el resto y techo por efecto dan bien, todas las líneas se entienden y la pausa antes de "De cajas." funciona.
Lo que no llega:
1. **Varias acciones visibles que suenan apenas o no se oyen**: los toc-toc de los nudillos y la caja vacía que se sacude
   quedan debajo de la voz, el golpe de la caja llena cae justo sobre "Jefe…", y en el montaje la moto, la bocina, la gota y
   el reloj quedan a solo +1 a +4 dB sobre la cama.
2. **Q4 es un plano fijo de 4,66 s.**
3. **El 50 % queda justo (49,9 %).** Abajo van los recortes que lo llevan a 51-52 %.

## Lo que pasa (medido)
- **Integrado -14,0 LUFS** · **true peak -2,5 dBTP** · pico de muestra -2,78 dBFS · flat factor 0 · 2 muestras en el pico:
  sin clipping. LRA 5,7 LU.
- **Voz contra música + SFX** (`medir.py`, ventanas pareadas de 400 ms por tramo de 0,5 s, con +6 del bus y +2,3 de ganancia):
  **mínimo +10,8 LU**, mediana +23,2 LU. Con el criterio viejo (máximos del tramo) da +7,4. Ningún tramo con voz baja de 6 LU.
- **Techo por efecto** (`medir-sfx.py` sobre el mp4, tramos sin voz): máximo **-31,0 LUFS** a los 42,0 s, justo en el techo.
  Cerca del techo: 8,5 s -31,3 · 9,5 -31,2 · 13,0 -31,2. Ninguno lo pasa.
- **Nivel por parlamento** (máxima momentánea en el mp4): de -13,3 (m3) a -17,1 (o15). **"De cajas." (o8) -16,9**, el
  segundo más bajo del reel, 3,6 dB debajo de m3 (ver B1).
- **Pausa antes del remate:** Walter termina "¡Qué surtido tenés, Óscar!" en 16,65. La música se va entre 16,65 y 16,70 y
  en la pausa queda la calle (-35 a -40 dBFS RMS). "De cajas." arranca a los 17,35. **Pausa de 0,70 s** sobre el corte al
  primer plano (16,93). Bien: no tocar.
- **"Dejala." / "Que se vea que hay."**: pausa de 0,42 s (19,45-19,88). La caja contra el estante (19,78) cae adentro de la
  pausa, a +8,4 dB sobre la cama. Bien.
- **Cierre:** "Comentá" arranca a los 44,10 y el video termina a los 47,02: **2,92 s**. Bien. La voz termina a los 46,75 y
  el audio cae a -53 dBFS a los 46,95. La cola es seca pero no corta palabra.
- **Burbujas contra lo que se oye:** las 21 coinciden en texto y momento: P1, P2 ("Jefe…" / "está vacía."), P2o/P2k
  ("Imposible. De esos siempre hay."), P4c, P5w, P5o, P6 en dos tiempos, Q1, Q1i, Q2, Q2o, Q4, Q4o, Q5t y C. La burbuja
  de w6 sigue 1,2 s después de la voz (hasta ~13,2 s). Está bien.

### STT por parlamento (pista / sin pista / mp4)
| voz | texto | pista | sin pista | tramo del mp4 |
|---|---|---|---|---|
| w1 | Son veinte minutos, ¿no? | son 20 minutos no | igual | (no cortado) |
| o2 | Veinte. Maxi, alcanzame un filtro. | ok | "20 Maxi alcánzame un filtro" | |
| m3 | Jefe… está vacía. | ok | ok | |
| o4 | Imposible. De esos siempre hay. | "de eso siempre hay" (s aspirada, normal) | igual | |
| w6 | Óscar, ¿ya van los veinte? | ok | **"vocal ya van los 20"** | **"Poker ya van los 20"** (B3) |
| w7 | ¡Qué surtido tenés, Óscar! | "surtido tenés Óscar" | igual | con o8: "qué surtido tenés sos cara de cajas" |
| **o8** | **De cajas.** | **ok** | **ok** | **"de cajas"** ok |
| **o9** | **Dejala. Que se vea que hay.** | ok | "Déjala que se vea que hay" | "Déjala que se vea que hay" (ver abajo) |
| nar | Un sistema más tarde. | | ok | |
| m10 | Jefe… está llena. | ok | ok | |
| o11 | De esos siempre hay. | ok | ok | |
| m12 | Jefe, quedan tres. | ok | **"7 quedan 3"** | ok (B3) |
| o13 | Ya está pedido. | ok | ok | |
| w14 | ¿Ya? ¡Veinte minutos! | "ya 20 minutos" | igual | igual: ok |
| o15 | Veinte. | ok | ok | |
| **o16** | **Y con algo adentro.** | **"y con agua dentro"** (3 de 3 corridas) | **"y con agua dentro"** | **"y con algo adentro"** ok · tomas crudas 16-a/b/c: ok (B2) |
| o17 | Ahora se ve lo que hay. | ok | ok | |
| **o18** | **Comentá REPUESTO y te mando…** | "comentar repuesto y te mando cómo funciona para tu taller" | igual | igual: ok |

### Tono (f0) de las líneas clave
- **"De cajas." (o8):** "De" débil (85-89 Hz, -30 dB), "ca" fuerte (-15 dB) y la frase cae de 116 a 102 Hz. Es una
  afirmación seca, plana y grave, como pide el remate. Bien.
- **"Dejala." (o9):** "De" a 150-160 Hz y -22 dB; "ja" con el máximo de energía (-19,4 dB a 0,25 s) y el f0 más alto
  (~240-290 Hz, puede haber algún salto de octava); "la" cae a 107 Hz. El acento cae en "ja" (de-JA-la, rioplatense). El
  "Déjala" que escribe el STT sin pista es su ortografía, no un acento de tuteo. "Que se vea que hay." cae hasta 64-77 Hz
  con "hay" en voz rasposa: seco, como corresponde. Bien.
- **"Y con algo adentro." (o16):** sube de 113 a 140 Hz en "aden" y cae a 83 Hz en "tro". Tiene más rango que "De cajas."
  (83-140 contra 85-116 Hz): se oye la media sonrisa y el contraste funciona. El problema es de articulación, no de tono:
  la /l/ de "algo" casi no se oye (caída a -26 dB a los 0,40 s) y "algo adentro" se funde en "agadentro" (B2).
- **"Comentá REPUESTO" (o18):** "co-me" 144-162 Hz, la /t/ cierra a los 0,24 s, "tá" llega a **211 Hz y -13,5 dB** (la
  sílaba más fuerte y más alta). Es voseo correcto; el "comentar" del STT es lo de siempre. En "REPUESTO", "pues" sube a
  227-245 Hz (la más fuerte) y "to" baja a 82 Hz: la palabra está bien marcada. No tocar.
- w7 "¡Qué surtido tenés, Óscar!": arranca alto (294 Hz) y se mantiene en 214-251, exclamativo y admirado, de buena fe. w14
  "¿Ya?" sube de 114 a 198 Hz, se oye como pregunta. o15 "Veinte." cae de 129 a 82 Hz, seco. Todo bien.

### Acciones visibles y su SFX (pico RMS 50 ms en stem-resto; cama = mediana 0,1-0,6 s antes; voz en ese instante)
| acción (s) | sobre la cama | voz encima | ¿se oye? |
|---|---|---|---|
| goteo P1 (0,05-3,1) | +3,4 | voz 20-22 dB arriba | no (tapado; aceptable en P1) |
| caja que sube 3,32 / se sacude 3,70 | +0,7 / +1,8 | voz 24-25 dB arriba | **no** (M1) |
| tapa 4,21 | +4,1 | en el hueco de "Jefe…", 15,6 dB abajo | apenas |
| la da vuelta 5,13 | +2,9 | voz 24 dB arriba | no |
| **toc-toc-toc 6,54 / 6,80 / 7,06** | +5,7 a +7,5 | **"De esos siempre hay" 19-22 dB arriba** | **no** (M1) |
| glitch rótulo 6,49 | +6,9 | voz 21 dB arriba | no |
| gota P3 7,86 / 8,66 | +1,9 / +4,3 | sin voz | **débil** (M2) |
| glitch "aceite" 7,77 | -0,1 | sin voz | no |
| **moto arranca 8,59 / acelera 9,19** | **+3,9 / +3,2** | sin voz | **débil** (M2) |
| tics del reloj 9,73-10,23 | +2,5 | sin voz | débil |
| **bocina 12,32 / 12,64** | **+1,4 / +2,2** | sin voz | **casi no** (M2) |
| pasos 13,6-14,8 / bolsita 13,94 | +4,8 / +5,0 | sin voz | sí, suave |
| llaves 14,93 | +7,8 | 18 dB abajo de la voz | sí |
| saca la caja 18,99 | +1,2 | voz 23 dB arriba | no |
| caja al estante 19,78 | +8,4 | en la pausa | **sí** |
| stinger 21,20 | +9,0 | | sí |
| **golpe de la caja llena 27,16** | +5,1 | **arranca "Jefe…" (27,20)** | **no** (M1) |
| ding "Reservado" 29,08 | +4,6 | voz 19 dB arriba | no (B5) |
| toque "Usado" 30,58 | +7,6 | antes de la voz | sí |
| notificación "Llegó al mínimo" 30,95 | +2,6 | voz 24 dB arriba | no (B5) |
| clic "Enviar" 32,22 / ding "Enviado" 32,31 | +3,2 / +2,6 | arranca "Ya está pedido", 6-13 dB abajo | apenas (B5) |
| tics de las filas Q3 33,44 | **-1,7** | sin voz | **no** (B6) |
| ding "$ 0" 34,29 | +5,0 | sin voz | sí, justo |
| llaves Q4 35,52 | +11,6 | | sí |
| **la caja que se aplasta 41,99** | **+3,1** | sin voz | **débil** (M2) |
| al tacho 42,65 / toque tablet 42,72 | +7,4 / +7,9 | | sí |
| pop REPUESTO 44,47 / línea chica 45,45 | +4,1 / +1,5 | voz 24 dB arriba | no (es un detalle, ok) |

No vi acciones visibles sin ningún SFX asignado. El problema es de nivel y de ubicación, no de faltantes.

## Defectos

### Gravedad alta
Ninguno.

### Gravedad media

**M1 · Los golpes que cuentan el chiste de la caja quedan debajo de la voz (3,3-4,0 · 6,5-7,1 · 27,16).**
- Que la caja vacía no pesa y que las de al lado suenan huecas es el chiste visual de la parte 1. Ahora se ve, pero no se
  oye: la sacudida (3,70, +1,8 dB sobre la cama) va debajo de "Jefe…" (25 dB abajo de la voz), y los tres toc (6,54 / 6,80
  / 7,06) caen enteros debajo de "De esos siempre hay", a 19-22 dB abajo de la voz.
- El contrapunto de la parte 2, el golpe sordo de la caja llena (27,16), arranca 0,04 s antes de "Jefe…" (m10 a 27,20) y
  queda tapado.
- Sugerencia:
  - Los toc: correrlos al hueco entre "Imposible." y "De esos" (o4 tiene ~0,13 s de silencio en 6,40-6,53). Alargá ese
    hueco a ~0,45 s con `procesar.sh` (`o4 1.1 <a>:<b>:0.45`) y metelos ahí, más juntos (cada 0,14 s). Si no, subilos
    +8 dB donde están: igual quedan más de 10 dB abajo de la voz, lejos del límite de 6 LU.
  - La sacudida: correrla a la pausa después de "Jefe…" (4,15-4,43), donde ahora va la tapa, y subirla +5 dB.
  - El golpe de la caja llena: adelantarlo a `T.sube2 + 0.12` (~27,0, antes de la voz) y subirlo +4 dB.

**M2 · En el montaje sin voz, la cama tapa las acciones (7,6-14,9 · 41,9-42,7).**
- Moto que arranca y acelera: +3,9 y +3,2 dB sobre la cama. Bocina: +1,4 y +2,2. Gotas de P3: +1,9 y +4,3. Reloj: +2,5.
  Caja que se aplasta (41,99): +3,1.
- Los tramos ya están en el techo (-31,0 a -31,3 LUFS), así que no se puede subir todo: lo que sobra es cama. El pizzicato
  de 8,94-13,6 (techo -44) y la calle (-48) dan -35 a -37 dBFS RMS, a la par de los efectos.
- Sugerencia: en esos tramos, bajar la cama 4-5 dB (`HUECO_K` propio para 7,4-15,0 y para 41,5-42,8, o el pizzicato
  `sinHueco` del montaje a techo -49) y subir 2-3 dB la moto, las dos bocinas, la gota de P3 y el aplastado. El tramo queda
  ≤ -31 y cada acción queda +6 dB o más sobre la cama.

**M3 · Q4 es un plano fijo de 4,66 s (35,42-40,08).**
- Es el mismo two-shot de Óscar y Walter para "¿Ya? ¡Veinte minutos!", "Veinte." y "¡Qué surtido tenés, Óscar!". Solo
  cambian las burbujas: es la escena más larga del reel sin un cambio de cámara, y pasa de los 3 s.
- Además no se ve el auto ya abajo, que es la prueba de "¿Ya?" (el constructor también lo anota).
- Sugerencia: partirlo en dos. En 35,42-37,45 una cámara que muestre el auto abajo y a Walter con la llave; en "¡Qué
  surtido…!" (38,18) el contraplano de Walter mirando la pared de cajas, que repite el gesto de P5w. Así queda el callback
  y ningún tramo pasa de 2,8 s.

**M4 · La solución + el cierre son el 49,9 %: queda justo.**
- Parte 1 + cartel: 0-23,53. Parte 2 + cierre: 23,53-47,0 = 23,47 s.
- Sin tocar la parte 2, hay que sacar ~1,0 s para llegar al 51 % (total 46,0) y ~1,9 s para el 52 % (45,1).
- Aire recortable de la parte 1, de menos a más costo:
  | recorte | dónde | cuánto | por qué se puede |
  |---|---|---|---|
  | a | P6m · de "que hay." (la voz termina en 20,83) al cartel (21,17) | -0,20 s | quedan 0,14 s, y el stinger hace de puntuación |
  | b | después de "De cajas." (termina en 18,38) hasta P6 (18,81) | -0,18 s | el beat de la risa queda en 0,25 s; la pausa de ANTES (0,70 s) no se toca |
  | c | cartel · narrador con atempo 1,1 (2,26 → 2,05 s) | -0,21 s | el STT lo oye bien y el chiste del cartel es visual |
  | d | P3 · inserto del balde 1,28 → 0,98 s | -0,30 s | el rótulo dura ~1,0 s; la gota y el hilo ya se vieron en P1 |
  | e | P5 · Maxi vuelve 1,34 → 1,14 s (P5w a 14,73) | -0,20 s | el rótulo "$ 690 / $ 420" puede seguir 0,3 s más en P5w, debajo |
  | f | P4b · el reloj de pared (0,6 s) adentro de P4a | -0,60 s | el chip de hora y el contador "Elevador parado" ya cuentan el tiempo; los tics del reloj pasan a P4a |
- a + b + c + d + e = **-1,09 s** → total 45,93, parte 2 + cierre **51,1 %**. Sumando f = **-1,69 s** → total 45,33,
  **51,8 %**.
- No recomiendo recortar P4c (la bocina ya se corrió 0,3 s para no pisar a Walter, y el rótulo del turno necesita ~1,2 s) ni
  la pausa de 0,70 s antes de "De cajas.".
- Ojo, para el coordinador: si se mide en sentido estricto, Q1 (23,53-26,69) repite el audio y el encuadre de P1 y la
  solución recién se ve desde Q1m (26,69). Medido así, solución + cierre = 20,33 s = 43 %. Si Juan lo mide así, la parte
  1 tendría que bajar mucho más.

### Gravedad baja

**B1 · "De cajas." (o8) es de las líneas más bajas (-16,9 LUFS de máxima momentánea, 17,33).** Es EL remate y queda 3,6 dB
abajo de "Jefe… está vacía." y casi 2 dB abajo de "¡Qué surtido…!", que es justo la línea que remata. En la pausa no hay
nada que lo tape, pero conviene que el remate pegue. Sugerencia: o8 a +1 dB en `voz("o8", T.o8, +1)` (hoy -1). Lo mismo
para o15 "Veinte." (-17,1, 37,47).

**B2 · "Y con algo adentro." (o16, 40,48): la /l/ de "algo" casi no se oye.** Sobre la voz suelta, el STT oye "y con agua
dentro" las 3 veces, con pista y sin pista. En el tramo del mp4 y en las tres tomas crudas oye "y con algo adentro". Está en
el límite, y la burbuja lo escribe completo. Si se regenera algo, probar la toma 16-c (1,05 s) o pedir "con algo… adentro"
con una micro pausa (0,08 s) antes de "adentro".

**B3 · Los arranques débiles de w6 "Óscar, ¿ya van los veinte?" (10,36) y m12 "Jefe, quedan tres." (30,71).** Sin pista, el
STT oye "vocal" / "Poker" (también en el mp4) y "7". El resto de cada línea se entiende y la burbuja lo escribe. No
regenerar solo por esto.

**B4 · La cola final es corta.** La voz termina a los 46,75 y el audio cae a -53 dBFS a los 46,95 (el pizzicato baja con
`fin 0.6`, pero el clip termina antes). No corta palabra. Si se rehace la mezcla, dejar que la música se extinga en los
últimos 0,3 s con un fundido más corto que termine justo en 47,0.

**B5 · En la parte 2, las confirmaciones de la interfaz caen debajo de la voz.** Ding "Reservado" 29,08 debajo de "De esos
siempre hay" (19 dB abajo). Notificación "Llegó al mínimo" 30,95 debajo de "Jefe, quedan tres" (24 dB abajo). Ding
"Enviado" 32,31 justo cuando arranca "Ya está pedido" (13 dB abajo). Sugerencia: correr el ding de "Enviado" a 0,1 s
después del clic y retrasar o13 0,2 s, para que el ding quede solo. Lo demás, aceptable.

**B6 · Los tics de las filas de Q3 (33,44-33,74) quedan 1,7 dB debajo de la cama: no se oyen.** El ding del "$ 0" (34,29)
sí, justo (+5). Sugerencia: subir los tics 4 dB o bajar la cama en Q3 (es tramo sin voz, máximo -32,5 LUFS: hay 1,5 LU
de lugar).

**B7 · P4c dura 3,31 s (10,28-13,59).** El cambio interno, la bocina y el rótulo a los 12,32-12,37, lo salva: no pasa más
de 2,1 s sin novedad. Solo como nota.

## Lo que está bien y no hay que tocar
La pausa de 0,70 s y el corte de música antes de "De cajas.". La pausa de "Dejala." con la caja contra el estante adentro.
El tono de las cuatro líneas clave ("De cajas." seca y grave; "Dejala" con acento en "ja"; "Y con algo adentro." con más
rango, la media sonrisa; "Comentá" con la "tá" más alta y más fuerte). El cierre de 2,92 s. El loudness y los picos. La
voz siempre ≥ +10,8 LU sobre el resto. El techo de -31 en los tramos sin voz.
