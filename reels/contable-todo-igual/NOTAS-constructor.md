# contable-todo-igual · notas del constructor (26-12) · wip en reel/contable-todo-igual

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh`
(nunca tocar assets/tres.js): 01 luces · 02 estudio y panadería (`PTA` la puerta, `PERCHA` los delantales, `FRENTE` la puerta de calle de Q4r) · 03 tarjetas · 04 sobres, recibos, celulares ·
05 mensaje, lista, enviado, panel · 06 elenco, dónde está cada uno y poses · 07 burbujas, cámaras y PLANOS · 08 render y `globos()`.
**Encuadres que se repiten:** CAM_E (P2, P3, Q3) · CAM_B (P1b, Q1, Q1t, Q1a, Q4p) · CAM_5 (P5, Q4, Q4n) · CAM_5M / CAM_5R (Marcelo; los dos recibos).

## Comandos (desde reels/contable-todo-igual)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 partes/ts.py p1+0 q3+1)" s ; ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, duración y la onda; nadie las escuchó). STT: 94 s, 40 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`. "Todo igual." (m2) es el mismo archivo en P1 y Q1.
- **"Adri, una pavada:"** es el mismo audio en P2 y Q3: el arranque de la 14-a, pegado a "Nadia faltó una semana." de la 03-b. El empalme cae en silencio total (1,46 a 1,60 s) y los niveles a los dos lados difieren ~1 dB; que no se note se vio en la onda, no de oído.
- **Dudosas:** m2 (la 02-d; en las cuatro tomas el STT se come "Todo": oyó "Tú igual" en la elegida, "igual" en las otras; la energía está) · a18 (oye "Comenta"; el acento va al final) · m7 (oye "septiembre", puede ser normalización) · l13 "Voy." muy corta (0,37 s).

## Duración: 52,73 s (el plan estimaba 49,9; objetivo 49-51, tope 53)
Parte 1 0-23,08 · cartel 23,08-25,28 · parte 2 25,28-49,67 · cierre 3,06. **Parte 2 + cierre 27,45 s = 52 %.**
P1 0 · P1b 2,38 · P2 3,64 · P3 7,31 · P4 9,90 (rótulos 9,96 y 10,08; los dos en pantalla 2,24 s, entrada de 0,18 incluida) · P5a 12,32 · P5 13,18 · P5i 14,64 · P5m 15,54 · P5x 17,17 · P5p 18,91 (pausa 0,7 sin música; "Y sí." 19,61; los dos recibos quietos desde ~20,6) · P5f 22,46 ·
Q1 25,28 · Q1m 25,90 · Q1t 27,32 · Q1n 28,46 · Q1a 29,18 · Q1c 30,17 (toques 30,59 a 33,36; confirmar 33,78) · Q2 34,94 · Q2p 36,70 · Q3 39,05 (sale 41,59) · Q4 43,01 · Q4r 44,34 · Q4p 45,94 · Q4i 46,79 · Q4n 47,41 · C 49,67.

## Qué cambió del plan
- **Sin "Ocho."** (primer recorte del plan); las 8 horas se leen en la lista.
- P5a: Brian recibe su recibo en un plano propio, después corte a Adriana. El "¿Rodrigo?" va sobre el inserto del recibo. No hay un plano del cajón: Marcelo baja la mano detrás del mostrador (se oye) y sube con el de Octubre.
- Q1: el mensaje va a pantalla llena, con la cabecera "Mensaje de WhatsApp" (solo texto, sin logo) y toca [Abrir la lista]; "Todo igual." lo dice con el celular en la mano; después la lista con "Nadia" abierta (0,72 s) y "Ah, no.".
- "Voy." suena sobre el panel. El celular de Marcelo muestra la llamada en P1.
- Lucas con campera celeste (Marcelo ya va de verde). `assets/personajes.js`: el de taller-hoy-paso más `sinCejas` y `sinPestanasTrazos` de contable-honorarios.

## Mezcla
Voz-resto mínimo 6,3 LU (mediana 26,6). Sin voz, máximo -30,9 (los golpes de P4). Voces entre -11,3 y -13,4 LUFS momentáneos.

## Pasadas propias
- Armado: caras cortadas por los costados, manos tapando nombres y meses, Octubre fuera de cuadro, la silla tapando el sobre, 11:00 en el celular a las 16:00.
- Pasada 1 (cada 0,5 s): el cartel verde llegaba a los bordes, filas de la lista en blanco al abrirse, un zapato de Lucas flotando en el pasillo, las camperas cruzadas con la camisa, el peto de Brian atravesado.
- Pasada 2 (un cuadro antes y después de cada corte): la mano sobre la F de FINAL, la mano de Adriana en el mostrador (P5x), el ruedo suelto de su campera.
- check: 0 errores.

