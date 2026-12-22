# taller-el-rayon · revisión de arte r2 (QA visual sobre el MP4 final)

Fuente: `renders/taller-el-rayon-final.mp4` (53,31 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Método: cuadros cada 0,25 s con el segundo impreso (213 cuadros, hojas `/tmp/claude-0/rev/taller-el-rayon-arte-r2/h/h01..h09.png`),
tiras cuadro a cuadro (10 cuadros a 30 fps, de -0,17 a +0,13 s) en los 37 cortes de `assets/tiempos3d.js`
(`.../c/rows/r01..r37.png`, juntas en `.../c/grid0..grid6.png`), tiras a 30 fps del pip (`.../c/giro.png`) y de los lentes
(`.../c/lentes.png`), 39 cuadros a tamaño completo (`.../full/t*.png`, comparados de a 4 en `.../c/a..j.png`) y `portada.png`
(`.../c/portada.png`).

**Veredicto: sin defectos de gravedad alta.** 5 medios y 13 bajos. No hay nada roto que impida entregarlo. Los medios son de
encuadre y continuidad y conviene una ronda 3 para arreglarlos: dos planos con personajes cortados a la mitad, la llave que
aparece de la nada y los lentes que atraviesan el pelo.
De los 3 altos de r1, los 3 están corregidos.

## Lo nuevo que pidió el coordinador
- **Inserto del dedo sobre la raya (1,00-2,11 y 39,91-41,01):** funciona. La raya ocupa ~55 % del ancho y el índice llega
  a la punta de la raya. Detalle bajo: el neumático entra como una mancha negra lisa abajo a la derecha (N9).
- **Mano con la llave en P3k (18,93-19,43):** **no hay llave.** Walter camina con las manos vacías (una en la cadera) y la
  llave aparece recién en el inserto (N2). En el inserto P3l (19,43-20,63) la mano sí agarra la paleta desde abajo y la raya
  queda detrás de la punta mientras la cámara la sigue (A3 corregido).
- **Óptica que parpadea (Q4g 47,81-48,37):** se ven dos destellos limpios (47,90-48,03 y 48,20-48,30) en la óptica de atrás.
  Se lee como un pip pip (M8 corregido).
- **Lentes que bajan con la mano (Q4l 48,37-49,07):** a medias (M7). La mano recién aparece al costado de la cabeza en
  48,70, cuando los lentes ya bajaron. Entre 48,57 y 48,70 los lentes atraviesan el pelo y la frente, y después los ojos asoman
  por debajo de los cristales.
- **Comparación Entrada / Salida (Q4t 41,01-42,79):** bien. Es la misma puerta (chapa, manija, rueda) con la raya ondulada y
  el óvalo en las dos fotos, "lun 8:36" / "vie 18:10" y "Confirmado por Walter lun 8:41 ✓" se leen (M3 corregido).
- **Burbujas cerca de los lentes en P2g/P2r (9,55-11,72):** los lentes se ven en toda la línea. En 9,63-10,27 la cola de
  la burbuja apenas toca el pelo, al lado de los lentes, sin taparlos (A1 corregido).
- **Portada:** bien. Walter llena la mitad de arriba con los lentes en la cabeza y el rayón entra a la derecha, arriba del
  texto. "¿Y ESTE RAYÓN?" y el sello "TALLERES" quedan dentro de y 285-1635. El rayón sigue chico (~22 % del ancho, ver
  N-port).

## Estado de los defectos de r1

| # | Estado | Nota (segundo, cuadro) |
|---|---|---|
| A1 lentes tapados por burbujas | **Corregido** | 7,5 / 10,0 / 11,3: lentes a la vista, burbujas al costado (full/t7.5.png, t10.0.png, t11.3.png). |
| A2 el rayón no se lee | **Corregido** | Inserto P1r y Q4r con la raya grande y el dedo en la punta (full/t1.5.png, t40.3.png). En el general del cuadro 0 el rayón sigue chico, pero lo resuelve el inserto a 1,0 s. |
| A3 llave flotando | **Corregido** | La mano agarra la paleta (full/t19.6.png, t20.2.png). |
| M1 cuclillas / Óscar cortado | **A medias** | Óscar ya no está en el cuadro 0 (bien). El plano es medio y no se ve si Walter está agachado ni que toque la puerta, pero el inserto lo cubre. Queda como bajo. |
| M2 plano a dos de P3 | **No corregido** | 11,73-14,89: Óscar asoma solo la mitad de la cara detrás de la columna del borde izquierdo y Walter queda cortado por el borde derecho (media cara y medio cuerpo). La guía del rótulo ya apunta al rayón (eso sí, corregido). full/t12.5.png, full/t14.0.png. **Media.** |
| M3 fotos de la comparación | **Corregido** | full/t41.5.png. |
| M4 Q1f nuca enorme | **A medias** | 28,48-30,41: la nuca de Óscar sigue ocupando ~45 % del cuadro y la tablet queda chica en el borde de arriba a la derecha. Ya no se pisan los textos. full/t28.9.png. Pasa a **baja**. |
| M5 tablets pegadas a las caras | **Corregido** | Maxi en Q4k con la tablet al pecho (full/t45.0.png). Óscar fuera en Q4w. |
| M6 Q4k sin llave ni puerta | **No corregido** | 44,49-46,73: Walter con las manos vacías al costado y sin la puerta del auto detrás. No está "la punta a 5 cm de la pintura" y el "Con el botón, mejor." sigue sin preparación. full/t45.0.png, t45.5.png. **Media.** |
| M7 lentes bajan solos | **A medias** | Ver N3. c/lentes.png. **Media.** |
| M8 luces de giro | **Corregido** | c/giro.png. |
| M9 guantera | **A medias** | El cargador ya se lee (ficha y cable). Pero el 45 % de arriba del inserto es navy liso con la burbuja sola y la tapa de la guantera no se reconoce (10,27-11,17, full/t10.6.png). **Baja.** |
| M10 portada | **Corregido** | El rayón se ve, aunque chico (N-port, baja). |
| M11 llave cambia de modelo | **A medias** | En Q4b (46,73-47,8) la llave tiene el llavero verde, la argolla y la hoja, pero el control negro con botones no se ve en la mano (full/t47.0.png). En P3k no hay llave (N2). **Baja.** |
| B1 P1w Walter cortado | **No corregido** | 3,85-4,96: Walter cortado por el borde derecho y Óscar a medias por el izquierdo (full/t4.3.png). Baja. |
| B2 luz de reserva | **No corregido** | 8,28-9,55: no aparece ninguna luz ni surtidor naranja en el tablero. Solo se ven la aguja en la E y la franja roja (full/t8.7.png, grid1). Baja. |
| B3 hoja de ingreso | **A medias** | El broche ya no tapa el título. En el push-in (6,0-6,26) siguen cortados por el borde izquierdo "ayones / afta / bjetos / irma" (full/t6.0.png). Baja. |
| B4 "Ah." mano | **No corregido** | 18,5-18,9: la mano sube al costado y detrás de la oreja y no toca los lentes (full/t18.5.png). Baja. |
| B5 textos chicos | **A medias** | Rótulos de las fotos ~32-34 px. En el chat, "Rayón puerta trasera izq." y "128.450 km · Nafta: reserva" ~30 px, y en la orden "Lentes de sol: no · los tiene puestos" ~34 px (full/t32.5.png, t35.0.png). Baja. |
| B6 "Confirmo." tapa el chat | **Corregido** | |
| B7 tarjeta tapa la boca | **Corregido** | full/t52.5.png. |
| B8 "Esperando… 8:41" | **Corregido** | |
| B9 flashes | Sin cambio (se entiende) | |
| B10 burbujas sobre los lentes | **Corregido** | |

## Defectos nuevos

### Media
| # | Segundo | Defecto | Cuadro | Arreglo |
|---|---|---|---|---|
| N1 | 42,79-44,49 (Q4w, pausa y "…Qué buena foto.") | Walter está **cortado a la mitad por el borde derecho** en todo el plano (medio rostro, un ojo, los lentes cortados arriba) y **no hay tablet en cuadro**: mira algo que no se ve. El remate chico ("Qué buena foto") queda sin la foto. | full/t43.0.png, full/t43.3.png | Cámara ~0,25 m a la derecha o Walter más al centro (cara entera), con el borde de la tablet (la mano de Óscar) entrando por la izquierda a la altura de sus ojos. |
| N2 | 18,93-19,43 (P3k) → 19,43 (inserto P3l) | **La llave aparece de la nada.** En P3k Walter camina a la puerta con las manos vacías (la derecha en la cadera) y en el corte siguiente la llave ya está en su mano rayando. Es un salto de continuidad justo en el remate del remate. | full/t19.0.png, full/t19.2.png | La misma llave con control (×2,2) en la mano derecha de Walter en P3k, a la altura de la cadera, con la punta hacia la puerta. |
| N3 (= M7) | 48,57-48,70 (Q4l) | **Los lentes atraviesan el pelo y la frente** al bajar (3-4 cuadros: en 48,60 los cristales están hundidos en el pelo, en 48,67 cortados por la frente). La mano llega recién en 48,70 y al costado de la cabeza, no en la patilla. De 48,77 a 49,07 los ojos asoman blancos por debajo de los cristales. | c/lentes.png | Bajar los lentes por delante de la cara (sumar offset z hacia la cámara durante la bajada) con la mano en la patilla desde 48,45. Cristales un poco más grandes, u ojos escalados detrás, para que no asomen. |

### Baja
| # | Segundo | Defecto | Cuadro | Arreglo |
|---|---|---|---|---|
| N4 | 0,83-0,97 y 39,77-39,90 | Justo antes del inserto, la cabeza de Walter **rota ~40° de costado**: los lentes quedan sobre la oreja y un ojo abajo. Durante 4-5 cuadros parece un cuello roto. | c/grid0.png (fila 1), c/grid4.png (fila 6), full/t39.85.png | Cortar al inserto antes del giro (p1r/q4r 0,15 s antes) o limitar la inclinación de la cabeza a ~15°. |
| N5 | 18,27-18,40 (arranque de P3a) | El brazo de Walter sale recto en horizontal (pose en T) unos cuadros antes del "Ah.". | c/grid2.png (fila 2) | Interpolar el brazo desde la pose anterior o arrancar el gesto después del corte. |
| N6 | 26,18-28,48 (Q1) | Walter cortado por el borde derecho (media cara) mientras Óscar habla. | h/h05.png (26,25-28,25) | Cámara un poco más abierta o corrida a la derecha. |
| N7 | 33,38-33,80 (Q1t) | El rótulo verde "Fotos, kilómetros, nafta…" tapa la mitad de abajo del botón justo cuando pasa a "Enviado ✓". El cambio se ve recién cuando sale el rótulo. | full/t33.5.png | Rótulo más abajo, fuera de la tablet, o que salga antes de `envia`. |
| N8 | 44,49-45,20 (Q4k) | El plano arranca con la nuca de Walter en primer plano, cortada por el borde izquierdo: una cabeza sin cara y sin lentes a la vista. | full/t44.6.png | Arrancar con Walter ya de 3/4 (ver M6). |
| N9 | 1,00-2,11 y 39,91-41,01 | En los insertos del dedo, el neumático entra como una mancha negra lisa en el cuarto de abajo a la derecha. | full/t1.5.png, full/t40.3.png | Encuadre un poco más alto, o que se vea la llanta. |
| N10 | 50,32-50,40 | Óscar sostiene un rectángulo negro (la tablet apagada) delante de la panza 2-3 cuadros, antes de que la tape la tarjeta. | c/grid6.png | Tablet bajo el brazo, de canto, o con la pantalla prendida. |
| N11 (= M9) | 10,27-11,17 | Inserto de la guantera con el 45 % de arriba navy vacío. | full/t10.6.png | Push-in más cerrado o la tapa abierta en la mitad de arriba. |
| N12 (= B2) | 8,28-9,55 | Sin luz de reserva en el tablero. | full/t8.7.png | Surtidor naranja emisivo al lado de la E, dentro del cuadro. |
| N-port | portada.png | El rayón se lee, pero chico (~240 px, 22 % del ancho) al lado de la cara de Walter. | c/portada.png | Opcional: `zoom` 1,15 con `foco_x` hacia la derecha. |
| (M1, M4, M11, B1, B3, B4, B5) | ver tabla de r1 | Siguen como bajos. | | |

Sin texto fantasma, sin cuadros negros ni vacíos en los 37 cortes. El cartel entra con corte seco (23,20) y sale con
iris limpio (26,03-26,10). Sin motas ni objetos que aparezcan y desaparezcan aparte de la llave (N2). La ortografía de burbujas,
rótulos, chips, cartel, chat, panel y cierre está correcta. El cierre (50,32-53,30) deja la boca de Óscar a la vista, la
tarjeta arranca en "Comentá" y la línea chica "Cada auto recibido con fotos y confirmado por WhatsApp / scalerics.com" se lee
(~40 px).
