# taller-quien-autorizo · revisión de sonido, ritmo, guion y datos · ronda 3 (16-12)

Revisor independiente. No arreglé nada ni hice commits. No abrí Chrome. No corrí `tiempos.mjs`: el "oyó:" sale de
`partes/rec/medidas.tsv`. Medido sobre `renders/taller-quien-autorizo-final.mp4` (12:09, 51,008 s, 1080x1920, 30 fps,
AAC 48 kHz 192 kb/s).

Sincronía: el audio del mp4 contra `assets/audio/mezcla.wav` (11:28) da correlación 0,998-1,000 en cada tramo de 5 s,
desfase 0. Los stems `stem-voz.wav` / `stem-resto.wav` son de la misma corrida de la mezcla: la envolvente de voz + resto
contra la mezcla correlaciona 0,993 (la forma de onda no, por la latencia del compresor y el limitador del bus; es
esperable). `medir.py` mide entonces lo mismo que suena en el mp4.

## Veredicto
**Se entrega en sonido, ritmo, guion y datos.** El defecto ALTO de r2 (o8 y w9 mudos) quedó corregido y los 21 parlamentos
suenan en el mp4. No encontré ningún defecto de gravedad alta ni media. Lo que sigue pendiente, y es requisito de entrega pero
no de esta revisión, es `portada.png` (paso 10b): todavía no existe.

## Lo de r2, uno por uno
| # r2 | Estado | Detalle |
|---|---|---|
| ALTA · o8 y w9 mudos | **Corregido** | `gen.mjs:382` `voz("o8", T.o8); voz("w9", T.w9);` en su propia línea. En el mp4: o8 **-14,0 LUFS**, w9 **-14,6** (en r2: -38,9 y -34,6). |
| Código detrás de `//` | **Limpio** | Escaneé con un script (busca llamadas `f(...);`, asignaciones, `const/let/if/for` y `.to/.set/.add/...` dentro de comentarios) `gen.mjs`, `assets/tres.js` y `assets/personajes.js`. En gen.mjs y tres.js: cero casos. En personajes.js: solo los ejemplos de uso de la cabecera (líneas 6-7 y 930), que son documentación. |
| Portada | **Falta el png** | `portada.json` está bien (ver abajo). `portada.png` no existe. |
| w15 -1,5 dB | **Corregido** | w15 -13,4 LUFS (r2: -12,6): ya no es más fuerte que el diálogo. |
| w7 / w11 +1 dB | **Corregido** | w7 -14,4 (r2: -15,1), w11 -14,6 (r2: -15,3). |
| m3 -1 dB | **Corregido** | m3 -12,3 (r2: -11,7). |
| fuentes.md: motor.mp3, k-cloth_2, "bajá el auto" | **Corregido** | Están los tres. |
| descripcion.txt "de adelante" | **Corregido** | "Jefe, las pastillas de adelante: en el hierro." |
| SFX de Walter que guarda el celular y del compañero que gira | **Corregido** | `k-cloth_1` en T.p3u + 0,25 (22,48) y `k-cloth_2` en T.w15 + 0,15 (36,49). |
| Oído humano para o13 y m14 | Sigue igual | No lo puedo hacer yo. o13 (toma f): "sacale foto y baja el auto", 5 palabras en orden; m14 (toma a): "pasa a Graciela". Baja. |

## Números del mp4 final
| Medida | Valor | Vara | |
|---|---|---|---|
| Integrada | **-14,0 LUFS** | -14 | ✓ |
| True peak | **-2,6 dBFS** (sample peak -2,59) | ≤ -1,5 | ✓ |
| Clipping | flat factor 0, 2 muestras en el pico de -2,59 | 0 | ✓ |
| LRA | 6,2 LU | — | |
| Voz sobre resto (medir.py, tramos de 0,5 s, ventanas pareadas) | mediana **29,4 LU**; único tramo < 6: 30,5 s (+4,7) | ≥ 6 | ✓ (*) |
| Máximo sin voz (medir-sfx.py sobre el mp4) | **-31,3 LUFS** (35,5 s, el chat) | ≤ -31 | ✓ (justo) |
| Pausa del remate | silencio de voz **17,39-18,31 = 0,92 s**, mp4 a -41,9 LUFS integrados; la música se corta seca en 17,52; el plano P3p (Óscar y Maxi se miran) 17,50-18,25 | ~0,75 s + corte de música | ✓ |
| Duración | 51,0 s | ~45 con diálogos | aceptado por el coordinador |
| Parte 2 + cierre | (51,00 - 25,50) / 51,00 = **50,0 %** | ≥ 50 % | ✓ (justo: no recortar nada de la parte 2) |
| Cierre | plano C 47,99-51,00 = 3,01 s; tarjeta "Comentá APROBADO" desde 48,09: **2,91 s** | ≤ 3 | ✓ |

