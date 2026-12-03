# parrilla-comanda · revisión de sonido y ritmo · ronda 2 (revisor independiente)

Material: `renders/parrilla-comanda-final.mp4` (07:30, 46,02 s, AAC 48 kHz estéreo), `assets/audio/mezcla.wav` + stems (06:36).
La mezcla es la del render: correlación de envolventes mp4/mezcla 0,9999 con desfase 0. Medido con ffmpeg (ebur128, astats,
silencedetect), envolventes de 50 ms en Python, f0 por autocorrelación, STT con `herramientas/tiempos.mjs` (cada voz suelta con
pista y con guion neutro, y tramos del mp4). Cuadros cada 0,25 s en `renders/qa-sonido-r2/hoja-0..3.png` (0-12,5 · 12,5-25 ·
25-37,5 · 37,5-46), `panel-30fps.png` (39,9-40,7) y `rotulo-mesa9.png` (6,0-7,0).
**No se escuchó con oído humano: todo es por niveles, envolvente, tono y STT.**

## Veredicto
Mezcla en regla y los cuatro MEDIOS de r1 resueltos (COMANDA, pizzicato doble, tarjeta, duración). **Sin ALTOS ni MEDIOS de sonido.**
Queda un MEDIO de ritmo (el último renglón del panel, 0,4 s) y bajos. La parte 2 + cierre da 22,22 / 46,02 = **48,3 %**: ver la
propuesta de recorte al final (con 0,5-1 s de la parte 1 solo se llega a ~49 %; para el 50 % hace falta además devolverle 0,4 s
a la parte 2, que es justo lo que pide M1).

## Medido
- **Integrado -14,0 LUFS · true peak -2,1 dBTP** (≤ -1,5 ✓) · muestra -3,0 dBFS · flat factor 0 (sin clipping) · LRA 8,7 LU.
- **Voz contra música + SFX** (`medir.py`, ventanas pareadas, tramos de 0,5 s): mínimo **+11,6 LU** (criterio viejo +9,3). Ningún
  tramo con voz por debajo de 6 LU.
- **Techo por efecto** (`medir-sfx.py`, tramos sin voz): máximo **-31,2** (17,5 y 31,0 s). Ninguno pasa -31.
- **Pausas del chiste:** "Ya sale…" termina 14,35, "Ya salimos nosotros." arranca 15,05: **0,70 s** de casi silencio (resto -47 a
  -55). Antes de "Ya salió.": corte a Raúl 19,35, voz 19,65 (0,30 s sobre la cara, resto -54 a -57). Bien las dos, no tocar.
- **Cierre:** r5 42,59-45,82; cola 0,2 s; tarjeta desde 43,00 (cuadro) / 42,97 (T.palabra) hasta 46,02: **3,03-3,05 s**.

## Verificación de revision-sonido-r1.md
| r1 | estado r2 | medido |
|---|---|---|
| M1 "COMANDA" → "con banda" | **resuelto** | STT r5: pista "comentá comanda…", neutro "Comenta comanda…", mp4 42,45-45,95 "Comenta comanda y te mando cómo funciona para tu parrilla". f0: "co" 180→150 Hz, "**man**" 232-246 Hz (acento ✓), "da" 220; sin hueco dentro de la palabra (el silencio de 30 ms está entre "comentá" y "comanda", 0,39-0,45). "Comentá": "come-n" ~170 Hz, "**tá**" 254-296 Hz y la más alta: voseo correcto (el "Comenta" del STT neutro es ortografía, no acento). |
| M2 pizzicato doble en Q3 | **resuelto** | `gen.mjs` l. 349: un solo loop en la parte 2. Cama de Q3 mediana -42,7 dBFS contra -46,0 en P2b (era ~8 dB más; ahora ~3). |
| M3 tarjeta 3,83 s | **casi** | 3,03 s (ver B1). |
| M4 duración 49,5 s | **resuelto** | 46,02 s. Escenas sin cambio > 3 s: ninguna (P1 3,75 tiene libreta que crece + burbuja nueva en 3,0; Q1i 3,26 tiene un toque/estado nuevo cada ~0,5 s; cierre 3,5 con tarjeta en 43,0 y línea en 44,65). |
| B1 "Dos" → "vos" | **a medias** | Voz suelta y stem: "2 entrañas…" ✓. **En el mp4 sigue "vos entrañas"** (0-3,1 y Q1 23,9-28,1). No es enmascaramiento (resto 35-40 dB abajo); s1.wav arranca a pleno en 10 ms (-54,8 → -19,8 → -12,4 dB): el `silenceremove` le come el prevoiceo de la /d/. Ver B2. |
| B2 toques bajo la voz | **mejor** | "Enviar" 26,99 y el ding caen sin voz (+20 dB) ✓; el toque de 25,78 cae en la pausa de s1 ✓; los de 24,98 / 25,33 / 26,28 siguen 20-25 dB debajo de "Dos entrañas…" (se ven; no se oyen). Aceptable. |
| B3 chisporroteo | **resuelto** | 13,03 y 30,66 ahora sin voz encima, +11 dB sobre la cama. |
| B4 salón cortado | **resuelto** | sigue a -52 hasta "Ya salió.". |
| B5 "Ya sale…" fuerte | **resuelto** | -2,5 dB con fundido. |
| B6 "no sale" en el tramo largo | igual | f2 suelta y en el mp4 aislado (7,95-8,9) "ya sale" ✓; solo en el tramo s2+f2 junto el STT oye "no sale". Nada que hacer. |

