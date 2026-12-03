# tienda-paysandu · revisión de sonido y ritmo · ronda 1 (revisor independiente)

Material: `renders/tienda-paysandu-final.mp4` (49,00 s, 1080x1920 30 fps, AAC 48 kHz estéreo), `assets/audio/mezcla.wav`,
`stem-voz.wav` / `stem-resto.wav` (03:44, anteriores al render de 03:59: son los de la mezcla del mp4; mezcla -14,0 LUFS =
mp4 -14,0), `assets/voice/*.wav`, `partes/rec/*` (tomas recortadas), `gen.mjs` (lista de SFX y tiempos). Medido con ffmpeg
(ebur128, astats, silencedetect), cruces por cero en Python puro, STT de Google con `herramientas/tiempos.mjs` (con contexto
del guion) y con una copia SIN contexto (`renders/qa-sonido-r1/stt-libre.mjs`, para que el sesgo no "corrija" lo que se
oye). Cuadros cada 0,25 s (`renders/qa-sonido-r1/c025/`, hojas en `renders/qa-sonido-r1/hojas/h0..h8.png`) y a 30 fps en
el inserto de la etiqueta (`renders/qa-sonido-r1/f30/etiqueta-p1i.png`). Tabla por tramos: `renders/qa-sonido-r1/tabla.txt`.
**No se escuchó con oído humano: todo es por niveles, envolvente, cruces por cero y STT.**

## Veredicto
**Sonido técnico: aprobado** (loudness, picos, voz/resto, techo de SFX). **Ritmo y legibilidad: 3 MEDIAS** (la etiqueta
"PAYSANDÚ" completa se ve 0,23 s, cierre de 3,46 s, duración 49 s) y varias BAJAS. Ninguna ALTA de sonido.

## Mezcla
- **Integrado -14,0 LUFS**, **true peak -4,5 dBTP** (muestra -4,96 dBFS), LRA 4,3 LU, flat factor 0: sin clipping. Está
  2,5-3 dB por debajo del techo de -1,5: margen de sobra (el limitador del bus deja la mezcla en -4,2 dBTP).
- **Voz contra música + SFX** (momentánea 400 ms, máximo por tramo de 0,5 s, stems con la ganancia del bus): mínimo **+7,8 LU**
  en 36,0-36,5 (cola de "…mi nieta?" de Q4 contra la vibración / notificación / timbre que arranca en 36,25); +10,2 en 33,5
  (arranque de g1 sobre la cola de la impresora). Con habla plena nunca menos de +14,9 (38,5). Mediana ~+22 LU. Ningún tramo
  con voz por debajo de 6 LU.
- **Techo por efecto** (tramos sin voz del mp4 final): máximo **-31,4 LUFS** (31,5 s, impresora), 32,5 -31,7, 6,0 -32,2
  (reloj + glitch). Ninguno pasa -31.
- Música: pizzicato con duck bajo las voces; en la parte 1 el resto queda en -35/-42 (muy al fondo, quizá demasiado: la
  cama casi no se percibe bajo diálogo continuo; no es defecto). En el remate baja a -47/-50: bien.

## Pausa antes del remate
"…no tocaron el timbre." termina en **11,83** y "Tocaron." arranca en **12,29**: **0,46 s** de silencio de voz, con corte a
primer plano de Paola en 11,87, la música bajada (resto -42 → -47) y nada encima. La pausa está y se lee; el plan pedía
~0,6 s (ver BAJA 1). Dentro de pa4 queda la pausita "Tocaron. / En Paysandú." (≈0,45 s): bien para el remate seco.

## STT por parlamento (archivo final suelto · con contexto / sin contexto)
- pa1 "Graciela paysandú 1234" ✓ · pa2 "Y esa/esta transferencia de quién es" ✓ · pa3 "ya llegó Graciela" ✓ · g2 ✓ · pa4
  "tocaron en paysandú" ✓ (sin contexto: "chocaron en paysandú", ver BAJA 4) · mi2 "Colonia 1450" (no oye la "Y" inicial,
  aceptable) · narrador ✓ · g4 ✓ · g5 ✓ · pa6 ✓ · mi4 "Y yo que me puse championes" ✓ · pa7 "Comenta envíos…" ✓.
