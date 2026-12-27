# taller-mas-o-menos · notas del constructor (27-12) · wip en reel/taller-mas-o-menos

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 luces · 02 auto y taller (la pared del banco, nueva) · 03 tarjetas · 04 objetos (bomba, hoja 2021, boleta, trapo, billete) · 05 pantallas (`FILAS` y `TOTAL`: los números de la tablet y el celular salen de ahí) ·
06 poses (`TECHO` + `alTecho()` = el gesto) · 07 burbujas, cámaras y PLANOS · 08 render y `globos()`.
**CAM_0** es el encuadre madre (P1, P1m, Q1, Q5); **CAM_1W**, el mismo más cerca (P1w, P1x, Q1w).

## Comandos (desde reels/taller-mas-o-menos)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 partes/ts.py p1+0 q5+1)" s ; ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, duración y la onda; nadie las escuchó). STT: 106 s, 54 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`. Son el mismo archivo en las dos partes: w1, o2, w3, m7, o9, o15.
- **Recortes del plan aplicados:** inserto 1,2 s · sin "Jefe," en la 07 · sin ", Óscar" en la 06 · celular 2,5 s. La 17 "Eso entendí." se quedó (el rótulo igual necesita ese tiempo).
- **Dudosas:** m5-c (dicha en tres palabras separadas, silencios recortados; las otras tomas el STT las oía "Julio 15") · o15-b (venía sin la primera "s": se le puso la "s" final de la misma toma) ·
  w6-b cortada antes de "Óscar" (el corte cae al final de la "s") · m22-d (el STT oye "me aumento") · o24-a ("Comenta", como siempre).

## Duración: 50,9 s
Parte 1 0-22,19 · cartel 22,19-24,43 · parte 2 24,43-47,87 · cierre 47,87-50,9 (3,03). **Parte 2 + cierre 26,5 s = 52 %.**
P1 0 (o2 1,33) · P1w 2,74 (Walter mira) · P1t 4,07 (techo vacío) · P1c 4,69 (desde el techo, "Doce mil.") · P1m 5,68 ("Yo leo quince.") · P1x 7,31 · P2 8,52 (boleta 8,88) · P2m 9,72 · P2o 10,82 · P3 12,47 · P3o 15,17 · P3w 16,49 (pausa 0,5) · P4 18,84 ·
Q1 24,43 · Q1t 25,68 (la tablet) · Q1o 28,18 · Q1w 30,52 · Q2 32,98 (el celular) · Q3 35,48 · Q3o 36,54 · Q4 37,81 · Q4w 41,69 · Q5 42,91 · C 47,87.

## Qué cambió del plan
- **El gesto:** cabeza levantada 34° + pupilas arriba, los tres con el MISMO rumbo (paralelo). Después de "¿Está escrito ahí?" va un plano del techo vacío (0,6 s) y "Doce mil." se dice en un contraplano desde el techo, con los tres mirando a la cámara. "Yo leo quince." vuelve al encuadre madre.
- **P1x** no es un medio de Walter solo: Walter le habla a Óscar y lo señala (sin el nombre, tiene que verse a quién elogia).
- "Son $ 18.300." e "Y… $ 18.300." van en cifras en la burbuja (la voz dice el número).
- **P3o / P3w:** contraplanos, no perfiles. · **P4:** dos rótulos apilados (con el "$ 100" en el segundo, 0,4 s después).
- **Q1t:** la tablet se ve en la mano (pulgar en el marco), sin atril; el atril aparece recién en Q3o, con la fila de la bomba sola y grande.
- **Q5:** Óscar, además de mirar el techo, se lleva la mano a la cabeza, cejas de apuro: incómodo, no tacaño.
- El pie de la tablet y el "Aprobado 9:02" (el tilde va en un círculo) como en el guion.

## Mezcla
-14,1 LUFS, pico -3,1. Voz-resto mínimo 16,2 LU (mediana 27,3). Sin voz, máximo -31,6. Voces entre -11,2 y -14,4 momentáneos. La música se corta en el techo vacío, en las pausas de P3w y Q5 y en P4.

## Pasadas propias
- Armado: precios encima de los nombres en tablet y celular, boleta tapando el "$ 5.600", perfiles de espaldas en P3o y P3w, rótulos sobre el billete, tablet y personajes cortados en P4 y Q3o, manos sobre el "100" y el total.
- Pasada 1 (cada 0,5 s desde 0): narices pegadas a la cara de Maxi en el encuadre madre, colas de burbuja sobre los ojos, chip pegado al cartel del rubro, atril en Q1t, palmas cortadas por el borde, "Comentá" y la línea final fuera de la zona segura.
- Pasada 2 (cada 0,5 s desde 0,25 y un cuadro antes y después de cada corte): "$ 18.300" aparecía durante el "Y…"; Óscar cortado en el contraplano desde el techo.

