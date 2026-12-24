# dist-el-sobrino · revisión de sonido y ritmo · r1

Medido sobre `renders/dist-el-sobrino-final.mp4` (52,8 s, 15 fps) y los stems (calzan con el mp4: 1 ms de corrimiento, 0,35 dB de diferencia).
Nadie escuchó el audio: es medición, lectura de código y cuadros cada 0,4 s. No se llamó al STT.

## Lo que está bien
- Integrado -14,0 LUFS · pico real -2,5 dBTP · sin clipping (factor de aplanado 0) · LRA 5,1.
- Voz contra resto en tramos de 0,5 s: mínimo 14,1 LU, mediana 23,7 (se piden 6).
- Máximo sin voz: -31,9 LUFS (29,0 y 33,0 s), dentro del techo de -31.
- Cortes: no se midieron clics de edición. Los picos agudos de 15,63, 21,93, 24,11 y 31,31-32,51 s son efectos puestos a propósito (tics y pops). Sin tramos de mudo digital.
- Pausas pedidas, todas cumplen: antes de "No me acuerdo." 0,86 s (≥ 0,8) y antes de "¿Quién habla?" 1,02 s (≥ 0,9), las dos sin música y con
  ambiente a -35/-42 dBFS; "ERROR 8" a la vista 1,10 s (≥ 0,8); antes de "Avanzamos." 1,24 s entre voces (≥ 0,4); antes del calendario 0,40 s.
- Burbujas: entran 0,04 s antes de su voz, y las de dos tiempos caen con la segunda frase, salvo M3.
- Parte 2 + cierre: 28,7 s = 54,4 % (≥ 50).
- Ningún plano de más de 3 s queda sin cambio (P1 4,3 s, P2 5,2 s, Q1 3,3 s y Q4 4,6 s cambian de burbuja y de gesto).

## ALTAS
**A1 · 15,72-17,46 s · la plata del problema no se llega a leer.** "26 pedidos frenados / $ 780.000" dura 0,88 s y "3 le compraron a otro / $ 90.000"
lo reemplaza y dura 0,86 s. En esos 1,86 s de plano también hay que leer el chip "16:20." y el cartel "SIN FACTURAR", sin voz que lo diga.
Es el único lugar donde aparece lo que cuesta el problema.
Arreglo: que el segundo rótulo se sume debajo del primero en vez de reemplazarlo y llevar P3 de 1,86 a ~2,4 s.

## MEDIAS
**M1 · 8,72 s · "Error siete." termina cortado.** La toma `05-ruben-a` viene truncada de origen: el archivo se acaba con la voz a -17/-21 dBFS, sin cola
(la mayoría termina en -45 o menos). La última "e" se corta en seco y a los 0,16 s entra Rafa. La `b` no sirve: el STT oyó "error 100".
Arreglo: regenerar 05.

**M2 · 49,44 s · el "Comentá" del cierre no se oye claro como orden.** El STT oyó "comentar Rafa" en la `a` (la elegida) y "Comenta Rafa" en la `b`. Es la acción que
pide el reel; la tarjeta la cubre en pantalla, la voz no.
Arreglo: regenerar 24 con el acento marcado en el tono ("comenTÁ, voseo"). Que dure ≤ 3,1 s ya con el atempo, para no estirar el cierre.

**M3 · 40,87-42,33 s · "Uh. Rafa." suena pegado.** En `20-ruben-b` no hay silencio entre las dos palabras: el "Uh" se estira ~0,75 s y pasa directo a "Rafa", y el STT
solo oyó "Rafa". La burbuja muestra las dos palabras desde 40,83, así que "Rafa" se lee ~0,8 s antes de oírse. La `a` no sirve ("Plaza", y termina a -22/-27 dBFS).
Arreglo: regenerar 20 con pausa en el punto y partir la burbuja en dos tiempos ("Uh." / "Uh. Rafa.").