- **"Lacalle Pou": no aparece en ninguna pasada.** g3 se oye "Paola en la calle" (con y sin contexto); la toma 08-a, no
  elegida, se oye "Paola es la calle" (ver BAJA 3).
- **"De Graciela. Entró paga." (mi3):** sin contexto **"de Graciela entró paga" ✓**. Con contexto pierde el "De" (es el
  alineador, no la voz). Resuelto.
- **"Pao" (g1, 04-graciela-c):** el STT no lo transcribe en ninguna toma ni recortado solo (0-0,55 s). Hay 0,33 s de voz y
  0,20 s de pausa antes de "¿cuándo…", compatible con "Pao,"; el STT no tiene "Pao" como palabra. **No verificable por STT,
  escuchar** (BAJA 5).
- **"llevala" (pa5, 10-paola-a):** STT oye "Esa sí va la voz caminando" / "es así va la voz"; las tres tomas dan "se va la
  voz". Análisis de la fricativa: la "s" de "Esa" (0,11-0,17 s) tiene ~16.200 cruces/s y -29 dB; la consonante de "lle-"
  (0,25-0,33 s) tiene ~11.900 cruces/s y -17 dB: más grave y 11 dB más fuerte, es una [ʃ] ("shevala", yeísmo rehilado
  rioplatense), no una [s]. Un uruguayo oye "shevala vos" = "llevala vos". El STT confunde [ʃe] con "se/sí". **Aceptable,
  con riesgo residual: confirmar de oído** (BAJA 2).

## SFX contra lo que pasa en pantalla
Cubierto: pop del cuadro 0 y de la burbuja muda, marcador en P1/P1i/P2c/P5, whoosh en cada corte, 3 tics en las
transferencias (3,9-4,2), 6 tic-real con el reloj (5,94-6,5) + glitch con el rótulo rojo, whoosh-short + tick en cada audio
de Graciela, ding del "Entregado" (8,72), whoosh doble del viaje de la cajita + book_place al llegar + pops de Paysandú
(15,5), del rótulo de km (15,75) y del "Reenvío" (16,22) con glitch, stinger + whoosh + 4 pops del cartel, teclas en los 4
campos (24,18-25,64), pop del pin (25,78), toque en Pagar, ding del Pagado (26,33), tick + pop del panel (29,1-29,4),
impresora x3 (30,77-31,41), pop de la etiqueta (31,67), 6 tics + ding del contador (32,57-33,67), vibra + notificación
del aviso (35,3-35,5), timbre (36,25), interruptor de la lámpara (38,36), ropa + madera al sentarse (43,43), pops del cierre.
Falta: pop del rótulo "La dirección en campos, con el mapa" (entra en 24,5 sin sonido; BAJA 6). Faltan "rasgado/papel"
(abrir la caja) y "ruedas" del carro del plan, pero esos planos no existen en el render: no aplica.

## Escenas de más de 3 s sin cambio
Ninguna en la parte 1 ni en la 2: algo cambia cada 0,7-2,4 s (lo más largo: primer plano del remate 11,87-14,40, 2,5 s, a
propósito; Q5b 43,43-45,51, 2,1 s). El cierre es el único tramo de 3,46 s (MEDIA 2).

## Defectos

### MEDIA 1 · 2,93-3,15 s · `renders/qa-sonido-r1/f30/etiqueta-p1i.png` · "PAYSANDÚ" completo en la etiqueta: 0,23 s
El inserto de la etiqueta dura 2,23-3,15 (0,92 s) y la letra se escribe de a una: "Ciudad: PAYSANDÚ" entero recién en ~2,93
y se corta a Paola en 3,15. El plan lo marcaba como el riesgo principal: "El chiste depende de leer 'Ciudad: PAYSANDÚ' en
P1: inserto ≥ 50 % y ≥ 1,3 s". Sin sonido el que mira no llega a leer que Mica escribió la CIUDAD (el plano P3 del carro, que
la volvía a mostrar, se sacó). El mapa de P4b ayuda, pero el remate pierde su preparación. Esperaría la palabra entera
quieta ≥ 1,0 s (que escriba más rápido, o retener el inserto hasta ~3,9 bajando el arranque de "¿Y esta transferencia…?"
con voz en off sobre la etiqueta).

