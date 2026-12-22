# dist-un-paquete · notas del constructor (22-12) · sin commit

Forma de dist-devoluciones + infraestructura de taller-el-rayon. Todo sale de `node gen.mjs` (assets/tiempos3d.js,
compositions/*.html, index.html, assets/audio/mezcla.wav). La escena 3D se ARMA con `./mk.sh`, que concatena
`partes/tmp/t-*.js` en `assets/tres.js` (editar las partes):
- `t-cab` imports · `t-head` utilidades, oficina a nivel del depósito, depósito con el portón (DOCK), calle y SÚPER HÉCTOR
  (de dist-vacaciones, el cartel bajado al frente del toldo) · `t-mundo` persiana navy, AFUERA, tallarines, moñitas, fardo
  (cerrado y abierto), pallet de Sergio, bolsa de los mandados, atril · `t-luces` · `t-pers` personajes (Chela: ondas, lentes
  redondos crema con filo navy, líneas de la sonrisa) · `t-tarj` globos, rótulos · `t-ui` · `t-pant` celulares y monitor ·
  `t-cam` · `t-escena` textos, PLANOS, poses · `t-render`.
- Chela: `ELENCO.chela` en assets/personajes.js (pelo blanco en rodete, saco celeste con botones crema, pollera navy).

## Comandos (desde reels/dist-un-paquete)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (medidas.tsv)
bash partes/procesar.sh          # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs           # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 / VER=cam:… portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./pv.sh "t1,t2" nombre           # solo 3D, rápido (~1 s por cuadro) · ./snap.sh "t1,t2" nombre && ./hojas.sh renders/snap/nombre
./snap.sh "$(python3 cortes.py)" cortes   # un cuadro antes y uno después de cada corte
./full.sh renders/snap/nombre 0 3 5       # mosaico grande de esos cuadros
FPS=15 bash paso10.sh            # r1 a 15 fps; por defecto 30
```
Portada: `LIMPIO=1 VER=cam:… SINAUDIO=1 node gen.mjs && ./snap.sh 20.0 portada` → portada-src/fondo-limpio-20.0.png, después
`SINAUDIO=1 node gen.mjs` y desde la raíz `node herramientas/portada.mjs dist-un-paquete` (los dos con candado).

## Voces (elegidas por STT, duración y tono medido; nadie las escuchó)
Chela = **Vindemiatrix**: la prueba de 01 con Sulafat salió MÁS aguda (254 Hz de media contra 229) y las dos agregaban "un
paquete claro"; queda Vindemiatrix, un 4 % más grave (asetrate 0,96, tempo compensado) en todas sus líneas.
c1 01-a ×1,2 · r2 02-b ×1,15 · c3 03-a ×1,16 · r4 04-a ×1,13 · c5 05-a · n6 06-c ×1,09 · r7 07-b ×1,14 · n8 08-b ×1,06 (la a
no dice "Nada") · c9 09-a · c10 10-a ×1,12 · n12 12-b ×1,22 · s13 13-b ×1,05 · r14 14-c · h15 15-a ×1,13 · r16 16-c · r17 17-b
×1,14 · cartel: narrador de abren-hoy-completo ×1,25. 06, 14 y 16 llevaron tomas c y d (las a/b se oían mal).
Dudosas: r14 (STT "aquí lo diga otra vez"), c10 ("monitas", el STT no pone la ñ).

## Duración y planos (r1): 52,67 s
Parte 1 0-23,27 · cartel 23,27-25,14 (1,87) · parte 2 25,14-49,45 · cierre 49,45-52,67 (3,22 s; línea chica los últimos 1,7).
**Parte 2 + cierre 27,53 s = 52,3 %** (55,8 % con el cartel). Pausas: antes de "Nada." 0,6 s con la música cortada en seco · Chela
a la vista ≥ 0,4 s antes de "¿Y mi paquete?" · antes de "Que lo diga otra vez." 0,52 s · antes de "De nada." 0,42 s.
Planos (s): ver T en assets/tiempos3d.js y PLANOS en partes/tmp/t-escena.js. P1 0 · P2 6,39 · P2c 8,0 · P2i 9,3 · P3 10,6 · P3r
12,4 · P3d 14,2 · P3n 14,7 · P3i 16,7 · P4 17,8 · P4b 19,7 · P4i 20,1 · P4c 20,7 · P4r 22,75 · Q1 25,1 · Q1i 27,5 · Q1c 29,3 · Q1j
30,5 · Q1s 32,0 · Q2i 32,4 · Q2f 34,2 · Q2d 35,3 · Q2r 39,8 · Q3 42,1 · Q4i 43,9 · Q4 44,4 · Q4h 45,5 · Q4r 47,2 · Q4s 48,5 · C 49,45.

## Qué cambió del plan (ninguna línea hablada cambió)
- Lista de P2i: las filas de arriba y de abajo de Sergio son de Chela ("¿Y medio paquete?" 10:06 y "Audio 0:02"), más Marta con el
  aceite (sale "¿Una harina?"); Sergio lleva borde rojo y "● sin leer". En P3i el encabezado dice "nadie le contestó".
- "Soy mayor." de la parte 2 suena sobre el celular (la respuesta del agente sigue a la vista) y "Tengo setenta y cuatro." es
  Chela a pantalla completa. Rótulo "Contestado en el momento" arriba del celular.
- "Va el catálogo. Te llama Nico." (tilde dibujada) en vez de "Catálogo ✓ · Te llama Nico.": entra a 50 px.
- Plano nuevo Q4i (0,5 s): inserto de las moñitas en la mano de Chela, el mismo encuadre que el de los tallarines.
- El cartel SÚPER HÉCTOR va al frente del toldo (arriba quedaba fuera de cuadro).
- "10:20." está en el inserto y en el plano a dos. El monitor vive en un mueble a la izquierda (el escritorio queda libre).
- Los insertos de celular no muestran a nadie atrás (quedaban caras cortadas en el borde).

## Mezcla
-14,0 LUFS, pico real -2,8 dBTP (mp4). medir.py: mínimo voz-resto 16,8 LU, mediana 24,3. medir-sfx sobre el mp4: máximo sin voz
-32,8. Nudillos CC0 nuevos (fuentes.md). STT gastado: 108 s (37 tomas medidas una sola vez).

## Pasadas propias
- Armado con pv.sh: encuadres de casi todos los planos, el mate tapado por el termo, manos de los insertos rehechas, moñitas que
  parecían astillas (ahora moños con pellizco), Nico cortado, el vertido del termo.
- Pasada 1 (snapshots cada 0,5 s desde 0,25): el chip tapaba un ojo de Chela, DISTRIBUIDORAS cortado, el reloj marcaba 12:00
  (ahora 10:02 / 11:30 / 10:05 / 10:20), chip sobre SÚPER HÉCTOR, la tarjeta final pisada por la línea chica, rótulo de Héctor
  tapando la bolsa, burbuja sobre el rodete.
- Pasada 2 (cada 0,5 s desde 0 hasta 25 s, un cuadro antes y después de cada corte, y el mp4 a 3 fps desde 25 s): dos burbujas
  encimadas un cuadro en 38,45, Chela salía antes de tiempo de Q1s, el paquete tapaba el mentón de Rubén en P4b, rodilla
  atravesando la pollera.
- check: 0 errores. Render r1 (15 fps): 7 min 51 s.

## Dudoso
- Voces sin oído humano (r14 "que lo diga", c10 "moñitas", c1 ×1,2 un poco rápida).
- 17,8-18,3: Nico acompaña la persiana con las manos, no la agarra; sale por el borde izquierdo mientras sube.
- La respuesta larga del agente en Q1i (~27,7-29,3) se lee justo: 19 palabras en 1,6 s.
- Q1 sin Nico (está solo Rubén, a propósito: nadie atiende el teléfono).

## Corrección r1 (revision-arte-r1, revision-sonido-r1, revision-guion-r1)
**52,5 s** · parte 1 0-23,13 · cartel 23,13-25,17 (2,04) · parte 2 25,17-49,32 · cierre 49,32-52,5 (3,18) · **parte 2 + cierre 27,33 s = 52,1 %**.
- **Altas:** A1 el piso del depósito termina donde empieza el de la oficina (verificado con 20 cuadros seguidos) · A2 el celular de
  Chela en la parte 1 no dice "Agente de IA" · A3 lentes adelante de la nariz, aros completos, puente apoyado, nariz más chica ·
  A4 el celular de Héctor con la tapa a la vista, la mano por fuera · A5 el iris abre con la cara entera de Chela.
- **Chela:** al hablar el labio rodea la boca (`labioContorno` en personajes.js, para los cuatro), sin pestañas de bloque ni
  palitos; el borde del pelo cerrado con dos filas de ondas (mirada de frente, 3/4 y perfil); bolsa abierta, asas en el puño.
- **M17 (P2i):** el celular recostado contra el termo, al lado del mate, vibra; Rubén y Nico se miran entre ellos.
- **M6 / M14:** plano nuevo Q2s: el celular en altavoz en primer término, ondas, la burbuja sale de ahí ("Sergio, por altavoz");
  Rubén escucha atrás. Planos a dos más cerca; en P2, la chapa DISTRIBUIDORA RUBÉN en el frente del escritorio.
- **M8:** la persiana sube en dos tiempos (zapatos y bolsa, pausa, todo) con las manos de Nico delante; P4x, corte a Chela.
- **M5** moñitas nuevas (moño ondulado con pellizco, dentro del film, 0,56 s) · M9 el atril muestra "Agente de IA escuchando" ·
  M10 14 palabras solas 1,36 s · M11 chat de Sergio 2,58 s, el último 1,02 s · M12 "más tarde…" completo ~0,65 s · M13 cartel con aire ·
  M15 monitor vertical · M16 chips en y ≥ 285 sin pisar el pelo · M7 cola entera.
- **Guion:** "¡Sí! ¿Cómo te llamás y qué llevás?" · "Sin contestar" fijo en 23 · "Súper Héctor pide más moñitas ✓" · "Para vos,
  Rubén → el banco" · resaltado "setenta y cuatro".
- **Voz:** 12-nico cortada en el silencio de 2,95 s ("…arroz y aceite."), ×1,12. El resto, las mismas tomas. STT sin gasto nuevo.
- **Sonido:** nudillos y persiana ~6 dB más fuertes con la cama abajo; narrador 0,04 s después del corte; cara de Rubén 0,86 s;
  h15 +2,2, n6 y r4 +2, c5b y r16 -1; chorrito del termo (bsb-canilla, CC0); sin sorbos; la música vuelve al TERMINAR los remates.
- Recortes: Q1s fuera, aires de P1/P2/P3/P4.
- **Sin corregir:** B1 en parte (manos de los insertos rehechas en r1, los dedos siguen siendo cápsulas) · B2 en parte (la mano va detrás del
  celular, sin pulgar adelante) · B10 el modelo no tiene mano abierta: el saludo sigue siendo un puño, ella avanza hacia cámara ·
  B12 los zapatos de Rubén se ven debajo de la línea final · B9 el mate sigue medio tapado por el fardo en P1.
- Pasadas: q1 y q2 (cada 0,5 s desde 0,1 y 0,35, reel entero) y ct (un cuadro antes y después de cada corte). check 0 errores.
- Render r2 (30 fps): 14 min 45 s (sin esperar el candado). -14,0 LUFS, pico -2,7 dBTP.

## Pulido final (sobre las revisiones r2)
Sin cambio de tiempos (52,5 s, 52,1 %).
- Persiana: `bsb-cortina` en dos trozos (17,51 desde 0,65 · 17,78 desde 1,0): suena con el movimiento; tope +2.
- Celular de Rubén con funda crema (el mismo en P1, P2, P2i, P3i y el atril) y 10 cm más arriba en P1/P2.
- Despedida (Q4s): Chela 15 cm a la izquierda, la mano siempre fuera de la cara; Héctor con el brazo abajo (se ríe, no saluda).
- `vibra` a -42 en 9,17. fuentes.md: el agente pide nombre y qué lleva.
- Render final 30 fps: 13m50.355s, -14,0 LUFS, pico -2,4 dBTP.
