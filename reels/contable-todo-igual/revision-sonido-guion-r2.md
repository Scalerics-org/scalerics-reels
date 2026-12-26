# Revisión sonido, ritmo, guion y datos · ronda 2 · contable-todo-igual
Sobre `renders/contable-todo-igual-final.mp4` (52,95 s, 15 fps), stems, `assets/voice`, tomas crudas y `portada.png`. Scripts, hojas y tiras en `renders/qa-sonido-guion-r2/`. Cuadros cada 0,5 s de todo el reel y tiras más densas de los pasajes clave; no se miró cuadro por cuadro (eso es de arte). **Nadie escuchó el audio**: es onda, espectro, formantes, niveles y el STT ya hecho.

**ALTA: 0. MEDIA: 1. BAJA: 9.** Por sonido, guion y datos se puede entregar; conviene arreglar la MEDIA antes del render a 30 fps.

## MEDIA
1. **9,99-12,41 · P4 no da tiempo a leer (lo trajo la corrección).** El primer rótulo pasó de "Rehacerlo 2 veces: 3 horas" a "Corregir, imprimir y ensobrar, 2 veces: 3 horas", y el tiempo quedó casi igual: 2,42 s el primero y 2,30 s el segundo, para 12 palabras y dos cifras, más tres sobres. Los "$ 4.500" se agarran; el porqué, que es lo que un contador discute, no. No hay voz que ayude. (`p4.png`)
   Arreglo: +0,5 s en P4 (`T.p5a = rot2 + 2.8`), sacándolos de la cola del panel (38,3-39,05, ya no cambia nada) y de la puerta vacía de Q3 (42,7-43,19). O acortar a "Corregir y reimprimir, 2 veces:".

## BAJA
2. **9,99 y 10,11 · los dos golpes de P4 siguen a 0,12 s** y suenan casi como uno. Si se alarga P4, el segundo rótulo a +0,4 s resuelve golpe y lectura; contar el tiempo desde ahí.
3. **17,8 s · "dijiste" (08-a) sigue casi sin "s":** ~40 ms de soplo a -33/-43 dB y ~60 ms de silencio antes de la "te". Aspirada es normal acá y el STT oyó "dijiste". No regenerar.
4. **47,04 · la lista de diciembre ya está abierta el miércoles 2**, y la descripción dice que llega "unos días antes de liquidar". Se acepta (así avisa altas durante el mes), pero no está dicho en ningún lado. Anotar en `fuentes.md` que la lista del mes queda abierta.
5. **47,4-47,66 · el toque en "+ Entró alguien" no abre nada.** Se pinta de verde y corta. Se entiende como elipsis. (`entro.png`)
6. **30,85-33,6 · no se ve dónde se cargan "6 días", "8 horas" y "desde setiembre"**, y "Faltó / licencia" queda en "Faltó" sin elegir cuál. Elipsis aceptable.
7. **Duración 52,95 s:** pasa el tope de 52 del plan (las notas dicen 53). Los recortes del punto 1 lo dejan igual; no alargar más.
8. **`guion.txt` y `plan.md` quedaron viejos:** todavía dicen "Ocho.", "Rehacerlo 2 veces" y "Faltó". No sale publicado.
9. **`ideas.md`, línea 356:** sigue "Novedades de diciembre"; el panel dice "Novedades de noviembre". Corregir al pasarlo a "Hechos".
10. **Portada:** la punta del sello sube a y ~268, apenas arriba del límite de 285; no se corta ninguna letra. Abajo, el "¿Todo igual?" termina en ~1.620: entra.

**Aviso:** el MP4 está a 15 fps. El que se publica tiene que ser el de 30.

## Mezcla, medida de cero
- **-14,0 LUFS; pico real -3,2 dBTP** (techo -1,5), sin clipping. Los stems alineados reproducen el MP4 (residuo -24,5 dB): la medición vale.
- **Voz sobre el resto, tramos de 0,5 s:** mínimo 10,3 LU (25,5 s, cola del narrador), mediana 26,5. Ningún tramo baja de 6. La peor ventana suelta de 400 ms da 6,8 LU (7,5-8,0 s, arranque del audio de Brian con la notificación).
- **Sin voz, el máximo es -31,0 LUFS** (10,0 s, golpes de P4): justo en el techo.
- Voces parejas: máximos de -11,2 a -13 LUFS en las frases enteras. Sin clics en las 18 voces.

## Tomas nuevas
- **"Todo igual." (02-h; 2,70 y 27,51 s): bien.** 0,91 s, "T" entera. La "d" cae de -10 a -23 dB (0,23 s); la segunda "o" se sostiene ~60 ms a -15/-17 dB, con el segundo formante todavía bajo (1.100-1.150 Hz), y recién después sube a la "i" (2.100-2.270 Hz). La "gual" tiene su "g" (-20) y su "a" (-13). STT: "todo igual". La primera "o" dura ~0,17 s: no quedó estirada pese al "Tooodo" del texto. Es el mismo archivo en P1 y Q1. (`m2.png`)
- **"¡Me dijiste «todo igual»!" (08-a; 17,25 s): bien.** El "todo" es más claro que en la 08-b: la "d" cae a -34 dB y la segunda "o" dura ~90 ms a -14 dB. La pausa de 0,1 s antes de "todo" está en silencio y no corta ninguna letra. (`a8.png`)
- **Sin confirmar de oído:** el timbre en el empalme de "Adri, una pavada:" y el acento de "Comentá" (el STT oyó "Comenta").

