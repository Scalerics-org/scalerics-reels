# tienda-por-privado · revisión de guion y datos · ronda 1 (01-01)

Mirado: `renders/tienda-por-privado-final.mp4` (52,9 s, 15 fps) cada 0,5 s, más tiras en 28,2-30,2 y 31,4-32,9; guion, plan, ganchos, fuentes, notas, medidas.tsv, descripción y portada. No escuché el audio y no reabrí los links de `fuentes.md` (nada de la norma ni de otras plataformas se dice en el reel).
Cuadros en `renders/rev/guion/` (h01 a h09 = cada 0,5 s).
**ALTA 0 · MEDIA 3 · BAJA 7. Ningún arreglo de texto pide voces nuevas.**

## MEDIA
1. **13,9-15,9 · el "9" no se corresponde con lo que se ve** (h03.png). Chip 11:30, ocho personas en la fila, se van tres, y el rótulo dice "9 se fueron sin el precio". `fuentes.md` aclara que son los de toda la mañana, pero en pantalla no está: el que cuenta ve una cifra inflada, y es la única plata del dolor.
   Arreglo (`partes/src/06-escena.js`, `ROT.plata`, primer renglón): **"9 en la mañana, sin el precio"**. Entra a ~54 px; si queda justo, "Esa mañana, 9 sin el precio". El resto del rótulo queda igual.
2. **29,3-30,5 · "Precio, envío y stock / sin preguntar" llega cuando ya no se ven** (pago.png). Aparece sobre "Pagado", con "Retirá tu lámpara mañana desde las 10:00" encima: unas 14 palabras en 1,26 s, y el precio, el envío y el "Quedan 12" se fueron a los 28,0. Es la frase que dice qué se compra.
   Arreglo: adelantar `T.rotQ` a ~27,0, con la ficha a la vista, y dejarlo hasta 29,0 (sale al entrar "Pagado"). "Pagado" queda solo y se lee. Abajo del celular hay lugar; controlar que no tape "Comprar".
3. **3,3-5,2 y 11,7-13,9 · sin confirmar que se oiga el "Mil"** (toma 03-d). En `medidas.tsv` el STT oyó "quinientos noventa"; la otra toma susurrada (03-k) da lo mismo. El constructor lo ve en el espectro, pero nadie lo escuchó. Si no se oye, la voz dice 590 y la burbuja 1.590, y a los 11,7 hay un plano entero dedicado a "Mil…".
   Arreglo: que una persona lo escuche o que sonido compare el nivel del "Mil" con el resto. Si está flojo, subir solo ese tramo (0-0,4 s de `pa3.wav`) antes de regenerar.

## BAJA
4. **11,7-12,2 · Walter recibe el precio a las 11:30**, cuando a las 10:00 Paola ya le estaba corriendo la cortina. Parece que esperó hora y media. Arreglo: otro extra en ese oído, o chip "10:40.".
5. **3,0-7,0 y 11,7-13,9 · la lámpara pierde la etiqueta adentro** (h01, h02). Colgaba de las manos de Graciela en P1 y vuelve a estar en P2. Arreglo: colgarla también en los planos al oído.
6. **30,5-31,9 · la etiqueta está dada vuelta, en blanco** (gira.png). Con la tienda ya andando, el precio sigue escondido en el local y Paola lo muestra recién cuando le preguntan: le saca algo de fuerza a "el precio a la vista". Se entiende por el giro. Opcional: que arranque mostrando "Precio por privado" y al girar aparezca "$ 1.590"; cuenta el cambio sin palabras.
7. **38,0-39,1 · "¿y estos nueve?": el STT oyó "fiesta 9"** (14-a). Las otras tres tomas salieron peor en STT. La burbuja lo cubre; escucharla junto con el punto 3.
8. **0-1,4 · "TIENDAS ONLINE" sobre un local físico.** Lo que une las dos cosas es que "por privado" se reconozca como la respuesta de Instagram. Creo que el rubro lo reconoce enseguida; el que no, no ve ninguna pista en todo el reel. No lo cambiaría: la descripción ya lo dice ("Ahora imaginátelo en el local").
9. **Portada · "MARTES, 10:00." pisa el borde de abajo de la etiqueta.** "Precio por privado" se lee, pero queda pegado. Arreglo: subir la escena ~40 px.
10. **Portada · el dedo de Paola queda en el mentón, no en los labios** (y ~650, la boca en ~600). Se lee como "señala" o "piensa" y no como "shh", que es el chiste. Arreglo: subir la mano ~45 px y centrar el dedo en la boca.

## Lo que está bien
- **Cuentas:** 9 × 1.590 = 14.310 ✓ · retiro sin costo, total $ 1.590 ✓ · 8 envíos + 1 retiro = 9 = nueve cajas ✓ · martes 21:40, "mañana desde las 10:00", miércoles 11:00 ✓ · el precio es el mismo en la ficha, la etiqueta y las burbujas ✓.
- **Datos:** sin estadísticas, leyes ni promesas. "9 sin el precio" no dice ventas perdidas.
- **Ortografía y voseo:** sin errores en burbujas, rótulos, pantallas, tarjeta ni descripción. "Comentá PRIVADO" no está usado en otra descripción.
- **Marcas:** ninguna en el video. "Instagram" solo en la descripción, sin ataque.
- **Tono:** nadie queda mal; Paola es amable y la edad de Graciela se trata con cariño.
- **Sin sonido:** se entiende entero (etiqueta, cortina, oído, fila, empleada, precio, cajas, cortina).
- **¿Se lo manda a otro?** Sí. Los más fuertes: "No te puedo decir.", "Trabajás acá, Mica." / "Y nunca me lo dijiste." y el final de la edad, que da vuelta la frase del principio. El cierre contesta la objeción y nace de la historia.
- **Estructura:** rubro en el cuadro 0, solución + cierre 52 %, cartel sin "Scalerics", tarjeta de 2,9 s con palabra en voz, pantalla y primera línea de la descripción.
