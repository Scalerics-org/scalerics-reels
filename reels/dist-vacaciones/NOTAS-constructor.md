# dist-vacaciones · notas del constructor (09-12)

Proyecto con la forma de dist-precio-viejo: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (oficina, depósito, rotisería y vereda
de dist-precio-viejo + la playa nueva en x = 160, armada sobre la de vete-historia). Se escribió por fragmentos y se pegó
en un solo archivo: editar `assets/tres.js` directo. `assets/personajes.js` sin cambios (Rubén = ELENCO.ruben; dos
instancias: `rubenP` en la playa con la camisa navy abierta sobre remera crema, pantalón navy claro y pies descalzos;
`rubenO` en la oficina con la camisa navy y la nariz/pómulos más cálidos; los dos con el mismo sombrero de paja).

## Comandos (desde reels/dist-vacaciones)
```
TOMAS="a b c" bash partes/reintentar.sh     # 51 tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                  # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh                     # assets/voice/ (atempo, pausas internas acortadas, nar.wav = narrador ×1,1)
node gen.mjs                                # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin capa plana ni globos
python3 medir.py                            # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # máximo en los tramos sin voz
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre               # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1;t2|px,py,pz,mx,my,mz,fov" renders/prev/x   # solo la capa 3D
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/dist-vacaciones.mp4
bash paso10.sh                              # paso 10 → renders/dist-vacaciones-final.mp4
```
Portada: `LIMPIO=1 SINAUDIO=1 VER="cam:161.55,1.12,2.0,160.05,0.86,0.1,50" node gen.mjs; ./snap.sh "0.1" port` → copiar a
`portada-src/fondo-limpio.png` → `SINAUDIO=1 node gen.mjs`. `herramientas/portada.mjs` exige un mp4 aunque use el fondo
limpio: se armó con un mp4 provisorio de un cuadro (borrado después); rehacer tras el render da lo mismo.

## Voces (tomas elegidas por el "oyó:" del STT y la duración, no escuchadas)
Rubén Algenib · Nico Fenrir · Graciela Gacrux · Héctor Sadaltager · cartel: narrador reusado (Rasalgethi, de ya-lo-cargo,
`partes/narrador-original.wav`) con atempo 1,1 → `assets/voice/nar.wav`. r1 = 01-ruben-b ×1,3 (el MISMO audio en P1 y Q1);
n1 02-c ×1,28 · r2 03-a ×1,2 · n2 04-c · r3 05-b ×1,2 · r4 06-a (el STT oye "Estaca": el "Que" casi no se oye) · g1 07-a
×1,25 · r5 08-c ×1,08 (oye "no molestarme", el STT siempre oye "-arme") · n3 09-b ×1,08 (oye "eran 10 días") · r6 10-c ×1,08 ·
n4 11-b ×1,18 · h1 12-c ×1,08 (oye "Llamar a Rubén", sin el "Sin") · n5 13-b · g2 14-b ×1,15 · r7 15-b ×1,12 · r8 16-c
×1,2 (silencio interno −0,5 s) · r9 17-b ×1,18. Nico y Graciela con filtro de teléfono cuando están al teléfono.

## Duración y beats (s)
**45,7 s.** Parte 1 0-21,0 · cartel 21,0-22,85 · parte 2 22,85-45,7 = 22,85 s (50,0 %) · cierre 42,34 (3,36 s; la tarjeta
"Comentá PLAYA" entra a 42,72 y la línea chica a 44,3).
P1 0 (r1 0,15; se baja el sombrero 2,18; vibra 2,73) · P1i inserto "Nico · llamando" 3,01 (atiende 3,31, n1 3,36) · P2
partida 3,81 (r2 5,12 · n2 6,22 · r3 7,17) · P2c 8,26 (saca el cuaderno 8,34; "Que está acá." 8,8; rótulo 9,7) · P3 montaje
10,25-11,4 (Día 1→2→3, llamadas 3→17→41, laptop/calculadora/post-its/birome con pop, 3 burbujas mudas) · P4 11,4 (rótulo
de la plata; vibra 12,1) · P4b partida con Graciela 12,3 (g1 12,36) · P4c 15,05 (pausa 0,65 s; "¡No! ¡Molestame!" 15,7;
tono cortado 17,26; rótulo "a otro" 17,29) · P5 oficina 17,83 (n3 18,13) · P5r 19,14 (r6 19,24; "Vacaciones: 3 de 10"
20,53) · cartel 21,0 · Q1 22,85 (r1b 23,05; levanta 26,23; rótulo 26,28) · Q2 27,18 (n4 27,38) · Q2i ficha 27,58 · Q2h
Héctor 29,61 · Q2n 30,81 (n5 31,09; toca 31,81; Pedido ✓ 32,01) · Q3 Darío 32,51 · Q3i tablet 32,91 · Q3b escanea 33,41
(bip 33,65; Armado ✓ 33,83) · Q4 partida 34,31 (g2 34,41; r7 37,24; tarjeta del pedido 38,55) · Q5 atardecer 39,3 (noti
39,42; r8 39,6) · Q5i resumen 39,7 · Q5h heladerita 41,04 (abre 41,12, mete 41,49, cierra 41,89) · C 42,34 (r9 42,42).

