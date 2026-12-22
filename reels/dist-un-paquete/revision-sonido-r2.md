# dist-un-paquete · revisión de sonido y ritmo · r2 (22-12)

Sobre `renders/dist-un-paquete-final.mp4` (52,5 s, 30 fps). Medido de nuevo desde cero, sin STT ni Chrome. Los stems se rehicieron en una copia aparte y la mezcla sale idéntica a la del repo. Nadie escuchó el audio.

**Resultado: 0 altas, 2 medias, 3 bajas. Para mí está para entregar**; la primera media conviene corregirla antes porque es una línea y solo toca el audio.

## Defectos

| gravedad | segundo | qué | arreglo |
|---|---|---|---|
| **MEDIA** | 17,5-17,95 | **La persiana arranca muda.** Se mueve desde 17,51 (primer tirón hasta 17,65; segundo desde 17,78), pero su ruido recién asoma cerca de 17,95, cuando ya va por la mitad. `bsb-cortina.wav` trae ~0,4 s casi en silencio al principio. El nivel de -30,6 LUFS lo da el golpe metálico del tope (18,17), no el rodar. **En r1 di la sincronía por buena y estaba mal:** el archivo ya tenía ese silencio. | En `gen.mjs`, a `bsb-cortina.wav` sumarle `desde: 0.65`. Mejor en dos trozos: 17,51 (0,16 s) y 17,78 (0,45 s). No hace falta volver a renderizar la imagen: rehacer la mezcla y cambiar el audio del mp4. |
| **MEDIA** (no frena) | 27,7-29,8 y 32,6-35,1 | **La lectura mejoró, pero sigue rápida.** Respuesta del agente: 14 palabras, 1,36 s sola y 2,1 s en total. Chat de Sergio: ~20 palabras nuevas en 2,3 s; el último mensaje, 1,02 s. La idea se agarra (la pantalla siguiente y la ficha la repiten); leer todo, no. | Si se vuelve a renderizar: sacar "Te digo dónde hay por paquete." (lo muestra la pantalla de Súper Héctor). Quedan 8 palabras. |
| baja | 9,17-9,8 | El celular vibra en el escritorio y solo suena la notificación. | `vibra.wav` a -42. |
| baja | 38,3 | "Aceite" queda con tono suspendido, no de final (la toma seguía). Como Sergio contesta "Eso." a los 0,1 s, funciona como pregunta. | Nada. |
| baja | 40,3 | "Que" de 14-c, cerrado, igual que en r1. | Opcional. |

## Puntos de r1, uno por uno

| punto de r1 | estado | medición |
|---|---|---|
| Tiempos de lectura (alta) | **mejoró; baja a media** | 19 palabras en 1,57 s → 14 en 2,1 s. Chat 1,8 → 2,58 s. Último mensaje 0,60 → 1,02 s. |
| Nudillos | **resuelto** | -36,5 → -31,3 LUFS, 10 LU sobre la cama. Tres golpes: 16,83 · 17,07 · 17,30. |
| Persiana | **a medias** | El tope suena (-30,6) y cae en su cuadro; el rodar llega tarde (ver arriba). |
| Narrador sobre "moñitas" | **resuelto** | "Moñitas" termina en 22,22, corte en 23,13, narrador en 23,17: 0,95 s de aire. Cara de Rubén 0,86 s. |
| Línea de Nico | **resuelto** | La vocal de "aceite" termina entera y el corte cae en silencio; no asoma la "c" de "cuatro" ni hay clic. ×1,22 → ×1,12. |
| Plano a dos de 4,45 s | **resuelto** | Ahora 2,3 s más el plano nuevo del altavoz, 1,4 s. |
| Duración | **aceptada** | 52,5 s. |
| Héctor parejo | **resuelto** | Chela -13,0 · Héctor -14,4 · Rubén -12,5: la diferencia baja de 3,6 a 1,9 LU. Todo el elenco entre -12,1 y -14,8. |
| Agua, sorbos | **resuelto** | Chorrito de 25,2 a 26,8 con el termo inclinado; sorbos afuera. |
| Música en los remates | **resuelto** | Vuelve en 41,78 y en 48,15, al terminar cada línea. |
| Pasos de Nico | **ya no aplica** | Se queda en su lugar. |
| Panel y rótulo de Héctor | **resuelto** | "Sin contestar 0": 0,96 s. Rótulo más corto (5 palabras, 0,9 s). |
| Cierre | **resuelto** | 3,18 s. |

## Mediciones
- **Mezcla:** -14,0 LUFS, pico real -2,5 dBTP, sin clipping, LRA 5,9.
- **Voz sobre el resto:** mínimo 12,5 LU, mediana 24,2.
- **Sin voz:** máximo -31,0 LUFS, justo en el tope. Sin silencios digitales.
- **Pausas:** "Nada." 0,66 s con la música cortada; "Que lo diga otra vez." 0,52 s; "De nada." 0,42 s. Nadie pisa a nadie.
- **Sincronía a 30 fps:** los cortes caen a un cuadro o menos de `tiempos3d.js`; las burbujas entran un cuadro antes de la voz y la boca abre con ella. Única falla: la persiana.
- **Voces:** las mismas tomas que en r1; no aparece ninguna sílaba cortada en los recortes nuevos ("Por fardo", "¡Por fin!", "Ah, no").
