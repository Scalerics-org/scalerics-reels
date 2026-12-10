# corralon-camion · revisión de SONIDO Y RITMO · ronda 1

Revisor independiente. Sobre `renders/corralon-camion-final.mp4` (48,43 s, 30 fps, AAC 48 kHz) y los stems
`assets/audio/stem-voz.wav` / `stem-resto.wav` (misma corrida de gen.mjs que `mezcla.wav`, 03:59). No se regeneró nada.
Cuadros con ffmpeg (cada 0,5 s y tiras de 10-30 fps en cada acción con SFX). Transcripción por línea con Speech-to-Text de
Google (`herramientas/tiempos.mjs`, clips cortados del stem de voz). No escuché el audio: lo de pronunciación sale del
STT y del análisis de energía y tono.

## Medidas (todas pasan)
- Final: **I -14,0 LUFS**, **true peak -1,8 dBFS** (≤ -1,5 ✓), astats pico de muestra -1,85 dB, sin clipping. LRA 6,5 LU.
- Voz contra resto (medir.py, ventanas pareadas de 0,5 s): mediana **+24,7 LU**, mínimo **+14,5 LU** (criterio viejo +13,2). Ningún tramo por debajo de +6 ✓.
- Tramos sin voz (medir-sfx.py sobre el mp4): máximo **-32,8 LUFS** (28,0 s, tablet/pin) ✓ techo -31.
- silencedetect (-50 dB, 0,12 s) sobre el final: ningún silencio muerto ✓.
- Arranque de cada línea (stem de voz) contra T de gen.mjs: todas entre 0 y 0,14 s después de su T (la cola de silencio de cada toma). OK.
- STT por línea (con pistas del guion): todas las líneas salen textuales: "Gustavo llegó la **arena**" ✓ (m6), "al de al lado" ✓, "son todos eucaliptos" ✓, "después del eucalipto" ✓ (c3, g4, m12), "Gustavo no se te pierde otra arena" ✓, "ya no mandame la ubicación" ✓, "Comenta reparto y te mando cómo funciona para tu corralón" ✓. Única desviación: c16 (abajo).

## Defectos

