# tienda-carrito · notas del constructor (06-12)

Proyecto con la forma de tienda-paysandu: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: se reusaron de tienda-paysandu el
depósito de Casa Pao (piso, paredes, franja, pared de cajas, estantería, mesa de despacho), el living de Graciela, Paola,
Mica y Graciela, el celular, las tarjetas pegadas a la cámara (globos, rótulos), la cámara por planos y las utilidades de
pose. Se sacaron el mapa, el reloj, el carro, la impresora, la mochila, la lámpara luna, las etiquetas y el marcador.

## Objetos nuevos (assets/tres.js)
- **Carrito de compra** (`crearCarrito`): canasto de rejilla con la trompa más ancha arriba (planos con textura de alambre
  y alphaTest, `quad` con UV por celda de 6,2 cm), marco de tubos, chasis con bandeja, 4 rueditas con horquilla, manija y
  paragolpes verde de marca. Se fusiona una vez y se instancia (`InstancedMesh` por material): **22 instanciados + el de
  Graciela** (`carroGra`, con la caja de la freidora, la de copas, un regalo y el cartelito "Invitado · $ 4.380") + el
  carrito vacío de Mica (`carroVacio`). Contenido de cada uno con semilla (cajas de freidora, de copas y regalos, también
  instanciadas). `ponerCarritos` mueve/encoge instancias: en Q3 se van 9 (salto + encogen, escalonados), en Q5 2 más.
- Cajas "FREIDORA DE AIRE" y "SET DE 6 COPAS" (texturas canvas), regalos kraft con cinta verde.
- **Calendario de pared** en el pilar (canvas: DICIEMBRE 2026, el 1 en martes; "p1" = 24 y 25 tachados y el 26 con
  círculo, "q4" = el 18 en verde). **Guirnalda** verde con bolitas crema debajo de la franja.
- **Freidora de aire** (la de tienda-tenes-stock) en la mesita del living con la caja abierta y la caja de copas (Q4).
- **Tablet de mano** de Paola (vertical, `crearCelular` 0,20 × 0,28): Carritos abandonados 23 / Recuperados 0 → 9 → 11.
- Pantallas del celular de Graciela: carrito, llamada entrante "Nieta", paso 1 (nombre + WhatsApp ✓), mensaje "te
  guardamos tu carrito" con "Terminar mi compra", Pagado ✓ $ 4.570, grabando audio.

## Comandos (desde reels/tienda-carrito)
```
TOMAS="a b c" bash partes/reintentar.sh        # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                      # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                         # assets/voice/ desde las tomas elegidas
node gen.mjs                                    # todo; SINAUDIO=1 sin mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                                # voz contra resto por tramos de 0,5 s (después de MEDIR=1)
./snap.sh "t1,t2,…" nombre   ·   ./pv.sh "t1,t2,…" nombre (solo 3D)
bash paso10.sh                                  # paso 10 → renders/tienda-carrito-final.mp4
```

## Voces (partes/procesar.sh) · Paola Aoede · Mica Zephyr · Graciela Gacrux · cartel Rasalgethi (toma de contable-papeles)
Elegidas por STT y duración (no se escucharon): mi1 01-mica-b · pa2 02-paola-b (hueco) · g1 03-graciela-c (hueco, atempo
1,1) · g1c = la cola de 03-graciela-c desde 3,66 s · g2 04-graciela-c · g3 05-graciela-c (filtro de chat) · pa3
06-paola-a · mi2 07-mica-c · pa4 08-paola-b · g4 09-graciela-a (hueco) · pa5 10-paola-a (3 huecos) · g5 11-graciela-b
(el STT no oye "Pao") · pa6 12-paola-c · mi3 13-mica-c (STT "Hilos de carnaval") · pa7 14-paola-c · pa8 15-paola-b
(atempo 1,13). Para escuchar: "Ni idea" (el STT oye "idea"), "Pao, llegó", "¿Y los de Carnaval?".

## Tiempos (gen.mjs) · 47,5 s
- parte 1 0-20,15: P1 0 (cuadro 0) · P1i 2,77 tablet · P2 4,27 living · P2i 5,02 carrito en el celular · llamada 8,78 ·
  P2c 9,28 "¡Hola, mi amor!" · P2b 10,68 cartelito · P3 11,43 (26 de diciembre) · P3i 14,10 calendario · P3c 15,15
  ("¿Para la del año que viene?" en 15,30; 0,6 s de silencio antes) · P4 17,09 · Mica se sube 19,60