## STT de cada parlamento (pista / neutro / mp4)
s1 "entrañas…" / "**2** entrañas jugosas y una provoleta" / "**vos** entrañas…" (B2) · f1 "ya sale" ✓ en las tres · s2 ok · f2 ok ·
f3 "Raúl y la de la 9" ✓ · r1 "9" suelto, "qué 9" en el mp4 ✓ · **f4 "Ya sale…"**: suelta "sale" con y sin pista (con el -2,5 dB y
el fundido el "Ya" es débil), **en el mp4 "ya sale"** (13,45-14,55 y 13,45-16,4 "ya sale ya salimos nosotros") ✓ · **s4 "Ya salimos
nosotros."**: neutro y mp4 "ya salimos nosotros" ✓ (los 93 ms de aire antes del "Ya" ayudan) · r2 "ya salió" ✓ · narrador ✓ ·
Q1 f1b "¡Ya sale!" en el mp4 27,15-28,1 "ya sale" ✓ (en una ventana más larga "ya salí", ruido de STT) · r3 "9 jugosas" ✓ · f5
"queda una tela marco" (= te la marco) ✓ · s5 "ya" con pista · **f6 "Ya salió."**: neutro "ya salió", mp4 "ya ya salió" ✓ · r4
"costumbre" ✓ · r5 ✓ (arriba).

## SFX contra acciones visibles (hojas 0-3)
Sincronizados y audibles: libreta/birome (debajo de la voz), hoja que se arranca 3,15, pasos + clic del riel 4,35 (+7,5), pop del
rótulo 3,85, papel que se suelta 5,25 (+11), papel al aterrizar 5,80 (+19), tabla 6,10 (+17,5), platos P3, tic de cada chip,
whoosh a P4b, chisporroteo 13,03, silla y abrigos P5, pop $ 6.000 16,5, campanita 17,35 (+8,3), tabla que se corre 18,05 (+11,7),
papel 18,30, whoosh al inserto, pop "2 entrañas, para nadie", whoosh + stinger + 4 pops del cartel (coinciden con "Un sistema",
"de comandas", "más tarde…"), whoosh del iris 23,58, toques del celular, Enviada, whoosh a Q2, ding + pop de la mesa 9 28,79,
pop rótulo Q2, rojo mesa 12 31,36 (+10,7; cuadro 31,25 ya rojo), aviso 31,66 (+9,0), Lista 32,36 (+6,5), aviso 4 32,61 (+6,6),
pop "¿Hay entraña?" 33,66, stock 34,26, agotada 35,94, platos Q5 36,79/37,04, Entregada 38,32, tic por renglón del panel (5 a
0,22 s; cuadros 39,25-40,13 ✓), tabla por costumbre 40,83 (+16), pop COMANDA 42,99 y línea chica 44,70.

## Defectos

### Gravedad alta
Ninguno.

### Gravedad media
M1. **40,13-40,53 · el último renglón del panel ("Entraña: agotada a las 21:50") dura 0,40 s** antes del corte a Q6
   (`renders/qa-sonido-r2/panel-30fps.png`: aparece en el cuadro 8 = 40,13, corte en el 20 = 40,53). Es el único dato de stock
   del panel y no se llega a leer (4 renglones previos aparecen cada 0,22 s, el quinto queda sin tiempo). Esperaría ≥ 0,8 s de
   panel completo: `T.q6 = panel + 1.7` (hoy +1.3, +0,4 s). Es además la parte 2 que hace falta para llegar al 50 % (ver abajo).

### Gravedad baja
B1. 42,97-46,02 · tarjeta de cierre 3,03 s (techo 3). r5 termina 45,82: `DUR` -0,05 (cola 0,15) la deja en 2,98 sin cortar la voz.
B2. 0,15 y 24,08 · "Dos" sigue oyéndose "vos" en el mp4 (en el stem no): `partes/procesar.sh` l. 6, el `silenceremove` de s1
   recorta el arranque de la /d/ sonora (s1.wav pasa de -55 a -12 dB en 20 ms). Agregar `start_periods` más permisivo o 40 ms de
   pad antes del recorte (`adelay`/`apad` al principio) y mover `T.s1` 0,04 antes. La burbuja lo dice escrito: no frena la entrega.
