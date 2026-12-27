# vete-la-pastilla · notas del constructor (27-12)

Base: infraestructura de `vete-se-la-comio` (Coco `cocoPro`, tarjetas pegadas a la cámara, `mk.sh`, `r.sh`, `pasada2.sh`). Consultorio de `vete-control`, sillón de `gym-cupo`, teléfono de `vete-castracion`.

## Comandos (desde reels/vete-la-pastilla)
- El 3D se edita en `partes/src/t-*.js`; `./mk.sh` arma `assets/tres.js`. Los tiempos están en `gen.mjs` (T).
- `node gen.mjs` (MEDIR=1 stems · SINAUDIO=1 no rehace la mezcla · LIMPIO=1 sin textos, solo portada) · `python3 medir.py` · `python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav`
- `./r.sh nombre "z+0 tac1+0.2"`: vista rápida del 3D con tiempos relativos a los beats. `./pasada2.sh nombre`: cuadros con HTML cada 0,5 s + antes y después de cada corte.
- `FPS=15 bash paso10.sh` (revisión) / `bash paso10.sh` (final a 30). `./wip.sh "paso"`. Portada: ver `nota` en `portada.json`. No correr `mk.sh` ni `gen.mjs` durante un render: lee esos archivos.

## Voces (46 tomas, cada una medida una vez: partes/rec/medidas.tsv; elegidas y tempos en partes/procesar.sh; todas a -17 LUFS)
- g2, i7 y g8 suenan dos veces y g4 tres: el mismo archivo. i6 e i15 van partidas en dos (a y b) de la misma toma, sin la pausa interna.
- 04 (a, b, c salieron mal), 10 y 13 llevaron tomas de más. Voz por teléfono (i1, i15b): filtro 320-3400 Hz.
- **Dudosas (nadie las escuchó):** i13 "Me entero." (en 6 tomas el STT oye "entero" o "mentira"; va la e) · g10 "El queso, sí." (oye "el queso Siri").

## Planos de r1 (los vigentes, en "Ronda 1") (s) · DUR 51,07 · parte 1 0-21,38 · cartel 21,38-24,06 · parte 2 24,06-47,63 · cierre 47,63-51,07 · parte 2 + cierre 27,0 s (53 %)
P1 0 (tac 1,72) · P1g 2,40 · P2 4,07 · P2s 5,56 · P2j 6,48 · P2t 7,87 · P3 8,95 · P4 10,95 · P4b 12,35 · P4q 13,61 · P4g 14,81 · P4c 15,62 (cae 16,08, tic 16,35) · P4i 16,70 · P4h 17,73 · P4s 19,17 ·
Q1 24,06 · Q1t 24,76 · Q1m 26,42 · Q1i 27,54 · Q2 28,57 · Q2c 29,99 (tac 30,56) · Q2p 31,24 · Q3 33,06 · Q3i 34,56 · Q3b 35,77 · Q3s 37,27 · Q4 38,96 (pausa 41,0-41,7) · Q5 43,70 · Q5i 44,67 · Q5k 45,58 · C 47,65.

## Lo nuevo
- `crearPastilla()` (t-obj.js): coral con la ranura oscura, 10 cm de diámetro. Un solo modelo: boca, piso, fila, mesa, bolita del medio, y el mismo dibujo en la tablet y el celular.
- `apoyar(p, u, pil)` (t-poses.js): el gesto, función de los segundos desde el tac. El mismo en P1, P2s, P2t y Q2c.
- `assets/perro.js`: `masca`, `lame`/`lameK` (se relame), `labio`, `panza`, `venda`.

## Qué cambió del plan
- **Pastilla coral y no crema:** crema se perdía contra el pelo de Coco. Coral contrasta con piso navy, pelo blanco y acero. La mesa va sin la goma crema: la pastilla cae sobre acero.
- **Salieron, en el orden de los recortes:** 03 "Probá con queso.", P3 a 2,0 s y 14 "Mi refuerzo.". El panel sigue con tres filas (1,5 s).
- La venda es azul (crema sobre pelo blanco no se veía). El celular va en la mano de Gerardo, no en una mesa ratona: nada más en el piso.
- En Q3b la pastilla escupida salta del piso a la bolita del medio: es la misma. "En la del medio." suena por el altavoz ya en el living.
- El refuerzo está sobre la punta de la mesa, en una servilleta (en una silla quedaba fuera de cuadro); en Q5i quedan la servilleta y las migas. En Q4 Coco lo relojea.
- "¿Y si la escupe?" y "Me entero." van en dos medios: a tres, Coco tapaba las caras.
- Rótulo de Q4 en dos renglones: "Consultas repetidas / en el mes: 9 → 2".

