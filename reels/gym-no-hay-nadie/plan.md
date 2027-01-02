# gym-no-hay-nadie · plan · GIMNASIOS, dolor + solución (3D real), ~51,9 s estimados

**De qué trata.** A las 19:00 hay cola para la única máquina de piernas. "¿A qué hora no hay nadie?" "A las tres. No le digas a nadie." Mauro se lo dice a todos, y a las tres están todos. A las 19:00, nadie. Parte 2: la gente lo ve en el celular y se reparte sola. Al final Mauro tiene una hora entera para él y hace una sola repetición, con público.

- **Producto:** ocupación en vivo y reserva de horario. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 20,7 s + cartel 2,3 s + parte 2 26,1 s + cierre 2,8 s = 51,9 s. Parte 2 + cierre = 28,9 s (**56 %**).
- **Tope: 53 s, sin bajar del 54 %. Si se pasa:** 1) sale el corte de Graciela en P2 (0,7 s); 2) Q3b baja a 1,8 s; 3) sale Q2b (2,3 s, es lo único que se puede sacar entero).
- **No se tocan:** la cola que aparece recién en 2,4; los 0,6 s en que todos giran la cabeza; el vacío de P4; el rótulo de plata (≥ 2,2 s); el silencio de la máquina en Q2; la pausa de 0,8 s antes de "Es la misma."; los 0,6 s del final.
- **Regla de oro:** nadie se enoja y nadie habla del cuerpo. Mauro guiña, no miente. Los del final miran con cariño, no se ríen.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-graciela | Gacrux | ¿Te falta mucho? | P1, Q2 y Q4 (mismo audio) | amable, de rutina; sube al final |
| 02-leandro | Puck | La última. | P1 y Q2b (mismo audio) | tranquilo, convencido, sin apuro |
| 03-nacho | Achird | ¿La última? | P1 (remate) | pide la vez, como en la panadería; pregunta clara |
| 04-sole | Aoede | Yo. | P1 | informa, corta, clara |
| 05-nacho | Achird | Mauro, ¿a qué hora no hay nadie? | P2 y Q1 (mismo audio) | confianza, medio en voz baja |
| 06-mauro | Sadaltager | A las tres. | P2 ×3 (mismo audio) | confidencia, bajito pero claro |
| 07-mauro | Sadaltager | No le digas a nadie. | P2 y P4 (mismo audio) | cómplice; "digas", acento en DI |
| 08-nacho | Achird | ¿A vos también te dijo? | P3 | por lo bajo, empieza a sospechar |
| 09-sole | Aoede | Que no le dijera a nadie. | P3 (remate) | sincera, cayendo en la cuenta |
| 10-mauro | Sadaltager | Ayer no había nadie. | P3 (remate) | se defiende con la verdad, seco |
| 11-walter | Umbriel | Mauro, ¿a qué hora no hay nadie? | P4 | recién llegado, simpático |
| 12-mauro | Sadaltager | Ahora. | P4 (remate) | resignado, cae |
| cartel | Rasalgethi | Una reserva de horario más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 13-mauro | Sadaltager | Yo no digo más nada. | Q1 | aprendió la lección, divertido |
| 14-nacho | Achird | A las nueve somos nueve. | Q1i | contento, le hace gracia |
| 15-mauro | Sadaltager | Dice que pases. | Q2 (remate) | serísimo, transmite un mensaje |
| 16-mauro | Sadaltager | Nadie. | Q4 | susurro con voz, feliz |
| 17-mauro | Sadaltager | La última. | Q4 | sin aire, la misma curva que la 02 |
| 18-nacho | Achird | ¿Y la primera? | Q4 | curioso de verdad, sin burla |
| 19-mauro | Sadaltager | Es la misma. | Q4 (remate final) | digno, cae al final |
| 20-mauro | Sadaltager | Comentá HORARIO y te mando cómo funciona. | cierre | a cámara, cálido; comen-TÁ |

20 tomas más el cartel; 28 líneas oídas en total. Base de cada tono: `gym-la-cuota/partes/lineas.tsv` (Mauro, Leandro, Graciela), `gym-no-veo-cambios/partes/lineas.tsv` (Nacho), `gym-pausa/partes/lineas.tsv` (Sole), `ferreteria-no-lo-use/partes/lineas.tsv` (Walter).
- **La 01 y la 02 pesan más que todas:** se oyen tres y dos veces con otro sentido. Sin ironía ni cansancio.
- **02 y 03 tienen que sonar distintas:** la 02 cae, la 03 sube. Si no, no hay chiste.
- "Yo." y "Nadie." son cortas: el medidor puede no oírlas. Elegir por claridad y duración; no regenerar por eso. En "¿Y la primera?", la "Y" suele perderse.
- Medir cada toma una sola vez.

