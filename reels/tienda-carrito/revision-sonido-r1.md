# tienda-carrito · revisión de SONIDO Y RITMO · ronda 1

Revisor independiente (no lo construí). Material: `renders/tienda-carrito-final.mp4` (47,5 s, h264 + aac 48 kHz estéreo).
Stems regenerados con `MEDIR=1 node gen.mjs` en una COPIA del proyecto en el scratchpad (la `mezcla.wav` que salió es
idéntica byte a byte a la del reel, así que los stems corresponden a la mezcla entregada). En el reel no se tocó nada.
STT: `herramientas/tiempos.mjs` sobre cada `assets/voice/*.wav` procesado (no solo las tomas crudas).

## Medidas globales (MP4 final)
| medida | valor | vara | estado |
|---|---|---|---|
| Integrado | -14,0 LUFS | -14 | OK |
| True peak | -4,6 dBTP (astats pico -4,74 dBFS) | ≤ -1,5 | OK |
| Clipping | ninguno (pico 4,7 dB debajo de 0) | 0 | OK |
| LRA | 2,4 LU | - | OK |
| Voz sobre resto, tramos de 0,5 s (máx. contra máx., como `medir.py`) | mínimo +5,8 LU en 31,0 s (ventana de `medir.py`); con mi grilla de tramos, mínimo +10,9 LU (44,0 s) y típico +20 a +30 LU | ≥ 6 | OK (ver 1) |
| Efectos en tramos sin voz | máximo -32,4 LUFS (27,5 s); 27,0 -34,5; 28,0 -34,9 | ≤ -31 | OK |
| Pausa antes de "¿Para la del año que viene?" | 0,63 s de silencio de voz (14,69 → 15,33), resto a -47 LUFS en la pausa | ≥ 0,6 s | OK |
| Pausa después del remate | 0,58 s (16,63 → 17,21) | ≥ 0,4 s | OK |
| Cierre (QC) | 44,46 → 47,50 = 3,04 s | ≤ 3 s | límite (ver 7) |

## Defectos

1. **31,0 s · gravedad baja (no bloquea) · voz-resto +5,8 LU.** Lo medí en pasos de 0,1 s: en 31,0 la voz (cola de
   "...preguntar.") ya está en -31,4 LUFS momentáneo y cae a -66 en 31,1; mientras la palabra suena (30,4-30,9) el margen
   es +17,5 a +26,4 LU. Es un artefacto de la ventana de 400 ms sobre la cola, no un enmascaramiento. Lo mismo pasa en
   los otros bordes que dan < 6 en una medida pareada (11,0: +8,4 · 25,0: -0,5 · 28,8: +5,6 · 44,5: -1,6): todos son el
   primer o último 100 ms de una frase, con la voz ya debajo de -30. **Sugerencia:** nada en la mezcla; si se quiere el
   número limpio, que `medir.py` ignore tramos donde la voz máxima esté por debajo de -25.

2. **18,36 → 18,47 s · gravedad MEDIA · "¿Y estos veintidós?" / "Esos vuelven para Carnaval." pegados (0,11 s entre
   frases).** Es el remate del remate y no tiene beat: la respuesta pisa la pregunta (silencio de voz medido con
   silencedetect -40 dB: 0,11 s). CLAUDE.md pide 0,35-0,6 s entre parlamentos. **Sugerencia:** `pa4` 0,3-0,35 s más tarde
   (T.pa4 ≈ 18,75); hay lugar: la voz de `pa4` termina 19,81 y el cartel entra 20,15 (correr el cartel 0,3 s o recortar
   la subida de Mica).

3. **42,92 → 43,05 s · gravedad MEDIA · "¿Y los de Carnaval?" / "Volvieron hoy." pegados (0,13 s).** El callback del
   chiste necesita la misma pausita que el remate original. **Sugerencia:** `pa7` +0,3 s (≈ 43,32); el ding/pops de
   "vuelven" (T.vuelven 42,92) correrlos igual, para que suenen con "Volvieron", no con la pregunta. Queda lugar: la voz
   termina 43,78 y el cierre arranca 44,46.

