# gym-que-me-toca · revisión de sonido y ritmo · ronda 2 (15-12)

Revisor independiente. Medido sobre `renders/gym-que-me-toca-final.mp4` (45,00 s) y `assets/audio/` con ffmpeg (ebur128,
astats, silencedetect), numpy y Speech-to-Text (sin pistas del guion, 0,4 s de silencio adelante y atrás). No se abrió
Chrome ni se tocó nada del reel; los scripts auxiliares están en `/tmp/rev-gym/`. Nadie escuchó el audio: lo de
pronunciación sale del STT y de envolventes.

**Misma tanda:** el audio del mp4 crudo y del final correlaciona 0,9997 / 0,9992 con `mezcla.wav`, desfase 0; la envolvente
de `stem-voz.wav` se alinea con la mezcla en desfase 0 (0,87). Los stems son de la misma tanda que el mp4.

## Veredicto: NO SE ENTREGA. 1 defecto de gravedad alta (faltan dos frases del guion en el audio).

## Defectos

1. **[ALTA] 14,38-16,40 y 29,11-29,88 · faltan "Graciela, la tuya no aparece." y "¿Ya?": en el audio hay silencio.**
   Son las dos retomas pegadas de dos tomas en la ronda 1 (m7 y n12), y en las dos se perdió la primera toma entera.
   - `stem-voz.wav`: silencio (< -45 dB) de 14,42 a 16,41 y de 29,15 a 29,90. `assets/voice/m7.wav` es -180 dB (cero
     digital) de 0,05 a 2,00 s y después solo "Hacé la de Nacho."; `n12.wav` es cero de 0,05 a 0,75 s y después solo
     "¿Cuántas van?".
   - STT del mp4: m7 = "hacela de Nacho" (0,73), sin "Graciela, la tuya no aparece"; n12 = "Cuántas van" (0,77), sin "ya".
     Las tomas crudas sí están bien: `partes/rec/07a-mauro-g.wav` = "Graciela la tuya no aparece" (0,95) y
     `12a-nacho-d.wav` = "ya" (0,77).
   - Causa: en `partes/procesar.sh`, la función `pega()` hace `[0]atempo=…,afade=t=out:st=0:d=0.001:curve=nofade,apad=…`.
     Un `afade=t=out` que termina en 0,001 s deja en cero TODO lo que sigue: la primera toma queda muda. (Reproducido con
     un seno: después del filtro queda solo el primer milisegundo.)
   - En pantalla: la burbuja dice "Graciela, la tuya no aparece." (15,0) y "¿Ya?" (29,3) y los personajes tienen la boca
     cerrada (la `ENV` de `tiempos3d.js` es cero en ese tramo): se lee texto que nadie dice. Se pierde el "¿Ya?" del
     callback del remate (justo lo que pedía la ronda 1) y la primera mitad del remate del remate.
   - Corrección: sacar el `afade` de `pega()` (queda `[0]atempo=$2,apad=pad_dur=$5[a]`), correr `bash partes/procesar.sh`
     (las duraciones no cambian: m7 y n12 ya reservan el lugar de la primera toma, así que los planos quedan igual),
     `MEDIR=1 node gen.mjs` (rehace `ENV`, mezcla y stems), `python3 medir.py`, `python3 medir-sfx.py …`, render y
     `paso10.sh`. Volver a pasar STT por m7 y n12 en el mp4 nuevo.
   - Ojo al rehacer: m7 arranca en 14,38, encima del rótulo de la plata ("4 se fueron así / $ 7.600 por mes", hasta 14,78)
     y del golpe de la caja dada vuelta (14,20-14,30, -25 dB en el stem resto): verificar que el ataque de "Graciela" no
     quede tapado (con la voz ausente, `medir.py` daba su mínimo, +6,2 LU, justo en 14,5 s, sobre un resto de 1 ms de la
     toma A).

2. **[baja] 41,57 · m18 (CTA) sigue acelerado ×1,12.** Las notas dicen "retoma, sin acelerar", pero `procesar.sh` hace
   `tal 18-mauro-d m18 1.12 0.12`. Se entiende igual: el STT del mp4 oye la línea entera, "Comenta rutina y te mando cómo
   funciona para tu gimnasio" (0,93). Acento de "Comentá": el STT escribe "comenta" en todas las pruebas (no marca tilde),
   pero la envolvente apunta a "comen-TÁ": la sílaba final (0,27-0,56 s del archivo) es ~4 dB más fuerte que "comen-"
   (-7,6 contra -11,4 dB), dura 0,29 s contra ~0,1 s por sílaba de "comen" y sube de tono. Probablemente bien; escucharla.
   Corrección: ninguna obligatoria; dejar las notas coherentes con el script (o pasar a 1,0 si entra en 45 s).

