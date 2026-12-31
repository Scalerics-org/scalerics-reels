# estetica-estoy-llegando · notas del constructor (31-12) · wip en reel/estetica-estoy-llegando

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh`
(nunca tocar assets/tres.js): 01 luces y utilidades · 02 la sala, el gabinete, la puerta de vidrio, el mostrador · **02b LA ESQUINA** (`crearEsquina("casa" | "local")`, x = 100 y 140, el mismo
módulo) y las dos casas (x = 40 y 60) · 03 tarjetas · 04 manos, **LA TOALLA** (`crearToalla`, la misma pieza para las dos), celulares, secador, llaves · 05 pantallas · 06 personajes y poses · 07 burbujas,
cámaras, PLANOS · 08 render, `ponerTel` (el celular en la oreja), la pantalla partida (camA / camB) y el fondo de la portada (VER=portada).
`cerca(X)` y `lejos(X)` = el encuadre cerrado y el abierto de las dos esquinas; `abre()` = el travelling de 0,5 s (P2e y Q5e, idéntico).

## Comandos (desde reels/estetica-estoy-llegando)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde partes/rec (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p2+0.4 q4c+1   # solo 3D, tiempos relativos a los beats · ./snap.sh "$(python3 cortes.py)" ct · ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"      # a 30: bash paso10.sh (a 15 tarda ~3 min)
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, duración y tono; NADIE las escuchó). STT: 84 s de 300, 42 tomas, una vez cada una
Dos tomas por línea; elección y recortes en `partes/procesar.sh`. c3, l4 y c6 se oyen dos veces: el mismo audio (`DOBLE` en gen.mjs).
María Noel ×0,95 y María del Carmen ×0,92 de tono, para separarlas de Carolina. "¿Viste?…" ×1,12, "Tenemos…" ×1,12, "Quince…" ×1,14, "Qué lleno…" ×1,08.
**Dudosas:** l4 "¿Qué esquina?" (el STT oyó solo "esquina" en las dos) · n8 (oyó "estoy llevando") · n18 "Ni me senté." (oyó solo "senté") · c7 (oyó "lleno Lore…", sin el "Qué") ·
c19 "La tuya." (oyó "la pulla": es la y uruguaya) · l21 (oyó "Comenta", como siempre).

## Duración: 53,0 s
Parte 1 0-21,15 · cartel 21,15-23,44 · parte 2 23,44-50,23 · cierre 2,77. **Parte 2 + cierre 29,56 s = 55,8 %.**

| beat | s | qué |
|---|---|---|
| P1 | 0 | c1 0,06 · l2 1,86 · baja el celular 2,75, secador 2,95 |
| P2 / P2s / P2e | 3,63 / 5,05 / 6,77 | "Estoy en la esquina." 3,83 · se asoma, "¿Qué esquina?" 5,87 · se abre 7,07-7,57 · "La de casa." 7,59 |
| P3 | 8,59 | "¿Viste? Estaba llegando." 9,01 |
| P4 / P4b / P4s | 10,97 / 12,43 / 13,81 | puerta 11,03 · "Qué lleno, Lore." 11,39 · "¿Venís atrasada?" · Lorena quieta 0,95 s, sin música |
| P5 | 14,76 | 15,16 · 16,48 · 17,86 · rótulo 18,97 (2,18 s; con el segundo dato, 1,76) |
| Q1 / Q1c / Q1r / Q1d | 23,44 / 23,96 / 25,58 / 27,84 | la pregunta · "¿Cómo sabe?" 25,73 · "No sabe: pregunta." 26,59 (1,25 s) · Llego tarde 28,04 · 15:25 28,92 · exprés 30,18 · ✓ 30,34 |
| Q2 / Q2i / Q2r | 31,19 / 31,71 / 33,33 | cambia 31,91 · rótulo 32,41 · "Tenemos 25 minutos." 33,43 |
| Q3 | 35,21 | c6 35,63 · "Quince y veinticinco. En punto." 37,57 |
| Q4 / Q4b / Q4c | 39,46 / 40,79 / 42,02 | "¿Y la gente?" 39,82 · "Llegando." 40,99 · amague 42,24, "Ni me senté." 42,86 |
| Q5 / Q5s / Q5e / Q5f | 43,95 / 45,25 / 46,37 / 48,26 | 44,07 · 45,47 · se abre 46,67, "La tuya." 47,19 · se toca la toalla 48,41, "Estoy llegando." 49,02 |
| C | 50,23 | l21 50,26 · LLEGANDO 50,72 · línea final 51,32 (1,7 s) |

## Qué cambió del plan
- **Salió la 13** ("Llego tarde. Pero llego."): primer recorte previsto (con ella daba ~55 s). Carolina lo contesta tocando [Llego tarde].
- **El secador se ve ~0,6 s** (también previsto) y no se prende: sin sonido nuevo.
- P4b y Q4b son un contraplano "de teatro": Carolina de espaldas en el borde izquierdo, delante del banco (el gabinete real está a 3 m de ahí).
- P5: **los tres llevan el celular en la oreja izquierda** (del lado derecho de la pantalla): con uno en cada borde no entraban. Lorena no los mira desde la puerta: no entra en cuadro.
- Q3: Lorena está a la derecha, abajo del reloj, para poder señalarlo. Su burbuja va abajo.
- Q4c: María Noel ya está adelante del banco; no se la ve entrar (la campanita suena en el corte).
- Q5: el mate queda en la mesada cuando Lorena se toca la toalla.
- Dato nuevo en pantalla: el rótulo de P5 en cuatro renglones, los $ en rojo apagado claro (#f08476, para que se lea sobre navy). "igual" aparece en la tablet junto con cada tilde.
- Buzo de Carolina celeste (en crema se perdía con la toalla). Láminas de hojas arriba del panel: la pared quedaba vacía.

## Mezcla
Voz-resto mínimo 9,3 LU (mediana 25,6); sin voz, máximo -31,1. `check`: 0 errores. Mp4 de REVISIÓN: 15 fps, 795 cuadros, 53,0 s, -13,95 LUFS, pico -3,2 dBTP, loudnorm lineal, posterior al último cambio.

## Pasadas propias
- Armado: burbujas sobre el cartel del local y el número de la casa, celulares de canto, reloj tapado, Lorena detrás de la cabeza de Carolina, personajes cortados en P4 y Q4c, la pared asomando en el primer plano de las esquinas.
- Pasada 1 (cada 0,5 s con HTML): burbujas pisando el chip, "30 min" pegado a "$ 1.000", las dos tarjetas del cierre encimadas, toque sobre los números, "14:31." 0,36 s.
- Pasada 2 (cada 0,5 s desde 0,25, un cuadro por lado de cada corte): **la cara de Lorena atravesaba la puerta cerrada del gabinete**, burbuja sobre el reloj, María Noel flotaba en el amague.
- Mp4 (3,75 cuadros por segundo y 6 por corte): la mano cruzaba la cara al ir a la toalla, "igual" antes del cambio, pared vacía. Render nuevo, mirado a 2 por segundo y cuadro por cuadro en esos tramos.

## Dudoso
- Nadie escuchó las voces.
- P5: los celulares se ven chicos; el de María Noel es casi solo la punta entre las dos cabezas. Se entiende por la mano y la burbuja.
- P4b / Q4b: de Carolina se ve solo un pedazo de cabeza y de brazo.
- Q3: Lorena de casi perfil; la mano que señala queda cerca del borde derecho.
- La mano "en la toalla" (Q1r, Q5f) queda al costado, apenas apoyada.
- Q1d: cuatro estados en 3,35 s; la opción "Completa" está 1 s en pantalla. La tablet, 1,6 s.
- P1: el título roza el pelo de Lorena; la camilla se ve, pero chica.
- P4s ocupa casi todo el ancho; las puntas de la melena rozan el borde.
- En P2s y P4b el chip pisa el cartel o una lámina (sin tapar texto).
- No publicarlo pegado a estetica-que-maria (mismo banco y tres de sus personajes).

# Corrección r1 (31-12; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba (tiempos, mezcla, cambios, dudoso)
**53,0 s** · parte 1 0-21,68 · cartel 21,68-23,97 · parte 2 23,97-50,22 · cierre 2,78 · **parte 2 + cierre 29,03 s = 54,8 %**. Sin voces ni STT nuevos. Beats en `T` (assets/tiempos3d.js).
`bash partes/pasada.sh <nombre>` = la pasada propia (cada 0,5 s más un cuadro por lado de cada corte).
- **P4 (A1):** Carolina dice la línea entera en su plano (dos burbujas); P4b son los tres mirando, sin nadie delante, 0,72 s y sin música; Lorena quieta 0,92 s. Q4b también sin Carolina.
- **P5 (A2, M1):** celular de María Noel en la mano de afuera, Mario con aire a su izquierda, María del Carmen afuera; celulares 20 % más grandes; etiquetas "Al trabajo:", "Al dentista:", "A la hija:" (50 px). Rótulo nuevo, segundo dato a los 0,3 s.
- **Q4c (A3):** el amague baja la mitad (13 cm), con las rodillas apenas dobladas, y se endereza. La palma de Lorena aparece recién al final del gesto (la manga la atravesaba).
- **Q1:** chip también sobre el celular (arriba del marco, y ≈ 44: queda bajo la interfaz de Instagram) · "No sabe: pregunta." solo · la 13 en off sobre Q1d, con el toque de [Llego tarde] y subtítulo · "Completa, otro día · $ 1.800" · los toques, en zonas sin texto.
- **Tablet:** seis filas (hora, nombre, ✓), con "17:00 a 19:00 · completo". Rótulo de aviso 2,85 s: sigue sobre Q2r. Chip "De 15:00 a 15:25: libre.".
- **Q5:** chip "Lorena, en su casa."; "Turno de Carolina: 9:00"; vidrio más ancho. **Cierre:** una línea y la web, 2,2 s.
- **Q3:** cámara a la derecha, el dedo entero apunta al reloj; push-in en "En punto."; sin el arbusto.
- **Toalla:** borde hundido en el casquete y costura en la nuca. La mano la toca por fuera. **Colas:** sin sombra, lejos de la esquina, menos inclinadas. El celular cuelga de la mano en todo el recorrido. En P2s Lorena gira ~20° y completa con los ojos. Vale a 3/4. Lorena sin cejas de preocupada en la parte 2. Tablet crema.
- **Sonido:** muestra suelta de c7 y c16 interpolada (`partes/muestra.py`; tocó también alguna muestra aislada en otras voces) · pasos de Vale, termo a tiempo · sin sorbo · campanita antes del corte · whoosh de Q5e más bajo.
- **Láminas:** quedaron dos, a la derecha, para que el chip de hora no las pise. Chip "16:25." hasta el cartel.
- **Portada:** sello y "SCALERICS" dentro de 285-1635 (la marca se sube con una regla CSS metida en `titulo_bottom` de portada.json: el generador no tiene opción propia).
- **Descripción:** B5.
- **Medidas:** voz-resto mínimo 12,6 LU (10,9 con máximos del tramo; mediana 25,8); sin voz, máximo -31,4. `check` 0 errores.
- **Mp4 de REVISIÓN:** 15 fps, 795 cuadros, -13,94 LUFS, pico -3,2 dBTP, posterior al último cambio (después solo se corrió el encuadre de la portada). Mirado: 6 cuadros por corte y seguidos en el celular que baja, P5, el amague y la toalla.
- **Sin hacer:** los mechones de Lorena siguen terminando en punta (B13; solo se escondieron las orejas) · B1 y B2 ("alguna", como lo pidió el coordinador) · B15 de sonido: el render a 30.
- **Dudoso:** nadie escuchó las voces · la mano queda al lado de la toalla, sin hundirse: puede leerse como un saludo · el rótulo de plata sigue pidiendo más de los 2,18 s que tiene · en Q2r el chip pisa una lámina y el rótulo tapa la tablet · en "En punto." Carolina queda cortada a la izquierda · en Q5e el rótulo tapa un pie.

# Retoque r2 (31-12; mismas voces). Manda sobre lo de arriba
**52,97 s** · parte 1 0-21,68 · cartel 21,68-23,97 · parte 2 23,97-50,17 · cierre 2,76 · **parte 2 + cierre 28,96 s = 54,7 %**. Los 0,75 s salieron de los aires que marcó el revisor; las pausas de remate, intactas.
- **Toalla:** el borde es un solo rollo cerrado que entra en el casquete: sin ranura ni reverso. **Salió la mano** en los dos momentos: Carolina sube los ojos a la toalla y vuelve; Lorena mira para arriba en la pausa y dice la línea con el brazo abajo.
- **Celulares en reposo:** detrás de la mano y separados del cuerpo; los dedos, enteros sobre el lomo (los tres del banco y el de Q1).
- **Vale** a unos 30° de la cámara: la boca entera.
- **Rótulo de plata** nuevo, 2,58 s (el segundo dato, 2,28); la burbuja de María del Carmen se va a los 0,5 s. **Aviso** desde 0,3 s antes, 3,3 s en total; chip "Libre hasta 15:25.". **La pregunta** en el celular: 1,8 s, botones a los 0,28.
- **BAJAS hechas:** vidrio de la fachada, mesa ratona en todos los planos del banco, celular y chip más abajo (y ≥ 152), dintel sin rayas · tablet con borde y cámara · toque sin tapar el precio · láminas fuera de Q2r · menos push-in en Q3 · mate entero · "Turno de Carolina: 9:00" en dos renglones, sin tapar los pies · María Noel entra deslizándose y se inclina en el amague · "O completa, otro día" · línea final con la tarjeta · el subtítulo de la 13 se va con la voz · cartel con menos rebote · fuentes.md sin el sorbo.
- **Sin hacer:** puntas de la melena de Lorena (solo se achicaron los mechones) · "alguna" por "alguien" (texto decidido por el coordinador) · el subtítulo de la 13 entra 0,26 s después de la voz: antes taparía "Hoy no puedo".
- **Render FINAL a 30 fps, el que vale** (posterior al último cambio): h264 1080x1920 + aac, 1589 cuadros, 52,97 s, -14,0 LUFS, pico -2,9 dBTP, normalización lineal; 5 min 31 s. `check` 0 errores. Voz-resto mínimo 11,2 LU (5,7 con máximos del tramo; mediana 25,5); sin voz, máximo -31,1.
- Mirado: cada 0,5 s y 8 cuadros por corte (`python3 partes/cortes8.py`): sin defectos nuevos.
- **Dudoso:** nadie escuchó las voces ("¿Qué esquina?", "Ni me senté.", "Qué lleno", "Estoy llegando." de María Noel) · en Q4c la mesa y el florero tapan parte de las piernas de María Noel en el amague · el rótulo del aviso tapa la tablet en Q2r.
