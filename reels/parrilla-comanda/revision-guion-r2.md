# parrilla-comanda · revisión de guion y datos · ronda 2 (03-12)

Revisado: `revision-guion-r1.md`, `guion.txt`, `descripcion.txt`, `portada.json` + `portada.png`, `NOTAS-constructor.md`
(corrección r1) y el MP4 final nuevo (`renders/parrilla-comanda-final.mp4`, 46,02 s) en cuadros cada 0,25 s
(`renders/qa-guion-r2/hoja0..7.png`, 6,25 s por hoja, 5x5; f001 = 0,00 s, fN = (N-1)/4 s) + cuadros enteros en P6
(17,1-18,6 s, `tiraP6.png`, `full-17.*`/`full-18.*`) y Q6 (40,3-42,4 s, `tiraQ6.png`, `full-4*.png`). STT (`tiempos.mjs`)
sobre s4, r5, f4, f6 y r4 de `assets/voice/`. No se abrió Chrome.

## Veredicto
**Guion y datos: pasa, sin ALTAS.** Quedan 2 MEDIAS de legibilidad del chiste en los dos planos de la tabla (P6 y Q6),
que no rompen el remate pero lo debilitan, y bajas de pulido. El remate principal ("Ya sale" ×3 → "Ya salimos
nosotros.") y el remate del remate ("Ya salió." con el inserto del papel engrasado) siguen pegando. La solución quedó en el
48 % del reel, pero se entiende qué se compra: celular del mozo → pantalla en la parrilla con reloj por mesa → aviso al
celular → stock que se descuenta → resumen de la noche, todo legible y en orden.

## Puntos de r1, verificados
1. ALTA portada "¿Y LO ÑUESTRO?": **resuelto**. Ahora "¿Y / LO NUESTRO?" (`qa-guion-r2/portada-s.png`); el punto de la ¿
   ya no cae sobre ninguna N. Sello PARRILLAS, "Sábado, 22:25.", Susana llenando la mitad de arriba, navy + verde.
2. MEDIA "agotada a las 23:10": **resuelto**. Panel (41,0 s, hoja6 f167) "Entraña: agotada a las 21:50"; Q4 va entre 21:45
   (fin de Q3) y 21:54 (Q5): cierra.
3. MEDIA caída del papel invisible: **resuelto**. P2b (4,75-6,5 s, hoja0 f020-f025 y hoja1 f026-f027): primer plano del
   papel en el riel, se suelta, planea, aterriza al lado de la tabla y queda con la esquina asomando, rótulo "La comanda de
   la mesa 9" con guía. Se lee sin sonido.
4. MEDIA voces: **resuelto**. STT: r5 "Comenta comanda y te mando cómo funciona para tu parrilla"; s4 "ya salimos
   nosotros" (el "Ya" ahora se oye); f6 "ya salió". f4 sigue saliendo "sale" (ver BAJA 6).
5. MEDIA largo/proporción: **mejorado, no del todo**. 46,0 s (~45 con diálogos: aceptable). Parte 2 + cierre 22,2 s = 48 %;
   la interfaz del celular aparece en ~24,75 s. Ver BAJA 1.
6. BAJA reloj de la pantalla: **mayormente resuelto** (el reloj avanza 21:40 → 21:45, la 12 pasa por 20 al ponerse roja).
   Queda un desfase de un minuto al principio (BAJA 3).
7. BAJA plurales: **resuelto** ("2 Entrañas", "2 Tiras", "2 Chorizos").
8. BAJA descripción "pegada": **resuelto** ("terminó abajo de la tabla de servir").
9. BAJA "¡Ya sale!" de una cabeza al fondo: **sigue** (BAJA 5).
10. BAJA cierre 3,8 s: **resuelto** (tarjeta desde 42,97 s, 3,0 s).
11. BAJA hora repetida en el rótulo: **resuelto** ("15 comandas colgadas" solo).

## Pasada completa (lo que está bien)
- Cuadro 0 (f001): "PARRILLAS" grande arriba + chip "Sábado, 21:40.", la mesa 9 con Susana pidiendo y Raúl al fondo; la
  burbuja entra a los 0,25 s. Escena del dolor ya en curso.
- Los 7 puntos de "ANTES QUE TODO": un rubro (parrillas, el anterior en Hechos no es parrilla); dolor concreto con su plata
  ("Mesa 9 que se fue: 4 × $ 1.500 = $ 6.000", 16,75-17,5 s, cuenta bien; "2 entrañas, para nadie", 19,5-21,4 s); solución
  en interfaz recreada que se parece a un sistema real; "Comentá COMANDA" en la tarjeta (42,97 s →), en la voz (r5) y en
  la línea 1 de `descripcion.txt`, videollamada en la descripción; dueño + mozo del rubro en el estilo de personajes;
  sin marcas ("Parrilla Raúl" inventada, chat/celular genéricos); portada según el punto 7.
- Cartel "Un sistema / de comandas / más tarde…" (21,5-23,75 s): sin "Scalerics".
- Coherencia de horas y cifras: libreta "M 9 · 21:40 · 2 ENTR. JUG. · 1 PROV." = papel engrasado (18,75 s) = celular Q1
  (Entraña ×2 Jugosa, Provoleta ×1, "Enviada · 21:40") = pantalla ("Mesa 9 · 21:40 · Fabián · 2 Entrañas JUGOSA ·
  1 Provoleta") = "Mesa 9 · 14 min · Entregada ✓" a las 21:54 (21:40 + 14). Stock: Entraña quedan 6 → 4 al enviar → queda 1
  en Q4 → agotada; Vacío 9 y Tira 12 iguales en Q1 y Q4. Panel: 112 cubiertos, 61 comandas, Perdidas 0, Mesas que se fueron 0,
  agotada a las 21:50. Mesa 12: roja al pasar 20, aviso "hace 20 min", luego 21-22. Plurales correctos en todas.
- P5c con la mesa vacía (16,75-17,5 s): después de "Ya salimos nosotros." la mesa con las sillas corridas + campanita +
  rótulo de $ 6.000 se entiende como "se fueron"; el chiste se mantiene (y gana claridad frente a las cabezas fundidas de r1).
- Voseo correcto ("Comentá", "¿Te la marco?", "te mando"); nadie mal parado: Susana amable con humor, Fabián resuelve,
  Raúl nunca recibió la comanda; la culpa es del papel. Sin rayas largas, sin "bot".
- Ortografía revisada en burbujas, rótulos e interfaz (Dos entrañas, jugosas. / ¡Ya sale! / ¿Y lo nuestro? / Raúl, ¿y la
  de la nueve? / ¿Qué nueve? / Ya sale… / Ya salimos nosotros. / Ya salió. / ¿Hay entraña? / Queda una. ¿Te la marco? /
  ¿Ya? / Costumbre. / Vacío A PUNTO / Matambre · Ensalada / Celular de Fabián / Comentá COMANDA y te mando cómo funciona
  para tu parrilla / Comandas del celular a la parrilla, con reloj y stock): sin errores.

## Defectos
1. **MEDIA** · 40,5-42,5 s (`qa-guion-r2/full-41.50.png`, `tiraQ6.png`): **"Costumbre." se entiende a medias.** Raúl corre
   la tabla unos centímetros y queda con la manija sobre la parrilla, pero el encuadre no muestra el lugar del mostrador
   donde estaba la tabla: no se ve "abajo no hay nada". Sin ese plano, el gesto parece "Raúl agarra una tabla y sonríe", y
   el callback depende de que el que mira asocie el gesto con P6. Esperaría un beat (≥ 0,6 s) del mostrador vacío donde
   estaba la tabla (mismo encuadre que el inserto de 18,75 s, sin papel) antes o debajo de "Costumbre.", o que la tabla se
   corra en el mismo encuadre que en P6 dejando el hueco a la vista.
2. **MEDIA** · 40,5-42,5 s (mismos cuadros): la pantalla de comandas a la derecha queda cortada por el borde: se lee "S…" y
   "Hoy:" sueltos (el texto "Sin comandas activas · Hoy: 61 comandas ✓" no entra). Texto a medias en primer plano parece
   un error; o entra entero (y refuerza el "61 comandas, 0 perdidas"), o sale de cuadro.
3. **MEDIA** · 17,5-18,7 s (`tiraP6.png`, `full-17.70.png`, `full-18.00.png`): **el reveal de P6 no se lee como reveal.** El
   papel ya está a la vista sobre el mostrador, a ~10 cm a la derecha de la tabla y chiquito (~5 % del ancho), desde el
   primer cuadro del plano: la tabla nunca lo tapa, así que "corre la tabla y aparece la comanda" no ocurre en pantalla, y
   Raúl mira las entrañas, no el papel. El chiste lo salva el inserto de 18,75 s (papel engrasado grande) + "Ya salió.",
   por eso no es ALTA. Esperaría que el papel quede tapado por la tabla al empezar el plano y aparezca al correrla (o la
   mirada de Raúl bajando al papel). Además la guía del rótulo "2 entrañas jugosas, listas" cruza la cara de Raúl (para arte).
4. **BAJA** · proporción: solución + cierre = 48 % (la regla dice "la mitad o más"). Se entiende igual qué se compra; si
   hay que recortar algo, 0,5-1 s de P4b o P5 lo pone en 50 %.
5. **BAJA** · 2,75-3,5 s (hoja0 f012-f015): "¡Ya sale!" sigue saliendo de una cabeza de espaldas al fondo a la derecha; Fabián
   no se identifica en el plano (sin sonido no queda claro quién promete). Igual que r1.
6. **BAJA** · f4 "Ya sale…" (14,0-14,6 s): el STT sigue oyendo solo "sale"; con el -2,5 dB y el fundido puede perderse el
   "Ya" que hace la cadena de los tres "Ya sale". Escucharla.
7. **BAJA** · 28,7-30,5 s (hoja4 f116-f122): con el reloj en 21:40 la Mesa 12 marca 16 y luego 17 min, la 4 12 → 13 y la 7
   8 → 9; desde 21:42 las tres cierran con el reloj (12 = reloj − 21:23). Los contadores de mesa cambian antes que el reloj
   de arriba: que cambien juntos.
8. **BAJA** · 6,75 s (hoja1 f028): el chip "Sábado, 22:05." aparece aplastado en el primer cuadro (pop); para arte.
