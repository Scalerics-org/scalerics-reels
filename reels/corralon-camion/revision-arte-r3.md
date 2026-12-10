# corralon-camion · revisión de arte r3 (final, QA visual sobre el MP4)

Render: `reels/corralon-camion/renders/corralon-camion-final.mp4` (1080x1920, 30 fps, 46,97 s).
Método: cuadros cada 0,25 s con el segundo impreso (`renders/qa-r3/f/`), hojas de 6 s (`renders/qa-r3/hojas/h0..h7.jpg`), ampliaciones a resolución completa (`renders/qa-r3/big/`: `m1.jpg` 18,6/30,9/37,25/39,5 s · `m2.jpg` 0,0/17,75/22,5/34,5 s · `m3.jpg` 4,8/5,0/41,5/44,5 s · `ent.png`, `panel.png`, `tablet.png`, `tito.png`, `end.png`). Cortes detectados con `select=gt(scene,0.18)`: 3,53 · 4,70 · 4,90 · 6,57 · 8,60 · 11,07 · 13,47 · 16,70 · 17,70 · 20,17 · 23,73 · 25,20 · 26,53 · 27,73 · 28,83 · 32,10 · 33,43 · 36,27 · 37,00 · 37,50 · 37,77 · 38,77 · 41,13 · 42,90 · 43,47 · 44,00; más 15,25 · 22,4 · 30,45 (cambios de burbuja / iris). Tira a 30 fps de ±0,3 s en cada uno: `renders/qa-r3/cut/c<seg>.jpg` (el número de cada cuadro es el desfase desde seg-0,3), agrupadas en `cut/g1..g6.jpg`. Portada: `renders/qa-r3/portada-chica.jpg` con las líneas del recorte 4:5.

**Veredicto: SE ENTREGA. 0 defectos de gravedad alta**, 1 medio (conviene arreglarlo si queda una vuelta corta, no bloquea) y 8 bajos.

## Los medios de r2: verificados
- Pin detrás del chip "10:38.": **arreglado.** A 32,5-33,4 s el pin nace a la mitad del cuadro, sobre el eucalipto, lejos del chip (`hojas/h5.jpg`, `cut/g4.jpg` fila 3).
- Gorro navy de Tito contra la chapa: **arreglado.** El gorro tiene ahora el doblez crema y se lee como el mismo Tito de la obra (`big/m1.jpg` 4.º cuadro, 39,5 s).
- Arena semitransparente: **arreglado.** A 36,7-37,0 s la columna que cae es opaca y arma la montaña (`cut/g6.jpg` filas 11).
- Bajo r2 #4 (tapa negra del mango) también arreglado: en el cuadro 0 y en la portada el mango termina en madera. r2 #5 (rayitas sobre la medianera) ya no se ve en el cuadro 0 (`big/m2.jpg` 1.er cuadro).

## ALTA
Ninguna.

## MEDIA
1. **37,77-38,77 s · el texto "Tu pedido salió · Llega 10:40" se sale de su globo** en el inserto "Entregado" del celular de Mónica: el "0" final cruza el borde derecho de la burbuja y queda pegado al marco de la pantalla. Está ~1 s quieto en primer plano. Cuadro: `big/ent.png` (38,2 s), `hojas/h6.jpg`. Sugerencia: achicar ese texto a ~0,9 o acortarlo a "Salió · Llega 10:40", o ensanchar el globo.

