# corralon-falta-una · notas del constructor (22-12) · sin commit

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html, assets/audio/mezcla.wav). Dos cosas se ARMAN con
partes (editar las partes, nunca el resultado):
- `./mk.sh` → `assets/tres.js` = `partes/tmp/t-head.js` (render, luces, galpón) + `t-mundo.js` (living, 49 baldosas, hueco, cajas,
  cartón, botas, muebles) + `t-elenco.js` (personajes, tarjetas) + `t-pantallas.js` (tienda, tablet, textos de globos y rótulos) +
  `t-escena.js` (cámaras `CAMS`, orden de planos) + `t-poses.js` + `t-render.js` (renderAt, dónde va cada globo).
- `python3 partes/tmp/mkgen.py` → `gen.mjs` = `g-beats.js` (tiempos) + `g-html.js` (capa plana) + `g-sonido.js` + trozos de los gen.mjs
  de corralon-camion y taller-el-rayon.

## Comandos (desde reels/corralon-falta-una)
```
bash partes/procesar.sh                    # assets/voice/ desde las tomas elegidas (no llama al STT)
python3 partes/tmp/mkgen.py; ./mk.sh; node gen.mjs   # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems
python3 medir.py; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # después de MEDIR=1
./pv.sh "t1,t2" nombre                     # solo la capa 3D · ./snap.sh "t1,t2" nombre && ./hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
FPS=15 bash paso10.sh                      # render de revisión; sin FPS va a 30
```
Portada: `LIMPIO=1 VER=portada SINAUDIO=1 node gen.mjs; FULL=1 flock /tmp/hyperframes.lock node prev.mjs 0.9 renders/prev/por` → copiar
`t-000.90.png` a `portada-src/fondo-limpio.png`, `SINAUDIO=1 node gen.mjs`, y desde la raíz `node herramientas/portada.mjs
corralon-falta-una` (necesita el mp4 final). No correrlo durante un render: cambia tiempos3d.js.

## Voces (2 tomas por línea, medidas una vez: 78 s de STT; sin oído humano)
m1 01-b · g2 02-a (la b: "una casa") · m3 03-a · g4 04-a · m5 05-a (la b: "Spring") · g6 06-b (la a sin "De") · p7 07-a · t8 08-b
(pausa 0,41 → 0,32; P4 y Q4) · m9 09-b · p11 11-b · m12 12-a (pausa → 0,24) · p13 13-a · g14 14-b (pausa → 0,36) · m15 15-b · g16
16-a · m17 17-b · g18 18-a · p19 19-b · m20 20-b · g21 21-b ×1,05 (pausa → 0,12) · narrador de tienda-paysandu ×1,05.

## Tiempos del r1: 51,7 s (los del r2, abajo)
Parte 1 0-21,0 · cartel 21,0-23,39 · parte 2 23,39-48,61 · cierre 48,61-51,7. **Parte 2 + cierre 28,3 s = 55 %.** Los de cada plano, en
`assets/tiempos3d.js` (T). Pausa antes de "Es prima." 0,70 s; antes de "No lo muevas." 0,60 s; el pie levantado 0,95 s de plano.

## Decisiones y cambios respecto del plan
- **Tonos:** crema #efeee5 y tostado #c4a27a (el #c9ad8c del plan, apenas más oscuro). Se distinguen a 170 px de ancho.
- Las paredes no hacen sombra (daban medio piso gris). Vetas suaves: las primeras parecían rajaduras.
- La baldosa mide 60 x 60 de verdad: en los planos enteros de Pepe asoma un borde tostado alrededor de los zapatos. En los
  insertos las botas la tapan casi toda.
- P2e: las etiquetas van en la tapa de las cajas, sobre una lona navy, con una baldosa de cada partida.
- Q2: Gustavo está adelante del mostrador, al lado de la pila. Q4: Mónica no está en el primer plano; aparece en el sillón.
- El dedo en el celular es un anillo de toque, no una mano. La funda del celular de Mónica es verde (navy no se veía).
- El color del pantalón de Pepe en los insertos es el gris del personaje, no navy.