## Mundo / planos
Playa (x = 160): reposera larga navy reclinable (el respaldo sube de −0,66 a −0,16 rad cuando se sienta), sombrilla de 8
gajos verde/crema con post-its en el palo, heladerita crema hueca con tapa navy de bisagra (hielo y 3 botellas sin etiqueta
adentro), bolso de playa crema con franjas navy y asas de soga (el cuaderno sale de ahí), termo clavado, otras sombrillas
lejos, mar navy claro con 4 franjas de espuma, cielo que va de celeste (mañana) a crema (tarde del montaje) y a naranja
(atardecer, Q5 y C). El sol gira en el montaje (la sombra de la sombrilla se mueve).
P1 = Q1 (callback, mismo encuadre de 3/4 desde la izquierda de Rubén, push-in) · P1i inserto cenital del celular en la
heladerita · P2/P4b/Q4 pantalla partida (arriba la vereda de Súper Héctor con Héctor de brazos cruzados / la rotisería;
abajo Rubén al teléfono) · P2c Rubén solo con el cuaderno (×1,25 → ×1,8 hacia cámara) · P3 órbita de un cuarto de vuelta ·
P4 frontal con la laptop en las rodillas · P4c push-in, se incorpora con la mano estirada y la laptop se desliza a la arena ·
P5 oficina: Rubén (sombrero, birome en la cinta, nariz roja, cuaderno abierto, mate) adelante y Nico en la puerta vidriada
atrás, en el mismo cuadro · P5r push-in a Rubén · Q2 plano a dos · Q2i inserto de la ficha · Q2h Héctor · Q2n Nico levanta
el celular · Q3 Darío frente a B-3 con la tablet · Q3i inserto de la tablet · Q3b de costado, escanea la caja "PED. 214" ·
Q5 · Q5i inserto del resumen · Q5h la heladerita abierta (el celular entra entre el hielo) · C Rubén a cámara al atardecer.

## Mezcla
Bus +6 → compresor → −14 LUFS → limitador (como dist-precio-viejo). Olas + viento en toda la playa (más altas en Q1: el
silencio es el chiste), gaviota en P1 y Q1, calle en la vereda, chisporroteo en la rotisería, oficina/depósito con
pasabajos. Cama pizzicato cortada en la pausa antes de "¡Molestame!"; vuelve en Q2. medir.py: voz-resto mínimo +8,3 LU
(mediana +23); tramos sin voz ≤ −31,5 LUFS; mezcla −14,1 LUFS, pico −3,6 dBFS.

## Pasadas propias
- Armado (prev.mjs, renders/prev/a-e): P1 con la burbuja tapando la cara y las piernas oscuras como dos botellas → cámara
  más alta de 3/4, pantalón navy claro, pies descalzos; sombrero que se veía como aureola detrás de la cabeza → inclinado
  hacia la frente; P2c el cuaderno tapaba la cara → más abajo, a la derecha del pecho, y la cámara más atrás; P4/P4c/P5/P5r/
  C demasiado cerca (caras cortadas) → cámaras más abiertas; Q3/Q3b la cámara quedaba detrás de la cabeza de Darío → Darío
  de frente con el estante atrás y Q3b desde el otro lado (se ve la caja y el haz); B-3 se vació de cajas lisas para la
  caja del pedido 214; inserto Q2i con la cara de Nico detrás → celular más lejos de la cara.
