# ferreteria-la-etiqueta · notas del constructor (31-12) · wip en reel/ferreteria-la-etiqueta

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades, tarjetas, manos (de ferreteria-que-blanco) · 02 **el mostrador**: tablero perforado, `etqT` / `CAPAS` (los precios), `doblar` / `crearHoja` (**la despegada**), `ponerPila`, `EX` (exhibidor), riel, `EXT` (taladro), `REG` (caja), `MARCO`, rollos, impresora y tira, `BILL` · 03 pantallas · 04 cámara · 05 personajes, globos, rótulos, cámaras, PLANOS · 06 poses · 07 render, `despegar()`.
**CAM_E0** = encuadre madre (P1 y Q3) · **CAM_ET** = la etiqueta llena el ancho. La despegada: la hoja se enrolla sobre un cilindro inclinado según `k`, función pura de t; la mano sigue la esquina.

## Comandos (desde reels/ferreteria-la-etiqueta)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde partes/rec (los .wav de rec no van a git; las voces finales sí)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh ni gen.mjs durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: 83 s de 300, 50 tomas, una vez cada una
Dos tomas por línea; de 03, 04, 06 y 09 se pidieron dos más (c, d) porque el STT no oía la línea (`partes/lineas-r.tsv`). Toma y recortes en `partes/procesar.sh`.
**Dudosas:** s3 "¿Cuál?" (el STT no oyó nada en ninguna de las cuatro: es muy corta) · g4 "La de arriba." (c: oyó bien, pero el tono sube raro al final) · s7 (oyó solo "subió"; el "Uh" está en la onda) · g21 (oyó "Comenta", como siempre) · r6 (d: "llevo 2", bien).

## Duración: 52,17 s
Parte 1 0-22,80 · cartel 22,80-25,41 · parte 2 25,41-49,11 · cierre 3,06. **Parte 2 + cierre 26,76 s = 51,3 %.**

| beat | s | qué |
|---|---|---|
| P1 / P1g | 0 / 1,61 | s1 0,06 · g2 1,85 |
| P2 / P2s / P2g / P2e | 3,40 / 4,70 / 5,53 / 6,60 | despega 3,54 (380) · "¿Cuál?" 4,88 · "La de arriba." 5,77 · despega 6,72 (220) · "Ahora es esta." 7,50 |
| P3 / P3e | 8,53 / 9,94 | Rulo 8,69 · despega 10,02 (98) y 10,86 · N$ 18.000 desde 11,48, música afuera, 0,8 s · "Uh. Subió." 12,28 |
| P4b / P4c / P4d | 13,54 / 16,95 / 18,73 | "Nuevos pesos." 13,88 · "¿Nuevos?" 15,29 · "Viejos." 16,13 · pausa 0,7 · "Me llevo este." 17,65 |
| P5 / P5r | 19,28 / 20,78 | 820 → 540 19,70 · Rulo 21,46 |
| Q1 / Q1t / Q1u / Q1i | 25,41 / 27,05 / 29,50 / 31,40 | "¿Cambio…?" 25,65 · 38 quieto desde 27,39 (2,1 s) · "Treinta y ocho." 28,24 · toca 30,48 |
| Q2 / Q2b | 32,38 / 33,88 | sale 820, entra 900 · saltan juntas 34,38 |
| Q3 / Q3e / Q3g / Q3r | 35,50 / 37,38 / 38,96 / 40,01 | "Acá dice lo mismo." 35,80 · madera a la vista 1,1 s · "Madera." 39,18 · "¿No baja más?" 40,25 |
| Q4 / Q4g / Q4b / Q4h / Q4d | 41,18 / 43,47 / 45,16 / 46,46 / 48,49 | s1 41,98 · g2 43,65 · billete 45,40 · pausa 0,95 · "¿No tenés más chico?" 47,41 |
| C | 49,11 | g21 49,13 · ETIQUETA 49,69 · línea final 50,14 (2,0 s) |

(Los exactos, en `T` de assets/tiempos3d.js.)

