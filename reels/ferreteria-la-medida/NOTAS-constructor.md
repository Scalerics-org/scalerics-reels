# ferreteria-la-medida · notas del constructor (29-12) · wip en reel/ferreteria-la-medida

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades, tarjetas, manos · 02 los lugares: la entrada (x = 0), el mostrador (`XG` = 20), la sierra (`XS` = 30), la cocina con el hueco (`XL` = 40); `crearTabla` (`TB`), la cinta (`HOJA`, `hoja(a, b)`), `rayas()` (la medida en el aire) ·
03 pantallas (celular propio 1000 x 1700 y tablet) · 04 cámara · 05 personajes, manos, burbujas, cámaras y PLANOS · 06 poses (`MEDIDA(cm)`, `ARRIBA`, `ponerPalmas`) · 07 render.
**CAM_M** = encuadre madre (P1, Q3, Q3e, Q4) · **CAM_2** = más abierto, con Susana (P2, Q3s) · **CAM_G** = Gustavo solo. Los contraplanos de Gustavo tienen decorado propio: todos miran a +z.

## Comandos (desde reels/ferreteria-la-medida)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py ; python3 partes/pausas.py
./pk.sh nombre p1+0 q3e+0.3   # solo 3D · ./snap.sh "$(python3 cortes.py | cut -d, -f1-39)" ct ; ./pasada-snap.sh p1 0.5 0 26
FPS=15 bash paso10.sh ; bash partes/portada.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"
```
No correr mk.sh ni gen.mjs durante un render.

## Voces (elegidas por STT, duración y curva de tono; NADIE las escuchó). STT: 88 s, 46 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`. s4 y w6 son el mismo archivo las dos veces.
**Dudosas:** w6 "Era esto." (el STT oyó "mira esto" en a, b y c, y "esto" en d; se usa la f, "era esto") · g10 (oye "Noa largo": es "no alargo" pegado) · g19 (oye "Comenta", como siempre) · s7 (sin pausa interna; la toma a la tenía) · g18 cae al final (seca, a propósito; la b sube).

## Duración: 51,8 s
Parte 1 0-22,21 · cartel 22,21-24,74 · parte 2 24,74-48,72 · cierre 3,11. **Parte 2 + cierre 27,1 s = 52 %.**
P1 0 · P1g 1,69 · P1w 2,43 · P1d 3,56 · P2 4,46 · P2u 6,42 (los brazos; pausa de 0,72 s hasta 8,02) · P2b 8,02 ("Era esto." 8,74) · P2s 9,85 · P2i 11,25 (84) · P3 12,11 (sierra) · P3w 12,89 · P3k 13,92 (sierra) · P3x 14,42 · P3d 15,56 (plata 15,76, 2,3 s) · P4 18,06 · P4f 19,99 (silencio 1,5 s) · P4g 21,49 (stinger 21,79) ·
Q1 24,74 · Q1b 25,99 · Q1c 27,56 (celular) · Q1d 29,86 (compra 31,06) · Q2t 31,81 · Q2g 33,01 · Q2e 34,64 · Q3 35,39 · Q3g 36,09 · Q3w 36,79 · Q3s 38,13 · Q3e 40,15 (el estante entre las manos, ~1,3 s quieto) · Q3h 41,72 (toc 42,06) · Q4 43,02 · Q4g 43,87 · Q4w 44,97 · Q4p 46,11 (pausa 0,8; "¿De cuánto?" 46,91) · Q4a 47,67 · C 48,72.

## Qué cambió del plan
- **La medida se ve:** rayitas verdes en el aire, de palma a palma (Walter en P1 y P2; los tres en P4f). Cuando levanta los brazos, se caen. En Q4 no están: es un abrazo. No estaba en el plan; sin eso las manos abiertas se leían como "pará".
- **Manos:** los dedos hacia adelante y arriba, la palma apenas abierta hacia la cámara (enfrentadas del todo se veían de canto).
- **Gustavo no está en el encuadre madre** (el plan lo permitía si molestaba). En P4 está de costado, ordenando tablas en el mostrador; el silencio de los tres va con otra cámara (CAM_F, más alta), no con el encuadre madre.
- **"84 cm" y "82 cm" en rótulo**, no en la hoja de la cinta (no entraba a 200 px).
- **Q1:** no se ve el celular apoyado antes de la pantalla: se mira las manos, las baja y mide. El dibujo se estira al escribir cada medida.
- **Q2g:** en ese plano la ficha tiene el "82 × 25" más abajo, para que el dedo no lo tape.
- **Q2e:** los estantes van apilados en el mostrador, no contra la pared; no se ven en Q3.
- **Q3:** los brazos al costado, no en los bolsillos. El estante sube desde abajo del cuadro (no se ve a Gustavo dándoselo) y va de frente, con la etiqueta.
- **Q4a:** plano más abierto que el madre, para que entre Gustavo.
- **Portada:** `chica` "Con los brazos así." (4 palabras; la del plan tenía 5). Las rayitas verdes también están.

