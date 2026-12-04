# dist-sidra · revisión de guion y datos · ronda 3

Revisor independiente (no lo construí). Sobre el render final `renders/dist-sidra-final.mp4` (52,10 s; DUR 51,97):
cuadros cada 0,5 s (hojas en scratchpad guion-dist-sidra-r3/h1-h4.png) y cuadros a 540 px en 0; 31,0; 32,8; 35,95;
39,1; 40,05; 41,8; 48,3; 50,8 (a.png, b.png). Leí guion.txt, descripcion.txt, portada.json, fuentes.md,
NOTAS-constructor.md (Ronda 2), tiempos3d.js y revision-guion-r1/r2.

## Comprobado (bien)
- Cuadro 0: "DISTRIBUIDORAS" gigante + "1 de diciembre." sobre la escena en curso (Rubén al teléfono, recuadro Súper
  Héctor, burbuja "Rubén, ¿me apartás un pallet de sidra?").
- Cuentas: 1 pallet = 100 cajas · Prometidas 300 / Hay 100 · Ventas perdidas 200 cajas = $ 180.000 (200 × $ 900,
  fuentes.md) · Q1 Stock 100 → Disponible 0 / Reservado Súper Héctor 100 · 23/12 · Q2 "Disponible 0 de 100" · Q3i
  Faltan 200 / Reservado 300 / Stock 100 / tres de 100 · Pedido enviado 200 cajas · Para el 15 · panel 38 clientes ·
  1.240 cajas · Listos para entregar 38 de 38 · Sin sidra 0. Cierra todo.
- Calendario "23" en Q4m y Q5 (r1-4 sigue bien). fuentes.md ya dice "Para el 15" (r2-6 ok). descripcion.txt l. 3 con
  "supera" (r2-7 ok).
- Cierre: tarjeta "Comentá RESERVA y te mando cómo funciona para tu distribuidora" + "Lo que prometés, reservado con
  nombre · scalerics.com"; en la voz (r5) y 1.ª línea de descripcion.txt; línea de videollamada antes de los hashtags.
  El callback ("Rubén, ¿y mi sidra?" → "En el camión. ¿Te vendo pan dulce?" → "Mandame dos cajas.") se conecta con la
  historia y da vuelta el remate.
- Cartel "Un sistema de reservas más tarde…" sin Scalerics. Sin marcas reales, logos ni colores ajenos; sin "bot",
  rayas largas ni emojis; voseo correcto; ortografía de burbujas, rótulos, celulares, panel y tarjeta sin errores.
- Q5i ahora 1,15 s (r2-4 ok): "Pan dulce × 2 cajas ✓ · Agregado al pedido" se lee.
- Remate: pega. Un dueño de distribuidora se lo manda a otro: sí.

## Defectos

