# parrilla-para-llevar · revisión de SONIDO Y RITMO · ronda 1

Revisor independiente (no lo construyó). Medido sobre `assets/audio/mezcla.wav` y los stems `stem-voz.wav` / `stem-resto.wav`
de la misma corrida de gen.mjs (13:05; las voces de assets/voice son de 12:26, los tiempos coinciden con assets/tiempos3d.js).
No se abrió Chrome ni se tocó nada del reel.

## Lo que está bien (verificado)
- Total -14,0 LUFS integrado, true peak -2,2 dBTP, pico de muestra -3,4 dBFS, LRA 5,1. Sin clipping en la mezcla.
- Voz sobre música+SFX: mínimo +19,6 LU (ventanas pareadas, medir.py); con el criterio más duro (voz máx. contra resto máx.
  del mismo tramo de 0,5 s) el mínimo es +18,9 LU. Ningún tramo con voz baja de 6 LU.
- Techo por efecto: medir-sfx da -30,8 como máximo sin voz (13,5 s, la ventana agarra el arranque de "¡Por fin!"). El resto
  medido solo (stem) llega a -29,7 a los 32,6 s, pero es la suma de whoosh + tic + campanita + cama en el corte a Q4, debajo de
  la voz de "Pérez.": ningún efecto solo pasa -31.
- "Comentá" (r20, toma b): el STT escribe "Comenta" como siempre, pero la sílaba final es la acentuada: "co-men" a ~135 Hz y
  "-tá" (0,30-0,46 s del archivo) salta a 205-219 Hz con la misma energía. Es aguda: voseo correcto.
- "Soy Martínez. ¿Y mi pedido?": la toma a es la buena (la b se oye "perido"). La misma toma en P4 y Q6 es el callback del plan.
- Burbujas: los textos de GL en tres.js coinciden palabra por palabra con lo que se dice.
- "Se lo llevó Pérez." (el remate de la parte 1) tiene 1,09 s de silencio adelante (contraplano + campanita). Bien.
- La música se corta antes del remate (termina en 17,2 s) y vuelve después, en los rótulos de la plata.

STT con 0,6 s de silencio adelante sobre cada voz final (assets/voice): f01a, f01b, f03, r05, f06, p07, a08a, a08b, f11,
r12, r14 ("00:45 4 de asado" = una menos cuarto), p15, f16 ("la 1"), p17, r19, narrador y r20 se oyen enteras. Fallan r04,
r09 y f13 (abajo).

## Defectos

1. **ALTA · 40,51-40,66 s · sin pausa antes del remate de la parte 2.** "Mirá el celular." arranca 0,15 s después de que
   Ana termina "¿Y mi pedido?". Es el remate del callback y la regla pide ≥ 0,5 s. Corrección: `T.r19 = T.a08b_b + LEN.a08b + 0.6`
   (Raúl mira la pantalla en ese silencio). Suma ~0,5 s al reel.

2. **MEDIA · 25,53 s · "Nombre, hora y pagado." no se entiende entero.** Sobre la voz final f13 (atempo 1,12) el STT oye
   "nombre **por a** y pagado" las dos veces que se corrió; la toma cruda (a y b) y la misma toma con atempo 1,04 se oyen
   "nombre hora y pagado". El atempo 1,12 se come la "h"/"o" de "hora". Corrección: en procesar.sh, f13 con `atempo=1.04`
   (o sin atempo); suma ~0,12 s.

3. **MEDIA · 17,70 s · el remate "Se lo llevó Pérez." sale ambiguo.** Sobre r09 final (toma a) el STT oye "**sí lo llevo**
   Pérez" dos veces seguidas; la toma b, "se los llevo". El "se" queda débil y el acento de "llevó" no se marca. La burbuja lo
   salva sin sonido, pero con sonido es EL remate. Corrección: escuchalo; si se confirma, regenerar solo esta línea con el
   tono pidiendo "se" claro y "lle-VÓ" agudo, y elegir la toma por STT con silencio adelante.

4. **MEDIA · 4,20 s · "Preguntale el segundo apellido." pierde el "el".** El STT sobre r04 final oye "preguntale segundo
   apellido" (dos corridas); las tomas crudas a y b se oyen enteras. Lo pierde el procesado (compresión de silencios + atempo
   1,04). Corrección: r04 sin atempo, o con `stop_silence` más largo para esa línea; verificar con STT.

5. **MEDIA · pausas cortas antes de otros remates.** "Preguntale el segundo apellido." (4,20 s): 0,36 s de silencio real
   después de "¿También Martínez?" · "Nombre, hora y pagado." (25,53 s): 0,15 s después de "¿Segundo apellido?" (el plan
   pide "media sonrisa, señala la pantalla") · "¿La mía, mía?" (34,79 s): 0,30 s después de "Carlos Pérez, la una." (Pérez
   tiene que leer la etiqueta). Corrección: llevarlas a 0,5-0,6 s (`T.r04 = T.p1b + 0.3`, `T.f13 = fin("r12") + 0.5`,
   `T.p17 = fin("f16") + 0.45`). Con el punto 1 suma ~1,2 s: la parte 2 sigue por encima del 50 %.

