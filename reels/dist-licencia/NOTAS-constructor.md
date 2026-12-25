# dist-licencia · notas del constructor (25-12) · wip en reel/dist-licencia

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh`
(nunca tocar assets/tres.js): 01 luces · 02 la calle (cuatro locales con persiana en x = 100, 107, 114 y 121; `crearCartel`, `crearHoja` = la hoja con bisagras, `ponerHoja(h, n)`),
el interior del Súper Héctor, la zorra, el camión, el muelle (x = 180) · 03 la cabina (x = 140, sin parantes ni puerta del chofer) y la oficina (x = 220) · 04 tarjetas ·
05 pantallas (celular, hoja de ruta, panel) · 06 personajes (`hectorP` = el Héctor que vuelve de la playa) y poses · 07 burbujas, cámaras y PLANOS · 08 render y `globos()`.

## Comandos (desde reels/dist-licencia)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p3i3+0.4 q4+1   # solo 3D, tiempos relativos a los beats · ./cxc.sh nombre desde hasta (30 fps)
./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```
`partes/tmp/` y `partes/tomas/` no van a git (.gitignore de la carpeta); las tomas recortadas están en `partes/rec/`.

## Voces (elegidas por STT, duración y la onda; nadie las escuchó). STT: ~148 s, 71 tomas, una vez cada una
Toma y tempo en `partes/procesar.sh`.
- **07 "En diciembre. Dos veces.":** el TTS tomó "dos veces" como una orden y repitió "En diciembre" en las tres tomas. Se usó la b, que dice "En diciembre. Dos veces. En diciembre.", cortada
  antes de la repetición (el STT oyó las tres partes).
- **Dudosas:** r2 "¿Quién cierra en enero?" (el STT nunca escribe "quién") · r14 "¿No parás?" y r16 "Pará" (oyó "paras" y "bara") · r23 "Comentá" (oyó "comenta" en las cinco tomas; ENERO, bien) ·
  u17-c se eligió por corta.

## Duración: 53,97 s (tope del plan: 53)
Parte 1 0-22,25 · cartel 22,25-24,45 · parte 2 24,45-50,39 · cierre 50,39-53,97 (3,58). **Parte 2 + cierre 29,52 s = 55 %.**
P1 0 · P1r 1,49 · P1d 2,87 · P2a 4,21 · P2b 5,86 · P3a 7,51 · P3d 9,42 · P3i1 9,84 · P3r1 11,54 · P3i2 12,21 · P3r2 14,22 (pausa 0,52 sin música) · **P3i3 "Sí, a vos." 15,34** · P3r3 16,87 (cara muda, 0,52) ·
P3i4 17,39 · P3m 18,26 · P4 19,21 · P4r 20,16 (plata a la vista 19,51-22,25: 2,7 s) · Q1 24,45 · Q1c 25,30 (celular 3,86) · Q1h 29,16 · Q2 31,10 · Q2i 33,54 · Q3a 35,09 · Q3d 36,79 · Q3i1 37,24 · Q3r1 39,21 · Q3i2 39,77 ·
Q3r2 41,56 (boca abierta, 0,82 sin música) · Q4 42,38 · Q4h 43,40 · Q4u 44,11 · Q4p 45,33 · Q5 47,28 · Q5b 48,99 · C 50,39.

## Qué cambió del plan
- **P3 y Q3:** la cámara es el cartel. Rubén le habla a la hoja mirando a cámara, y después de "Sí, a vos." hay un plano mudo suyo con el Ruso asomado atrás.
- "Saludos al Ruso." arranca sobre la hoja y termina sobre el gesto del Ruso (mano en el pecho, la hoja entera a la vista): ahorra 0,5 s sin sacar la voz.
- **Q4:** Héctor vuelve de la playa: quemado, con la marca blanca de los lentes, sombrero, toalla al hombro, bermuda y ojotas; levanta la persiana de espaldas y el Ruso ya está ahí. Sin parlamentos nuevos.
- P1: no asoma la cola del camión (el cuadro son las dos caras, el cartel y las cajas). El camión se ve en P4, Q4 y Q4u.
- El primer Rubén de P3a está de frente a cámara con la hoja arriba de su cabeza: el que mira la ve antes. No hay desenfoque de fondo.
- Los letreros van en dos renglones ("GRACIELA / ROTISERÍA"). Los carteles de Graciela, Susana y Walter parten el título en dos renglones.
- Cabina: cortada como maqueta (sin parabrisas, parantes ni puerta del chofer), para que se vean los dos y las persianas que pasan. En Q3 está frenada delante del súper.
- En P4r la plata pasa a un rótulo de dos renglones abajo, para no tapar la cara ni los fideos. El chip "14:00." va abajo: arriba está la burbuja y el cartel.
- "Abiertos 5" y "Antes de cerrar 6" (el plan decía "Entregados antes de cerrar": no entraba a 44 px).

