# estetica-te-toca · revisión de sonido, ritmo, guion y datos · ronda 2 (05-12)

Sobre `renders/estetica-te-toca-final.mp4` (43,48 s, 1080x1920, 30 fps, AAC 48 kHz 192 k). Stems con `MEDIR=1 node gen.mjs`
en una copia (scratchpad `qa-estetica-sg-r2/proj`): la mezcla salió idéntica byte a byte a `assets/audio/mezcla.wav`.
Cuadros cada 1 s y hojas cada 0,5 s en `qa-estetica-sg-r2/` (f1/, hoja0-2.png, caras1/2.png, q3.png, q4.png).

## Mediciones (pasan)
| Medida | Valor | Vara |
|---|---|---|
| LUFS integrado | -14,0 | -14 ✓ |
| True peak | -2,0 dBFS (sample -2,6) | ≤ -1,5 ✓ |
| Clipping | flat factor 0 | ✓ |
| LRA | 6,7 LU | ✓ |
| Voz sobre música+SFX (momentánea, solo ventanas dentro de cada tramo con voz) | mínimo +13,3 LU (cierre, 42,8 s) | ≥ 6 ✓ |
Los tres "malos" de `medir.py` (6,5 · 12,5 · 21,0) son cola de ventana: la voz ya terminó (6,24 · 12,14 · 20,67).

## Lo que se oye (STT Google, sin pistas; es-UY default sobre el mp4, y es-ES/es-US default/latest_long/latest_short sobre el stem)
"caro tanto tiempo qué te trae · se casa mi prima · y en marzo se casaba mi amiga · y no se casa nadie más · mi hermana
en dos años · te espero · vale alguna se comprometió · felicitarlas y pasan es/basales/pasarles precio · un aviso
automático más tarde · **ya** si no se casa nadie · vale alguna se comprometió · que se casen tranquilas · caro qué te trae ·
me tocaba · mirá vos sin casamiento · comenta aviso y te mando cómo funciona para tu centro de estética". Coincide con guion.txt.

