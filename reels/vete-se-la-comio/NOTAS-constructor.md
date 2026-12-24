# vete-se-la-comio · notas del constructor (24-12)

Base: infraestructura de `vete-cohetes`. El set, los objetos, la interfaz, las cámaras y las poses son nuevos.

## Comandos (desde reels/vete-se-la-comio)
- El 3D se edita en `partes/src/t-*.js`; `./mk.sh` arma `assets/tres.js`. Los tiempos están en `gen.mjs` (T).
- `node gen.mjs` (MEDIR=1 stems · SINAUDIO=1 no rehace la mezcla · LIMPIO=1 sin textos) · `python3 medir.py` · `python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav`
- `./r.sh nombre "z+0 p1k+0.7"`: arma y saca una vista rápida del 3D con tiempos relativos a los beats (renders/prev/nombre/hoja.png).
- `./pasada2.sh nombre`: cuadros con HTML cada 0,5 s + antes y después de cada corte. `FPS=15 bash paso10.sh` (revisión) / `bash paso10.sh` (final). `./wip.sh "paso"`.
- Portada: `LIMPIO=1 SINAUDIO=1 node gen.mjs`, `FULL=1 node prev.mjs 3.95 renders/prev/po "<cámara>"` (la cámara está en portada.json), `SINAUDIO=1 node gen.mjs`, y
  `node herramientas/portada.mjs vete-se-la-comio` desde la raíz (pide el mp4 final aunque use el fondo limpio). Todo lo que abre Chrome, con `flock /tmp/hyperframes.lock`.

## Voces (Gemini; 46 tomas, cada una medida una vez: partes/rec/medidas.tsv). Toma y tempo: `partes/procesar.sh`; todas a -17 LUFS
g1, b2, b4 e i9 suenan dos veces (el mismo audio). 04, 05 y 11 llevaron tomas c y d.
- **Dudosas (nadie las escuchó):** (b5 y b11 resueltas, ver el arreglo final) SELLO en el cierre (oye "si yo": es la ll
  rioplatense), g14 "Esta no se la come." (oye "está").

## Planos (s) · DUR 52,97 (tiempos de r1; los de r2 están en T de assets/tiempos3d.js) · parte 1 0-23,27 · cartel 23,27-25,42 · parte 2 25,42-49,79 · cierre 49,79-52,97 · parte 2 + cierre 27,5 s (52 %)
P1 0 · P1q 4,15 "¿Quién?" · P1k 4,8 el giro · P2n 5,8 el pedacito · P2g 7,36 · P2i 8,33 Inés · P2r 12,1 · P3 12,75 (paneo 13,5) · P3b 14,94 · P3c 16,3 la plata · P4 18,25 ·
P4s 19,3 los sellos · P4t 20,85 (ÑAM 21,25) · P4c 21,67 · Q1 25,42 · Q1i 29,2 · Q2 30,97 (nariz 32,02) · Q2p 32,24 · Q2b 33,2 · Q2k 33,84 · Q3 34,84 · Q3t 36,95 · Q4 39,15 ·
Q4g 40,9 · Q4m 42,43 · Q5 43,98 · Q5i 45,6 · Q5k 49,15 · C 49,8.

## Coco (`cocoPro` en assets/perro.js; `peludo: true`)
Mechones de pelo, ojos con blanco (se ve para dónde mira), cejas tostadas, orejas con interior rosado, cola de plumero, cabeza más grande. Nuevos en la pose: `cabOff` (corre la cabeza,
el cuello la sigue) y `muerde`. `narizA()` (t-poses.js) lleva la nariz a un punto del mundo: así toca "Canjear". `giroCoco(u)` es la misma función y el mismo encuadre en P1k y Q2k.

## Qué cambió del plan
- **Sale "Yo no toqué nada."** (primer recorte previsto): se pasaba de 53 s. Del "Canjeado" se va directo a "¿Quién?".
- El cartel de los diez baños va en el frente del mostrador, no en la pared: arriba chocaba con el título y los globos.
- P4s no es cenital: se ve a Coco siguiendo el sello con los ojos (anticipa el ÑAM). Los sellos son nueve, acelerando.
- La plata va sobre el banco vacío con la correa, no sobre Bruno. En Q4m Coco también levanta la pata. El contador muestra 6 baños ($ 5.700) y pasa a 7 ($ 6.650).
- La mesada es navy: Coco, el pedacito y la tarjeta son claros. La pared de arriba, crema; detrás de Coco, siempre azulejo verde.
- Cartel "Una tarjeta / de puntos / más tarde…" con la toma de ferreteria-gremio.

