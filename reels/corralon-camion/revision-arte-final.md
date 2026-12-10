# corralon-camion · revisión de arte FINAL (director de arte independiente, sobre el MP4 a entregar)

Render: `reels/corralon-camion/renders/corralon-camion-final.mp4`.
**ffprobe:** abre bien y decodifica entero sin errores. Video h264 1080x1920, 30 fps, 1409 cuadros, 46,967 s. Audio 46,967 s (igual que el video). Mezcla: -14,0 LUFS integrado, pico -2,4 dBFS, LRA 6 LU, sin clipping.

Método: cuadros cada 0,25 s con el segundo impreso (`renders/qa-final/f/`, 188 cuadros), hojas de 6 s (`renders/qa-final/hojas/h0..h7.jpg`), cortes detectados con `select=gt(scene,0.18)` (3,53 · 4,70 · 4,90 · 6,57 · 8,60 · 11,07 · 13,47 · 16,70 · 17,70 · 20,17 · 23,73 · 25,20 · 26,53 · 27,73 · 28,83 · 32,10 · 33,43 · 36,27 · 37,00 · 37,50 · 37,77 · 38,77 · 41,13 · 42,90 · 43,47 · 44,00) más 15,25 · 22,45 · 26,37 · 30,45; tira a 30 fps desde seg-0,3 (18 cuadros) en cada uno: `renders/qa-final/cut/c<seg>.jpg`, agrupadas en `cut/g1..g5.jpg`. Resolución completa: `renders/qa-final/big/` (`p<cuadro>.png` a 30 fps en 4,6-4,8 · 14,9-15,6 · 18,0-20,2 · 26,0-26,8 · 30,2-30,8 · 37,7-38,9; `m1.jpg` = 38,2 / 18,6 / 19,8 s; `m2.jpg` = 37,25 / 46,9 s).

## Veredicto: SE ENTREGA. 0 defectos de gravedad alta, 0 medios, 7 bajos (todos ya conocidos de r3 o menores).

## Los arreglos posteriores a r3: verificados
1. **Texto del celular "Entregado" (37,77-38,77 s): arreglado.** Ahora dice "Salió · Llega 10:40" y entra holgado dentro de su globo, lejos del marco; el resto del inserto ("HOY 10:41", "Entregado 10:41 ✓", foto, "Recibió: Pepe", firma, "Foto y firma de cada entrega") legible y sin cortes. `big/m1.jpg` (1.er cuadro), `big/p01146.png`, `cut/c37.77.jpg`, `cut/c38.77.jpg`.
2. **Burbujas encimadas a 15,23 y 30,47 s: arregladas.** Cuadro por cuadro: a 15,2 s "Gustavo, llegó la arena." sale, queda un cuadro sin burbuja y entra "¿Viste?"; a 30,45 s "Pepe: diez y cuarenta." sale antes de que entre "Suelto la pala." Ningún cuadro con dos burbujas. `cut/c15.25.jpg`, `cut/c30.45.jpg` (`cut/g1.jpg` filas 1-4).
3. **Peón de Tito (18-20 s): arreglado.** Ya no le sale de la cabeza: el peón quedó a la derecha, al lado de la mezcladora, separado de Tito. `big/m1.jpg` 2.º y 3.er cuadro, `hojas/h3.jpg` fila 1.
4. **Vibración a 26,37 s: arreglada.** Diferencia media entre cuadros consecutivos en 25,9-26,5 s baja suave de 1,7 a 0,9 (sin picos) hasta el corte real de 26,53 s; a la vista, Gustavo y el celular quietos. `cut/c26.37.jpg`.

## ALTA
Ninguna.

## MEDIA
Ninguna.