- Pasada 1 (renders/snap/p1, cada 0,5 s): el brazo atravesaba el ala del sombrero (y la cara) al bajárselo y al levantarlo
  en Q1 (parecía un puño en alto) → sin mano: el sombrero baja y sube solo con la cabeza; parpadeos durante el habla
  (Graciela en Q4, Nico en Q2, Rubén al empezar Q5, Darío en Q3) → movidos fuera del habla o sacados; burbuja de
  "Molestalo a él." y la tarjeta del pedido tapando la cara de Rubén → la cámara de abajo de la partida más baja y la
  tarjeta arriba, sobre Graciela (después de su globo); Q2/Q2n con Héctor y Nico cortados en los bordes → cámaras más
  atrás y los dos más juntos; rótulo de la plata tapando a Graciela en la partida → abajo; "pasillo 4 · estante B" cortado
  en la tablet → dos renglones; mano de Darío tapando la tablet en el inserto → Darío fuera del inserto; P4 frontal y más
  baja (el ala tapaba la cara); nariz menos roja.
- Pasada 2 (renders/snap/p2, cada 0,5 s desde 0,25): verificados los arreglos; P4 con un parpadeo mirando la laptop →
  sacado; sin texto fantasma, sin cortes en los textos, todo ≥ 36 px en el cuadro final salvo los nombres chicos de las
  burbujas mudas (38 px) y los renglones chicos de la ficha y del resumen (dentro de un inserto a pantalla casi completa).
- check --json: 0 errores (warnings: lint 1, runtime 4, layout 1, craft 10).

