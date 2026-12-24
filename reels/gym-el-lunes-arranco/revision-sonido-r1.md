# Revisión de sonido y ritmo · r1 · gym-el-lunes-arranco
Sobre renders/gym-el-lunes-arranco-final.mp4 (53,0 s, 15 fps). Todo es medición (Praat, ffmpeg): nadie escuchó el audio. Sin STT.
Los stems se rehicieron en una copia aparte; la mezcla sale idéntica byte a byte. Espectrogramas en renders/qa-r1-sonido/.

**Veredicto: 0 ALTAS, 4 MEDIAS.** ARRANCO está bien acentuado: no regenerar 01 ni 15. Cambiar la 04-b por la 04-d.

## Acento
Sílaba tónica esperada / sílaba final; dB = vocal tónica menos vocal final; f0 en Hz. Los límites se marcaron a mano (±15 ms).

| toma | duración s | dB | pico f0 tónica → f0 final |
|---|---|---|---|
| 01-a | 0,34 / 0,27 | +7,4 | 210 → 127 a 74 |
| **01-b (elegida)** | 0,26 / 0,23 | +9,4 | 189 → 114 a 76 |
| 01-c | 0,26 / 0,20 | +6,9 | 161 → 107 a 74 |
| 01-d | 0,24 / 0,20 | +10,0 | 123 → 104 a 86 |
| 15-a | 0,33 / 0,24 | +0,7 | 197 → 145 a 100 |
| 15-b | 0,37 / 0,22 | +2,2 | 260 → 182 a 70 |
| **15-c (elegida)** | 0,40 / 0,23 | +2,6 | 225 → 145 a 95 |
| 15-d | 0,38 / 0,22 | -3,2 | 234 → alto y plano, ~221 |
| 04-a ¡Llego! | 0,35 / 0,19 | +9,7 | 289 → 120 a 86 |
| **04-b (elegida)** | 0,28 / 0,32 | +4,3 | 238 → 147 a 69 |
| 04-c | 0,36 / 0,29 | +2,1 | 305 → 165 a 84 |
| 04-d | 0,38 / 0,22 | +10,6 | 289 → 120 a 77 |

- **01-b: "arránco", confianza ~95 %.** Las tres pistas coinciden: RRAN más larga, 9 dB más fuerte y con el salto de tono (128 → 189 Hz); "co" cae hasta 76 Hz. "Arrancó" tendría el salto en "co". Las cuatro tomas dan lo mismo: el "arrancó" del STT es su sesgo. La 01-a tiene más contraste de tono, pero no hace falta cambiarla. l1c (P4c) es el mismo audio.
- **15-c: "ARRANCO", ~90 %.** El tono sube durante RRAN y tiene el pico en la N (225 Hz); "co" arranca en 145 y baja. Es la mejor de las cuatro: en la 15-d "co" es más fuerte y queda alto (la peor), y en la 15-a "Comentá" y "arranco" van pegados. "ComenTÁ" también es agudo.
- **04-b: "Llego", ~85 %.** El tono dice LLE (238 Hz y cae en "go"), pero es la toma con la LLE más corta de las cuatro y "go" dura más. La 04-d es mejor (~95 %).
- "¿Pagó?" (11-a): agudo, ~80 % ("gó" más larga, más fuerte y subiendo a 310 Hz; en una pregunta la subida sola no prueba nada). "Y pago" (09-a): llano, claro.

## MEDIA
1. **8,35 s · "¡Llego!"**: usar 04-d en lugar de 04-b. partes/procesar.sh y las notas dicen que se eligió la LLE más larga, y no es así. La 04-d ya está medida (oyó "de 9 a 12 llegó", frase completa); el silencio entre las dos frases va de ~1,12 a ~1,22 s de la toma.
2. **45,08 s · el tirón de la etiqueta**: el ¡ras! queda tapado. Techo -34, música a un nivel parecido: tramo en -32,0 LUFS, igual que los de al lado (-31,4). Es un remate físico y tiene que oírse. Cortar o bajar la música de 44,95 a 45,45 y dejar el rasgado solo.
3. **Silencio digital (-70 a -130 dBFS), suena a corte de audio**: 18,40-18,75 y 19,45-19,70 (la pantalla de la plata), 34,35-34,65 (después de "Este lunes."), 35,70-35,85; en 9,8-11,1 los grillos se apagan del todo entre canto y canto. Falta un aire continuo de ~-50 LUFS. La pausa de 15,46-16,16 está bien: tiene calle de fondo.
4. **Tiempo de lectura**: 19,19-20,19 "7 × $ 1.900 = $ 13.300 por mes" está 1,0 s, justo después de otro rótulo de 1,08 s con seis mensajes arriba; 38,0-38,75 "6 · $ 11.400 ✓" queda quieto 0,7 s. Son los dos números del argumento: +0,4 s cada uno.

## BAJA
- 23,25 s: el narrador dice "web" y la palabra aparece en 23,42 (0,17 s tarde): entra con "más", no con su voz.
- 30,71-31,81 s: "Elige el día, paga y queda reservado" 1,1 s, junto con "Listo, Leandro" y la clase. Justo.
- 49,68-49,84 s: la voz ya dice "Comentá" con Mauro en la bici, boca cerrada y la burbuja "El miércoles.".
- 49,48 s: el mordisco suena 0,36 s antes de que se vea la medialuna.
- 25,0 s (-30,7) y 38,0 s (-30,5): pasan -31 LUFS por medio LU.
- 10,25 / 10,55 / 27,9-28,4 / 37,75-38,03 s: los tics son golpes de 2-13 ms con pico de -8,8 a -13,7 dBFS. Son intencionales, no chasquidos; con auriculares pueden pinchar (bajar 4-6 dB).
- El mp4 está a 15 fps: el tirón son 3 cuadros. La entrega, a 30.

## Bien
- -14,0 LUFS, pico real -2,3 dBTP, sin clipping, sin desfase entre la mezcla y el mp4.
- Voz-resto: mediana ~24 LU. Solo los bordes de 6,5 s (5,5) y 18,0 s (5,8) bajan de 6 con ventanas no pareadas; con las pareadas de medir.py el mínimo es 8,9.
- Transitorios: los 16 más bruscos son todos tics del guion. No aparecen chasquidos en los empalmes de voz.
- Cierre 3,13 s; la voz termina completa ("gimnasio" no está cortado). Burbujas y cortes de voz coinciden. Los planos de más de 3 s (0-3,18 y 38,75-41,93) tienen dos voces y cambio de burbuja.
- SFX presentes en cortes, toques, pago, aviso, puerta, pasos y bici.

## "oyó:" contra el guion (tomas elegidas)
Regenerar: ninguna. Limitación del STT: 01-b, 15-c, 04-b (acentos, arriba), 11-a "pago". Coinciden: 02-c, 03-b, 05-b, 06-a, 07-a, 08-b, 09-a, 10-b, 12-b, 13-a, 14-b.

## No mirado
Nadie escuchó: naturalidad, acento uruguayo y gracia de las voces quedan sin juzgar. La sincronía de boca se miró solo en 8,2-9,6 y 49,4-53 s. La procedencia de los SFX no se revisó.
