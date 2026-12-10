# vete-guarderia · revisión de arte r3, final (sobre renders/vete-guarderia-final.mp4)

Archivo: 1080x1920, 30 fps, video 50,000 s (1500 cuadros) y audio 50,000 s (ffprobe): **duran lo mismo**.
Método: cuadros cada 0,25 s en `renders/qa-r3/f/NNNN.png` (NNNN = t*4+1); hojas con segundo en `renders/qa-r3/sheets/h0..h8.png`;
32 cortes detectados (scene > 0,25: 2,9 · 3,77 · 4,63 · 5,23 · 6,33 · 7,57 · 8,3 · 9,2 · 10,27 · 10,9 · 11,53 · 12,33 · 14,5 · 15,63 ·
17,37 · 19,17 · 21,53 · 22,53 · 27,17 · 28,03 · 30,67 · 32,17 · 33,33 · 36 · 37,97 · 39,57 · 40,5 · 41,23 · 42,43 · 44,97 · 45,83 · 47)
con tira de 18 cuadros a 30 fps ±0,3 s en `renders/qa-r3/cortes/c<t>.png` (hojas `sheets/cut0..cut5.png`); ampliaciones en `renders/qa-r3/big/`.

**Veredicto: NO se entrega así. 1 defecto ALTO** (una mano que brota del mostrador, 0,23 s antes de un corte). Es un arreglo
local y chico. Corregido eso y mirada de nuevo la tira 26,8-27,2 s, para mí se entrega: el resto es media o baja y
no frena. Los 2 altos de r2 están arreglados.

## ALTA
1. **La mano de Bruno sale atravesando el mostrador** · 26,93-27,16 s (7 cuadros, justo antes del corte 27,17 a "Te mando el link.").
   En el plano de Gerardo con Coco, primero asoman unas yemas color piel en el medio de la tapa gris del mostrador (26,96 s), y en los
   cuadros siguientes crece una mano con el puño navy que sube *desde adentro* de la mesada (27,03-27,13 s). Lee como dedos que brotan
   de la mesa, en el centro del cuadro. Cuadros: `renders/qa-r3/big/full2696.png`, `big/full2707.png`, detalle `big/mano2.png`,
   tira `big/g27.png`, `cortes/c27.1667.png`.
   Sugerencia: que la mano de Bruno arranque ya arriba del mostrador (o del lado de Bruno, por encima del canto) antes de levantarla,
   o que el gesto empiece después del corte 27,17 (en el contraplano). Si no, cortar a 26,9 s.

## MEDIA
2. **Simón cambia de pose de golpe cuando Walter se va** · 10,43-10,50 s (`big/walter_sale.png`, `cortes/c10.2667.png`): en 2 cuadros
   pasa de sentado mirando a cámara a parado de perfil caminando, y Walter gira 180° casi en el mismo instante. Pop de pose.
   Sugerencia: 0,3-0,4 s de transición (se levanta y gira), o cortar sobre el giro.
3. **Texto fantasma: la tarjeta "Comentá GUARDERÍA" asoma 1 cuadro sobre el plano de los aullidos** · 46,94-46,97 s
   (`big/c47.png` izq., `cortes/c47.png`): la tarjeta aparece chica en el medio de los caniles, encima de Lola/Pancho, un cuadro antes
   del corte a Inés. Sugerencia: que la tarjeta arranque en el cuadro del corte (47,0) o 1 cuadro después.

## BAJA
4. Cola del globo sobre el gorro de Bruno en los primeros planos de frente (3,0-3,7 · 7,6-8,2 · 36,0-37,9 s, `big/a.png`): la cola
   tapa la punta del gorro y lo parte en dos "cuernos" rojos. Bajar el globo o correr la cola al costado del gorro.
