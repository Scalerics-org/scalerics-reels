# taller-quien-te-hizo-esto · revisión de sonido y ritmo · ronda 1

Medido sobre `renders/taller-quien-te-hizo-esto-final.mp4` (15 fps, de revisión). Los stems se regeneraron con `MEDIR=1` en una copia aparte (`renders/qa-sonido/copia`; la mezcla sale idéntica byte a byte). Sin STT y sin Chrome. **Nadie escuchó el audio: todo sale de medidas, espectrogramas, F0, formantes y `medidas.tsv`.**

## Alta
Ninguno.

## Media
**M1 · 13,37-14,06 · La burbuja del chiste se va antes que la palabra.** "soltó el moñito." está en pantalla ~0,7 s y se corta al pasar a P4b (14,06), justo cuando Graciela empieza a decir "moñito" (~14,0 a 14,95). Sin sonido no da el tiempo; con sonido, la palabra del reel suena sin texto.
Arreglo: mantener la burbuja (o un rótulo "el moñito.") sobre P4b hasta `T.rot` (14,84), o atrasar el corte: `T.p4b = T.g9 + 1.9` (P4b sigue llegando antes que la plata).

**M2 · 35,1-35,22 · "Uh. El moñito." (w11) termina cortado.** La toma 11-walter-a viene truncada de origen: la "o" final está a -29 dB en la última muestra del archivo, y después hay silencio digital (la b baja sola hasta -60/-70). En la mezcla hay un fundido de 40 ms y el cambio al celular 20 ms después, que lo disimulan en parte.
Arreglo: fundido más largo solo en esa línea, `voz("w11", T.w11, 0.5, { fin: 0.1 })` (no cambia tiempos). Si al oírlo sigue cortado, usar 11-walter-b, que está entera (con su silencio recortado a 0,26 s queda ~0,4 s más larga). No hace falta regenerar.

## Baja
- **45,41-46,09 · la pausa antes de "Se nota." no baja.** La música se corta, pero `calle(T.q3, DUR, -49)` sigue: el fondo pasa de -36,1 a -35,6 dB RMS. En la pausa de P1b sí baja (-33,4 a -37,1). Arreglo: cortar la calle entre `T.q5o` y `T.q5w`, como en P1b (queda el `aire`).
- **10,93 y 40,52 · `k-tick-1`:** cumple el techo en LUFS, pero tiene picos de -9,3 y -8,3 dBFS que duran menos de 1 ms (los demás efectos, -11 a -22): puede oírse como un clic digital. Bajar esos dos `techo` ~5 dB o ponerles `lp: 5000`.
- **31,56-33,76 · el mensaje en el celular:** 2,2 s en total, y completo (precio y botones) solo ~1,4 s. Es la pantalla que vende: +0,3 s, o que el texto entre antes. El `guion.txt` dice 2,5 s.
- **28,83 · Óscar se toca la frente (Q1o) y no suena:** en P3o el mismo gesto lleva un tic. Repetirlo, más bajo, ayuda a que se reconozca.
- **`guion.txt`:** pone 2,5 s también en Q4t, que dura 2,1. Solo el texto.

## Tomas dudosas
| línea | veredicto |
|---|---|
| "moñito" (g9, w11, w15) | **dejar; que alguien la oiga una vez.** En las tres el segundo formante sube de corrido desde la "o" hasta la nasal: g9 883 → 1.971 Hz, w11 927 → ~2.400, w15 797 → ~2.400. Es lo esperable en una "ñ"; una "n" suele quedar cerca de 1.500-1.800. No es prueba total, porque la "i" que sigue también empuja hacia arriba. "monito" es una palabra más común y el STT pudo preferirla |
| "Aguantó, ¿eh?" (o3) | **dejar la b.** Entera: "aguantó", y la "o" se desliza a la "e" sin pausa, con el tono subiendo de 102 a 181 Hz (pregunta). Por eso el STT oyó "aguantó e" |
| "Comentá" (o16) | **dejar la b.** El tono salta de ~165 a ~260 Hz en "-tá": acento al final |
| "Es provisorio." (o5) | dejar: hay una "e" de 80 ms y la "s" casi no está ("e' provisorio") |
| "Qué prolijo." (o13) | dejar: "Qué" está entero, con su "k" y su vocal |
| "está anotado" (m7) | dejar: las dos "a" se funden ("está'notado"), habla normal |

## Está bien (medido)
- Integrado -14,1 LUFS, pico real -3,1 dBTP, sin recorte. Audio del mp4 alineado con la mezcla (0 ms).
- Voz sobre el resto por tramos de 0,5 s: mínimo 12,2 LU, mediana 26,2. Voces entre -11,1 y -13,1 LUFS momentáneos.
- Tramos sin voz: máximo -31,1 LUFS (12,0 y 36,5 s): cumple por 0,1; no subir nada ahí.
- Los tres recortes internos de `procesar.sh` (o5, g9, w11) caen en silencio (-45 dB o menos). En o5 y w11 el corte se lleva a lo sumo los primeros 20 ms, muy bajos (-30 y -42 dB), del arranque de "El": la vocal entra entera, sin sílabas comidas. No se detectaron clics en las voces.
- Pausas: 0,9 s antes de "Aguantó" y 0,7 s antes de "Se nota.".
- Cartel: "Una lista de pendientes" entra algo antes que la voz y "más tarde…" con el narrador; entero de ~23,45 a 24,05. El iris abre sobre el final de "tarde".
- Corte del alicate, toques, tildes, llavero y panel caen con su acción (el mp4 es de 15 fps, ±67 ms: repetir a 30).
- Burbujas iguales al guion. Ningún plano queda más de 3 s sin un cambio. Cierre: 2,89 s.
- "Oyó" contra el guion: aparte de la tabla, sin diferencias en las tomas usadas.