## Mezcla y render
Voz-resto mínimo 9,3 LU (ventanas pareadas; 3,4 con máximos del tramo: hay un efecto justo antes o después de una voz; mediana 20,4). Mp4: -14,0 LUFS, pico -3,1 dBTP; sin voz, máximo -31,3.
Sierra real CC0 (fuentes.md). La música se corta con los brazos en alto, en el silencio de P4f (solo calle y reloj, ~-40) y en la pausa de Q4p.
El mp4 dejado es de revisión: 15 fps, 51,87 s, ~3 min 30 s de render, lineal; el audio se volvió a mezclar después del render y se montó sobre el mismo video. El que se entrega va a 30: `bash paso10.sh`. check: 0 errores.

## Pasadas propias
- Armado: la tabla que Walter lleva quedaba a un metro (dirección normalizada), Q1b tapado por la mesada de enfrente, la cinta a la altura de la boca, el puño atravesaba la tabla, el dedo hundido en la tablet.
- Pasada 1 (cada 0,5 s) y cortes: Gustavo sin pies en Q4a, tabla del cierre contra la cara, "Pago" pegado al tilde, la cabeza de Walter saltaba en P2u y en P2b, la palma de Susana quedaba abierta sobre la panza.
- Pasada 2 (cada 0,5 s desde 0,25), un cuadro antes y después de cada corte, y 8 cuadros del mp4 en cada corte y cambio: el pedacito de madera atravesaba la mesa (ahora cae, rebota y queda), la mano tapaba el número en Q2g.
- El pedacito y la mezcla se corrigieron después de esa pasada; el pedacito se volvió a mirar en el mp4 nuevo; el resto del mp4 nuevo, no (mismas poses y tiempos).

## Dudoso
- "Sobra / Falta esto.": la pinza se lee, pero la separación entre los dedos es chica en el celular.
- P2 y Q3s: Susana asoma ~0,3 s pegada detrás de la cabeza de Walter.
- P3d: Walter queda casi de perfil y el rótulo tapa la tabla.
- Q3h: la etiqueta del estante se ve muy de costado (el "82 cm" lo dice el rótulo).
- Q2g: el dedo tapa parte del nombre "WALTER" y roza el 2 de "82".
- P4f: queda mucho piso vacío abajo (con la cámara más cerca se cortan Susana y Graciela).
- Las paredes navy ocupan bastante cuadro en los planos de la entrada.
- Nadie escuchó las voces.

