# dist-armado · revisión de arte r3 (QA visual independiente, ronda final, sobre renders/dist-armado-final.mp4, 45,67 s)

Material (todo en `renders/qa-r3/`): cuadros cada 0,25 s (`f/f001…f183.png`, cuadro n = (n-1)·0,25 s), hojas de contacto
`hoja0-6.png` (7,5 s cada una, 10×3), cuadros a tamaño completo `full/t<seg>.png` (agrupados en `p_a … p_g.png`),
cuadro por cuadro a 30 fps ±0,5 s en los 31 cortes (`cortes/c_<corte>.png`; el reloj amarillo es relativo a corte-0,5 s),
recortes `z_caja.png` (caja de B-3), `z_rot.png`, `z_q3c.png`, `z_q2p.png` + `z_q2p_tira.png`, `cmp_q3c.png` (r2 vs r3),
`portada_chk.png` (rojo = y 285 / 1635), `ultimo.png`.
Cortes medidos con ffmpeg (scene > 0,2): 1,57 · 2,57 · 3,77 · 4,27 · 6,13 · 7,53 · 10,37 · 13,70 · 15,20 · 15,70 · 16,63 · 17,83 ·
20,13 · (22,27 iris) · 23,10 · 24,30 · 25,00 · 25,83 · 26,43 · 27,03 · 27,60 · 29,10 · 30,07 · 32,07 · 32,67 · 35,87 · 38,00 · 39,20 ·
40,40 · 41,33 · 42,63: coinciden con los planos de "Corrección r2" (+0,01-0,03 s).

**Veredicto: se puede entregar.** Sin ALTAS. Una MEDIA (resto parcial de Q2p: la cabeza de Darío sigue en la esquina,
ahora sin ojo pero con mentón y oreja) y BAJAS menores. Todo lo demás corregido en r2 está resuelto y no encontré
regresiones: nada atraviesa personajes, ninguna mano en la boca, sin texto fantasma, sin texturas vacías ni espejadas,
sin pops ni saltos de continuidad en los cortes.

## ALTA
Ninguna.

## MEDIA

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| M1 | 26,43-27,03 (Q2p) | full/t26.6.png, z_q2p.png, z_q2p_tira.png, cortes/c_26.433.png | La cabeza de Darío sigue asomando en la esquina superior izquierda durante todo el plano: mentón/mandíbula marrón oscuro (~400×230 px) y la **oreja con su anillo** arriba (x≈350-420, y≈0-50). Ya no se ve el ojo, y por lo oscuro se lee casi como sombra, pero NOTAS dice "ni oreja ni ojo" y la oreja está. Resto de M5 r2 / M10 r1. | Bajar o correr la cámara ~250 px más (o subir el target) para que la cabeza salga entera de cuadro; alternativa: ocultar la cabeza (visible=false) solo en este plano, ya que es un inserto de mano + caja. |

## BAJA

| # | Seg | Cuadro | Defecto | Arreglo |
|---|-----|--------|---------|---------|
| B1 | 2,57-3,77 (P2) | p_a.png, cortes/c_2.567.png | El cartel "PASILLO 4" sigue cortado por el borde izquierdo ("ASILLO 4") y el de arriba (NOTAS r2 dice "enteros"). Se lee igual. | Cámara 80-100 px a la derecha / abajo o achicar el cartel. |
| B2 | 2,57-3,77 (P2) | p_a.png | El puño de Darío tapa las líneas "Arroz 10x1 / x 10" del remito: se lee REMITO / GRACIELA y nada más. El rótulo de arriba lo explica, así que no es grave. | Mano en el borde inferior del remito. |
| B3 | 3,50-3,77 (P2) | z_caja.png, full/t3.6.png | El brazo de Darío tapa el cartel B-3 ("-3") mientras baja la caja. La caja ahora sí va agarrada por el costado y sale hacia la cámara (M2 r2 resuelto). | Opcional. |
| B4 | 7,53-10,36 (P4) | full/t8.5.png | Nuca/oreja de Rubén tocando el borde izquierdo (B3 r2, queda). | Cámara 40 px a la izquierda. |
| B5 | 10,40-10,85 (P4b) | cortes/c_10.367.png, full/t10.5.png | Cuando Darío mira el remito hacia abajo, la visera tapa la mitad de arriba de los ojos (0,4 s). Al levantar la cabeza queda bien. | Opcional: cabeza menos inclinada. |
| B6 | 15,20-15,70 · 38,0-39,2 | full/t15.4.png, full/t38.5.png | Celular de Rubén pegado al borde (izq. en P5r, der. en Q5r) y el pulgar tapa "Súper Héctor" ("Súper Hé…", "…er Héctor"); el chip de arriba de la escena de Héctor lo compensa. Texto de los celulares (~20-25 px) ilegible, decorativo. (B5 r2, queda.) | Correr el celular 50 px adentro; pulgar al costado. |
| B7 | 30,07-32,07 (Q3c) | z_q3c.png, full/t31.0.png, cmp_q3c.png | Plano fijo de 2 s del panel "Hoy": el monitor ocupa ~48 % del ancho y ~52 % del alto, con bloques lisos marrón (arriba izq.) y blanco (abajo izq.) sin objeto, y la burbuja "Lo vi. Antes que el camión." sin personaje en cuadro (voz en off de Rubén). Igual que en r2 (no es regresión). | Opcional: push-in lento al panel (que llene 65-70 %) o Rubén asomando en el borde. |
| B8 | 41,33-42,63 (Q5m) | full/t41.8.png, full/t42.5.png | Franja inferior de escritorio + navy (~18 %) bajo el monitor (aceptada por el constructor). El almanaque DICIEMBRE · 1 ya entra entero (borde a ~30 px del derecho) y es coherente con el panel "Noviembre" (M7 r2 resuelto). | Ninguno obligatorio. |
| B9 | 24,0-24,7 · 24,98 | hoja3.png | Q1c sin mano ni lector a la vista; el contador arranca en "5 de 10" (B7/B8 r2, quedan; se entiende). | Opcional. |
| B10 | 27,60-29,10 (Q3) | cortes/c_27.6.png | Callback: Darío sale por el borde izquierdo y entran pallets cortados abajo a la izquierda; Rubén chico arriba (B10 r2, queda). | Opcional. |
| B11 | Portada | portada_chk.png | El sello DISTRIBUIDORAS sigue pisando la parte de arriba del pelo de Graciela (~20 px). Todo lo importante entre y 285 y 1635 ("ACEITE." termina en y≈1580); escena del dolor (Graciela + botella ACEITE + caja) en la mitad de arriba, nada encimado, sin texto del video asomando. `grande` "Todo aceite." no va entre signos (CLAUDE.md pide la frase entre signos; es cosa del revisor de guion, la frase sí es la que el dueño escucha). | Opcional: sello 30 px más arriba. |