## Correcciones
- Armado: Coco cortado en las puntas del contraplano, globos sobre las caras, balanza cortada, pastilla que caía fuera de cuadro, bolitas y queso tapados por el cachete.
- Pasada 1: la fila tocaba el borde derecho, el visor de la balanza chocaba con la tarjeta final, el hocico cortado en Q5i, una astilla de lengua en las puntas del relamido, texto del contador contra el tilde, la panza no se leía.
- Pasada 2: la oreja de Inés cortada en Q5i, la misma pastilla en Q3b, un tac 0,8 LU por encima del techo.

## Sonido
Mezcla -14,0 LUFS; voz sobre el resto, mínimo 12,4 LU (ventanas pareadas); máximo sin voz -31,0 LUFS. STT: ~87 s de 300.
Pastilla contra el acero: `fs-clinc-1` y `fs-clinc-2` (CC0, ver fuentes.md).

## Render de revisión
15 fps, 51,07 s, ~4 min. `check`: 0 errores, 14 avisos. Después del render solo se tocó lo que depende de LIMPIO (portada).

# Ronda 1 → r2 (lo vigente)
**52,00 s** · parte 1 0-21,50 · cartel 21,50-24,30 · parte 2 24,30-48,78 · cierre 48,78-52,00 (3,2 s) · parte 2 + cierre 27,7 s (53 %)
P1 0 (tac 1,72) · P1g 2,40 · P2 3,99 (queso a la vista 0,66 s) · P2s 5,80 · P2j 6,72 · P2t 8,07 · P3 9,15 · P4 11,07 · P4b 12,47 · P4q 13,73 · P4g 14,93 · P4c 15,74 (asoma 15,9, cae 16,24, tic 16,51) · P4i 16,82 · P4h 17,85 · P4s 19,29 ·
Q1 24,30 · Q1t 25,00 · Q1m 26,58 · Q1i 27,70 · Q2 28,94 · Q2c 30,30 (tac 30,87) · Q2p 31,55 (aviso 1,70 s) · Q3 33,69 · Q3i 35,19 · Q3m 36,40 (entra 36,90) · Q3b 37,54 · Q3s 38,76 · Q4 40,17 (pausa 42,16-42,92) · Q5 44,91 · Q5i 45,88 · Q5k 46,79 · C 48,78.

- **Tomas nuevas:** g2 = 02-g (el "sí" baja de 200 a 85 Hz) · i13 = 13-h "Yo me entero." (el STT la oye completa). i18 con fundido de 70 ms, i19 a tempo 1,15.
- **Pastilla del remate:** no existe en P4, P4b ni P4q; en P4c sale de adentro del pelo del cachete (`BARBA0` → `BARBA`). `alza()` la apoya sobre el acero según el giro.
- **Q3m (plano nuevo):** el platito; la misma pastilla entra en la bolita del medio y la bolita se cierra. En Q3b, las tres sin coral.
- `alaBoca()`: jamón aparte, el queso, el pollo y las bolitas entran por debajo de la nariz y se achican adentro.
- **Living:** piso de tablas azul claro, sillón navy. Trío del consultorio más separado y la cámara más lejos. Collar de Coco escondido, oreja de un color.
- **Textos:** "cada 12 horas · con comida" · "Fijate que la trague." · "No le des otra: ella te dice cómo seguir." · rótulo 9 → 2 más chico y abajo (el refuerzo queda a la vista en todo Q4). Carteles y chips desde y 285.
- **Sonido:** pizzicato comprimido (`COMP`) y casi sin agache (`DUCK` 0,08); tac con más madera y menos tick.
- **Portada:** "¿La tomó?" / "El jamón, sí.", Gerardo entero y claro, el sello debajo de la escena.

# Ronda 2 → final (mismos tiempos, voces y duración)
- Bolitas en triángulo sobre la palma; la pastilla sale del cachete en ~0,1 s y 3 cm más afuera (queda 1 cuadro asomando entre mechones); en el platito va por delante de los dedos.
- Tablet con 3 % menos de zoom; el brillo del ojo de atrás se esconde (`ojoLejano`, desde 0,3 rad), también en la portada; rótulo de las 40 llamadas 0,3 s antes (y el tercer mensaje 0,22 s antes); en Q3s Gerardo asoma antes y ya tiene la boca a la vista cuando habla.
- Relamido con la lengua, clics de botones 50-90 ms antes, segundo rebote 40 ms antes.