# Corrección r1 (29-12; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba
**51,9 s** · parte 1 0-22,44 · cartel 22,44-24,89 · parte 2 24,89-48,93 · cierre 3,0 · parte 2 + cierre 27,0 s = **52 %**. Beats en `T` (assets/tiempos3d.js). Sin voces nuevas ni STT; varias un poco más rápidas (`partes/procesar.sh`): s4 1,12 · g10, w13 y w15 1,10 · g14 1,06 · g16 1,05 · g19 1,12 · cartel 1,29.
- **Q2g:** la tablet cuelga atrás (`TAB_PARED`) y Gustavo, delante, estira el brazo entero; el mismo dibujo de orden que en Q2t, con "WALTER" y "82 × 25 cm" libres.
- **Sobra / Falta:** mano adelantada, más grande y lejos de la cara (`pinzaG`), con rayitas verdes entre las yemas; la tabla abajo del brazo, la mano en el canto. El rótulo de la plata, más abajo; la mano y media tabla quedan a la vista.
- **Chips de hora** recién con Walter; la sierra va sin chip. El pedacito resbala y queda en la mesa; el aserrín termina de caer.
- **Q3o (plano nuevo, 0,5 s):** Gustavo ofrece el estante con las dos manos; corte limpio, Walter ya lo tiene.
- **Q3h (1,7 s):** cámara casi de frente, el estante metido entre el mueble y la heladera; "82 cm" / "A la primera" / "Tablas perdidas: 0". Sin la etiqueta (de canto no se leía).
- **"La medida." y "Es un abrazo.":** más abiertos, con las dos palmas.
- **Cinta:** la caja en la mano de Gustavo y la hoja que sale de la caja, en el "84" y en el final. En Q1b, la caja apoyada en el canto del mueble, lejos de la cara.
- **Precio $ 840** (780 + 60) en pantalla, guion y fuentes.md; sin "Envío a casa". Ayuda: "¿Entre paredes? Medí dos veces y poné la menor." Tarjeta: "Tu tienda online, con cortes a medida".
- **Graciela:** rayitas blancas con borde navy, manos más grandes. **Walter** sin corbata (la tira negra); la portada se rehízo.
- **Tres estantes (1,4 s):** en un atril, un golpe por tabla y ~1,1 s quietos; la sierra suena antes del corte.
- **Sonido:** stinger desde su golpe (21,98, sobre la cara), tics al caer las rayitas, sin pasos en Q4, "84 cm" 0,8 s.
- **Susana** entra más separada de Walter y saluda con la mano más arriba.
- **No hecho:** la franja de tablas de arriba sigue en los planos abiertos (solo se achicó) · "Pago / Retira" en la tablet, 0,8 s (vuelve a verse en Q2g) · la línea final, 1,6 s · la plata, 2,3 s, junto con la burbuja · la mano de Susana todavía toca el borde del pelo.
- **Medidas:** voz-resto mínimo 6,1 LU (en la cola de "se mueve", 34,5 s, contra el golpe de las tablas; mediana 20,1); mp4 -14,0 LUFS, pico -3,2 dBTP, sin voz máximo -30,9 (el golpe del estante, 42,0). check: 0 errores.
- **Render (30 fps):** 6 min 38 s, 1559 cuadros. Mirado: cada 0,5 s y 8 cuadros en cada corte y cambio en un primer render; ahí el ojo de Walter se salía de la cara en "Sobra / Falta" (corregido, con el render rehecho). En el mp4 final, una hoja cada 0,5 s y esos dos arranques cuadro a cuadro.

# Retoque r2 (29-12; misma duración y mismos cortes; sin voces nuevas ni STT). Manda sobre lo de arriba
- **P1d y P2:** Gustavo va a la izquierda de Walter y sigue ahí cuando entra Susana por la derecha (P2, P2u, P2b), con encuadre más abierto (`CAM_23`). Susana entra ya por delante del marco.
- **Q2g:** la mano en línea con el antebrazo (`muneca2g` la resuelve iterando desde el codo).
- **Q1:** la cocina va espejada: la heladera queda a la derecha, como en Q1b.
- **P4f:** las manos de Graciela, más abajo y adelante; las rayitas van de palma a palma, a la altura del pecho.
- **P3d:** cámara más baja y tabla más alta: se ve casi entera. **Susana** saluda con la mano separada del pelo. **Franja de tablas** más arriba y más oscura.
- **Cartel:** toma b (ya grabada y medida) a 1,14, sin la cola muda, en lugar de la a a 1,29. El STT le oyó lo mismo que a la otra. Nadie la escuchó.
- **Chip "Jueves, 10:00."** sigue en el plano de Gustavo (1,1 s).
- **Queda:** en P2 el borde izquierdo corta un poco la nuca y el brazo de Gustavo; la punta de abajo de la tabla sigue detrás del rótulo de la plata; en Q2g la mano tapa la "P" de "Pino"; "Pago / Retira", la línea final y la plata duran lo mismo.
- **Render final (30 fps):** 6 min 34 s, 1559 cuadros, 51,97 s, -14,0 LUFS, pico -3,2 dBTP; sin voz, máximo -30,9 (el golpe del estante, 42,0); voz-resto mínimo 6,1 LU; check 0 errores; posterior al último cambio. Portada rehecha. Mirado en el mp4: una hoja cada 1 s; cuadro a cuadro 3,4-5,1, 24,6-26,2 y 32,6-34,3; uno de cada 2 en 5,1-9,7 y 37,9-39,8; P3d y P4f, un cuadro grande de cada uno y la hoja.