## Mezcla
Voz-resto mínimo 8,9 LU (mediana 25,5). Sin voz, máximo -31,6. Mp4: -14,0 LUFS, pico -2,9 dBTP.

## Pasadas propias
- Armado (pk.sh): título cortado en las hojas, caras de espaldas en P1, P3d, P4 y Q5, rótulos sobre los botones y sobre el 0, puños en la boca del Ruso (Q4), techos marrones, la cabina sin ventanilla a la vista.
- Pasada 1 (cada 0,5 s desde 0): "DISTRIBUIDORAS" salía del recuadro, chips pegados a las burbujas, un pedazo de ojo del Ruso asomando de nuca (P2b), Héctor escondido bajo la boina, la palma metida en el puño.
- Pasada 2 (cada 0,5 s desde 0,25, y un cuadro antes y después de cada corte): "DISTRIBUIDORAS" quedaba un cuadro sobre P1r, "Sí, a vos." llegaba al borde con el acercamiento, el subrayado tapaba "LICENCIA",
  la boca de Rubén en P1 eran dos puntitos bajo el bigote.
- Sobre el mp4 (3,75 cuadros por segundo, entero): sin defectos graves.
- check: 0 errores (corrido sobre la versión final).

## Portada
`LIMPIO=1 VER=cam:100.03,1.62,4.95,100,1.45,0,50 SINAUDIO=1 node gen.mjs && ./snap.sh 3.75 portada` → portada-src/fondo-limpio.png; después `SINAUDIO=1 node gen.mjs` y desde la raíz
`flock /tmp/hyperframes.lock node herramientas/portada.mjs dist-licencia` (pide el mp4 final). `chica` es "5 de enero." y no "Primera semana de enero.": en tres renglones tapaba la cara del Ruso. Es el Rubén de "Todos, jefe.", mirando a cámara.

## Render de revisión (15 fps)
15 min 56 s, 54,0 s. El que se entrega va a 30: `bash paso10.sh`.

## Dudoso
- Voces sin oído humano (arriba), sobre todo el corte de la 07 y "Comentá".
- 54 s y cierre 3,6 s: pasados del plan. Para bajar a 53: sacar "¿Ya?" (h19) o un cartel de P2 a 1,2 s.
- En los insertos de la hoja, la franja de abajo es persiana lisa. En "Todos, jefe." la burbuja tapa el medio del cartel (ya se leyó).
- P3d y Q3d: la mano del Ruso va hacia la hoja pero no llega a tocarla (la hoja está más alta que su brazo).
- Q2: el cartel que pasa por la ventanilla queda a medias detrás de la cabeza de Rubén. · Q5: Nico y el Ruso, de perfil y cortados por los bordes.

## Corrección r1 (las tres revisiones + decisiones del coordinador). Los tiempos, voces y encuadres de arriba son los de la r1; los nuevos, en `T` (assets/tiempos3d.js)
**54,03 s** · parte 1 0-22,57 · cartel 22,57-24,63 · parte 2 24,63-50,72 · cierre 50,72-54,03 (3,31) · **parte 2 + cierre 29,4 s = 54 %**.
- **"Sí, a vos.":** panel propio más alto (`HG`), en dos renglones y letra ~31 % más grande; aire a los lados al final del acercamiento. La cara muda dura 0,76 s, sin parpadeo. La hoja es más angosta y
  está más baja; los insertos se miran por encima de la cabeza de Rubén (antes, persiana lisa abajo).
- **"¿Y vos, cuándo cerrás?":** sin palma: brazos caídos, boca abierta y un parpadeo.
- **Celular:** pregunta 1,30 · calendario 1,14 · pedido 1,16 ("Para la vuelta ✓" 0,56) · "Anotado" 1,23, con "Por fin." encima. El toque cae a la derecha del texto; "Le llega solo…" entra en el calendario.
- **Hoja de ruta:** "Hoy: 5 de 14", dos abiertos, dos cerrados, "y 7 más · licencia", "+ 3 paradas", completa desde que entra (1,75 s). · **Panel:** "Entregas de los martes"; el 0, 1,64 s, y el rótulo, 1,58 s.
- **Plata:** cifra en crema, "de vuelta al depósito", abajo; el camión se ve libre 0,5 s con 14 cajas de 20. El segundo rótulo ya no repite "9 de 14, cerrados".
- **Manos:** el Ruso, remera azul más clara y codo pegado al cuerpo (A1); toca el borde de abajo de la hoja con la mano abierta, de puntas (M10); Héctor sube la persiana con las manos en el borde hasta donde llega y la suelta (M9);
  el cartel del cierre, agarrado desde abajo, sin cinta y lejos de la cara (M14).