**M4 · 36,57 s · un ding sin nada en pantalla.** El tilde de "Pedido 0418: $ 41.700" ya está desde que se abre la ficha (~35,6 s); el sonido llega ~1 s después.
Arreglo: que el tilde aparezca con un pop en `T.q3i + 1.3`, junto con el ding. Además da un cambio en un inserto que queda quieto desde 35,7.

**M5 · 35,59-37,47 s · la regla se lee justo.** Abierta queda 1,9 s con cuatro renglones, el rótulo "Cada regla, explicada" y la burbuja "Lo dice ahí.": unas 20 palabras y números.
Es la prueba de lo que se vende.
Arreglo: Q3i de 2,2 a ~2,6 s, o sacar "Lista mayorista" y escalonar los renglones.

**Tiempo.** A1 y M5 suman ~0,95 s y el reel ya pasa el tope de 52 s del plan (52,8). De ahí se puede sacar: lo que el plan ya prevé ("Nadie la toca. ¿Qué hace?" pasa a "¿Qué hace?",
~1 s) o ~0,4 s del "Uh" al regenerar 20 y 0,2 s de P2i. Lo decide el coordinador.

## BAJAS
- **4,15 s · "El siete."**: `03-nico-a` también viene sin cola (termina en -23/-27 dBFS) y la `b` igual (-27/-29, y el STT oyó "Elsy"). Se nota menos que M1 porque el tono entra encima. Si se regenera 05, sumar esta.
- **14,07-14,33 s ·** entre "No me acuerdo." y "Pero no la toquen." hay 0,26 s (el plan pedía 0,3). Con 0,4 el primer remate respira.
- **48,68-48,76 s ·** "¿Quién habla?" tiene 0,08 s hasta el corte. Con 0,2 s más se ve la cara de Rafa; la reacción de Rubén y Nico (0,66 s) ayuda.
- **21,39 s · el stinger después de "Avanzamos."** queda a -35/-38 dBFS, y a -41/-44 con pasaaltos de 400 Hz (parecido a un celular): casi no se oye. Subirlo ~3 dB, sin pasar -31 LUFS.
- **4,21-4,8 s · el tono de la llamada** queda a -37/-47 dBFS con pasaaltos de 400 Hz. Es lo que cuenta que están llamando: subirlo ~2 dB.
- **Nivel entre voces:** de -9,3 LUFS (04 "¡Tío!") a -14,6 (17 "¿Y esto qué hace?"), 5,3 LU. Bajar 04, 20 y 21 ~1,5 dB y subir 17 y 15 ~1,5 dB.
- **49,42-52,8 s · el cierre dura 3,38 s**, apenas sobre los ~3 pedidos. Se arregla con M2.

## Toma por toma (medidas.tsv contra el guion)
| línea | toma | oído | veredicto |
|---|---|---|---|
| 01 · 02 · 04 · 06 · 07 · 08 · 09 · 10 · 11 | las elegidas | igual al guion | bien |
| 03 "El siete." | a | "el 7" | texto bien, cola cortada (baja) |
| 05 "Sí. Error siete." | a | "sí error 7" | **regenerar**: cortada (M1) |
| 13 "¿facturo lo de Héctor?" | c | "facturó lo de Héctor" | palabras bien; el STT puso "facturó": que alguien escuche si suena a pregunta |
| 14 · 15 · 17 · 18 · 19 | las elegidas | igual (a la 17 le pone "Y") | bien |
| 16 "No explotó." | b | "no explotó" | bien (la a, "Bluetooth") |
| 19b "A nadie." | b | "a nadie" | bien |
| 20 "Uh. Rafa." | b | "Rafa" | **regenerar** (M3) |
| 21 "Tío. ¿Qué error es?" | d | "tío qué errores" | sirve: suena igual, y la burbuja lo aclara |
| 22 · 23 | a · b | igual | bien |
| 24 "Comentá Rafa…" | a | "comentar Rafa y te mando…" | **regenerar** (M2) |
| 12 cartel | reusada de ya-lo-cargo | no figura en medidas.tsv | sin medir acá |