1. **ALTA (de entrega) · portada · sigue sin hacer** (r2-1). No hay portada.png ni portada-src/; `t` 12,4 es de antes
   del recorte (hoy cae en P4, burbuja "Darío, cargá la de Héctor."). Cambiar: fondo limpio (LIMPIO=1) de P5h ≈ 23,1-23,4
   (Héctor grande con el celular frente a las cajas grises, antes de la burbuja "¿Te vendo?" de 23,64; cuadro f/047);
   alternativa P4 ≈ 12,1 (Rubén con el mate y el cartón HÉCTOR). Textos de portada.json ("23 de diciembre." / "¿Y mi
   sidra?" / DISTRIBUIDORAS, #5ce611, velo 11,18,32, fondo #0b1220) cumplen el punto 7; solo cambiar `t` y generar el
   fondo_limpio.

2. **MEDIA · 38,43-40,13 · Q3i · rótulo "Te avisa el 9, / no el 23" contradice a Q2** (regresión de r1-5: en r2 decía
   "te avisa a tiempo, no el 23"; la ronda 2 lo cambió). En Q2 (3 de diciembre, 35,8-36,4) el celular ya muestra "A pedido
   · Rotisería Graciela · Aviso a Rubén ✓" con Disponible 0 de 100: el sistema avisó el 3, no el 9. Un dueño atento lo ve
   ("¿y por qué esperó al 9 para pedir?"). Cambiar: "Te avisa a tiempo, / no el 23" (o "Te avisa al prometer, / no el
   23"). La cabecera "Aviso de stock · 9/12" del celular puede quedar (es el aviso del total de 200).

3. **MEDIA · duración · 51,97 s, solución (Q1-cierre) 24,09 s = 46,4 %** (sin cambios). Recortes concretos sin tocar
   las pausas de los remates ni la parte 2:
   a. Órbita P3o 9,49-11,64 (2,15 s) → 1,55 s: pausas de 0,3 s en cada cartón en vez de 0,5 (−0,6 s). El rótulo
      "1 pallet · 100 cajas" sigue ≥ 1,0 s.
   b. Rótulo de plata: que entre en la palmada (23,44) o al terminar h4 (24,42) en vez de 24,57, y el cartel arranque
      1,2 s después de que aparece (−0,4 s; P1 de 25,79 a ~25,4).
   c. Cola de P1: r1 termina 4,06, P2 en 4,26 → 4,14 (−0,1).
   d. Cierre: la tarjeta queda 3,3 s (48,67-51,97); r5 dura 3,09 s. Con atempo 1,06 en r5 queda ≈ 2,95 s y el cierre en
      ~3,0 s (−0,3).
   Con a+b+c+d: ≈ 50,6 s y la solución ≈ 47 % (23,8/50,6). Para llegar al 50 % habría que sacar una línea de la parte 1;
   la única prescindible es "De Graciela." de Nico (n2, 15,68-16,50): la grúa con "Prometidas: 300 / Hay: 100" ya cuenta
   las tres promesas (−0,8 s → 49,8 s, 48 %). No lo recomiendo: rompe el "tres dueños del mismo pallet". Mi opinión:
   aplicar a-d y aceptar ~47 %, anotado en Hechos.

4. **MEDIA (escuchar, no se puede verificar por STT) · 20,24 y 42,76 · h2 "Rubén, ¿y mi sidra?"** (r1-2/r2-2): sigue sin
   oído humano. Es la frase de la portada y va dos veces; un "sida" se lleva los comentarios. También "Comentá" de r5
   (48,75) y "la de Héctor" de r2 (12,14), prioridad baja.

## BAJA (una línea cada una)
5. 41,0-42,68 · Q4m · el reloj de pared sobre el panel marca ~10:20 y el chip de Q4 dice "23 de diciembre, 7:00." → poner las agujas en 7:00 o sacar la hora del chip.
6. 39,5-40,13 · Q3i · el botón final "A tiempo para el 23" promete la llegada del proveedor (fuentes.md: no se promete) → "Pedido para el 15" ya alcanza; cambiar a "Cubierto: 300 de 300" o sacarlo.
7. 47,5-48,67 · Q5i · "Sidra × 100" puede leerse como 100 botellas → "Sidra · 100 cajas".
8. 47,5-48,67 · Q5i · el pan dulce se "agrega al pedido" que ya está "En el camión" en la vereda de Héctor; se entiende como chiste, pero "Sale hoy · En el camión ✓" debajo lo vuelve raro → "Pan dulce × 2 cajas ✓ · Va en el camión".
9. 36,37-38,43 · Q3 · la tablet de Darío sigue ilegible (r1-16); lo cubre la lista de Q3i.
10. Rubén no es el picante (r1-14); funciona, no bloquea.
11. Publicación: no pegarlo a dist-armado ni a dist-camion (Héctor + Darío + "¿te vendo?").

## Tabla de rondas anteriores
| Punto | Estado r3 |
|---|---|
| r2-1 portada | **Sigue** (punto 1) |
| r2-2 "¿y mi sidra?" sin escuchar | **Sigue** (punto 4) |
| r2-3 solución 46 % | **Sigue** 46,4 % (punto 3, con recortes) |
| r2-4 Q5i 0,4 s | **Corregido** (1,15 s) |
| r2-5 tablet | Sin cambios (9) |
| r2-6 fuentes "llega el 15" | **Corregido** |
| r2-7 "pasa lo que tenés" | **Corregido** |
| r2-8 Rubén picante | Sin cambios (10) |
| r2-9 parecido a dist-armado | Nota (11) |
| r1-5 "avisa el 9" | **Regresó** en la ronda 2 (punto 2) |

Veredicto: datos y cuentas correctos; el chiste y el cierre funcionan. Bloquea la entrega la portada (1); corregir el
rótulo de Q3i (2) es un cambio de texto; recortes de duración (3) a criterio del coordinador; escuchar h2 antes de publicar.
