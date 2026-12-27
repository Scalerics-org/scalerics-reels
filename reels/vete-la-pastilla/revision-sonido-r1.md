# vete-la-pastilla · revisión de sonido y ritmo · r1
Medido sobre `renders/vete-la-pastilla-final.mp4` (51,07 s, 15 fps), los stems y `partes/rec`. Trabajo en `renders/qa-r1-sonido/`. **No escuché el audio:** son medidas de nivel, tono, formantes, espectro y cuadros cada 0,5 s. No se corrió Speech-to-Text.

**Veredicto: 0 ALTA, 3 MEDIAS, 7 BAJAS.** La mezcla cumple. Lo que conviene tocar son dos tomas (i13 y g2) y la música.

## Bien
-14,0 LUFS, pico real -4,9 dBTP, sin clipping. Voz sobre el resto: mínimo 12,4 LU, mediana 28,1. Máximo sin voz -31,1 LUFS. MP4 y mezcla.wav con desfase 0 ms. Los cuatro tac caen en 1,72 · 5,86 · 8,21 · 30,56, con la pastilla en el piso y el cartelito. Las burbujas acompañan a cada voz. La música se corta de verdad en las dos pausas (15,6 y 40,95-41,7).

## Las tres tomas dudosas
- **i13-e "Me entero."**: están la "m", una sola "e", la "n", y "tero" con la "r" floja. Las dos "e" se funden ("mentero") y "me" queda ~5 dB por debajo de "te". La fusión es normal al hablar, pero 6 de 6 tomas dan "entero" o "mentira": el problema es la frase. **Regenerar como "Yo me entero."** (y la burbuja). Si no se regenera, 13-f es mejor que la e: "me" con más fuerza (-6 dB contra -11), vocal más abierta y "r" marcada.
- **g10-d "El queso, sí."**: están todos los sonidos. "Siri" sale de la "í", de ~0,33 s, con dos golpes de volumen (baja ~4 dB en el medio) y el tono que sube y baja (145→225→90 Hz). No hay una "r". **Se puede dejar.** La c tiene mejor pausa, pero "sí" sube hasta ~327 Hz y suena a pregunta; la a sale pegada; la b termina cortada.
- **g4-d "¡La tomó!"**: **el acento cae en la última.** "mó" dura ~0,45 s contra ~0,12 de "to", y tiene el pico de tono (~360 Hz contra 271). "la tomo" es el STT sin la tilde. Dejar.

## MEDIA
1. **27,60 · "Me entero."** Es la promesa del producto y es la palabra que menos se entiende. Arreglo: "Yo me entero." (arriba).
2. **2,44 y 46,08 · g2 "El jamón, sí."** "sí" sube de 205 a 372 Hz y termina arriba: contorno de pregunta ("El jamón, ¿sí?"), cuando lineas.tsv pide "bajando el tono". Suena dos veces y es el remate final. La 02-b sí baja (281→216 Hz), pero ese "sí" es más flojo y el STT solo oyó "el jamón". Arreglo: una o dos tomas nuevas que bajen; si no, probar la 02-b subiendo el "sí" ~4 dB.
3. **Todo el reel · la música está, pero de más baja.** Estimada desde el archivo y su ganancia: mediana ~-39 LUFS, máximo ~-33,6, unos 25 LU debajo de la voz. En un celular casi no se oye. Se nota sobre todo en los tramos sin voz: 24,0-26,5 y 28,5-34,6 (6 s seguidos de pantallas), y le quita fuerza al corte seco de 15,6. Arreglo: comprimir el pizzicato para subir su mediana ~4-5 dB sin pasar -31 de máximo. El techo se aplica antes de `ganancia.txt` (-1,4 dB): ahí hay 1,4 dB libres para la música y los efectos.

## BAJA
4. **45,50 · i18 "¿Se lo comió?"** termina cortada: cae de -13 a -49 dB en ~40 ms. Ya viene así de la toma original. Fundido de 60-80 ms, o la 18-b (final completo, pero 0,28 s más larga y muy aguda).
5. **16,35 · la pastilla contra el acero** es el remate de la parte 1 y suena más floja que un tac: pico -17,9 dBFS contra -7, -33,9 LUFS contra los -31,5 pedidos. Subirla ~2 dB.
6. **1,72 · 8,21 · 30,56 · el tac** es un pico de ~1 ms a -7 dBFS sobre un golpe de madera flojo: puede sonar a chasquido. Bajar `k-tick-1` ~3 dB y subir `madera-golpe` lo mismo.
7. **23,69 · el texto del cartel se va** 0,2 s antes de que el narrador termine "tarde" (23,91).
8. **31,68-33,06 · "Le avisamos a la Dra. Inés. No le des otra: ella te llama."**: 12 palabras en 1,38 s, sin voz que ayude. Y el panel (33,06-34,56): tres filas en 1,5 s. Dar ~0,4 s al aviso.
9. **47,65-51,07 · cierre de 3,42 s**, por encima de los 3 s. La frase dura 3,2: sale de acelerar i19 un poco más (hoy 1,07) o se acepta.
10. **38,96-43,70 · Q4, 4,7 s en el mismo encuadre.** Cambia de voz o de rótulo cada ~1,2 s y repite P4 a propósito: no lo tocaría.

## "oyó:" contra el guion
Las elegidas coinciden, salvo las tres de arriba. Diferencias menores del STT: i1 ("tomó la pastilla"), b5-b ("1" por "una").

## No miré
Calidad visual, datos y portada. Falta confirmar la sincronía fina en el render de 30 fps, y que una persona escuche i13, g10 y g2.
