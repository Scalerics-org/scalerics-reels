# taller-el-rayon · revisión de arte r1 (QA visual sobre el MP4 final)

Fuente: `renders/taller-el-rayon-final.mp4` (56,38 s, 1080x1920, 30 fps). Sin Chrome (solo ffmpeg).
Método: cuadros cada 0,25 s (225 cuadros, hojas `/tmp/claude-0/rev/taller-el-rayon-arte-r1/h/h0..h9.png`), tiras cuadro
a cuadro (10 cuadros desde -0,17 s) en los 34 cortes (`.../c/grid0..grid5.png`), tiras a 30 fps del pip y de los lentes
(`.../c/giro.png`, `.../c/lentes.png`), 52 cuadros a tamaño completo (`.../full/t*.png`) y `portada.png`.

**Veredicto: no se entrega así.** 3 defectos de gravedad alta, 11 media y 9 baja.

Lo que pedía el coordinador, puntual:
- Walter agachado: NO se lee como cuclillas; se lee como parado con las rodillas flojas, lejos de la puerta (M1).
- Walter cortado en P1w (3,85-4,96): confirmo, leve (B1). Peor es el plano a dos de P3 (M2).
- Q1f cabeza de Óscar enorme: confirmo (M4).
- Flash de Maxi en Q1m: el destello lava toda la pantalla y se entiende como flash; la tablet de canto casi no se ve (B9).
- Luces de giro en Q4b: no se ven NADA (no hay ninguna óptica en cuadro entre 50,9 y 51,3) (M8).
- Llave a 5 cm de la pintura en Q4k: no está; Walter tiene las manos vacías y no hay auto detrás (M7).
- Subjetivos P3p/P3v: funcionan. Maxi sube la vista (16,13-16,58) y el plano de Walter con los lentes al centro
  (16,58-19,48) es el mejor plano del reel. Sin problema.
- Lentes en la cabeza en toda la parte 1: están en la geometría, pero **las burbujas los tapan justo cuando importan**
  (A1).
- Portada: confirmo que el texto tapa el rayón y que Óscar está cortado (M10).

## Alta (con esto no se entrega)

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| A1 | 10,79-12,96 (P2g/P2i/P2r, "Y en la guantera dejé unos lentes.") y 7,5-8,43 ("¡Y lo dejé con medio tanque!") | **La burbuja tapa los lentes en la cabeza de Walter justo en la frase "dejé unos lentes".** En 11,2 y 12,7 la burbuja cubre toda la parte de arriba de la cabeza y la cola cae entre los ojos: los lentes no se ven en ningún cuadro de esa línea (el plan pedía "los lentes en su cabeza bien a la vista"). En 7,5-8,4 la cola de la burbuja se apoya encima de los lentes y deja solo un borde negro. Es la preparación del remate principal. | full/t11.2.png, full/t12.7.png, full/t7.8.png | Encuadre más abierto arriba (cabeza entera con aire encima) y burbuja al costado, no encima de la cabeza; que los lentes queden limpios en cuadro durante toda la línea 06. Revisar lo mismo en 1,0-2,11, 9,7-10,79 y 49,84-51,3 (ver B10). |
| A2 | 0-2,11 (cuadro 0 y push-in) y 42,02-44,12 (Q4, mismo plano) | **El rayón no se lee nunca en la parte 1.** En el cuadro 0 es una rayita de ~120 px (11 % del ancho) en el borde derecho; el push-in va a la cara de Walter, no al rayón (en 1,5 s el rayón sigue en ~140 px, el plan pedía ≥ 50 % del ancho). Walter no tiene el dedo en el rayón: la mano está en su cadera, a medio metro de la puerta. En Q4 (43,0-44,1) el rayón queda **cortado por el borde derecho**. Es el objeto del dolor y del título; en el celular el que mira no sabe de qué rayón habla. | full/t0.0.png, full/t1.5.png, full/t43.5.png | Push-in (o inserto de 0,6-0,8 s) al dedo de Walter sobre el rayón, rayón ≥ 50 % del ancho, como pide el plan. Walter pegado a la puerta trasera con el índice tocando la raya. En Q4 el rayón entero en cuadro. |
| A3 | 20,87-22,07 (P3l, inserto de la llave que raya) | **La llave flota encima de la mano.** La mano hace un gesto de señalar (índice estirado, puño cerrado) y la llave con el control está apoyada arriba del índice, sin dedos que la agarren; en 21,4 se ve la paleta suspendida sobre el dedo. Es el inserto a pantalla completa del remate del remate. | full/t21.0.png, full/t21.4.png | Mano en pinza agarrando la paleta (pulgar arriba, índice abajo), o la llave pasando entre los dedos; que la punta raye con la mano detrás. |

