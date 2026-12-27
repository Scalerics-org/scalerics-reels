# vete-la-pastilla · revisión de sonido y ritmo · r2
Medido sobre `renders/vete-la-pastilla-final.mp4` (52,00 s, 30 fps, md5 6a76ae84…), los stems y `partes/rec`. Trabajo en `renders/qa-r2-sonido/`. **No escuché el audio:** son medidas de nivel, tono, formantes y saltos de onda, más cuadros a 4 fps y a 30 fps en los golpes. No se corrió Speech-to-Text.

**Veredicto: 0 ALTA, 0 MEDIA, 5 BAJAS. Por sonido y ritmo se puede entregar.** Ninguna baja obliga a otro render de imagen: 1, 2 y 3 son solo de mezcla.

## Mezcla
-14,0 LUFS, pico real -4,6 dBTP, 0 muestras recortadas, LRA 7,7. Voz sobre el resto: mínimo 13,0 LU, mediana 23,3. Máximo sin voz: -31,0 LUFS. MP4 contra mezcla.wav: desfase 0 ms.

## Los puntos de r1
| r1 | Estado |
|---|---|
| 1 · "Me entero." | **Resuelto.** "Yo me entero." (27,76), el STT la oye completa. Tono 281-308 Hz al principio y 160-174 al final: afirma. "me" ya no queda enterrado (a 1-2 dB de "te"). |
| 2 · "El jamón, sí." | **Resuelto.** El "sí" baja de 203 a 85 Hz; pausa de 0,34 s después de "jamón". Mismo audio en 2,44 y 47,29. |
| 3 · música baja | **Mejoró, suficiente.** Resto (música + efectos): mediana -36,0 (parte 1) y -35,5 LUFS (parte 2); la voz pasó de estar 28,1 a 23,3 LU arriba. Sigue discreta; no la subiría, los tramos sin voz ya rozan -31. |
| 4 · corte de i18 | **Resuelto.** Los últimos 80 ms bajan de -13 a -42 dB en rampa. |
| 5 · pastilla en el acero | **Resuelto.** Tramo de 16,5: -31,1 LUFS (era -33,9). |
| 6 · tac como chasquido | **Mejoró.** Más cuerpo de madera; el ataque sigue siendo de ~5 ms con pico -12 dBFS. Dejar. |
| 7 · texto del cartel | **Resuelto.** Se va en ~24,03, cuando el narrador termina. |
| 8 · aviso corto | **Resuelto.** 1,70 s en pantalla. El panel sigue en 1,5 s. |
| 9 · cierre | **Casi.** 3,22 s (era 3,42). La voz ocupa 2,98: aceptar. |
| 10 · Q4 en un encuadre | Igual, 4,74 s, a propósito. Aceptar. |

## Las dos tomas nuevas
Empiezan y terminan en silencio (g2: -59 / -59 dB; i13: -60 / -45 dB), sin saltos en los bordes ni al entrar en la mezcla. En i13, "me" y "en" van ligadas ("mentero"), normal al hablar. La boca y la burbuja acompañan.

## Sincronía (pico del sonido contra la imagen, a 30 fps)
- tac: 1,72 · 6,10 · 8,40 · 30,87. La pastilla toca el piso y sale el cartelito en ese cuadro o en el siguiente.
- tic: suena en 16,515; contacto y cartelito en 16,51-16,53. Bien.
- La música se corta en las dos pausas (15,7 y 42,16-42,92): quedan ~-54 LUFS de ambiente.
- Uniones: los saltos de onda que quedan son consonantes o efectos puestos; ningún clic suelto.

## BAJA
1. **46,98 · el relamido suena antes que la lengua.** Coco mira quieto, con la boca cerrada, y ya cruje el masticado (pico -13,5 dBFS); la lengua asoma recién en ~47,15-47,25. Cae en la pausa del remate final. `gen.mjs`: `masca(T.q5k + 0.12, 1.3, -33)` → `T.q5k + 0.36`, duración ~1,05. Ver `relame.jpg`.
2. **31,90 y 25,77 · el clic de los dos botones llega tarde.** "La escupió" ya está apretado en 31,80 y suena ~100 ms después; "Cerrar consulta", 1-3 cuadros después. `click-soft.mp3` trae 45 ms mudos al principio: en `toque`, restar 0,05 (0,09 para "La escupió"). Ver `toca.jpg`, `cierra.jpg`.
3. **16,76 · el segundo rebote de la pastilla** suena 50 ms después del contacto (16,71): `fs-clinc-2` tarda 45 ms en llegar al pico. Restar 0,04 a sus dos usos.
4. **28,82-35,34 · 6,5 s sin ninguna voz**, casi todo pantallas (aviso 1,70 s, panel 1,5 s). Tiene música y efectos y algo cambia cada ~1,5 s. Es el tramo más flojo de ritmo; no lo tocaría en esta ronda.
5. **20,9-21,5 · cola de la cuenta de $ 13.500:** 0,6 s sin música, con el stinger apagándose (de -36 a ~-50 LUFS). Sirve para leer la cifra antes del cartel. Aceptar.

## "oyó:" contra el guion
g2 "el jamón sí", i13 "yo me entero": coinciden. Siguen como en r1: g10-d ("el queso Siri") y g4-d ("la tomo"), ya revisadas y aceptables; i1 ("tomó la pastilla") y b5-b ("1" por "una"), menores.

## No miré
Calidad visual, datos y portada. Conviene que una persona escuche g2, i13 y g10 una vez.