## Qué cambió del plan
- **Los dos riesgos anduvieron** (cuadro 0 y despegada). En el cuadro 0 no está Rulo (el plan lo permitía): aparece en P3.
- **Susana está del lado del cliente, a la izquierda**, y la cámara más lejos que en el plan (3,5 m); las etiquetas son más grandes (0,44 × 0,235 m) y los números están estirados a lo alto.
- **P5 son dos planos:** Gustavo y el visor (820 → 540, "El candado cuesta $ 570. / Salió $ 540.", 1,4 s) y Rulo con el taladro ("8 ventas por día a precio viejo: / $ 30.000 menos al mes", 2,0 s). Los dos rótulos juntos eran cuatro renglones; en total la plata está 3,4 s.
- El rótulo "N$ 18.000 de 1992 = $ 18 de hoy" queda 3 s (todo el plano), no 1,6.
- **El marco** se ve desde Q3 (en Q1 y Q2 no está en cuadro). Está nítido, no desenfocado, para que se lea en Q4.
- En Q3g y Q4 las burbujas van abajo, con la cola hacia arriba, para no tapar el marco.
- **Q3:** la etiqueta la repone la mano de Susana en el plano de "Madera.", no Nahuel.
- Q4: Susana tiene el candado en la mano (no se ve que lo guarde). El billete lo estira con las dos manos.
- "Etiquetas: 38 de 38 ✓" y "Lo cargás una vez" van uno en cada plano de Q2.
- "Debajo del costo" pasa de 1 a 0 al corregir. "Cambian" cuenta de 0 a 38 en 0,3 s.
- El 540 del visor y el "Salió $ 540." en rojo apagado.
- **Portada:** la de $ 540 a medio despegar (KP = 0,27) contra el 820; el 380 no llega a leerse.

## Mezcla
Voz-resto mínimo 16,6 LU (13,9 con máximos del tramo; mediana 23,3); sin voz, máximo -31,8. La música se corta seca con N$ 18.000 y después de "la etiqueta." en Q4. Visor: pip de caja registradora + cajón de metal. `check`: 0 errores (los avisos de "nada cambia" son de la capa HTML: no ve el canvas 3D).
Mp4 de REVISIÓN: 15 fps, 783 cuadros, -14,0 LUFS, pico -3,0 dBTP, loudnorm lineal, posterior al último cambio.

## Pasadas propias
- Armado: nariz de Susana sobre el "$", exhibidor sobre la cara de Gustavo en cinco planos, marco cortado y tapado por burbujas, billete debajo del exhibidor con el número fuera del borde, caja cortada, rollos escondidos.
- Pasada 1 (cada 0,5 s con HTML y un cuadro por lado de cada corte): mano sobre la boca en P5, "N$ 18.000" que se leía "$ 18.000" en Q3, candado cortado en Q4, colas de burbuja al revés, miradas de "enojada" al bajar la cabeza, "ETIQUETA" al ras de la caja.
- Pasada 2 (mp4, 8 cuadros por corte y cambio): la despegada pasaba en 3 cuadros, chip del viernes 0,2 s, Nahuel y Gustavo pegados, nariz de Rulo tapada, brazo de Susana torcido en Q3, sonido de cartón en la caja; después, la boca de Gustavo tapada en "Nuevos pesos." y las etiquetas despegadas que no se veían sobre el mostrador. Render nuevo.

## Dudoso
- Nadie escuchó las voces.
- P4b es el plano más abierto: las cabezas miden unos 200 px y Susana queda cortada a la izquierda.
- En P4c, P2g y P4d asoma el "0" de la etiqueta cortado por el borde.
- Q4b (el billete) tiene mostrador vacío arriba y piso gris abajo.
- Las etiquetas despegadas solo se ven en la mano (P2s) y en P4b.
- No publicarlo pegado a otra ferretería ni a taller-mas-o-menos.

