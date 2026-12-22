# gym-pausa · revisión de arte r1 (QA visual sobre el MP4 final)

Fuente: `renders/gym-pausa-final.mp4` (52,01 s, 1080x1920, 30 fps). Sin Chrome (solo ffmpeg).
Método: cuadros cada 0,25 s (208 cuadros, hojas `/tmp/claude-0/rev/gym-pausa-arte-r1/h0..h8.png`, 6 s por hoja), tiras
cuadro a cuadro (10 cuadros a 30 fps desde -0,1 s) en 38 cortes y transiciones (scene detection + `tiempos3d.js`:
`.../cortes/c<t>.png`, agrupadas en `g0..g12.png`), tiras a 30 fps del rótulo de P3b/P4i (`cortes/rot2.png`) y del de Q4i
(`cortes/rotq4.png`), 25 cuadros a tamaño completo (`.../full/t<t>.png`, recortes `z1..z4.png`, `m1.png`, `m2.png`) y la portada.

**Veredicto: no se entrega así.** 4 defectos de gravedad alta, 10 media y 12 baja.

Dudas del constructor, puntual:
- **P3e la escoba:** confirmo y la subo a alta (A3): dos puños sueltos en el borde, sin brazo ni escoba, el bollo cortado.
- **"Quedás congelada." sin cola** (4,0-4,8): aceptable; se lee como subtítulo del plano de la puerta (B12).
- **Q5g, Sole tapa a Graciela:** confirmo (M9). **La tablet de espaldas:** se lee como un rectángulo verde vacío (M10).
- **P1, la heladera solo por el borde (FRE…):** aceptable; FREEZER se lee grande y nítido en el push-in (4,6 s, legible).
  El problema del cuadro 0 es otro (A2).
- **No se miró cuadro a cuadro en los cortes:** hecho acá. Sin cuadros negros, sin texto fantasma de la escena anterior,
  sin saltos de cámara raros en los cortes; los bugs de corte que hay están abajo (M3, M7, A4, B8).

## Alta (con esto no se entrega)

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| A1 | 8,63-9,6 (Ene, "Enero.") | **El ventilador atraviesa al socio de la derecha**: la rejilla y las aspas verdes están metidas dentro de su torso y su brazo (se ve el cuerpo a través de la rejilla y las aspas cortándole el pecho). Geometría que atraviesa personaje. | full/t9.0.png, full/t9.3.png, cortes/c8.633.png | Ventilador delante y separado del socio (o el socio un paso atrás / a un costado), sin intersección en ningún cuadro del plano. |
| A2 | 0-3,37 (P1), 10,47-13,0 (P3), 26,45-~28,5 y 32,14-33,73 (Q1), 41,78-45,91 (Q5) | **El plano a dos esconde las caras**: Graciela está de nuca/espaldas a cámara (solo oreja y pelo) y su cabeza tapa media cara de Mauro (se le ve un ojo). Es el cuadro 0, el planteo del remate y los dos callbacks: ~14 s del reel en que quien habla no tiene cara. En Q5, además, el inserto del celular (43,86-44,9) tapa a Mauro justo cuando dice "Enero, no." No llega a la vara de 8c (personajes expresivos, plano/contraplano). | full/t0.0.png, full/t11.8.png, full/t44.5.png, h0, h2, h7 | Cámara de 3/4 desde el lado de la sala hacia Mauro con Graciela de perfil o 3/4 (las dos caras a la vista, sin superponerse), o plano/contraplano. En Q5 el inserto del celular a un costado que no tape a Mauro. |
| A3 | 15,61-16,36 (P3e, la escoba) | **Dos puños flotando en el borde izquierdo** (sin brazo ni cuerpo), **la escoba no se ve** y **el bollo sale cortado por el borde derecho**; el resto del cuadro es piso vacío. El beat "saca con la escoba un bollo de post-its" no se lee. | full/t15.9.png, full/z2.png, cortes/c15.633.png | Plano a ras del piso con el palo y el cepillo de la escoba a la vista, la mano agarrando el palo (con antebrazo), y el bollo entero en cuadro, centrado. |
| A4 | 17,70-18,24 (P3b → P4i) | **El rótulo de la plata ("Se acordó de 9 · A 3 les cobró enero igual: $ 5.700 a devolver") dura 0,53 s** y en el corte a P4i (17,87) **cambia de tamaño** (se achica ~40 %). Es el número del dolor (regla 2 de "ANTES QUE TODO"): no se alcanza a leer. | full/t17.8.png, cortes/rot2.png | Que entre antes (sobre "…Se descongelaron.", 16,5) y quede ≥ 1,5 s; mismo tamaño y lugar a través del corte, o que se quede en P3b y P4i arranque después. |

## Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M1 | 7,6-9,4 (P2b y Ene) | **El post-it PATO se pega encima de GRACIELA · ENERO** y se lee "PATO ACIELA / ENERO NERO". Es el post-it que prepara el remate (el último que cae). | full/t8.3.png, full/t9.0.png | Mover PATO a un lugar libre (sobra espacio arriba a la derecha de GRACIELA) o a la fila de abajo. |
| M2 | 6,55-8,62 (P2b) | La columna derecha de post-its queda **cortada por el borde y tapada por la manija**: "LUCÍA / DURE EL CALO", "SOLE / HASTA QU / VUELVA", "MICA / FEBRER". El de SOLE es el del remate del remate. | full/t8.3.png | Cámara un poco más abierta o post-its corridos a la izquierda de la manija. |
| M3 | 6,57-6,95 (P2b) | **La burbuja de Sole tapa la muda de Nacho**: asoma "enero y febrero" por debajo, cortado. | full/t6.7.png, cortes/c6.567.png | Sacar la muda de Nacho en el corte a P2b o ponerla donde no se pisen. |
| M4 | 9,0-9,6 y 13,71-15,19 | **Las gotas pasan por encima de las letras FREEZER** y las rompen ("FRLEZER", "FPECZER"); se ven como glitches, no como condensación. Además son bolitas grises opacas. | full/z1.png, full/t9.0.png | Gotas debajo de la palabra (zona lisa de la puerta) y más transparentes/brillantes. |
| M5 | 9,9-10,47 (fin de Ene) | El seguimiento del último post-it termina en **piso vacío**: el post-it GRACIELA se mete bajo la heladera y quedan ~0,5 s de piso y charco sin nada (el resto del cuadro, 70 % oscuro). | full/t10.3.png, cortes/c10.5.png | Cortar a P3 cuando el post-it todavía se ve, o que quede asomando abajo de la heladera. |
| M6 | 21,5-22,45 (P4v, Valizas) | **El subtítulo tapa la canasta de tortas fritas** (solo asoma el borde): el chiste visual de las tortas fritas no se ve. El delantal de Sole se lee como un cartel blanco en blanco. El bañista con la cabeza cortada por el borde derecho. | full/t21.7.png (m1.png, 4.º) | Subtítulo arriba (hay cielo libre) o canasta más alta; peto con algún detalle (bolsillo, ribete verde). |
| M7 | 39,33-39,53 (Q4) | **Salto de continuidad**: los primeros 6 cuadros Sole tiene los lentes en la cabeza y no tiene sombrero; en 39,53 aparece el sombrero de golpe. | cortes/c39.333.png, full/t39.4.png | Sombrero desde el primer cuadro de Q4 (o nunca). |
| M8 | 41,40-41,78 (Q4i) | El rótulo "El día antes, el aviso con su clase reservada" dura **0,4 s** antes del corte a Q5. No se lee. | cortes/rotq4.png | Que entre con el "Voy ✓" (41,2) o antes, y dure ≥ 1,2 s. |
| M9 | 48,04-48,96 (Q5g) | Sole **cortada por el borde izquierdo** y tapando a Graciela (de nuevo de espaldas); Mauro chico al fondo; no se ve el reparto de tortas fritas. El rótulo "Vuelven esta semana…" no tiene guía a la tablet. | full/t48.5.png (m2.png, 3.º) | Sole entera en cuadro al costado de Graciela; Graciela con una torta en la mano y de 3/4; guía del rótulo a la tablet. |
| M10 | 26,45-33,73 y 41,78-48,96 (Q1, Q5) | **La tablet de la parte 2 se ve de dorso**: un rectángulo verde liso en el mostrador. Es "lo que cambia" respecto del cuadro 0 y no se lee como sistema (pantalla vacía). Además en Q1 la puerta del freezer "limpia" no se ve (solo el borde FRE…). | full/t29.0.png (m1.png, 1.º) | Girar la tablet hacia cámara (pantalla con el panel "En pausa") o encuadrar para que se vea su pantalla. |