5. Cara de Walter cortada por el borde izquierdo en el travelling de "Ese está vacío." · 6,6-6,8 s (`big/b.png` der., `f/0028.png`):
   sigue media cara a ras del borde (r2 #14). Menor, es un pase.
6. Camita de Walter: sigue leyendo como un aro rojo (salvavidas) detrás del hombro, no bajo el brazo · 0-2,9 y 33,3-35,9 s
   (`big/wg.png` izq.). Se lee la bolsa y las manos ya la sujetan (r2 #5 resuelto en lo importante).
7. Tubo del teléfono · 10,9-11,5 s (`big/tel.png`): ya es navy y se lee como teléfono, pero el tubo queda al costado de la cabeza
   (no en la oreja) y el cable es una recta larga que cruza el cuadro de izquierda a cuello.
8. Bruno sin celular en la mano en P4 (14,5-15,6 y 17,4-19,1 s) y en "Te mando el link." (27,2-28,0 s), y Simón no se ve entrando
   al canil en el check-in (38,0-39,5 s): del plan, no son errores visuales (r2 #20).
9. Portada (`big/portada.png`): cumple el punto 7 (Walter, Simón y la bolsa de 15 kg en la mitad de arriba, "¿Hasta cuándo?" 2
   palabras, chica "24 de diciembre.", sello VETERINARIAS verde, navy, todo entre y 285 y 1635; Simón entero, no pisa a Walter).
   Detalle: en el borde derecho asoma cortado el brazo de Bruno y una forma gris (el pompón/gorro); se puede correr `foco_x` o dejar.
10. Tablet del atril cortada por el borde izquierdo en los planos de Bruno de 36,0-37,9 y 45,0-45,8 s (se ve una franja de panel).
11. Rótulo "Tu cliente ve el cupo / y reserva con seña" (28,25-30,6 s) apoyado sobre el canto superior del celular; se lee bien (~50 px).

## r2, verificado
- **Alta 1 · Toto flotando / en dos lugares:** arreglado. Toto queda en el canil 1 con moño en todo el reel; el cierre es Inés sola con
  la tarjeta (47,0-50,0 s, `big/c47.png`), nada flota.
- **Alta 2 · cabezas atravesando la reja en los aullidos:** arreglado. En P5 (21,5-22,5 s) y Q5 (45,8-47,0 s) las cabezas quedan
  detrás de los barrotes y las pizarritas (en el travesaño) se leen enteras (`big/aull.png`).
- Medias de r2: "Reservado." de P5 con la cola a la mano y la tiza visible (aceptable, `big/b.png`); Bruno contento en Q5 (cejas
  arriba, sonrisa, 45,0-45,8); Walter agarra la bolsa por los costados, sin "esposas"; Simón entero en P1/Q3 (solo una oreja roza el
  borde); Walter sale por la puerta de vidrio (10,3-10,9); cuaderno 1,1 s, "Reservado ✓ Coco" 1,2 s, recordatorio 1,5 s; Inés sin
  cejas pegadas (`big/ines.png`); línea chica final termina en y≈1630 (`big/final49.png`, texto ~40 px); tubo navy; la tablet de
  Bruno muestra 9 y el inserto pasa de 9 a 0.
- Bajas de r2: globo "Ese está vacío." fijo; "Seña ✓" con espacio; cartel GUARDERÍA fuera de los aullidos; fuegos más grandes (se leen
  como fuegos); textos del check-in y del panel grandes.

## Lo que está bien
Cuadro 0 con VETERINARIAS gigante, chip y la pizarrita RESERVADO · COCO · FIESTAS legible; sin cuadros negros, pantallas vacías ni
texturas negras; ortografía correcta en globos, chats, pizarritas, panel y tarjetas; la tiza FIESTAS → TURISMO limpia (19,2-20,5 s);
time card sin "Scalerics"; interfaces (link, recordatorio, lista de espera, check-in, panel, notificación) grandes y con tiempo para
leerse; rótulos dentro de y ≤ 1650; contador "Dijimos que no 1 → 2 → 3" coherente (Walter, teléfono, WhatsApp) con "y les dijimos
que no a 3".
