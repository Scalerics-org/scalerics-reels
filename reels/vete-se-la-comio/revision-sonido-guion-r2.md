# vete-se-la-comio · revisión de sonido y guion · r2
Sobre `renders/vete-se-la-comio-final.mp4` (53,0 s, 30 fps) y los stems. Trabajo en `renders/qa-r2-sonido/`. No escuché el audio: son mediciones y cuadros. No se corrió tiempos.mjs.

**Veredicto: por sonido y guion puede salir. 0 ALTAS, 1 MEDIA (no frena, pero conviene escucharla), 8 BAJAS.**

## MEDIA
1. **18,27-19,47 · b11 "Te hago otra.": no queda apurada, pero es la voz más procesada.** 4,6 síl/s (la toma original, sílaba por sílaba, va a 3,5). El riesgo es otro: `silenceremove` + `atempo 1.34` dejan "otra" separada, con ~0,09 s de casi silencio antes y un arranque en seco a los 18,93 (de -28 a -5 dB en 1 ms), y otro hueco de ~0,1 s en la "t". Puede sonar entrecortada. Alguien tiene que escucharla. Alternativa ya grabada y medida: **11-bruno-e** (0,83 s, sin acelerar ni cortar). El STT oyó "thiago otra", que es "te hago otra" dicho de corrido. Yo pondría esa a tempo 1,0, sin regenerar nada; libera ~0,35 s.

## BAJA
2. 16,3 y 36,6-42,4 · "Este mes no vinieron: 12" / "No vinieron 12" y después "Volvieron este mes: 6 de 12": leído literal se contradice. "Dejaron de venir: 12" en los dos lugares lo arregla.
3. 41,98 · 7 volvieron con el aviso recién enviado y Graciela entra enseguida. "Avisos de este mes 11 → 12" lo explica (6 ya habían vuelto); queda como compresión de comedia.
4. 38,67-40,37 · mensaje a Graciela: 10 palabras en 1,7 s, justo.
5. 25,31 · el texto del cartel se va 0,18 s antes de que el narrador termine (25,49); completo se lee ~0,5 s.
6. 5,74 · b5 "Acá queda un sello.": el STT no la reconoció en ninguna de 5 tomas ("acá que de un cerillo"). 5,6 síl/s, tempo 1,1: no es velocidad. El globo y el inserto "1 sello" la cubren. Escucharla.
7. "Los puntos quedan." y el canje desde el celular del cliente siguen "para confirmar con Scalerics" en `fuentes.md`. No lo puedo verificar.
8. `NOTAS-constructor.md`, línea 31, todavía dice $ 7.200 y $ 8.400; los tiempos del cuerpo de `guion.txt` son los estimados. No se ve en el reel.
9. 53,0 s: largo frente a la guía de ~45 s; igual que otros ya entregados.

## Críticos pedidos
- **ÑAM: se oye.** 21,4-21,9 mide -31,2 LUFS momentánea (en r1, -49 a -54 en los 0,3 s del arranque), pico -13,2 dBFS, con el resto en -55: sale limpio del silencio. El golpe cae a los 21,50, 0,1 s después del cartel. Casi toda la energía está sobre 1 kHz, que el parlante del celular reproduce. Queda ~19 LU debajo de las voces porque manda el techo de -31.
- **Cuentas con $ 950: coherentes.** 12 × 950 = 11.400 (16,9) · 6 × 950 = 5.700 (42,0) · 7 × 950 = 6.650 (42,4) en pantalla, guion y fuentes. `descripcion.txt` no lleva cifras. El precio coincide con `vete-turno-bano`. El único "1.200" que queda en fuentes es el precio citado de Petme. También cierran 1 + 8 = 9 sellos, 9 × 100 = 900 y 3 × 100 = 300.

## Velocidad de las voces (sílabas por segundo)
Conteo mío, sin pausas; en i7 el detector toma las consonantes sordas como pausa (daba 8,8): corregido, ~5,2.
| voz | tempo | síl/s | voz | tempo | síl/s |
|---|---|---|---|---|---|
| i21 cierre | 1,10 | 7,5 | b5 | 1,10 | 5,6 |
| g18 | 1,00 | 7,0 | g6 | 1,00 | 5,6 |
| g1 | 1,08 | 6,7 | b2 | 1,00 | 5,4 |
| i9 | 1,12 | 6,6 | i8 | 1,06 | 5,3 |
| b10 | 1,08 | 6,6 | i7 | 1,08 | ~5,2 |
| g14 | 1,05 | 6,5 | i20 | 1,00 | 5,1 |
| gr17 | 1,00 | 6,3 | b11 | 1,34 | 4,6 |
| b16 | 1,15 | 6,2 | g3 | 1,05 | 3,6 |
| i19 | 1,00 | 5,9 | | | |

(b4 "¿Quién?" y g12 "¿Vieron?": una palabra, sin acelerar.) **Ninguna mide apurada**: es ritmo de charla. La más rápida es el cierre (i21); si al oírla corre, bajarla a 1,05 suma ~0,15 s y el cierre pasa de 3,26 a ~3,4 s. Después de b11, la más estirada es b16 (1,15), sin señales raras en la medición.

## Pendientes de r1
**Sonido:** 1 ÑAM ✓ · 2 k-tick sacados ✓ · 3 música: menos agachada (mediana voz/resto 26,6 LU, antes 27,9), sigue discreta, mejora chica · 4 plata por renglones, total quieto 1,32 s ✓ · 5 "7 de 12" 1,62 s ✓ · 6 b11 el STT la oye completa ✓ (ver MEDIA 1) · 7 "Avisos 12 ✓" 0,87 s: sigue corto, lo explica el globo de la voz · 8 mensaje igual (BAJA 4) · 9 cartel mejor, no del todo (BAJA 5) · 10 campanita solo con Graciela ✓ · 11 "Está perfecto." pareja con las demás ✓ · 12 cola final de 0,2 s ✓.
**Guion:** 1 hora del mensaje sacada ✓ · 2 resuelto por la vía barata (BAJA 3) · 3 "no viene hace 3 meses" fijo ✓ · 4 "mañana." escrito 1,1 s (11,2-12,25) ✓ · 5 portada "¿Y la tarjeta? / Se la comió." ✓ · bajas: $ 950 ✓, período agregado (pero ver BAJA 2), cartel "1 baño = 100 puntos" ✓, el cartel del mostrador lo tapa el contador ✓.

## Bien
-14,1 LUFS, pico -3,1 dBTP, sin clipping. Voz sobre el resto: mínimo 16,6 LU. Máximo sin voz: -31,2 LUFS. Mezcla y MP4 con desfase 0 ms. Sin chasquidos sueltos: el toque de 31,87 es la nariz en "Canjear". Cierre 3,26 s. Sin planos muertos de más de 3 s. Cuadro 0: rubro gigante y escena en curso. Se entiende sin sonido. El remate pega y se manda: "Los otros ocho, mañana." vuelve como "El celular, mañana.". SELLO sale de la historia. Voseo, ortografía, descripción y portada bien.

## No miré
Defectos de modelado y cada corte cuadro por cuadro (arte). No reabrí los links de `fuentes.md`.