| # | Segundo | Gravedad | Defecto |
|---|---|---|---|
| 1 | 0-48,43 | **media** | **Duración 48,4 s**: pasa el techo de ~45 s para diálogo con personajes (CLAUDE.md, "El guion") y el ~47 del plan. Candidatos a recortar sin tocar chistes: P3h 6,23-9,14 (2,9 s con la hoja quieta, ver #6), la pista muda 36,49-40,00 (3,5 s sin voz: descarga + firma + foto + "Entregado") o 27,37-30,64 (3,3 s sin voz: tablet + aviso). |
| 2 | 32,75 → 33,46 | **media** | **El golpe de la pala llega 0,7 s tarde.** Pepe suelta la pala y cae al piso entre 32,70 y 32,80 (tira 32,4-34,4); `madera-golpe` suena en 33,46 (`fin("p15") + 0,05`), cuando la pala ya está tirada hace rato. Además es un golpe de madera: una pala que cae pide algo metálico/de herramienta en el piso. Anclarlo a `T.levanta + 0,55` (~32,77), aunque quede bajo "Suelto la pala" (con techo bajo). |
| 3 | 16,77 → 17,14 | **media** | **Pausa antes del remate "Al de al lado." de solo 0,37 s** (fin de "¿Viste?" 16,77, arranque de m8 17,14; el corte a la cara asomada es 17,0). Es el remate principal de la parte 1 y llega pegado; el plan daba ~0,9 s entre "¿Viste?" y "Al de al lado". Sugerido 0,6-0,8 s (Mónica sube en puntas, `k-tierra-2` en 16,82, silencio, remate). Opinable, pero es el chiste que tiene que pegar. |
| 4 | 38,26 | **media/baja** | **Obturador (`bsb-foto`) sin flash ni gesto de foto en pantalla.** Tira a 30 fps 38,10-38,60: Pepe sonríe y Cacho tiene el celular, pero no hay destello ni el celular levantado. O un flash blanco de 2-3 cuadros, o bajar el obturador. |
| 5 | 18,23-21,19 | **media/baja** | **Motor de camión (`bsb-camion`) sin camión en cuadro.** P5 muestra solo a Tito con la pala y la montaña; el "camión yéndose al fondo" del plan no se ve en ningún cuadro (18,0-21,2). Suena 3 s de camión que nadie ve. O que se vea el camión al fondo, o bajarlo/cortarlo a 1 s. |
| 6 | 18,18-19,48 | baja | **`bsb-pala` (paleada en arena) sin paleada**: Tito solo levanta la pala y saluda; el peón que palea no se ve. Acortar a un golpe corto en el gesto (18,3-18,4) o mostrar la paleada. |
| 7 | 6,23-9,14 | baja | P3h: 2,9 s sobre la hoja de reparto quieta (solo entra el rótulo en 6,58). No pasa 3 s, pero es el plano más largo sin cambio de la parte 1; un push-in lento al "después del eucalipto" subrayado le daría vida. |
| 8 | 35,44-36,50 | baja (a confirmar a oído) | **c16 "Era este eucalipto."**: el STT oye "era este **u**calipto" aun con la pista del guion (igual que en todas las tomas). Por la envolvente, "este" y "eucalipto" se funden (sinalefa "esteucalipto", natural en el habla) y "eucalip" dura ~0,28 s, más corto que en c3/c5/m12 (~0,5-0,8 s). Probablemente se entiende, pero es la palabra del remate de la parte 2: escucharla. Si suena "ucalipto", regenerar solo esa línea pidiendo "era este… eucalipto" con una micro pausa. |
| 9 | 45,54-45,85 | baja | **Cierre: Gustavo dice "Comentá" 0,3 s antes de que aparezca la tarjeta** (cuadros 45,54 y 45,64 sin tarjeta; entra con "REPARTO" a 45,85). La palabra del cierre tendría que estar en pantalla cuando arranca la frase: adelantar la entrada de la caja a ~45,50 y dejar el pop en REPARTO. |
| 10 | 45,54-45,95 | baja (a confirmar a oído) | "Comentá": el STT escribe "Comenta" (no marca acento, no es prueba). Por tono: "comen" ~45,63-45,84 con f0 ~110-130 Hz y "tá" 45,88-46,10 con f0 ~200 Hz y vocal más larga: apunta a acento en la última (voseo) ✓. Confirmar escuchando. |
| 11 | 11,84-12,04 | baja | Burbuja "Son todos eucaliptos." aparece 0,2 s antes de la voz (la toma c5 trae 0,14 s de silencio al principio). En un remate seco conviene que el globo y la voz entren juntos: T.c5 o el globo +0,15 s. |
| 12 | 0,0-0,5 y 45,5-46,5 | baja | Con voz encima, el "resto" (cama + SFX) llega a -30,1/-30,3 LUFS momentáneo (pasa por ~1 LU el techo de -31 que da CLAUDE.md por efecto). La voz igual queda +14 LU arriba; no molesta. Solo anotarlo. |
| 13 | 15,9-16,9 | baja | Mónica camina hasta la medianera (cuadros 16,0-16,9) sin pasos; en el resto del reel las acciones chicas tienen SFX. |
| 14 | 37,7-38,8 | baja | La descarga (`bsb-descarga`, 1,9 s) sigue sonando sobre la firma (Q4f desde 37,7), cuando la arena ya no se ve. Aceptable (el camión está al lado), pero cortar con fundido en ~37,9 dejaría más limpio el "tic" de la firma y el obturador. |

## Lo que está bien
- Pausa antes de "Son todos eucaliptos.": 1,24 s de grúa con viento y motor (10,80 → 12,04), sin música (se corta en 11,6): el remate respira ✓. Después, 0,6 s de silencio de viento antes de P4 ✓.
- Cartel 21,19-23,71 (2,5 s): stinger + Rasalgethi + pops en cada línea de texto ✓.
- SFX presentes y en sincronía en: whoosh a la cabina (4,99), vibración del celular (4,66), motor en ralentí (P3), papel de la hoja (6,21), grúa (9,34), toque/pin/ding de la tablet (27,5-28,6), aviso "Tu pedido salió" (29,15), camión que llega y ding del pin en Q3 (33,71 / 34,06), descarga con la arena que cae (36,88 / 37,48), firma (37,78), "Entregado" (38,78), codos en el mostrador (39,92), tics y ding del panel (44,26-44,74), pop en REPARTO (45,87). Altavoz filtrado en g4/g7 ✓.
- Burbujas en sincronía con la voz en todas las líneas (cuadros en el arranque de cada una), incluidas las de dos tiempos (m1 1,86; c3; g4 9,55; t17 40,96; g18 43,30) ✓.
- Cierre 2,94 s ✓ (≤ 3).

## Veredicto
Mezcla técnicamente aprobada (loudness, picos, voz sobre resto, techos). Para entregar: #1 (duración) a decidir por el
coordinador; #2 y #3 son los que más se notan con sonido (golpe tarde y remate apurado). #4/#5 son SFX sin acción visible.
#8 y #10 hay que confirmarlos escuchando: no los pude oír.
