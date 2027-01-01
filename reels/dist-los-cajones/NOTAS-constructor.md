# dist-los-cajones · notas del constructor (01-01) · wip en reel/dist-los-cajones

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades y luces (dep, cal, gra, bar) · 02 lugares: depósito (x = 0), vereda del súper (x = 100; el encuadre, en `SX`), rotisería (x = 140), bar (x = 180) · 03 tarjetas ·
04 **EL CAJÓN** (`KJ` medidas, `CAJ_T` nombres, `crearCajones(n, "r" | "h")`: instanciado, `.pon(i, x, y, z, giro)` y `.listo()`), `EXH` (los diez que se cuentan), `NUMS`, mesa, barra por columnas (`COLS`), zorra, pared (`PAR`, `giroFila`), celulares, manos · 05 pantallas · 06 personajes, `sentado()`, poses · 07 burbujas, CÁMARAS, PLANOS · 08 render y `globos()`.
**CAM_S** = encuadre madre (P1, P1s, Q1) y **CAM_DS**, el mismo en el depósito (Q5s) · **CAM_W** = se abre para contar · **CAM_B** = la barra · **CAM_D** = P4 y Q5.
**Sentarse en algo bajo:** `monta` (agregado en assets/personajes.js, al final de las piernas): muslos abiertos a los costados, canilla siempre vertical y pies en el piso; la cara del cajón queda libre.
**El giro de la pared:** los cajones van separados 0,715 m, la diagonal de 0,60 × 0,38: dos vecinos que giran a la vez no se tocan. Si cambia `KJ`, cambiar `PAR.s`.

## Comandos (desde reels/dist-los-cajones)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde partes/rec 
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 84 s de 300, 40 tomas, una vez cada una
Dos tomas por línea, sin pedir más. Toma, tempo y recortes en `partes/procesar.sh`. r1 es el mismo archivo las dos veces.
**Dudosas:** h2 y r18 (el STT oyó "cajones" y "cajón", sin el "Qué") · u16 (oyó "retornable", sin el "Es") · r20 (oye "Comenta", como siempre) · r19 a 1,16 (copia la curva de la h3, pero es más lenta y grave).

## Duración: 52,97 s
Parte 1 0-21,57 · cartel 21,57-23,87 · parte 2 23,87-50,00 · cierre 2,97. **Parte 2 + cierre 29,1 s = 55 %.** Beats exactos en `T`.

| beat | s | beat | s |
|---|---|---|---|
| P1 (h2 1,44 · pie 2,74 · h3 3,04) / P1s | 0 / 4,40 | Q1c (toca 30,71) | 29,71 |
| P2 (la mesa 6,50 · g4 6,76 · baja 8,59) | 5,26 | Q2 / Q2w (w14 33,99 · codos 35,70) | 31,67 / 33,87 |
| P3 (retrocede 10,47) / P3r (r6 11,84) | 9,57 / 11,76 | Q3 (36,70 y 37,06 saltos · w15 37,32 · u16 38,57 · saca 39,07) | 36,32 |
| P4 (r8 16,19 · n9 17,14 · gira 17,48 · filas 18,50-19,15 · plata 19,21) | 13,36 | Q3c (confirma 41,06) / Q4 | 40,30 / 42,00 |
| Q1 (cuenta 25,39-26,24 · h12 26,11 · vuelve 27,25 · u13 27,75 · se para 28,69 · doce 29,09) | 23,87 | Q5 (h17 43,91 · r18 45,33 · baja 46,32 · sube 47,28 · r19 47,64) / Q5s / C | 43,75 / 49,08 / 50,00 |

