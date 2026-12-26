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
`LIMPIO=1 VER=cam:40.15,1.6,4.75,40.13,0.99,0.4,38 SINAUDIO=1 node gen.mjs && ./snap.sh "$(python3 partes/ts.py p5+1.15)" portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la raíz
`flock /tmp/hyperframes.lock node herramientas/portada.mjs contable-todo-igual` (pide el mp4 final).

## Render de revisión (15 fps)
4 min 8 s, 792 cuadros, 52,8 s, -14,0 LUFS (loudnorm lineal), pico -3,1 dBTP. Mirado entero a 2,5 cuadros por segundo: sin defectos graves. El que se entrega va a 30: `bash paso10.sh`.

## Flojo
- 52,7 s. Para bajar: "Voy." y 0,3 s de Q2p, o 0,3 s de la cola de Q3.
- Planos de a dos en la panadería (P5a, P5, Q4, Q4n): caras de ~380 px, con azulejo arriba y mostrador abajo; Adriana y Brian rozan el borde derecho.
- En P4, el sobre FINAL FINAL queda tapado abajo por el rótulo (se lee entero el texto).
- El toque de Tito y Luján es una ráfaga: dura 0,3 s cada uno.