## Correcciones
- Armado: Coco demasiado alto y con pelo de "alcaucil", orejas hacia adentro, la lengua sobre la cara de Inés, el celular tapando la boca de Inés y de Bruno, planos de Bruno muy cerrados.
- Pasada 1: el globo de "El décimo es gratis" quedaba tapado por el título y el chip; la tablet asomaba en la parte 1; la miga y la tarjeta salían en la foto de Coco del celular; la tarjeta
  en la boca tocaba el borde; líneas del cierre pegadas; el total de avisos duraba poco.
- Pasada 2: el atril cortado en Q3, la nariz contra el borde al arrancar Q5k, la cola del globo de Bruno.
- Mirando el primer mp4 (5 cuadros por segundo): en P4c la curva de cámara se pasaba y cortaba la primera columna de la tarjeta 0,25 s; ahora P4c, P3 y Q3 van sin curva
  (`suave` en `catmull`). Se volvió a renderizar: ese es el r1.

## r1
`check`: 0 errores, 8 avisos. Mezcla: -14,0 LUFS, pico -4,7 dBTP; voz sobre el resto mínimo 9,1 LU; máximo sin voz -31,2 LUFS. STT: 86 s. Render a 15 fps: ~14 min.

## Dudoso
- Las voces de la lista de arriba. · El celular va más alto (sobre un taco verde) en Q2 y Q5 que en Q1 y Q5i, para que la nariz llegue al botón. · P3c es una imagen casi quieta 1,9 s
  con cuatro renglones. · "Los puntos quedan." y el canje desde el celular están para confirmar con Scalerics (fuentes.md).

## Corrección r1 → r2 (53,0 s · parte 1 0-23,43 · cartel 23,43-25,58 · cierre desde 49,7)
- **ÑAM:** la tarjeta va adentro de la boca abierta, con dientes por delante y un mordisco en la esquina (`CARTONB`, `DIENTES`); en el plano a tres asoma la cola de Coco. `bsb-rasga` desde 0,28 s y
  `bsb-masticar` desde 1,35 s: antes sonaba la cabeza muda del archivo (-50 LUFS, ahora ~-31).
- **Números:** $ 950 el baño. El rótulo rojo entra por renglones (total quieto 1,32 s) con push-in y la correa (`LAZO`) balanceándose. Contador 6 → 7 de 12, 1,62 s en 7, en el lugar del cartel.
- **"mañana.":** +0,35 s y push-in de cámara, igual en P2i y Q5i; el globo crece al llegar la palabra. Compensado con tempos de voz (g1, g3, i9, g14, b16) y pausas.
- **Set:** el celular nunca lleva taco; sombras de contacto (`SOMB`); el cartel del mostrador de la parte 2 dice "1 baño = 100 puntos". Mora sostenida con las dos manos y con ojos claros (`ojosClaros`).
- **Voces:** b11 = 11-f (el STT la oye completa; tempo 1,34). b5: la toma e tampoco salió ("acá que un sitio"); queda la b. STT total 91 s.
- **Sonido:** sin los k-tick de los silencios, música menos agachada (`DUCK`), campanita solo con Graciela, "Está perfecto." +1,5 dB.

## Arreglo final (52,93 s · parte 1 0-22,92 · cartel 22,92-25,33 · cierre desde ~49,6)
- ÑAM sin dientes ni línea de sonrisa: el labio de arriba por delante, la boca bordó y la tarjeta adentro.
- b5 pasa a "Acá queda uno." (05-g, el STT la oye entera); b11 = 11-e a tempo 1,0. STT total: ver stt-uso.tsv.
- "Dejaron de venir: 12" en el rótulo (que crece por renglones: `plata1`, `plata2`, `plata`) y en la tablet. Rótulo de Q1 más abajo, con el celular al 87 %.
- Q5i arranca con Coco echado y se sienta. Mano de Graciela por debajo de Mora, sin lengua. Paneos en un solo tramo. El texto del cartel dura lo que la voz.
- Queda: orejas cortadas en el plano de los sellos, corte recto de las patas, "¿Vieron?" sobre la punta de una oreja al entrar.
