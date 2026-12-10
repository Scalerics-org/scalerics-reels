# corralon-camion · revisión de arte r2 (QA visual sobre el MP4)

Render: `reels/corralon-camion/renders/corralon-camion-final.mp4` (1080x1920, 30 fps, 47,03 s).
Método: cuadros cada 0,25 s (`renders/qa-r2/f/`, cuadro i = (i-1)/4 s), hojas con segundo (`renders/qa-r2/hojas/h0..h7.jpg`, 6 s cada una), ampliaciones (`renders/qa-r2/big/`, montajes `renders/qa-r2/m1..m10.jpg`), cortes detectados con `select=gt(scene,0.18)` (3,67 · 5,13 · 6,97 · 9,07 · 11,5 · 13,93 · 17,27 · 18,3 · 21,13 · 23,3 · 24,6 · 26,07 · 27,4 · 28,6 · 29,7 · 32,83 · 34,2 · 36,43 · 37,17 · 37,7 · 37,93 · 38,93 · 41,3 · 43,1 · 43,63 · 44,2) y tiras a 30 fps de ±0,3 s alrededor de cada uno (`renders/qa-r2/cut/c<seg>.jpg`, agrupadas en `renders/qa-r2/cuts0..6.jpg`). Portada: `renders/qa-r2/portada-chica.jpg` (con las líneas del recorte 4:5).

**Veredicto: SE PUEDE ENTREGAR. 0 defectos de gravedad alta.** 3 medios (conviene arreglarlos si hay ronda) y 10 bajos.

## Los altos de la ronda 1: arreglados
- Pala que atravesaba la cara de Pepe: **arreglado.** A 31,1-31,5 s la pala se suelta y cae al piso antes de que Pepe se pare; a 31,75-32,5 s Pepe se estira con las manos en la nuca, sin nada en la cara (`big/t31.5.jpg`, `big/t32.0.jpg`).
- Piernas dentro del balde: **arreglado.** Parado, el balde queda atrás de las piernas (`big/t32.0.jpg`).
- Gorra de Cacho en la cara de Pepe en la firma: **arreglado.** A 37,25-37,9 s cabezas separadas, Cacho sostiene el celular entre los dos y el dedo de Pepe está sobre la pantalla; después el inserto "Entregado 10:41 · Recibió: Pepe · Firma" (`big/y37.4.jpg`, `big/y37.85.jpg`).
- Batea flotando: **arreglado.** A 36,5 s apoyada en el chasis; a 37,0-37,2 s se inclina sobre el borde trasero y la arena cae en la lona, montaña grande (`big/t36.5.jpg`, `big/t37.0.jpg`).
- De los medios de r1 también quedaron bien: camión en cuadro en la grúa (9,07-11,4 s), burbujas de Gustavo por teléfono con ícono ("Sí.", "¿Viste?"), Cacho de 3/4 en "Era este eucalipto." (34,2-36,4 s), pin sin la raya negra, Tito agarrando la pala, Mónica de 3/4 con el celular en "Pepe: diez y cuarenta.", hoja de reparto sin el broche encima del título ni burbuja tapando renglones, tablet de Q5 con el panel.

## MEDIA

1. **32,83-33,45 s · el pin verde nace y se queda detrás del chip "10:38."** (arriba a la izquierda): durante ~0,6 s se ve medio pin asomando por el costado del chip, después baja y queda limpio. Era el punto 8 de r1, sigue a medias. Cuadros: `big/t32.75.jpg`, `big/t33.0.jpg`, tira `cut/c32.833.jpg`. Sugerencia: que el pin arranque más a la derecha/abajo (x > 300 px, y > 200 px) o mover el chip a la derecha en esa escena.
2. **38,93-41,3 s · Tito en el mostrador: el gorro navy se pierde contra la pared de chapa navy.** Sin contorno, se lee como una cabeza pelada oscura; el personaje no se reconoce como el Tito de la obra (18,5-21 s), justo cuando tiene que decir "Gustavo, ¿no se te pierde otra arena?". Cuadros: `big/t39.0.jpg`, hoja `hojas/h6.jpg`. Sugerencia: luz de recorte / contraluz en la cabeza, o un fondo más claro detrás (pizarrón, estantería crema), o borde crema en el gorro.
3. **37,0-37,4 s · la arena que cae es una columna semitransparente** (se ve la batea y la lona a través), parece un fantasma de humo ocre más que arena. Cuadros: `big/t37.0.jpg`, tira `cut/c37.167.jpg` fila 1. Sugerencia: chorro opaco (o con opacidad ≥ 0,9) y más angosto en la compuerta, abriéndose al llegar al montón.

## BAJA

