# corralon-presupuesto · revisión de SONIDO Y RITMO · ronda 2 (01-12)

Sobre `renders/corralon-presupuesto-final.mp4` (video 47,07 s, AAC 48 kHz estéreo 47,08 s) y los stems de
`assets/audio/` (03:35, la misma mezcla del render: mezcla.wav 47,03 s, -14,1 LUFS, igual que el mp4 crudo).
Nada regenerado; temporales en el scratchpad del revisor.

## Mediciones
- Integrado **-14,0 LUFS** · true peak **-3,2 dBFS** · LRA 4,9 LU · astats: pico -3,21 dBFS, flat factor 0 → sin clipping. OK.
- Voz contra música+SFX (`medir.py`, tramos de 0,5 s): mediana **+24,3 LU**, mínimo **+6,7 LU** (27,5 s, cola de
  "Te lo armo ahora.", voz -26,7). Segundo más justo: 36,0 s (+6,9). Criterio de máximos del tramo: 27,5 s +5,9 (la cola de
  g10, no habla plena). OK.
- Efectos sin voz (`medir-sfx.py` sobre el mp4 final): máximo **-31,9 LUFS** (31,0 s); ninguno pasa -31. OK.
- silencedetect (-50 dB, 0,1 s) sobre el final: **ningún silencio**. Antes del stinger (21,0-21,4) la momentánea baja a
  -36,6 LUFS (calle de fondo), no a cero. La música de la parte 2 sigue continua 33-38 s (resto entre -37 y -44 LUFS
  momentáneos, sin hueco) y el final cae en fundido (46,7 → 47,0: -15 → -31 LUFS), la voz termina en 46,69 (0,34 s de aire).
- STT (`herramientas/tiempos.mjs`, archivo por archivo, las 14 voces): todas iguales al guion salvo tildes. **m11 ahora oye
  "Ay qué atentos"** (r1: perdía el "qué").
- Burbujas contra voz (cuadros a 30 fps): "¡Un pesado!" entra en 14,70 (voz 14,67) · "¡Ay, qué atentos!" en 31,43 (voz
  31,45) · tarjeta PRESUPUESTO en 43,80 (sobre la palabra, 43,78). OK.
- Cortes detectados en el mp4 (scene > 0,25): 2,87 · 4,37 · 4,87 · 5,40 · 5,87 · 6,67 · 8,57 · 10,20 · 12,57 · 15,43 · 16,13 ·
  18,47 · 20,23 · 21,40 · (23,4 iris) · 26,30 · 27,23 · 28,70 · 29,83 · 31,20 · 32,83 · 33,77 · 35,80 · 36,77 · 38,43 · 40,87 ·
  41,80 · 42,60 · 43,43. Ningún plano de más de 3 s salvo el cierre (ver 2).
- SFX contra acciones visibles (hojas cada 0,5 s): papel y rollo, lámpara, teclas + impresora por chip, whoosh/ding del Visto,
  marcha atrás + diésel + ladrillos del peón, pasos, glitch de la hoja tachada, pops del cartel por palabra, toques y dings de
  la tablet y el celular, tela al girar la tablet, contador del panel (tic + ding), papel + ding en Q5i, pops de burbujas y
  rótulos, pop en PRESUPUESTO y en la línea chica. Completo.

## Defectos

1. **MEDIA (ritmo) · duración total 47,08 s.** Sigue sobre el ~45 s de CLAUDE.md para reels con diálogo (r1: 46,8; ahora
   +0,28 s por m11 sin atempo y el aire final). No es un bug de mezcla; si se quiere bajar, los candidatos siguen siendo la
   cola de P6i (20,23-21,40, 1,17 s después de "Se lo pasé a él.") y la pausa P4p (15,43-16,13).

2. **BAJA · 43,43-47,08 s · cierre de 3,65 s y tarjeta de 3,28 s** (r1: 3,43 / 3,07). Pasa la regla de 2,5-3 s de la tarjeta.
   Lo fuerza la línea g14 (3,24 s) + 0,34 s de aire; hay cambio dentro (tarjeta 43,80, línea chica ~45,1), así que no hay
   plano quieto de más de 3 s. Aceptable salvo que se acorte g14 o el plano C arranque más tarde.

3. **BAJA · 34,73-35,08 s · empalme de la segunda vuelta de la música** (fundido cruzado de 0,35 s desde el final del archivo,
   que no es un final musical, al compás de 1,0 s). Sin hueco ni salto de nivel medible (resto -38,7 → -41,4 LUFS, tapado por
   la voz de Tito y el duck), pero puede notarse un salto de frase musical. No verificable sin escuchar.

4. **BAJA · ~27,9-28,1 s · el rótulo "Con tu lista de precios" (Q1t) entra sin pop propio** (los otros rótulos tienen). Queda
   tapado por las teclas/tics de los renglones; opcional.

No verificable sin escuchar (para el coordinador): que "Por lo menos yo no fui pesado." suene seco y plano, y que m6/g14
(atempo 1,17-1,18) no tengan gorjeo de time-stretch. El STT oye todas las sílabas.

## Ronda 1: estado
| r1 | Defecto | Estado |
|---|---|---|
| 1 ALTA | música muere a 35,08 s, cierre sin cama, silencio digital en 37,15 y 38,22 | **Arreglado** (segunda vuelta con fundido cruzado; sin silencios < -50 dB en todo el reel) |
| 2 MEDIA | 0,36 s de silencio digital antes del stinger | **Arreglado** (calle hasta el cartel; mínimo -36,6 LUFS momentáneo) |
| 3 MEDIA | m11 pierde el "qué" | **Arreglado** (STT: "Ay qué atentos") |
| 4 MEDIA | papel mudo en P6i/Q5i y atrasado en P1/P2/P3 | **Arreglado** (`desde: 0.38`, dur 0,45 en insertos) |
| 5 BAJA | teclas de los renglones casi mudas | **Arreglado** (`desde: 0.1`) |
| 6 BAJA | cierre 3,43 s / tarjeta 3,07 s, sin aire final | **Parcial**: aire final 0,34 s OK; cierre y tarjeta más largos (3,65 / 3,28) → defecto 2 |
| 7 MEDIA | 46,8 s, sobre ~45 s | **No** (47,08 s) → defecto 1 |
| 8 BAJA | sin sonido por palabra en el cartel | **Arreglado** (un pop por palabra) |

## Veredicto
**PASA en sonido.** Niveles (-14,0 LUFS, pico -3,2 dBFS, sin clipping), voz sobre el resto (mínimo +6,7 LU), techo de
efectos (-31,9) y continuidad de la cama correctos; los cuatro defectos ALTA/MEDIA de sonido de r1 están arreglados. Queda
un MEDIA de ritmo (47,08 s contra ~45 s) que es decisión del coordinador, no un bug, y tres BAJA opcionales.