## Media

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| M1 | 0-2,11 y 42,02-44,12 | Walter "agachado" se lee como **parado con las rodillas flojas** (torso vertical, piernas cortas), en el medio del piso y lejos de la puerta. Óscar **cortado por el borde izquierdo** (medio rostro). El tercio de abajo es piso vacío con la línea verde. | full/t0.0.png, full/t42.3.png | Cuclillas de verdad (cadera baja, torso inclinado hacia la puerta, brazo estirado al rayón), de 3/4. Óscar entero o fuera. Cámara más baja para llenar la franja de abajo. |
| M2 | 12,96-16,13 (P3, "Está bien, Walter. Lo pago yo." / "¿Y los lentes?") | Plano a dos con **Walter cortado por el borde derecho** (media cara y medio cuerpo, justo cuando habla) y Óscar pegado a la columna del borde izquierdo; el auto vacío en el medio. El rótulo rojo **apunta a la campera de Walter**, no a la puerta. No se ve el rayón ni la mano al bolsillo. | full/t14.0.png, full/t15.5.png | Encuadre que meta a los dos enteros; guía del rótulo a la puerta trasera con el rayón a la vista. |
| M3 | 44,12-45,90 (Q4t, la comparación) | Las fotos "Entrada" / "Salida" muestran un SUV genérico con un óvalo encima de la rueda trasera: **no se ve el rayón** (el óvalo se lee como una rueda de auxilio). Además el auto del dibujo cambia: rural en la orden (Q1t), SUV en la comparación, hatchback en 3D. | full/t45.0.png | Fotos de la puerta trasera izq. en primer plano con la raya ondulada visible y el círculo crema alrededor, iguales en las dos; mismo dibujo de auto en toda la parte 2. |
| M4 | 30,07-32,00 (Q1f, "Rayón atrás. Foto.") | La nuca de Óscar ocupa el 60 % del cuadro; la tablet queda arriba a la derecha casi en el borde; en su pantalla "Foto · puerta tras. izq." **se pisa con "SBC 4127"** en verde; el rayón queda chico abajo. | full/t31.41.png, h/h5.png | Por encima del hombro, más abierto: tablet entera y rayón grandes; textos de la pantalla sin pisarse. |
| M5 | 42,02-44,12, 45,90-47,60 (Óscar) y 47,60-49,84 (Maxi) | **Tablets pegadas a las caras**: Óscar sostiene la tablet delante de la boca y la barba (42,3); en Q4w el canto de la tablet cruza el ojo y el cachete de Óscar (46,0-46,2, parece que lo atraviesa); Maxi dice "Walter. Foto de salida." con la tablet tapándole la boca (48,6). | full/t42.3.png, full/t46.0.png, full/t48.6.png | Tablet a la altura del pecho, separada de la cara; en Q4k Maxi la levanta hacia Walter, no delante de su boca. |
| M6 | 47,60-49,84 (Q4k) | No hay llave a la vista ni puerta del auto detrás: el "Con el botón, mejor." no tiene preparación visual (constructor lo anotó; confirmo que el chiste no se ve). Walter cortado por el borde izquierdo en 47,6-48,0. | full/t48.6.png, full/t47.7.png | Walter de 3/4 junto a la puerta con la llave a 5 cm de la pintura (inserto corto si hace falta). |
| M7 | 49,84-51,93 (Q4b) | Los lentes **bajan solos**: la mano sube hasta la nariz pero nunca toca los lentes (51,33-51,6), y ya puestos el cristal del lado lejano **flota afuera de la silueta de la cara**, delante de la nariz (51,6-51,93). | c/lentes.png, full/t51.5.png | Mano en la patilla acompañando la bajada; lente lejano oculto detrás de la nariz o pose más de frente. |
| M8 | 50,98-51,3 (pip pip) | **Las luces de giro no aparecen**: el plano es Walter en primer plano y ninguna óptica entra en cuadro. Suena el pip sin nada que lo muestre. | c/giro.png | Corte de 0,4 s a la óptica trasera/espejo parpadeando, o encuadre que incluya una óptica. |
| M9 | 11,51-12,41 (inserto guantera) | La mitad de arriba es navy vacío; la guantera no se reconoce (no se ve tapa ni borde); el "cargador" son dos aros blancos (parecen pulseras). | full/t11.6.png | Encuadre con la tapa abierta y el borde de la guantera; cargador con ficha y cable; llenar el cuadro. |
| M10 | portada.png | "¿Y ESTE RAYÓN?" sobre un fondo donde **el rayón no se ve** (queda chico, a la derecha, bajo el degradé y el texto). Óscar cortado por el borde izquierdo. Walter no está agachado ni tocando nada: no se entiende la escena del dolor. Lo importante sí queda entre y 285 y 1635. | portada.png | Fondo de un cuadro donde el dedo y el rayón se vean grandes en la mitad de arriba (sale con A2), Óscar entero o fuera. |
| M11 | 28,0-28,5, 49,84-51,93 vs 20,87-22,07 | **La llave cambia de modelo**: en P3l es una paleta navy con 3 botones; en Q1 y Q4 es una llavecita fina con el llavero verde y sin control. "Con el botón, mejor." sin botón a la vista. | full/t21.0.png, full/t28.3.png, full/t50.5.png | El mismo modelo de llave con control en los tres planos. |