4. **1,67 → 1,78 s · gravedad media-baja · "Pao, ¿y estos quiénes son?" / "Ni idea." pegados (0,11 s).** El "Ni idea"
   plano y resignado pierde efecto sin la pausita. **Sugerencia:** `pa2` +0,25 s (T.pa2 ≈ 2,02; el inserto de la tablet
   está en 2,77, la frase termina ≈ 4,4: pasa a pisar P2 en 4,27 por ~0,15 s, revisar) o recortar 0,1 s del hueco interno
   de `pa2` y correrla 0,2 s.

5. **33,26 → 33,38 s · gravedad baja · "Pao, ¿y estos quiénes son?" / "Graciela, Lucía, Rodrigo…" (0,11 s).** Mismo
   patrón; acá molesta menos porque la respuesta es otra (el contraste funciona igual), pero suma a la sensación de
   apuro de la parte 2. **Sugerencia:** +0,2 s a `pa5` si los tiempos de la tablet (Q3i 34,51, contador 34,71) lo aguantan.

6. **0,0-1,7 s · gravedad MEDIA (comprensión del cuadro 0) · la burbuja de Mica sale de detrás de Paola.** Se oye la voz de
   Mica, pero Mica está tapada por Paola y por la propia burbuja (solo asoma su frente, cuadro 0,8 s); la cola de la
   burbuja apunta a la zona de la cabeza de Paola. Sin sonido (y con sonido, porque las dos son voces femeninas) se lee
   como Paola preguntando y respondiéndose sola. El constructor ya lo anotó como flojo. Además, el SFX de rueditas
   (`ruedas(0.0, 1.6)`) suena para un carrito que Mica empuja y no se ve. **Sugerencia:** Mica visible a un costado de
   Paola en P1 (o burbuja con la cola hacia Mica y Mica asomando), y que el carrito que empuja entre en cuadro.

7. **44,46-47,50 s · gravedad baja · cierre 3,04 s y la voz termina 0,11 s antes del final.** `pa8` corre 44,48-47,39;
   después no hay aire: en el loop de Instagram "tienda" queda pegado al cuadro 0. **Sugerencia:** con la 2 y la 3
   resueltas no hay más margen en el cierre; alternativa: `pa8` arrancar 0,1 s antes (sobre el whoosh de QC, 44,40) y
   dejar ≥ 0,2 s de cola, o acortar el cierre a 3,0 s exactos.

8. **5,02-8,78 s · gravedad media · inserto del carrito en el celular quieto 3,8 s.** Los cuadros 5,0 / 6,0 / 7,0 / 8,5 son
   la misma pantalla (solo un push-in leve) y suenan tres `click-soft` (5,27 · 5,92 · 6,62) sin ningún toque visible
   (ni dedo, ni resaltado del producto). Pasa la regla de "algo cambia cada 1,5-2,5 s" y "ninguna escena fija de más de 3 s"
   del plan. **Sugerencia:** que cada click resalte un renglón (freidora → copas → Total/"Siguiente: Envío") o un pulso del
   botón; o un corte a Graciela a mitad de la frase ("...¿y el envío cuánto sale?" sobre su cara).

9. **27,24-30,76 s · gravedad media-baja · el chat "te guardamos tu carrito" quieto ~3,5 s.** Solo cambia el texto de arriba
   (rótulo → burbuja de "¡Justo!" en ~28,5). Dos pops en 27,39/27,69 sí coinciden con la entrada del mensaje.
   **Sugerencia:** push-in al botón "Terminar mi compra" en "preguntar" o un resaltado de "Envío a Montevideo: $ 190" en
   "¡Justo!" (es lo que contesta su pregunta, y vende la idea).

10. **32,82-34,3 s · gravedad baja · "los 9 carritos que salen rodando" casi no se ven, pero suenan.** Rueditas 1,5 s +
    10 pops escalonados; en la tira a 10 fps (32,7-33,8) el plano general no muestra carritos yéndose de forma legible.
    El sonido describe una acción que el ojo no encuentra. **Sugerencia:** que la salida se vea (carritos que cruzan
    cerca de cámara) o bajar los pops a 3-4.