## BAJA (no bloquean)
1. **18,0-20,1 s · cierre de la campera de Tito**: la línea blanca con el aro sigue bajándole del mentón hasta abajo del cuadro y se lee un poco como un hilo. Además, el peón de la derecha queda cortado por el borde derecho (es fondo). `big/m1.jpg` 2.º y 3.er cuadro.
2. **37,0-37,5 s · Pepe cortado por el borde izquierdo** (medio casco y media cara) mientras le entrega el celular a Gustavo. `big/m2.jpg` (37,25 s), `cut/c37.00.jpg`.
3. **4,47-4,70 s · la cámara pasa rozando el mentón de Gustavo** y el pulgar tapa "Cacho" ("Cach"). Transición rápida. `cut/c4.70.jpg`, `big/p00138.png`..`p00144.png`.
4. **17,53-17,73 s · cruce por la medianera:** ~0,2 s de pared sin personaje y el cartel "MATERIALES GUSTAVO" cortado. Transición en movimiento. `cut/c17.70.jpg`.
5. **26,53-26,9 s · tablet "Nueva entrega"** con el tercio de abajo en blanco liso ("Ubicación: esperando...") hasta que se llenan los campos a 27,2 s. Es la animación de llenado; dura < 0,7 s. `hojas/h4.jpg` fila 2.
6. **28,8-31,0 s · Pepe "sentado en el aire"** (el balde tapado por las piernas, sigue de r2/r3). `hojas/h4.jpg` fila 3.
7. **41,1-42,9 s · dorso negro de la tablet** abajo a la izquierda en "Ya no. Mandame la ubicación.", y 38,8-41,1 s manos de Tito como bollos marrones sin dedos (siguen de r3). `hojas/h6.jpg` fila 3, `hojas/h7.jpg` fila 1.

## Revisado de cero y sin defectos
- Cuadro 0: "CORRALONES" + "Martes, 10:05.", Pepe con la pala y Mónica al teléfono ya en escena; nada negro ni vacío.
- Ortografía de todas las burbujas, rótulos e interfaces: "Gustavo, ¿y la arena? Tengo a Pepe abrazado a la pala.", "Salió a las ocho.", "Gustavo. Acá dice: después del eucalipto.", "La dirección: en un papel", "Sí. Después del eucalipto.", "Son todos eucaliptos.", "Gustavo, llegó la arena.", "¿Viste?", "Al de al lado.", "¡Gracias, Gustavo!", "Arena regalada: $ 7.200 · Segundo viaje: sin cobrar", "Un sistema de reparto más tarde…", "¿Dirección?", "Después del eucalipto.", "Mandame la ubicación.", "Nueva entrega · Martes / Obra Casa Mónica / Arena gruesa 3 m³ $ 7.200 / Contacto / Recibe / Franja / Entrega agendada ✓", "Cada entrega con ubicación, contacto y franja", "Tu pedido salió · Llega 10:40 · Ver el camión", "Al cliente le avisa solo: sale y a qué hora llega", "Pepe: diez y cuarenta.", "Suelto la pala.", "El chofer va al pin, no al eucalipto", "Era este eucalipto.", "Foto y firma de cada entrega", "Gustavo, ¿no se te pierde otra arena?", "Ya no. Mandame la ubicación.", panel "Entregas de hoy" (9 filas, "9 de 9 a la primera · Segundos viajes: 0", "Todas las entregas del día, a la vista"), cierre "Comentá REPARTO y te mando cómo funciona para tu corralón" + "Reparto a obra con ubicación, aviso y foto de cada entrega · scalerics.com".
- Sin texto fantasma ni semitransparente en ningún corte (los rótulos entran con su pop y salen limpios), sin texturas negras, sin pantallas lisas, sin motas, sin geometría que atraviese personajes; la batea se apoya en el chasis y la arena cae opaca (36,5-37,0 s); flash de la foto a 37,5-37,7 s intencional.
- Cartel 20,17-22,6 s sin "Scalerics", letras que entran, salida en iris hacia el mostrador sin agujero negro en una cara.
- Pin verde sobre UN eucalipto (32,5-33,4 s), sin pisar el chip "10:38.".
- Cierre 44,0-46,97 s (~3 s): tarjeta y línea de scalerics.com completas, textos ≥ ~36 px, nada tocando el borde (`big/m2.jpg`).
- Audio y video de la misma duración (46,967 s); el archivo abre y decodifica completo.
