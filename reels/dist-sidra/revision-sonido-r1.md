# dist-sidra · revisión de sonido y ritmo · ronda 1 (revisor independiente)

**Sobre qué se midió:** `assets/audio/mezcla.wav` (49,8 s). `renders/dist-sidra-final.mp4` todavía no existía (render en
curso), así que simulé la cadena de audio de `paso10.sh` (loudnorm en dos pasadas lineal + AAC 192k) sobre la mezcla.
Los stems salen de una COPIA del reel en el scratchpad (`MEDIR=1 STEMS=1 node gen.mjs` corrido allá, no en el reel). Esa
copia da una mezcla idéntica bit a bit a la del reel. La inteligibilidad la medí con Google STT (es-UY, 4 alternativas, con
y sin contexto de frases) sobre cada wav y sobre la mezcla. Las pausas y las arrancadas las medí con envolventes de 10 ms.
**No escuché el audio**, así que lo que depende del oído va marcado "ESCUCHAR".

## Números (todos pasan)
| Medida | Valor | Vara |
|---|---|---|
| Integrado mezcla.wav | -14,2 LUFS | -14 |
| Integrado después de paso10 simulado | -13,99 LUFS | -14 |
| True peak mezcla / simulado | -2,8 / -3,2 dBTP | ≤ -1,5 |
| Pico de muestra | -3,4 dBFS (el limitador en 0,675: 72 muestras en el techo, sin clipping) | sin clipping |
| LRA | 5,8 LU | ≤ 11 |
| Voz contra música + SFX, por tramos de 0,5 s | mediana +24,1 LU · mínimo +10,8 LU | ≥ 6 LU |
| Tramos sin voz (mezcla final) | máximo -32,5 LUFS (8,5-10,5 P3 mudo; 31,0-31,5; 37,5-40,0 Q4; 46,0) | ≤ -31 |
| Tramos sin voz con paso10 simulado | máximo -32,3 LUFS | ≤ -31 |

La cama queda en -28/-31 LUFS bajo la voz y en -33/-35 en los huecos. El SFX más fuerte llega a -34,3 (30,5 s), bajo el techo.
SFX: todos tienen crédito real CC0 (fuentes.md → dist-armado → dist-camion, BigSoundBank, Kenney, Freesound). No encontré
ninguno sintetizado.

## Defectos

1. **ALTA (ESCUCHAR, muy probable) · 19,00-20,33 y 40,67-42,00 · h2 "Rubén, ¿y mi sidra?" suena "¿y me sida?"**.
   Sin contexto, el STT nunca oye "sidra", ni en el wav ni en la mezcla ("Rubén y me sida" 0,77-0,92, "missira", "me cira",
   "me tira"). Solo aparece cuando se le fuerza la frase. La envolvente lo confirma: en "sidra" de h1 (≈1,85 s) y de g1
   (≈0,96-1,07 s) hay un hueco de cierre de la "d" de -28/-36 dB, y en h2 (1,05-1,15 s del wav) no hay ninguno (-18/-17 → -12).
   La línea se dice DOS veces, porque es el callback de Q5. Como "sida" sería un papelón, no se entrega así.
   **Qué cambiar:** pegar el "sidra?" de h1, que es la misma voz (Sadaltager) con entonación de pregunta (de ≈1,72 a 2,23 s
   del h1.wav), en lugar del "sida" de h2 (de ≈0,98 a 1,33 s). También se puede regenerar solo "¿y mi sidra?" con otra
   redacción ("¿Y mi sidra, Rubén?"). Después, volver a correr el STT sin contexto.

2. **MEDIA · 20,33 → 20,47 · "¿y mi sidra?" y "Conseguí en otro lado." quedan pegados (0,14 s).** Desde que el recorte sacó
   r3 "Héctor…", Héctor pregunta y se contesta solo en el mismo aliento. Se pierde el silencio incómodo de Rubén, que es lo
   que arma el primer remate. **Qué cambiar:** dejar 0,5-0,6 s de aire (`T.h3 = fin("h2") + 0.55`) con una reacción muda de
   Rubén abajo (mira el pallet, abre la boca) y el globo de h2 hasta ese momento. Cuesta unos 0,4 s. Se compensa con el punto 9.

