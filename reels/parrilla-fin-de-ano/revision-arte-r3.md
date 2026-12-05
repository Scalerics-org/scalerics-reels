# parrilla-fin-de-ano · revisión de arte r3 (QA visual independiente, FINAL, sobre el MP4)

Fuente: `renders/parrilla-fin-de-ano-final.mp4` (48,58 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-arte-r3/`: `c/NNNN.jpg` (cada 0,25 s, NNNN = t·4 + 1), `h/hNN.jpg` (hojas de 16 cuadros = 4 s, hNN = 4·(NN-1) a
4·(NN-1)+3,75 s), `cuts/c_<t>.jpg` (tiras a 30 fps de t-0,2 a t+0,2 en cada corte; juntas en `cuts/A..D.jpg`), `cuts/q1i_msg.jpg`
(Q1i a 15 fps, 25,9-26,7), `full/t<t>.jpg` (cuadros a 1080), `m1.jpg` / `m2.jpg` (comparativas), `portada540.jpg`.

Cortes medidos (scene > 0,15): 2,60 (globo) · 3,57 · 4,50 · 5,97 · 7,27 · 8,17 · 9,27 · 9,93 · 12,20 · 14,37 · 16,60 · 17,37 · 19,03 ·
20,43 (cartel) · 23,00 (iris) · 24,63 · 26,97 · 28,70 · 30,10 · 31,53 · 34,13 · 36,80 · 38,80 · 40,30 · 42,83 · 44,17 · 45,37. Coinciden con
"Corrección r2" de NOTAS-constructor.md. Todos los cortes revisados cuadro a cuadro: sin cuadros negros, sin texto fantasma, sin pops de
objetos ni saltos de continuidad, iris limpio.

Audio (ebur128 sobre el MP4): **-14,0 LUFS integrado · true peak -2,2 dBTP · sample peak -2,2 dBFS** · LRA 7,4. Cumple (≤ -1,5).

## Veredicto: SE ENTREGA. 0 ALTA, 1 MEDIA, 7 BAJA.

Los tres MEDIA de r2 (N1 techo en P4c, N2 columnas de pelo en P4, N3 cara cortada en Q1c/Q5b) están resueltos, y M-n2 (el link de Q1i)
quedó sincronizado con la voz. La única MEDIA nueva es consecuencia de ese arreglo: el chat del celular de Q1i queda en blanco 1,7 s.
No bloquea (el globo de arriba lleva el texto y el inserto es corto), pero si hay otra pasada de construcción es lo primero a tocar.

## Estado de los puntos de r2

| # | r2 | Estado r3 |
|---|----|-----------|
| N1 | MEDIA · P4c placa marrón (techo/viga) | **Resuelto.** 16,60-17,36: arriba se ve pared navy y lámparas, sin placa; comensales con caras, sillas y piso. `full/t16.7.jpg`, `full/t17.0.jpg`, `cuts/c_16.6.jpg`. Queda un filete verde de ~2 px arriba a la derecha (x 1050-1080, y≈190) → B-r3-2. |
| N2 | MEDIA · P4 columnas de pelo | **Resuelto en lo esencial.** Cámara al costado: la fila izquierda se ve de frente con caras (`full/t13.5.jpg`). La fila derecha sigue de espaldas (pelo en fila, dos canosos juntos en x 650-820, y 720-800): se lee como "la otra fila", aceptable. |
| N3 | MEDIA · Q1c / Q5b cara cortada | **Resuelto.** Los dos ojos, cejas y orejas dentro (`full/t29.0.jpg`, `full/t43.5.jpg`). Las bandas de degradé en la calva siguen leves (BAJA de módulo). |
| N4 | Q4 Raúl cortado por la burbuja | **Resuelto** (`full/t37.5.jpg`: Raúl entero detrás de la parrilla, globo arriba). |
| N5 | astillas de cuello/chaleco, tiza | **No hecho** (módulo). BAJA, igual que r2. |
| N6 | chip ausente en iris y Q2 | **Resuelto** ("Lunes 7, 11:00." desde el iris, `cuts/C.jpg` fila 1; "Miércoles 16." en Q2). |
| N7 | "Cena 2027" el lunes 7 | **Resuelto** ("Cena fin de año" en Q1c, "Cena 2027" en Q5b). |
| N8 | P2 celular 3D chico, tarjetas vacías 1-3 cuadros | **Sin cambio.** BAJA (la tarjeta "Mensajes · Raúl" arranca vacía 2 cuadros en 5,97; `cuts/A.jpg` fila 4). |
| N9 | portada | **Resuelto.** Sello PARRILLAS sobre la mesa sin tapar cabezas, `grande` más grande que `chica`, sillas vacías con platos arriba del texto, todo dentro de y 285-1635. Quedan comensales cortados por el borde izquierdo (BAJA, aceptable). |
| N10 | cierre: franja verde cortada en el borde | **Resuelto** (`full/t45.6.jpg`, `full/t48.3.jpg`). |
| N11 | cola de la burbuja en el pelo de Leandro | **Resuelto** (P1 y Q5: la punta llega al borde del pelo sin clavarse, `m1.jpg`; globo de Q5 dentro del margen). |
| N12 | párpados de Raúl | Sin cambio, casi imperceptible. BAJA. |
| M-n2 | link de Q1i adelantado | **Resuelto.** Globo cambia a "Raúl · Te mando el link." en ~26,10; el mensaje aparece en el chat en ~26,37; tarjeta "Cena de grupo" después; "Pagar seña" → "Seña paga" en orden (`cuts/q1i_msg.jpg`, `h/h07.jpg`). |
| M-n1 | rótulo "2 grupos" 0,33 s | **Resuelto** (queda abajo en el plano del cajón hasta 8,17, junto con "Asado para 30: 15 kg"; `h/h02.jpg`). |

## Defectos nuevos

### ALTA
Ninguno.

### MEDIA

**M-r3-1 · 24,63-26,37 · Q1i: el celular muestra el chat "Parrilla Raúl" completamente en blanco durante 1,7 s.** Al vaciar el chat para
arreglar M-n2, el inserto abre con una pantalla crema lisa que ocupa ~65 % del cuadro (x 185-895, y 685-1690) mientras Leandro dice
"Raúl, la cena de fin de año. Somos treinta." en el globo de arriba. Es una "pantalla vacía" en el primer plano de la parte 2.
`full/t25.2.jpg`, `h/h07.jpg` (24,75-26,0), `cuts/C.jpg` fila 2. Sugerencia: que el mensaje de Leandro ("Raúl, la cena de fin de año.
Somos treinta.") aparezca como burbuja entrante en el chat desde 24,7 (con la voz), y el de Raúl debajo en 26,37 como ya está; o abrir el
inserto en ~25,9 y quedarse 0,3 s más en el plano general de Q1.

### BAJA

**B-r3-1 · 12,20-14,36 · P4:** un personaje de pie (Leandro) cortado a la mitad por el borde derecho (x 1000-1080, y 560-910) y un comensal
canoso cortado por el borde izquierdo (x 0-110, y 670-800). En 13,5 el contador marca "17" con el rótulo "18 personas" ya en pantalla
(adelanto de ~2 cuadros). `full/t13.5.jpg`.

**B-r3-2 · 16,60-17,36 · P4c:** filete verde de 1-2 px en la esquina superior derecha (x 1050-1080, y≈190), resto de una franja de la
parrilla; un comensal cortado por el borde izquierdo (x 0-110). `full/t16.7.jpg`.

**B-r3-3 · 17,37-20,43 y 38,80-40,30 · primerísimos planos de Raúl (P5 y Q4b):** las orejas/mejillas tocan o salen por los dos bordes. Es un
ECU deliberado y se lee bien; solo se nota por contraste con Q1c/Q5b, que ahora están abiertos. `m2.jpg` (1.º y 3.º).

**B-r3-4 · astillas** de cuello de Leandro y chaleco de Fabián, tiza chica (= N5 de r2, módulo).

**B-r3-5 · 5,97-6,03** tarjeta "Mensajes · Raúl" vacía 2 cuadros; **30,10-30,25** tablet de Q2 con contadores en 0 y lista vacía (se lee como carga).

**B-r3-6 · calva de Raúl** con anillos de degradé en los primeros planos (Q1c 28,7-30,1, `full/t29.0.jpg`): riesgo de bandas en Instagram.

**B-r3-7 · portada:** comensales de la izquierda cortados por el borde (x 0-40 a 540 px); nada fuera del 4:5.

Ortografía de globos, rótulos e interfaz revisada de nuevo: sin errores ("Miércoles 16.", "Cena fin de año", "Cena de fin de año 2027",
"Reservá tu fecha", "Pagar seña", "Comentá GRUPOS y te mando cómo funciona para tu parrilla", "Reservas de grupo con seña y confirmación de
cada invitado · scalerics.com").
