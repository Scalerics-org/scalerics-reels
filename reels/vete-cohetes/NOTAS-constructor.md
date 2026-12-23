# vete-cohetes · notas del constructor (23-12)

Base: infraestructura de `vete-guarderia` (gen.mjs, perro.js, personajes.js) y scripts de `dist-un-paquete`. El set es nuevo.

## Comandos (desde reels/vete-cohetes)
- El 3D se edita en `partes/src/t-*.js`; `./mk.sh` arma `assets/tres.js`. Los tiempos están en `gen.mjs` (T).
- `node gen.mjs` (MEDIR=1 stems · SINAUDIO=1 no rehace la mezcla · LIMPIO=1 sin textos). Medir: `python3 medir.py`,
  `python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav`.
- `./pt.sh nombre "w9+0.3 P2+0.5 rot"`: vista rápida del 3D con tiempos relativos a los beats (hoja en renders/prev/nombre).
- `./pasada2.sh nombre`: snapshots con HTML cada 0,5 s + un cuadro antes y después de cada corte (renders/snap/nombre-*).
- `FPS=15 bash paso10.sh` (revisión) / `bash paso10.sh` (final, 30 fps). `./wip.sh "paso"`: commit wip a reel/vete-cohetes con índice aparte.
- Portada: `prev.mjs` con LIMPIO=1 y la cámara anotada en portada.json → portada-src/fondo-limpio.png; después
  `node herramientas/portada.mjs vete-cohetes` desde la raíz. Todo lo que abre Chrome, con `flock /tmp/hyperframes.lock`.

## Voces (Gemini; 30 tomas, cada una medida una vez: partes/rec/medidas.tsv, 53 s de STT)
w1 01-a · i2 02-a · w3 03-a · i4 04-b (x1,04) · w5 05-a · b6 06-a · i7 07-a · i8 08-b (x1,06) · w9 09-a · b11 11-a (x1,05) ·
i12 12-a · i13 13-a · w14 14-a · i15 15-a · i16 16-b (x1,07) · narrador reusado de gym-baja. w1, w5, i8 y w9 suenan dos veces.
"Te abro ficha." el STT la oyó "abro ficha" en las dos tomas (el "Te" es muy corto): escucharla.

## Planos (s, r2) · DUR 52,67 · parte 1 0-21,3 · cartel 21,3-23,6 · parte 2 + cierre 23,6-52,7 = 29,0 s (55 %)
P1 0 · P1b 2,1 · P1c 3,2 · P1d 4,2 · P1e 5,9 · P1r 6,2 · P1f 6,7 · P2 7,9 · P2i 8,4 · P2v 10,5 · P2w 11,6 · P3 12,0 (plata 13,7) ·
P4 15,5 (cohete 15,8) · P4s 16,2 · P4i 17,2 · P4w 19,5 · Q1 23,6 · Q1i 24,1 · Q1c 25,6 · Q2 28,9 · Q3 31,9 · Q3b 33,2 · Q3t 34,4 ·
Q4 35,2 · Q5 37,7 · Q5g 41,3 · Q5p 42,6 (cohete 42,7) · Q5n 43,2 · Q5w 45,4 · Q5t 46,8 · Q5i 47,8 · C 49,1

## Decisiones respecto del plan
- El panel de avisos va antes de "¿Ahora?" (orden de guion.txt): se entiende qué preguntó Bruno.
- Se agregó la tarjeta "¡PUM!" (P4 y Q5p) para que sin sonido se entienda el cohete, además del estallido en la ventana.
- La ficha no tiene año; "¡Los cohetes!" de Gerardo va abajo, sobre el mostrador (arriba la cola caía en Bruno).
- En el cierre Bruno está del otro lado del cartel para que ABIERTO → CERRADO se lea entero.
- El consultorio no tiene frascos ni medicamentos. "Consulta hecha ✓" va en un plano propio de la tablet (0,85 s).
- Nuevos en los módulos: `talones` (de rodillas) en personajes.js y `bostezo` en perro.js.

## Correcciones por pasada
1. (s1) sello VETERINARIAS ajustado, chip separado, la mano y el brazo de Bruno por delante de su cara al sacar la ficha, tercera
   línea de la ficha completa antes, fila de la vereda visible por la puerta, lengua suelta al cerrar el bostezo, celular de
   Walter a la vista, tablet sin tocar el borde, Simón tapado por la tarjeta del cierre, cartel de pared cortado (sacado).
2. (s2 + cortes) perfil de Walter al mirar el reloj (ojo y boca fuera del contorno), manos de Inés al asomarse, mano de Walter
   dentro de Simón al agacharse, zoom de P1f que cortaba a Simón, globo de Gerardo, mano de Bruno sobre la A del cartel.