3. **MEDIA · 17,64-17,79 · la pausa antes de "Le queda un costado." es de solo 0,15 s dentro de n3.wav** (el hueco va de
   0,93 a 1,08 s del wav). La pausa que hay antes de toda la línea está bien: 1,41 s (la grúa de 15,31 a 16,31 más 0,4 s).
   Pero el remate real es "Le queda un costado.", y llega pegado a "Tranquilo, jefe.". **Qué cambiar:** abrir ese hueco a
   0,40-0,45 s (partir n3.wav en 1,0 s y meter silencio). `CORTE.n3` se recalcula solo (el globo de dos tiempos ya está
   sincronizado: "a" en 16,67, completo en 17,73, la voz en 17,79). Cuesta unos 0,3 s.

4. **MEDIA · 42,06 → 43,18 · el globo de r4 muestra "¿Te vendo pan dulce?" 1,1 s antes de que Rubén lo diga.** Es el remate
   de la parte 2 (el callback de "¿Te vendo?") y se lee antes de oírlo. `CORTE.r4` = 1,07 ya está calculado, pero el globo
   no lo usa. **Qué cambiar:** en tres.js, `dos("r4", ruben, T.r4, CORTE.r4, …)` en lugar de `di("r4", …)`, con un globo "a"
   ("En el camión.") como `globo2` de n3. Lo mismo, con gravedad baja, vale para d3 (34,85: "De los cuatro lados." aparece
   0,97 s antes) y r1/r1b (2,35 y 28,75: "Es tuyo." aparece 1,07 s antes).

