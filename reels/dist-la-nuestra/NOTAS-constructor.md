# dist-la-nuestra · notas del constructor (26-12) · wip en reel/dist-la-nuestra

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 luces · 02 la rotisería (x = 0) y la oficina (x = 60) · 03 tarjetas · 04 bidón, atril, carpeta, pedido, celulares · 05 pantallas · 06 personajes y poses · 07 burbujas, cámaras y PLANOS · 08 render y `globos()`.
**CAM_0** es el encuadre del mostrador (P1, P1b, P2, P2b, P2c, Q1, Q1b, Q2), al milímetro. `dibujarMarca` es el dibujo único de la carpeta y del cartel de la oficina.

## Comandos (desde reels/dist-la-nuestra)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 partes/ts.py p1+0 q5s+1)" s ; ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, duración y la onda; nadie las escuchó). STT: 103 s, 40 tomas, una vez cada una
Toma, tempo y recortes en `partes/procesar.sh`. g1a (la primera frase de g1), r9, n10 y g12 suenan dos veces: es el mismo audio. El cartel es la toma de `dist-cartera`, a 1,10.
- **Dudosas:** r21 "Comentá" (el STT oye "comenta" en las dos tomas) · r9 "¿Qué otra?" (oye solo "otra"; en la onda el primer golpe está y es fuerte) · a15 (oye "atiende mico": la "Te" puede ser débil) · n7 ("Graciela la otra").
- Tempos altos, por la duración: a16 1,22 · r21 1,21 · n7 1,19 · n2 y a5 1,18 · a8 1,17. Escuchar que no suenen apuradas.

## Duración: 52,87 s (plan 51, objetivo 50-52, tope 53)
Parte 1 0-24,36 · cartel 24,36-26,63 · parte 2 26,63-49,49 · cierre 3,38. **Parte 2 + cierre 26,2 s = 50 %.**
P1s 2,20 · P1b 4,77 · P2 5,59 · P2s 7,02 · P2b 10,02 · P2c 10,84 · P3 11,88 · P3m 16,44 · P3r 17,06 · P3n 18,12 · P4 19,52 (plata 19,66 y 20,36, hasta 22,31) · P5 22,31 · Q1 26,63 · Q1c 27,25 (ámbar 27,85-29,37) · Q1b 31,07 ·
Q2 32,80 · Q2n 33,87 · Q2c 34,83 · Q3 36,57 · Q3r 39,22 · Q3n 40,28 · Q4 41,95 · Q5 44,23 · Q5s 46,26 · C 49,49. Pausas: "¿Qué otra?" 0,68 antes y 0,48 después; "La de verdad." 0,58; "Había que probar." 0,40.

## Qué cambió del plan
- **Se usaron los recortes previstos:** la 06 sin "Bajale.", y sin la 14 ("Mejor. No sabía a cuál llamar."): el inserto del pedido entra después de "La nuestra.". La 17 quedó, sobre el panel.
- **El mostrador corre hacia la cámara** y separa a los dos: así entran las dos caras, el bidón, el atril y la carpeta de frente ("DISTRIBUIDORA RUBÉN" ocupa medio cuadro).
- **La pista de P2:** la carpeta está en el mismo lugar con Nico y con Nati; en P2 cae delante de cámara. En la partida, Rubén tiene atrás el cartel de la empresa con el mismo dibujo.
- La orden de Rubén termina de sonar sobre el atril que baja (P1b, P2b). Los chips de día van abajo, en el canto del mostrador; en la oficina, a la misma altura.
- **Oficina:** Rubén adelante y los dos atrás. En el plano de los dos (P3m, P3n, Q3n) Rubén y el escritorio no se dibujan.
- La cuenta: "40 bidones a $ 420 / en lugar de $ 540: − $ 4.800" y "20 clientes así, por mes: − $ 96.000". El aviso a Nico: "Avisado · Le llega por WhatsApp".
- **Q4** es una partida: el panel arriba y Rubén abajo. **Q5:** "Nico. Al mismo precio." ya va en la partida con Graciela.
- "DISTRIBUIDORAS" va a 104 px y no a 130: catorce letras no entran más grandes en un renglón.

