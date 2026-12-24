# taller-ya-que-estas · revisión de sonido, ritmo, guion y datos · r2 (24-12)

Medido sobre `renders/taller-ya-que-estas-final.mp4` (53,0 s, 15 fps) y los stems; la mezcla calza con el mp4 (0 ms). 60 cuadros leídos, más tiras del cartel y de "Y sí."
Nadie escuchó el audio: todo es medición. No se corrió STT ni Chrome.

**Veredicto: 0 ALTAS · 1 MEDIA · 9 BAJAS.**

## MEDIA
**N1 · 12,43 s · "Que ya que estoy.": sigue el chasquido, justo en el "Que".** M2 no quedó resuelto en la toma nueva. Una muestra salta de -2570 a 89 y vuelve a -2570 (unos
-22 dBFS), a los 30 ms de `o9.wav`, y además `procesar.sh` le sube 3 dB a ese tramo. `deglitch.py` solo busca muestras exactamente en 0, y acá vale 64 en `partes/rec/09-oscar-d.wav`.
Arreglo: en `deglitch.py`, aceptar como falla `abs(a[i]) < 120` con vecinas del mismo signo, mayores a 400 y parecidas entre sí. Es el mismo audio: sin STT; hay que rehacer
voces, mezcla y el audio del mp4, sin volver a renderizar la imagen (las duraciones no cambian).

## BAJAS
- **B1 · Las otras muestras sueltas, mucho más bajas (-32 a -38 dBFS).** Al principio: 5,18 (w4) · 10,26 (w7) · 17,81 (m12) · 20,98 (w13) · 39,15 (m19). En las colas, que `deglitch.py` no mira
  (30 a 60 ms antes del final): 3,97 (w2) · 12,15 (m8) · 25,83 (narrador) · 32,23 (w16) · 35,79 (w17) · 38,28 (o18) · 41,20 (m19) · 43,20 (w20) · 52,82 (o24).
  w2 y m8 se repiten en la parte 2. Salen con el mismo arreglo si también revisa el final de la toma.
- **B2 · 12,40 s · la palabra de la o9.** El STT oyó "quizá aquí estoy". Hay golpes separados y el "Que" ahora está a -11/-14 dB (antes, 15 dB por debajo), pero falta oído humano.
  La burbuja lo cubre.
- **B3 · 28,96-31,87 y 32,25-34,87 s · dos huecos de 2,9 y 2,6 s sin voz** en plena solución, con "Dale." en el medio: el programa queda en -31 LUFS. Se sigue por pantalla.
- **B4 · 34,0 s · -30,7 LUFS sin voz**, 0,3 sobre el techo de -31. No molesta.
- **B5 · 32,78-33,02 s · "+ Luz de atrás · Total $ 7.700 · 9:02" dura 0,24 s.** Nadie lo lee y parpadea. Conviene arrancar Q3a directo con $ 8.100.
- **B6 · 38,06-38,96 s · "+ Ventanilla · $ 2.000 · Total $ 11.700 · Confirmó Walter · 10:50" dura 0,9 s.** Justo; Q4 repite los montos, no la confirmación.
- **B7 · 32,08-32,78 s · "Confirmado ✓ 9:02" dura 0,7 s.** Los 0,24 s de B5 le vendrían bien.
- **B8 · descripcion.txt · "dos horas y 45, $ 0"** mezcla letras y números. Mejor: "Cuatro pavadas, 2 h 45 de trabajo, $ 0 cobrados."
- **B9 · restos de archivo.** `assets/sfx/bocina.wav` quedó sin uso. Las tablas de `plan.md` conservan la bocina, $ 4.800, 12.100, 12:00 y 12:20, avisado en la nota de arriba.

## Defectos de r1 · sonido
| r1 | estado | medición |
|---|---|---|
| M1 "Y sí." cortada | resuelto | arranca a 47,01 con fundido, de -27 a -17 dB |
| M2 chasquidos | **parcial** | 0,12, 8,58, 31,62 y 46,24 limpios; queda el de la o9 (N1) y los bajos (B1) |
| M3 vidrio | resuelto | 1-2 kHz a -58 dB (antes, 7-8 dB bajo una voz normal); la mitad de volumen desde que habla Maxi |
| M4 bocina | no aplica | salió |
| M5 aire de "Pagame." | resuelto | 0,41 s hasta "Y sí."; pausa previa de 0,80 s, sin música |
| M6 "Cobrado: $ 0" | resuelto | 1,16 s |
| M7 orden que suma | resuelto | 2,1 s de plano; el total queda quieto ~1,16 s |
| M8 "Que dale." | resuelto | toma 18-c, dos golpes de voz separados |
| M9 "Que ya que estoy." | parcial | el "Que" ya tiene nivel; el STT no lo confirma (B2) |

Bajas de r1 resueltas: crac a tiempo, tics del total más bajos, barrido del limpiaparabrisas a 0,38 s, aire al final (0,15 s).
Quedan el hueco de 28,9-34,9 (B3) y "Sin cobrar: $ 0" en 0,94 s, que ahora sigue entero en el cierre.

## Defectos de r1 · guion y datos
- M1 quién confirma: **resuelto**, "Confirmó Walter · hora" en cada agregado. · M2 cartel: **resuelto**, "Una orden / más tarde…", completo ~0,65 s antes del círculo de salida.
- M3 los agregados vuelven: **resuelto**, "4 agregados: $ 4.400" durante 1,2 s. · M4 la objeción: **resuelto** en la descripción.
- B1 "¡CRAC!", B3 "no baja", B4 portada, B5 "$ 0" del cierre, B8 fuentes y B9 nota del plan: resueltas. B2 (minutos en la lista final): sigue, aceptada. B6: no se toca. B7: ver B2 de arriba.

## Medido y bien
- -14,0 LUFS · pico real -2,9 dBTP · sin clipping en el final.
- Voz contra resto (ventanas pareadas): mediana 24,7 LU, mínimo 6,3, en el murmullo del vidrio. Con el criterio viejo (máximos del tramo) el mínimo es 1,9.
- Pausa del bidón: 1,01 s entre voces, sin música, con aire a -44/-52 dB. Ninguna toma elegida termina cortada.
- Las burbujas entran 0,04 s antes de su voz; "¡CRAC!" cae con el golpe. No vi en el código efectos sin acción visible.
- Rótulo rojo 1,8 s · orden con el total 1,5 s · SUMA 2,7 s · scalerics.com 1,65 s · cierre 3,3 s · solución + cierre 51 %.

## Cifras y textos leídos en cuadro
- 7.300 + 400 = 7.700 · + 400 = 8.100 · + 1.600 = 9.700 · + 2.000 = 11.700. Agregados: 4.400 = 2 h 45 a $ 1.600. "$ 7.660" en 29,9 es el giro del número.
- 9:00 + 2 h 45 = 11:45 · + 20 min = 12:05. Confirmaciones 9:02, 9:35, 9:50 y 10:50: cierran con los minutos de fuentes.md.
- Orden 1.691 y SBC 4127 iguales en todas las pantallas. Contador × 1 a × 4 = "4 pavadas".
- **Sin rastro** de la bocina, $ 4.800, $ 12.100, 12:00 ni 12:20 en pantalla, descripción o fuentes. En `guion.txt` solo aparece "sin la bocina" en la nota del encabezado.
- Ortografía y voseo bien. Sin marcas, "bot", muletillas ni rayas largas.
- **Promesas:** carga una persona, el cliente confirma, "Cobrado" es una marca y "Sin cobrar: $ 0" es de esa orden. Entra en "sistemas a medida".