## Qué cambió del plan
- **El cajón mide 0,60 × 0,335 × 0,38** (un poco más grande): el nombre del asiento mide ~285 px en el cuadro 0 y pasa los 300 con el push-in.
- **Para contar los once la cámara se abre** (CAM_W, 1,9 s) y vuelve para "Parate, Héctor.": en el encuadre madre las dos cabezas tapaban la exhibición. La fruta está en tres columnas de 3, 3 y 4, no en dos filas de 5. El 11 está suelto adelante.
- **La barra se va de a COLUMNAS, no de a filas,** en tres estados con corte en el mismo lugar: la última columna queda entera debajo del codo de Walter y la zorra se la lleva. Sacar filas dejaba el codo sin apoyo. **La tabla no se ve en Q3.** Walter está parado en un umbral de 18 cm.
- **P4:** Nico hace girar el de arriba de una pila de tres, bajo la palma. La pared es de 10 × 12 = 120, más clara que la camisa de Rubén; los de los costados quedan fuera de cuadro.
- **P3r** (Rubén, "Ya la conocía.") es un plano aparte, más cerca. **Q5:** después del cajón crema la cámara vuelve más abierta, para que se vea el segundo cajón y el pie.
- "Ojo con la mesa.": el mantel tapa la fila de arriba entera (antes asomaban los nombres cortados). La planta está en un cajón al lado.
- Sin botellas en Q3. El cartel del súper no se ve (lo dice el chip); el del bar, chico a la derecha. Pantalones claros para Rubén, Héctor y el Ruso, para que no se pierdan contra los cajones.
- r8 "¿A cuánto?" se quedó: la parte 1 da 21,57.

## Mezcla
Voz-resto mínimo 11,8 LU (10,9 con máximos del tramo; mediana 22,5); sin voz, máximo -31,8. La música se corta al terminar de girar la pared (19,2) y en la pausa de Q5 (46,3), y no vuelve hasta el cierre. `check`: 0 errores.
Mp4 de REVISIÓN: 15 fps, 795 cuadros, 53,0 s, -14,0 LUFS, pico -3,1 dBTP, loudnorm lineal, posterior al último cambio de imagen y sonido (04:12 UTC). El que se entrega va a 30: `bash paso10.sh` (con otro reel renderizando tarda más de 10 min: no ponerle límite).

## Pasadas propias
- Armado: Rubén tapado por su burbuja, números del conteo sobre la cara de Héctor, la pila de la zorra adentro de otra columna, el Ruso cortado, textos de pantallas encimados, las piernas tapando "HÉCTOR".
- Pasada 1 (snapshots cada 0,5 s): nombres a medio tapar por el mantel, dos burbujas a la vez en P3, chip encima del cartel del bar, burbujas sobre la cabeza del Ruso y de Walter, macetero metido en el brazo de Walter, mentón de Rubén cortado en el cierre.
- Pasada 2 (mp4: 8 cuadros por corte y cambio): Héctor se paraba con las piernas adentro del cajón, la pila inclinada cruzaba el antebrazo de Walter, burbuja sin dueño cuando el Ruso sale, el cartel y el tercer cajón de la rotisería cortados. Render nuevo, mirado cada 0,5 s, y los cortes de 28,7 a 32,1 y de 38,4 a 42,3.

## Dudoso
- Nadie escuchó las voces (arriba).
- 0,0: "RUBÉN" mide ~285 px (el plan pedía 300; los pasa a los ~3 s). Más cerca, el zapato de Héctor toca el borde.
- 10,9-11,7: el chip "Bar Walter" pisa el borde izquierdo del cartel del bar.
- 26,0-27,3: la cola y la burbuja de "Yo cuento once." tapan la fruta de la tercera columna; los números tapan parte de los nombres.
- 36,3-37,1: los dos saltos de la barra duran 0,37 s cada uno; la tabla desaparece sin que se vea quién la sacó.
- 37,1-39,0: la mano del Ruso en la manija queda pegada al brazo de Walter.
- 46,5-47,3: cuarto de abajo con piso liso. · P4 y Q5: las cabezas quedan en la mitad de abajo.
- Portada: "Te los dejé acá." parte en dos renglones.