(*) Falso positivo, el mismo de r1 y r2: o13 termina en 30,20 (stem-voz bajo -60 dB desde 30,20). La ventana de 400 ms de
30,5 s agarra la cola de la voz contra el obturador. No hay habla en ese tramo. Con el tramo 14,8-18,3 ahora con voz, medir.py
no marca nada ahí.

### Cada parlamento suena (loudness integrada en su ventana del mp4 · y en stem-voz)
| Línea | Ventana (s) | mp4 | stem-voz | Toma · "oyó:" |
|---|---|---|---|---|
| m1 "Jefe, las pastillas de adelante: en el hierro." | 0,10-2,84 | -13,0 | -14,7 | 01-maxi-c · completo |
| o2 "No atiende." | 4,10-4,85 | -12,9 | -14,7 | 02-oscar-b · "No atiende" |
| m3 "Walter siempre dice que sí." | 4,98-6,46 | -12,3 | -14,6 | 03-maxi-b · completo |
| w4 "¿Y quién te autorizó?" | 6,81-7,83 | -12,8 | -14,9 | 04-walter-b · completo |
| o5 "Esperamos." | 8,16-8,86 | -13,0 | -14,9 | 05-oscar-c · ✓ |
| m6 "Está Walter." | 10,02-10,82 | -13,7 | -15,3 | 06-maxi-c · ✓ |
| w7 "¡Óscar! ¿Todavía arriba?" | 12,92-14,77 | -14,4 | -16,8 | 07-walter-b · ✓ |
| **o8 "Te llamé cinco veces."** | 14,87-16,18 | **-14,0** | -16,6 | 08-oscar-b · "llamé 5 veces" (el "Te" átono no lo transcribe en ninguna toma) |
| **w9 "¿Y por qué no las cambiaste?"** | 16,28-17,42 | **-14,6** | -16,9 | 09-walter-a · completo |
| w10 "¡Si yo siempre digo que sí!" | 18,30-19,67 | -11,8 | -13,9 | 10-walter-a · completo |
| w11 "Uh, el taller. Después llamo." | 20,51-22,67 | -14,6 | -16,8 | 11-walter-c · "el taller Después llamo" |
| narrador "Una aprobación con foto más tarde." | 22,93-25,51 | -12,9 | -14,6 | 12-narrador-c · completo |
| m1b (la misma línea en Q1) | 25,62-28,36 | -13,0 | -14,7 | = m1 |
| o13 "Sacale foto y bajá el auto." | 28,52-30,21 | -12,8 | -14,2 | 13-oscar-f · completo |
| m14 "Pasá, Graciela." | 33,45-34,41 | -11,5 | -13,0 | 14-maxi-a · "pasa a Graciela" |
| w15 "Aprobado." (susurro) | 36,34-37,20 | -13,4 | -15,3 | 15-walter-a · ✓ |
| w16 "¿Y las pastillas? ¿Quién te autorizó?" | 40,12-42,09 | -13,6 | -16,1 | 16-walter-b · completo |
| o17 "Vos. A las diez y cuarenta y dos." | 42,25-44,45 | -14,6 | -16,8 | 17-oscar-a · "vos a las 10:42" |
| w18 "¡Viste! Yo siempre digo que sí." | 44,83-46,52 | -13,9 | -16,9 | 18-walter-b · completo |
| o19 "Y ahora queda con hora." | 46,64-47,79 | -12,6 | -14,5 | 19-oscar-c · completo |
| o20 "Comentá APROBADO y te mando cómo funciona para tu taller." | 48,04-50,92 | -13,5 | -15,4 | 20-oscar-b · completo |

Las tomas elegidas son las de `partes/procesar.sh` y los `assets/voice/*.wav` son todos de la misma corrida (10:37).
Dispersión entre líneas: de -11,5 (m14) a -14,6 (w9, w11, o17): 3,1 LU. Baja: m14 y w10 son las más fuertes (w10 es el remate,
está bien); m14 podría ir -1,5 dB. No bloquea.

