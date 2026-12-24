# vete-se-la-comio · revisión de sonido y ritmo · r1
Medido sobre `renders/vete-se-la-comio-final.mp4` (53,0 s, 15 fps) y los stems. Trabajo en `renders/qa-r1-sonido/`. No escuché el audio: son mediciones de nivel, forma de onda y cuadros. No se corrió tiempos.mjs.

**Veredicto: NO sale todavía: 1 ALTA, 5 MEDIAS, 6 BAJAS.** La mezcla general está bien.

## Bien
-14,0 LUFS, pico real -4,4 dBTP, sin clipping. Voz sobre el resto: mínimo 9,1 LU, mediana 27,9. Máximo sin voz: -31,5 LUFS. El audio del MP4 coincide con mezcla.wav (desfase 0 ms). Burbujas, "mañana." (11,35 y 48,44) y paneos caen con la voz. Cierre 3,18 s. Los planos más largos (P1 4,16 s, Q1 3,8, P2i 3,8, Q5i 3,55) cambian de burbuja cada ≤ 1,3 s: no hay tiempo muerto.

## ALTA
1. **21,25-21,68 · el ÑAM no suena.** `bsb-rasga` se usa desde 0 con dur 0,22 y ese tramo del archivo es la cabeza muda (el rasguido está entre 0,2 y 0,8 s): da unos -53 LUFS en el MP4 contra los -31,5 pedidos. `bsb-masticar` (0-0,4 s) también cae en una parte floja: unos -38 contra -32. Como la ganancia tiene tope 0 dB, no puede subir. En el MP4, 21,2-21,5 mide -49 a -54 LUFS: aparece "¡ÑAM!" en pantalla y no se oye nada. Es el remate de la parte 1. Arreglo: `bsb-rasga` con `desde: 0.3, dur: 0.4` y `bsb-masticar` con `desde: 1.35` (ahí está el mordisco fuerte), y volver a medir 21,2-21,8 (meta -32 a -31,5).

## MEDIA
2. **5,11 · 12,51 · 16,72 · 17,07 · 34,15 · los `k-tick` salen como un chasquido.** Son un salto de pocas muestras (pico -14,6 dBFS sobre un fondo de -50 a -55), y dos caen justo en el silencio del giro de Coco. Riesgo de que parezca un defecto de edición. Cambiar por algo blando (`k-cloth_1` muy bajo) o dejar el silencio.
3. **Música casi inaudible en todo el reel.** Los agaches de cada voz (de -0,75 a +0,95 s) se encadenan y nunca vuelve a su nivel: el resto queda ~28 LU debajo de la voz y entre -39 y -54 LUFS en las pausas. Tampoco se nota el corte seco de 20,84. Sobra margen (mínimo pedido 6 LU): agachar menos (0,38 → ~0,15) o achicar las ventanas, sin pasar -31 sin voz.
4. **16,42-18,27 · la plata en rojo: 4 renglones en 1,85 s**, todos de golpe, y los tics de 16,72 y 17,07 no corresponden a nada visible. Que entren por renglón (el tic con cada uno) y que "= $ 14.400" quede ≥ 1,2 s, o sacar un renglón.
5. **42,96-43,99 · "Volvieron: 7 de 12 / 7 baños × $ 1.200 / = $ 8.400" dura 1,03 s**; el estado "6 de 12" dura 0,4 s. Es el número que vende: necesita ≥ 1,6 s ya en 7.
6. **18,33 · b11 "Te hago otra."**: en 4 tomas el STT oye "otra", "otra", "ya vota", "ya Bogotá". Se pierde "Te hago". Regenerar una o dos tomas más claras.

## BAJA
7. 38,19-39,16 · "Avisos enviados 12 ✓" se lee 0,97 s, con la voz encima.
8. 39,16-40,91 · mensaje a Graciela: 10 palabras en 1,75 s, justo.
9. 25,02 · el texto del cartel desaparece 0,3 s antes de que el narrador termine "tarde" (25,33); completo se lee ~0,3 s.
10. 39,14 · la campanita de la puerta suena con el mensaje y otra vez a los 40,89 con Graciela: dejar solo notificación y vibración en el mensaje.
11. 8,56 · "Está perfecto." 2-3 LU más baja que las demás (-19,1 contra ~-17 LUFS).
12. 52,86 · la voz termina 0,1 s antes del final: cierre un poco abrupto.

## Tomas ("oyó:")
- **Regenerar:** b11.
- **Escuchar, si se puede:** b5-b ("acá que de un cerillo": todo coincide menos "sello"; las otras tres tomas salieron peor).
- **Limitación del STT:** SELLO en i21-b ("si yo", ll rioplatense), g14 ("está" por "Esta"), i9-b (no oye "¿Y"), gr17-a (la "a" de "a Mora"), b4-c ("quién", bien). El resto coincide.

## No miré
Calidad visual, datos y portada. El MP4 es a 15 fps: la sincronía fina hay que confirmarla en el de 30.
