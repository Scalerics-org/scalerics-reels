# taller-garantia · revisión de sonido/ritmo y guion/datos · ronda 3 (revisor independiente, 02-12)

Material: `renders/taller-garantia-final.mp4` (46,68 s, 1080x1920 30 fps, AAC 48 kHz), `assets/audio/mezcla.wav`,
`stem-voz.wav`, `stem-resto.wav`, `gen.mjs`, `assets/tres.js`, `guion.txt`, `partes/`, `descripcion.txt`, `portada.json`,
`fuentes.md`, `NOTAS-constructor.md` (Corrección r2), `revision-sonido-r2.md`, `revision-guion-r2.md`. Medido con ffmpeg
(ebur128, astats, silencedetect), RMS por ventanas de 50/100 ms en Python (banda completa y > 2,5-3 kHz), STT con
`herramientas/tiempos.mjs` sobre tramos del mp4 final y del stem de voz, y 36 cuadros del mp4 para los textos.
Sin Chrome. **No se escuchó con oído humano.**

## Veredicto
**Se puede entregar en sonido y en guion: ningún defecto ALTO.** El corte de "¡Catorce! ¡Cómo pasa el tiempo!" no rompe
nada: cuentas, fechas, matrículas y callbacks siguen cerrando, y la burbuja "Hace catorce meses." (en verde) sostiene
el chiste sola. Quedan tres MEDIAS baratas: la solución queda en 49,6 % (apenas debajo de la mitad), la duración
(46,7 s, techo ~45) y el gancho, que en la mezcla del segundo 0 el STT oye "Óscar y tú" (la misma toma en Q1 y en el
stem la oye bien). Más documentación desactualizada (BAJA, pero hay que arreglarla antes de pasar a main).

**¿Un dueño de taller se lo mandaría a otro? Sí.** El remate ("La que vos digas, Walter.") con su pausa y el remate del
remate ("¡Dos años! Anotalo, eh." + boleta "2 AÑOS (dijo él)") siguen enteros.

## MEDIAS de r2, verificadas
Sonido r2:
- 1 o15 "La que dice ahí, Walter.": arreglado. STT en el mp4: "la que dice ahí wolter" (antes "igual ter"). Coma de 0,10 s
  (40,02-40,12).
- 2 w8 "¿Y este cuánto tiene de garantía?": mejoró a medias (ver BAJA 5).
- 3 Q3/Q4 con efectos tapados: arreglado. Arriba de 2,5 kHz el ding de "cobrado" (33,3-33,4) sube a -46,7 dB contra un
  fondo de -60/-70 y el de $ 0 (35,2-35,3) a -46,7 contra -70; los tics de renglones (32,1-32,7) asoman a -41. Se oyen.
- 4 Ganancia por línea: arreglado. Integrado por línea en el mp4: de -11,7 (w5) a -14,6 (o17), todas en ±1,5 LU de -13,2;
  w10 "¡Dos años!" ahora -13,6 (antes 4 LU abajo).
- 5 Turnos pegados: arreglado. w1→o2 0,22 s, o2→m3 0,25, o4→w5 0,26, w1(Q1)→m12 0,23, m12→o13 0,22.
  "¿Dos años, no?" → "Seis meses." 0,12 s (seco a propósito).
- 6 Duración: bajó de 48,6 a 46,7 s; sigue arriba de ~45 (MEDIA 2).
Guion r2:
- 1 Duración: idem. 2 voces sin oído: o13 ahora "fui yo sí hace 14 meses" ✓, w1 ver MEDIA 3, o6 igual que antes (BAJA 9).
- 4 Documentación: `plan.md`/`ganchos.md` con nota r2, pero `guion.txt` y `fuentes.md` quedaron viejos (BAJA 4).

## Lo que pasa
- **Loudness:** integrado **-14,0 LUFS**, true peak **-2,5 dBFS**, muestra pico -2,57 dBFS, flat factor 0, LRA 4,5 LU.
  Sin clipping. El mp4 es `mezcla.wav` (-14,1) más la normalización final.
- **Voz sobre música + SFX** (tramos de 0,5 s, ventanas pareadas, `medir.py`): mediana **+23,0 LU**, mínimo **+9,1 LU**.
  Ningún tramo con voz debajo de 6 LU.
- **Techo -31 por efecto** (`medir-sfx.py`, tramos sin voz): máximo **-31,2 LUFS** (38,5 s); Q3/Q4 entre -31,5 y -34,4;
  montaje 14,0-14,5 en -31,9/-32,6; stinger del cartel ~-33 (21,4-21,5). Ninguno pasa -31. Todo de `assets/sfx` y `bgm/`.
- **SFX en acciones visibles:** completos (luz roja, llaves, whooshes, auto que pasa, lata + papel + chapa, glitch del
  rótulo rojo, montaje, neumática, capó, puerta, birome, papel, tapa, stinger, teclas, dings, flash, tics, tachado,
  vibración + notificación, pops).