B3. 6,13-6,87 · el rótulo "La comanda de la mesa 9" aparece sin pop (todos los otros rótulos tienen) y queda 0,73 s
   (`renders/qa-sonido-r2/rotulo-mesa9.png`). Pop en su entrada (~6,13, -41).
B4. 17,6 · el rótulo "2 entrañas jugosas, listas" entra con el corte a P6 sin pop ni whoosh (hoja-1, 17,50-17,75). Pop -41.
B5. 32,36-32,61 · "Lista ✓" y el aviso de la mesa 4 son las acciones más débiles del reel (+6,5 dB sobre la cama, techo -46/-47).
   Subirlas 3 dB (siguen por debajo del techo -31 de la mezcla en tramos sin voz).
B6. 42,99 y 44,70 · los pops de COMANDA y de la línea chica quedan 2-4 dB sobre la voz de Raúl que suena encima: no se oyen.
   Aceptable (la voz manda); si se quiere, adelantar el pop de la línea chica a una pausa de r5 (44,1-44,2 no tiene pausa: dejar).

## Ritmo · parte 2 + cierre al 50 %
Hoy: parte 1 0-21,46 · cartel 21,46-23,78 · parte 2 + cierre 23,78-46,02 = 22,24 s (48,3 %). Ojo con la cuenta: cortar x de la
parte 1 da 22,24 / (46,02 - x): con 0,5 s → 48,9 %, con 1 s → 49,4 %; el 50 % pide 1,6 s solo de la parte 1. Por eso propongo
**~0,8 s de la parte 1 + 0,4 s devueltos a Q6 (M1)** → 45,6 s y 22,64 / 45,62 = **49,6 %**.

Recortes de la parte 1 (ninguno toca la pausa 14,35-15,05, la de 19,35-19,65 ni el rótulo "2 entrañas, para nadie" de 1,15 s):
| # | tramo (s) | cambio | ahorro | qué se pierde |
|---|---|---|---|---|
| 1 | P3 6,85-7,25 | `T.s2 = p3 + 0.25` (hoy +0.40) | 0,15 | 0,15 de la mesa vacía antes de "¿Y lo nuestro?" (el chip 22:05 sigue 0,25 s antes de la voz y todo P3) |
| 2 | P3→P4 8,74-9,09 | `T.p4 = mira + 0.2` (+0.3) | 0,10 | Fabián saliendo de cuadro (hoja-0, 8,75) |
| 3 | P4b 10,90-11,18 | coma de f3 de 0,28 a 0,15 s (silenceremove `stop_duration=0.15` en f3, `procesar.sh` l. 11) | 0,13 | nada ("Raúl, ¿y la de la nueve?" sigue con su coma) |
| 4 | P4c→P5 12,83-13,28 | `T.p5 = tira + 0.25` (+0.40) | 0,15 | 0,15 s de la cara de Raúl después de "¿Qué nueve?"; el chisporroteo sigue sonando sobre el corte a 22:40 (queda bien: la carne recién al fuego cuando ya se están yendo) |
| 5 | P6b 18,65-19,35 | inserto del papel engrasado `T.p6c = p6b + 0.55` (0.7) | 0,15 | nada: el papel ya se vio entero en P1 y en P2b; 0,55 s alcanza para reconocerlo |
| 6 | P6 17,6-18,05 | `T.levanta = p6 + 0.35` (0.45) | 0,10 | el rótulo "2 entrañas jugosas, listas" queda 0,95 s (4 palabras) |
| | **parte 1** | | **0,78** | 21,46 → 20,68 |
| 7 | Q6i 39,18-40,53 | `T.q6 = panel + 1.7` (M1) | **+0,40** | gana: el panel completo 0,8 s |
| | **total** | | | **46,02 → ~45,64 s · parte 2 + cierre 22,64 s = 49,6 %** |
Si se quiere el 50 % justo: además `T.p6 = p5c + 1.0` (hoy 1,15; rótulo de $ 6.000 1,0 s y campanita a `p5c + 0.75`) → -0,15 y 50,0 %;
es el corte más arriesgado (la cuenta del rótulo tiene 8 palabras), por eso va aparte. No recortar: la libreta de P1 (el pedido es el
callback de Q1), la caída del papel (P2b, es el objeto del chiste) ni el silencio antes de los dos remates.
Los SFX cuelgan de `T`: se corren solos; revisar campana (`T.campana`) y los insertos 3D con offsets propios.
