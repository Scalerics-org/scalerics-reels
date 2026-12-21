# taller-el-repuesto · revisión GUION Y DATOS · ronda 1 (21-12)

Material: guion.txt, plan.md, fuentes.md, NOTAS-constructor.md, descripcion.txt, portada.json, partes/rec/medidas.tsv (no se volvió a correr STT) y el MP4 final (58,58 s), con cuadros cada 0,5 s en /tmp/claude-0/rev/taller-el-repuesto-guion/ (hoja0-4.png, c0.png, c12.png).

**Veredicto: pasa en datos y en "ANTES QUE TODO"; ningún defecto de gravedad alta.** Las cuentas cierran (22.000 + 9.200 + 13.200 = 44.400; 5 días de taller del vie 11 al jue 17; remito mar 15/12 11:10, WhatsApp 11:11, "Avisado 11:14", "sale mañana a las 12" y luego "Miércoles, 12:00."; Sergio prometido el lun 14 y "Atrasado 1 día" el martes; cierre "Esperando repuesto: 2"). No hay datos de afuera. El cartel no dice Scalerics. No se dice bot ni agente. No hay logos ni colores de marcas reales (el chat es genérico; "WhatsApp" solo aparece como texto). La ortografía de todo lo visible está bien ("Tirala", "Recién", "Comentá", "Rótulas", "Miércoles"). Hay voseo, y la descripción habla en plural ("Armamos").

## Media
1. **No está portada.png** (en reels/taller-el-repuesto/ solo están portada.json y portada-src/fondo-limpio-JUEVES.png). Sin ella no se entrega: hay que correr `node herramientas/portada.mjs taller-el-repuesto` y mirarla.
2. **Fondo de la portada (portada-src/fondo-limpio-JUEVES.png, t 11,5):** la mitad de arriba es pared lisa hasta y≈550. Óscar sale de nuca y de 3/4 de espaldas, con la cara cortada, y la caja con el remito, que es el objeto que da el chiste, queda en el tercio de abajo, justo donde va el texto grande. La regla 7 pide personajes o la escena del dolor llenando la mitad de arriba. Probar con `zoom` 1.2-1.3 y `foco` ~55-60 % para subir a Walter, la sombrilla y la cabeza de Óscar, o elegir un cuadro donde a Walter se le vea la cara grande con la sombrilla y el auto con el capó abierto. Que el remito no asome abajo del texto.
3. **Pronunciación que hay que confirmar a oído** (lo dice medidas.tsv, no lo volví a medir):
   - 0,0-1,6 s, "¿llegó el radiador?": el STT oyó "rallador".
   - ~1,7-3,1 s, "Maxi, ¿llegó?": las dos tomas salieron "Maxi llevo" / "Maxi cielo". "Llegó" es el verbo que se repite todo el reel y también la palabra del cierre: si suena mal acá, el que mira pierde el hilo desde el principio.
   - ~33-35 s, "Yo. Dice acá.": el STT oyó "yo dice que". Revisar que se entienda "acá".
   - 53,7 s, "Tirala": el STT oyó "tírala". Si el acento cayó en la primera sílaba es tuteo; tiene que ser tiRAla.
   - 55,3 s, "Comentá": el STT oyó "Comenta" (es un STT sin tildes, pero hay que confirmar que dice comenTÁ).
   Si alguna falla, se regenera solo esa frase.
4. **Duración: 58,6 s, unos 8 s de más** (ver "Qué sobra" abajo).
5. **Hay contradicciones entre la descripción y la pantalla.** descripcion.txt dice "Cuatro días así, el auto ocupando lugar", pero el rótulo del reel dice "Lugar ocupado: 5 días". También dice "Lo pediste por un audio y nadie sabe quién, ni cuándo": si "lo pediste", sí se sabe quién. Propuesta: "Toda la semana así, el auto ocupando lugar, y el repuesto estaba en el taller desde el martes. Se pidió por un audio y nadie sabe quién ni cuándo." (sin coma antes de "ni").