- **Pausa antes del remate:** "¿…garantía?" termina 16,84 → "La que vos digas, Walter." arranca 17,38: **0,54 s**, con
  la calle sola en el hueco. Bien. Segundo remate (Q5): 1,32 s cubiertos por vibración y comprobante.
- **Cierre:** C 43,62 → fin 46,68 = 3,06 s; HISTORIAL en 43,98 (2,70 s de tarjeta); o18 termina 46,46. En el límite.
- **Tramo sin voz** 31,12-36,19 (5,1 s: Q3 orden nueva + Q4 panel): ahora con los efectos adelante; aceptable.
- **"oyó:" en el mp4 final por línea:** igual al guion en o2, m3, o4 ("alternador w"), w5, o7 ("cámbiaselo", tónica
  verificada en r2), o9, w10 ("anótalo", ídem), narrador "un historial más tarde", w1 de Q1 ("Óscar Esto me lo cambiaste
  vos hace 2 meses"), m12, o13, o15, w16 ("2 años no"), o17, o18 ("Comenta historial y te mando cómo funciona para tu
  taller"). Dudosas: w1 en 0 s (MEDIA 3), w8 (BAJA 5), o6 (BAJA 9).
- **Guion y datos, con el corte de Q2w:**
  - Cuadro 0: "TALLERES / MECÁNICOS" + "Lunes, 8:30." + el auto con capó abierto + burbuja del gancho (0,1 s). ✓
  - Fechas: 16/11/2026 y 15/09/2025 son lunes de verdad; 14 meses y un día = "Hace catorce meses" (burbuja 30,9 con
    "catorce meses." en verde); +6 meses = "venció el 15/03/2026" (29,6) y "hasta el 16/05/2027" (33,0 y comprobante
    38,6). ✓ Chips "Lunes, 8:30." / "Lunes, 12:10." coherentes con "Y la mañana de Maxi" (14,4). ✓
  - Plata: "Alternador $ 6.800 + mano de obra $ 2.100" (13,5) = "$ 8.900 · gratis" (14,4) = "$ 8.900" del historial =
    tachado → "$ 8.900 · cobrado ✓" (33,7) = "Cobrado $ 8.900 ✓" del panel; contador "Regalado por no tener el papel:
    $ 8.900 → $ 0" (34,6 → 35,5). ✓
  - SBC 4127 en patente, buscador, historial, orden, panel y comprobante; N.º de serie B-77410 en la caja (13,5) y en la
    orden (33,0); A-20931 en el historial; boletas N.º 2417 (8,4) y 3431 (20,5); "3 trabajos" (27,9) = 3 renglones del
    historial (29,6). ✓ SCD 7315 "Venció el 02/10/2026" / "Vencida" en noviembre. ✓
  - Callbacks de la parte 2: gancho repetido (24,2), "Blancos hay nueve. Con esta matrícula, uno." (27,9), "La que dice
    ahí, Walter." (39,4), "¿Dos años, no?" / "Seis meses. Anotado." (41,3-43,2), lata con bizcochos en el cierre. ✓
  - HISTORIAL: voz (o18, el STT la oye), tarjeta "Comentá / HISTORIAL / y te mando cómo funciona para tu taller"
    (44,3) y primera línea de `descripcion.txt`. Línea "Agendá una videollamada gratis en scalerics.com (link en el
    perfil)" antes de los 6 hashtags. Cartel "Un historial más tarde…" sin "Scalerics". ✓
  - Sin marcas (chat genérico "Mecánica Óscar · en línea"), sin rayas largas ni emojis, sin "bot", voseo, garantía "del
    taller" (nada legal). Portada: chica "Lunes, 8:30.", grande "¿Fui yo?", sello TALLERES verde, navy, velo 11,18,32. ✓

## Defectos

### ALTA
Ninguno.

### MEDIA
1. **Proporción de la solución: 49,6 %.** Parte 2 + cierre = 46,68 - 23,52 (fin del cartel) = 23,16 s; las NOTAS dicen
   "50 %" pero da 49,6 %. Sin el cierre (CTA), la solución en acción es 20,1 s (43 %). "ANTES QUE TODO" pide la mitad o
   más. **Arreglo** (sirve también para la MEDIA 2): recortar 0,4-1,0 s de la parte 1 sin tocar la pausa del remate:
   P4m 1,85 → 1,45 s; cola de P6l 0,5 → 0,3; "¡Ese soy yo!" (9,54-10,31) a burbuja muda sobre P3w si hace falta más.
   Con 0,6 s afuera: ~46,1 s y ~50,3 %.
