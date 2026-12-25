# tienda-reyes · revisión de guion y datos · ronda 1
Sobre renders/tienda-reyes-final.mp4 (53,0 s) y portada.png. Cuadros en /tmp/qa-tienda-reyes-guion/ (hojas h01-h06 cada 0,5 s, con el segundo escrito).
Aviso: por error abrí NOTAS-constructor.md antes de leer REV.md. Los defectos salen de mirar el MP4, pero la lectura no fue del todo a ciegas.

**Veredicto: 0 ALTA · 4 MEDIA · 4 BAJA.** El guion funciona; los cambios son de texto y de décimas, sin voces nuevas.

## MEDIA
1. **0-11 s y 25,7-27,4 s · falta la fecha, y hay dos "18:00" que chocan** (h01, h04). En la parte 1 nunca se lee qué día es: el primer día escrito es "Jueves 31" (12,0). En la parte 2 el chip dice "Oriente, 18:00." y 1 s después la ficha dice "compralo hasta hoy, 18:00": parece que ya venció. Tampoco se ve que se volvió al 30 hasta 37,0 s.
   Cambio: P1b "Casa Pao, 12:00." → "Miércoles 30, 12:00."; en Q1 "Oriente, 18:00." → "Otra vez miércoles 30." (o "Miércoles 30.").
2. **9,7-11,1 s · la plata no dice qué es** (h02, 10,0). "41 preguntaron / 12 no esperaron / $ 22.680" en 1,4 s, con el 41 repetido en el contador de arriba y sin haber visto el precio ($ 1.890 aparece recién a los 27,5). No se lee como venta perdida.
   Cambio: "12 no esperaron" / "$ 22.680" / "que no vendiste". Mismo largo, sin el 41 repetido.
3. **17,45-17,63 s · la flecha del almanaque no se llega a leer** (flecha.png). El círculo del 11 se completa unas dos décimas antes del corte, y en el plano siguiente el 11 queda cortado por el borde izquierdo ("1"). Sin sonido, es lo que explica "correr".
   Cambio: dibujar la flecha 0,3 s antes o sostener el plano 0,3-0,4 s más, y correr la cámara de P4b para que el 11 entre entero.
4. **8,6-11,1 s · el cuaderno contradice la ficha** (cuad.png). Tacuarembó dice "8", sin signo de pregunta, y en la parte 2 ese mismo miércoles 30 llega antes de Reyes. Lavalleja, Paysandú y Treinta y Tres dicen 5 y por fuentes.md son 4. Los que llevan "¿?" están bien: son dudas de Paola.
   Cambio: Tacuarembó "¿6?" tachado → "4"; los otros tres → "4".

## BAJA
5. **12,0-13,4 s:** "el 7." va en recuadro verde, el color de lo resuelto, y es la mala noticia (en el cuaderno está en rojo). Pasarlo a rojo apagado.
6. **36,5 s:** "Listo para retirar" + "martes 5" es ambiguo, y no se ve que Artigas quede pago. Mejor "Pagado" / "Retirás el martes 5".
7. **Duración 53,0 s,** 1 s sobre el tope del plan. Si se suma tiempo en el punto 3, sacarlo de Q1i (28,5-30,2, ficha quieta) o de "Ya lo leyeron".
8. **Vence:** todo pasa el 30/12 y la palabra es REYES. Conviene que salga antes del miércoles 30; después del 6 pierde sentido.

## Verificado, bien
- Calendario: mié 30/12, jue 31, lun 4, mar 5, mié 6, jue 7, lun 11; almanaque de enero 2027 correcto en lo visible.
- 12 × 1.890 = 22.680. Rivera: mié 30 → mar 5, jue 31 → jue 7. Artigas: jue 7. Salto lun 4, Canelones jue 31. La lista tiene 19 nombres, 18 con tilde y Artigas en rojo.
- Oriente 18:00 = Uruguay 12:00 (UTC+3 / UTC-3). La compra (12:00) y el panel (12:10) entran antes del corte de las 18:00. 27 pedidos admite los 18 de los Reyes.
- "Ese no se corre": fuentes.md lo apoya en la Ley 16.805, que exceptúa al 6 de enero (no volví a abrir los enlaces).
- Producto: no promete de más. "Fecha estimada con los días de reparto de la tienda" está en pantalla (chico) y la descripción aclara que los días los carga el comercio.
- Ilusión de Reyes: nada sugiere que los regalos los compre otro. Baltasar: mismo rango, tiene el remate y resuelve Artigas; trato respetuoso.
- Sin marcas reales, sin rayas largas, voseo y ortografía bien.
- descripcion.txt: palabra en la primera línea, videollamada, 6 hashtags. portada.json: chica 2 palabras, grande 3, sello del rubro, verde y navy, personajes arriba. Cumplen.

## Preguntas clave
- **¿"Esto es mío" antes de los 2 s?** Sí: "TIENDAS ONLINE" + "¿Llega para Reyes?" en el cuadro 0.
- **¿Se lo manda a otro?** Sí: "¿no lo pueden correr, como los feriados?" es el chiste para mandar.
- **¿Pegan y se leen?** "A los 19", "Ese no se corre" + el camello, "Melchor." y "Ese es mío." se leen y tienen su pausa. El único flojo en mudo es el almanaque (punto 3).
- **¿Cierra?** Sí: Paola, el camello en la puerta y la palabra REYES salen de la historia.
- No escuché las voces. En medidas.tsv las dos tomas de "Te averiguo." se oyeron "averiguo"; la burbuja lo cubre.
