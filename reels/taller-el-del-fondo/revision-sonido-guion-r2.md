# Revisión de sonido, ritmo y guion · r2 · taller-el-del-fondo
Sobre `renders/taller-el-del-fondo-final.mp4` (30 fps, 52,97 s) y los stems. Medido con ffmpeg y leído en la onda: **no escuché el audio**. Sin STT nuevo. Imagen: 2 cuadros por segundo todo el reel, y más seguido en P4b, Q1a, Q2, Q4 y Q5a.

## Altas
Ninguna.

## Medias
1. **NUEVO · 13,87-13,97 s · el beige atraviesa al blanco (P4b).** El beige entra marcha atrás por la boca mientras el blanco todavía sale por el mismo carril: 3 o 4 cuadros con un auto metido dentro del otro. Es justo el pasillo donde "no se puede pasar", y un mecánico lo ve. Causa, en `partes/src/04-mundo.js` línea 50: el blanco sale desde `T.p4b - 0.25` y el beige entra en `T.p4b + 0.42`. Propuesta: atrasar las cuatro entradas ~0,25 s (hay aire: el gris termina ~15,3 y el plano 16,25) y los cuatro `auto-entra` del `gen.mjs` lo mismo.
2. **SIGUE · 0,10 y 35,95 (w1) y 38,01 (w13) · dicción dudosa.** STT: "ya está mío" y "cuál muro". Se grabaron tres tomas más de cada una y ninguna salió mejor. La burbuja da la frase exacta. No frena la entrega; no gastar más tomas.

## Bajas
3. **29,28 y 29,48 s · Q1a:** los sonidos del gris y del beige entran 0,08 y 0,10 s después que los autos (`0.55, 0.78, 1.0` contra `0.5, 0.7, 0.9`).
4. **51,21-52,93 s · línea final:** 1,7 s para "Un sistema a medida para el patio de tu taller / scalerics.com", encima de la voz. Igual que en r1.

## Puntos de r1 · sonido
| r1 | estado |
|---|---|
| 1 "Donde dice." cortada | **Resuelto:** 12-b, cola completa hasta -54 dB |
| 2 "Es el del fondo." 0,14 s | **Resuelto:** fijo 1,92 s y 1,48 s |
| 3 voces a regenerar | **Parcial:** w6 = 06-c, STT exacto. w1: la "Ya" sube 7 dB, dicción igual. w13 sigue |
| 4 rótulo de la plata | **Resuelto:** 2,83 s el primero, 1,88 s el segundo, escalonados |
| 5 tablet "Va a tapar a 4" | **Resuelto:** 1,85 s |
| 6 clics de llave y faros | **Resuelto:** golpe en 34,5 y 49,6, con la acción |
| 7 marcha atrás | **Resuelto** en el armado: `vel` 1,5, 0,95 s |
| 8 el beige sin sonido | **Resuelto** |
| 9 Q5 fijo | **Resuelto:** push-in en la pausa |
| 10 línea final | **Sigue** (baja 4) |

## Puntos de r1 · guion
| r1 | estado |
|---|---|
| 1 frase ilegible | **Resuelto** |
| 2 orden de entrada | **Resuelto:** entran celeste, gris y beige; queda libre solo el 1; la tablet coincide |
| 3 chapita "1" | **Resuelto:** se lee 1 |
| 4 objeción del elevador | **Resuelto** en la descripción |
| 5 vereda de enfrente | **Resuelto** |
| 6 el celeste vuelve solo | **Sigue** (baja) |
| 7 etiquetas 20:00 y 18:30 | **Resuelto:** separadas |

## Verificado, sin defecto
- **Mezcla:** -14,0 LUFS, pico -2,5 dBTP, sin clipping, audio del mp4 alineado con la mezcla (1 ms).
- **Voz sobre el resto:** mínimo 6,2 LU con ventanas pareadas, mediana 25. **El 5,3 de "Van tres." no es defecto:** ese criterio compara el máximo de la voz con el máximo del resto en otro instante del mismo tramo. Entre 8,45 y 8,90 la voz (-10 a -18 dB) va entre 13 y 26 dB arriba del resto.
- **Voces parejas:** -11,1 a -13,0 LUFS momentánea. Sin voz, máximo -31,2.
- **Empalmes:** sin clics. El escalón de +7 dB de w1 cae en el silencio previo a "está". Todas las voces cierran con cola.
- **Pausas:** 1,0 s antes de "Mío.", 0,9 antes de "Pronto." a Graciela, 0,6 antes de "El tuyo.", 0,9 antes de "Siempre te vas último"; con aire de fondo.
- **Burbujas = guion.txt.** Cuentas: 0,75 h x $ 1.600 = $ 1.200; x 20 = $ 24.000. 11:00 + 45 min = 11:45.
- **Horas, colores y lugares** iguales en pasillo, tablet y etiquetas. Cuatro delante de Walter, tres delante de Graciela, "Van tres." correcto.
- **Promesas:** nada en pantalla ni en la descripción pasa lo que admite fuentes.md.
- **Descripción:** FONDO en la primera línea, videollamada, 6 hashtags, voseo, sin "bot" ni rayas largas.

## Veredicto
**Se entrega** por sonido y guion. Conviene corregir antes la media 1, que es visual y corta; si el director de arte la marca como alta, manda su criterio.