## Plano por plano
**`CAM_M`, el encuadre madre (P1b = P3 = P4 = Q2 = Q2b = Q4).** Frente a la máquina, apenas de 3/4, altura de pecho, partir de `CAM_A` (`gym-la-cuota/partes/src/07-escena.js:36`) y abrir. La máquina en el centro-izquierda, tercio de abajo; el que está sentado mira a cámara. La cola arranca a la derecha de la máquina y se va en diagonal hacia el fondo, con las cabezas escalonadas. Mauro, a la izquierda, un paso atrás. **Lo que cambia es cuánta gente hay.** Q2, Q2b y Q4 no mueven la cámara.
`CAM_P1`: la misma, más cerca, con Leandro y Graciela solos. La cola queda **fuera de cuadro**, no tapada.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px y la plata ≥ 110 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,3 | `CAM_P1`: 01 (0,1) · 02 (1,3) · quieto 0,4. En 2,4, corte a `CAM_M`: entra Nacho por la derecha, 03 (2,6) · Sole levanta la mano, 04 (3,5) · aire | "GIMNASIOS" ≥ 120 px hasta 1,3 s; después el chip |
| **P2** 4,3-9,5 | Medio a dos, Nacho de 3/4 y Mauro de frente. 05 (1,7) · Mauro mira a los costados, 06 (0,7) · 07 (1,0) · dos cortes de 0,7 con Sole y con Graciela en el lugar de Nacho y el mismo gesto de Mauro | Burbujas mudas a la altura de la de Nacho |
| **P3** 9,5-14,6 | `CAM_M`, la cola más apretada y dos siluetas más. 08 (1,2) · 09 (1,3) · seis cabezas giran juntas en 0,25 s y quedan (0,6) · 10 (1,2) | Chip "Martes, 15:00.". "La última." muda, chica |
| **P4** 14,6-20,7 | `CAM_M` vacío. Mauro quieto, la máquina sola. Walter asoma por la izquierda en 16,8: 11 (1,7) · pausa (0,6) · 12 (0,5) · medio a dos, 07 (1,0) · Mauro a cámara (0,3) | Rótulo 14,8-17,0. "$ 17.100" ≥ 110 px, arriba de la máquina |
| **Cartel** 20,7-23,0 | - | "Una reserva" / "de horario" / "más tarde…" |
| **Q1** 23,0-26,2 | El medio de P2. 05 · Mauro repite el gesto y se frena con las palmas arriba, 13 (1,1) | Chip |
| **Q1i** 26,2-30,7 | Celular A (2,0) y B (2,5); toque en 29,2; 14 desde 29,4 | "40" ≥ 420 px; "9" ≥ 220 px |
| **Q2** 30,7-34,4 | `CAM_M`, Graciela sola. Aire (0,4) · 01 · espera mirando el asiento (0,9) · 15 (0,9) · aire | Chip. La burbuja de Mauro apunta a él, no a la máquina |
| **Q2b** 34,4-36,7 | `CAM_M`, Leandro y Sole. 02 · se para en 0,5 s y se corre a la izquierda | Rótulo verde, 1,1 s |
| **Q3** 36,7-41,0 | Tablet A (2,1) y B (2,2) | "40 → 26" ≥ 200 px; "$ 16.800" ≥ 200 px |
| **Q4a** 41,0-43,3 | `CAM_M` vacío. Mauro entra, mira a los dos lados, 16 | Chip y "Anotados: 0" ≥ 60 px |
| **Q4b** 43,3-49,1 | `CAM_M` por corte. Aire para ver a todos (0,5) · 01 · 02 de Mauro (17) · 18 · pausa (0,8), push-in corto · 19 · quietos; suben las piernas 5 cm y bajan (0,6) | Chip "13:58." y "A las 14:00: 6" |
| **Cierre** 49,1-51,9 | Mauro a cámara, parado, la máquina al lado; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** "¿Te falta mucho?" / "La última." → la cola → "A las tres." tres veces → todos a las 15:00, todos miran a Mauro → 19:00 vacío, $ 17.100 → "Ahora." → 40, Lleno → 21:00, Reservado ✓ → Graciela le habla a una máquina → 40 → 26 → "Anotados: 0" → Mauro con público → "¿Y la primera?" / "Es la misma."

