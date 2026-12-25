# tienda-reyes · plan · TIENDAS ONLINE, dolor + solución (3D real), ~50,2 s estimados

**De qué trata.** Los Reyes Magos le preguntan a Casa Pao si llega para Reyes. Paola pregunta a qué departamento, como siempre: a los diecinueve.
Averigua a mano hasta el otro día y, por esa demora, Rivera ya no llega. Entonces les pide que corran Reyes. En la parte 2 la ficha del producto
contesta sola, y los Reyes pasan a retirar el que no llegaba y uno más, que es de Melchor.

- **Producto:** tienda online con fecha de llegada por departamento. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,8 s + cartel 2,3 s + parte 2 23,0 s + cierre 3,1 s. Parte 2 + cierre = 26,1 s (**52 %**). Tope: 52 s.
- **Palabras:** 89 distintas contando cartel y cierre, más dos audios repetidos.
- **Si se alarga la parte 1:** 1) el montaje de P2 pierde la vuelta a la duna; 2) el inserto del cuaderno de P3 baja a 0,8 s.
  **Si se alarga la parte 2:** 1) la lista de 19 tildes baja a 0,8 s; 2) sale el inserto de la tablet de Q3; 3) sale Q2 entero (3,8 s).
- **No se tocan:** "Te averiguo." dos veces con el mismo audio; los 0,8 s en que los Reyes lo piensan; la pausa antes de "Melchor." y la de "Ese es mío.".
- **Nadie queda mal:** Paola contesta a todos, pero de a uno y a mano. Los Reyes tienen paciencia de siglos. No se culpa a ningún correo.

**Base 3D: copia de `reels/tienda-cambio`:** Paola, Mica, local con mostrador, puerta, tablet, celulares, globos, rótulos y time card.
Salen la fila, el cartel CAMBIOS, la pila DESPUÉS, Walter, Graciela y el living.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-melchor | Melchor | Algieba | Buenas. ¿Llega para Reyes? | P1 y Q1 (mismo audio) | cliente común, amable, sin solemnidad |
| 02-paola | Paola | Aoede | ¿A qué departamento? | P1 | por reflejo, la dijo cuarenta veces hoy |
| 03-melchor | Melchor | Algieba | A los diecinueve. | P1 | tranquilo, como si fuera poca cosa |
| 04-paola | Paola | Aoede | Te averiguo. | P1 y P2 (mismo audio) | automática, amable, ya agotada |
| 05-mica | Mica | Zephyr | Pao, ¿llega a Salto? | P2 | de rutina |
| 06-paola | Paola | Aoede | ¡Averigüé! A Rivera llega el siete. | P3 | triunfal; no escucha lo que está diciendo |
| 07-melchor | Melchor | Algieba | Reyes es el seis. | P3 | con paciencia, sin reproche |
| 08-paola | Paola | Aoede | ¿Y no lo pueden correr, como los feriados? | P4 (remate) | pregunta sincera, esperanzada, nada de broma |
| 09-baltasar | Baltasar | Iapetus | Ese no se corre. | P4 (remate) | sereno, definitivo, amable |
| nar | Narrador | Rasalgethi | Una tienda online más tarde. | cartel | reusar `tienda-paysandu/assets/voice/narrador.wav` |
| 10-melchor | Melchor | Algieba | Rivera, el martes. ¡Llega! | Q1 | lee; se alegra |
| 11-melchor | Melchor | Algieba | Artigas no llega. | Q1 | constata, un poco preocupado |
| 12-baltasar | Baltasar | Iapetus | Ese lo pasamos a buscar. | Q1 | resuelve al toque |
| 13-mica | Mica | Zephyr | ¿Hoy nadie pregunta? | Q2 | extrañada |
| 14-paola | Paola | Aoede | Ya lo leyeron. | Q2 | tranquila, media sonrisa |
| 15-melchor | Melchor | Algieba | Venimos a retirar. | Q3 | cliente común, como en la 01 |
| 16-paola | Paola | Aoede | ¿A nombre de quién? | Q3 | trámite, mirando la tablet |
| 17-melchor | Melchor | Algieba | Melchor. | Q3 | llano, sin énfasis: el chiste es que no lo tenga |
| 18-paola | Paola | Aoede | ¿Y el otro a qué departamento va? | Q3 | todavía impresionada, profesional |
| 19-melchor | Melchor | Algieba | Ese es mío. | Q3 (remate final) | bajito, digno, pescado |
| 20-paola | Paola | Aoede | Comentá REYES y te mando cómo funciona para tu tienda. | cierre | a cámara, cálida |

20 tomas nuevas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
Melchor tiene unos 70 años; Baltasar, unos 50 y voz grave. Los Reyes hablan en rioplatense: nada de acento español ni "extranjero".

