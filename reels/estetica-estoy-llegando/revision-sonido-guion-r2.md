# Revisión de sonido, ritmo, guion y datos · ronda 2 · estetica-estoy-llegando

Sobre `renders/estetica-estoy-llegando-final.mp4` (15 fps, 53,0 s) y los stems. Sin STT: "oyó:" leído de `partes/rec/medidas.tsv`. Nadie escuchó el audio: son mediciones y cuadros (cada 0,5 s, más tiras a 15 fps en seis tramos). Lectura a 15 caracteres/s.
**Conteo: 0 ALTA · 3 MEDIA · 8 BAJA.** Ningún arreglo pide voces nuevas.

## MEDIA

| # | s | defecto | arreglo |
|---|---|---|---|
| 1 | 19,50-21,68 | Rótulo de la plata: 67 caracteres (4,5 s) en 2,18 s; el segundo dato, 1,88 s. Además sigue sin decir por qué no entra el último turno (los 25 minutos): M3 de guion quedó a medias | "25 min tarde: un turno menos" / "$ 1.800" / "Uno por semana: $ 7.200 al mes" y 0,4 s más (de dónde, abajo) |
| 2 | 33,86-35,68 | Tres textos a la vez en 1,82 s: chip "De 15:00 a 15:25: libre." (24), burbuja (19) y rótulo "Si a alguna le cambia la hora, le avisa" (39) = 82 caracteres (5,5 s). El rótulo de aviso es lo que se vende, y compite con los otros dos | Chip corto: "Libre hasta 15:25."; y adelantar `T.rotq2` 0,3 s (a 32,56, apenas entran las tildes), para que el aviso se lea sobre la tablet |
| 3 | 24,49-25,99 | La pregunta en el celular, el corazón del producto: ~93 caracteres con los botones (6 s) en 1,50 s, y los botones recién entran a los 0,5 s. Vuelve 0,46 s a los 28,2, no alcanza | Sumar 0,3 s a Q1c y entrar los botones a los 0,3 s |

### De dónde sacar el tiempo (0,75 s, sin pasar de 53,0 s)
Hacen falta 0,7 s (0,4 del punto 1 y 0,3 del 3). Son todos aires sin remate:
- P1, del fin de "Dale, te espero." al corte: 0,82 → 0,70 (**0,12**).
- P4, la puerta antes de "Qué lleno": 0,42 → 0,30 (**0,12**).
- P5, el celular que sube antes de Mario y de María del Carmen: 0,28 → 0,20 cada uno (**0,16**).
- Q2, el plano de "14:31.": 0,52 → 0,42 (**0,10**).
- Q4b, "Llegando.": trae 0,13 s mudos al principio del archivo; adelantar la voz (**0,10**).
- Q4c, cola de "Llegando." antes del corte: 0,20 → 0,05 (**0,15**).

No tocar: "La de casa.", Lorena quieta (14,37-15,29), "La tuya." ni la pausa antes del último "Estoy llegando.". Si se aplica, parte 2 + cierre queda en ~54,5 %.

## BAJA

| # | s | defecto | arreglo |
|---|---|---|---|
| 4 | 51,01-53,0 | Línea final: 41 caracteres (2,7 s) en 1,99 s, mientras se lee la tarjeta. La web, grande, se lee | Entrarla con la tarjeta (50,4), sin sumar duración |
| 5 | 29,62-30,62 | "A esa hora entra:" con las dos opciones: 1,0 s hasta el toque; queda en pantalla hasta 31,52, así que la elegida se alcanza a ver | Aceptable; si sobra tiempo, 0,2 s más antes del toque |
| 6 | 29,62-31,52 | "Completa, otro día" sigue debajo de "A esa hora entra:", aunque no entra a esa hora | "O completa, otro día" |
| 7 | 28,42-28,70 | El subtítulo de "Llego tarde. Pero llego." entra ~0,26 s después de la voz, y sigue hasta 30,78 cuando la frase termina en 30,08 | Entrarlo en `T.c13` y sacarlo en `T.c13 + LEN.c13 + 0.15` |
| 8 | 32,86-35,68 | "Si a alguna…" con Mario en la lista (B2 de r1; lo decidió el coordinador) | "Si a alguien le cambia" |
| 9 | 41,95-42,25 | La campanita ya suena antes del corte, pero en 42,25 María Noel aparece parada, sin entrar: los pasos quedan sin acción visible | Que se deslice 0,2 s desde la derecha, o sacar los pasos |
| 10 | `fuentes.md` | Sigue listando `sorbo.wav`, que ya no suena | Borrar esa línea |
| 11 | todo | El mp4 está a 15 fps (copia de revisión) | Render a 30 y volver a medir |