## r1 (render a 15 fps, 20 min 57 s con SwiftShader compartiendo la máquina)
`check` 0 errores, 15 avisos. Mezcla: -14,0 LUFS, pico -3,6 dBFS; voz sobre el resto mínimo 14,7 LU (criterio viejo) / 18,3 (pareado);
máximo sin voz -32,1. En la portada la chica es "31/12, 17:50." (la larga ocupaba tres renglones y tapaba a Simón).

## Corrección ronda 1 → r2
- **Arte.** A1/M4: los brazos de Inés van abajo, fuera de cuadro, en todos los planos detrás del mostrador; en "Te abro ficha." solo
  el brazo entero a la tablet. M1/M2: la hoja de la puerta abre del todo (contra la pared). M3: Gerardo y Graciela entran caminando
  por la puerta, la fila llega por la vereda. M5: WhatsApp de 11 palabras a 86 px. M6: tercer estante y banderines en el frente.
  B1/B2: el pan dulce sale de atrás por el costado, en la mano, y queda por delante de la campera. B3: mano de Bruno más baja.
  B4: globo a 60 px, sin pisar el chip. B5: sello con más aire. B6: Bruno con los ojos abiertos. B7: Gerardo más a la derecha.
  B8: la correa llega a la mano. B9/B10: una sola tira en el hombro, y la cartera sigue en el cierre. B11: chip, "Semana del" y
  renglones en gris desde el principio. B12: el cartel gira despegado del marco.
- **Sonido** (`medir-tel.py`: pasaaltos 400 Hz). Cohete con pasaaltos 300 y pasabajos 6500: teléfono -31,4 LUFS (antes -36,9), 6 LU
  sobre la música de P3; -31,1 completo. Bostezo desde 1,35 s del archivo (-34,6). Stinger desde el golpe (-33,5). "Simón." -2 dB y
  pasabajos; "¡Vine antes!" +1,5. Puerta con su sonido en Q5; en Q3, tela. 0,42 s antes de "Por eso.". Cola de 0,32 s al final.
- **Guion.** Rótulo "sin agendar", el 9 queda 0,78 s, "WhatsApp" en Q2 y en la línea final, avatar de Bruno en "vino a las seis",
  descripcion.txt y matices de fuentes.md.
- **"Te abro ficha."**: se generó "Te abro una ficha." (15-ines-c, medida una vez): el STT oyó "abro una ficha", tampoco el "Te". Queda
  la toma a con la burbuja original.
- **Verificación r2:** pasada completa de snapshots (0,5 s + antes/después de cada corte); después se tocaron solo la salida del pan
  dulce (Q5g), la tablet escondida en Q5n e Inés 5 cm a la izquierda en el cierre, vistos en el mp4 (cada 0,5 s, 4 cuadros por
  corte, y las entradas y el pan dulce cuadro a cuadro). `check` 0 errores. MP4 30 fps, 52,67 s, -14,0 LUFS, pico -3,3 dBFS.
- **Queda igual:** la franja navy de arriba en los planos hacia la puerta (P2w, Q5g); Inés cortada a la derecha en el cuadro 0 y Q5;
  el pan dulce sale de cuadro 3-4 cuadros al pasar por el costado; el cierre dura 3,5 s por la frase.

## Pulido r3 (52,83 s; parte 2 + cierre 29,2 s, 55 %)
Hasta 24,1 s los tiempos son los de r2. Panel de avisos 24,1-26,1 (2,0 s); de ahí a 41,4 todo corre 0,2-0,5 s; Q5g 41,4, cierre 49,3.
- N1: en P4 siguen Graciela, la fila, Bruno y la puerta abierta. El bostezo (P4s) y el escondite (P4w, Q5w) son el mismo encuadre
  girado 1,02 rad alrededor de Simón (`girar`, `SI_E` en t-cam.js): de fondo queda la pared del banco, sin puerta ni gente.
- N2: Walter y Simón vienen por la vereda (`camino` en t-poses.js). Graciela entra igual; la fila sale de atrás de la pared.
- Franja de arriba: `adorno()` (estante y banderines) en la pared de la puerta, la del banco y la del consultorio.
- b1 mano de Bruno por delante del fichero · b4 lentes sin patillas · b5 zapatos y correa al agacharse · b6 el globo arranca en el
  corte · b7 el pan dulce no sale de cuadro · b8/b9 la mano toma el cartel del borde y suelta antes · b10 tira cruzada al cuello ·
  b11 ojos de Inés abiertos, sin párpado. "Gracias." a +0,5 dB; puerta 0,1 s antes; segundo cohete -0,4 dB.
- La portada usa el fondo limpio de r2 (la puerta detrás); aprobada, no se rehízo.
- `tramos.py`: los cuadros de los tramos tocados, a 15 por segundo.
- **Verificación r3:** mp4 a 30 fps mirado cada 0,5 s, tres cuadros por corte y los tramos con movimiento casi cuadro a cuadro. `check` 0 errores, -14,0 LUFS, pico -3,5 dBFS.