4. **0,0-3,6 s (cuadro 0) y portada · la tapa negra del mango de la pala** queda pegada al ala del casco de Pepe y se lee como una rayita negra suelta flotando al lado del casco. `big/crop1.0.jpg`, `renders/qa-r2/portada-chica.jpg`. Sugerencia: mango un poco más corto o tapa del color de la madera.
5. **0,0-3,6 s · rayitas navy verticales** (hierros/postes de la obra de Tito) asomando por arriba de la medianera, encima de la cabeza de Mónica; se leen como motas (sigue de r1 #18). `big/t3.0.jpg` (zona x≈870, y≈290 de la mitad).
6. **29,7-31,2 s · Pepe "sentado en el aire":** de frente no se ve el balde debajo (queda tapado por las piernas), parece sentado sobre nada; recién se ve el balde cuando se para (32,0 s). `big/crop30.jpg`. Sugerencia: girar un poco el balde o la cámara para que asome el borde del balde.
7. **14,0-15,7 s y 29,7-30,5 s · Pepe cortado por el borde izquierdo** (media cara/el casco). `big/t14.25.jpg`, `big/t30.0.jpg`.
8. **4,93-5,1 s · la cámara pasa rozando el mentón de Gustavo** camino al celular: un par de cuadros con la barbilla marrón ocupando el tercio de arriba. `big/x4.97.jpg`, `big/x5.0.jpg`. No rompe; se puede abrir un poco la curva.
9. **18,6-18,77 s · cruce por la medianera:** ~0,15 s de solo pared y arena, sin personaje. Tira `cut/c18.3.jpg` (últimos cuadros). Casi imperceptible.
10. **41,3-43,1 s · "Ya no. Mandame la ubicación.":** el dorso negro de la tablet ocupa el abajo-izquierda como una losa negra y la cara de Gustavo queda pegada al borde izquierdo (a 42,0 s el ojo izquierdo casi en el borde). `big/t42.0.jpg`. Sugerencia: cámara un poco más a la derecha o la tablet fuera de cuadro.
11. **27,6-27,7 s · el pin cae por encima del texto "Ubicación: esperando…"** de la tablet un instante antes de que cambie a "Ubicación ✓". Tira `cut/c27.4.jpg` (último cuadro), `big/y27.7.jpg`.
12. **38,0-38,9 s · textos chicos del inserto "Entregado":** "Tu pedido salió · Llega 10:40", "HOY 10:41" y "Firma:" quedan en ~30-34 px, en el límite. Lo importante ("Entregado 10:41 ✓", "Recibió: Pepe") se lee bien. `hojas/h6.jpg`.
13. **18,5-21,1 s · la pala de Tito está vacía** (el plan decía "pala llena"); el chiste se entiende igual con la montaña atrás. `big/t19.0.jpg`.

## Revisado y sin defectos
- Cuadro 0: "CORRALONES" + "Martes, 10:05." y la escena ya en curso; burbujas sin faltas en todo el reel ("Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala.", "Salió a las ocho.", "Gustavo. Acá dice: después del eucalipto.", "Sí. Después del eucalipto.", "Son todos eucaliptos.", "Gustavo, llegó la arena.", "¿Viste?", "Al de al lado.", "¡Gracias, Gustavo!", "¿Dirección?", "Después del eucalipto.", "Mandame la ubicación.", "Pepe: diez y cuarenta.", "Suelto la pala.", "Era este eucalipto.", "Gustavo, ¿no se te pierde otra arena?", "Ya no. Mandame la ubicación.").
- Sin texto fantasma en ningún corte, sin texturas negras ni pantallas vacías, sin franjas vacías, sin objetos que atraviesen personajes.
- Cartel "Un sistema de reparto más tarde…" (21,13-23,3 s) limpio, sin "Scalerics"; iris de salida al mostrador bien.
- Interfaces legibles: "Nueva entrega · Martes" con pin, "Contacto / Recibe / Franja", "Entrega agendada ✓"; aviso "Tu pedido salió · Llega 10:40" con el camión en la línea; panel "Entregas de hoy" 9 filas + "9 de 9 a la primera · Segundos viajes: 0"; rótulos "Arena regalada: $ 7.200 · Segundo viaje: sin cobrar", "La dirección: en un papel", "El chofer va al pin, no al eucalipto", "Foto y firma de cada entrega", "Todas las entregas del día, a la vista".
- Cierre 44,2-47,0 s (2,8 s): Gustavo a cámara, tarjeta "Comentá REPARTO y te mando cómo funciona para tu corralón" + línea "Reparto a obra con ubicación, aviso y foto de cada entrega · scalerics.com"; nada cortado.
- **Portada** (`portada.png`, 1080x1920): Pepe y Mónica llenando la mitad de arriba desde un cuadro limpio (sin burbujas ni subtítulos), `chica` "Martes, 10:05.", `grande` "¿Y la arena?" (3 palabras, entre signos, verde), sello "CORRALONES" verde, fondo navy con velo 11,18,32; todo dentro del recorte 4:5 (y 285-1635). Cumple el punto 7 de "ANTES QUE TODO". Único detalle: la rayita negra del mango (bajo #4) y Mónica cortada por el borde derecho (no molesta).