## Portada
`LIMPIO=1 VER=cam:40.2,1.6,4.95,40.2,0.9,0.4,38 SINAUDIO=1 node gen.mjs && ./snap.sh "$(python3 partes/ts.py p5+1.1)" portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la raíz
`flock /tmp/hyperframes.lock node herramientas/portada.mjs contable-todo-igual` (pide el mp4 final).

## Render de revisión (15 fps)
4 min 8 s, 792 cuadros, 52,8 s, -14,0 LUFS (loudnorm lineal), pico -3,1 dBTP. Mirado entero a 2,5 cuadros por segundo: sin defectos graves. El que se entrega va a 30: `bash paso10.sh`.

## Flojo
- 52,7 s. Para bajar: "Voy." y 0,3 s de Q2p, o 0,3 s de la cola de Q3.
- Planos de a dos en la panadería (P5a, P5, Q4, Q4n): caras de ~380 px, con azulejo arriba y mostrador abajo; Adriana y Brian rozan el borde derecho.
- En P4, el sobre FINAL FINAL queda tapado abajo por el rótulo (se lee entero el texto).
- El toque de Tito y Luján es una ráfaga: dura 0,3 s cada uno.

## Corrección r1 (las tres revisiones + decisiones del coordinador). Los tiempos, voces, encuadres y mezcla de arriba son los de la primera entrega; mandan estos
**52,9 s** · parte 1 0-23,19 · cartel 23,19-25,39 · parte 2 25,39-49,92 · cierre 2,98 · parte 2 + cierre 27,51 s (52 %). p1b 2.38 · m2 2.7 · p2 3.79 · p3 7.4 · p4 9.93 · rot 9.99 · rot2 10.11 · p5a 12.41 · p5 13.27 · p5i 14.73 · p5m 15.63 · p5x 17.2 · p5p 19.02 · m9 19.72 · p5f 22.57 · q1 25.39 · q1m 26.01 · q1t 27.43 · m2b 27.51 · q1n 28.72 · q1a 29.44 · q1c 30.43 · conf 34.04 · q2 35.04 · q2p 36.8 · hec 37.75 · q3 39.05 · biz 40.91 · sale 41.89 · q4 43.19 · q4r 44.52 · q4p 46.24 · q4i 47.04 · q4n 47.66 · c 49.92 · cierre 50.82
- **"Todo igual.":** toma 02-h ("Tooodo igual."), 0,91 s. El STT oyó "todo igual"; la "d" baja ~12 dB (0,21 s) y la segunda "o" se sostiene ~60 ms (0,25-0,31) antes de la "i". Las e, f y g también se oyeron bien, pero con una pausa de 0,4-0,7 s entre las dos palabras.
- **"¡Me dijiste «todo igual»!":** ahora 08-a. a18 a 1,09. STT: 44 tomas.
- **Adriana:** `frenteLibre: 0.4` en su config (assets/personajes.js de esta carpeta): el borde de adelante del casquete sube hasta arriba de los lentes; vuelven las cejas. Gira menos hacia los otros (boca adentro de la cara) y no toca el mostrador.
- **Recibos:** la mano agarra del borde, los dedos quedan detrás y el pulgar adelante (`enMano`, `userData.pulgar`), con las mangas a la vista; en P5p están arriba de la tapa y Octubre entra entero. En P5i no se dibuja la cabeza de Marcelo.
- **Panadería:** mostrador más corto (`MX1` 0,22), Marcelo y Adriana más juntos, cámara 6 % más cerca, estante de panes arriba y canasto adelante (`CANASTO`, solo en P5a, P5, Q4 y Q4n). CAM_5 mueve P5, Q4 y Q4n; CAM_5A es P5a.
- **Estudio:** CAM_E más cerca y más arriba, cajones en el frente. Q2 con cámara propia (CAM_2), chip "Viernes 27 de noviembre.", el monitor asoma a la izquierda, Adriana le habla a Lucas mirándolo; Q2p sin la pila de papeles.
- **Lucas:** pelo hasta la nuca; cruza la puerta y sale caminando por detrás del marco.
- **Lista:** "Faltó / licencia". La del final (`dic` en dibujarLista): Diciembre, cinco nombres sin Rodrigo, sin marcar, "Confirmar · faltan 5" en gris; el celular chico, igual (`lista12`).
- **P4:** "Corregir, imprimir y ensobrar, 2 veces: 3 horas = $ 4.500"; 2,3 s desde que entra el segundo rótulo.
- **Sonido:** "bizcochos" termina antes del rótulo, la puerta y los pasos; la música vuelve antes del corte de P5p y Q4p (`subeAntes`; caída de ~12 dB en 250 Hz-6 kHz); la entrega a Brian ~5 dB sobre el fondo; pop en el rótulo de Q2p; "Voy." 0,08 s más tarde.
- El cartel se abre desde el celular que vibra. Toques más abajo del texto. "¿Rodrigo?" con pico a la derecha. La campanita se ve ~0,3 s antes de la burbuja.
- **Mezcla:** voz-resto mínimo 10,4 LU (mediana 26,6); sin voz, máximo -30,9.
- **No hecho:** el peto de Brian y su gorra al borde · el monitor cambia de lado entre Q2 y el cierre · el toque en "+ Entró alguien" no abre nada (0,6 s) · los dos golpes de P4 siguen a 0,12 s · dónde se cargan "6 días" y "8 horas" · navy vacío abajo en la portada.
- **Render de revisión r1 (15 fps):** 52,95 s, -14,0 LUFS (lineal), pico -3,3 dBTP; sin voz, máximo -31,0. Mirado entero a 2,5 cuadros por segundo, y cuadro por cuadro la salida de Lucas y la subida de los recibos. check: 0 errores. El que se entrega va a 30: `bash paso10.sh`.
- Detalle: la hoja de Octubre asoma con el encabezado cortado por el borde izquierdo ~2 cuadros (20,1 s); el nombre y el mes entran enteros.

## Corrección r2 y render final (sin tocar voces). Mandan estos tiempos
**52,9 s** · parte 1 0-23,47 · cartel 23,47-25,67 · parte 2 25,67-49,91 · cierre 2,99 · parte 2 + cierre 27,23 s (51 %). p1b 2.38 · p2 3.79 · p3 7.4 · p4 9.93 · rot 9.99 · rot2 10.39 · p5a 12.69 · p5 13.55 · p5i 15.01 · p5m 15.91 · p5x 17.48 · p5p 19.3 · m9 20 · p5f 22.85 · q1 25.67 · q1m 26.29 · q1t 27.71 · q1n 29 · q1a 29.72 · q1c 30.71 · conf 34.32 · q2 35.32 · q2p 37.08 · hec 38.03 · q3 39.08 · biz 40.94 · sale 41.92 · q4 43.12 · q4r 44.45 · q4p 46.17 · q4i 46.97 · q4n 47.65 · c 49.91 · cierre 50.81
- **P4:** "Corregir y reimprimir, 2 veces: 3 horas = $ 4.500" 2,7 s; el segundo rótulo (y su golpe) entra a +0,4 y queda 2,3 s. El tiempo salió de Q2p y de la puerta vacía de Q3. Mesa crema, los sobres se despegan.
- **Brian:** pelo de costados (sin mechón en la gorra, ceja a la vista), peto curvo unido al delantal con tiras; el recibo termina por encima del mostrador; gorra entera.
- **Inserto del recibo:** quedan solo el brazo y la mano de Marcelo (`TORSO_M`), pulgar corto con uña.
- **Manos de Adriana:** suben desde el escritorio (`pide`); puños blancos en todas sus mangas. Funda de su celular crema.
- "Voy." con pico a la derecha · "0:03" separado de la onda · círculo del toque entero, al costado del texto.
- **"+ Entró alguien":** a los 0,3 s aparece la fila "Rodrigo" y el botón pasa a "faltan 6" (`dic = 2`; el celular chico después, `lista12r`).
- Recibo de Octubre: sube desde atrás de la tapa, sin cortarse en el borde. Lucas sale sin salto. Planos de a dos con aire a los costados. Cierre sin push-in. Pared de la puerta de calle de una sola pieza, sin el ruedo de la campera de Rodrigo.
- **Portada:** sello en y >= 285, los dos enteros, texto más grande y más abajo.
- guion.txt, plan.md y fuentes.md al día (la lista del mes queda abierta).
- **Mezcla:** voz-resto mínimo 10,5 LU (mediana 26,9); sin voz, máximo -31,0.
- **Render final (30 fps):** 9 min 38 s, 1587 cuadros, 52,9 s, -14,0 LUFS (lineal), pico -3,3 dBTP. check: 0 errores. Mirado cuadro por cuadro 6,35-6,68, 12,65-13,65, 20,2-21,15 y 41,75-42,75, 5 cuadros en cada corte y 2 por segundo desde 30 s.
- **No hecho:** dónde se cargan "6 días" y "8 horas" · el monitor cambia de lado entre Q2 y el cierre y sus etiquetas ahí son chicas · de perfil, a Adriana se le ve un solo lente · en la apertura de cada fila las opciones entran con un fundido de 2-3 cuadros · queda navy abajo del texto de la portada (~290 px).