## Baja

| # | Segundo | Defecto | Cuadro | Corrección |
|---|---|---|---|---|
| B1 | 3,85-4,96 (P1w) | Walter cortado por el borde derecho (hombro y brazo). | full/t4.3.png | Correr la cámara 10 % a la izquierda. |
| B2 | 8,43-9,70 (tablero) | La luz de reserva es un círculo amarillo al lado de la F, lejos de la E: se lee como un punto suelto, no como la luz de reserva (el plan pedía naranja, junto a la zona roja). | full/t8.7.png | Ícono de surtidor naranja junto a la E. |
| B3 | 5,56-6,41 (hoja de ingreso) | El broche tapa la parte de arriba de "HOJA DE INGRESO"; en 6,0-6,4 el push-in corta "Rayones/Nafta/Objetos/Firma" por el borde izquierdo. | h/h1.png | Título más abajo del broche; push-in sin cortar los rótulos. |
| B4 | 19,48-20,17 ("Ah.") | La mano sube por detrás de la cabeza y no toca los lentes: se lee como que se rasca la nuca. | full/t19.8.png | Mano sobre los lentes. |
| B5 | 33,62-35,97, 36,77-38,72 | Textos chicos en las pantallas: "Frente/Atrás/Izq./Der." ~26 px, "(marcado)" y "8:36" del chat ~24 px; "128.450" cortado en la miniatura del tablero; el dedo tapa "Enviar". | full/t34.5.png | ≥ 36 px; miniatura sin texto cortado; dedo sobre el borde del botón. |
| B6 | 37,72-38,72 | La burbuja "Confirmo." tapa el encabezado "Mecánica Óscar" del chat. | h/h6.png | Burbuja fuera del celular. |
| B7 | 53,40-56,33 (cierre) | La tarjeta "Comentá RAYÓN" tapa la boca de Óscar mientras dice la línea. | full/t55.5.png | Tarjeta más abajo o cámara más alta (boca a la vista). |
| B8 | 38,72-39,00 (Q2t) | "Esperando… por Walter · lun 8:41": la hora de confirmación aparece mientras todavía espera. | h/h6.png | "Esperando confirmación" sin hora. |
| B9 | 31,41 y 32,99 (flashes) | El destello lava toda la pantalla, burbuja incluida; en Q1m la tablet de Maxi de canto casi no se ve. Se entiende como flash. | full/t31.41.png, full/t33.0.png | Opcional: tablet de frente al tablero. |
| B10 | 1,0-2,11, 9,70-10,79, 49,84-51,30 | Otras burbujas encima de la cabeza de Walter tapan los lentes total o parcialmente (fuera de las líneas de A1). | full/t1.5.png, full/t50.5.png | Mismo arreglo que A1. |

Sin texto fantasma, sin cuadros negros ni vacíos en los 34 cortes, el cartel entra con corte seco y sale con iris
limpio (27,5-27,8), chips y burbujas ≥ 36 px, ortografía de burbujas, rótulos, cartel y cierre correcta.
