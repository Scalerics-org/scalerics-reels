# Revisión SONIDO Y RITMO · dist-la-nuestra · ronda 1

Medido sobre `renders/dist-la-nuestra-final.mp4` (52,87 s, 15 fps), `mezcla.wav`, los stems, `assets/voice` y las tomas crudas. **Nadie escuchó el audio**: es onda, espectro, niveles, cuadros y el STT ya hecho (`medidas.tsv`; no se volvió a llamar). Hojas y scripts en `renders/qa-sonido-r1/`.

**Veredicto: 0 ALTA, 4 MEDIA, 8 BAJA.** Una sola toma para regenerar: "¿Qué otra?".

## MEDIA
1. **"¿Qué otra?" (17,12 y 39,28 s; el mismo audio): la "Qu" casi no está.** (`esp-que-otra.png`, `esp-mezcla-remates.png`)
   - La sílaba existe: hay estallido de "k", vocal "e" (F2 ~2200 Hz) y paso a la "o". No es "otra" a secas.
   - Pero la "k" está a -37,8 dB, 24 dB debajo de su vocal, y "tra" cae a -24 dB con voz rasposa (~70 Hz). El STT oyó "otra" en las dos tomas. Es la pregunta de los dos remates.
   - **Regenerar, 2 o 3 tomas (~1 s de STT cada una; van 103 de 300).** Texto: `¿Qué… otra?` Voz Algenib. Tono: "Dueño de una distribuidora mayorista uruguaya de 58 años, voz grave. Pregunta despacio, porque ya sospecha algo horrible. Dice las dos palabras separadas y claras: QUÉ, con la k bien marcada, y OTRA, sin tragarse el final. Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural." Elegir una en la que el STT oiga "qué otra".
   - Si ninguna sale: usar `09-ruben-b`. La "k" está 17 dB más fuerte (-20,5) y "tra", 8 dB (-16,5). El STT también le oyó "otra", así que mejora pero no es seguro.
2. **La plata (19,66 y 20,36 s) entra sin golpe que se oiga en un celular.** `impact-bass-1` está casi todo debajo de 300 Hz (-29 a -32 dB ahí; -52 dB entre 300 Hz y 6 kHz), y encima suena "Corrimos solos." a -12 dB. En "− $ 96.000" el efecto no sube nada en la banda del celular (+0,8 dB).
   Arreglo: sumar un golpe con medios (`k-book_place_1` o `bsb-palmada`) en los dos rótulos, y pasar el segundo a la pausa de la voz (20,71-20,95 s): `T.rot2` ≈ 20,73. El "− $ 96.000" queda 1,6 s; si hace falta más, alargar P4.
3. **"Nos cuesta $ 470" dura 0,53 s (11,40-11,93).** Es el dato que explica que venden a pérdida, no lo dice ninguna voz, y aparece 0,2 s después del "$ 420". No da el tiempo de leer los dos. (`f/tira-P2c.png`)
   Arreglo: rótulo en `T.baja3 + 0.2` y P2c de 1,04 a ~1,6 s, para que quede ≥ 1,1 s. El tiempo sale del punto 4 y de Q2c (el "Pedido ✓" está quieto 1,1 s, 35,47-36,53).
4. **El cierre es de lo más apurado del reel (49,46-52,72 s).** r21 va a 1,21: 7,8 sílabas por segundo contra 5-7 del resto. Es la acción que se pide. Además arranca 0,25 s después de "Había que probar.".
   Arreglo sin toma nueva: cortar r21 después de "cómo funciona" (~2,22 s de `r21.wav`; ahí el tono ya cae) y bajar el tempo a ~1,08. Queda en ~2,5 s y el cierre baja de 3,38 a ~2,7 s. "Para tu distribuidora" sigue en la tarjeta. Si se prefiere la frase entera: tempo 1,12, +0,26 s.