11. **43,86-44,46 s · gravedad baja · el empujón final.** Rueditas 0,8 s a -40, pero en los cuadros 43,6-44,4 el carrito
    con Mica apenas se desplaza y Paola no se ve empujando; corta a QC a los 0,6 s. **Sugerencia:** empuje más largo y
    visible (lo libera la 3 si se corre "Volvieron hoy." y el ding).

12. **42,92 s · gravedad baja · ding de "9 → 11" sin número visible.** La tablet de Paola en Q5 es chica y no se lee el
    contador en los cuadros 42,5-43,5. Un ding "de logro" sin el número a la vista. **Sugerencia:** rótulo/inserto chico
    "Recuperados: 11 ✓" 1,2 s sobre la escena, o sacar el ding.

13. **Verificar al oído (STT, gravedad baja hasta que alguien escuche):**
    - 37,88 s `g5` (11-graciela-b): el STT oye "llegó y es para Navidad", sin "Pao" (también en la toma cruda); la burbuja
      dice "¡Pao, llegó!". El arranque del archivo es abrupto (primeros 20 ms a -20 dB y salto a -9): posible "Pao"
      recortado. Si falta, usar 11-graciela-a o -c (que sí tienen "Pao", aunque el STT oye "sigo" en vez de "llegó") o
      sacar "Pao," de la burbuja.
    - 1,77 s `pa2`: STT "idea llenaron el carrito y se fuera" en las tres tomas: confirmar el "Ni" y "se fueron".
    - 4,37 s `g1`: STT "para Susana **a** las copas para Marta": una vocal de más (¿"y las copas"?) contra la burbuja "las
      copas para Marta…".
    - 20,19 s `narrador`: STT "automatización más tarde" (sin "Una"); contable-papeles lo dio completo, probablemente es
      el STT, pero confirmar que el stinger (20,18, -31) no tape el "Una".
    - 41,82 s `mi3`: STT "Hilos de carnaval" (= "¿Y los de Carnaval?", aceptable).
    - Las demás coinciden con el guion y las burbujas: mi1, g1c, g2, g3, pa3, mi2, pa4, g4, pa5, pa6 ("de esta"), pa7, pa8.

14. **General · observación, gravedad baja · la cama queda muy abajo.** Con voz, el resto vive entre -34 y -41 LUFS
    momentáneo contra la voz en -11/-15: ~22-25 LU de diferencia (la vara pide ≥ 6). En el celular la música y casi
    todos los SFX (toques, ticks del contador, papel a -52) van a ser inaudibles; el reel se va a sentir "seco" salvo en el
    cartel. No es un incumplimiento, pero hay 10-15 LU de margen para subir la cama y los SFX de acción (siempre ≤ -31 por
    efecto). **Sugerencia:** música de la parte 2 y SFX de acción +4-6 dB, re-medir con `medir.py`.

## Lo que está bien
- Niveles finales dentro de la vara con margen (TP -4,6), sin clipping, LRA 2,4.
- La pausa del remate está bien hecha: 0,63 s de silencio de voz con la cama bajada a -47 LUFS y corte al primer plano
  en 15,15; la de después, 0,58 s.
- SFX en casi todas las acciones visibles: llamada (bsb-ring en 8,78 y 24,69 con la pantalla "Nieta"), atender
  (click-soft), cartelito de P2b (whoosh + metal + pop), audio entrante (whoosh + tick), calendario (papel), Mica que se
  sube al carrito (k-metal en 19,95, cuando cae adentro), cartel (whoosh + stinger + pops por palabra), campos de Q1
  (teclas) y ✓ (ding), vibración y notificación de 22:40, "Terminar mi compra" (click) y "Pagado ✓" (ding), contador
  0 → 9 (9 ticks + ding), cajitas en la mesa (9 pops), CARRITO (pop).
- Ninguna escena (fuera de 8 y 9) pasa 3 s sin un cambio; cartel 2,3 s.

## Resumen de gravedad
Alta: ninguna en sonido. Media: 2, 3, 6, 8 (y 4 media-baja). Baja: 1, 5, 7, 9-14.
Ninguno bloquea por medidas; los de ritmo (2 y 3) le quitan fuerza a los dos remates y conviene corregirlos.
