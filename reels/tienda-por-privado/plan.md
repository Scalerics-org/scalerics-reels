# tienda-por-privado · plan · TIENDAS ONLINE, dolor + solución (3D real), ~50,1 s estimados

**De qué trata.** Graciela pregunta cuánto sale una lámpara. "Te lo digo por privado": Paola la pasa atrás de una cortina y se lo dice al oído. Después Walter, después la fila, y al final Mica, que trabaja ahí. Parte 2: el precio está en la página y en la etiqueta, y atrás de la cortina hay nueve pedidos. Graciela cumple años: "¿Cuántos?" / "Te lo digo por privado.".

- **Producto:** tienda online con precio, envío y stock a la vista. Qué se promete y qué no: `fuentes.md`.
- **Rubro en pantalla:** "TIENDAS ONLINE" (el dolor es vender por redes; "IMPORTADORAS" queda para stock y costos).
- **Estructura:** parte 1 20,8 + cartel 2,3 + parte 2 23,9 + cierre 3,1 = 50,1 s. Parte 2 + cierre = 27,0 s (**54 %**). Tope 53 s, sin bajar del 51 %.
  **Si la parte 1 pasa de 22 s:** 1) P3 pierde el primer general (1,0 s) y abre en los oídos; 2) la 04 queda en "Lo pienso."; 3) el rótulo baja a 1,7 s.
  **Si se alarga la parte 2:** 1) la tablet de Q3 baja a 1,4 s; 2) la 16 queda en "Hoy cumplo años."; 3) sale la 10.
- **No se tocan:** la etiqueta "Precio por privado" legible en el cuadro 0; los zapatos abajo de la cortina (las tres veces); el silencio de Paola con Mica; los 0,8 s antes de la 18.
- **Regla de oro:** para todos es lo más normal del mundo. Nadie se ríe, nadie se queja, **nadie dice "Instagram"** ni explica el chiste.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-graciela | Gacrux | ¿Cuánto sale? | P1 y Q1 (mismo audio) | pregunta simple, amable |
| 02-paola | Aoede | Te lo digo por privado. | P1 y P2 (mismo audio) | natural, servicial, como "pasá por acá"; cero misterio |
| 03-paola | Aoede | Mil quinientos noventa. | P1c y P3 (mismo audio) | **susurro** al oído, claro, sin apuro; que se pueda cortar entre palabras |
| 04-graciela | Gacrux | Gracias. Lo pienso. | P1c | cortés, bajito |
| 05-walter | Umbriel | ¿Cuánto sale? | P2 y Q2 (mismo audio) | de paso, curioso |
| 06-graciela | Gacrux | No te puedo decir. | P2 (remate) | leal, un poco importante |
| 07-mica | Zephyr | Pao, ¿cuánto sale? | P4 | de trabajo, sin intención |
| 08-paola | Aoede | Trabajás acá, Mica. | P4 | **ronca**, cansada, sin reto; tra-ba-JÁS |
| 09-mica | Zephyr | Y nunca me lo dijiste. | P4 (remate) | constata, sin reproche |
| nar | Rasalgethi | Una tienda online más tarde. | cartel | reusar `tienda-reyes/assets/voice/narrador.wav` |
| 10-graciela | Gacrux | ¡Ah, lo dice! | Q1 | sorpresa contenta |
| 11-walter | Umbriel | Mil quinientos noventa. | Q2 | lee en voz alta, fuerte |
| 12-walter | Umbriel | ¿Se puede decir? | Q2 (remate) | bajito, preocupado de verdad |
| 13-paola | Aoede | Está en la página, Walter. | Q2 | tranquila, con cariño |
| 14-mica | Zephyr | Pao, ¿y estos nueve? | Q3 | sorprendida |
| 15-paola | Aoede | Vieron el precio. | Q3 | simple, contenta, cayendo |
| 16-graciela | Gacrux | Me la regalo yo. Hoy cumplo años. | Q4 | contenta, al pasar |
| 17-paola | Aoede | ¡Felicidades! ¿Cuántos? | Q4 | cariñosa; pausa corta en el medio |
| 18-graciela | Gacrux | Te lo digo por privado. | Q4 (remate final) | **la misma música que la 02** |
| 19-paola | Aoede | ¡No te creo! | Q4 | sorpresa sincera, de halago |
| 20-paola | Aoede | Comentá PRIVADO, y eso sí te lo mando por privado. | cierre | a cámara, cómplice; el peso en "eso sí" |