## Baja

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| B1 | 4,8-6,55 | El "inserto de mano" es un tubo navy sin hombro que **señala** el post-it, no lo palmea. | h0 (fila 3) | Mano abierta apoyando el post-it. |
| B2 | 7,5-8,62 | Burbujas mudas encimadas: Lucía pisa a Majo y Rodri queda debajo de Lucía. | full/t8.3.png | Separarlas. |
| B3 | 8,63-9,6 | El socio de la izquierda tiene el brazo estirado al aire, sin tocar la puerta de vidrio que se abre; la heladera "de bebidas" no muestra botellas detrás del vidrio. | full/t9.0.png | Mano en la manija; botellas visibles. |
| B4 | 30,2-41,8, 43,9-44,9, 50,4-52 | Textos de interfaz < 36 px: "Hola, Graciela/Sole", "Desde:/Vuelvo:", "Te avisamos el día antes", números del calendario, "Estudio Mauro · 180 socios", "+ 7 más, todos con fecha", "lun 1/2 · 19:00", "Enero · en pausa / no se cobró", rótulos verdes de 2 renglones (~28-30 px) y la línea chica final (~30 px). | h5, h6, full/t51.0.png | Subir a ≥ 36 px lo que haya que leer; achicar o sacar lo accesorio. |
| B5 | 30,4-31,2, 41,1 | El círculo del cursor tapa letras: "Pausar mi cu(o)ta", "Confirm(a)r", "Vo(y)". | h5, cortes/rotq4.png | Toque sobre el borde del botón, no sobre el texto. |
| B6 | 30,2-33,7, 39,8-41,8 | Pantallas de celular con la mitad de abajo vacía (crema liso). | full/t40.5.png | Subir/agrandar el contenido o recortar el celular. |
| B7 | 17,70-18,24 | Rótulo: "Se acordó de 9" / "A 3 les cobró…" sin puntuación entre renglones (mayúscula suelta). | full/t17.8.png | "Se acordó de 9 · a 3 les cobró enero igual:". |
| B8 | 26,25-26,45 | La transición del cartel: el círculo navy del iris se abre **encima de "más tarde…"** y le corta las letras. | full/z4.png, cortes/c25.9.png | Iris desde abajo/centro fuera del texto, o que el texto salga antes. |
| B9 | 22,45-23,6 | En P4x queda la burbuja de Graciela ("Se quedó en Valizas…") arriba sobre el plano de Mauro, rozando el chip "Marzo.". | h3 (fila 3) | Sacarla en el corte o bajarla. |
| B10 | 45,9-48,96 | La bolsa de papel con manchas de aceite redondas parece un queso gruyere; los lentes de Sole flotan apenas sobre el pelo. | full/t46.5.png (m2.png, 2.º) | Manchas irregulares y translúcidas, bolsa con dobladillo arriba; lentes apoyados. |
| B11 | 48,96-52,0 (cierre) | Franja inferior gris lisa (~220 px, y 1700-1920) bajo la línea chica; la tablet cortada por el borde derecho; la torta frita de Mauro no se ve (la tapa la tarjeta). | full/z3.png, full/t51.0.png | Cámara un poco más baja o tarjeta más abajo; torta frita a la vista. |
| B12 | 4,0-4,8 | "Hecho. Quedás congelada." pasa abajo sin cola. Aceptable. | full/t4.6.png | Opcional. |

## Portada (`portada.png`)
Pasa con observaciones (baja): todo lo importante entre y 290 y 1600 (dentro de 285-1635); sin subtítulos del video ni
texto encimado entre sí. Pero el sello GIMNASIOS cae sobre el pelo de Mauro, la cabeza de Mauro corta en el borde
izquierdo y apenas por encima de y 285, la "F" de FREEZER tapada por la cabeza ("REEZER"), y el bollo de post-its (el
objeto del dolor) no se ve. "SCALERICS" (y ~1655) queda fuera del recorte 4:5 (no importa). Sugerencia: encuadre con
Mauro más a la izquierda/abajo para que FREEZER se lea entero y el bollo asome arriba del texto grande.

## Sin defectos en
Cuadro 0 con "GIMNASIOS" grande y el chip; el push-in a la puerta con FREEZER y GRACIELA · ENERO legibles (4,6 s); el
post-it "SOLE · HASTA QUE VUELVA" legible 0,9 s a casi todo el ancho; el cartel verde (no dice "Scalerics"); la parte 2 de
interfaz llena la pantalla y se entiende; la tarjeta de cierre con PAUSA; ortografía de burbujas y carteles correcta
(salvo B7); sin cuadros negros ni texto fantasma en los 38 cortes revisados.