## BAJA
5. **El fibrón pisa la cola de "primero." (10,10-10,22 s).** Único tramo debajo de 6 LU: 4,5. Arreglo: `T.baja2` +0,12 s.
6. **"Ahora sí. Salimos primeros." (42,25 s) va rápida:** 7 a 7,8 síl/s, con tempo 1,11, para una frase satisfecha que responde a "Corrimos solos. Y salimos segundos." (5,2). Arreglo: tempo 1,0 (+0,18 s).
7. **El "0" (42,31 s) aparece y suena debajo de la voz:** el tilde está a -36 dB contra -14. Es el dato de la solución. Arreglo: `T.cero` en q4+0,12 y r17 en q4+0,45.
8. **"Mandar pedido" pasa a "Pedido ✓" sin toque (35,25 s).** Los otros dos botones llevan pulso y clic; este, solo el ding. Arreglo: pulso y `click-soft` en ~35,15.
9. **En las pausas el "aire" es más grave y más fuerte que la música que se corta.** Total ancho: música -43 a -47 dB, pausa -40 a -42 (18,2; 40,4; 48,0 s), casi todo debajo de 300 Hz. En un celular el corte sí se nota (de -44/-47 a -55 en 300 Hz-6 kHz); con auriculares queda un zumbido. Arreglo: pasaaltos de 150 Hz al aire o bajarlo 8 dB.
10. **Remate final sin respiro:** entre el fin de "probar." (49,24 s) y "Comentá" (49,49 s) hay 0,25 s. Arreglo: 0,45 s.
11. **La mano de Nico y Graciela (11,44 s) casi no suena:** +2,7 dB, tapada por el glitch del "$ 420". Arreglo: correrla 0,15 s o subirla 3 dB.
12. **"Avisado · Le llega por WhatsApp" dura 0,7 s (29,40-30,13)** mientras sigue a la vista el aviso ámbar. Arreglo: +0,25 s, sacados de 28,3-29,2 (quieto).

**Aviso:** este MP4 está a 15 fps; el que se entregue tiene que salir a 30.

## Las tomas pedidas
- **"La nuestra." (n10): queda.** El STT la oyó bien. "La nues" es clara; la "s" es suave (-31 dB) y "tra" baja a -20,5, normal en un dato dicho bajito. La otra toma es peor: "tra" casi no se oye. (`esp-la-nuestra.png`)
- **"La de verdad." (a18): queda, a tempo 1,0.** Las cuatro sílabas están separadas y parejas (-14 a -19 dB), con el tono más alto en "dad". A la b el STT le oyó "la verdad". (`esp-la-de-verdad.png`)
- **"Comentá" (r21): parece aguda.** "tá" tiene el tono más alto (~280 Hz) y es 5 dB más fuerte que "men". El "comenta" del STT no prueba nada sobre el acento. Indicio por onda. (`esp-comenta.png`)
- **"Te atiende Nico." (a15): queda.** "Te a" se dice en una sílaba de 0,11 s, fuerte (-15 dB); es la unión normal. La "N" es una nasal clara. (`esp-te-atiende.png`)
- **"A ver quién se funde primero." (r6): el corte de "Bajale." está limpio.** Empieza en la "A", sin resto de "le". Es rápida de origen (7,5 síl/s, sin acelerar).
- **Aceleradas** (`esp-aceleradas-1.png`, `-2.png`): sin cortes ni ecos visibles del `atempo`. No hay que regenerar ninguna.

| voz | tempo | síl/s | veredicto |
|---|---|---|---|
| a16 "¡Jefe! Le saqué Walter…" | 1,22 | 5,2 | bien |
| r21 cierre | 1,21 | 7,8 | punto 4 |
| n7 "¡Jefe! Le saqué Graciela…" | 1,19 | 6,7 | bien |
| n2 / a5 "Jefe, hay otra distribuidora." | 1,18 | 6,9 / 6,7 | bien, y parejas entre sí |
| a8 "Jefe… la otra me sacó…" | 1,17 | 6,7 | bien; conserva la pausa después de "Jefe" (0,28 s) |
| r11 / g12 / r17 | 1,14 / 1,13 / 1,11 | 5,2 / 4,9 / 7-7,8 | bien / bien / punto 6 |

## Lo que está bien
- -14,0 LUFS, pico real -3,1 dBTP, sin clipping. El MP4 suena igual que la mezcla (diferencia ≤ 0,2 dB; loudnorm lineal).
- Voz sobre el resto: mediana 26,6 LU; mínimo 4,5 solo en 10,5 s. Tramos sin voz: máximo -31,4 LUFS.
- Ninguna muestra en cero en las 21 voces; sin clics de empalme. Los avisos del detector caen en estallidos de consonantes.
- Pausas: "¿Qué otra?" 0,68 s antes; "La nuestra." 0,48; "La de verdad." 0,56; "Había que probar." 0,40.
- "¿Qué otra?", "La nuestra.", "La de verdad." y "Había que probar." aparecen con su voz, nunca antes. Las de dos tiempos cambian cuando suena la segunda mitad.
- Fibrón, carpeta, puerta, vibración, toques, aviso ámbar y stinger caen en su acción (≤ 1 cuadro) y se separan del fondo.
- Oído contra guion: aparte de "¿Qué otra?", las diferencias de las tomas elegidas son menores ("a la otra" / "la otra"; "Walter" / "gualter"; "Nico" / "mico"; "Comentá" / "comenta").
- Ningún plano pasa 3 s sin un cambio. El tramo más largo sin voz es Q1 (26,4-31,15 s, 4,7 s), con cinco cambios de pantalla y sonido en cada uno.