Ortografía: sin errores ("Darío, ¿está todo?", "¡Todo, jefe!", "Darío. ¿Estaba todo?", "Todo, jefe.", "Cambiado. Pero todo.",
"Arroz de Graciela → a lo de Héctor / Aceite de Héctor → a lo de Graciela", "Me quedo con el arroz.", "Con descuento.",
"¿Descuento de qué?", "De no haberlo pedido.", "Flete de vuelta: $ 4.200 / Descuento a Héctor: 10 % / La mañana de Rubén",
"Un sistema de armado más tarde…", "El de al lado.", "Cada caja se escanea / si no es, avisa", "Incompleto / no sube al camión",
"Lo vi. Antes que el camión.", "Rubén, me llegó todo.", "Todo arroz.", "Llegó todo. ¿Me hacés descuento?", "De haberlo pedido.",
"No.", "Comentá ARMADO y te mando cómo funciona para tu distribuidora", "Pedidos escaneados caja por caja, antes del camión",
"scalerics.com"). Ningún texto blanco sobre fondo claro; textos de interfaz y rótulos ≥ ~36 px salvo lo decorativo de los
celulares (B6). Números coherentes: 2318 Graciela / 2319 Héctor (tablet, remito, stickers); 5→10 de 10 y 9→10 de 10;
22 / 22 / 2 del día; Noviembre 0→486 / 0→23 / 0 / $ 0; almanaque 1 de diciembre = martes (coherente con "Martes" y el
almanaque "1" de P3); remito 10:52; $ 4.200 y 10 %. Último cuadro no negro (ultimo.png). Cuadro 0: rubro + escena en curso.

## Estado de los defectos de r2

| r2 | Estado | Nota |
|----|--------|------|
| M1 P2 Darío cortado / remito | **Resuelto** | Darío entero, "GRACIELA" entero; quedan B1 (PASILLO 4 cortado) y B2 (puño sobre las líneas). |
| M2 caja de ACEITE de B-3 | **Resuelto** | Agarrada por el costado, sale hacia la cámara, no atraviesa la vecina (z_caja.png). |
| M3 sorbo de mate | **Resuelto** | Sin sorbo: el mate queda quieto en la mano en P5r (c_15.2.png). |
| M4 visera de frente | **Resuelto** | De frente se ve la cara de arriba de la visera, centrada (11,5 · 13,4); perfil (1,8) y espaldas (0,0) bien. Queda B5 (mirando abajo). |
| M5 Q2p oreja/ojo | **Parcial** | Sin ojo; siguen mentón y oreja en la esquina (M1 r3). |
| M6 caja de arroz vacía / delantal | **Resuelto** | Caja llena (4×4 paquetes a la vista), el delantal ya no entra en la caja (full/t34.0.png). |
| M7 almanaque / panel | **Resuelto** | DICIEMBRE · 1 entero y coherente; queda la franja inferior (B8). |
| B1 cartel de pasillo | Queda | B1 r3. |
| B2 camión que no sale | **Resuelto** | Arranca y se aleja antes del corte (c_3.767.png / c_4.267.png). |
| B3 nuca de Rubén | Queda | B4 r3. |
| B4 rótulo de cruces | Mejor | En 13,4 el rótulo tapa el remito HÉCTOR, pero el texto del remito se leyó antes; sin gravedad. |
| B5 celular / pulgar | Queda | B6 r3; chip "Súper Héctor" agregado en las escenas de Héctor. |
| B6 iris | **Resuelto** | Nace sobre la tablet (c_22.5.png). |
| B7 / B8 Q1c, contador | Quedan | B9 r3. |
| B9 textos chicos | **Resuelto** | "10 cajas", nombre del cliente y "Distribuidora Rubén" del remito ya legibles. |
| B10 callback Q3 | Queda | B10 r3. |
| B11 portada | Mejor | El ACEITE de la caja ya no asoma; el sello roza el pelo (B11 r3). |
