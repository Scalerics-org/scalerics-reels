# dist-sidra · revisión de guion y datos · ronda 2

Revisor independiente (no lo construí). Sobre el render final `renders/dist-sidra-final.mp4` (51,88 s): cuadros cada 1 s,
tiras a 4 fps en los rótulos (10,75-12,25 · 16,25-18 · 24,5-26 · 32-33,75), P3, Q2, Q5i y el cartel, y cuadros sueltos
a 540 px (scratchpad rev-ds-guion-r2/). Leí guion.txt, fuentes.md, descripcion.txt, portada.json, NOTAS-constructor.md,
tiempos3d.js, los textos de ROTU/GL y de los celulares/panel en assets/tres.js y partes/20-ruben.txt.

## Comprobado en pantalla (bien)
- Cuadro 0: "DISTRIBUIDORAS" gigante + chip "1 de diciembre." sobre la escena en curso (Rubén al teléfono, recuadro de
  Súper Héctor, burbuja "Rubén, ¿me apartás un pallet de sidra?").
- Las tres promesas sin sonido: Héctor (burbujas + escribe HÉCTOR), Graciela/Nico en la partida ("Nico, ¿y la sidra de
  las fiestas?" / "Tuya, Graciela. Palabra.", pega GRACIELA), Marta muda ("Ahora es suya." + escribe MARTA). Chips 1/3/9.
- Cuentas: "1 pallet · 100 cajas" (1,03 s) · "Prometidas: 300 cajas / Hay: 100" (1,23 s) · "Ventas perdidas: 200 cajas /
  $ 180.000" (1,22 s) · celular "Faltan 200 · Reservado: 300 · Stock: 100" con las tres reservas de 100 · panel "38
  clientes · 1.240 cajas · Listos para entregar 38 de 38 · Sin sidra 0". Todo cierra y coincide con fuentes.md.
- Fechas: calendario de la oficina en "23" en Q4m y Q5; chip "23 de diciembre." en Q5; "Aviso de stock · 9/12";
  "Pedido enviado ✓ · 200 cajas · Para el 15"; "Entrega 23/12 · En camino ✓" coherente con "Listos para entregar".
- Cierre: tarjeta "Comentá RESERVA y te mando cómo funciona para tu distribuidora" 48,53-51,83 (3,3 s), en la voz
  (partes/20-ruben.txt) y en la 1.ª línea de descripcion.txt; línea de videollamada antes de los hashtags.
- Cartel "Un sistema de reservas más tarde…" sin Scalerics. Sin marcas reales (Súper Héctor, Rotisería Graciela, Cafetería
  Marta, Distribuidora Rubén inventadas), sin "bot", sin rayas largas, sin emojis. Voseo correcto ("apartás", "cargá",
  "prometés", "Comentá", "Mandame"); "ve lo que hay" ya es 3.ª persona ("el vendedor ve").
- Promesas realizables (reserva con nombre, disponible/reservado, a pedido con aviso, aviso de faltante, pedido al
  proveedor sin prometer fecha de llegada, etiqueta impresa, panel). El dueño queda bien parado: el problema es de la
  situación (tres promesas que nadie ve juntas), no de Rubén.
- Remates: pegan. "Tranquilo, jefe. Le queda un costado." (con 0,40 s de pausa + grúa) y "¿Te vendo?" sentado en cajas de
  otro proveedor; el callback "En el camión. ¿Te vendo pan dulce?" / "Mandame dos cajas." da vuelta el remate. Un dueño de
  distribuidora se lo manda a otro: sí.

## Defectos

1. **ALTA (de entrega) · portada.json / portada-src/ · la portada sigue sin hacer.** `t` 12,4 es de antes del recorte
   (hoy cae en P4, Rubén diciendo "Darío, cargá…"), `portada-src/` está vacía y no hay `portada.png`. Sin portada no se
   entrega. Fondo limpio recomendado: **Héctor sentado en las cajas grises del otro proveedor, ≈ 23,3 s (P5h, antes de la
   burbuja "¿Te vendo?" en 23,69)**: personaje llenando la mitad de arriba, la escena del dolor, sin texto si se renderiza
   con LIMPIO=1. Alternativa: plano general de P4 (≈ 12,0-13,7, Rubén con el mate y el cartón HÉCTOR). Textos de
   portada.json ("23 de diciembre." / "¿Y mi sidra?" / DISTRIBUIDORAS, verde #5ce611, velo 11,18,32) cumplen el punto 7.

2. **MEDIA · 20,18 y 42,91 · voz h2 (`partes/rec/11c-hector-pegado.wav`) · "¿y mi sidra?" sigue sin escucharse.** El
   empalme con el "sidra?" de h1 es una buena solución y el STT oye "sidra", pero es la frase de la portada y va dos veces;
   un "sida" sería el chiste del reel en los comentarios. Que alguien lo escuche (también el empalme en 0,98 s: que no se
   note el corte). Mismo pedido, de prioridad baja, para "Comentá" en r5 (48,61) y "la de Héctor" en r2 (12,08).

3. **MEDIA (decisión del coordinador) · todo el reel · parte 2 + cierre = 23,9 s de 51,83 (46,1 %), por debajo de "la
   mitad o más" (ANTES QUE TODO 3).** Mi opinión: **aceptable**. Si se cuenta el cartel, que ya presenta la solución
   ("Un sistema de reservas más tarde…"), queda 26,0 s = 50,2 %; y la parte 1 no tiene grasa: las pausas de los remates no
   se tocan y los rótulos ya están en el mínimo de 1,2 s. Si se quiere el 50 % estricto sin contar el cartel habría que
   sacar ~4 s de la parte 1, y eso rompe el chiste. Si igual se recorta algo, en este orden: (a) la órbita P3o de 1,85 a
   ~1,3 s (−0,5; el rótulo "1 pallet" se mantiene ≥ 1,0 s), (b) el aire después de "Héctor. Es tuyo." antes de P2 (0,32 →
   0,15 s), (c) la cola de P3 antes de la órbita (~0,2 s). Con eso se llega a ~47,5 %. Que quede anotado en Hechos.

4. **BAJA · 47,78-48,53 · Q5i · "Pan dulce × 2 cajas ✓ · Agregado al pedido" está ~0,4 s en pantalla** (el toque en
   47,98 y el corte a la tarjeta en 48,53). Es el remate visual de la parte 2; sin sonido no llega a leerse. Subir Q5i a
   ~1,1 s (T.c = T.q5i + 1,1) o adelantar el toque a T.q5i + 0,05. Suma 0,35 s; si el tope aprieta, sacarlo de la órbita
   (punto 3a).

5. **BAJA · 36,37-38,43 · Q3 · la tablet de Darío ("Reservar a pedido · Cafetería Marta · 100") no se lee** (sigue r1-16).
   La lista del celular de Q3i (Súper Héctor / Rotisería Graciela / Cafetería Marta · 100) lo cubre en parte; aceptable.

6. **BAJA · fuentes.md, "Números del caso" · dice que el pedido al proveedor "llega el 15"**; en pantalla quedó "Para el
   15" (correcto, r1-13). Alinear el texto de fuentes.md.

7. **BAJA · descripcion.txt l. 3 · "si lo prometido pasa lo que tenés"** → "si lo prometido supera lo que tenés".

8. **BAJA · Rubén no es el picante** (r1-14, sin cambios). Funciona: el picante es la situación y su remate final es
   "¿Te vendo pan dulce?". No bloquea.

9. **BAJA · publicación (r1-17) · el chiste se parece a dist-armado (Héctor sentado en mercadería ajena, "¿te vendo?",
   Darío).** No publicarlo pegado a dist-armado ni a dist-camion.

## Tabla de la ronda 1

| r1 | Gravedad r1 | Estado en r2 | Comprobación |
|---|---|---|---|
| 1 Números del rótulo de plata | ALTA | **Corregido** | 24,62-25,84: "Ventas perdidas: 200 cajas · $ 180.000"; guion.txt y fuentes.md iguales |
| 2 "¿y mi sidra?" → "sida" | ALTA | **Mitigado, sin escuchar** | Empalme 11c-hector-pegado; falta oído humano (punto 2) |
| 3 "Entregadas 38 de 38" | MEDIA-ALTA | **Corregido** | Panel "Listos para entregar 38 de 38" (41-46 s) |
| 4 Calendario en "1" el 23 | MEDIA-ALTA | **Corregido** | Hoja "23" visible en Q4m y Q5 |
| 5 "avisa el 9, no el 23" | MEDIA | **Corregido** | "Si prometés más de lo que hay, / te avisa a tiempo, no el 23" (38,53-40,13) |
| 6 Rótulos < 1 s | MEDIA | **Corregido** | uno 1,03 s · prom 1,23 s · plata 1,22 s |
| 7 h2/h3 pegados | MEDIA | **Corregido** | 0,45 s de silencio (h2 termina 21,63, h3 22,08) |
| 8 Q2 sin quién habla | MEDIA | **Corregido** | Nico en cuadro con la burbuja (33,45) y "Graciela pide 100 cajas" en la cabecera desde 34,25 (2,1 s) |
| 9 Solución < 50 % | MEDIA | **Sigue (46,1 %, antes 47 %)** | Aceptable a mi juicio (punto 3) |
| 10 r2 "la de Thor" | MEDIA | **Corregido** (retoma 07b; STT oye "Héctor") | Escucharlo igual, baja |
| 11 Portada | MEDIA-BAJA | **Sin hacer** | Punto 1 (sube a ALTA de entrega) |
| 12 "ve lo que hay" | BAJA | **Corregido** | "el vendedor ve lo que hay" |
| 13 "Llega el 15" | BAJA | **Corregido en pantalla** | "Para el 15"; falta fuentes.md (punto 6) |
| 14 Rubén no picante | BAJA | Sin cambios | Aceptable (punto 8) |
| 15 "Comenta reserva" | BAJA | Texto correcto, sin escuchar | Punto 2 |
| 16 Tablet ilegible | BAJA | Sin cambios | Punto 5 |
| 17 Parecido a dist-armado | BAJA | Nota de publicación | Punto 9 |
| 18 "Tres 'es tuyo'" | BAJA | **Corregido** | descripcion.txt: "Tres promesas." |

Veredicto de guion y datos: el contenido está listo; no hay errores de datos ni de cuentas. Bloquea solo la portada
(punto 1) y conviene escuchar "¿y mi sidra?" antes de publicar.
