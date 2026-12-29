# vete-cuanto-pesa · notas del constructor (29-12)

Base: infraestructura de `vete-la-pastilla` (Coco `cocoPro`, Simón, tarjetas pegadas a la cámara) y scripts de voz de `dist-una-caja`. Set, balanza, cajas e interfaz nuevos.

## Comandos (desde reels/vete-cuanto-pesa)
- El 3D se edita en `partes/src/t-*.js`; `./mk.sh` arma `assets/tres.js` (no tocarlo). Los tiempos están en `gen.mjs` (T).
- `node gen.mjs` (MEDIR=1 stems · SINAUDIO=1 no rehace la mezcla · LIMPIO=1 portada) · `python3 medir.py` · `python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav`
- `./r.sh nombre "z+0.3 q4+1"`: solo 3D, relativo a los beats · `./cxc.sh nombre 0 0.8`: 3D cuadro a cuadro · `./pasada2.sh nombre`: con HTML, cada 0,5 s y en cada corte.
- `bash partes/portada.sh` (pide el mp4) · `FPS=15 bash paso10.sh` / `bash paso10.sh` (30 fps) · `bash wip.sh "<paso>"`. No correr `mk.sh` ni `gen.mjs` durante un render.

## Voces (44 tomas, cada una medida una vez: partes/rec/medidas.tsv; STT 80 s de 300). Nadie las escuchó
Toma, tempo y pausas recortadas en `partes/procesar.sh`. i1 suena cuatro veces; g2, g5 y g7, dos.
**Dudosas:** i12 "No te cree." (12-c; el STT oyó mal las otras tres) · b15 "Seis kilos. Esta." (el STT oye "está" en las cuatro) · g9 "¿Yo? Ah… Quince." (el STT oyó "yo a 15"; pausas recortadas a 0,40 y 0,12) · i3 (el STT de la otra toma falló en "¿Coco?") · i1 a tempo 1,14 · i19 "Comentá" (el STT oye "Comenta", como siempre).
En el cartel, "más" se puso a 1,42 s por la onda (el STT lo adelanta).

## Planos (s) · DUR 51,80 · parte 1 0-21,35 · cartel 21,35-23,89 · parte 2 23,89-49,19 · cierre 49,19-51,80 · parte 2 + cierre 27,9 s (54 %)
P1 0 (pregunta 0,12 · "Ochenta." 1,65 · cuenta 1,77/2,05/2,51) · P1i 2,93 · P1k 3,83 · P1g 4,65 (pausa 5,53-6,63) · P1f 7,80 · P2 9,93 · P2g 12,27 · P2c 14,27 · P3 15,07 (cae 15,43; plata 15,83-17,67) · P4 17,67 ("Setenta." 19,30; cuenta entera 20,05) · P4i 20,73 ·
Q1 23,89 · Q1t 26,30 ("¿Seguro?" 26,80-27,82) · Q1m 27,82 · Q1g 28,73 · Q1u 30,26 (guardado 30,56) · Q1b 31,50 · Q2 34,29 · Q2f 35,72 · Q2c 37,45 (6 → 0 38,23) · Q3 39,27 (toque 41,02) · Q4 41,69 ("Ochenta." 44,75; 47 a 45,46) · Q4g 46,04 ("Sumale nueve." 46,44) · Q4f 47,44 (38 a 47,74; guardado 48,14) · C 49,19.

## Qué cambió del plan
- **La cuenta** es una sola función (`cuentaEn`, t-ui.js) y lleva abajo de cada número de quién es: "los dos" − "Gerardo" = "Coco". Reemplaza el renglón "Coco: 15 kg". Va en y 1560 (el plan decía 1180-1420: ahí está Coco). Queda en pantalla también en los cortes a Inés y a Gerardo.
- **Mostrador en T**, con el frente más bajo: con las cajas a la altura del mostrador tapaban las bocas.
- **Q4:** Bruno no está en el encuadre madre (no entra); aparece con Gerardo en Q4g. La pausa sin música dura 0,92 s, repartida entre el madre y Q4g.
- **P3:** los renglones entran cuando la caja ya pasó. La pila tiene 6 cajas, contadas.
- **Q2c** dura 1,8 s (plan 1,1) para que se lea "6 → 0"; el rótulo va sin tilde. **Q3:** el botón se hunde, no hay dedo.
- En P1k se ve la mitad de abajo de la cara de Gerardo. En los planos cortos se esconde la columna del visor, que quedaba cortada.
- La burbuja de la pregunta está entera desde el cuadro 0.

## Correcciones propias
- Armado: la nariz de Inés contra la cara de Gerardo, visor cortado por la izquierda, la oreja de Coco sobre la boca de Gerardo, cajas tapando caras, la caja correcta escondida atrás de las otras, manos sobre "¿Seguro?", póster detrás de una burbuja.
- Pasada 1 (cada 0,5 s + cada corte): Gerardo cortado en Q1m y Q1b, el visor le tapaba la boca al de atrás, la cuenta corrida en la tablet, paneles vacíos, tilde contra el borde, puntas de dedos que atravesaban la planilla y la tablet.
- Pasada 2 (mp4 de 15 fps, cada 0,25 s y 4 cuadros por corte): Coco casi no pataleaba (ahora se menea y levanta una pata), la caja caía por detrás del rótulo. Después, render nuevo, mirado cada 0,5 s y P3 cuadro a cuadro.