5. **MEDIA · 22,98-24,28 · el rótulo de la plata dura 1,3 s para unas 15 palabras en tres líneas** ("Graciela y Marta: sin
   sidra · 200 cajas sin vender: $ 180.000 · Héctor, con otro proveedor"). Además, el narrador del cartel arranca en 24,18
   encima de él. Es el número del dolor que pide CLAUDE.md ("con su plata") y no se llega a leer. **Qué cambiar:** sin estirar
   el reel, achicarlo a dos líneas cortas (por ejemplo "200 cajas sin vender" / "$ 180.000", y "Héctor, con otro" si entra).
   En la misma línea, "avisa" (36,89-38,39, 1,5 s para 11 palabras) va justo: conviene acortarlo a "Avisa el 9, no el 23".

6. **MEDIA (ESCUCHAR) · 32,14 · n4 "Esa es de Héctor." arranca raro.** El STT nunca oye "Esa es", ni en el wav ni en la mezcla:
   oye "pizzas / pistas / listas / dices / Lisa es de Héctor". La envolvente arranca en -42 → -21 dB en 20 ms, que parece el
   corte del recorte (toma 16b) comiéndose el ataque de la "E" o metiendo una consonante. **Qué cambiar:** escuchar los
   primeros 0,3 s. Si suena "pizzas", rehacer el recorte de 16b-nico unos 30-50 ms antes o usar otra toma.

7. **BAJA-MEDIA (ESCUCHAR) · 10,89-12,69 · r2 "cargá la de Héctor" se oye "la de Thor/toro"** en las 8 alternativas, con y
   sin contexto. El cierre de la "c" de "Héc" está (hueco de -36/-60 dB en 1,5-1,6 s del wav), así que probablemente es la
   elisión natural "la de(H)éctor". El globo lo aclara. Escuchar. Si "Thor" se oye claro, regenerar solo "la de Héctor".
   Lo mismo pasa con d3 "De Héctor" ("vector" sin contexto), que con contexto se oye bien: baja.

8. **BAJA · 10,85 · el globo de r2 sale 0,26 s antes que la voz.** r2.wav tiene 0,22 s de aire al principio. Es el único wav
   con aire: todos los demás arrancan en 0,01-0,03 s y su globo aparece entre 0,05 y 0,07 s antes de la voz, que está bien.
   **Qué cambiar:** recortar 0,2 s de la cabeza de r2.wav (silenceremove). Además gana 0,2 s.

9. **BAJA · 46,33-49,80 · el cierre dura 3,47 s** (la vara es 2,5-3). r5 dura 3,09 s y ya está en atempo 1,12, así que no se
   puede bajar mucho. Lo que sí sobra es la cola: 0,36 s de silencio después de "distribuidora" (la voz termina en 49,44).
   Bajarla a 0,1-0,15 s (`DUR = T.r5 + LEN.r5 + 0.1`) deja 3,25 s y devuelve unos 0,2 s para los puntos 2 y 3.

10. **BAJA · 22,17 · la palmada cae encima de "¿Te vendo?"** (la voz va de 22,08 a 22,76). El guion la pone en la pausa,
    ANTES de la línea ("[pausa · Héctor golpea con la palma la caja] ¿Te vendo?"). No tapa la voz (SFX -40 contra voz -6),
    pero el gesto queda dentro del remate y no lo anticipa. **Qué cambiar:** `T.palma = T.h4 - 0.2` (≈21,85), con la mano
    que sube desde 21,6, para que "¿Te vendo?" salga limpio después del golpe.

11. **BAJA · 0,08-2,31 y 26,45-28,68 · la voz de Héctor por teléfono suena poco a teléfono.** El filtro es lowpass 3400 más
    highpass 300, de 2 polos, y hace poco: medido en la mezcla, la energía por encima de 4,5 kHz cae solo 2,5 dB más que en el
    wav crudo (-22,7 dB contra -20,2 relativos), y por debajo de 250 Hz, 2 dB. Rubén queda en -11,4 dB por encima de 4,5 kHz.
    **Qué cambiar:** cascada de 2-3 filtros por lado (`highpass=f=350,highpass=f=350,lowpass=f=3200,lowpass=f=3200`), un
    realce de +3 dB en 1,5-2 kHz y una saturación leve. Si se tapa, compensar con +1 dB. En Q1 vale lo mismo (es el mismo
    audio).

12. **BAJA · 2,31 → 2,36 y 6,29 → 6,34 · hay turnos sin aire (0,05 s)**: h1 → r1 y g1 → n1. Rubén y Nico contestan antes de
    que termine la pregunta. El efecto puede ser buscado (la promesa al toque), pero 0,15-0,2 s sonaría más natural.
    Opcional; cuesta unos 0,25 s, así que solo si sobra tiempo después de los puntos 2 y 3.

13. **BAJA · 28,50 · en Q1, el globo de h1b se va 0,18 s antes de que termine la voz** ("sidra?" sigue sonando hasta 28,68,
    cuando entra el celular). Se puede dejar o pasar `T.q1i` a `fin("h1b")`.

14. **BAJA · 21,56 · el push-in a Héctor solo (P5h) y el corte a 34,73 (Q3, el muelle) no tienen sonido de transición.** Los
    demás cortes con movimiento tienen whoosh. Se puede poner un whoosh-short a -46 en 21,53. Opcional.

15. **BAJA (ESCUCHAR) · 46,43 · r5 "Comentá" sale muy rápido** (0,26 s, con atempo 1,12). Por la duración, la última sílaba
    parece la acentuada ("comenTÁ"), pero es la que menos tono tiene (≈107-111 Hz contra 119 en "co"). El STT oye
    "comenta/comentar". "RESERVA" sí queda bien marcada (sube a 163-184 Hz). Escuchar que se entienda "Comentá" y no
    "comentar".

## Lo que está bien
- La pausa antes de "¿Te vendo?" es de 0,59 s, con el corte a P5h en el medio, y el stinger entra 0,13 s después: justa.
- Las pausas de P4 (r2 → d2 → n2) funcionan como fuego cruzado, de 0,1 s cada una.
- La sincronía de los globos es buena: entran 0,04 s antes de la voz y se van después de que termina (salvo los puntos 4, 8 y 13).
- Hay SFX en todas las acciones visibles que pide el plan:
  - Fibra en 2,10 (HÉCTOR) y en 8,62 (MARTA).
  - Cinta más pop en cada cartón: 3,94, 7,26 y 9,37.
  - Whoosh en la órbita (9,67), en la grúa de P4 (15,31) y en la de Q4 (38,44).
  - Pop en cada rótulo.
  - Celulares: notificación en 29,5 y 46,08, ding en 34,13 y 37,74.
  - Palmada más golpe en la caja.
  - Vibración antes de cada llamada (18,7 y 40,39).
  - Camión en 40,69, pasos en 10,69 y 15,71, ticks y cero en el panel.
- La música se corta antes de "Conseguí en otro lado." (20,24): buen silencio para el remate.
- Ningún plano pasa 3 s sin un cambio. P4 (5,5 s) y Q5 (5 s) cambian de globo cada 1,6-2,5 s.
- El cartel dura 2,09 s y el narrador cae entero adentro: arranca 0,1 s antes del corte, que está bien.
- El "oyó:" coincide con el guion en n3, h3, h4, r4, h5, h1 y el narrador. Los dudosos son los de los puntos 1, 6, 7 y 15.

## Balance de duración si se aplican 2, 3, 8 y 9
+0,4 (punto 2) +0,3 (punto 3) -0,2 (punto 8) -0,2 (punto 9) ≈ +0,3 s → unos 50,1 s. Si no entra, el punto 3 se puede achicar a
0,35 s. Las proporciones casi no cambian: parte 2 más cierre quedan en ≈46,5-47 %.