## BAJA
2. **15,23 s y 30,47 s · un cuadro (33 ms) con dos burbujas encimadas** ("¿Viste?" sobre "Gustavo, llegó la arena." y "Suelto la pala." sobre "Pepe: diez y cuarenta."). Imperceptible a velocidad normal. `cut/c15.25.jpg` (cuadro 0,433), `cut/c30.45.jpg` (cuadro 0,467). Sugerencia: que la burbuja vieja salga un cuadro antes.
3. **37,0-37,5 s · Pepe cortado por el borde izquierdo** (media cara y medio casco) mientras firma. `big/m1.jpg` 3.er cuadro (37,25 s). Sugerencia: cámara un poco a la izquierda.
4. **18,0-20,1 s · el casco blanco y la cara del peón de Tito asoman justo detrás del gorro de Tito**, como si le salieran de la cabeza; y una línea blanca vertical con un aro (el cierre de la campera) le baja del mentón. Se entiende, pero ensucia el plano del "¡Gracias, Gustavo!". `big/tito.png`, `big/m1.jpg` 1.er cuadro. Sugerencia: correr al peón ~0,5 m a la derecha.
5. **17,53-17,73 s · cruce por la medianera:** ~0,2 s de pared y arena sin personaje, y el cartel "MATERIALES G…" cortado por el borde. Es transición en movimiento. `cut/g6.jpg` fila 8, `big/m2.jpg` 2.º cuadro.
6. **4,47-4,70 s · la cámara pasa rozando el mentón de Gustavo** y el pulgar tapa "Cacho" en el celular ("Cach"). Transición rápida, sigue de r2. `cut/g6.jpg` fila 2, `big/m3.jpg` 1.er cuadro.
7. **28,8-31,0 s · Pepe "sentado en el aire":** de frente el balde queda tapado por las piernas (sigue de r2 #6). `hojas/h4.jpg`.
8. **41,1-42,9 s · dorso negro de la tablet** ocupando abajo-izquierda en "Ya no. Mandame la ubicación." (sigue de r2 #10; la cara de Gustavo ya no toca el borde). `big/m3.jpg` 3.er cuadro.
9. **38,8-41,1 s · manos de Tito** sobre el mostrador: dos bollos marrón oscuro sin dedos, se leen raro de cerca. `big/m1.jpg` 4.º cuadro.

## Revisado y sin defectos
- Cuadro 0: "CORRALONES" + "Martes, 10:05.", Pepe con la pala y Mónica al teléfono ya en escena; nada negro.
- Ortografía de todas las burbujas y rótulos ("Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala.", "Salió a las ocho.", "Gustavo. Acá dice: después del eucalipto.", "Sí. Después del eucalipto." con ícono de teléfono, "Son todos eucaliptos.", "Gustavo, llegó la arena.", "¿Viste?", "Al de al lado.", "¡Gracias, Gustavo!", "¿Dirección?", "Después del eucalipto.", "Mandame la ubicación.", "Pepe: diez y cuarenta.", "Suelto la pala.", "Era este eucalipto.", "Gustavo, ¿no se te pierde otra arena?", "Ya no. Mandame la ubicación."), hoja de reparto manuscrita legible con el subrayado rojo.
- Sin texto fantasma en los cortes, sin texturas negras, sin pantallas vacías ni lisas, sin objetos que atraviesen personajes (la pala en el piso pasa detrás de los pies de Mónica), sin motas.
- Grúa 8,6-11,0 s con el camión siempre en cuadro y la fila de eucaliptos; pin sobre UN eucalipto en 32,5-33,4 s.
- Batea: apoyada en el chasis, se inclina y descarga arena opaca; flash de la foto a 37,2 s (lavado blanco de 2-3 cuadros, intencional).
- Cartel "Un sistema de reparto más tarde…" (20,17-22,6 s) sin "Scalerics", letras que entran, salida en iris.
- Interfaces legibles a resolución completa: "Nueva entrega · Martes" / "Arena gruesa 3 m³ $ 7.200" / "Ubicación ✓" / Contacto-Recibe-Franja / "Entrega agendada ✓" (`big/tablet.png`); "Tu pedido salió · Llega 10:40" con el camión en la línea; "Entregado 10:41 ✓ · Recibió: Pepe · Firma"; panel "Entregas de hoy" con 9 filas ≥ 36 px y "9 de 9 a la primera · Segundos viajes: 0" (`big/panel.png`).
- Cierre 44,0-47,0 s (3,0 s): Gustavo a cámara, tarjeta "Comentá REPARTO y te mando cómo funciona para tu corralón" y línea "Reparto a obra con ubicación, aviso y foto de cada entrega · scalerics.com", textos de ~40 px para arriba, nada cortado (`big/end.png`).
- **Portada** (`portada.png`): Pepe y Mónica llenando la mitad de arriba desde un cuadro limpio, `chica` "Martes, 10:05.", `grande` "¿Y la arena?" en verde, sello "CORRALONES" verde, fondo navy con velo 11,18,32, todo dentro del recorte 4:5 (y 285-1635). Cumple el punto 7 de "ANTES QUE TODO". Mónica cortada por el borde derecho: no molesta.