20 tomas nuevas, 24 líneas oídas, ~80 palabras distintas con cartel y cierre. Tonos base: Graciela y Walter, `parrilla-diez-minutos/partes/lineas.tsv`; Paola y Mica, `tienda-reyes/partes/lineas.tsv`. En Paola agregar "dueña de una tienda de 38 años".
Elegir **juntas** 02 con 18. La 03 y la 11 tienen que decir el mismo número entero. Medir cada toma una sola vez.
**Cuidado con:**
- **"Pao,"** el STT casi nunca lo oye (en `tienda-cambio` y `tienda-reyes` tampoco): la burbuja lo cubre, no regenerar por eso.
- **Números:** escribirlos en letras. El STT devuelve "1590": vale.
- **El susurro:** llega muy bajo. Subirlo en la mezcla (±2 LU de las otras voces) y sin música fuerte: voz-resto ≥ 6 LU también ahí. Si Gemini no susurra bien, toma normal en voz baja con pasabajos suave, no aire agregado.
- **Detrás de la cortina** (19): pasabajos suave (~2,5 kHz) y un poco menos de nivel; que se entienda.
- **"Comentá"** el STT lo oye "comenta", como siempre. Dos "priv…" en la 20: que no se coma ninguno.
- Nadie dice la palabra "Scalerics" en la voz (es la difícil: ver `pronunciacion/`).

## Plano por plano
**El encuadre madre `CAM_C0` (P1, P2, P3 general, P4, Q2, Q3 y Q4): uno solo, al píxel.** De frente a la cortina, altura de pecho, ~3,2 m, fov 46. La cortina ocupa el tercio derecho, de arriba a casi abajo; los que hablan, a la izquierda y al centro, del muslo para arriba, **salvo** que los zapatos abajo de la cortina se vean: luz de 22-25 cm entre la tela y el piso. Si no entran las dos cosas, corte a `CAM_PIES` (abajo).
**`CAM_PIES`:** medio bajo de la cortina cerrada: dos tercios tela, un tercio piso y zapatos. Siempre el mismo.
**`CAM_OIDO`:** primer plano de dos cabezas, fondo casi negro navy, la lámpara abajo ilumina las caras.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-3,6 | `CAM_C0`, push-in leve. 01 (0,9) · 02 (1,4) mientras corre la tela · entran (0,6) · se cierra, los pies (0,7) | "TIENDAS ONLINE" ≥ 98 px hasta 1,4 s; chip. Etiqueta "Precio por privado" ≥ 260 px de ancho |
| **P1c** 3,6-6,3 | `CAM_OIDO`: 03 (1,5) · Graciela asiente, 04 (1,2) | Burbujas; la del susurro, letra más chica (≥ 48) y borde punteado |
| **P2** 6,3-10,7 | `CAM_C0`: se abre (0,3), 05 (0,8) · Graciela abre la boca y la cierra (0,6) · 06 (1,1) · 02 (1,4) | - |
| **P3** 10,7-15,5 | General algo más abierto, la fila (1,0) · tres `CAM_OIDO` de ~0,6 s, la 03 repartida (1,8) · general: se van tres (2,0) | Chip "11:30.". Burbujas "Mil…" / "quinientos…" / "noventa." Rótulo: "$ 14.310" ≥ 120 px |
| **P4** 15,5-20,8 | `CAM_C0`, local vacío. 07 (1,2) · primer plano de Paola, 08 (1,2) · 09 (1,2) · pausa, mira a los dos lados (0,7) · abre, entran y se cierra (1,0), los pies | Chip "13:00." |
| **Cartel** 20,8-23,1 | - | "Una tienda online" / "más tarde…" |
| **Q1** 23,1-29,1 | Living: 01 (1,2) · celular a pantalla llena (4,2), tres toques; la 10 cuando el precio ya se ve · Graciela contenta (0,6) | Chip. "$ 1.590" ≥ 220 px, quieto ≥ 1,2 s antes del primer toque. Rótulo verde ≥ 1,2 s |
| **Q2** 29,1-35,6 | `CAM_C0`: 05 (0,9) · Paola gira la etiqueta (0,5) · inserto con la 11 (1,5) · Walter: se tapa la boca, mira (0,6), 12 (1,1) · 13 (1,6) | Chip "Miércoles, 10:00.". "$ 1.590" ≥ 240 px |
| **Q3** 35,6-39,8 | `CAM_C0`: Mica corre la cortina (0,3), las nueve cajas; 14 (1,2) · 15 (1,0) · tablet (1,7) | "9" ≥ 300 px |
| **Q4** 39,8-47,0 | `CAM_C0`: 16 (2,1) · 17 (1,5) · pausa (0,8) · 18 (1,4) corriendo la tela con el gesto de P1 · se cierra, los pies, Walter y Mica se inclinan (0,5) · 19 (0,9) | Chip "11:00." |
| **Cierre** 47,0-50,1 | Paola a cámara, la cortina atrás; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** etiqueta "Precio por privado" → atrás de la cortina, al oído → Walter: "No te puedo decir." → ocho en fila → 9 se fueron, $ 14.310 → la empleada pregunta lo mismo y también pasa → "$ 1.590" en el celular → en la etiqueta: "¿Se puede decir?" → nueve cajas → "¿Cuántos?" / "Te lo digo por privado." → los pies.