## Baja
6. **0,0 s:** el rubro y la escena en curso están bien ("TALLERES MECÁNICOS" grande, el chip "Lunes, 8:30.", Walter hablando desde el cuadro 0). Pero el dolor todavía no se lee: el papel "ESPERA RADIADOR" y el hueco del radiador no se ven en el general (c0.png: se ve la batería y el capó). Se entiende recién con "¿llegó el radiador?" a 1,5 s, lo que alcanza. Si sale barato, encuadrar el papel del parabrisas en el cuadro 0.
7. **8,6 s, "Martes." sin hora:** Óscar ya está sentado en la caja, que llegó el martes a las 11:10. Como el lunes fue a las 8:30 y el plano es el mismo, el que mira puede suponer que el martes también era a la mañana. Una hora en el chip ("Martes, 18:00.") lo cierra.
8. **29,3 s, Q1 "Lunes, 8:30." / "Pidió: Óscar · lun 14/12 · 8:32":** en la parte 1 el radiador se pidió el vie 11/12. En la parte 2 parece que Óscar lo pidió 3 días más tarde y aun así llegó el mismo martes. Nadie lo va a notar, pero sería más limpio "Viernes, 17:00." / "vie 11/12" en la tablet (la entrega del martes queda igual).
9. **Cartel "Un pedido con aviso más tarde…" (26,8-29,3 s):** cumple la regla (nombra la solución y no dice Scalerics), pero es abstracto. "Un sistema de pedidos más tarde…" deja más claro qué se compra. Es opcional.
10. **La palabra LLEGÓ lleva tilde:** muchos van a comentar "LLEGO" o "llego". Si la respuesta a los comentarios es automática o por filtro, que acepte las dos formas.
11. **plan.md sigue diciendo "Comentá REPUESTO"** (en el resumen, en la tabla de voces y en el cierre). El reel, guion.txt y descripcion.txt dicen LLEGÓ, que es lo correcto. Solo hay que poner al día el documento.
12. **portada.json tiene un campo extra "nota"**: no molesta, pero la regla es copiar anotamelo y cambiar solo t, los textos y fondo_limpio. Los textos cumplen la regla 7: grande "¿Y el radiador?" (3 palabras, entre signos), chica "Jueves, otra vez." (3), sello "TALLERES", navy, velo y verde. Alternativa más fuerte para `grande`: "¿Y? ¿Llegó?". Es la frase que se repite y la palabra del cierre.

## ¿Pasa "Recién, Walter. Recién."?
Sí. Es una mentirita piadosa contra la situación: Óscar se tapa su propio papelón, Walter no pierde nada (el repuesto está y el auto sale) y el dueño que lo mira se reconoce ("yo dije 'recién' mil veces"). Nadie queda humillado. Óscar queda humano, no deshonesto. Hugo cumplió, Maxi no tiene la culpa y la culpa la tienen el audio y la caja. Pasa el punto 4.

## Pregunta 8d: ¿un dueño de taller se lo manda a otro? ¿el remate pega?
**Sí.** "El repuesto estaba en el taller y nadie sabía" es universal en talleres y en cualquier negocio con proveedores. El remate es visual y se entiende sin sonido: Óscar sentado en la caja desde el martes, "Te lo dejé el martes.", la pausa, "Jefe… está sentado arriba." y el push-in a la etiqueta RADIADOR con el remito. "Recién, Walter. Recién." es un buen remate del remate. La parte 2 devuelve cada callback: "¿Quién lo pidió? / Yo. Dice acá.", "¡Llegó!" sin preguntar, la caja aplastada / "Me compré un banquito.", La Paloma. La solución se entiende: el pedido en la orden, el escaneo, el aviso solo y el atrasado en el panel. La parte 2 con el cierre ocupa el 50 % del total (52 % sin el cartel), justo en el límite.
Lo que más resta es lo largo. El montaje quedó solo con martes y jueves, así que la regla de tres se apoya en el lunes; aguanta.

## Qué sobra en el guion (para bajar de 58,6 a ~50-51 s)
Hay una condición: **la parte 2 con el cierre tiene que seguir siendo ≥ 50 %** (hoy es 29,24 / 58,57). Por eso hay que recortar de la parte 1 tanto o más que de la parte 2.
Parte 1 (13,5 s de P3 y 8,6 s de P1 son los tramos más largos), unos 3-3,5 s:
- **P3 13,30-16,66: "Hugo, el radiador de Walter. ¿Sale o no sale?"** (3,2 s de voz en un solo plano). Dejarlo en "Hugo, ¿y el radiador de Walter?" o sacar "¿Sale o no sale?": unos −1,2 s. Implica volver a generar o recortar la toma o10.
- **P3x 26,23-26,78: Maxi a cámara** antes del cartel. Que el stinger entre sobre "Recién.": −0,5 s.
- **P3s + P3k 21,69-23,64:** que el push-in a la tapa empiece mientras Óscar se para: −0,4 s. El push-in sigue legible ≥ 1,0 s.
- **P1g 6,64-8,61: "Mañana llega, Walter." + pulgar + se va.** Cortar sobre el pulgar: −0,6 s.
- La pausa antes de "Jefe…" de 1,0 a 0,8 s, que es el mínimo del plan: −0,2 s.
Parte 2 y cierre, unos 3-3,5 s:
- **Q4 "¡Óscar! Vine a las doce." / "Y sale a las doce."** (~3 s). Es lo que más sobra. El chip "Miércoles, 12:00." después del WhatsApp "sale mañana a las 12" ya cierra la promesa con hora sin palabras. Queda: Walter entra, recibe la llave y dice "¡A La Paloma!": −2,5 s.
- **Q2 "Óscar, el radiador." de Hugo:** Hugo apoya la caja con el golpe de cartón, sin la línea: −0,8 s.
- **Q4a 49,21-51,06, los dos autos:** que entre solo el de Graciela con el rótulo verde (el de Walter ya se fue en el corte): −0,6 s.
- No tocar: "¿Quién lo pidió? / Yo. Dice acá." (callback del dolor), el panel de Sergio (es la función "te enterás antes"; si hiciera falta, mudo con el rótulo) ni "¿y la caja? / Me compré un banquito." (la risa de la parte 2).
Con eso queda en **~51 s**, con la parte 2 más el cierre alrededor del 50-51 %.