## Plano por plano
Burbujas ≥ 44 px; chips ≥ 44 px; rótulos ≥ 46 px; celular y tablet ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-6,6 | Duna, plano medio de Melchor en el tercio izquierdo con el celular bajo la barbilla (la luz le da en la cara); Gaspar y Baltasar atrás a la derecha; cabeza del camello arriba de su hombro. Corte a 1,8 s: Paola en el mostrador, escribiendo. Vuelta a la duna 3,1 s. Primer plano de Paola 5,0 s: levanta la vista, pausa, contesta | "TIENDAS ONLINE" ≥ 130 px hasta 1,7 s. Chips "Oriente, 18:00." y "Casa Pao, 12:00." |
| **P2** 6,6-12,0 | Dos tiros Mica / Paola, mismo gesto que en P1 (2,4 s). Montaje de tres cortes: cuaderno (0,9), contador (1,2), duna con el camello dormido (0,9) | Tres chats genéricos. Contador "Sin contestar" 1 → 41 (≥ 150 px). Rótulo rojo apagado "41 preguntaron · 12 no esperaron" / "$ 22.680" (≥ 90 px, 1,4 s). "Casa Pao · escribiendo…" |
| **P3** 12,0-16,6 | Paola despeinada, cuaderno en alto (2,3 s). Inserto del cuaderno (1,0 s). Duna: medio de Melchor (1,3 s) | Chip "Jueves 31, 12:00.". Cuaderno, a mano: "Rivera" / "ayer: llegaba el 5" / "hoy: llega el 7", el 7 ≥ 120 px y en rojo apagado |
| **P4** 16,6-21,8 | Paola y el almanaque: el marcador va del 6 al 11 (0,6 s, sin voz); primer plano de Paola preguntando. Duna: los tres de frente, se miran (0,8 s); push-in a Baltasar. **Primer plano del camello: mira a cámara y niega** (0,8 s) | Almanaque "ENERO" con la grilla real de 2027 (1 viernes, 6 miércoles, 11 lunes), el 6 en círculo con "REYES". Burbujas |
| **Cartel** 21,8-24,1 | - | Time card verde: "Una tienda online" / "más tarde…" |
| **Q1** 24,1-34,6 | **Encuadre exacto del cuadro 0** (1,6 s, mismo audio). Celular a pantalla llena, sin mano, con un pulso verde en cada toque (4,2 s). Duna: Melchor contento (0,8 s). Celular: Artigas (1,8 s). Duna: Baltasar resuelve (2,1 s) | Ver "Interfaz". Rótulo verde "Si no llega, te lo dice antes de pagar" (1,3 s) |
| **Q2** 34,6-38,4 | **Encuadre de P2**, ordenado: cajas con moño verde sobre el mostrador, el cuaderno trabando la puerta. Inserto de la tablet (1,3 s) | Chip "Miércoles 30, 12:10.". Tablet "Sin contestar: 0" (≥ 120 px) · "Salen hoy: 27 pedidos" |
| **Q3** 38,4-47,1 | General: los tres en fila frente al mostrador, el camello asomado por la puerta (1,9 s). Paola con la vista en la tablet. **Primer plano de Melchor con la corona llenando el cuadro**, pausa, "Melchor.". Paola levanta la vista, Mica atrás con la boca abierta (1,0 s). Los dos monopatines en el mostrador. Los tres: Gaspar y Baltasar miran al techo. "Ese es mío." General: cruza en monopatín (1,3 s) | Chip "Martes 5, 18:00.". Tablet "Melchor · retira 2" (≥ 90 px). Etiqueta "Artigas" en uno; el otro, sin etiqueta |
| **Cierre** 47,1-50,2 | Paola a cámara en el mostrador, push-in suave; en la puerta el camello mastica | Tarjeta "Comentá" / "REYES" (recuadro verde) / "y te mando cómo funciona para tu tienda" · último 1,5 s: "Tu tienda online, con el día que llega" / "scalerics.com" |

**Prueba sin sonido:** un Rey pregunta si llega para Reyes → "A los diecinueve." → "Te averiguo." dos veces → 41 y $ 22.680 → "llega el 7" → la flecha
en el almanaque → "Ese no se corre." → el camello dice que no; después la fecha en la ficha → "0 sin contestar" → "Melchor." → "Ese es mío.".

## Interfaz (Lexend, números en mono; tienda y chat genéricos)
1. **Ficha:** foto del monopatín · "Monopatín" · "$ 1.890" · "¿A qué departamento?" [Elegí ▾].
2. **Rivera:** "Llega el martes 5 ✓" (≥ 90 px, verde) · "Para Reyes, compralo hasta hoy, 18:00" · [Pagar $ 1.890 + envío]. Abajo, chico: "Fecha
   estimada con los días de reparto de la tienda".
3. **Pagado ✓** · "Compra 1 de 19" y enseguida la lista de los 19 con su día y su tilde; arriba, "18 llegan antes de Reyes ✓".
4. **Artigas:** "Llega el jueves 7" · "No llega para Reyes" (rojo apagado, ≥ 80 px) · [Retirar en el local] → "Listo para retirar ✓".
5. **Tablet, Q2:** "Sin contestar: 0" · "Salen hoy: 27 pedidos" · renglones "Salto · llega lunes 4", "Rivera · llega martes 5", "Canelones · llega jueves 31".
6. **Tablet, Q3:** "Retiros de hoy" · "Melchor · retira 2" · "Monopatín × 2 · Pagado ✓".