# Corrección r1 (01-01; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, cambios, dudoso)
**52,73 s** · parte 1 0-21,48 · cartel 21,48-23,78 · parte 2 23,78-49,77 · cierre 2,96 · **parte 2 + cierre 28,95 s = 55 %**. Beats en `T` (assets/tiempos3d.js) y en guion.txt.
- **Mesa (P2):** la tapa (`TAPA`: tabla, mantel, fuente) es una pieza suelta. Cuando Rubén apoya la mano, después de la r1, se inclina 5° hacia él con golpe, rebota, la fuente se corre y una empanada se cae. Rubén más a la derecha; la mano sube por delante del cuerpo y baja desde arriba. La cámara de abajo queda más cerca.
- **Barra (Q3), seguida y sin saltos (`zorraEn`):** empieza con dos columnas en pie y el Ruso saliendo con otra; vuelve, se lleva la segunda, vuelve por la última. La tabla, parada contra el dintel, a la izquierda. Los puños cierran sobre un travesaño, también con la zorra inclinada; el Ruso sale entero; Walter, el brazo libre atrás, y al final asiente y sonríe.
- **Pantallas:** chip "El celular de Héctor" en Q1c; el de Walter, con "Bar Walter" arriba, fondo verde y chip "Viernes, 18:00." desde el primer cuadro; los dos más chicos para que entre el chip. En la mano del Ruso, "Anotado". Q3c sin la fila de confirmación ni su ding (1,56 s). Tablet 2,24 s: "Comprados esta semana: 0" entra a los 0,95 s. Chip de Q5: "El depósito, viernes.".
- **Cajón crema (Q5):** más cerca y más arriba, piso un poco más oscuro. **Nico:** brazo continuo desde la manga; gira también el segundo cajón de su pila. **Cartel del bar:** más chico y más alto, no lo pisa el chip.
- **Bajas hechas:** números en la esquina del cajón y apagados antes de mover la cámara, celulares chicos con el número libre, Rubén girado en P3, burbuja de "¿A cuánto?", cierre directo en primer plano y línea "Sistema a medida: quién tiene tus cajones y cuántos", portada "Lunes, 9:00.", descripción, fuentes.
- **Voces nuevas (STT: 94 s de 300; cada toma una vez):** u11 = 11-d (oyó "tenés 12 cajones") · r18 = 18-c (oyó "qué cajón"; termina subiendo, más agudo que la anterior) · h2 sigue la 02-a: las dos nuevas también dieron "cajones" y el "qué" no es más claro en la onda.
- **Sonido:** tics con pasabajos, entrada de 3 ms y tope de pico; sin el de la tablet ni los sorbos; el rótulo de la plata suena en su cuadro; camas solapadas 0,1 s; fundido final más corto.
- **Medidas:** voz-resto mínimo 8,7 LU (mediana 21,8); sin voz, máximo -31,0. `check` 0 errores.
- **Render FINAL a 30 fps, el que vale** (04:51 UTC, posterior al último cambio): h264 1080x1920 + aac, 1583 cuadros, 52,77 s, -14,0 LUFS, pico -3,2 dBTP, normalización lineal. Mirado: 8 cuadros por corte y cambio, y cuadro por cuadro 6,0-6,8 · 28,6-29,4 · 36,3-37,9 · 38,6-39,8. Sin defectos nuevos que frenen.
- **Sin hacer:** "Deja 12 llenos" no se ve en escena (BAJA 15 de arte) · el conteo sigue a 12 por segundo (B4) · P4 y Q5: las cabezas subieron solo ~60 px (BAJA 9) · la mano de Héctor al tomar el mate (49,5) no se tocó: cuadro a cuadro va seguida.
- **Dudoso:** nadie escuchó las voces (primero u11, r18 y h2) · 39,13-39,20: la burbuja "Es retornable." queda 3-4 cuadros sin cola cuando el Ruso ya salió · la barra arranca en Q3 con tres columnas de cinco · "Avisada" mide 48 px.