3. **[baja] 6,14 · n3 "Mauro, ¿me cambiás la rutina?": "Mauro" entra flojo** (ya estaba en r1). STT del stem: "luro /
   Nuro me cambia la rutina"; en el mp4, "Mauro me cambia(s) la rutina" (0,72-0,78). Probablemente el recorte a -45 dB
   come la "M". Corrección: si al escuchar no se oye "Mauro", rehacer el recorte de `03-nacho-a` con 30-50 ms más adelante.

4. **[baja] planos.** P1 0-3,24 (3,24 s) y Q1 22,16-25,48 (3,32 s) pasan 3 s, los dos con acción adentro (grúa en 1,49;
   0:30 ✓ y Nacho que se levanta en 22,46-22,56). P4 14,18-14,58 dura 0,40 s (la caja dada vuelta) y comparte el tramo con
   el rótulo de la plata y el arranque de m7: cuando vuelva "Graciela, la tuya…" se juntan en 0,4 s el golpe de la caja,
   el rótulo y la voz. Corrección opcional: que m7 arranque ~0,2 s más tarde (hay margen: g8 recién en 17,64).

## Lo corregido de la ronda 1 (verificado)

| r1 | estado |
|---|---|
| S1 cartón de las fichas tarde | **ok**: fichas en 3,30 / 3,64 / 3,98 → chasquidos en 3,32 / 3,60-3,68 / 4,02 (-25 a -29 dB en el stem resto) |
| S2 ficha que se da vuelta | **ok**: giro 10,88 → chasquido 10,94 (-24) |
| S3 stinger tapado | **ok**: stinger 20,18 (-30/-31, con la música cortada ahí), narrador 20,48; "un sistema más tarde" (0,97) |
| S4 tirón sin sonido | **ok**: 7,55-7,70, -31/-29 dB sobre cama de -42 |
| S5 "¿Ya?" dudoso | **NO**: ahora directamente no suena (defecto 1) |
| S6 CTA rápido | parcial: retoma mejor, se entiende entera; sigue a ×1,12 (defecto 2) |
| S7 sentadilla a la par 0,98 s | **ok**: 19,02-20,42 = 1,40 s, dos roces de ropa |
| S8 vibración | n/a: el plano se sacó |
| S9 desplome entre tres golpes | **ok**: rótulo 4,79, contador 5,22, golpe 5,56-5,60 (-24, el más fuerte del tramo) |
| S10 huecos flacos | **ok**: tramos sin voz entre -31,2 y -35 (salvo 15,0-16,0 a -39/-40, que es el hueco del defecto 1) |
| S11 hueco antes del CTA | **ok**: 0,48 s (41,11 → 41,59) |
| S12 "Hacé" | **ok**: "hacela de Nacho / hace la de Nacho" con 0,2 s de pausa (pero falta la frase anterior, defecto 1) |
| S13 planos cortos | **ok**: Q2 0,92 s, Q3 1,50 s, Q2c fuera |
| S14 atempo 1,2-1,25 | sin cambio; por STT se entienden (g14 "Nacho y eso" 0,91, g16 "esa no la sé" 0,92, m9 0,90, m11 0,81) |

## Medido y bien

- Final: **-14,0 LUFS** integrado, pico verdadero **-2,4 dBFS**, pico de muestra -2,4, flat factor 0 (sin clipping),
  LRA 9,9. `paso10.log`: linear, -13,96, TP -2,35. Audio y video 45,00 s.
- Voz contra música + SFX (tramos de 0,5 s, ventanas pareadas): mediana **+26,8 LU**, mínimo +6,2 (el de 14,5 s, ver
  defecto 1). A recalcular con la voz completa.
- Tramos sin voz: máximo **-31,2 LUFS** (32,5 s): cumple el techo de -31.
- Pausas: antes de "…Treinta y cinco." **0,95 s** (10,74 → 11,69) · antes de "Esa la sé de memoria." **0,46 s**
  (17,19 → 17,65) · antes de "Dale cuatro semanas." **0,37 s** (39,62 → 39,99).
- Cierre 42,19-45,00 = **2,81 s**; la voz termina en 44,77.
- Resto de las líneas por STT del mp4: g1 "Mauro que me toca hoy" 0,87 · m2 0,90 · m4 "acá dice cambiar en 4 semanas" 0,91 ·
  n5 "Y cuántas van" 0,95 · m6 "35" 0,73 · g8 "esa la sé de memoria" 0,68 (0,87 en el stem) · m9 0,90 · g10 0,92 · m11 0,81 ·
  m13 "4" · g14 0,91 · n15 0,97 · g16 0,92 · m17 "Dale 4 semanas" 0,81 · m18 0,93.
- SFX en cada acción visible que se ubicó (tics del cronómetro y del contador, pops de burbujas y rótulos, golpe del
  desplome, caja volcada, roces de la sentadilla, ding 0:30, toques y dings de las pantallas, pesa rusa, pasos, pop de
  RUTINA); ninguno desfasado más de ~0,1 s de su acción.