## Portada
`LIMPIO=1 VER=cam:-0.06,1.2,1.12,-0.06,0.88,-2.6,46 SINAUDIO=1 node gen.mjs && ./snap.sh 6.28 portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la raíz
`flock /tmp/hyperframes.lock node herramientas/portada.mjs taller-mas-o-menos` (pide el mp4 final).

## Render de revisión (15 fps)
real	4m36.407s, 764 cuadros, 50,9 s, -13,9 LUFS, pico -3,0 dBTP, normalización lineal; sin voz, máximo -31,4. Mirado a 2 cuadros por segundo después del render. check: 0 errores. El que se entrega va a 30: `bash paso10.sh`.

## Dudoso
- Nadie escuchó las voces: m5, o15 (la "s" injertada), w6 (cortada) y m22 son las que hay que oír primero.
- "Leés mejor vos." sin el nombre: se entiende por el gesto hacia Óscar. Devolver ", Óscar" cuesta 0,45 s (hay 0,1 s de margen contra el tope de 51).
- El tercio de arriba del encuadre madre es techo a propósito (es el chiste), pero se ve cinco veces.
- El cierre dura 3,03 s y la línea final 2,0.

## Corrección r1 (arte, sonido y guion + decisiones del coordinador). Mandan estos tiempos y elecciones sobre lo de arriba
**51,5 s** · parte 1 0-22,9 · cartel 22,9-25,14 · parte 2 25,14-48,28 · cierre 3,22 · parte 2 + cierre 26,36 s = 51 %. P1w 2,74 · P1t 4,07 · P1c 4,69 · P1m 5,68 · P1x 6,87 · P2 8,42 (boleta 8,68) · P2m 9,82 · P2o 10,92 · P3 12,57 · P3o 15,27 · P3w 16,59 · P4 18,94 (rótulo 2: 19,71) ·
Q1 25,14 · Q1t 26,39 · Q1o 28,79 · Q1w 31,13 · Q2 33,59 (abre 34,21 · aprueba 35,31) · Q3 36,09 · Q3o 37,15 · Q4 38,37 (rótulo 41,47) · Q4w 42,25 · Q5 43,32 · C 48,28.
- **Voces (sin STT):** m5 = 05-b entera (curva de tono con `partes/f0.py`: sube 191-226 y cae a 91, una sola frase; la d tiene tres acentos parejos) · w6 = 06-b entera ("Leés mejor vos, Óscar.", 1,06) · o24 a 1,15. Todas con fundido de entrada de 7 ms y
  `partes/desclic.py` (interpola las muestras sueltas de silenceremove en la cola).
- **Música:** `DUCK_VOZ` 0,6 → 0,1 (se oye bajo la voz) y nada de calle ni aire alto en las tres pausas: `python3 partes/pausas.py` da -33/-37 dB antes y -48/-58 después. Voz-resto mínimo 8,3 LU; sin voz, máximo -31,5.
- **Arte:** Óscar con la mano en la nuca (Q5), manga y antebrazo en la mano de la tablet, Q3o sin travelling, celular arriba del rótulo en Q4, cartel del rubro y chips desde y 285 (sin chip de hora hasta 1,5 s: no entraba con la burbuja), contraplano desde el techo con "Doce mil." arriba y cola larga,
  burbuja puesta en el cuadro 0, faros con aro, nuca redondeada (`nucaSuave`), corbata unida (`corbataAlta`), cachetes de Walter más abajo y sin ojeras, P4 corrido, burbuja del cartel verde movida.
- **Guion:** la hoja de 2021 aparece recién en el inserto (y no está en la portada ni en P3o, donde quedaba cortada) · P4 en dos tiempos: "Cobró lo que dijo: $ 12.000" (0,75 s) y después la cuenta completa · Q2 abre con el aviso "Mecánica Óscar te mandó un presupuesto" · "El presupuesto detallado, en el momento" · boleta 1,1 s · descripción: quién carga los precios.
- **No hecho:** arte B6 (el carrito en P2o: solo asomaba una esquina en el borde y parecía un resto).
- **Dos pasadas propias** (cada 0,5 s desde 0 y desde 0,25, y un cuadro antes y después de cada corte): la primera mano en la cabeza seguía rozando el ojo (se probaron cuatro posiciones, quedó detrás de la nuca), la línea final no entraba en su recuadro, dos muescas en el celular al abrir el aviso, el cuadro 0 seguía sin burbuja.
- **Render a 30 fps:** 9 min 52 s, 1545 cuadros, 51,5 s, -13,9 LUFS, pico -3,0 dBTP, lineal; sin voz, máximo -31,4. Mirado: 8 cuadros seguidos en 28 cortes y cambios (hojas en renders/cut/) y 2 por segundo el resto. check: 0 errores. El render es posterior al último cambio.

## Retoque r2 (mismas voces, misma duración: 51,5 s; lo único que se movió es rot2, 19,71 → 19,96)
- **Arte:** Q5 sin la mano en la nuca: brazos abajo y hombros encogidos (`pr.encoge`), cejas de apuro mirando el techo · celular de Walter sin atravesar el puño (y sin los pliegues de los dedos, que asomaban como garras) · aro del faro separado del cuerpo · burbuja "Justos." más abajo, sin tocar el chip ·
  tilde de MECÁNICOS dentro de su recuadro · hoja de 2021 solo en P2 (inserto, Maxi y Óscar) · "Cobró lo que dijo: $ 12.000" dura 1,0 s (la cuenta entra 0,21 s después de que arranca "Cien pesos.").
- **Sonido:** tics de la mirada 5 dB más abajo · `partes/entrada.py`: fundido de 7 ms desde la primera muestra con sonido (w10 traía 5 ms de cero) · aire hasta T.p4.
- guion.txt y plan.md al día con la pantalla.
- **Render final (30 fps):** 7 min 27 s, 1545 cuadros, -13,9 LUFS, pico -3,1 dBTP, lineal; sin voz, máximo -31,4; voz-resto mínimo 8,3 LU. check: 0 errores. Mirado con `python3 cortes-mp4.py` (8 cuadros seguidos en 28 cortes y cambios) y 2 por segundo el resto: sin defectos.
