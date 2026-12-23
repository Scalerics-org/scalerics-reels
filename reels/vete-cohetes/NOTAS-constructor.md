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

## Planos (s) · DUR 52,97 · parte 1 0-21,3 · cartel 21,3-23,7 · parte 2 + cierre 23,7-53,0 = 29,3 s (55 %)
P1 0 general · P1b 2,1 "¿Los de hoy?" · P1c 3,2 "Los de las doce." · P1d 4,2 "Esto se prepara antes." · P1e 5,9 mira el reloj ·
P1r 6,2 el reloj · P1f 6,6 "¡Vine antes!" · P2 7,9 el fichero · P2i 8,6 la ficha · P2v 10,6 "Vas mejorando." · P2w 11,7 ·
P3 12,3 1 → 4 → 9 y la plata (13,6-15,4) · P4 15,4 (cohete 15,8) · P4s 16,2 bostezo · P4i 17,3 · P4w 19,5 "Simón." ·
Q1 23,7 · Q1i 24,5 panel de avisos · Q1c 26,2 "¿Ahora?..." / "Por eso." · Q2 29,2 WhatsApp · Q3 32,1 consultorio · Q3b 33,4
"Ahora sí." · Q3t 34,6 · Q4 35,4 diciembre · Q5 38,1 el mismo encuadre · Q5g 41,7 "Gracias." · Q5p 43,1 pan dulce, cohete ·
Q5n 43,7 · Q5w 45,8 "Simón." · Q5t 47,2 "Te abro ficha." · Q5i 48,2 ficha nueva · C 49,6 cierre (3,4 s).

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