## Ronda 1, punto por punto

**Sonido:** 1 (tablet y aviso) resuelto en lo grave: rótulo 0,92 → 2,82 s; queda el punto 2 · 2 (hueco sin voz) resuelto con la c13; el más largo ahora es 30,08-33,96, 3,9 s, con música y toques · 3 parcial (punto 1) · 4 resuelto · 5 casi (puntos 5 y 6) · 6 resuelto (2,0 s de chip) · 7 mejoró (punto 4) · 8 resuelto: no queda ninguna muestra suelta · 9 resuelto · 10 resuelto · 11 parcial (punto 9) · 12 resuelto · 13 resuelto · 14 sin cambios: falta que alguien escuche n8, l4 y n18 · 15 pendiente.
**Guion:** M1 resuelto · M2 resuelto · M3 parcial (punto 1) · M4 resuelto · M5 parcial (punto 6) · B1 resuelto (salió la línea) · B2 sin hacer, por decisión · B3 resuelto (punto 2) · B4 y B5 resueltos · B6 igual, 53,0 s · B7 es de publicación.

## Medido y bien

- **Mezcla:** -14,0 LUFS, pico -3,2 dBTP, LRA 5,6, 0 muestras saturadas.
- **Voz sobre el resto:** mínimo 12,6 LU por tramo de 0,5 s (10,9 con los máximos del tramo); mediana 25,8.
- **Efectos sin voz:** máximo -31,4 LUFS.
- **Clics:** ninguno. Los saltos que marca el detector son los tics buscados y ataques normales de la voz.
- **Silencio digital:** ninguno. Dos valles de ~50 ms por debajo de -58 dB, en cortes de plano (15,27 y 35,64).
- **Parte 2 + cierre:** 29,03 s = 54,8 %. Cierre 2,78 s.
- **Sincronía:** celular que vibra, toques, tics de la tablet, puertas, llaves, pasos de Vale y termo coinciden con lo visible.

## Textos, cuentas y coherencia

- **Ortografía:** tildes, signos y voseo bien en burbujas, chips, celular, tablet, cartel, tarjeta, portada y descripción. Sin rayas largas, emojis, "bot" ni muletillas.
- **Cuentas:** 1.800 × 4 = 7.200. 15:25 + 1 h = 16:25. 15:25 + 30 min = 15:55, sale 15:58 y María Noel entra a las 16:00. De 15:00 a 15:25, 25 minutos.
- **Fechas y horas:** martes 12 y martes 19 de enero de 2027, correctas. Relojes de pared, chips, celular y tablet coinciden. Martes 19, 8:35, turno a las 9:00: llega 25 minutos antes, los mismos 25 de la parte 1.
- **Datos y promesas:** ningún dato externo, ninguna marca. Pregunta, no rastrea; avisa solo si cambia la hora.

## ¿Se entiende en mudo?

- **El banco:** sí. "Al trabajo:", "Al dentista:" y "A la hija:" están pegadas a su burbuja, entran con ella y se leen; cada uno tiene el celular en la oreja.
- **Lorena en su casa:** sí. El chip "Lorena, en su casa." está en los dos planos (45,24-46,36 y 48,25-50,22), el buzo es verde, el celular crema es el suyo y el plano anterior muestra el local cerrado.
