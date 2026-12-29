# dist-es-urgente · sonido, ritmo y guion · ronda 2

Sobre `renders/dist-es-urgente-final.mp4` (30 fps, 1601 cuadros, 53,37 s). Stems regenerados con `MEDIR=1` en una copia aparte: la mezcla sale idéntica byte a byte a la del reel. Cuadros cada 0,5 s y cuadro por cuadro en los dos ¡paf! y los dos toques. Sin STT ni Chrome. **Nadie escuchó el audio: todo sale de medidas y de `medidas.tsv`.**

## Alta
Ninguna.

## Media
**M1 · 42,2-45,2 · Los carteles del miércoles están desordenados: "JUEVES · LUNES · VIERNES".** Se leen grandes durante 3 s, justo en la escena que muestra el orden. El martes van bien (MIÉRCOLES · JUEVES · VIERNES), y un dueño lo ve como error.
Propuesta: en `partes/src/08-render.js`, línea 35, `["JUEVES", "VIERNES", "LUNES"]`. No toca voz ni tiempos; hay que volver a renderizar.

## Baja
- **46,6-49,1 · tablet de Rubén:** el pulgar roza el final de "Completo" en el renglón Ayer. Se lee igual.
- **50,4 · "Comentá":** el STT oyó "Comenta" en las dos tomas; no prueba que falte el acento. Conviene que alguien lo oiga, junto con "Ese de allá." y "Para ayer.".
- **`partes/pausas.py`:** usa `n21 + 0.51`, la duración vieja, y mide mal el segundo corte de música. No afecta al video.

## Puntos de r1: sonido
| punto | estado |
|---|---|
| A1 ¡paf! mudo | **Resuelto.** Picos en 6,136 y 49,356 s; la etiqueta queda apoyada en los cuadros de 6,133 y 49,367 s (≤ 12 ms). Golpe de -22 dB (20 ms) sobre una cama de ~-41: unos 19 dB. El primero cae en el hueco entre los dos "urgente" |
| M1 "Ese." | **Resuelto en lo medible.** Toma entera nueva; "ese día ya" es compatible con "Ese de allá". Falta oírla |
| M2 "Para ayer." | **Resuelto en lo medible.** 1,11 s, las dos palabras separadas por un hueco. Falta oírla |
| M3 lectura en P5 | **Resuelto.** 3,25 s; Nico asoma a 1,22 s |
| n4 baja, d3 alta | Resuelto: -12,1 y -10,9 LUFS |
| rótulo verde | Parcial: 1,95 s (antes 1,75). Alcanza |
| tablet del depósito | Resuelto: tic en el renglón 1; 1,95 s, se leen "HOY 4" y "Súper Héctor" |
| línea final | Resuelto: 1,9 s |
| "Comenta" | Sigue sin poder verificarse (ver Baja) |
| sincronía a 30 fps | Resuelto en los ¡paf! y los toques |

## Puntos de r1: guion
| punto | estado |
|---|---|
| Media 1, por qué viernes | **Resuelto.** Tablet: "Ayer · Completo", "Jueves · Completo", "Viernes · 1 lugar"; HOY 4 con cuatro pallets |
| Media 2, martes gris con candado | **Resuelto.** Verde con tilde; solo cambia a "Completo" |
| Media 3, de quién es la pantalla | **Resuelto.** "Depósito · martes", marco sin muesca |
| Media 4, rótulo de plata | **Resuelto.** "Se lo vendió otro" / "3 ventas así por mes" |
| Baja 1, pedido de Graciela | Parcial: "10 cajas", sin monto. Alcanza |
| Baja 2, viernes de Graciela | Resuelto: pasa a "Queda 1 lugar" al tocarlo, y Héctor ve 1 |
| Baja 3, quién pone los lugares | Sigue solo en la descripción. Aceptable |
| Baja 4, separadores | Resuelto |
| Baja 5, `fuentes.md` | Resuelto: referencias corregidas y licencia de `sorbo.wav` |
| Baja 6, publicación | Sigue: no pegarlo a `dist-una-caja` ni a `taller-el-del-fondo` |

## Medido y bien
- Integrado -14,0 LUFS, pico real -2,9 dBTP. Voz sobre el resto: mínimo 10,2 LU, mediana 23,1, ningún tramo por debajo de 6. Sin voz, máximo -31,8 LUFS (techo -31).
- Sin clics aislados en ninguna de las 23 voces, incluidas d8 y n21; todas empiezan en cero.
- Pausas: P1 0,52 s · P4 0,80 s · Q4 0,88 s. En P4 y Q4 la música se corta.
- Burbujas iguales al guion. Cuentas: 11 + 1 = 12 = 4+3+2+3; 30 × $ 1.200 = $ 36.000; × 3 = $ 108.000. Miércoles: 3+1 = 4 y 2+2 = 4, como dice `fuentes.md`.
- Lo que se promete en pantalla y en la descripción está en `fuentes.md`. Descripción: palabra en la primera línea, videollamada y 6 hashtags.
- Parte 2 + cierre: 53 %. Cierre de 2,96 s.

## Veredicto
Sin altas. **Se entrega una vez corregida M1** (un cambio de orden y otro render). No hace falta otra ronda de sonido: la mezcla no cambia.