## Pantallas (textos exactos)
1. **Celular A:** "Estudio Mauro" · "Ahora hay" · **"40"** · "personas" · franja rojo apagado "Lleno".
2. **Celular B:** "¿A qué hora venís?" · "19:00" "Lleno" (gris) · "20:00" "22 anotados" · "21:00" "8 anotados" → toca → cambia la pantalla: **"Reservado ✓"** · "Lunes, 21:00" · **"Sos el 9"**.
3. **Tablet A:** "Lunes, 19:00" · **"40 → 26"** · seis columnas (7, 10, 15, 17, 19, 21), la sombra gris del primer lunes atrás y la verde adelante. Números de las columnas: solo en la de las 19. Valores en `fuentes.md`.
4. **Tablet B:** "Plan tranquilo" · "De 14 a 17" · "12 socios nuevos × $ 1.400" · **"$ 16.800"** · "por mes".

Cuentas: 9 × 1.900 = 17.100 · 12 × 1.400 = 16.800 · 8 + 1 = 9 · 40 − 26 = 14.

## Objetos 3D
**Base: copia de `reels/gym-la-cuota`** (`partes/src/01` a `08`, `assets/personajes.js`, `gen.mjs`, `mk.sh`, `pk.sh`, `snap.sh`, `pasada-snap.sh`, `paso10.sh`, `wip.sh`). Ya tiene la sala, a Mauro, Graciela y Leandro.
| cosa | archivo |
|---|---|
| Sala: constantes, piso, pared, zona A | `gym-la-cuota/partes/src/02-sala.js:50-68` |
| Un asiento tapizado con patas, para partir | `gym-la-cuota/partes/src/02-sala.js:70-72` |
| Sentar a alguien: altura de la cadera y pose | `gym-la-cuota/partes/src/06-poses.js:26` y `:59-60` |
| Leandro, gotas, Mauro, Graciela | `gym-la-cuota/partes/src/04-objetos.js:61-72` |
| Dos socios de relleno | `gym-la-cuota/partes/src/04-objetos.js:76-79` (`RELLENO`) |
| Nacho de gimnasio | `gym-no-veo-cambios/assets/tres.js:434` (`ELENCO.nachoGym`, `personajes.js:48`) |
| Sole | `ELENCO.sole`, `gym-la-cuota/assets/personajes.js:59`; cómo se crea, `gym-pausa/assets/tres.js:769` |
| Walter | `ELENCO.walter`, `gym-la-cuota/assets/personajes.js:111`; creado sin corbata, `ferreteria-no-lo-use/assets/tres.js:578` |
| Caras (`esfuerzo`, `picaro`, `poker`, `curioso`, `verguenza`) | `gym-la-cuota/partes/src/06-poses.js:5-22` |
| Celular a pantalla llena e inserto | `gym-la-cuota/partes/src/03-tarjetas.js:99` y `05-pantallas.js:62` |
| El dedo que toca y el anillo verde | `gym-no-veo-cambios/partes/src/04-objetos.js:99` y `05-pantallas.js:8` |

- **Sacar:** el número flotante, la pesa rusa, la mancuerna, el cajón, el cuaderno, el mostrador y las zonas B y C. Nadie tiene nada en las manos. El mancuernero queda al fondo, bajo.
- **Nuevo:**
  1. **La máquina de piernas (lo primero que hay que hacer).** Sillón para extender las piernas: asiento a 0,50 m y respaldo inclinado, almohadón verde `#5ce611`, estructura crema gruesa, torre de placas navy al costado izquierdo y, adelante de los tobillos, **un rodillo acolchado verde** en un brazo que gira a la altura de la rodilla. El brazo y las canillas rotan juntos con un solo parámetro `u` (0 abajo, 1 piernas estiradas). Manos apoyadas en los muslos: **no hay manijas ni agarre**. Ancho ≥ 45 % del cuadro en `CAM_M`.
  2. **Las canillas de Mauro:** hace falta `u` de 0 a 0,12 una vez, con temblor. Si las piernas del módulo no doblan en la rodilla estando sentado, no forzar: se mueven solo el rodillo y las placas, y los pies acompañan.
  3. **La cola:** posiciones fijas `COLA[i]`, en diagonal, a ~0,55 m. Una función `quienEsta(beat)` prende y apaga gente. Máximo 7 a la vez; los dos de relleno, atrás, con una sola pose.
  4. **El giro de cabezas de P3:** mismo cuadro de arranque para todos. Hasta ±0,9 rad, con algo de torso.
  5. Walter con remera crema y un bolso cruzado, colgado del cuerpo, fijo. Sin corbata ni ojeras.
