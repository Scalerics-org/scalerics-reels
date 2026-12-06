# ferreteria-gremio · revisión de guion y datos · ronda 1 (06-12)

Revisor independiente. Leído: CLAUDE.md, guion.txt, ganchos.md, plan.md, fuentes.md, descripcion.txt, NOTAS-constructor.md,
gen.mjs, assets/tres.js (todos los textos), assets/tiempos3d.js, partes/rec/medidas.tsv, y las hojas de
renders/snap/p1a, p1b y p2a (cuadros cada 0,5 s). No se abrió Chrome ni se escuchó el audio (solo el "oyó:" del STT).

**Veredicto: sin defectos de gravedad alta. 4 medias, 7 bajas.** El chiste y la estructura están bien; lo que hay que
corregir son números que no cierran entre sí y el tiempo en pantalla del dolor en plata.

## Defectos

### Media

**M1 · El dolor en plata dura menos de 1 s y el total casi no se llega a leer (12,79-13,64).**
`tres.js` línea 1582: `if (t < T.g7 - 0.1) { rot("rot3"…); rot("rot3b"…) }`. Los dos rótulos entran en 12,79 y se van en
13,64 (0,85 s); el contador tarda 0,45 s, así que "$ 156.000" queda quieto unos 0,3 s. En el cuadro de 12,5 s
(renders/snap/p1b, cuadro 5) todavía dice "$ 36.000". Es el punto 2 de "ANTES QUE TODO" (lo que le cuesta en plata) y
sin sonido se pierde.
Arreglo: dejar `rot3` y `rot3b` en pantalla hasta `T.p4r` (15,42), durante "¡Rulo! ¿Qué te hicimos?". Están abajo
(y 1450 y 1640) y el globo arriba (y 520): no se pisan. No agrega duración y permite acortar la entrada de P4 (ver M3).

