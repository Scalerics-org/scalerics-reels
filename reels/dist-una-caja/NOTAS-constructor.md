# dist-una-caja · notas del constructor (28-12) · wip en reel/dist-una-caja

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). La escena 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 luces · 02 la calle (x = 100), LA CAJITA (`CAJITA`, `CB`: 0,40 x 0,31 x 0,31 m), zorra, camión con interior, playa de carga (x = 180) · 03 la cabina (x = 140), el cinturón de la caja (`CINTO_P` puesto, `CINTO_S` suelto, `PUESTO`) y la oficina (x = 220) · 04 tarjetas · 05 pantallas (`barraCamion`) · 06 personajes y poses · 07 burbujas, cámaras, PLANOS y lo que se mueve (`cajaSuelta`, `cajaGpos`, `corre`) · 08 render.
**CAM_0** es el encuadre madre (P1 y Q3); **CAM_V**, la ventanilla (P3, Q4 y Q5).

## Comandos (desde reels/dist-una-caja)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh                                  # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py ; python3 partes/pausas.py
./pk.sh nombre p1+0.4 q3+1    # solo 3D · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada (pide el mp4 final)
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"
```

## Voces (elegidas por STT, tono y onda; nadie las escuchó). STT: 86 s, 44 tomas, una vez cada una
Toma y tempo en `partes/procesar.sh`. r1, u2, g7 y n10 son el mismo archivo las dos veces.
**Dudosas:** r1 "¿Y la carga?" (01-c; suena tres segundos después del cuadro 0 en el loop y otra vez en Q3) · u2 "Ahí." (02-d; el STT no reconoció otras dos tomas) · n4 (el STT oyó "si la prometí") · g7 "¿Viene adelante?" (termina bajando: que suene a pregunta) · u8 y u15 elegidas juntas (contorno parecido: sube y cae) · r18 (el STT oye "Comenta", como siempre) · g14 y n10, con el silencio interno recortado.
Cartel: "mayorista" y "más" se ubicaron en el espectro (el STT los adelanta).

## Duración: 51,8 s
Parte 1 0-21,67 · cartel 21,67-24,05 · parte 2 24,05-49,10 · cierre 2,73. **Parte 2 + cierre 27,78 s = 54 %.**
P1 0 (r1 0,04 · u2 1,02) · P1i 1,93 ("¿Sola?" 2,35) · P1n 3,10 · P2a 6,71 (puertas) · P2i 7,39 (TOC 8,05) · P2c 8,51 ("Perdón." 8,81) · P2j 9,72 (TOC 10,18) · P2m 10,44 · P3 11,06 ("¿Viene adelante?" 11,80) · P3u 12,97 (pausa; "Atrás se mareaba." 13,39) · P3g 14,75 · P4a 15,57 (partida) · P4r 18,64 (plata a la vista 3,0 s; Nico 19,26; stinger 21,15) ·
Q1 24,05 · Q1c 25,27 ("Te faltan" 26,63-28,41) · Q1b 28,41 (r13 30,62) · Q2c 32,39 (toque 34,05) · Q2g 34,25 · Q2d 35,81 ("Sale el miércoles" 36,47-37,42) · Q3 37,42 · Q3c 39,01 (puertas) · Q3p 39,77 · Q4p 40,69 · Q4 42,03 · Q5 44,94 ("¿me llevás?" 45,28; pausa 46,58) · Q5u 47,08 ("Te faltan diez mil." 47,28) · Q5x 48,44 · C 49,10.

## Qué cambió del plan
- **P1:** Nico va del lado del Ruso, un paso atrás: si no, tapaba la cajita. Así en el plano a dos la caja queda entre Rubén y Nico. La caja mide 0,40 m (el máximo que daba el plan).
- **P2a:** las puertas se ven cerrarse desde adentro, con Rubén y Nico afuera.
- **Q3c (plano nuevo, 0,76 s):** Rubén y el Ruso empujan las puertas; con el encuadre madre las hojas los atravesaban. No está el "Rubén asiente".
- **P3, Q4 y Q5:** sin volante a la vista (tapaba la caja); la cabina está cortada como maqueta. La cinta del cinturón cruza la etiqueta: se lee "ACEITU…S".
- **P3g:** corta mientras el Ruso le alcanza la caja; el pase de manos no se ve entero.
- **Q5x:** en vez de la calle corriendo por la ventanilla (Nico quedaba tapado por el Ruso), se ve de afuera: el camión sale de cuadro y Nico queda contando con los dedos.
- **Q1c:** hasta que entra "Te faltan $ 10.000" ese lugar muestra "Tu pedido $ 2.000"; en Q2d, el mínimo mientras se llena la barra. Un casillero del camión = $ 1.000.
- "ACEITUNAS" en verde oscuro (el de marca no se leía sobre crema).

## Mezcla y render
Voz-resto mínimo 14,8 LU (9,4 con máximos del tramo; mediana 27,9); sin voz, máximo -31,8. La música se corta en P3u y en la pausa de Q5 (de -38 a -56 dB). Mp4: -14,0 LUFS, pico -3,0 dBTP, lineal. check: 0 errores.
El render dejado es de revisión (15 fps); el que se entrega va a 30: `bash paso10.sh`.

## Pasadas propias
- Armado: el volante y una rueda tapaban la caja, Nico tapaba la caja en P1, textos fuera de los recuadros en las pantallas, las hojas del camión atravesaban la carga, la mano de Nico atravesaba la puerta de la cabina, pizarra cortada en la oficina (sacada).
- Pasada 1 (cada 0,5 s) y un cuadro antes y después de cada corte: caja cortada por el borde en P2, la caja tapaba a Graciela en P3g, parpadeos con la boca abierta o en el corte, "11 cajas" con $ 7.000, Nico no se veía en Q5x (plano nuevo).
- Pasada 2 (mp4, cada 0,25 s, y 8 cuadros alrededor de los cortes y cambios): la cabeza de Graciela se hundía detrás de la puerta, dos parpadeos a la vez, "$ 27.000" tocaba el borde al rebotar, rendija entre las puertas cerradas, el tilde con $ 11.000.

## Dudoso
- La cajita en el cuadro 0 mide ~130 px de ancho: se lee, pero es chica (es el chiste); la burbuja y el título la acompañan de cerca.
- En P1 y Q3 el Ruso y Nico quedan muy juntos, con la nariz del Ruso contra la oreja de Nico.
- P3g: el brazo del Ruso se ve apenas y la caja le tapa la boca a Graciela 0,2 s.
- En P3/Q4/Q5 el Ruso está de perfil y muy cerca de cámara.
- Q2c, 1,7 s: tres precios y un botón; se lee el título y la harina.
- La cinta le tapa dos letras a "ACEITUNAS".
- Nadie escuchó las voces.

# Corrección r1 (28-12; arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba
**51,8 s** · parte 1 0-20,99 · cartel 20,99-23,37 · parte 2 23,37-49,07 · cierre 2,73 · parte 2 + cierre 28,4 s = **55 %**. Beats en `T` (assets/tiempos3d.js). Sin voces nuevas ni STT.
- **Cajita:** 0,50 x 0,36 x 0,36 m, al borde del piso; ~205 px en el cuadro 0, el nombre abajo y grande, las aceitunas arriba. Nadie la pisa en P1 ni P1n; Nico y el Ruso, separados. Mismo encuadre en Q3, sin la cajita asomando.
- **Ventanilla (CAM_V):** encuadre nuevo, sin el Ruso: la caja ~460 px, el asiento, la ventanilla y Graciela o Nico. El Ruso contesta siempre en primer plano (P3u, Q4u nuevo, Q5u): la burbuja ya no le tapa la cara y mira el asiento en Q5u.
- **Cinturón:** cinta ancha y plana (`cintaPlana`), del parante a la caja, cruza por el tercio de arriba; "ACEITUNAS" libre. Suelto (`CINTO_S`): una curva blanda sobre el asiento.
- **Entrega (P3g):** dos brazos enteros (`MANOS_G`) que entran desde el volante, agarran y levantan la caja.
- **Ruso:** chaleco sin bordes rasgados y pelo pegado al cráneo (cambios en assets/personajes.js, solo de este reel).
- **Graciela** apoya la mano sobre la caja (P4a); su celular muestra "Tu pedido · Aceitunas" (Q1) y el camión lleno (Q2g).
- **Barra-camión:** 6 casilleros de $ 2.000; sin "11 cajas". "Te faltan $ 10.000": navy, verde y crema, sin naranja.
- **Celular de Rubén:** "Pedido sin cerrar · Rotisería Graciela · Le faltan $ 10.000" (sumado a fuentes.md y descripcion.txt), con una mano entera.
- **Panel:** "12 pedidos · un solo reparto", 1,9 s, el $ 27.000 desde el primer cuadro. **Lo que llevás siempre:** +0,5 s.
- **Sonido:** stinger -31,1 LUFS; "Te faltan" más fuerte; el TOC de Q3p con la caja que cae; sin rueditas; ~0,4 s antes de "Atrás no hay lugar."; "Me olvidaba." +0,2 s.
- **Bajas:** "¡TOC!" en pantalla, dos cajas de arroz, tres comercios nuevos en la pared, Nico con carpeta, parpadeos solo cerrados o abiertos, "mayorista" más chico, sin manos por debajo de las puertas. Portada con "Martes, 8:00.".
- **No hecho:** delantal de Graciela y pulgar del celular de P4a (chicos en pantalla); en P3g la mano del Ruso tapa parte del nombre mientras levanta la caja; la burbuja de "Una de aceitunas." se sigue yendo con el corte (el celular ya lo muestra).
- **Medidas:** voz-resto mínimo 11,8 LU (6,9 con máximos del tramo; mediana 27,2); sin voz, máximo -31,3; pausas de P3u y Q5u con la música cortada (-56 dB). check: 0 errores.
- **Render a 30 fps:** 6 min 52 s, 1554 cuadros, 51,8 s, -14,0 LUFS, pico -3,1 dBTP, lineal. Posterior al último cambio. Pasada propia cada 0,5 s y los cortes (sobre snapshots, antes de los últimos retoques) y 8 cuadros seguidos en cada corte y cambio del mp4 final.
- Queda: entre dos burbujas de distinto personaje hay un cuadro sin burbuja (4,73, 29,40 y 37,77).

# Retoque r2 (28-12; mismas voces, misma duración 51,8 s y mismos cortes)
- **P4a:** Rubén con bigote y cejas: `deNuca(per, cam)` recibe la cámara de esa mitad (`camB`). Nico y Graciela no usan `deNuca`; sus ojos y boca ya se ajustaban con la cámara de cada pasada.
- **Chaleco del Ruso:** una sola pieza hecha a medida del torso (en 06, `chaleco: null` en la config), con sisa, ribete continuo y franjas pegadas a la misma superficie.
- **Q3:** Nico 14 cm a la izquierda; la nariz del Ruso queda separada también cuando mira para arriba.
- **Boca de perfil** (assets/personajes.js, `ojoLejano`): línea entera, sin astillas.
- **Cinturón:** cinta continua del parante a la tapa y de la tapa al frente, sin punta; suelto, la lengüeta en la punta de la cinta. En P3g las manos llegan antes de que se suelte.
- **Celular de Graciela (Q2g):** "+ Harina, + Aceite, + Arroz", sin importe.
- **Burbujas:** 4,73, 29,40 y 37,77 pasan directo. Celular de Rubén (Q1b) más abajo: la boca queda libre.
- **No hecho:** delantal en bloques, pulgar de P4a, chip sobre "ROTISERÍA", carpeta de Nico en la vereda, "Sale el miércoles" 0,8 s (los cortes no se tocaban).
- **Render final (30 fps):** 6 min 5 s, 1554 cuadros, 51,8 s, -14,0 LUFS, pico -3,1 dBTP; check 0 errores; posterior al último cambio. Pasada cada 0,5 s (antes de la última versión del chaleco) y planos tocados, cuadro a cuadro en el mp4.
