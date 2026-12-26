# taller-hoy-paso · notas del constructor (26-12) · wip en reel/taller-hoy-paso

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh`
(nunca tocar assets/tres.js): 01 luces · 02 auto y taller (portón angosto: `PORTON`) · 03 tarjetas · 04 lo nuevo (`CARW` = el lugar del auto, `MUEBLE` con mate, planta chica / enorme,
campera y telaraña, `ponerMueble(n)`; llave, bolsa de pan, paraguas, lluvia) · 05 pantallas · 06 poses (`caminata()` = Walter pasando; `RUTA`) · 07 burbujas, cámaras y PLANOS · 08 render y `globos()`.
**CAM_0** es el encuadre del cuadro 0: lo usan P1, P2, P3, Q1, Q1w, Q1p, Q3, Q4, Q4b y Q5p. Mover CAM_0, CARW u OSC_0 los mueve a todos.

## Comandos (desde reels/taller-hoy-paso)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 partes/ts.py p1+0 q5w+1)" s ; ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, duración y la onda; nadie las escuchó). STT: 90 s, 46 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`. "¡Hoy paso!" (w2, cuatro veces), "Y pasó." (m3, dos) y "No lo apures. Es prolijo." (w9, dos) son el mismo archivo.
- **Dudosas:** o5 (el STT oye "pase wolter") · g4-d ("me lo miras", sin acento) · o19-a (oye "comentar": el acento va al final) · m3-a ("y paso"; no se puede saber por STT si se oye pasó).
- El STT redondeó los tiempos de o19: RETIRO se corrigió a mano con la onda (`partes/rec/pal-19-oscar-a.json`).

## Duración: 54,5 s (el plan estimaba 51)
Parte 1 0-21,88 · cartel 21,88-24,48 · parte 2 24,48-51,35 · cierre 51,35-54,5 (3,15). **Parte 2 + cierre 30,0 s = 55 %.**
P1 0 ("¡Hoy paso!" 1,83) · P1m 3,07 ("Y pasó.") · P2 4,19 · P3 6,25 · P4 10,59 (plata 10,8) · P5 12,79 · P5g 16,58 · P5o 18,41 (pausa 0,8 sin música) · P5w 19,21 · P5f 21,30 · Q1 24,48 · Q1t 25,02 (cierra 25,52) ·
Q1w 26,52 · Q1c 27,64 (celular 3,5: paga 28,62, elige 29,64, listo 30,24) · Q1p 31,14 · Q2m 32,18 · Q2 34,50 (Sergio pasa a Mañana 9:00 a 35,86) · Q3 37,00 · Q3m 39,67 · Q4 40,83 · Q4b 41,49 · Q5 42,69 · Q5w 44,14 · Q5o 46,69 · Q5p 48,07 · Q5h 49,74 (pausa 0,7) · C 51,35.

## Qué cambió del plan
- **P1:** Walter cruza la calle derecho hacia el taller, como si viniera a buscar el auto, y al llegar a la vereda dobla y sigue de largo por el portón. "Y pasó." va en un plano de los dos con la vereda vacía atrás.
- La planta va en su cajón **arriba del capó** (chica en noviembre, enorme en diciembre): al lado del faro quedaba fuera del encuadre fijo. La campera recién se ve en P4 y P5.
- P3 llueve (para que el paraguas tenga motivo). La telaraña va del capó al parante, no a la pared.
- P5 se ve desde la calle hacia adentro, con Óscar y el auto en el medio; el "¿¡Dos meses, Óscar!?" es al revés, con Graciela de frente.
- Q2: "¿Y si no viene?" / "Le escribe." va antes del panel, con los dos en cámara; el panel lo contesta después, sin voces encima.
- "Pagado" sin tilde al lado en el panel (está el tilde de la hora). El celular cierra con "Te esperamos hoy 17:30 · Pagado $ 14.800".
- Q3m: Walter está entre los dos cuando Maxi dice "Y pasó.". · Q4: el lugar está pintado en el piso y Óscar lo mira.
- **Q5p:** "¡Mañana paso!" es el encuadre del cuadro 0, con Graciela saludando igual que Walter y su auto en el lugar.

## Mezcla
Voz-resto mínimo 12,0 LU (mediana 26,1). Sin voz, máximo -31,6. Voces entre -11,0 y -12,4 LUFS momentáneos.