- **Ropa:** Leandro crema (como está) · Graciela verde muy claro `#cfeebc` · Nacho verde oscuro · Sole navy con cuello crema · Mauro, la de siempre; en Q4, short crema. Probar que ninguno se pierda en la pared.

## Fondo y paleta
Los últimos: verde botella con crema (`ferreteria-no-lo-use`), celeste con toldo navy (`dist-el-que-paga`), crema con cortina navy (`tienda-por-privado`), verde salvia (`taller-mi-cunado`). Gimnasios: crema (`gym-la-cuota`) y verde claro (`gym-no-veo-cambios`). Este: **pared azul medio lisa (~`#34507a`), piso crema, máquina crema con almohadón verde.** Mancuernero navy. Sin franjas ni carteles detrás de las cabezas.
Rojo apagado solo en el rótulo de P4 y en "Lleno". Q4 y Q2, la misma luz que P4: la única diferencia es la gente.
Recurso principal: el mismo encuadre seis veces, lleno o vacío.

## Sonido
Música `pizzicato.wav`; se corta cuando todos giran la cabeza, en el vacío de P4 (solo un zumbido de tubo de luz), en el silencio de la máquina y antes de "Es la misma.".
| acción | SFX |
|---|---|
| Sala llena / vacía | `bsb-murmullo.wav` (`gym-la-cuota/assets/sfx`), muy bajo / `zumbido-largo.wav` (`gym-clase-suspendida/assets/sfx`), casi nada |
| Se abre el plano y aparece la cola / cortes | `whoosh.mp3` / `whoosh-short.mp3` |
| Todos giran la cabeza | `k-cloth_1.wav`, un solo golpe |
| Nacho, Walter y Mauro entran | `paso-0.wav`, `paso-1.wav` |
| Rótulo de plata / fin de P4 | `glitch-1.mp3` / `stinger.wav` |
| Toque / "Reservado ✓" / "Y era la última ✓" | `click-soft.mp3` / `cero.mp3` / `ding.mp3` |
| Las columnas / el total | `k-tick-1.wav` / `notification.mp3` |
| Leandro se para | `k-cloth_2.wav` y `k-metal-click.wav` |
| La repetición de Mauro | `k-metal-medio-1.wav`, sola, sin música |

## Riesgos para construcción
- **Que se entienda que la máquina es una máquina.** Si parece un sillón, no hay reel: torre de placas y rodillo, visibles desde el cuadro 0. Probar P1 a 360 px de ancho antes que nada.
- **Las caras de la cola.** Siete personas en vertical se tapan. Escalonar en profundidad y en altura; que se vean enteras las caras de los que hablan (Graciela, Sole, Nacho). Si no entran, sacar relleno, no achicar.
- **La cola no puede asomar antes de 2,4 s.** Es el primer remate.
- **P2 y los dos cortes:** Mauro idéntico en los tres, al cuadro. El que pregunta cambia, el gesto no. **No hablar al oído.**
- **P4 vacío no puede parecer un error.** La máquina grande y el rótulo llenan el cuadro; Mauro en el medio de las dos cosas.
- **Q2:** si la burbuja "Dice que pases." sale cerca de la máquina, parece que habla ella. Pegarla a Mauro.
- **Q4b:** Mauro mira a cámara y los otros a él. Que no quede nadie con los ojos en el vacío, ni una cabeza pegada a la suya.
- Sentado: que la cadera no atraviese el asiento, ni las canillas el rodillo.
- Muchos personajes alargan el render (SwiftShader): sombras solo en los de adelante.

## Portada
Cuadro limpio de P3 (~10,0 s, `fondo_limpio`, sin burbujas, chip ni logo), con cámara propia más cerrada: Leandro sentado, tranquilo, y la cola entera mirándolo. Todo en la mitad de arriba; no mostrar a Mauro.
`chica` "Lunes, 19:00." · `grande` "¿Te falta mucho?" · `sello` "GIMNASIOS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `gym-no-veo-cambios` y cambiar `t` y los textos.