## Planos (de `PLANOS` en tres.js con los T de tiempos3d.js)
Todos ≤ 3 s salvo tres que no son defectos:
- P1 0-3,02 (3,02 s): adentro tiene el push-in a la pinza en T.pas - 0,2 (1,79) y la etiqueta; ya aceptado en r1/r2.
- P3u 22,23-22,87: dura 0,64 s; el número de 3,27 sale porque la lista de planos no tiene el cartel (HTML, 22,87-25,50, 2,63 s).
- C 47,99-51,00 (3,01 s): la tarjeta va de 48,09 a 51,00 (2,91 s).
El resto entre 0,42 (P2) y 2,70 (Q3t, con panel y rótulo adentro).

## Guion, textos y datos
- guion.txt = `partes/*.txt` = burbujas de tres.js (`GL.*`, líneas 970-990) = tarjeta y línea chica de gen.mjs: las 20 líneas
  coinciden, con signos de apertura y tildes.
- "ANTES QUE TODO": rubro en el cuadro 0 ("TALLERES MECÁNICOS" + chip "Martes, 9:40.") ✓; dolor concreto con su plata
  ("Elevador parado: 8 h 30 min", "2 autos que no entraron: $ 31.200") ✓; solución en pantalla desde 25,50 (50 %) ✓; palabra
  APROBADO en la voz, en la tarjeta y en la primera línea de descripcion.txt ✓; dueño del rubro con el estilo de personajes ✓;
  sin marcas, sin almacén ✓. El cartel dice "Una aprobación con foto más tarde…" sin "Scalerics" ✓.
- Cuentas, contra fuentes.md: 9:40 → 18:10 = 8 h 30 min ✓ · $ 9.200 + $ 22.000 = $ 31.200 ✓ · $ 6.800 + $ 2.400 = $ 9.200 ✓ ·
  $ 7.300 + $ 9.200 = $ 16.500 ✓ · Enviado 9:42 → Aprobado 10:42 = "diez y cuarenta y dos" ✓ · panel 10:20 y 10:35 antes de las
  10:42 ✓ · Graciela entra a las 10:00 y su renglón es SAF 2290 ✓ · "5 llamadas perdidas" = "Te llamé cinco veces" ✓ · el
  15/12/2026 es martes ✓.
- descripcion.txt: primera línea = o20 = tarjeta ✓; línea de videollamada ✓; 6 hashtags ✓; "Armamos" en plural ✓; voseo ✓; lo
  que promete coincide con "No se promete nada fuera del producto" ✓. Detalle (baja, opcional): dice "dos clientes que se van
  a otro taller" y fuentes.md aclara "no entraron ese día", sin decir a dónde fueron. Es lo que se ve (Daniel sigue de largo),
  no es un dato de afuera; si se quiere ser exacto: "y dos clientes que no entran".
- portada.json: chica "Pastillas en el hierro." (4 palabras) · grande "¿Quién te autorizó?" (3, entre signos) · sello
  "TALLERES" · navy `#0b1220`, velo "11,18,32", verde ✓ · `fondo_limpio` del P1 (auto arriba, Maxi, reloj) ✓.
  `portada-src/fondo-limpio.png` es de las 10:43, anterior a los cambios de arte de r2 (11:38). En t 1,2 la cámara de P1 no
  cambió (el push-in arranca en 1,79), pero conviene mirarlo contra el render nuevo al armar la portada.
- Ortografía en pantalla: sin errores (TALLERES MECÁNICOS, Martes, Óscar, autorizó, Está, Pasá, bajá, aprobación, Comentá,
  trabajó, Después, Mecánica, llamando…, Llamada rechazada, Esperando aprobación, BUJÍAS, LÍQUIDO FRENO, RÓTULAS, VÁLVULAS).
  Sin rayas largas, sin "bot", sin muletillas prohibidas.
- Cosmético, no se ve ni se oye: quedaron comentarios viejos con "Sacale foto, cargalo y bajalo" (gen.mjs:24, tres.js:1086,
  partes/lineas.tsv en el tono de 13-oscar) y en gen.mjs:422 el comentario "(r1) el susurro…" quedó pegado a la línea del
  k-cloth_2. No cambian nada.

## Pendiente antes de publicar (no es de sonido ni de guion)
1. **`portada.png`** (paso 10b): generarla con `node herramientas/portada.mjs taller-quien-autorizo` (con el candado) y mirarla
   en el recorte 4:5.

## Bajas, opcionales
- m14 -1,5 dB (la línea más fuerte después del remate).
- descripcion.txt: "dos clientes que no entran" en vez de "que se van a otro taller".
- Oído humano para o13 ("bajá") y m14 ("Pasá, Graciela").