## Ronda 1: verificado
- Sonido r1 #1 duración: 46,0 → 43,4 s ✓ (bajo 44/45). #2 hueco post-cartel: 5,1 → 4,6 s (sigue, ver #1 abajo). #3 panel recortado ✓.
  #4 pausa P3 1,0 s ✓. #5 cierre 3,35 s (mejoró, ver #4). #6 "¿Ya?": ahora lo oyen 6 de 7 configuraciones, 0,27 s de
  pausa antes de "Si no…" ✓. #7 "pasales": "pasarles" (3 modelos), "basales"/"pasan es" (es-UY): se entiende el sentido, la
  burbuja lo dice bien (ver #6). #8 pausa antes de "Te espero." 0,63 s ✓, música cortada en seco 10,95-12,70 ✓, aire
  después 0,56 s ✓. #9 interruptor de Q4 sacado ✓. #10 push-in en P1 ✓.
- Guion r1 #1 "Volvió cuando le tocaba ✓" ✓. #2 sonrisas en las líneas (ver #5 abajo). #3 la ficha dice "Visita del 14 de
  marzo" ✓ (aceptable). #5 largo ✓. #6 parejas del feed distintas del corcho ✓ (queda "Lu y Diego · 10/01" en Q3, ver #8).
  #7 "Aviso automático ✓" ✓. #8 "7 limpiezas que no se hizo" (ver #7). #9 separador "· nadie les avisó ·" ✓. #10 burbuja
  "¿Ya?" en plano propio de la cara ✓. #11 textos de cierre y rótulos ≥ 46 px ✓. #12 portada sin pisar el mentón ✓.
- #4 r1 ("Mirá vos. Sin casamiento." repite la fórmula de la serie): NO cambió (ver #9).

## Lo que está bien
Cuadro 0 con "CENTROS DE ESTÉTICA" + "Sábado, 9:00." + burbuja ya puesta; dolor con plata (7 × $ 1.800 = $ 12.600, 2 de 9
turnos, 47 clientas, todo en fuentes.md y las cuentas cierran: 14/03 + 35×7 = 14/11; 14/03 + 35 = 18/04); solución
20,83-43,43 = 22,6 s (52 %); "Comentá AVISO" en pantalla, voz y primera línea de descripcion.txt; línea de videollamada antes
de los hashtags; sin marcas (chat y feed genéricos, sin "Scalerics" en el cartel); nadie mal parado; voseo y tildes de todo
texto visible correctos (burbujas, ficha, chat, panel, agenda, rótulos, cartel, tarjeta). Callbacks P1=Q4 y P5=Q3 atados.
SFX presentes en cortes, rótulos, tablet, Guardar, vibra, Reservar, Reservado, 10→13, agenda llena, "Volvió…", AVISO.

## Defectos
| # | Segundo | Gravedad | Defecto | Sugerencia |
|---|---|---|---|---|
| 1 | 20,67-25,28 | media | Sigue un hueco de **4,6 s sin voz** después del cartel (Q1 general, ficha, chip "18 de abril", living, mensaje). La mezcla cae a -24/-34 LUFS momentánea (22,5 s: -34; 23,5: -33,5), 20 LU debajo del diálogo, justo después del cartel. Hay SFX (tics, ding, vibra) pero muy bajos. | Subir la cama 3-4 dB en ese tramo, o recortar 0,5-0,8 s más (Q1 general / living), o adelantar "¿Ya?". |
| 2 | 35,00-40,08 | media-baja | **Q4: 5,1 s en el mismo encuadre** (plano general del gabinete, sin movimiento de cámara apreciable); solo cambian burbujas y el rótulo a 36,9. Pasa la vara de "planos > 3 s". | Push-in lento o corte a primer plano de Carolina en "Me tocaba." y de Lorena en "Mirá vos…". |
| 3 | 27,19-30,00 | baja | 2,8 s sin voz (chat Reservar → Reservado → panel), cae a -27/-35 LUFS (28,5 s). Tolerable por los SFX de interfaz. | Opcional: -0,3 s. |
| 4 | 40,08-43,43 | baja | Cierre de 3,35 s (vara 8c 2,5-3 s); la voz l10 dura 3,2 s, así que no se puede bajar mucho sin acelerar más. | Aceptable; o 0,1-0,2 s menos de cola. |
| 5 | 32,9-34,8 · 0-2,6 · 35-37 | baja (para arte) | Las cejas de Lorena tienen forma inclinada hacia adentro casi todo el tiempo y en los cuadros con boca abierta (33,0 · 34,3 · 38,6) se la ve severa en "Que se casen tranquilas." y "Mirá vos. Sin casamiento."; la sonrisa aparece por momentos. Mucho mejor que r1, pero no lee "satisfecha" de punta a punta. | Cejas neutras/arriba en esas líneas. |
| 6 | 16,23-18,40 | baja | "pasales" sigue sonando "pasarles/basales" en el STT. Sentido intacto y burbuja correcta. | Dejar. |
| 7 | 6,6-9,1 | baja | Rótulo "7 limpiezas que no se hizo": gramatical (Carolina sujeto implícito) pero a primera lectura parece concordancia rota. | "7 limpiezas perdidas" o "7 limpiezas sin hacer". |
| 8 | 30-35 | baja | Coherencia: en el panel (≈30-32) "Pau · Limpieza facial · Aviso enviado" (no reservó), pero en la agenda llena del martes (≈32,9-34,9) Pau tiene turno 12:00. Además el corcho de Q3 muestra "Lu y Diego · 10/01" en abril. | Cambiar el nombre de las 12:00 (p. ej. "Majo") o que Pau figure "Reservó"; corcho sin fecha pasada. |
| 9 | 37,5-39,8 | baja | "Mirá vos. Sin casamiento." sigue calcando "Mirá vos. Hoy le surgió venir." (estetica-turnos) y "X. Sin Y." (estetica-sesiones) — r1 #4 sin cambios. | Decisión del coordinador. |
| 10 | 18,63 | baja | El cartel entra a 18,63 s (el plan pedía antes de 18). | Aceptable. |

**Sin defectos de gravedad alta.** Lo que pediría antes de entregar: #1 (subir la cama o recortar el hueco post-cartel) y #2 (cortar el plano de 5 s de Q4). El resto es pulido.