## Mezcla
Voz-resto: mediana 26,6 LU; mínimo 4,5 en un solo tramo (10,5 s, la cola de "primero." contra el fibrón); el resto, 6 o más. Sin voz, máximo -31,4. Mp4 -13,9 LUFS, pico -3,2 dBTP, loudnorm linear.

## Pasadas propias
- Armado: caras de perfil puro, la burbuja sobre la cara del que llama, "ACEITE" tapado, el celular del escritorio fuera de cuadro, los rótulos de plata sobre la boca de Rubén.
- Pasada 1 (cada 0,5 s, y un cuadro antes y después de cada corte): Nati parecía enojada en vez de apenada (el flequillo tapaba las cejas), el "$ 540" cortado en Q2n, el cartel verde contra el borde, anteojos de Graciela sobre el bidón, cabezas cortadas por el acercamiento en P3n y Q3n.
- Pasada 2 (sobre el mp4, cada 0,25 s): la blusa asomando por el delantal, las cejas de Nati contenta. Después, el mp4 nuevo cada 0,5 s y tres cuadros en cada corte.
- check: 0 errores (sobre la versión final).

## Portada
`LIMPIO=1 VER=cam:60,1.95,3.0,60,0.72,-1.2,42 SINAUDIO=1 node gen.mjs && ./snap.sh "$(python3 partes/ts.py a8+0.35)" portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la raíz
`flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-la-nuestra` (pide el mp4 final).

## Dudoso
- En P3 la cabeza de Rubén y la burbuja tapan parte del papel "PEDIDO"; en P3 el tercio de abajo es escritorio.
- En las partidas, la burbuja del que llama sigue a la vista mientras contesta Rubén.
- P5 y Q5: el celular está parado mirando a cámara, no a ellos. · Cierre de 3,4 s.
- En la portada el sello pisa la cabecera del papel, y el título, el borde de abajo de las carpetas.

## Corrección r1 (las tres revisiones + decisiones del coordinador). Los tiempos, voces, encuadres y portada de arriba son los de la primera entrega; mandan estos
**51,97 s** · parte 1 0-23,85 · cartel 23,85-25,96 · parte 2 25,96-49,35 · cierre 2,62 · **parte 2 + cierre 26,0 s = 50 %**.
P1s 2,16 · P1b 4,61 · P2 5,36 · P2s 6,67 · P2b 9,59 · P2c 10,47 (1,40 s) · P3 11,87 · P3m 16,17 · P3r 16,69 · P3n 17,91 · P4 19,27 (plata 19,39 y 20,39, hasta 21,94) · P5 21,94 · Q1 25,96 · Q1c 26,52 · Q1b 30,78 · Q2 32,51 · Q2n 33,58 · Q2c 34,54 · Q3 36,14 · Q3r 38,79 · Q3n 40,01 · Q4 41,68 · Q5 44,07 · Q5s 46,00 · C 49,35.
- **Partidas:** Nico y Nati atienden con la mano de afuera; el brazo no cruza la carpeta. Los celulares van de canto contra la oreja. La burbuja del que llama se va cuando contesta Rubén.
- **Nati:** el "ceño" lo hacía el delineado, que bajaba hacia la nariz: `delineadoCorto` en assets/personajes.js (de esta carpeta). Y en 08 `ponerP` no la deja fruncir: contenta, cejas altas y apenas arqueadas.
- **Atril:** siempre muestra el precio anterior tachado ("$ 540" sobre "$ 510" desde el cuadro 0). La plata: "40 bidones a $ 420 / Lista $ 540: − $ 4.800". "Nos cuesta $ 470" entra con el corte.
- **Apretón** (`APRETON`, en 04): una mano toma la otra. **P3 y Q3:** Rubén más bajo, los dos más separados y atrás; el pedido en el hueco del centro.
- **P5 y Q5:** el celular, apaisado y entero, apoyado en el escritorio; el mate queda en la mesa. **Q5s:** "$ 540" entero al lado de Graciela. En Q4 y Q5s Rubén está solo.
- **Franjas de abajo:** no se acercó la cámara (las dos caras ya llenan el ancho): el mostrador y el escritorio llegan hasta el borde, con una bandeja de empanadas y los papeles. Igual en todos los planos que repiten encuadre.
- **Pantallas:** "Celular de Nati" · "Avisado por WhatsApp" más grande · toque en "Mandar pedido" · "Clientes con dos vendedores", "20" tachado y "0", en la pausa de la voz.
- **Cierre:** cámara más abierta, sin acercamiento, los tres enteros.
- **Voces:** r9 "¿Qué otra?" es la 09-d, nueva (el STT oye "qué otra"; tres tomas, 7 s de STT, van 110), con la pausa interna a 0,08 s y tempo 1,08 · r21 cortada en "funciona", a 1,08 · r17 a 1,0 · para compensar, n7 1,22, a8 1,21, r11 1,18, cartel 1,16.
- **Mezcla:** golpe con medios en los dos rótulos de plata, el segundo en la pausa; aire con pasaaltos de 150 Hz; el fibrón de $ 450, más tarde y más bajo. Voz-resto mínimo 6,1 LU, mediana 27,5. Sin voz, máximo -31,0.
- **Portada:** `bash partes/portada.sh`. "Perdimos a Graciela." / "¿Quién fue?", en un renglón; Nati con pena.
- **Pasada:** cada 0,5 s y un cuadro a cada lado de cada corte, y el mp4 cada 0,25 s. Después se cambiaron solo las cejas de Nati y la altura del apretón.
- **No hecho:** en el plano de los dos, las manos tapan una punta de la carpeta (el pie de "RUBÉN") · Nico queda en el borde del cuadro en P3r, P4 y P5 (en el cierre no) · el rótulo de $ 4.800 deja ver solo medio mate · el rótulo "Te avisa antes…" sigue dentro del celular · el quinto de abajo del celular, más chico pero vacío · Q1b: Nati ya no se va, hace el gesto.

## Corrección r2 y render final. Mandan estos tiempos
**52,67 s** · parte 1 0-23,93 · cartel 23,93-26,04 · parte 2 26,04-49,59 · cierre 3,08 · **parte 2 + cierre 26,6 s = 51 %**. P2c 10,47 · P2d 11,09 · P3 11,95 · Q3r 39,03 · scalerics.com 50,49 (2,18 s) · la voz termina 0,33 s antes del final. El resto, en `T`.
- **Cierre:** toma nueva 22-b, la frase corta entera ("Comentá vendedores y te mando cómo funciona."), a 1,04. Por la onda, el tono sube en "tá" y baja a ~70 Hz al final. El STT oye "comenta", como en todas. STT: 120 s en total.
- **Apretón:** plano propio (P2d, `CAM_M`): los dos se corren al fondo del mostrador (`ZD`), manos a la altura del pecho, tamaño normal, la carpeta adelante y sin atril; el precio va en el rótulo ("Se lo lleva a $ 420 / Nos cuesta $ 470"). La palmada, cuando se cierran.
- **Mano abierta:** se oscurecía porque recibía sombra y el resto de la piel no: ahora tampoco.
- **P3m:** los dos más de frente; el segundo ojo está siempre. · **Pedido:** brazo entero a la vista, a la izquierda de la cabeza de Rubén, y el tilde libre (también en la portada).
- **P3r, P4 y Q3r:** Rubén solo. · **"¿Qué otra?" de Q3:** 0,16 s más de pausa.
- **Bajas:** rebote del recuadro a 1,03, tarjeta y franja más abajo y la franja antes, número del atril más arriba y patas cortas, mate siempre en la mano, Graciela sin hundirse detrás del atril y sin el aro suelto, dorso del celular con cámara, aire entre la placa y la burbuja, cartel de la pared tapado en la portada, `sello_top` 310.
- **No hecho:** las burbujas siguen cortando el cartel de la pared · "Te avisa antes…" sigue dentro del celular · el rótulo de $ 4.800 tapa medio mate y el de $ 96.000 el cuello de Rubén · en P2d no hay atril ni empanadas.
- **Render FINAL** (30 fps): 8 min 7 s, 1580 cuadros, 52,67 s, 1080x1920, -14,0 LUFS, pico -3,2 dBTP, loudnorm linear, sin voz máximo -31,5; voz-resto mínimo 6,1 LU. check: 0 errores. Mirado: 5 cuadros en cada uno de los 27 cortes, 2 por segundo el resto,
  y cuadro por cuadro el apretón (11,03-11,97) y la mirada (16,20-16,83): sin destellos, texto fantasma ni cuadros vacíos.