## Sonido y render
Mezcla -14,0 LUFS, pico -4,9 dBTP; voz sobre el resto mínimo 9,9 LU (8,7 con máximos del tramo; mediana 23,5); máximo sin voz -30,5 (medio dB arriba del techo de -31, en un tramo). Sin sonidos nuevos.
`check`: 0 errores, 16 avisos. Render de revisión a 15 fps, 3 min 7 s. **Falta el de 30 fps:** `bash paso10.sh`.

## Dudoso
- La tablita de rangos de las cajas mide ~62 px de texto en P2; en P3, acostadas, no se leen (se lee la de arriba).
- Q3: 18 palabras en 2,4 s. Q2f: 1,7 s.
- En Q4g la cuenta tapa media caja de Gerardo y Bruno se ve a medias.
- Inés roza el borde derecho en el encuadre madre.
- El pataleo se vio a 15 fps y en cuadros sueltos: mirarlo a 30.

# Corrección r1 (29-12). Manda sobre lo de arriba
**52,0 s** · parte 1 0-21,16 · cartel 21,16-23,70 · parte 2 23,70-49,37 · cierre 2,63 · parte 2 + cierre 28,3 s (54 %). Sin voces nuevas ni STT.
P2g 12,27 ("Quince." 13,76) · P2c 14,27 · P3 15,07 · P4 17,67 · P4i 20,59 · Q1 23,70 · Q1t 24,86 · Q1m 26,44 · Q1g 27,35 · Q1u 28,88 · Q1b 30,12 · Q2 33,17 · Q2f 34,60 · Q2c 36,82 · Q3 38,56 (toque 40,98) · Q4 41,54 · Q4g 46,03 · Q4f 47,43 (38 a 48,15; "Su caja" 48,43) · C 49,37.
- **Coco a upa** (`cocoAUpa`, `apoyarMano`, `crearManoAb`): sentado sobre el antebrazo derecho, horizontal bajo la cola, con la palma abierta; la mano izquierda abierta al costado del pecho. Lo mismo con Bruno. Escala 0,63. Para que los brazos lleguen se agregaron `largo` y `largoI` a la pose en `assets/personajes.js` (solo de este reel).
- **Cajas:** la mano de Bruno va arriba de la caja equivocada mientras la empuja; la correcta la sostiene Bruno por el costado y Gerardo la agarra del otro.
- **WhatsApp:** 14 palabras (el texto del coordinador), "WhatsApp automático" en la cabecera, dedo de `dist-una-caja`, 2,4 s antes del toque.
- **Remate:** dos cabeceos con el 47 en ámbar, después 38 y "Su caja: 25 a 40 kg ✓". Gerardo sin caja en Q4.
- **Q1** arranca en "Ochenta.": se sacó la repetición de "¿Y vos cuánto pesás?" (ahora suena tres veces). De ahí salió el tiempo de la ficha (2,2 s, sin burbuja) y del celular.
- **Textos** rojo y verde: "devueltas". descripcion.txt y fuentes.md ajustados.
- **Sonido:** música cortada también en Q1g; 0,4 s antes de "Solo Coco."; ~0,3 s antes de la pregunta a Walter; suspiro real (`bsb-suspiro`); efectos bajados al techo. "Ah…", "Quince." y "Esta." con su voz.
- **Bajas:** tablet sin recuadros grises, burbuja por encima del pelo de Bruno, sombras bajo Gerardo e Inés, Walter sin corbata, collar de Simón más pegado, estetoscopio escondido cuando muestra la tablet, sin parpadeo de Coco en la pausa, boca de Bruno en Q4g, Inés más adentro.
- **No hecho:** "¿Seguro?" en la tablet de Q4 (opcional); el pecho de Simón conserva el borde dentado; Gerardo sigue cortado por la izquierda y con el visor encima; en la portada, Coco se apaga hacia abajo y "PERRO" queda junto a la mano.
- **Queda:** en 36,83-36,95 la caja le tapa la boca a Bruno; en el primer plano de 3,8-4,6 la burbuja cruza las patas de Coco.
- **Medidas:** voz-resto mínimo 9,9 LU (8,7 con máximos del tramo); sin voz, máximo -31,1; `check` 0 errores.
- `python3 cortes-mp4.py`: 6 cuadros por corte del mp4 y hojas cada 0,5 s.

# Retoque r2 (29-12; mismas voces, mismos cortes, 52,0 s)
- **P2c:** el codo de Bruno sale para abajo desde el primer cuadro; ya no le cruza la cara.
- **Q2c:** la caja arranca más a la izquierda y más abajo: la boca de Bruno queda libre.
- **P1k:** plano un poco más abierto (fov 40): Coco entero, la mano debajo y la burbuja más abajo, sin cruzarle las patas. Se ven los pies de Gerardo.
- **Boca de perfil** (`ojoLejano`, assets/personajes.js, como en dist-una-caja): línea entera.
- **Simón:** el pecho crema, más afuera, con contorno redondo y sin las dos puntas.
- **Suspiro** desde 0,45 s del archivo, 0,3 s: termina antes del corte.
- **"Su caja: 25 a 40 kg ✓"** entra en 48,25 (antes 48,43): 1,12 s en pantalla.
- **Render final a 30 fps**, posterior al último cambio: 1560 cuadros, -14,0 LUFS, pico -4,8 dBTP; voz-resto mínimo 9,9 LU; sin voz, máximo -31,1; `check` 0 errores.
- **Mirado en el mp4:** 3,8-4,7, 14,2-15,1 y 36,8-37,3 cuadro a cuadro; 10,4-11,2 y 48,1-49,4 cada dos; todo el reel cada 1 s. Los tiempos de "Corrección r1" valen, salvo el rótulo de Simón.