### MEDIA 2 · 45,51-48,97 s · `renders/qa-sonido-r1/c025/f182.png`…`f195.png` · cierre de 3,46 s
CLAUDE.md: cierre ≤ 3 s. pa7 dura 3,16 s + 0,12 de entrada + 0,15 de cola. Esperaría ≤ 3,0: pa7 con atempo ~1,08 (hoy 1,03)
o arrancar la tarjeta más pegada al final de "championes" (hoy +0,15 s de hueco + 0,12).

### MEDIA 3 · todo · duración 49,0 s
Con diálogos el techo es ~45 s (CLAUDE.md, "El guion"); el plan apuntaba a 45,6. La parte 1 es 20,98 s (techo del plan 20,5)
y la parte 2 + cierre 25,5 s. Lugares donde se puede sacar sin tocar remates: el inserto del aviso + timbre (35,47-38,31,
2,8 s), la lámpara (38,31-39,16), Q3 impresora (30,67-33,72, 3,05 s mudo), y la entrada del cartel. No bloquea si el
coordinador acepta 49 s, pero hoy el visionado medio pesa más que el contenido.

### BAJAS
1. 11,83-12,29 · pausa antes de "Tocaron." de 0,46 s (plan ~0,6). Funciona; subirla a 0,6 daría más aire al remate.
2. 18,93-19,4 · "llevala": STT oye "se va la / sí va la" en las 3 tomas; la fricativa medida es [ʃ] (rioplatense). Escuchar.
3. 14,6-16,7 · g3 se oye "Paola **en** la calle" (toma 08-c). La toma 08-a se oye "Paola **es** la calle": más clara si
   suena igual de bien. Nada de "Lacalle Pou" en ninguna.
4. 12,27 · pa4 sin contexto se oye "**Chocaron** en Paysandú". Con contexto bien; es el remate: confirmar de oído que la
   T se oye.
5. 6,70 / 33,82 · "Pao," no verificable por STT (ninguna toma); hay 0,33 s de voz antes de la pausa. Escuchar.
6. 24,5 · `c025/f098.png` · el rótulo "La dirección en campos, con el mapa" entra sin pop (los otros rótulos lo tienen).
7. 24,25-26,73 · `c025/f097.png`…`f106.png` · la burbuja "Departamento: Montevideo. Que quede clarito." se ve 23,5-24,4
   (≈0,9 s para 6 palabras) y la tapa el rótulo mientras Graciela todavía dice "Que quede clarito" (~25,9-26,7). Sin sonido
   apenas se lee; esperaría la burbuja hasta el final de g4 (o el rótulo en otro lugar).
8. 4,99-5,84 · "De alguien que compró." en burbuja muda 0,85 s: corto para leer y es el único chiste de la parte 1 sin voz,
   mientras su callback "De Graciela. Entró paga." sí va con voz. Asimetría que debilita el callback; si se recupera
   tiempo (MEDIA 3), volver a la voz de 03-mica-a.
9. 5,84-6,62 · el rótulo rojo "38 direcciones a mano · 38 comprobantes" está 0,78 s (plan: cada rótulo ≥ 1,2 s).
10. 33,82-35,72 · en Q4 Graciela graba en su living pero suena el mismo audio con filtro de chat de la parte 1 y la burbuja ya
    no dice "Graciela · audio": se oye como teléfono aunque está en cuadro hablando. Menor (es el callback deliberado).
11. 8,75 · `c025/f035.png` · la palabra resaltada "llegó," lleva la coma adentro del recuadro verde (también "Paysandú."
    en 12,25 y "1450?" en 17,0: el signo dentro del recuadro). Cosmético.

## Ritmo de la parte 1 (0-20,98)
No arrastra: voz casi continua (solo 4,92-6,71 sin voz: la burbuja muda + el reloj, 1,8 s de transición al jueves que
funcionan como respiro), cortes cada 0,7-2,5 s, y el remate con su pausa y su primer plano. Si algo, es densa: 9 parlamentos
en 21 s con tomas aceleradas; el problema no es que arrastre sino que la preparación visual (MEDIA 1) y la burbuja muda
(BAJA 8) pasan demasiado rápido para leerse sin sonido.
