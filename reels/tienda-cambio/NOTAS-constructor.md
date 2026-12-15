# tienda-cambio · notas del constructor (13-12)

Proyecto con la forma de tienda-carrito: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`. De tienda-carrito se reusaron Paola, Mica, Graciela,
el living, los celulares, las tarjetas pegadas a la cámara (globos, rótulos), la cámara por planos y las utilidades de pose;
de tienda-tenes-stock, la freidora por colores y Walter (`ELENCO.walter` sin corbata). El local es nuevo (no se usa el
depósito ni nada de los carritos).

## El local (assets/tres.js)
- Mostrador a lo largo de z en el origen (tapa a 0,99): Paola detrás (x = -0,6), el cliente delante (x = 0,72). Pared
  izquierda (x = -1,9) con el estante: exhibición (tres freidoras) y stock (verdes abajo, azules arriba). Puerta a la calle
  al fondo (z = -4,9) con el reloj arriba. Tablet vertical del mostrador (`tabL`, 800 × 1120).
- **La fila:** 8 extras del elenco (oscar, lorena, jimena, sergio, vero, carolina, joaco, alicia) con ropa navy / crema /
  gris, cada uno con caja de regalo o bolsa (una con lámpara), y 3 siluetas simples afuera de la puerta. Solo parte 1.
- Objetos nuevos: cartel "CAMBIOS" (cartón pegado con cinta en la punta del mostrador; en carpa sobre la tapa tapaba los
  planos cortos y el inserto de la etiqueta), caja de freidora con franja y palabra VERDE / AZUL, pila DESPUÉS (regalo
  grande + copas + regalo chico; la verde cae arriba en P3d = 4), caja de Walter (azul acero, moño rojo apagado, etiqueta
  dentada "R$ 189,90" en la base), planilla en tabla "DICIEMBRE · 214 ventas" con dedo, reloj (`crearReloj`), tarjeta
  "Ticket de cambio" con QR inventado y PAO-3907, caja azul con tira "RESERVADA".
- Pantallas: chat genérico (Paola), lector / "Cambiá tu regalo" / "Otro color" (Azul · quedan 3, Retiro en el local, hoy) /
  "Cambio confirmado ✓" (Graciela), tablet: apagada (parte 1), "Leé el código del ticket", "Cambio PAO-3907 ✓" (Vuelve /
  Sale / Entregado), panel "Cambios · 26 de diciembre" (4 → 5, 3 → 2), "18 de 18 ✓".

## Comandos (desde reels/tienda-cambio)
```
TOMAS="a b c" bash partes/reintentar.sh        # tomas Gemini (partes/lineas.tsv; LINEAS=partes/l2.tsv para las extra)
bash partes/medir-tomas.sh                      # recorta silencios a partes/rec/ y mide duración + "oyó:" (medidas.tsv)
bash partes/procesar.sh                         # assets/voice/ desde las tomas elegidas
node gen.mjs                                    # todo; SINAUDIO=1 sin mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                                # voz contra resto por tramos de 0,5 s (después de MEDIR=1)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # máximo en tramos sin voz
./snap.sh "t1,t2,…" nombre   ·   flock /tmp/hyperframes.lock node prev.mjs "t1,…" renders/prev/x (solo 3D)
bash paso10.sh                                  # paso 10 → renders/tienda-cambio-final.mp4 (después del render)
```

## Voces (partes/procesar.sh) · Paola Aoede · Mica Zephyr · Graciela Gacrux · Walter Umbriel · cartel Rasalgethi
Elegidas por STT y duración (NO se escucharon): g1 01-graciela-c · pa1 02-paola-b · g2 03-graciela-a (hueco recortado) ·
pa2 04-paola-b · g3 05-graciela-c · mi1 06-mica-b (se reusa en Q3) · pa3 07-paola-a · w1 08-walter-b · pa4 09-paola-b
(hueco) · w2 10-walter-c · pa5 11-paola-c · w3 12-walter-c · g4 13-graciela-c (atempo 1,1) · pa6 14-paola-b · g5
15-graciela-c (dos huecos) · pa7 16-paola-a · pa8 17-paola-f · pa9 18-paola-a · w4 19-walter-a · pa10 20-paola-b. Atempo
1,04-1,07 en las líneas que no son remate; los remates (pa5, w3, w4, pa3, w2) tal cual. Narrador: copia de
`tienda-paysandu/assets/voice/narrador.wav` ("una tienda online más tarde", verificado por STT).
Para escuchar: el STT no oye "Pao," en g1 (igual que en reels anteriores); mi1 lo oye "y está donde la noto"; en g4 no
oye "¡Mirá!"; en pa9 oye "wolter"; en pa10 oye "comentá cambió" en las 7 tomas, pero cortando desde "CAMBIO" oye "cambio"
(sesgo del STT, no de la voz). "Chuy" se oye bien las dos veces; "reales" y "nuera" también.

## Tiempos (gen.mjs) · 47,93 s
- parte 1 0-22,67: P1 general 0 (g1 0,30) · P1b Paola 1,96 · P1c Graciela 2,98 · P1d Paola 4,78 · P1e Graciela 5,82 ·
  P2 chat 8,11 · planilla 8,61 · reloj 9,06 (salto 9,18) · P3 Mica 10,01 · P3d pila 11,50 ("Después." 11,56) · P4 Walter
  12,75 · P4b 14,12 · P4c "¿Segura?" 16,10 · P4i etiqueta 17,00-18,15 · P4e Paola 18,15 ("Tiene el precio en reales."
  18,35; 1,47 s después de "¿Segura?") · P4f Walter 20,07 ("El Chuy…" 20,49; pausa 0,52) · P4g 21,97 (stinger)
- cartel 22,67-25,02
- parte 2 + cierre 25,02-47,93 (22,91 s, 48 %; 53 % con el cartel): Q1 25,02 · tarjeta 25,97 · celular 27,05 (lector) ·
  27,47 Cambiá tu regalo · 28,02 Otro color · 28,52 Azul + retiro · 28,94 Confirmado · Q1v 29,74 · Q2 general 30,24 ·
  tablet 31,81 · Q2c dos 33,06 · Q2d Paola 35,04 · Q3 Mica 37,37 · panel 38,84 (contadores 39,34 / 39,64) · estante 40,54 ·
  Q4 41,22 · Q4c 42,73 ("Me voy al Chuy." 43,28; pausa 0,55) · Q4g 44,33 · cierre 45,03 (2,9 s)
- No se aplicó el recorte de "¿Qué ticket?": entró en 48 s con P2 a 1,9 s, la pila en corte directo (Paola dice "Después."
  fuera de cuadro, burbuja con su avatar) y atempo.

## Sonido
Mezcla -14,0 LUFS, pico -4,7 dBTP. Voz contra resto (medir.py): mínimo 5,7 LU en el tramo 28,5 (es la cola de "Y sin
precio." en la ventana de 400 ms; la voz terminó en 28,18); todos los demás ≥ 6. Sin voz: máximo -31,0 (9,5 s, el reloj).
Música en -35 (más baja que en tienda-carrito: en los montajes mudos sumaba con los SFX y pasaba -31). La música baja
desde el inserto de la etiqueta y se corta seca en el stinger. Todos los SFX son de assets/sfx (los de tienda-carrito),
ninguno sintetizado ni nuevo.

## check
`flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json`: ok, 0 errores (advertencias de siempre: canvas
anidado, clips +0,1 s, "dead_stretch" porque no ve el canvas, líneas del cartel).

## Pasadas de snapshots
- Previas (solo 3D, prev.mjs): los planos cortos estaban al doble de cerca (cabezas cortadas) → cámaras a 2,45 m; el
  general se rehízo tres veces hasta que la fila se lee (cámara alta, la fila en profundidad hacia la puerta); el cartel
  CAMBIOS en carpa tapaba los planos cortos y el inserto → pegado en la punta del mostrador; el inserto del chat caía
  dentro de la caja de Graciela; en el inserto de la etiqueta asomaban Mica y un puño de Paola → cámara un poco desde
  arriba y los dos escondidos; pila DESPUÉS rehecha y girada hacia la cámara; reloj más grande; Walter con la boca casi
  cerrada (cara de póker).
- Pasada 1 (96 cuadros cada 0,5 s, con capa HTML; renders/snap/p1a, p1b): la mano de Graciela tapaba su boca (manos a los
  costados de la caja); el primer extra de la fila se pegaba a la cabeza del cliente en los planos cortos (corrido al
  costado; primero Óscar, de pelo gris); el título tapaba la puerta y el fondo de la fila (cámara apuntando más arriba);
  reloj con una cabeza cortada por los ojos (cámara más abajo); la verde cortada arriba en la pila; P4g no se leía (plano
  más cerrado: Mica con la frente en la planilla y la fila asomada); la tarjeta tapada por la mano (más grande y tomada de
  abajo); la azul no se veía llegar (ahora espera en el mostrador con la tira RESERVADA y Q2c es un plano de dos con AZUL |
  VERDE); la caja azul tapaba la boca de Paola en "Es un regalo. No se pregunta." (cámara más de costado, mano fuera);
  estante con el hueco de la azul arriba de la verde nueva; cierre reencuadrado, con el rótulo "18 de 18 ✓ · Sin anotar: 0".
- Pasada 2 (95 cuadros corridos 0,25 s; renders/snap/p2a, p2b): el rótulo "Volvieron 4" pisaba la cinta DESPUÉS (más
  abajo); "MBIOS" cortado en el borde en P4g (cámara más arriba). Revisados después solo esos dos planos.

## Lo que sé que quedó flojo
- 0-1,96 s: el general llena el ancho, pero el tercio de abajo es piso; los personajes miden ~560 px. La burbuja de
  Graciela tapa un par de cabezas del fondo de la fila.
- Graciela también viste de verde (es su ropa de siempre); al lado de Paola hay dos buzos verdes en cuadro. Sin cartera.
- 9,06-10,01 s (reloj): las cabezas de la fila quedan grandes y cortadas abajo; el salto 10:00 → 10:25 dura 0,6 s.
- 13,0 s y 41,5 s: el brazo de Walter se estira largo al apoyar la caja. La caja "abajo del brazo" va pegada al costado.
- 17,0 s: la caja de Walter ya está dada vuelta cuando entra el inserto (Paola la gira durante "¿Segura?", fuera de cuadro).
- 25,97-27,05 s (tarjeta): detrás se ve la cara de Graciela muy cerca (un ojo y la boca) y su mano abajo a la izquierda.
- 30,24-31,81 s (Q2 general): mucho piso vacío (es el callback sin fila, pero queda chato).
- 33,06-35,04 s: el celular de Graciela casi no se ve en el plano de dos.
- 40,54-41,22 s (estante): plano oscuro; de Mica solo se ve una mano en el borde izquierdo.
- 42,7-43,3 s: Walter mira la caja y la tablet girando la cabeza; la tablet no está en ese cuadro.
- 44,33-45,03 s: el saludo de Mica es chico en el general. En el cierre la tablet no entra en cuadro (va el rótulo).
- Título a 98 px en una línea (como el resto de la serie), no 130.
- Las tomas se eligieron por STT, sin escuchar. No se revisó cuadro por cuadro a 30 fps en los cortes (falta el render).

## Portada
`portada.json` listo ("26 de diciembre." / "¿Tenés el ticket?" / sello TIENDAS ONLINE) y el cuadro limpio en
`portada-src/fondo-limpio.png` (VER=portada: la fila hasta la puerta, Graciela con la caja verde, Paola y Mica). Falta
correr `node herramientas/portada.mjs tienda-cambio` desde la raíz (con el candado) y mirarla.

## Corrección ronda 1 (14-12 / 15-12)
Tiempos nuevos (gen.mjs): **47,47 s** · P1 0-21,43 · cartel 21,43-23,73 · parte 2 + cierre 23,73-47,47 (23,74 s, **50 %**;
55 % con el cartel) · cierre 44,22 (3,25 s, 0,5 s de cola después de "para tu tienda").

Guion y datos (revision-guion-r1.md):
1. pa10 "CAMBIO" → no se regrabó: el revisor de sonido verificó que sin `speechContexts` el STT oye "cambio" en las 7 tomas
   y en el recorte de la palabra (0,86); el acento está en "cam".
2. Rótulo "Volvieron 4 · en el stock: ninguna" → entra con el plano P3d (11,22) y queda hasta 12,55: 1,33 s, abajo (y 1640),
   sin pisar la cinta DESPUÉS (visto en snapshot 11,6 s).
3. Estructura → fuera "Vengo a cambiar esto." de Walter (w1) y "¿Qué ticket?" (g2 = "Es un regalo.", cola de la toma a).
   Parte 2 + cierre 50 %. Total 47,5 s (dentro del ~45-48 de diálogos; no se recortó más para no tocar las pausas del remate).
4. Celular de Graciela → lector 0,9 s · "Cambiá tu regalo" 1,1 s · "Otro color"/Azul 1,1 s · "Cambio confirmado ✓" 1,1 s.
5. Rótulo "Elige el cambio desde su casa" → un solo lugar (arriba, en Q1i, desde el toque de Azul hasta el corte): 1,6 s.
6. Planilla → 0,9 s, sin el chat de Paola (el montaje es planilla + reloj).
7. Hora → chip "11:40." desde P3d y reloj en 11:40 desde P3 (ya no 11:20).
8. CHATS → "¡Gracias!" (el chat ya no sale en pantalla, quedó corregido igual).
9. Panel → "Rodrigo · Lámpara → Otro producto".
10. Cierre → sin el chip "11:10."; el rótulo "Cambios de hoy: 18 de 18 ✓" subió a y 230 y la tarjeta y la línea chica
    subieron (1030 / 1436) para no amontonarse abajo.
11. "TIENDAS ONLINE" → 110 px (en una línea, la caja de 30 px de margen).
12-13. fuentes.md → lista de cada SFX con autor, sitio y licencia; "11:10." anotado como sacado.
14. Portada → regenerada (ver abajo).
15. Voces → g1 toma b (STT del recorte 0-0,8 s: "Pao"); g4 toma a (STT "Mira tenía ticket y sin precio"); mi1: el revisor
    de sonido confirmó "esta" por acústica.

Sonido (revision-sonido-r1.md):
1. g4 "ticket" → toma 13-graciela-a con huecos recortados, atempo 1,07.  2. g1 → toma b (atempo 1,03).
3/4. celular y montaje → ver arriba.  5. Huecos entre parlamentos 0,28-0,40 s variados.
6/7. Voces normalizadas por sonoridad (M máx -15 LUFS cada una, no por pico); "Después." +2 dB.
8. g5 "¿Ya está?" +3,5 dB en ese tramo.  9. Música: baja recién 0,3 s antes de "Tiene el precio en reales." y solo a x0,45;
   techo -41; se corta seca en el stinger.  10. Murmullo real CC0 (bsb-murmullo, BigSoundBank) en toda la parte 1, más
   alto en el montaje y cuando la fila se asoma; parte 2 sin él.  11. Toque de "Azul" a -44.  12. 0,5 s de cola y fundido
   de música de 0,3 s.  13. 47,5 s (ver 3).  14. Stinger y golpe de la frente -1 dB.  15. -3 dB antes de atempo (sin
   muestras recortadas).  16. g4 a 0,38 s del corte (0,8 s después del narrador).
Mezcla: -14,0 LUFS, pico -4,4 dBTP; voz contra resto mínimo 6,5 LU (medir.py, tramos con voz); sin voz máximo -31,9.

Además: Mica guarda la verde en el estante (Q3e, 40,0-40,5 s) más cerca (x -1,42): los brazos ya no se estiran largos.
Quedan flojos (de "Lo que sé que quedó flojo"): el cartel CASA PAO cortado en el borde en algunos planos de la puerta, Mica
chica en el general de Q4g; Walter estira el brazo al apoyar la caja (13,0 s).

## Corrección ronda 2 (15-12)
Tiempos: **47,67 s** · P1 0-21,50 · cartel 21,50-23,92 (2,42 s) · parte 2 + cierre 23,75 s (50 %) · cierre 44,65 (3,02 s).

Arte (revision-arte-r2.md):
1. Dedos de Mica en la caja verde (40-40,5) → las manos agarran la caja por el costado de su lado y hacia atrás (por fuera
   del volumen); Mica ya estaba más cerca del estante (brazos cortos). Las astillas del hombro no se ven en el preview.
2. Walter: aro negro en la cadera → era el ruedo navy de la campera (torus): oculto para Walter. Walter un paso más cerca
   del mostrador (x 0,60) y la caja baja del brazo al mostrador en 0,24 s, con la mano pasando de abajo a la tapa (#11).
3. Remate del remate (21,25) → sin la tabla en la frente (el brazo cruzaba la cara): Mica deja caer la cabeza sobre la
   planilla con los ojos cerrados. Cámara nueva por arriba del hombro de Walter: Mica al centro, la fila asomada en la
   puerta, sin techo vacío ni la manga de Paola en el borde.
4. Portada → "¿Tenés el" en un renglón (espacio duro) y "ticket?" abajo, escala 0,72: el "¿" ya no cae sobre la "E" y el
   título más bajo deja libre la cara de Paola.
5. Saludo de Mica → la mano al costado de la cabeza (más afuera y más abajo), no en el rodete.
6. Contraplanos de perfil → cámaras de Graciela y Walter 9-17° más de frente (-1,08 / -1,15 rad) y la de Graciela más alta (el moño de
   la caja queda debajo de la boca); Paola en Q2d de 0,42 a 0,85 rad.
7. Burbuja de Q1 → cámara del living apuntando más arriba: Graciela más abajo, la burbuja arriba con la cola hacia ella.
8. Tarjeta del ticket → título 58 (antes 68, tocaba el borde), QR más chico, "Cambialo desde tu casa" a 50 y más arriba.
9. Piso vacío en Q2 → cámara propia más baja y más cerca; Q2c desde más arriba: Mica por encima de las cajas.
10. Cierre → Paola más abajo y más grande (el rótulo no le pisa la cabeza); tarjeta y línea chica bajadas (1160 / 1566).
12. Dedos sueltos en el inserto de la etiqueta → Paola oculta en el inserto; el giro de la caja termina apenas entra.
13. "CAMBIOS" se ajusta al ancho del cartón. El cartel "CASA PAO · IMPORTADOS" sigue cortado en el borde en el reloj (9 s)
    y en P4g (baja, decorado de fondo: no se tocó).
14. Panel → "Pendientes:" con "Lucía · Saldo a favor" / "Rodrigo · Otro producto" a 50 px (≥ 32 en pantalla); avatar de
    Paola en "Ya se anotó sola." y de Graciela en su burbuja fuera de cuadro (Q2i).

Sonido (revision-sonido-r2.md):
1. Cama → murmullo comprimido (acompressor, opción `comp`) y más alto en toda la parte 1; música con ducking 0,5 (antes
   0,3) y antes del stinger 0,62; parte 2 +2 dB. Resto: parte 1 -38,6 LUFS (stem) contra -42,9 de la parte 2.
2. Cierre 3,02 s (cola 0,27 s).  3. "El Chuy me queda lejos." → toma 12-walter-a (STT sin contexto: "el Chuy me queda
   lejos" 0,91).  4. "¿Ya está?" → +5,5 dB en ese tramo (antes 3,5). Se probaron 3 tomas nuevas solo de "¿Ya está?"
   (partes/21-graciela, l3.tsv): el STT no reconoce ninguna (tampoco la vieja), así que no hay con qué elegir sin oído;
   la burbuja lo escribe.  5. "¿Tenés el ticket?" → el STT sin contexto da "tienes" en las 3 tomas y en la final (el modelo
   es-UY tira a "tienes"); "tenés" aparece como alternativa. No se cambió: hay que escucharlo.  6. Narrador 0,08 s antes
   y cartel 0,12 s más largo: termina 0,1 s antes del corte; Graciela entra 0,48 s después.  7. Pausa del callback "Es un
   regalo. No se pregunta." 0,58 s.  8. Sin el bip del lector sin acción.  9. Sin la campanita del cuadro 0.
10. Limitador por voz a 0,95.  11. Burbuja "¿Ya está? / ¿Y mi nuera se entera?".
Mezcla: -14,0 LUFS, pico -4,4 dBTP (mezcla.wav); voz contra resto mínimo 12,7 LU (medir.py); sin voz máximo -31,3.

Guion (revision-guion-r2.md): panel sin "retirar" un saldo a favor; descripcion.txt con "¿Y cuánto salió?" y "lo retira
en el local o se lo envían". Duración 47,7 s: no se recortó (el cartel creció 0,12 s y la pausa del callback 0,2 s).

## Corrección ronda 3 (15-12)
1. (ALTA) Mano suelta de Mica detrás de las copas (40,8-41,0) → Mica no suelta la caja dentro del plano: las manos quedan
   en la verde hasta el corte.
2. Astillas del chaleco en el hombro de Mica → la bola del hombro de la manga 20 % más grande (envuelve `mica.poner`): tapa
   el borde del chaleco; sin las sisas (aros crema que atravesaban la manga) y el chaleco con polygonOffset (pierde contra
   la manga donde se cruzan). En el preview a tamaño completo queda una muesca chica en un hombro.
3. Caja RESERVADA sobre la boca de Paola (Q2d) → cámara más alta (y 2,1, mira a 1,4): la caja queda debajo del mentón.
4. Anteojo de Graciela como monóculo → Graciela 0,3 rad (17°) hacia cámara en el mostrador y, en los generales (cuadro 0 /
   portada, Q2, Q2c), la cabeza 0,45 rad más hacia cámara. Fondo limpio de la portada regenerado.
5. "¿Ya está?" → g5 armada con "¿Ya está?" de 21-graciela-b + 0,22 s + "¿Y mi nuera se entera?" de 15-graciela-c (desde
   1,25 s), cada mitad normalizada aparte, sin el refuerzo de +5,5 dB. STT es-US latest_long: "ya está y mi nuera se entera"
   (0,92). "Tenés" no se tocó.
Bajos: no se tocaron el ojo de Walter de espaldas (ya pasa por `ojoLejano`), ni la separación del "¿" y la "T" de la portada
(`separacion` solo separa la chica de la grande; habría que tocar herramientas/portada.html, que es de todos los reels). El
murmullo de la parte 1 no subió: ya está en el techo de -31 por efecto. Stems regenerados (MEDIR=1).
Tiempos: 47,53 s (g5 0,12 s más corta) · cierre 3,0 s. Render final 747 s; MP4 -14,0 LUFS, pico -4,3 dBTP; voz-resto mínimo 12,7 LU; sin voz máximo -31,3.
