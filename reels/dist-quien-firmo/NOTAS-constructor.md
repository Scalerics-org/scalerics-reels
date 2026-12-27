# dist-quien-firmo · notas del constructor (27-12) · wip en reel/dist-quien-firmo

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades y luces (dep, frio, mesa, cal) · 02 depósito (x = 0), camión, vereda del súper (x = 100) · 03 tarjetas · 04 objetos: EL GARABATO (`GAR`, `garabato`, `puntaGar`), papeles, carpeta, manos cenitales, pallet y cartón ·
05 pantallas (celular a pantalla llena, celulares chicos, monitor) · 06 poses · 07 burbujas, cámaras y PLANOS · 08 render (`enDeposito`, `enVereda`, `enMesa`, `sacarFoto`, `globos`).
**CAM_0** es el encuadre madre (P1, P3, P6, Q3, Q5) y **CAM_4** el del martes (P4, P4c, Q1). El garabato es UN dibujo: remito, vacaciones y fajo lo toman de `garabato()`, en el mismo lugar y tamaño (`F_Y`, `F_S`).
La foto es un cuadro real de Q2f (`sacarFoto`, una vez al arrancar). `assets/personajes.js` = el de taller-mas-o-menos + el Ruso (dist-camion), `ojoLejano` de vete-la-pastilla y `chalecoHombro` (nuevo: el chaleco pasa por afuera del hombro, antes quedaban púas).