- **Q5:** colas largas hasta la cabeza de cada uno, piernas de Rubén a la vista, caja sin etiqueta. · **Q2:** Rubén cierra la boca y el Ruso mueve la cabeza al hablar. · **Q4p:** el fondo es el súper, no las cajas.
- **Voces:** u5 05-c · h13 13-c · h19 19-a · r23 a 1,22 con la pausa recortada · narrador a 1,12 · **r16 16-d, nueva** (escrita "¡Parááá!"; el STT oye "pará" y la segunda sílaba es larga, más fuerte y sube a 285 Hz). La `esc()` de r23
  lleva el mismo recorte. STT: 155 s, 74 tomas.
- **Sonido:** los papeles arrancan en el golpe del archivo y suben 4,5 dB; la persiana, desde 1,12 s del archivo, +3 dB; ronquido sin el aire del principio; gaviota en "Estoy en la playa."; `deglitch.py` con tope 200.
  Voz-resto mínimo 7,2 LU (pareado), mediana 24,8. Sin voz, máximo -31,4.
- **Portada:** cajas sin rótulo (LIMPIO las borra) y sin el letrero de arriba: `LIMPIO=1 VER=cam:100.03,1.62,4.95,100,1.52,0,50 SINAUDIO=1 node gen.mjs && ./snap.sh 3.8 portada`, y al PNG, `drawbox=0:0:1080:262:0x0b1c3a`.
- **Pasada:** cada 0,5 s, un cuadro antes y después de cada corte, y Q4 y P3d a 30 fps. Salieron el subrayado de "a vos." que faltaba, el panel vacío en su primer cuadro y la cola de "Media hora." fuera del borde. check: 0 errores.
- **No hechas (bajas):** "Todos, jefe." sobre el cartel, la burbuja de "Héctor no cierra nunca." sobre el cuerpo, los picos de los chalecos (vienen de personajes.js), el armazón de los lentes de Héctor, el cinturón de Rubén de costado,
  Graciela que vuelve a pasar detrás de la hoja de ruta, los puños de "se acomoda la camisa".
- **Dudoso:** voces sin oído humano. · En Q4 las manos de Héctor quedan arriba un instante después de soltar la persiana.
- **Render r1** (15 fps): 16 min 34 s, 811 cuadros, -14,0 LUFS, pico -3,2 dBTP, sin voz máximo -31,5. Mirado entero a 3,75 cuadros por segundo: sin defectos graves.

## Corrección r2 (3 medias y las bajas baratas; sin tocar voces, guion ni duración)
- **Plata:** un solo rótulo ("9 de 14, cerrados" / "$ 216.000" / "de vuelta al depósito"), quieto entre P4 y P4r: 2,5 s. Rubén levanta el paquete: "SPAGHETTI" entero arriba del rótulo.
- **Ding de "Anotado ✓":** +3 dB y la música -5 dB entre 29,02 y 29,52. Sobre 300 Hz sale ~12 dB por encima del fondo; el tramo, en -33,1 LUFS.
- **Portada:** la tapa de arriba llega a 266 px (era la línea gris): `drawbox=0:0:1080:266:0x0b1c3a`.
- **Bajas:** la mano del Ruso toca la hoja lejos de su nariz (P3d, Q3d) · Héctor con los brazos más abiertos, a la vista en todos los cuadros, y los baja mientras la persiana termina de subir · golpe de la persiana en q4 + 0,82 ·
  "Del 4 al 17" con el toque · el 0 entra a los 0,2 s, con las tres filas desde el primer cuadro, y el título del recuadro más chico · el cartel del cierre, más arriba: el pulgar no toca "14:30.".
- Voz-resto mínimo 6,9 LU (pareado). Sin voz, máximo -31,4.
- **Quedan (bajas):** B6, B8 a B14 de revision-arte-r2.md. Voces sin oído humano.
- **Render FINAL** (30 fps): 33 min 45 s, 1622 cuadros, 54,07 s, 1080x1920, -14,0 LUFS, pico -3,1 dBTP, sin voz máximo -31,5. check: 0 errores. Mirado: 5 cuadros seguidos en cada uno de los 35 cortes y el resto a 2 por segundo; sin destellos,
  texto fantasma ni cuadros vacíos.