## Pasadas propias
- Armado: caras cortadas por los bordes, Walter tapado por el auto en Q3 y Q1w, la tablet hundida en el capó, brazos y pies de Walter atravesando la puerta, textos del panel fuera de su recuadro.
- Pasada 1 (cada 0,5 s desde 0): la llave tapaba la cara de Walter al pasar, la burbuja tapaba la llave, la planta y la campera no se veían, el rótulo de plata sobre la planta, la tilde de "Óscar" contra el recuadro.
- Pasada 2 (cada 0,5 s desde 0,25 y un cuadro antes y después de cada corte): una hoja asomando arriba en P5g, cola de burbuja apuntando afuera de cuadro, Walter tapado por Graciela en P3,
  Graciela que salía por la izquierda y aparecía en el centro (Q5p a Q5h).
- check: 0 errores.

## Portada
`LIMPIO=1 VER=cam:1.55,1.75,-0.35,1.6,0.98,-5.0,43 SINAUDIO=1 node gen.mjs && ./snap.sh 2.12 portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la raíz
`flock /tmp/hyperframes.lock node herramientas/portada.mjs taller-hoy-paso` (pide el mp4 final).

## Dudoso
- 54,5 s. Para bajar: "Mañana está, Graciela." (1,4 s) o el lugar vacío de Q4 (0,66).
- Q5w: Walter asoma la cabeza por la ventanilla sin brazos (atravesaban la puerta). · El capó blanco ocupa el tercio de abajo del cuadro 0.

## Render de revisión (15 fps)
4 min 19 s, 818 cuadros, 54,5 s, -14,0 LUFS, pico -2,5 dBTP. Mirado entero a 1,9 cuadros por segundo: sin defectos graves. El que se entrega va a 30: `bash paso10.sh`.

## Corrección r1 (las tres revisiones + decisiones del coordinador). Los tiempos, encuadres y portada de arriba son los de la r1; mandan estos
**52,9 s** · parte 1 0-22,16 · cartel 22,16-24,76 · parte 2 24,76-49,88 · cierre 3,05 · parte 2 + cierre 53 %. w2 1.83 · p1m 2.93 · m3 3.39 · p2 4.21 · p3 6.11 · p4 10.77 · rot 10.93 · rot2 11.38 · p5 12.92 · p5g 16.71 · p5o 18.54 · p5w 19.34 · p5f 21.58 · q1 24.76 · q1t 25.16 · q1w 26.56 · q1c 27.64 · paga 28.4 · hora 29.26 · listo 29.74 · q1p 31.26 · q2m 32.24 · q2 34.49 · rec 35.49 · q3 36.74 · dobla 37.34 · q3m 39.24 · q4 40.4 · q4b 41.02 · q5 42.37 · q5w 43.82 · q5p 46.44 · q5h 48.11 · c 49.88 · cierre 51.11
- **Encuadre madre (CAM_0):** cámara más cerca, auto corrido hacia la cámara (CARW), cuerpos casi enteros, capó abajo en diagonal (en el borde derecho llega a ~20 %). Una cubierta colgada: se ve que es un taller.
- **Walter pasa de largo:** siempre sale por la DERECHA (Óscar está a la izquierda); en P1, vereda vacía ~0,25 s; en P1m Óscar y Maxi lo siguen con la cabeza antes de "Y pasó.". En P3 pasa por delante de Graciela con el paraguas,
  ella no entiende: palmas arriba, mira a Óscar. "¡Hoy paso!" se apaga cuando él salió de cuadro.
- **Q5w:** torso, hombros y antebrazo apoyado (`ponerAsomado`: lo que queda bajo la ventanilla se recorta con un plano). Sin cinturón: lo tapa el brazo y la cinta se leía como un parche.
- Sin "Mañana está, Graciela.". **Q4** con cámara propia (CAM_Q4): el lugar pintado, Óscar y Graciela al lado, el auto entra de trompa con la patente. Rótulo 1,9 s; "sin cobrar" 1,5; "Te esperamos" 1,5.
- Textos pedidos, "de retiro" en navy, globito "Mensaje del taller", un solo mate a la vista en P5, tablets 15 % más cerca, rojo más claro.
- **Bocas de perfil:** arreglado en assets/personajes.js (de esta carpeta): se hundía el centro. Cierre desde la calle, Óscar con hombros y cuerpo.
- **Voz (sin STT):** "Es prolijo." de la toma a pegado a la b; "s" de 08-d en el hueco de "Óscar" (g4, g14); "¿A qué hora?" a 0,92; o19 a 1,14.
- **Sonido:** paso10 con LRA=30 (la mezcla mide ~20,3 y con 20 seguía dinámico): ahora dice linear. Golpes en los dos rótulos de plata, motor de Walter, llaves, paso al doblar.
- **Portada:** `LIMPIO=1 VER=cam:1.72,1.7,-0.1,1.72,0.88,-5.0,37` en w2+0.42 (con LIMPIO la llave va en alto).
- Render de revisión (15 fps): 3 min 58 s; después se cambió solo el audio (tres efectos bajados menos de 1 dB). Mirado cada 0,5 s y un cuadro antes y después de cada corte. check: 0 errores.
- **No hecho:** cinturón · chip de diciembre sobre la planta · mostrar la segunda mitad de "¿y el mío?" y "¿me lo mirás?" recién con la voz · en P3 la cara de Walter se ve entera ~0,3 s.

## Corrección r2 (medias y bajas baratas; sin tocar voces). Mandan estos tiempos
**53,17 s** · parte 1 0-22,58 · cartel 22,58-25,18 · parte 2 25,18-50,1 · cierre 3,07 · parte 2 + cierre 53 %. p1m 2.93 · p2 4.21 · p3 6.11 · p4 10.77 · rot 10.93 · rot2 11.38 · p5 13.34 · p5g 17.13 · p5o 18.96 · p5w 19.76 · p5f 22 · q1 25.18 · q1t 25.58 · q1w 26.98 · q1c 28.06 · listo 30.08 · q1p 31.48 · q2m 32.46 · q2 34.71 · q3 36.96 · q3m 39.46 · q4 40.62 · q4b 41.24 · q5 42.59 · q5w 44.04 · q5p 46.66 · q5h 48.33 · c 50.1 · cierre 51.33
- Graciela sin patillas (en perfil asomaba la varilla), girada hacia la cámara en P5w y sin tocar a Óscar en P3. Walter (Q1p) y ella (Q5p) saludan con la mano de adelante.
- **Q5p → Q5h:** frena en el medio del portón, así el corte no salta. · P4 0,42 s más larga (plata 2,4 s, "sin cobrar" 2,0), sacado del celular (listo 1,4).
- "Es prolijo." crece hacia arriba en Q5w; cartel del rubro y burbuja con aire; cubierta más chica y arriba, sin chips ni burbujas encima; planta debajo del chip; P5g arranca de tres cuartos; Walter sale entero en Q1p.
- g4 y g14 en dos tiempos; sin la tela; línea final 0,25 s antes; Óscar con las manos atrás en el cierre; descripción.
- **Portada:** `LIMPIO=1 VER=cam:1.72,1.7,0.1,1.72,0.7,-5.0,38` en w2+0.42; escala_grande 1.55; punta de la llave clara.
- **Render final (30 fps):** 8 min 56 s, 1595 cuadros, -14,0 LUFS, pico -3,2 dBTP, sin voz máximo -31,2 en la mezcla, voz ≥ 7,6 LU. Después del render se cambió solo el audio (el paso de 37,6 s). check: 0 errores.
  Mirado: 5 cuadros seguidos en cada corte y 2 por segundo el resto.
- No hecho: cinturón · Graciela no va al volante del auto que entra (está parada al lado) · la planta tapa el pecho de Óscar en noviembre.

## Retoque r3 (sin tocar tiempos ni voces)
- **Q4:** el auto de Graciela arranca fuera de cuadro y dobla al lugar en un solo movimiento (`entraG` en 08); en línea recta atravesaba la pared. Se ocultó la pila de cubiertas por donde pasa.
- **Q5w:** la barra que flotaba detrás del auto de Walter era el labio del portón trasero: oculto.
- **P3:** la palma de Walter más arriba: no roza la nariz de Óscar. Al salir todavía le cruza el brazo a Graciela unos cuadros (pasa por delante).
- **Portada:** interlineado 1.06, el "¡" separado de la "P".
- **Render final** (30 fps): 8 min 7 s, 1595 cuadros, -14,0 LUFS, pico -3,2 dBTP; sin voz, máximo -31,1 (medido en el render anterior, con la misma mezcla). check: 0 errores. Mirado cuadro por cuadro 9,30-10,07, 40,60-41,77 y 46,33-46,70, y 5 cuadros en cada corte.