## Comandos (desde reels/dist-quien-firmo)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 partes/ts.py p1+0 q5-0.1)" s ; ./snap.sh "$(python3 cortes.py)" cortes ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; bash wip.sh "<paso>"
```

> **Mandan los tiempos y decisiones de "Corrección r1" (al final).**

## Voces (elegidas por STT, duración y espectro; nadie las escuchó). STT: 126 s, 64 tomas, una vez cada una
h1, r6, n7, r8 y u10 vuelven en la parte 2 (r8, además, en P4): es el mismo archivo.
- **Recortes para entrar en 52 s:** la 02 sin ", Héctor" (02-b) · la 13 queda en "¿Quién firmó?" · la 23 es toma nueva con la frase corta "Comentá FIRMA y te mando cómo funciona." (23-f; "para tu distribuidora" va en la tarjeta).
- **Dudosas:** r6 "¿Quién firma así?" (06-d; el STT oye "quién firma sí") · n7 (oye "me firma las") · r23 ("comenta", como siempre) · r19 (19-e, dicha con una pausa antes de "sos vos", recortada).
- Tempos más altos: n7 1,22 · narrador 1,24 · n9 y u10 1,18. Escuchar que no suenen apuradas.

## Duración: 51,97 s
Parte 1 0-22,75 · cartel 22,75-24,90 · parte 2 24,90-49,27 · cierre 2,70. **Parte 2 + cierre 27,1 s = 52 %.**
P1 0 · P2 3,19 (gira 4,51) · P2r 5,70 · P3 6,93 · P3i 9,03 (firma 9,19-9,97, los dos juntos 10,31-11,17) · P3n 11,17 · P4 13,11 · P4b 14,38 (tres firmas, carpeta 15,44, cerrada 15,84) · P4c 16,26 · P5 16,72 (pausa 0,44, "Donde…" 18,34, cartón 19,59) ·
P6 20,51 (plata 20,53 y 21,33) · P6r 21,46 · Q1 24,90 · Q1i 27,21 · Q1z 28,51 · Q2 29,13 · Q2c 29,88 · Q2f 31,42 (flash 31,90) · Q2e 32,12 · Q3 33,27 · Q3i 34,39 (entrega 35,37) · Q3r 36,57 · Q3f 38,91 · Q3h 40,63 (pausa 0,62) · Q4 42,39 · Q5 43,81 ·
Q5i 45,63 (frena 45,93) · Q5r 46,27 · Q5n 47,71 (pausa 0,44) · C 49,27.

## Qué cambió del plan
- **P4 dura 3,6 s y no 2,4:** general (1,3) → cenital con tres firmas y la carpeta que se cierra (1,9) → el Ruso se la lleva y las cajas quedan (0,5). Sale del recorte de voces, no de P6.
- **El cartón** no está "de canto" sino dado vuelta arriba de las cajas, abajo del mate; Rubén levanta el mate y cae de frente.
- En los dos pescados juntos la hoja de vacaciones queda arriba y el remito asoma por abajo: las dos firmas, una sobre la otra, mismo tamaño.
- La burbuja de Héctor por teléfono lleva una franja "Súper Héctor" (sin sonido se sabe quién habla) y va sobre las cajas, con la cola al celular; en P6 va arriba.
- "Una foto." y "¿Quién firma así?" (Q3) arrancan 0,3-0,4 s antes del corte. "Dame." de P4 y Q5 termina sobre el cenital.
- "Nombre, firma, foto, hora" va en la cabecera del celular, no en un rótulo. La plata, en dos rótulos apilados.
- "DISTRIBUIDORAS" va a 98 px: catorce letras no entran más grandes en un renglón.

## Dudoso
- Entre "¿Por quién?" y el inserto hay un corte seco al cenital: el fondo son las mismas cajas.
- Q4 informa sin chiste (1,4 s). · La mesa de la parte 2 aparece donde estaba el pallet, sin explicación.
- En P1 el garabato en la mano de Rubén se ve chico; se lee recién en el inserto.

## Mezcla y render de revisión
Voz-resto mínimo 6,3 LU (mediana ~22); sin voz, máximo -31,5. Mp4: -14,0 LUFS, pico -3,1 dBTP, loudnorm lineal. check: 0 errores. 15 fps, 780 cuadros, 51,97 s.

## Pasadas propias
- Armado: el remito y las vacaciones tapaban la boca de Rubén, rótulos de plata sobre la cara, perfiles de espaldas, monitor cortado, "Entregado 10:52" fuera de su botón.
- Pasada 1 (cada 0,5 s desde 0): "DISTRIBUIDORAS" cortado, cola del globo de teléfono, cartón cortado en P6r, celular de Q3r tapado por la mesa, "24 cajas" pegado al precio, puños en el aire.
- Pasada 2 (un cuadro antes y después de cada corte, y el mp4 a 3 por segundo): el remito cortado al girar, "ENTREGADOS" tapado por el brazo, púas de los chalecos, el globo de "Donde la firmaste." sobre las caras al bajar la cámara, la foto de Q3f cortada.

# Corrección r1 (las tres revisiones + decisiones del coordinador). Mandan estos tiempos
**52,0 s** · parte 1 0-22,99 · cartel 22,99-25,14 · parte 2 25,14-49,23 · cierre 2,77 · **parte 2 + cierre 26,9 s = 52 %**. Voces sin tocar (ni tempo ni STT).
P4b 14,38 · P4c 16,42 · P5 16,84 ("Donde…" 18,46, cartón 19,71) · P6 20,55 (plata hasta 22,99: 2,4 s) · P6r 21,50 · Q1 25,14 · Q1i 27,45 · Q1z 28,61 · Q2 29,23 · Q2c 29,91 · Q2f 31,45 (flash 31,93) · Q2e 32,15 · Q3 33,23 · Q3i 34,35 (entrega 35,33) ·
Q3r 36,53 · Q3f 38,87 · Q3h 40,59 · Q4 42,35 · Q5 43,77 · Q5i 45,59 · Q5r 46,23 · Q5n 47,67 · C 49,23.
- **Firma de Lucía:** un solo trazo (`OLA`), a escala pareja, en los cuatro planos.
- **Fajo del martes:** Rotisería Graciela, Cafetería Marta y Súper Héctor (`REMITOS`, en 04). El cenital va frío (luces `mesaF` + `TINTE`) y con el chip "Martes, 7:00.". ENTREGADOS, 0,2 s más.
- **P3n:** Nico tiene en alto la hoja firmada, al lado del remito de Rubén.
- **P6:** un solo rótulo desde el corte y sin el cartón; "$ 28.800" queda en el remito y en el monitor. `fuentes.md`: los $ 172.800 son seis entregas distintas.
- **Burbujas sobre insertos:** franja con el nombre (Nico, El Ruso, Rubén). "¿Quién firma así?" ya se ve sobre el celular.
- **Q4:** chip "Fin de mes.". · **Q3:** el celular no se levanta de la mesa: corte directo al inserto. · **Héctor (Q3h):** lo toma por el borde de abajo; "Entrega del martes" arriba de la foto.
- **Bajas de arte y guion:** mate más abajo y con la mano a la vista, cejas y pupila de Nico, cámara del cartón más abierta, visor con borde y sin pisar el cartel, giro de Héctor en 0,42 s y hablando por teléfono, mesa a la vista en Q1z, camión con otros pallets,
  celular del Ruso con la mano, "Sin saber quién recibió" más chico, remito más bajo en P1, "FIRMA" centrada.
- **Sonido:** cartel con los tiempos del espectro (con 0,79, más 1,44), sin birome en Q5i, obturador en el flash y con la cama abajo, stinger +5 dB y 0,2 s más antes del cartel, firma de P3 continua y más alta, golpes sin la cabeza muda, roce en lugar de birome en el vidrio,
  "Salí bien." solo con el aviso al principio, 0,06 s más de cola.
- **No hecho:** la cola del final llega a 0,18 s y no a 0,3 (tope de 52 s) · tempo de "¿me firmás las vacaciones?" igual (no hay 0,2 s libres) · B7 de guion ("Recibí conforme" con apoyo débil): es un renglón dibujado.
- **Pasada propia:** cada 0,5 s desde 0,25 y un cuadro antes y después de cada corte, sobre snapshots; después, el mp4 a 30 fps.
- **Render final (30 fps):** 6 min 3 s, 1560 cuadros, 52,0 s, -14,0 LUFS, pico -3,1 dBTP, lineal; voz-resto mínimo 6,3 LU; sin voz, máximo -31,4. check: 0 errores. Posterior al último cambio. Mirado con `python3 cortes-mp4.py` (8 cuadros seguidos en cada corte y cambio): sin destellos, texto fantasma ni cuadros vacíos.

# Retoque r2 (mismas voces, textos, duración y planos)
- **Mate (P5):** la mano llega, lo toma y lo sube por la izquierda, siempre arriba de las cajas (`mateU`, `agarra`). El cartón, un 4 % más angosto y a la izquierda: ya no toca el celular.
- **Cartel:** "más tarde…" entra de una (completo en ~24,58) y el iris abre en 24,97.
- "Una foto." del ancho de la cabecera · mate de Q3 en el mismo lugar que en P1 (la bombilla lejos de Nico) · celulares de Q3h más arriba (Rubén) y 20 % más grande (Héctor) · cejas de Nico más claras en Q5n y sin el brillo del ojo lejano · acercamiento leve en "Reparto de hoy" ·
  cama más baja bajo la firma de P3, roce del dedo más alto · guion.txt: chip "Jueves" después del rubro y "Entrega del martes" sin tilde.
- **No hecho:** "Dame." de P4, chip en Q5, cola final (sin margen de duración); foto ampliada quieta 0,9 s.
- **Render final (30 fps):** 1560 cuadros, 52,0 s, -14,0 LUFS, pico -3,1 dBTP, lineal; voz-resto mínimo 6,3 LU; sin voz, máximo -31,4. check: 0 errores. Posterior al último cambio; los planos tocados, mirados cuadro a cuadro en el mp4. Queda un cuadro (31,17) en que asoman la "S" y el "2" de la cabecera mientras crece "Una foto.".
