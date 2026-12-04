# corralon-cuenta · revisión de sonido y ritmo · ronda 3 (revisor independiente)

Medido sobre `renders/corralon-cuenta-final.mp4` (21:44; video 45,767 s / 1373 cuadros, audio 45,781 s). Stems
`assets/audio/stem-voz.wav` + `stem-resto.wav` verificados contra la mezcla actual: reconstruí la cadena (suma → +6 dB →
acompressor del bus → +1,7 dB → alimiter 0,8) y el residuo contra `mezcla.wav` es -86 dB (correlación 0,99999999); la
mezcla contra el audio del MP4, -28,6 dB (AAC), desfase 0. STT: Speech-to-Text de Google es-UY **sin speechContexts**,
3 alternativas, sobre tramos del MP4 final (script en el scratchpad del revisor, `sonido-corralon-cuenta-r3/stt.mjs`).

## Números (MP4 final)

| medida | valor | vara | ok |
|---|---|---|---|
| integrado | -14,0 LUFS (loudnorm: -14,05) | -14 | sí |
| true peak | **-1,49 dBTP** (sobremuestreo 4x; ebur128 -1,5; un solo instante, 9,89 s, ataque de "Te lo descuento.") | ≤ -1,5 | **0,01 dB arriba** (ver 5) |
| sample peak | -1,69 dBFS, flat factor 0, 2 muestras en el pico | sin clipping | sí |
| LRA | 5,0 LU | | |
| voz − resto, tramos de 0,5 s (medir.py) | mediana +24,6 LU, mínimo +4,5 en 18,5 s | ≥ 6 | sí (artefacto, abajo) |
| voz − resto, 50 ms con voz > -30 dB | 19 ventanas < 6 dB, TODAS ataques o colas de palabra (voz 15-25 dB por debajo de su cuerpo); el cuerpo de cada palabra está 18-30 dB arriba del resto | ≥ 6 | sí |
| tramos sin voz, máximo | -32,2 LUFS | ≤ -31 | sí |
| duración | 45,77 s | ~45 con diálogos | casi |
| cierre (C 42,86 → 45,77) | 2,91 s; tarjeta CUENTA desde ≈ 43,1 | ≤ 3 | sí |

El +4,5 de 18,5 s es la ventana de 400 ms que agarra la cola de "Firmá acá." (la voz termina en 18,17; desde 18,20 el stem
de voz es silencio digital): no hay voz que tapar.

## Sincro burbuja / voz (T de `tiempos3d.js`; la burbuja y su pop salen en T − 0,04)

Todas las líneas: la voz arranca 0,02-0,10 s después de la burbuja (m1 +0,05 · g2 +0,06 · m3 +0,06 · g4 +0,05 · m5
+0,06 · g6 +0,08 · p7 +0,04 · m8 +0,06 · p9 +0,06 · g10 +0,05 · narrador 19,35 · p7b +0,04 · g12 +0,06 · p9b +0,06 ·
g10b +0,05 · m13 +0,06 · t14 +0,05 · g15 +0,06 · t16 +0,06 · g17 +0,06 · m18 +0,06 · g19 +0,06). Segundas mitades
(CORTE) en el hueco real: m1 0,92/voz 0,98 · p7 12,77/12,86 · p7b 22,40/22,49 · m13 30,71/30,79 ("¡Ah!" termina 30,68)
· t14 33,51/33,60 · t16 37,99/38,04 · m18 41,78/41,85. Sin desfases.

## Huecos entre parlamentos (fin de voz → arranque del siguiente, stem de voz, umbral -40 dB)

m1→g2 0,17 · g2→m3 0,20 · g4→m5 0,45 · m5→g6 0,84 · p7→m8 0,36 · m8→p9 0,18 · p9→g10 0,77 · p7b→g12 0,20 ·
g12→p9b 0,16 · t14→g15 0,30 · t16→g17 0,52 · **m18→g19 0,17**. CLAUDE.md pide 0,35-0,6 s entre parlamentos.

## STT sin contexto (tramos del MP4)

| línea | 1.ª alternativa | otras |
|---|---|---|
| m1 | "Gustavo Quién es Pepe" | |
| g2 | "tú peón" | tu peón |
| m3 | "yo no tengo ningún Pepe" | |
| g4 | "firmó acá" | |
| **m5 (toma nueva)** | **"eso es un resorte"** | esos un resorte · esto es un resorte |
| g6 | "Te lo descuento" | |
| p7 (P5) | "buenas 40 Portland la cuenta de lo de Mónica" | **a cuenta** (2.ª) |
| m8 | "Y vos quién sos" | |
| p9 (16,25) | "Pepe" en 16,10-16,85; con más margen (15,9-17,0) sale "bip" / Pepe | archivo solo: vacío |
| g10 / g10b | "firma acá" / "firma acá" | |
| narrador | "una cuenta Clara más tarde" | |
| p7b (Q1) | "buenas 40 Portland a cuenta de lo de Mónica" | |
| g12 + p9b | "nombre Pepe" | p9b sola: vacía |
| m13 | "a ese es Pepe" | Ah Ese es Pepe |
| t14 | "12 hierro del 8 a cuenta de lo de Mónica" | hierros (2.ª) |
| g15 | "no figuras" | |
| **t16** | **"bueno Pau yo"** (37,10-38,70) · "bueno pago yo" con más margen (37,0-38,9) | archivo solo: "bueno pago yo" |
| g17 | "algo para descontar" | |
| m18 | "nada Ya conozco a Pepe" | |
| g19 | "Comenta cuenta y te mando cómo funciona para tu corralón" | |

## Defectos