## Pausas de los remates
- **P5p (19,02 s):** 0,70 s hasta "Y sí."; la música cae de ~-42 a -53 dB (250 Hz-6 kHz), ~11 dB en 0,1 s.
- **Q4p (46,24 s):** 1,5 s hasta "Adri."; de ~-40 a -53 dB, ~12 dB. El toque de la lista cae en el medio y no la rompe.
- **"Todo igual." a "Ah, no.":** ~1,1 s, con "Nadia" en pantalla antes del "Ah, no.". Bien.

## Con ojos de contador
- **¿Se lo manda a otro? Sí.** "¿Alguna novedad?" / "Todo igual." es de todos los meses; FINAL, FINAL 2 y FINAL FINAL los reconoce cualquiera.
- **¿Pega el remate? Sí.** "Adri, me sobra uno." y los recibos de Octubre y Noviembre juntos (~1,9 s, legibles). "¿les guardo bizcochos?" ahora se lee y se oye entero. "Tengo una novedad." cierra mejor con la lista de Diciembre sin Rodrigo.
- **¿Se entiende sin sonido? Sí,** salvo el detalle de P4.
- **¿Qué compra? Claro:** llega por WhatsApp, se marca persona por persona, se confirma, el panel muestra quién falta y se le vuelve a escribir.
- **Fechas (2026):** 26/11 jueves, 27/11 viernes, 30/11 lunes, 1/12 martes, 2/12 miércoles. Correctas y en orden.
- **Cuentas:** 2 × 1 h 30 = 3 h; 3 × $ 1.500 = $ 4.500. Faltan 6 a 1 y "Confirmar". 3 novedades. 23 + 1 = 24 de 25, y Taller Rolo pendiente también en el cierre. Diciembre: cinco nombres, "faltan 5".
- **`fuentes.md`:** reabiertas hoy la ley 15.996 (máximo semanal, ocho horas) y la página del MTSS (cinco días hábiles, recibo, copia firmada): coinciden. Global Tax devolvió una pantalla de verificación: sin reconfirmar. EY, Datalogic y BPS no se reabrieron. El video no afirma leyes, plazos ni estadísticas.
- **`descripcion.txt`:** bien. SUELDOS en la primera línea, sujeto claro, licencias incluidas, no promete de más, videollamada y 6 hashtags.
- **Portada:** bien. El recibo y el delantal de Rodrigo cuentan el chiste, y coincide con el video.
- Ortografía, voseo y "setiembre" bien. Sin logos; el cartel no dice Scalerics.

## Ronda 1, punto por punto
**Sonido**
| # | Punto | Estado |
|---|---|---|
| 1 | ALTA "Todo igual." sin la "do" | Arreglado |
| 2 | MEDIA el rótulo tapa "bizcochos" | Arreglado: la burbuja sigue hasta ~41,95 s; el rótulo entra cuando de la palabra solo queda la "s" final (`biz2.png`) |
| 3 | MEDIA el corte de música no se nota | Arreglado: ~11 y ~12 dB |
| 4 | MEDIA la entrega a Brian no se oye | Arreglado: en 2-10 kHz la hoja sube más de 20 dB sobre la música (12,9 s) |
| 5 | "dijiste" sin "s" | A medias (BAJA 3); el "todo" mejoró |
| 6 | Golpes de P4 a 0,12 s | Igual (BAJA 2) |
| 7 | Lectura de P4 | Peor: más texto, casi el mismo tiempo (MEDIA 1) |
| 8 | "Voy." muy pegada | Arreglado |
| 9 | Mucho para leer en el panel | Igual, aceptable: rótulo en pantalla ~2 s |
| 10 | Rótulo del panel sin sonido | Arreglado: pop en 37,12 s |
| 11 | Cierre de más de 3 s | Arreglado: 2,98 s |

**Guion**
| # | Punto | Estado |
|---|---|---|
| 1 | MEDIA lista de noviembre en el remate | Arreglado: Diciembre, sin Rodrigo, también en el celular chico |
| 2 | MEDIA qué incluye "Rehacerlo" | Arreglado en contenido; trajo la MEDIA 1 |
| 3 | MEDIA falta "Licencia" | Arreglado: "Faltó / licencia", descripción y fuentes |
| 4 | "¿Rodrigo?" sin pico | Arreglado: pico a la derecha |
| 5 | Panel sin fecha | Arreglado: "Viernes 27 de noviembre." |
| 6 | "6 días" y "8 horas" aparecen solos | Igual (BAJA 6) |
| 7 | Mecánica repetida con otros contables | Igual: es de calendario, no publicarlo pegado a esos |
| 8 | Duración | Igual (BAJA 7) |
| 9 | ideas.md dice diciembre | Igual (BAJA 9), se corrige en la entrega |
| 10 | fuentes.md se contradice | Arreglado |
| 11 | Descripción sin sujeto | Arreglado |
| 12 | Fecha de salida | No pedía cambio |

**Defectos nuevos de la corrección:** solo la lectura de P4 (MEDIA 1). La lista de diciembre abierta (BAJA 4) es un detalle de ese arreglo.