## Objetos 3D
- **Reusar de `tienda-cambio`:** Paola, Mica, local, mostrador, puerta con campanita, tablet, celulares, regalos con moño, `crearReloj`.
- **Modelo nuevo 1, el Rey (`crearRey(cfg)`), una sola vez con tres variantes.** Cuerpo de `crearPersonaje`; se suman corona, capa y barba llena.
  La `barba` que ya existe es una sombra translúcida de pocos días: no sirve, hay que hacer una de volumen que deje libre la boca.
  - Corona: aro con cinco puntas y piedras verdes, dorado apagado, igual en los tres. **Ojo:** el `crearCorona` de `personajes.js` es la corona de un velorio.
  - Melchor: piel clara, barba blanca larga, túnica navy claro, capa crema con borde verde. Gaspar: piel media, barba castaña, capa navy claro con
    borde crema. Baltasar: `PIEL.morena`, barba negra corta y cuidada, capa verde oscuro con borde crema. Rasgos con el mismo estilo que todos.
  - La capa solo se mueve en el paseo en monopatín; el resto del tiempo, quieta con un vaivén mínimo.
- **Modelo nuevo 2, el camello: solo cabeza y cuello**, siempre cortado por el cuadro o por la puerta. Párpados pesados con pestañas, mandíbula que
  mastica de costado, orejas chicas, hocico partido. Gestos: masticar, dormir, mirar a cámara, negar. Cabezada navy con borlas verdes. Que no parezca caballo ni llama.
- **Utilería simple:** monopatín (tabla navy, dos ruedas, manubrio con puños verdes, moño), duna (dos planos ondulados y estrellas con semilla fija, una
  más grande), almanaque de enero, cuaderno de departamentos, balde con agua y atado de pasto.
- **Continuidad:** el cuaderno está en P1-P4 y en Q2 traba la puerta. El balde y el pasto solo en Q3 y el cierre. Paola se despeina solo en P3 y P4.
- **Paseo en monopatín:** plano general, de costado, manos fijas al manubrio, un solo recorrido recto. Los pies tapados por la túnica: no hay que animar piernas.

## Fondo y paleta
Duna navy con arena crema en penumbra y luz fría de celular; local crema con navy. Verde `#5ce611` para lo que llega; rojo apagado solo para el 7, "No llega"
y la plata perdida. Dorado apagado solo en las coronas. Recurso principal: el contraste duna / mostrador.

## Sonido (de `tienda-cambio/assets/sfx` salvo que se diga)
| acción | SFX |
|---|---|
| Duna / local | `bsb-viento.wav` bajo (de `dist-vacaciones`) / `calle.wav` muy bajo |
| Mensajes / contador | `notification.mp3` / `k-tick-1.wav` |
| Cuaderno / marcador en el almanaque | `k-page-turn.wav` / `bsb-marcador.wav` |
| Rótulo de plata | `glitch-1.mp3` |
| Pausa de los tres Reyes | música cortada seca, solo viento |
| Camello que niega y corte | `stinger.wav` |
| Cartel | `whoosh.mp3` + `pop.mp3` por palabra |
| Toques / tildes / pagado | `click-soft.mp3` / `k-tick-2.wav` / `cero.mp3` |
| Entran los Reyes | `campanita.wav`, `puerta-abre.wav`, `paso-0..4.wav` |
| Monopatín | `bsb-rueditas.wav`, `k-cloth_1.wav` (la capa) |
| Música | `bgm/pizzicato.wav` en la parte 1, `pizzicato-lleno.wav` en la parte 2. Sin villancicos |

## Portada
Cuadro limpio de P1 (~0,6 s, `fondo_limpio`, sin título, chip, burbujas ni logo): Melchor con la cara iluminada por el celular, los otros dos y el camello, todos
en la mitad de arriba. `chica` "30 de diciembre." · `grande` "¿Llega para Reyes?" · `sello` "TIENDAS ONLINE". El `t` se ajusta con el render.

## Riesgos para construcción
- **El camello y las barbas son lo que decide si se ve a la altura de `abren-hoy-completo`.** Probarlos primero, en un cuadro fijo, antes de animar nada.
- Las coronas suben la altura de los personajes: revisar burbujas y encuadres, y que ninguna atraviese el marco de la puerta en Q3.
- Tres Reyes, Paola, Mica y el camello juntos solo en el general de Q3. El resto va con dos o tres personajes por plano.
- El almanaque tiene que leerse antes de la pregunta de Paola; sin él, "correr" no se entiende en mudo.
- STT: "averigüé" y "Melchor" pueden salir mal oídos.
- Si "Ese es mío." queda después de 46 s, recortar Q2 antes que acelerar el final.
