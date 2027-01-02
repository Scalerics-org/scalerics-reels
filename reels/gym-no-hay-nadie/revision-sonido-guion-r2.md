# gym-no-hay-nadie · revisión de sonido, ritmo, guion y datos · ronda 2 (02-01)

Sobre `renders/gym-no-hay-nadie-final.mp4` (15 fps, 53,0 s, 07:51 UTC). Stems regenerados en una copia fuera del repo: su `mezcla.wav` es idéntica byte a byte a la del reel. Sin Chrome ni STT. Nadie escuchó: es medición y cuadros (`renders/rev/sg2/`).

**ALTA 0 · MEDIA 2 · BAJA 6. Ninguna pide voz nueva.**

## Medidas
- -14,0 LUFS, pico real -2,9 dBTP, LRA 9,2, sin clipping.
- Voz-resto: mínimo 18,3 LU pareado, 14,7 con los máximos del tramo, mediana 25,8. Ningún tramo bajo 6.
- Voces entre -11,1 y -12,7 LUFS. Sin voz, máximo -30,7 (36,5 s) y -30,8 (49,5 s): 0,3 sobre el techo, sin importancia.
- Sin pozos de silencio: el fondo nunca baja de -60 dB salvo los últimos 0,05 s.
- Puntas: todas las voces se apagan solas hasta el fondo; ninguna cortada de golpe.
- **"¿La última?" está entera.** La "a" final dura ~0,12 s (0,52-0,64 de la toma), lo mismo que la de "La última." de Leandro (0,50-0,62), con sus formantes y fundido. Termina cerca de 230 Hz (168 ya casi apagada; antes 115). Quedan 0,10 s antes de "Yo.".
- **"Es la misma.":** arranca en 133-145 Hz, hay fricción de "s" (débil) y cae a 70. Remate grave, bien.

## ALTA
Ninguna.

## MEDIA
1. **14,39-14,53 · "Ayer no había nadie." no tiene aire.** La voz termina en 14,39, a los 0,14 s se va la burbuja y entra el rótulo rojo con golpe. Es el remate de P3: pisa la risa (el mismo problema que tenía "Ahora."), y sin sonido la burbuja dura ~1,1 s compitiendo con el giro de cabezas. **Arreglo:** `T.rot = fin(m10) + 0.40` y `T.p4 = T.rot + 1.80` (+0,10 s en total). La plata queda entera ~1,15 s, suficiente.
2. **12,7-14,5 · el chip "Martes, 15:00." tapa la parte de abajo de "ESTUDIO" en el cartel.** El push-in baja el cartel y el chip lo pisa (ver `altos.png`, segundo cuadro); en el resto de los planos lo roza, y el rótulo rojo (14,5-16,5) se le apoya encima. Se lee como error. **Arreglo:** bajar chip y rótulo ~30 px, o no mostrar `CARTEL` en `CAM_P3Z`.

## BAJA
1. **27,0-29,6 · "El otro lunes, 18:30." después de "Otro lunes, 19:00."** se puede leer como el mismo lunes, media hora antes. "Al lunes siguiente, 18:30. / En casa." lo aclara. Vale la pena: solo texto.
2. **36,3-37,5 · la mano de Leandro** es una palma abierta hacia adelante: parece "pará", no "pasá". El rótulo lo salva. Palma hacia arriba, apuntando al asiento.
3. **28,4-29,7 · "¿A qué hora venís?"** llega casi a los dos bordes de la pantalla del celular. Achicar ~8 %.
4. **48,0-48,9 · "Es la misma."** sin recuadro, cuando "primera" sí lo lleva. "la misma" en verde une pregunta y respuesta para el que no oye.
5. **35,97-42,71 · 6,7 s sin voz** (r1: 6,6) y "$ 16.800" quieto 1,6 s. Hay cambio cada ~2 s y son las pantallas que se venden: se aguanta. Si hay que compensar MEDIA 1, sacar 0,1-0,2 s de Q3b.
6. **10,7-10,96 · "¿A vos también te dijo?"** sigue cayendo al final; por el sentido funciona. No tocar.

## Ronda 1, punto por punto
| punto | estado |
|---|---|
| Sonido M1 "¿La última?" cae | resuelto (sube a ~308 y termina en ~230 Hz) |
| Sonido M2 "Es la misma." | resuelto |
| Sonido M3 rótulo congelado y mudo | resuelto (tres golpes; quieto 1,3 s para leer) |
| Sonido M4 "Ahora." sin aire | resuelto (0,42 s + 0,08) |
| Sonido M5 clanc | resuelto (-30,8 LUFS, en el cuadro en que caen las placas; 0,42 s de aire) |
| Sonido M6 "nadie." cortada | resuelto el tajo; queda el aire (MEDIA 1) |
| Sonido B1 tramo sin voz | sigue, aceptable |
| Sonido B2 pozo del aire · B3 murmullo Q4b · B6 "Yo." · B7 resto en m7 · B8 pasos · B9 push-in | resueltos |
| Sonido B4 cortes repetidos | resuelto (0,72 s el primero) |
| Sonido B5 "te dijo" | sigue, no tocar |
| Guion M1 plata con la sala vacía | resuelto: sala repleta, "En un año" |
| Guion M2 consulta ya adentro | resuelto: casa, 18:30 (ver BAJA 1) |
| Guion M3 la cola desaparece de un día a otro | resuelto: "Otro martes" |
| Guion M4 40 → 26 | resuelto: "Gente los lunes a las 19", 76 → 85 |
| Guion M5 "¿La última?" sin sonido | resuelto: Nacho entra, Sole se da vuelta y levanta la mano |
| Guion M6 la repetición no se ve | resuelto: 49,0-49,65, suben piernas y placas, sin burbuja |
| Guion B1, B2, B7, B8, B9 | siguen, aceptables |
| Guion B3, B4, B5, B6 | resueltos |

## Mirado como dueño de gimnasio, sin sonido
- **Se entiende a la primera y pega:** la cola, "A las tres" tres veces, el martes a las 15 con todos, "Ahora.", "Dice que pases." y el final. Se lo manda a otro dueño.
- **Qué compra:** gente ahora, reserva por hora, panel de horas y plan tranquilo. Claro. 55 % del reel.
- **Cuentas:** 9 × 1.900 = 17.100; 12 × 1.400 = 16.800; 8 + 1 = 9; 76 → 85. Cierran.
- **Días y horas:** lunes 19 → martes 15 ("ayer" es cierto) → martes 19 → otro lunes → lunes siguiente 18:30, reserva 21:00 → otro martes 7 y 19 → un mes después → jueves 13:00 y 13:58 (6 anotados a las 14, cuatro en cuadro). Cierran.
- **Promesas:** ninguna de más; dice "socios nuevos", no reserva la máquina, sin estadísticas externas. La descripción explica cómo se cuenta. $ 1.400 y el tope de 40 siguen siendo supuestos para Juan.
- **Cierre:** HORARIO en voz, pantalla y primera línea de la descripción; 2,93 s.

## Veredicto
Listo para entregar una vez corregidas las dos MEDIA (tiempos y posición, sin voz nueva) y la BAJA 1. Después del render a 30 fps, mirar 12,7-16,6 y 49,0-50,1.