6. **MEDIA · 7,81-8,41 s · el tono de ocupado no se oye ni se reconoce.** Son seis `k-tono.wav` de 0,12 s, uno cada 0,12 s
   (o sea un zumbido corrido de 0,6 s), con techo -50/-51 → ~-43 LUFS en la mezcla final, 30 LU debajo de la voz y con pasaaltos
   a 400 Hz. En el celular no existe. Es el sonido del dolor de P2 ("ocupado" × 6). Corrección: un tono de ocupado real CC0
   (cadencia tu-tu-tu) desde el lado de Ana, ~0,9-1,2 s, a -33/-34 LUFS finales, o 3 pitidos de 0,2 s con 0,2 s de silencio
   sincronizados con filas más espaciadas; anotar autor, sitio y licencia en fuentes.md. Nada sintetizado.

7. **MEDIA · huecos casi mudos en los tramos sin voz.** La mezcla cae a 20-27 LU debajo del diálogo (que va a -11/-14):
   P2 7,75-9,0 s (-31,6 a -37,8) · rótulos de la plata 19,5-20,25 s (-33,5 a -36,7) · Q2 27,75-29,75 s (-32 a -35, 2 s
   seguidos) · Q5 36,5-38,5 s (-32 a -39,4; 37,75-38,25 a -39/-38: prácticamente silencio justo antes del ring) · Q6i
   41,75-42,25 s (-31 a -34). En el celular se leen como un corte de audio. Causa: la línea 402 de gen.mjs fuerza la música a
   ≤ -45,5 y los loops a ≤ -48 antes del bus (~-38 y ~-41 finales) y el TECHO global de -43,5 deja cada SFX en ~-36,4 finales,
   5 LU debajo del techo permitido de -31. Corrección: en los tramos sin voz (Q2, Q5, P2, rótulos), subir la cama a ~-33 LUFS
   finales (techo pre-bus ~-40 solo ahí, el duck ya la baja bajo la voz) y dejar que los efectos de acción (toques, ding,
   tics del panel) lleguen a -32/-31.

8. **BAJA-MEDIA · rings demasiado cortos.** Todos los "riiing" son recortes de 0,22-0,32 s de bsb-ring (2,08 · 5,96 · 6,34 ·
   13,66 · 38,38 s): suenan a un chirrido, no a un timbre. El peor es 13,66 s ("suena al instante" después de que Raúl cuelga,
   que es el chiste): 0,22 s y ~-34 LUFS finales. Corrección: ring4 de ≥ 0,45 s y +3 dB; ring1 y ring5 de ~0,4 s (corriendo
   `atiende` lo que haga falta).

9. **BAJA · 7,63-8,6 s · el tubo que cae y se balancea casi no suena.** Un `k-plastico` a -41 y un golpe de madera a -47
   (~-34 y ~-40 finales) en la caída, y nada en el péndulo. Corrección: subir la caída 3 dB y sumar 1-2 golpecitos suaves del
   tubo contra la pared en los extremos del balanceo (p. ej. +0,55 y +1,0 s, -44/-46).

10. **BAJA · r05 "Descolgalo." (6,56 s) viene clipeado de Gemini.** La toma `partes/tomas/05-raul-b.wav` tiene 106 muestras a
    fondo de escala (12 rachas de ≥ 3 seguidas). También f06 (26), f16 (28) y p15 (11), en rachas cortas. El limitador de la
    cadena lo baja, pero la distorsión ya está en la onda. Corrección: escucharlo con auriculares; si cruje, `adeclip` antes del
    procesado o regenerar r05 (la toma a se oye "escándalo").

11. **BAJA · 42,42-45,97 s · el plano de cierre dura 3,55 s** (pedido ≤ 3,5); la tarjeta (desde "llevar", 43,13 s) dura 2,84 s,
    bien. Corrección: cola de 0,15 → 0,08 s o arrancar C 0,1 s más tarde. Ojo también: el plan decía la tarjeta "desde
    Comentá" y entra con "llevar" (0,6 s después); revisar si es intencional.

12. **BAJA · planos largos.** P3 9,01-13,44 s (4,43 s) y Q4 32,27-36,47 s (4,20 s) pasan los 3 s, aunque adentro algo cambia
    como mucho cada 2,4 s (en P3, "Pero ya me da igual" de 10,68 a 13,03 solo con la burbuja). Para el director de arte: un
    push-in o un corte a la cara de Pérez en P3 ~11,8 s.

13. **BAJA · 27,93-28,88 s · los toques del celular de Pérez suenan a tecla de teclado** (`key-press.mp3`). Es una pantalla
    táctil: usar `click-soft.mp3` (el helper `toque` ya está y no se usa).

14. **BAJA · fuentes.md incompleto en sonido.** `k-tono.wav`, `k-plastico.wav`, `k-metal-liviano-2.wav`, `k-page-turn.wav` y
    `puerta-abre.wav` no figuran ni acá ni en parrilla-fin-de-ano/fuentes.md (son Kenney / BigSoundBank CC0 acreditados en
    corralon-presupuesto, dice-cuarenta y otros). Corrección: sumar la línea con autor, sitio y licencia.