- cartel 20,15-22,45
- parte 2 + cierre 22,45-47,5 (25,05 s, 53 %): Q1i 22,45 · llamada 24,69 · Q1c 25,14 · Q2 26,54 (22:40) · Q2i 27,24 ·
  Terminar 30,76 · Pagado 30,91 · Q3 31,61 · se van 32,82 · Q3i 34,51 (contador) · Q3m 36,51 cajitas · Q4 37,76 · Q4b
  40,30 "De esta." · Q5 41,70 · empuja 43,86 · QC 44,46 (3,04 s)

## Sonido
Mezcla -14 LUFS, pico -4,7 dBTP. Voz contra resto: mínimo 5,8 LU en el tramo 31,0 (es la cola de "¡Justo! Eso iba a
preguntar." en la ventana de 400 ms, con la música de fondo); el resto ≥ 6. Sin voz: máximo -32,5. Sumados bsb-ring
(dist-camion) y bsb-rueditas (dist-armado), ya acreditados en fuentes.md.
La mezcla final se cambió (dings y papel más bajos) DESPUÉS de lanzar el render: el MP4 final lleva el audio de la
mezcla nueva remuxada sobre el video del render (ver abajo).

## Pasadas de snapshots
- Pasada 1 (capa 3D): P1 con Paola tapando todo y Mica chiquita → Paola más atrás y cámara más lejos; P3 y P3c demasiado
  cerca (cara cortada, globo sin lugar) → cámaras más abiertas; P4 con Mica cortada en el borde → Mica a la izquierda del
  carrito y cámara 3/4 desde la derecha, más lejos; Q3m con la cámara dentro de la cabeza de Mica → se esconden los
  personajes y la cámara sube; el celular de Graciela no se veía en la oreja → va en la mano.
- Pasada 2 (todo, 34 cuadros): globos de Mica/Paola tapados por el chip "Jueves 17, 9:00." → globos más abajo y cámara de
  P1 apuntando más alto (los personajes bajan en el cuadro); el globo de audio de P3 pisaba el chip → más abajo.
- check: 0 errores.

## Lo que sé que quedó flojo
- Mica en P1/Q3 queda chica al fondo y el globo de "¿y estos quiénes son?" tapa parte de su cabeza.
- En P4/Q5 Paola queda detrás de Mica (se ve su cabeza al costado); el empujón final es corto (0,7 s).
- Q3m (las 9 cajitas en la mesa) es un plano correcto pero chato.
- La tablet en el cierre queda debajo de la tarjeta CARRITO (no se lee "Recuperados 11" ahí; sí en Q5).
- Las tomas se eligieron por STT, sin escuchar.

## Render y portada
- Render `renders/tienda-carrito.mp4`: 20 min 17 s (1425 cuadros, 2 workers, SwiftShader). Audio final: la mezcla nueva
  remuxada (`renders/tienda-carrito-audio.mov`, paso10.sh ya apunta ahí) → `bash paso10.sh` →
  `renders/tienda-carrito-final.mp4`: 47,5 s, -14,0 LUFS, pico -4,6 dBTP. Hoja: `renders/hoja-final.png`.
- Portada: `VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs && FULL=1 flock /tmp/hyperframes.lock node prev.mjs 1.2
  renders/prev/por` → `portada-src/fondo-limpio.png` (los carritos, Mica empujando el de Graciela, Paola con la tablet);
  después `SINAUDIO=1 node gen.mjs` y, desde la raíz, `node herramientas/portada.mjs tienda-carrito` → `portada.png`
  ("23 carritos llenos." / "¿Quiénes son?" / sello TIENDAS ONLINE).
- Si se re-renderiza: antes, `node gen.mjs` (normal) y volver a poner `IN=renders/tienda-carrito.mp4` en paso10.sh.

## Corrección r1 (06-12, sobre revision-arte-r1, revision-sonido-r1, revision-guion-r1)
**Altos de arte**
- Patillas de los anteojos de Graciela: se esconden en cada cuadro (`PAT_G`, después de `ojoLejano`); queda solo el aro.
- La llamada: ya no se lleva el celular a la oreja (el puño se metía en la cara y el celular era un palito): atiende en
  altavoz, con el celular delante (la misma pose de "graba"), y la pantalla dice "Nieta · En llamada · 0:0x".
- Los 9 que se van: salen RODANDO (`salida()`: avanzan al pasillo, giran la trompa a cámara y se van por abajo del cuadro),
  escalonados cada 0,3 s, 1,2 s cada uno; son la columna de adentro (7), uno del medio por el hueco del de Graciela y el de
  Graciela (estacionado en el pasillo en Q3, no lo agarra nadie). Nuevo plano general Q3w para verlo.
- P1/Q3: P1 reencuadrado (cámara 3/4 desde la izquierda, más baja): Mica entera empujando el carrito de Graciela hacia
  cámara (se ven las rueditas), Paola a la derecha sin taparla; el globo de Mica con la cola a ella. Q3: plano medio de las
  dos al fondo del pasillo (Mica grande) y después el general de los carritos que se van.
**Guion**
- Paso 1 de la tienda: nombre, "Tu WhatsApp, para avisarte de tu compra" y "Departamento: Montevideo" (por eso el aviso
  sabe el envío). El carrito de Graciela lleva la caja de la freidora y la de copas (sin el regalo). Q5: inserto de la
  tablet "Recuperados 11 ✓ de 23" + rótulo "Recuperados: 9 → 11 / de 23" bajo "Volvieron hoy.".
**Ritmo y sonido**
- Pausas: 0,38 s antes de "Ni idea.", 0,36 s antes de "Esos vuelven para Carnaval.", 0,32 s (con el corte al inserto) antes
  de "Volvieron hoy.", 0,3 s antes de "Graciela, Lucía, Rodrigo…".
- Insertos del celular: en P2i se resalta la freidora, las copas y el total + botón con cada toque (3 cambios); en Q2i se
  resalta "Envío a Montevideo: $ 190 / Llega el viernes 18" cuando dice "¡Justo!" y el rótulo pasó abajo.
- Cierre 3,0 s (pa8 con atempo 1,2) con 0,2 s de aire al final. SFX de acción +3 dB (techo -31 respetado); carritos: una
  ruedita + un golpe metálico por carrito que se va (sin pops). g5 = 11-graciela-a (con "Pao", hueco recortado).
- Medido: sin voz máximo -31,2; voz-resto mínimo 1,7 LU en 23,0 (es el arranque de "¿Y el envío…" en la ventana de 400 ms,
  con las teclas de los campos; el resto de los tramos con voz ≥ 6).
**Medios de arte**
- Mica ya no levita: P4s es un corte a ella ya sentada en la trompa. Carrito vacío a la derecha del pasillo y Paola a la
  izquierda (ya no queda detrás de Mica); P4/P4s/Q5 más abiertos (nadie cortado en el borde); el empujón (Q5p) en 3/4
  desde la derecha, 0,75 s.
- Globos de los insertos del celular arriba (y 150) con el celular más abajo; rótulos abajo. Mica escondida en el inserto
  de la tablet; Paola escondida en P2b (el cartelito) y P2b desde más arriba.
- Q3m: 9 cajitas en 3 × 3, cámara que las encuadra; aparecen cada 0,05 s.
- Alambre más grueso y menos denso (celda 7,8 cm, barras de 11/64): menos moiré.
- P3c: la ceja de Paola sin la asimetría alta; Paola más lejos del carrito (no lo atraviesa). Expresiones de la parte 2
  con cejas arriba (contentas). Cuello de Mica más corto. Calendario sin cruces antes del 26. "Pagado" tapa del todo lo de
  abajo. Botones de la llamada con "Rechazar"/"Atender". Línea final "El carrito que vuelve solo". Sin tablet en el cierre.
- Portada: fondo limpio nuevo (VER=portada): Mica de frente en el pasillo entre las dos filas de carritos llenos, Paola
  afuera.
**No tocado:** el "SCALERICS" chico de la portada (y ≈ 1656) es de la plantilla compartida `herramientas/portada.html`;
  la falda en bloque de Graciela; el cartel de la pared cortado por el título en el cuadro 0.
**Render r1:** 19 min 10 s · `renders/tienda-carrito-final.mp4` 49,07 s, -14,0 LUFS, pico -4,5 dBTP (paso10.sh vuelve a leer
`renders/tienda-carrito.mp4`). Portada rehecha con el fondo limpio nuevo.

## Corrección r2 (06-12, sobre revision-arte-r2, revision-sonido-r2, revision-guion-r2)
- **La barra en el lente derecho de Graciela era el PUENTE de los anteojos** (venía corrido 3,5 cm y se metía en el lente; ni
  centrado entraba). Se esconde (con las patillas); quedan los dos aros. Verificado en primer plano con prev.mjs (Q2 27,0 s).
- **Carritos que salen:** el contenido ahora va DENTRO del canasto (cajas apoyadas una sobre otra, sin pilas flotando sobre
  la manija) y viaja con la misma matriz del carrito; el de Graciela sale primero (despeja el pasillo); salen cada 0,4 s y en
  1,0 s, así ninguno alcanza al anterior ni roza a los estacionados (los de adentro avanzan al pasillo libre; los del medio
  pasan por el hueco que dejó el de adelante).
- **Inserto de la tablet (Q3i):** ningún carrito pasa por delante (el de Graciela, que era el que barría la cámara, ya se fue).
- Cartelito del carrito de Graciela: cuelga POR FUERA de la trompa (sin rejilla encima): "Invitado · $ 4.380" en la parte 1,
  "Graciela · Pagado ✓" en la parte 2. Sin la placa verde lisa del asiento. P2b de frente y más bajo: la caja "FREIDORA DE
  AIRE" (arriba, sobre la de copas) y "SET DE 6 COPAS" se leen.
- Q3m: exactamente 9 cajitas en una pila de 3 × 3, encuadre cerrado (sin el mantel vacío), aparecen cada 0,08 s; Q3m arranca
  0,15 s antes.
- Contador con el monto real acumulado (4.570 → 6.860 → … → 26.100 → 31.240) y arranca con el inserto; renglones de la
  tablet más compactos: los rótulos ya no tapan "$ 1.490".
- Mica: sin el cúter (era la "mota negra") y el chaleco 3,5 % más afuera del torso; manos en la manija (más cerca del carrito);
  Q5p más abierto (la cara entera).
- Sonido: pops de las 9 cajitas cada 0,08 s y -2 dB (sin voz máximo -31,4); "¿Para la del año que viene?" 0,05 s más tarde
  (pausa ≥ 0,6). Recortes: Q1 -0,3 s, Q5p -0,25 s, cierre del empujón -0,2 s. Voz-resto mínimo 6,9 LU.
- "Pagado ✓" con fondo navy opaco (sin "Terminar mi compra" fantasma). descripcion.txt: "su nombre, su WhatsApp y su
  departamento".
- La explicación del tramo 23,0 s de r1 (voz-resto 1,7) estaba mal: era la cola del narrador del cartel en la ventana de
  400 ms; con los cambios ya no aparece.
**Render r2:** 19 min 15 s · 48,38 s, -14,0 LUFS, pico -3,8 dBTP. Portada rehecha (el fondo cambió por los carritos).

## Corrección r3 (acotada, 06-12)
- Los carritos que salen se esconden apenas arranca el inserto de la tablet (desde Q3i) y no vuelven: en Q3i y Q3m no hay
  ninguno cerca de la cámara (revisado cuadro por cuadro 35,8-38,2 a 30 fps sobre el render final).
- Q3m: son 9 cajitas (verificado a tamaño completo en 37,8); ahora con más giro entre sí para que se cuenten. Las "dobles"
  del fondo son las cajas de la pared del depósito, no regalos.
- Graciela en Q2 y Q4: cejas arriba con el interior levantado (ang +0,5, alto 0,75), ojos menos entrecerrados; verificado en
  primer plano sin globos (LIMPIO) en 39,0.
- Mica: las sisas del chaleco un 12 % más grandes (sin dientes en los hombros).
- Sonido: las ruedas de los carritos que arrancan después de Q3i ya no suenan (y las que vienen de antes se cortan en Q3i).
  Voz-resto mínimo 6,9 LU; sin voz máximo -31,4.
- Render r3: 48,38 s, -14,0 LUFS, pico -3,9 dBTP. Portada sin cambios (su fondo no cambió).