## Pantallas (textos exactos)
1. **Celular, ficha (Q1):** "Casa Pao" · foto · "Lámpara luna" · **"$ 1.590"** · "Envío a Montevideo: $ 190" · "Quedan 12" · [Comprar].
2. **Entrega:** "¿Cómo lo querés?" · "Envío · $ 190" · "Retiro en el local · sin costo" (se marca) · "Total $ 1.590" · [Pagar].
3. **"Pagado ✓"** · "Retirá tu lámpara mañana desde las 10:00".
4. **Tablet (Q3):** "Pedidos de anoche" · **"9"** · "Pagados ✓" · "8 envíos · 1 retiro".
5. **Etiqueta, parte 1:** "Precio" / "por privado" (a mano, Caveat navy). **Parte 2:** **"$ 1.590"** en Lexend 800, un código chico y "Está en la página".
6. **Las nueve cajas:** Graciela, Lucía, Rodrigo, Susana, Marta, Caro, Nelson, Julia, Beto. Solo se tiene que leer "Graciela".

## Objetos 3D
**Base: copia de `reels/tienda-reyes`** (código partido en `partes/src/01` a `07`, scripts `mk.sh`, `pk.sh`, `snap.sh`, `pasada-snap.sh`, `paso10.sh`, `partes/cola.py`). Ya tiene el local, Paola, Mica, celular y tablet con su agarre.
| cosa | archivo |
|---|---|
| Local, pared del fondo y puerta | `tienda-reyes/partes/src/03-lugares.js:9-40` |
| Agarre del celular y de la tablet | `tienda-reyes/partes/src/04-personajes.js:119` · `07-render.js:14` (`apoyarCel`) |
| Graciela y Walter (sin corbata) | `tienda-cambio/assets/tres.js:451-452` (y `PAT_G`, `:454`) |
| La fila: ocho extras con otra ropa | `tienda-cambio/assets/tres.js:469-488` (`EXTRAS`), con las manos vacías |
| Living de Graciela y su pose en el sillón | `tienda-cambio/assets/tres.js:361-392` (`LIV`), `:834` (`GS`), `:860` (`CAM_LIV`) |
| Lámpara luna prendida, con luz y halo | `/home/user/scalerics-reels/reels/tienda-paysandu/assets/tres.js:434-446` (`LUNA`) |
| Cajas de regalo con moño | `tienda-cambio/assets/tres.js:196-211` (`crearMono`, `crearRegalo`) |
| QR inventado | `tienda-cambio/assets/tres.js:420` (`qr`) |