## Pasadas propias (snapshots con la capa HTML)
1. Cada 0,5 s desde 0,02: push-in de P1 cortaba a los dos y la burbuja tapaba a Mónica; balde y llana asomando en los cenitales; cola de
   la burbuja sobre el ojo de Gustavo (Q2); Gustavo parpadeaba hablando; caras cortadas en P2q, P3k, P4p; Tito tapado por el casco; cartel
   verde vacío un instante; el iris abría sobre el texto. Corregido.
2. Cada 0,5 s desde 0,27 + 3 cuadros en cada corte: la maza tapaba la baldosa (P2r, P3b), casco cortado en Q4p, Pepe cortado en Q1, chip
   y burbuja encimados en el cuadro 0. Corregido y vuelto a mirar en los segundos tocados.

## Render r1 (15 fps, revisión) y lo que cambió después
`FPS=15 bash paso10.sh`: captura 12 min 54 s; `renders/corralon-falta-una-final.mp4` (copia en `-r1.mp4`), 51,73 s, -13,96 LUFS, pico
-3,15 dBTP. medir-sfx sobre el mp4: máximo sin voz -31,0. Mezcla: voz-resto mediana 25,7 LU, mínimo 11,4. check: 0 errores.
**Ya corregido en las partes y en tres.js, todavía NO en el r1** (sale en el próximo render): el foco colgado asomaba detrás del chip en
el cuadro 0 (0-1,7 s); la maza cortada en el borde (6,2-7,0); el puf lejos de los pies (44,5-45,6); Mónica parpadeaba en la pausa (9,1).
Portada: hecha y mirada (fondo limpio con `CAM_PORTADA`, el hueco queda arriba del texto).

## Dudas para los revisores
- Voces sin oído humano: g4 ("Es la misma.": el STT oyó "y la misma"), m5 ("prima", sin el "Es"), p13 (sin el "Te"), g21 ("Comentá").
- En P4 el borde tostado se ve alrededor de los zapatos de Pepe antes de que levante el pie: adelanta un poco el chiste.
- P2r (8,8-9,4): techo arriba y piso liso abajo, el cuadro con menos contenido.
- El precio del pizarrón queda detrás de las burbujas de Gustavo (1,8; 38,1; 40,4 s).
- "+10 % para cortes" va a ~50 px y las etiquetas de la pila a ~40 px: lo más chico que hay que leer.

Los stems (MEDIR=1) quedaron en `renders/stems/` para no engordar el repo; medir.py los busca en assets/audio (volver a correr MEDIR=1).

# Corrección r1 → r2 (revision-arte-r1, revision-sonido-r1, revision-guion-r1)
**51,43 s · parte 1 0-21,8 · cartel 21,8-24,19 · parte 2 24,19-48,32 · cierre 48,32-51,43 (3,11 s) · parte 2 + cierre 53 %.**
- **A1:** `BOTAS` puestas en Pepe (P3k, P4, P4p, P4q; se ocultan sus piernas, `PIERNAS_P`), 1,1 de ancho y largo: tapan la baldosa. Encuadre
  nuevo E4 / E4b para P4 y Q4. **M1:** prima `#d0bba6` con rugosidad 0,16; cajas `#6f86ab`. **M2:** P2r desde arriba, la prima al 40 % del ancho,
  sin techo, los tres mirándola. **M3 / guion 9:** el cartón entra escrito, 1,05 s, la mano solo por debajo. **M4:** una bota apoyada y la otra
  da el paso. **M5:** Gustavo a la izquierda, cejas neutras. **M6:** Tito adelante, cara libre. **M7:** un solo dato en crema; la guía solo en P4b.
  **M8:** el 13 verde 1,3 s y "+10 % para cortes = 17,6 m²" en un recuadro. **M9:** funda navy con filo verde, cámara y "M" de Materiales
  Gustavo. **M10:** palma abajo. **M11:** hueco abierto 0,4 s; la maza al lado del pie y la mano la levanta. **M12:** repuestos crema. **M13:**
  push-in al lugar vacío en "¿Y Pepe?".