# Corrección r1 (31-12; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, cambios, dudoso)
**52,53 s** · parte 1 0-23,14 · cartel 23,14-25,67 · parte 2 25,67-49,54 · cierre 2,99 · parte 2 + cierre 26,86 s = **51,1 %**. Beats en `T` (assets/tiempos3d.js).
- **"Subió." con la S** (procesar.sh): recorte 0.28:0.62:0.14 y +9 dB solo en ese tramo. g21 a 1,15. Sin STT nuevo (83 s).
- **P2s (A1):** la mano toma la etiqueta por la esquina de arriba, con muñeca y puño; sigue la dirección del antebrazo.
- **P4 en dos planos:** P4b (Susana y Gustavo, "Nuevos pesos.") y P4n nuevo (Gustavo y Nahuel, "¿Nuevos?" / "Viejos."). Rótulo "N$ 18.000 = $ 18 / En 1993 le sacaron tres ceros" (fuentes.md).
- **P5:** el rótulo entra 0,1 s después del 540 y queda 1,95 s. Segundo rótulo: quedó "8 ventas por día a precio viejo:" (la otra versión no se llegaba a leer); la cuenta, en fuentes.md. La música vuelve con el visor.
- **Q1t:** renglones grises mientras carga. **Q1u:** 0,3 s más antes del toque. **Q2:** "38 de 38" 0,95 s; Q2b con Gustavo atrás y la tablet 30 % más grande.
- **Q3g:** la madera queda todo el plano. **Q4:** Susana señala el marco; el exhibidor de $ 900 no está en Q4, Q4g ni Q4b; el visor 900 sí se ve en Q4. **Q4b y la pausa son un solo plano:** el billete en alto, entero, con Gustavo y el marco detrás. No hay más candado de Susana.
- **Rulo:** frente cubierta de rulos, dos candados. Chapita y rótulos más legibles, costura del visor, "$" de P1g y "0" cortado de P2g/P4d: corregidos.
- **Cierre:** "Sistema de precios a medida: / igual en la caja y en la góndola". **Portada:** el dedo señala el $ 540 entero, la punta despegada, la boca de Gustavo libre.
- **Sonido:** música abajo en cada despegada, `bsb-rasga` debajo de la 2 y la 4, papel del billete a tiempo, sin silencio digital en P5, cartel y "ETIQUETA" con la voz.
- **Aire recortado:** P4b, Q4 (0,8 → 0,5 s), Q1i, fin de Q2b, entradas de P1g, Q3g y Q3r. Las pausas de remate no se tocaron.
- **Medidas:** voz-resto mínimo 14,0 LU (11,4 con máximos del tramo; mediana 23,7); sin voz, máximo -31,2. `check` 0 errores.
- **Mp4 de REVISIÓN:** 15 fps, 788 cuadros, -14,0 LUFS, pico -3,2 dBTP, posterior al último cambio.
- **Pasadas:** 1 (mp4 anterior, cada 0,5 s y 8 cuadros por corte): la "S" de PESOS tapada, la mano de P2s metida en el mostrador, rulos como baldosas, burbuja sobre el marco. 2 (mp4 vigente, cada 0,5 s desde 0,25 y un cuadro por lado de los 29 cortes): sin defectos nuevos.
- **Sin hacer:** B3 (mancha del chaleco en el hombro de Gustavo) y B6 (boca de Susana de perfil).
- **Dudoso:** nadie escuchó las voces · en P4b Susana sigue algo cortada a la izquierda y arriba queda una franja crema · en Q2b hay tablero liso arriba · "¿No tenés más chico?" tapa parte del marco al final · en Q4d el billete sobre el mostrador se ve diminuto.

# Retoque r2 (31-12; mismas voces y mismos tiempos). Manda sobre lo de arriba
- **"Subió." sin clic:** el refuerzo de la S va ahora muestra a muestra (`asetnsamples=n=48`, `partes/procesar.sh`). Control: `python3 partes/iris.py`.
- **La raya del "2" (B9):** no era la tipografía. La arista del poste del visor (caja redondeada, detrás) se colaba por delante; ahora es una caja recta más atrás (`REG`, 02-mundo.js). Además, los "2" dibujados en lienzo llevan un trazo del mismo color que cierra la unión de sus contornos (01-head.js).
- **Q4b (N1, N2, N3, N8):** Susana toma el borde de abajo del billete con el pulgar adelante y el índice atrás; la caja sigue en su lugar y el billete la tapa al subir; cámara más alta (y 1,85, igual en Q4g): el pelo no toca la chapita. Burbuja final de 56 px, a la derecha: no toca el precio del marco.
- **Q4 (N4, N7):** Susana entera, marco arriba, menos pared; arranca de 3/4. **Q4d (N10):** misma corrección; sin exhibidor (vuelve recién en el cierre).
- **N6:** los giros de Gustavo duran 0,28 s. **N9:** todos los rulos con el mismo tono y forma. **B3:** sisas del chaleco más chicas: el pico casi no se ve.
- **Paso del cartel a la parte 2:** la música entra antes; el bache queda en un solo tramo de 50 ms a -51 dB (era -58/-68 durante 0,15 s).
- La llave colgada a la izquierda, 17 cm más arriba: parecía salir de la cabeza de Susana. `fuentes.md`: sin `k-book_place_1`.
- **Sin hacer:** `T.r12` (alarga 0,23 s y bajaría la parte 2 + cierre del 51 %) · B6, boca de Susana de perfil.
- **Portada** rehecha, sin la raya.
- **Render FINAL a 30 fps, el que vale** (posterior al último cambio): h264 1080x1920 + aac, 1577 cuadros, 52,57 s, -14,0 LUFS, pico -3,2 dBTP, normalización lineal; 9 min 27 s de render. `check` 0 errores. Voz-resto mínimo 14,0 LU (mediana 23,2); sin voz, máximo -31,2. Audio alineado con la mezcla (0 ms). Sincronía, por los cuadros: 540 en 19,200 (beat 19,20) · 900 en 35,200 (35,18) · tilde en 31,133 (31,11).
- Mirado cada 0,5 s y 8 cuadros por corte y cambio, las nueve hojas: sin defectos nuevos.
- **Dudoso:** nadie escuchó las voces ("¿Cuál?", "La de arriba.", "Uh.", "Comentá") · el billete en Q4d se ve diminuto · la burbuja final toca el marco de madera, no el precio.