## Flojo / para los revisores
- Las voces van por el "oyó:" del STT, no escuchadas: "Que está acá." (el STT oye "Estaca") y "¿Sin llamar a Rubén?" ("Llamar a
  Rubén") pueden haber perdido la primera sílaba.
- Rubén acostado tiene los pies descalzos como bloques color piel (zapatos del módulo en color piel); se ven en P1/Q1/C.
- Q3b muestra a Darío de espaldas (se ve el haz del lector y la caja "PED. 214"); su cara solo en Q3 (0,4 s).
- La laptop que se desliza en "¡Molestame!" casi no se ve (queda abajo del cuadro).
- La tablet dice "B-3 · pasillo 4 · estante B" (el plan decía "Pallet 3 · estante B"; así coincide con el rótulo B-3 del
  estante). El panel dice "Consultas a Rubén: 0" (la variante del plan), la burbuja dice "Cero llamadas".
- El calendario de la oficina ("ENERO", 5) queda cortado en el borde izquierdo en P5r (fondo).
- Montaje P3 de 1,15 s (el plan pedía 1,8; recortado por duración): tres burbujas mudas de ~0,38 s cada una.

## Ronda 1 de corrección (revisores de guion, sonido y arte; decisiones del coordinador, 09-12)
**46,0 s.** Parte 1 0-21,0 · cartel 21,0-22,72 · parte 2 22,72-46,0 = 23,28 s (50,6 %) · cierre 42,96-46,0 (3,04 s).
Beats nuevos: r1 0,15 · vibra 2,63 · P1i 2,88 (atiende 3,1 → "En llamada · 0:01") · P2 3,55 · P2c 7,9 (saca 7,98, "Que
está acá." 8,44) · P3 9,84-11,26 (1,42 s) · P4 11,26 (vibra 12,11) · P4b 12,26 · P4c 14,91 ("¡Molestame!" 15,56) · P5
17,49 (n3 17,74) · P5r 18,76 (pausa 0,5 s; r6 19,11; rótulo 20,32, 0,7 s) · cartel 21,0 · Q1 22,72 (silencio 1,2 s: levanta
25,8) · Q2 26,45 (rótulo "Cada uno tiene lo suyo…" acá, no en la playa) · Q2i 26,85 · Q2h 28,77 · Q2n 30,34 (Pedido ✓
31,48) · Q3 31,86 · Q3i tablet 32,21-33,21 (1,0 s) · Q3b 33,21 (bip 33,43, "Armado ✓" 33,57) · Q4 34,1 (g2 34,2; pausa
0,4 s; r7 37,04; tono de cortado 38,52; tarjeta del pedido arriba 38,17) · Q5 38,98 (r8 39,23) · Q5i 39,33-41,91 (2,6 s) ·
Q5h 41,91 · C 42,96 (r9 43,04; PLAYA 43,34; línea chica 44,6).
- Guion: r8 regenerado "Dieciocho pedidos. Ninguno me esperó." (16b-ruben-d ×1,25) y panel "Pedidos que esperaron a
  Rubén: 0"; n4 regenerado "Mil ciento cincuenta, Héctor. Y estás al día." (11b-nico-b ×1,38) con la ficha Arroz 10 × 1 kg
  $ 1.150 (ya no el aceite a $ 1.290 de dist-precio-viejo); h1 regenerado marcando el SIN (12b-hector-c ×1,2, el STT oye
  "sin llamar a Rubén" con silencio adelante); Darío arma el Pedido 215 · Súper Héctor (arroz 40 · fideos 25 · aceite 10;
  caja de ARROZ con etiqueta "PED. 215" en B-3) → tarjeta "Pedido 215 · Súper Héctor · B-3 · Armado ✓"; cuaderno
  "PRECIOS · CLIENTES · SALDOS" (sin rojo), páginas "Rotis. Ana saldo", "Héctor · arroz 1.150", "saldo 0 · 26/12",
  "Súper Ana 1.340"; post-it "¿saldo?"; burbuja muda "¿Héctor está al día?"; pantalla bloqueada "2 de enero" (sin día de la
  semana); descripcion.txt "quién está al día". guion.txt y plan.md al día.
- Tiempos: P3 1,15 → 1,42 s; pausa antes de "Acá descanso más." 0,16 → 0,5 s; "Vacaciones: 3 de 10" 0,47 → 0,7 s; Q1 1,2 s de
  olas; Q3i 0,5 → 1,0 s; Q5i 1,3 → 2,6 s (r8 entera sobre el resumen); pausa antes de "Eso. Molestalo a él." 0,12 → 0,4 s.
  Para entrar en 46 s: atempo de r2/r3 ×1,25, n1 ×1,33, g1 ×1,3, r5 ×1,15, n3 ×1,15, r6 ×1,12, g2 ×1,28, r7 ×1,2, r9 ×1,3 y
  el narrador ×1,18; gaps de P1/P1i/P4/P5 apretados. No llegó al 52 %: con los tiempos pedidos y el tope de 46 s queda 50,6 %.
- Sonido: k-tono suave cuando corta Graciela en Q4; bip y pop del Armado; olas más bajas debajo de r1b y la gaviota después
  de la frase; olas y cama agachadas debajo de la cola de r8; la tapa de la heladerita después de la voz. medir.py: mínimo
  +8,2 LU; huecos ≤ −31,6 LUFS; −14,0 LUFS, pico −3,6 dBFS.
- Arte: rótulo de la plata solo en P4 (no tapa la cara en la partida); el cuaderno sale del bolso ya en la mano (no flota),
  agarrado por el canto con los dedos detrás de la tapa, más abajo y al costado de la cara, la cabeza casi derecha; textos del
  resumen sin pisarse (monto alineado a la derecha en su renglón, el renglón del chiste en dos líneas, la pantalla llena) y
  de las tarjetas de pedido (monto aparte); Q3b nuevo: la caja con "PED. 215" entera, "B-3", el lector y el haz, y la
  tarjeta "Armado ✓"; ojotas navy en vez de los pies color piel; burbujas: si bajan hasta la cara se corren de costado y
  van sin cola, y las colas apuntan arriba del pelo (Nico, Graciela, Rubén); mate en la mano en P2 y en la arena en Q5;
  inserto P1i sin la mano que aparecía y pantalla "En llamada · 0:01" al atender; P5 más abierto (entran Rubén y Nico),
  P5r más abierto; z-fighting del estante (largueros corridos unos mm de los parantes); Héctor menos girado (los anteojos
  ya no se leen como monóculo); "AUTOSERVICIO" fuera de cuadro; Graciela sin el guiño; Rubén sin parpadeo en el cierre;
  línea chica del cierre más arriba (no asoma la mano); DISTRIBUIDORAS con 40 px de margen; Darío sin cejas fruncidas ni
  pulgar sobre la pantalla; push-in lento abajo en Q4 desde "Eso.".
- Portada: fondo limpio de 7,93 s (Rubén en la reposera con el celular al oído, preocupado), "Primer día de playa." /
  "Jefe, ¿a cuánto?" con espacio duro ("¿A CUÁNTO?" en un renglón), escala_grande 0,8.
- Verificación: renders/snap/r1a (pasada completa cada 0,5 s), r1b (cámaras retocadas), r1c (±0,04 s alrededor de cada
  corte). check --json: 0 errores.
- Queda: los pies con ojotas siguen siendo bloques (navy); en Q3b Darío se ve solo de brazo; "ENERO" del calendario cortado
  en P5r (fondo); P3 1,42 s (el coordinador pedía 1,6-1,8).

## Ronda 2 de corrección (09-12)
**45,97 s.** Parte 1 0-21,2 · cartel 21,2-22,82 · parte 2 22,82-45,97 = 23,15 s (50,4 %) · cierre 42,65 (3,32 s).
Beats: r1 0,15 · vibra 2,63 · P1i 2,83 (atiende 3,05) · P2 3,45 · P2c 7,85 (apoya el mate en el asiento hasta 8,15; "Que
está acá." 8,35; rótulo del cuaderno 9,15-9,85) · P3 9,85-11,21 · P4 11,21 (vibra 11,97) · P4b 12,12 · P4c 14,77
("¡Molestame!" 15,42; "a otro" 16,91-17,75, 0,84 s) · P5 17,75 (n3 18,0) · P5r 19,02 (r6 19,37; "3 de 10" 20,58) · cartel
21,2 · Q1 22,82 (r1b 23,02; burbuja hasta 25,5; levanta 25,9) · Q2 26,4 (n4 26,5) · Q2i 26,8 · Q2h 28,78 (rótulo "Cada uno
tiene lo suyo en el celular" 28,88-31,49, con su pop) · Q2n 30,35 · Pedido ✓ 31,49 · Q3 31,82 · Q3i 32,17 · Q3b 33,17
(Armado 33,59) · Q4 34,02 (g2 34,12; pausa 0,5; r7 37,06) · Q5 38,87 (r8 38,99) · Q5i 39,22-41,67 · Q5h 41,67 (la mano con
el celular levanta la tapa 41,81, el celular al hielo 42,05, cierra 42,39-42,61) · C 42,65 (r9 42,73; PLAYA 43,03).
- Medios: (arte 1) en P2c Rubén primero apoya el mate en el asiento, al lado de la cadera, y queda a la vista (no
  desaparece en el corte de 7,85); (arte 2) la laptop cae hacia el costado de la heladerita, por arriba, sin pasar por los
  pies; los pies dejaron de ser bloques: pie descalzo chico (planta color piel, cinco dedos arriba), se lee como pie con las
  piernas estiradas; (arte 3) Q5 arranca con el celular ya en la mano (sin el salto desde la heladerita) y la pantalla en las
  19:00 con la notificación; (arte 4) al levantar el sombrero (2,63 y 25,9) el sombrero sube y va atrás a mitad de la
  transición: el ala ya no cruza la cara (transición de 0,4 s). (guion 1) "Cada uno tiene lo suyo en el celular" 2,6 s sobre
  Héctor y Nico, con el pop a su entrada (ya no en el silencio de Q1); (guion 2) "Rotisería Graciela · $ 86.000 · a otro"
  0,84 s y "Precios, saldos, pedidos: acá" 0,7 s; (sonido 3) r9 a ×1,15; (sonido 4) n4 con la toma 11b-nico-c ×1,25 y el
  silencio interno acortado: el STT oye "1150 Héctor y estás al día" (la b a ×1,25 oía "está salía").
- Bajos: burbuja de Nico arriba de Nico con su cola (cámara de la vereda más baja); ficha "Diciembre: 3 pedidos"; resumen
  "Sin armar: 0"; 0,5 s antes de "Eso. Molestalo a él."; fuentes.md "Números del caso" al día; la burbuja de Q1 se va al
  terminar la frase; Javi con su avatar de cara (ELENCO.javi); la mano levanta la tapa de la heladerita y cierra antes del
  corte; cejas contentas en el cierre; portada con sello y título 30 px más adentro (fondo limpio de 7,88 s con los pies
  nuevos); comentarios viejos de tres.js corregidos.
- Para entrar en 46 s: narrador ×1,25 (cartel 1,62 s), gaps de Q2/Q3/Q4/Q5 y del final apretados, P3 1,36 s.
- Mezcla: voz-resto mínimo +10,6 LU; huecos ≤ −31,9 LUFS; −14,1 LUFS, pico −3,6 dBFS. check: 0 errores.
- Verificación: renders/snap/r2a y r2b (cada cosa tocada y los cortes de 2,83 · 7,85 · 9,85 · 14,77 · 17,75 · 22,82 · 25,9 ·
  26,4 · 28,78 · 30,35 · 38,87 · 41,67 · 42,65).
- Queda: P3 en 1,36 s (no se pudo estirar sin pasar 46 s); "ENERO" cortado en P5r (fondo); pizarrón de Graciela tapado por
  su burbuja; lector de Darío chico.
