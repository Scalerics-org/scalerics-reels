# corralon-presupuesto · revisión de SONIDO Y RITMO · ronda 3 (01-12)

Sobre `renders/corralon-presupuesto-final.mp4` (video 45,00 s, AAC 48 kHz 45,01 s) y los stems de `assets/audio/`
(04:38; comparados con el mp4 crudo de 05:26 por momentánea cada 0,1 s: misma mezcla, diferencia 0 salvo el último cuadro).
Nada regenerado ni modificado; temporales en el scratchpad del revisor.

## Mediciones
- Integrado **-14,0 LUFS** · true peak **-3,0 dBFS** · LRA 4,5 LU · astats: pico -3,02 dBFS, flat factor 0 → sin clipping. OK.
- Voz contra música+SFX (`medir.py`, tramos de 0,5 s): mediana **+24,4 LU**, mínimo **+12,5 LU** (pareadas y criterio de
  máximos). Ningún tramo bajo +6. OK.
- Efectos sin voz (`medir-sfx.py` sobre el mp4 final): máximo **-31,5 LUFS** (27,5 s, toques/tics de la tablet); ninguno pasa -31. OK.
- silencedetect (-50 dB, 0,1 s) sobre el final: **ningún silencio digital**.
- STT archivo por archivo (`herramientas/tiempos.mjs`, las 14 voces de `assets/voice/`): todas completas, iguales al guion salvo
  tildes. Las aceleradas de esta ronda: **m1** (atempo 1,18) "Gustavo me pasas presupuesto es toda la casa" · **t3** (1,17)
  "Gustavo la de la casa te compro" · **narrador** (1,1) "un seguimiento más tarde". m6/g14 (1,17-1,18) también completas.
- STT sobre la mezcla final, por tramo (m1, t3, m6, narrador, m1b, m11, t3b, g13, g14): todas completas. (g13 con ventana justa
  39,05-40,8 oyó "ya sé que me cambian"; con 38,9-41,0 y en el stem de voz oye "Ya sé es mi camión": es el recorte de la ventana,
  no enmascaramiento; resto -29/-31 LUFS contra voz -6/-9 en ese tramo.)
- Burbujas contra voz (30 fps, segunda mitad de las líneas en dos tiempos contra el silencio interno de cada wav):
  "Es toda la casa." 1,55 (voz 1,55) · "¡Un pesado!" 14,18 (14,17) · "Se lo pasé a él." 19,35 (19,38) · "Con un botón." 35,72
  (35,71) · "¡Arrancamos la casa!" 37,83 (37,83) · "Es mi camión." 39,97 (39,98) · tarjeta PRESUPUESTO 41,93 (palabra 41,86). OK.
- Cortes (scene > 0,25): 2,77 · 4,20 · 4,67 · 5,13 · 5,60 · 6,30 · 8,10 · 9,73 · 12,07 · 14,93 · 15,43 · 17,60 · 19,37 · 20,40 ·
  (22,39 iris) · 25,17 · 26,13 · 27,43 · 28,47 · 29,70 · 31,33 · 32,13 · 34,10 · 35,00 · 36,67 · 39,07 · 39,97 · 40,77 · 41,50.
  Plano más largo fuera del cierre: 12,07-14,93 (2,87 s). Ninguno de más de 3 s salvo el cierre.
- SFX: los de r2 siguen en su lugar (re-escalados por gen.mjs a los nuevos tiempos); nuevo pop en "Con tu lista de precios"
  (r2 BAJA 4, arreglado); tecla + tic por cada renglón de la tablet. No se agregaron acciones visibles sin sonido.
- Duración total **45,0 s**: dentro del ~45 s de CLAUDE.md para reels con diálogo (r2 MEDIA resuelto).

## Defectos

### ALTA
Ninguno.

### MEDIA
Ninguno.

### BAJA
1. **41,50-45,00 s · cierre de 3,50 s, tarjeta 41,93-45,00 = 3,07 s.** La tarjeta queda en el límite de 2,5-3 s; el plano C
   dura 3,5 por la línea g14 (3,24 s). Hay cambio dentro (tarjeta 41,93, línea chica ~42,6). Aceptable.
2. **~33,7-34,1 s · empalme de la segunda vuelta de la música** (fundido cruzado de 0,35 s, igual que en r2). Sin hueco ni salto de
   nivel medible, tapado por la voz de Tito y el duck. No verificable sin escuchar.
3. **m1 a atempo 1,18 y t3 a 1,17**: el STT oye todas las sílabas; posible gorjeo de time-stretch no verificable sin escuchar
   (para el oído del coordinador, sobre todo "Es toda la casa" con la risita).

## Ronda 2: estado
| r2 | Defecto | Estado r3 |
|---|---|---|
| 1 MEDIA | duración 47,08 s, sobre ~45 s | **Arreglado**: 45,0 s |
| 2 BAJA | cierre 3,65 s / tarjeta 3,28 s | **Mejor**: 3,50 / 3,07 → BAJA 1 |
| 3 BAJA | empalme de la segunda vuelta de la música | Sin cambio (ahora a ~33,7 s) → BAJA 2 |
| 4 BAJA | rótulo "Con tu lista de precios" sin pop | **Arreglado** |

## Veredicto
**PASA en sonido y ritmo.** -14,0 LUFS, pico -3,0 dBFS, sin clipping ni silencios digitales; voz siempre ≥ +12,5 LU sobre el
resto; techo de efectos -31,5; las voces aceleradas salen completas en STT; burbujas a tiempo; 45,0 s. Solo BAJA opcionales.