- **Sacar:** Reyes, camello, duna, monopatines, almanaque, pasto y balde, la fila con regalos, el cartel CAMBIOS.
- **Nuevo:**
  1. **LA CORTINA (lo primero; es el reel).** Barral navy con aros y una tela de ~1,3 × 2,1 m, navy claro `#2c4268` con ruedo verde. Un plano subdividido (≥ 60 columnas) con pliegues en seno: al abrirse, el ancho baja al 25 % y los pliegues se aprietan y se hacen más hondos. Función pura de `u` (0 cerrada, 1 abierta); los aros siguen a los pliegues. Doble faz, normales recalculadas. Va en la pared del fondo, a la derecha de la puerta, donde estaba el almanaque (x ~0,95 a 2,25; z -3,3), con un vano detrás.
  2. **El rincón de adentro:** un cajón de tres paredes navy detrás del vano, de ~1,3 m de fondo. En la parte 1, vacío y en penumbra; en Q3, con luz y un estante de 3 × 3. Los `CAM_OIDO` se filman ahí o en una copia aparte (x = 100).
  3. **La etiqueta:** cartulina crema de ~16 × 10 cm con hilo. Dos texturas.
  4. **La mesa de exhibición,** chica, a la izquierda de la cortina, con una lámpara luna.
- **Continuidad:** hay **una** lámpara por plano, salvo Q4 (la de Graciela va en la caja). La que Graciela lleva adentro en P1 vuelve a la mesa en P2 (Paola la trae). Mica trae otra, apagada, en P4. Paola: rodete prolijo en P1; despeinada y con el vaso en P4; prolija en la parte 2.

## Fondo y paleta
Local crema `#efeee5`, cortina navy claro, el rincón de adentro navy casi negro con la luz cálida de la lámpara: ese contraste es lo que hace distinto al reel. Verde `#5ce611` solo en "$ 1.590", los tildes, el ruedo y los moños. Rojo apagado `#c7655b` solo en el rótulo de P3.
Recurso principal: **una cortina y unos pies.**

## Sonido
La música (`bgm/pizzicato.wav`, parte 1; `pizzicato-lleno.wav`, parte 2) se corta al pasar la cortina en P1c y P3, en la pausa de P4 y en la de Q4. Adentro, casi silencio.
| acción | SFX (en `tienda-reyes/assets/sfx` salvo que se diga) |
|---|---|
| La cortina, **siempre igual** | `k-cloth_1.wav` + `k-metal-liviano-2.wav` muy bajo para los aros (de `estetica-gift-card`). **No usar `bsb-cortina.wav`: es una persiana de metal** |
| Pasos / la fila que se va | `paso-0..4.wav` / `campanita.wav` una vez |
| Rótulo de plata / corte al cartel | `glitch-1.mp3` / `stinger.wav` |
| Cartel | `whoosh.mp3` + `pop.mp3` |
| Precio en la ficha / toques / pagado | `pop.mp3` / `click-soft.mp3` / `cero.mp3` |
| La etiqueta que gira | `k-page-turn.wav`, bajo |
| Aire del local | `calle.wav`, muy bajo |

## Riesgos para construcción
- **La cortina decide si el reel se ve bien.** Probarla sola, cerrada, a medio correr y abierta, antes de traer personajes. Nadie la atraviesa: los que entran pasan con `u` ≥ 0,9 y se cierra cuando ya están 40 cm adentro.
- **Los pies:** que sean los de los personajes de verdad, quietos, con zapatos distintos (Graciela marrones, Paola y Mica de otro color) para saber quiénes son.
- **La mano que corre la tela** es el mismo gesto en P1, P2, P4 y Q4: hacerlo una vez y reusarlo con Paola y con Graciela.
- **Al oído:** la mano de Paola no entra en la cara de nadie y se le tiene que ver media boca. Cabezas a ≥ 6 cm.
- **P3:** ocho extras solo en el general; en los oídos, dos personajes por plano. Si pesa, seis, y nunca menos de seis.
- Luz cálida desde abajo: que no parezca una película de miedo. Relleno navy suave de frente, ojos abiertos.
- Q4: Walter y Mica se inclinan sin tocar la tela, y las caras se les siguen viendo.
- En Q2 la cortina está cerrada: que no asomen las cajas de Q3 por abajo (el estante arranca a 35 cm o queda atrás).

## Portada
Cuadro limpio propio (`fondo_limpio`, sin rubro, burbujas, chip ni logo): la cortina entreabierta; Paola asoma medio cuerpo con el dedo en los labios y, al lado, Graciela con la lámpara prendida y la etiqueta "Precio por privado" legible. Todo en la mitad de arriba. Base: P1, ~2,2 s, con cámara propia.
`chica` "Martes, 10:00." · `grande` "¿Cuánto sale?" · `sello` "TIENDAS ONLINE" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `tienda-reyes` y cambiar `t`, textos y nota.