- **Bajas hechas:** B1-B13, B14 (línea final a 48 px, etiquetas 0427 a la vista).
- **Guion:** 1 a 7, 9, 11, 12 y 13. El 8 no (decisión del coordinador: "Guardalas de repuesto." se queda). El 10 queda como guiño.
- **Sonido:** m5 retomada (`partes/05b-monica.txt`, `partes/lineas-r1.tsv`; 3 tomas medidas una vez): **05b-c**, con la "s" a -17 dB sobre 3,5 kHz
  y caída final completa; la a no tiene "s" y la b arrastra 0,5 s. Pausa interna a 0,07. Gustavo entra 0,42 s después. Niveles con
  `partes/nivelar.py` → `partes/ganancias.json` (todas en -11,7 ± 0,2 LUFS momentánea máxima). `living()`: ambiente continuo. El golpe de la
  baldosa pica con el apoyo. +0,1 s de cola.
- Pasadas: cada 0,5 s desde 0,02 y desde 0,27, y 3 cuadros en cada corte (`partes/tmp/pasada.sh`, `partes/tmp/cortes.py`). La 1.ª encontró la maza
  asomando en P1m, el gorro tapando a Tito en Q4 y las etiquetas cortadas en el cierre; la 2.ª no encontró nada nuevo.

Render r2: `bash paso10.sh` a 30 fps, 26 min 12 s. `renders/corralon-falta-una-final.mp4`: 51,43 s, -14,0 LUFS, pico -3,0 dBTP, máximo sin voz -31,6. Mirado
sobre el mp4: hoja cada 0,5 s y tiras de 30 fps de la baldosa (P2, Q3), la maza, las botas y el pie.

# Corrección r2 → r3 (solo lo pedido)
**51,47 s · parte 1 0-21,7 · cartel 21,7-24,09 · parte 2 24,09-48,34 · cierre 48,34-51,47 · parte 2 + cierre 53 %.**
- `ESTIBA` con "0512" en todo el reel; la pila de 13 sigue 0427.
- `PANT_P` (t-elenco.js): cadera que entra en la camisa y piernas de una pieza hasta las botas (P3k, P4, P4p, P4q). Sin tapas planas.
- La baldosa va parada, adelante del cuerpo y con las manos en los bordes laterales; se corre y se acuesta arriba, y recién después baja (`balPos`,
  `balGiro`, `enFalda`). La mano izquierda da la vuelta por el borde de arriba. Q3 usa lo mismo.
- Calculadora en "0" hasta el conteo. La maza (Q3): la derecha la busca en el piso y desde ahí va pegada a la mano; golpe a clac2 + 0,54.
- `PISO_P`: dos filas más de baldosas hacia la cámara (el pasillo); el contrapiso también se alarga. CORRALONES a 130 px, centrado. P3k más
  abierto (fov 49) y Gustavo más a la izquierda: el casco no le toca la cara.
- Sonido: "Es" 0,10 s más corta (fundido cruzado de 20 ms en el medio de la "s"), narrador +1,5 dB, Tito 0,18 s después del corte a Q4.
- Descripción: "A Gustavo se le fue el piso de la cocina." Portada rehecha con el mismo encuadre.

Render r3: `bash paso10.sh`, 29 min. `renders/corralon-falta-una-final.mp4`: 51,47 s, -14,0 LUFS, pico -3,15 dBTP, máximo sin voz -31,2; voz-resto mínimo 11,0 LU. check 0
errores. Mirados cuadro por cuadro en el mp4: 6,0-6,9, 14,7-15,6 y 35,05-36,45; cada 6 cuadros 15,3-18,8; el resto, cada 0,5 s.