**M2 · "$ 12.000 × 13 = $ 156.000" contradice el ticket que se vio 3 s antes.**
El ticket de Rulo dice TOTAL $ 10.800 (`tres.js` 846 y visor de la registradora, 1468). Lo que Rulo dejó de pagarle a
Gustavo por semana es $ 10.800, no $ 12.000: 10.800 × 13 = **$ 140.400**. `fuentes.md` línea 13 lo admite ("a precio de
lista"), pero en pantalla no se aclara y el número grande del ticket es el otro.
Arreglo (texto exacto): rótulo **"$ 10.800 × 13 ="** / **"$ 140.400"**. Tocar: `tres.js` 1082 (`rot3b`), 1091-1095
(`contarRot3`: 156000 → 140400, pasos de 12000 → 10800, el texto "$ 12.000 × 13 ="), `descripcion.txt` línea 3
("13 semanas, $ 140.400."), `fuentes.md` 13, `plan.md` 134-136, `guion.txt` 17 y la línea de `ideas.md`.
Alternativa si se quiere conservar 156.000: no hay una limpia (habría que sacar el descuento del ticket, que es el chiste).

**M3 · La solución queda en 48 % (23,5 de 48,87 s); el cartel no cuenta como solución en pantalla. Y 48,9 s es el más
largo de la serie (tope ~45 s).** Hace falta sacar ~1,9 s de la parte 1 para llegar a 50 %. Propuesta, en este orden,
sin tocar la pausa ni "¿Y entonces?" (es el pie del remate: sin él "Eso. Nada." no se entiende en burbujas):
1. Sacar el contraplano P2g (8,56-9,62, **-1,06 s**): el segundo "Diez por ciento." suena sobre el inserto de los dos
   tickets, con su globo arriba. El audio repetido se conserva, el gesto en la registradora ya se vio en P1d y los
   tickets son la imagen de esa frase. Los círculos rojos entran al terminar la voz.
2. Entrada de P4: `T.g7 = T.p4 + 1.05` → `+ 0.7` (**-0,35 s**), posible porque con M1 el rótulo sigue durante la línea.
3. Aire después de "Colega.": `T.p4 = fin("s6") + 0.42` → `+ 0.25` (**-0,17 s**).
4. `T.g4 = T.p1d + 0.3` → `+ 0.2` y cierre de P5 `fin("g4c") + 0.3` → `+ 0.2` (**-0,2 s**).
Total ~-1,8 s: parte 1 ~21,4 s, total ~47,1 s, solución ~49,9 %. Si falta, tickets 1,65 → 1,45 s.
No recomiendo reponer "Dos puntos." / "Colega." (ver punto 2 abajo).

**M4 · "9 compras" con "1.200 pts" en la tablet de Q4m y del cierre.**
`dibujarPanel` con `volvio` (`tres.js` 945-948) escribe "1.200 pts" pero el renglón sigue siendo "cada semana · 9
compras" (línea 932). 9 × 120 = 1.080; 1.200 son 10 compras. Se ve chico (44,3-48,9), pero es un número falso en pantalla.
Arreglo: en el estado `volvio`, el renglón pasa a **"cada semana · 10 compras"**.

### Baja

**B1 · Orden de los puntos de Rulo en Q2.** El panel (32,28) ya dice "9 compras · 1.080 pts" y recién después el
celular (33,93) cuenta 960 → 1.080 con "Esta compra: +120". Arreglo más simple: en Q2r no contar; el celular entra con
"1.080" fijo, el chip "Esta compra: +120" y "Te faltan 120 para tu premio:" (la barra al 90 % quieta, con un pop).
Además deja más tiempo para leer "Te faltan 120", que es lo que prepara el aviso.

**B2 · Rulo entra de la calle con la caja de caños llena (Q4, 39,8-41,6).** Trae la mercadería antes de comprarla.
Arreglo: entra con el celular en alto y las manos libres; la caja aparece en el mostrador en Q4r (el golpe de caja ya
está en `T.q4r - 0.02`).

**B3 · $ 200 → $ 180 son los mismos números de `me-haces-precio`** ("dulce de leche de $ 200: ¿Ciento ochenta?").
Coincidencia, no chiste repetido. Si se quiere despegar: Susana **$ 300 → $ 270**, "+3", "3 pts" (tickets 845, visor
1468 "270", tarjeta 1046, panel 934, fuentes y plan). No lo exigiría.

**B4 · `descripcion.txt` línea 4: "le llega solo un aviso"** se puede leer como "nada más que un aviso".
Arreglo: **"…y al que deja de venir le llega un aviso automático."**

**B5 · `guion.txt` no refleja lo construido:** el encabezado dice 44,8 s y 50 %, P3 figura aparte (línea 17) y siguen
las líneas 45-46 ("Dos puntos." / "Colega.") que no están en el video. Actualizar antes de entregar (el revisor de
sonido compara "oyó:" contra este archivo).

**B6 · `ideas.md` (En curso) dice "Comentá PUNTOS"** y el reel cierra con GREMIO. Al pasar a "Hechos", poner GREMIO.
(GREMIO es mejor: PUNTOS ya se usó en `mesa-doce`.)

**B7 · La parte 2 saca el 10 % sin decirlo.** El pizarrón pasa de "PRECIO DE GREMIO 10 %" a "SUMÁ PUNTOS CON CADA
COMPRA" y las cuentas de puntos solo cierran sin descuento (ver punto 3). Es coherente con la línea de
`me-haces-precio` ("que ganen sin que bajes el precio") y al dueño le conviene, pero un ferretero puede pensar "el
sanitario pierde $ 1.200 por semana y vuelve por una cinta". No promete nada de más, así que no lo cambiaría; si el
coordinador quiere cubrirlo, la única línea que cambia es "Mejor. Sumás puntos." (plan.md 191-192).

## Respuestas punto por punto

**1. "ANTES QUE TODO".**
- Rubro en el cuadro 0: sí. "FERRETERÍAS" a 132 px en recuadro verde y chip "Sábado, 9:30." desde t = 0 (`gen.mjs`
  144-158; snap p1a cuadro 0), con la escena ya en curso (Susana con el cartoncito en alto, Rulo con la caja, pizarrón).
- Dolor concreto con plata del caso: sí en contenido (mismo −10 % para $ 200 y $ 12.000; 13 semanas sin Rulo), pero ver
  M1 (se lee 0,3 s) y M2 (la cuenta).
- Solución en pantalla ≥ la mitad: no llega, 48 % (M3).
- Cierre: en pantalla "Comentá / GREMIO / y te mando cómo funciona / para tu ferretería" (`gen.mjs` 247), en la voz
  (g18, el STT oye "GREMIO"), y es la primera línea de `descripcion.txt`. La línea de videollamada está en
  `descripcion.txt` línea 6. En el video solo va "scalerics.com" en la línea chica, sin "Videollamada gratis" (igual que
  los otros completos de la serie).

**2. ¿Se manda? ¿Pega el remate?**
- Sí se manda: "¿Sos del gremio?" / "Cambié un cuerito." es el chiste interno del rubro y pega antes del segundo 5.
- "Eso. Nada." se entiende sin sonido porque va en dos globos ("Eso." → "Eso. Nada.", 17,75-19,6) después de "Nada." y
  "¿Y entonces?", con Rulo sonriente en los cuadros (no queda de malo). Depende de que el rótulo de los tickets y el de
  las 13 semanas se hayan leído: otro motivo para M1.
- Todos quedan bien parados: Gustavo es justo y lo va a buscar; Susana es simpática, no tonta; Rulo no reprocha.
- "Colega." de la parte 2: se pierde ese callback, pero no hace falta. La parte 2 cierra con tres callbacks de audio
  idéntico y respuesta nueva: "¿me hacés precio de gremio?" → "Mejor. Sumás puntos."; "¿Y a mí…?" → "A vos se te
  nota."; "¡Rulo! ¿Qué te hicimos?" → "Me escribieron." Este último contesta justo al "Eso. Nada." y es el mejor
  cierre. Reponer "Dos puntos." / "Colega." sumaría 1,6 s a un reel que ya está largo.

**3. Números.**
- 200 − 10 % = 180 ✓. 12.000 − 10 % = 10.800 ✓ (tickets y visor "180" / "10.800").
- 12.000 × 13 = 156.000 ✓ aritméticamente, pero ver M2 (10.800 × 13 = 140.400).
- "Tres meses después." = 13 semanas ✓ (91 días).
- Regla "1 punto cada $ 100": $ 200 → 2 ✓; $ 12.000 → 120 ✓; 9 × 120 = 1.080 ✓; 1.200 − 1.080 = 120 ✓; 1.080 + 120 =
  1.200 ✓; barra 960/1.200 = 80 % → 90 % → 100 % ✓; "Te faltan" 240 → 120 ✓. Con el 10 % aplicado darían 1 punto (o 1,8)
  y 108: los puntos solo cierran sin descuento, que es lo que muestra la parte 2 (ningún ticket) → B7.
- Tito: 4 compras, 460 pts (115 por compra): verosímil. Susana: 1 compra, 2 pts ✓.
- "9 compras" con 1.200 pts ✗ (M4). Orden panel / celular (B1).
- "13 → 3" ✓ (13 de la parte 1, 3 de la parte 2); chip "Tres semanas sin Rulo.", tablet "Hace 3 semanas que no viene" y
  aviso "hace 3 semanas que no te vemos" coinciden. Aviso "1.080 de 1.200" ✓.
- Fechas: tickets "Sábado 9:31" y "Sábado 9:34" con el chip "Sábado, 9:30." ✓; aviso "HOY 10:02" y después "Ese
  sábado." ✓. Formato de miles con punto en todos los contadores (verificado en los cuadros: "1.030", "1.080", "1.200").

**4. Producto, marcas y ortografía.**
- Solo lo que hace Puntos: suma por compra, tarjeta en el celular, premio y canje, aviso al que deja de venir, panel
  "Quién vuelve y cada cuánto". "automático" en el aviso está dentro de lo que se vende. Nada de niveles ni descuentos.
- El cartel dice "Una tarjeta de puntos más tarde…": sin "Scalerics". Sin marcas, logos ni colores de apps (chat
  crema y navy, cabecera "Materiales Gustavo · en línea"). Sin estadísticas de afuera. Sin "bot". Sin emojis ni rayas
  largas (el "−10 %" es signo menos y "→" una flecha). Voseo correcto (hacés, sumás, comentá, tenés). `descripcion.txt`
  en plural ("Armamos"); "te mando" lo dice Gustavo y es la fórmula de CLAUDE.md.
- Ortografía y tildes: revisé todos los textos visibles (globos, chips, rótulos, tickets, pizarrones A y B, atril QR,
  tarjetas, panel, "Dejaron de venir", aviso, cartel, tarjeta de cierre, línea chica) y **no encontré errores**.

**5. Repetición.**
- `me-haces-precio`: mismo cartel y producto, mismo recurso de remate del remate (otra clienta repite la pregunta del
  título) y los mismos $ 200 / $ 180 (B3). El chiste es otro (quién es del gremio, no el regateo). Aceptable.
- `dist-cliente-grande`: mismo esqueleto del dolor (cliente fijo que deja de comprar, N semanas × monto, encuentro en la
  vereda donde nadie hizo nada: "Dejé de pedir y nadie me llamó." frente a "Eso. Nada."). Es el parecido más fuerte;
  cambia el rubro, el producto y el remate, y no hay camión ajeno. Aceptable, pero el próximo de "cliente que dejó de
  venir" debería tener otra escena.
- `parrilla-no-vuelve`, `gym-baja`: comparten títulos de panel ("Quién vuelve y cada cuánto", "Dejaron de venir") y el
  aviso; es el producto, no un chiste.
- `corralon-cuenta`: mismo local y Gustavo cerrando a cámara (serie); eco menor del "Nada." final. `ferreteria-encargo`
  y `mesa-doce`: nada repetido. Rubro no consecutivo (en el medio hubo `dist-descuento` y `tienda-carrito`).

**6. `descripcion.txt`.** Primera línea con la palabra ✓, gancho con la frase del reel ✓, 2 líneas de cuerpo ✓, producto
sin promesas de más ✓, videollamada ✓, 6 hashtags ✓. Cambiar el monto si se aplica M2 y la frase de B4.

## Lo que está bien
Gancho de personaje en el cuadro 0 con el rubro arriba, chiste propio del rubro, remate legible en burbujas, tres
callbacks de audio que cierran la historia, interfaz que muestra exactamente lo que vende Puntos, ortografía limpia.