2. **Duración 46,68 s** (techo con diálogos ~45 s). No hay relleno y el ritmo es de diálogo; mismo arreglo que la 1.
3. **0,08-2,90 s · el gancho en la mezcla: el STT oye "Óscar y tú me lo cambiaste vos" 6 de 6 veces** (mp4 y
   `mezcla.wav`, con y sin 0,5 s de preroll), mientras la MISMA toma en Q1 (23,63) y en `stem-voz.wav` da "Óscar Esto…"
   (verifiqué que la voz de 0 s y la de 23,5 s son idénticas muestra a muestra). La diferencia es solo el resto en el
   primer segundo: la cama arranca sin duck (resto -27,0 LUFS momentáneo en 0,4 s, el más alto del reel, porque el duck
   tiene rampa de 0,4 s desde 0,085) más el tic/glitch de la luz (0,06-0,32) y las llaves (0,29-0,89) justo debajo de
   "esto" (0,76-1,00). Por RMS la voz sigue 15-25 dB arriba, así que puede ser rareza del STT, pero es la primera frase
   del reel y fue el defecto de r1. **Arreglo:** la cama con el duck ya puesto en 0 (sin rampa al arranque), llaves en
   T.w1 + 1,0 (después de "esto") o a -50, y escucharlo.

### BAJA
4. **Documentación desactualizada** (no se ve en el video; arreglarla antes de pasar a main):
   - `guion.txt` línea 36 sigue con "WALTER: ¡Catorce! ¡Cómo pasa el tiempo!" y "[Walter mira la foto, se ríe…]"; el
     encabezado y los corchetes tienen los tiempos de 48,6 s (Q2 26,6-31,0, cierre 42,5-45,5, "total 48,6 s · parte 2
     + cierre 52 %"). Debe ser 46,7 s y los tiempos de "Corrección r2".
   - `fuentes.md`: "«5 trabajos»" (en pantalla "3 trabajos"), "«Media mañana de Maxi»" (en pantalla "Y la mañana de
     Maxi"), y la sección "Música y efectos (a completar por el constructor)" sin completar (lista prevista con `motor`,
     `click-soft`, `bsb-cajon-cierra`; los usados son otros: `bsb-cinta`, `cero`, `glitch-1`, `k-cloth_1`, `paso-*`,
     `pizzicato-lleno`…). Que diga qué se usó y de dónde viene la licencia.
   - `gen.mjs` 24-27 y 86, `tres.js` 13 y 910/1006/1149/1442: comentarios y código muerto de w14/Q2w (no afecta).
5. **15,04-16,84 y 36,19-37,99 s · w8 a 1,05x:** en la mezcla el STT oye "y este Cuánto tiene garantía" (sin "de") o,
   cortando justo en 36,1, "Cuánto tiene de garantía"; el stem la da entera. Mejor que en r2; escucharla, y si el "de"
   se come, w8 a 1,0x (+0,1 s por uso).
6. **24,0-26,4 s · "Hace dos meses." sin burbuja en Q1** (la burbuja dice solo "Óscar, esto me lo cambiaste vos.").
   Sin sonido no se pierde nada (es el callback); opcional chip chico.
7. **43,62-46,68 · cierre 3,06 s** (vara 2,5-3). Fundido final 0,1 s antes o C 0,05 s más tarde.
8. **Sin Q2w, Walter no aparece entre "Hace catorce meses." (31,12) y Q5 (36,10)**: no se ve que acepte pagar. Lo
   cubren "Garantía… venció" en rojo, "cobrado ✓" y su buena fe en Q5 ("¿Dos años, no?"). Se entiende; opcional un
   plano de 0,5 s de Walter riéndose (mudo) sobre el flash de Q3m.
9. **10,47-12,18 · o6 "O Washington. O Wilson."**: el STT no escribe las "O" (como en r1/r2; en la burbuja están).
   Ya analizado en r2 (vocal pegada al glide); no regenerar salvo que al oído no estén.
10. Observación para arte (fuera de mi frente): en 44,3 asoma un puño suelto debajo de la tarjeta del cierre, a la
    izquierda del centro (la mano de Óscar).

## Medidas de apoyo
- Segmentos de voz (stem, -45 dB): w1 0,09-2,90 · o2 3,12-5,10 · m3 5,34-7,42 · o4 7,68-9,28 · w5 9,54-10,31 · o6
  10,47-12,18 · o7 12,50-13,53 · w8 15,04-16,84 · o9 17,38-18,60 · w10 19,04-20,69 · narr 21,51-23,43 · w1 23,63-26,44 ·
  m12 26,67-28,89 · o13 29,11-31,12 · w8 36,19-37,99 · o15 39,31-40,70 · w16 40,95-41,80 · o17 41,92-43,40 · o18
  43,70-46,46.
- Resto (stem, con la ganancia final) por encima de -31 solo mientras hay voz (cama de diálogo, -27/-31 antes del
  compresor); en los huecos, ≤ -31,2 en el mp4.
- Trabajo (scripts, wavs, hojas de cuadros) en el scratchpad del revisor; en el proyecto solo se escribió este archivo.