1. **Media · 42,75-42,92 s · el "remate del remate" no respira.** "Nada. Ya conozco a Pepe." termina en 42,75, el corte
   al cierre entra en 42,86 y "Comentá CUENTA…" arranca en 42,92: 0,17 s entre el último chiste y el pedido. Es el hueco
   más corto del reel justo donde tendría que caer la risa (en r2 el cierre arrancaba antes, pero ahora con g19 a
   atempo 1,12 todo el cierre se apretó contra m18). ESCUCHAR 41,8-43,5: si "Comentá" pisa la sonrisa de "Pepe",
   **Cambiar:** correr C/g19/palabra/cierre +0,35 s (hueco ≈ 0,5 s, con la carretilla o un ambiente bajo en la pausa) y
   recuperar esos 0,35 s antes, sin tocar remates: p. ej. el hueco m3→g4 del montaje P2 (2,34 s de voz muda,
   4,48-6,82) o el de g10b→m13 (2,26 s, 27,49-29,75). Mantiene 45,77 s y el cierre en 2,91 s.

## Bajas

2. Baja · 9,89 s · true peak -1,49 dBTP (vara ≤ -1,5): 0,01 dB, un solo instante (ataque de "Te"). Cambiar: en
   `paso10.sh` loudnorm con `TP=-1.7` (el AAC sube ~0,2 dB lo que loudnorm estima: estimó -1,67, quedó -1,49).
3. Baja · 45,77 s de duración (con diálogos hasta ~45). Mejoró (46,0 → 45,77). Si se aplica el 1, no cambia.
4. Baja · ESCUCHAR 37,23-38,56 · "Bueno. Pago yo." el STT oye "bueno Pau yo" en el tramo ajustado del MP4 (bien con
   más margen y en el archivo solo). La burbuja "Pago yo." lo salva; si "pago" suena "pau", retomar t16 con "pa-go"
   marcado.
5. Baja · ESCUCHAR 16,25 y 25,27 · "Pepe." suelto (p9) el STT lo da vacío o "bip" sin contexto (en contexto, "nombre
   Pepe", bien). Es una palabra sola con burbuja grande; anotar solo si suena raro.
6. Baja · 0,17-0,20 s entre m1→g2→m3, m8→p9, p7b→g12→p9b (CLAUDE.md: 0,35-0,6). Son ping-pong de comedia y cada uno
   tiene su corte de plano; ESCUCHAR que no suenen pisados.
7. Baja · 41,30-43,06 s · la carretilla de Pepe sigue rodando (loop hasta T.c + 0,2) cuando Pepe ya se frenó (≈ 41,3) y
   saluda; y la cola entra 0,2 s en el plano de cierre (42,86-43,06). Cambiar: `carretilla(T.q4m, T.q4m + 0.35, -47)` y
   un golpe seco de patas de carretilla en ≈ 41,35 (`madera-golpe` a -46).
8. Baja · 22,95-24,45 s (Q1) y 12,92-14,20 s (P5) · Pepe sigue empujando la carretilla y caminando en cuadro pero la
   carretilla y los pasos ya terminaron (carretilla hasta p7 + 1,3 / p7b + 1,3). Está bajo la voz de Pepe y a -43/-46,
   casi no se nota; Cambiar: extender `carretilla(...)` y `pasos(...)` hasta que Pepe se frena (≈ T.p7b + 2,8 en Q1;
   ≈ T.p7 + 2,2 en P5).
9. Baja · 11,67-16,17 s · P5 es un plano de 4,5 s (regla de 3 s); adentro cambia algo cada ≤ 2,3 s. Igual que r2.
10. Info · 16,66 s · la burbuja muda "…" sigue sin pop (igual que r2; vale si es a propósito).

## Ronda 2: resuelto o no

| r2 | defecto | estado |
|---|---|---|
| 1 | m5 "Eso es un resorte." se oía "esos hombres arte" | **resuelto** (toma g: "eso es un resorte" 1.ª alternativa sin contexto en el MP4) |
| 2 | 46,0 s | **parcial** (45,77 s) |
| 3 | sin paso en la frenada de Mónica | **resuelto** (paso-3 en ≈ 14,92) |
| 4 | "Comentá" con el acento a oír | **igual, ESCUCHAR** (el STT no escribe tildes de voseo; g19 a atempo 1,12 sigue saliendo "Comenta cuenta…", no "comienza") |
| 5 | P5 de 4,5 s | **igual** (ver 9) |
| 6 | "…" sin pop | **igual** (info) |

## SFX en acciones visibles
Revisado a 4 fps todo el reel y a 10 fps Q1 y Q4m. Tienen sonido: hoja (0,05), whooshes de cada corte, los 4 círculos
(tic + birome), golpe del dedo en la mesada (6,94), camión en la pausa, tachón con tiza, carpeta, carretilla y pasos de
Pepe, paso de la frenada, tela del cuaderno, birome del inserto, stinger y 3 pops del cartel, pájaros y teclas en Q1,
ding de encontrado/registrado/OK/Pagado, obturador de la foto, notificaciones, billetera, pop en CUENTA y en la línea
chica. Faltan solo los de 7 y 8 (bajos). Ningún SFX sintetizado.

## Veredicto
Mezcla dentro de la vara (−14,0 LUFS, sin clipping, voz 18-30 dB sobre el resto en el cuerpo de cada palabra, sin voz
≤ −32,2), salvo el true peak a −1,49 (0,01 dB, baja). Sincro burbuja/voz perfecta. El remate de r2 (m5) quedó resuelto.
Nada de gravedad alta. Lo único que conviene mirar antes de entregar es el 1 (el cierre pegado a "Ya conozco a Pepe"):
escucharlo y, si se pisa, correr el cierre 0,35 s sacando ese tiempo de un hueco mudo de la parte 1.
