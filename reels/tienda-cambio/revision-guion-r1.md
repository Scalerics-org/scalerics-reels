# tienda-cambio · revisión de guion y datos · ronda 1 (13-12)

Revisor independiente. Sin Chrome: se miró `renders/snap/p2a/h0.png`, `p2a/h24.png`, `p2b/h0.png`, `p2b/h24.png`,
`portada-src/fondo-limpio.png`, y el código que genera los textos (`gen.mjs`, `assets/tres.js`, `assets/tiempos3d.js`).
No se escuchó el audio (solo STT de `partes/rec/medidas.tsv` y una medición de tono/energía de `pa10.wav`).
El MP4 final no existía: los tiempos son los de `assets/tiempos3d.js` (DUR 47,93 s).

## Veredicto
El chiste funciona y los textos coinciden con el guion. Ningún defecto de datos graves, ninguna marca, nada prometido
fuera del producto. **No pasa todavía** por tres cosas: la palabra del cierre puede estar sonando "cambió" (1), el rótulo
del dolor de stock dura 0,53 s (2) y la solución queda en 48 % con las pantallas del celular demasiado rápidas (3, 4).

## Defectos

1. **45,5-45,9 s · `assets/voice/pa10.wav` · ALTA (a confirmar de oído).** La palabra del cierre. El STT oyó "comentá
   **cambió**" en las 7 tomas (`partes/rec/medidas.tsv`, 20-paola-a…g). El constructor lo atribuye a sesgo del STT, pero
   nadie lo escuchó. Medición propia de la toma elegida: "cam" 0,44-0,60 s (tono 291→262 Hz) y "bio" 0,62-0,78 s (tono
   302-314 Hz, misma energía y misma duración): la segunda sílaba sube de tono y no es más corta, que es lo que haría
   sonar "cambió". No es concluyente. **Corrección:** escucharla; si suena "cambió", regenerar solo esa frase (probar
   escribir "Comentá: cambio. Y te mando…" o "Comentá la palabra cambio", o pegar la palabra de una toma aislada) hasta
   que el STT de la frase entera diga "cambio".

2. **12,22-12,75 s · `assets/tres.js` función `tarjetas`, plano P3d · ALTA.** El rótulo "Volvieron 4 · en el stock:
   ninguna" entra en `T.pa3 + LEN.pa3 + 0.1` = 12,22 y el plano se corta en `T.p4` = 12,75: **0,53 s en pantalla** para
   dos líneas (el plan pide ≥ 1,2-1,3 s). Es el único texto que cuenta el dolor del stock; en mudo no se llega a leer.
   Además, en `renders/snap/p2a/h24.png` cuadro 24 (12,25 s) el rótulo pisa la cinta "DESPUÉS" (el constructor dice que
   lo bajó después de esa pasada: verificar en el render). **Corrección:** que entre con el plano (≈ 11,65 s, abajo,
   mientras la burbuja "Después." está arriba) para llegar a ≥ 1,1 s sin alargar la parte 1.

3. **Estructura · `gen.mjs` · MEDIA.** Solución + cierre = 22,91 s de 47,93 = **47,8 %** (53 % solo si se cuenta el
   cartel). La regla es "la mitad del reel o más". Y el total (47,9 s) pasa el techo de ~45 s para diálogos. **Sí, hay
   que recortar la parte 1**, ~1,9 s, sin tocar las tres pausas del remate:
   - 13,05-14,12 s: sacar "Vengo a cambiar esto." de Walter (`w1`). Apoya la caja y Paola dice directo "Walter. Esto no
     es de acá.". El gesto se entiende (Graciela ya dijo la misma frase) y el remate llega antes. −1,05 s.
   - 3,06-4,78 s: "¿Qué ticket? Es un regalo." → "Es un regalo." (el tercer recorte previsto en `plan.md`). Queda
     "Es un regalo." / "¿Y cuánto salió?" / "Es un regalo. No se pregunta.", que como repetición es más gracioso. −0,8 s.
   - Con eso: parte 1 + cartel ≈ 23,2 s contra 22,9 s (49,7 %). Sumando el punto 4 (+1,0-1,2 s en la parte 2) queda en
     ~51 % y ~47 s.

4. **27,05-29,74 s · inserto del celular de Graciela (Q1i) · MEDIA.** Cuatro pantallas en 2,7 s: lector 0,42 s, "Cambiá
   tu regalo" con los tres botones **0,55 s**, "Otro color" 0,92 s (Azul elegido solo 0,42 s), "Cambio confirmado ✓"
   0,80 s. Es la pantalla que muestra qué se compra y no se llega a leer; "quedan 3" tampoco. **Corrección:** usar el
   tiempo que se saca de la parte 1: "Cambiá tu regalo" ≥ 0,9 s, "Otro color" ≥ 1,1 s, "Cambio confirmado ✓" ≥ 1,1 s.

5. **29,24-30,24 s · rótulo "Elige el cambio desde su casa" · BAJA.** 1,0 s en total y salta de arriba (y 170, en Q1i)
   a abajo (y 1560, en Q1v) a los 29,74. Se arregla solo si se alarga "Cambio confirmado ✓" (punto 4); mantenerlo en un
   solo lugar.

6. **8,61-9,06 s · inserto de la planilla (P2b) · BAJA.** "DICIEMBRE · 214 ventas" está 0,45 s en pantalla: el 214 no
   se lee. **Corrección:** planilla ≥ 0,7 s, sacándole 0,25 s al plano del reloj (0,95 s).

7. **11,5-12,75 s · coherencia de la hora · BAJA.** "Volvieron 4" solo cierra con las 11:40 (100 min ÷ 25 = 4), pero
   el chip "11:40." entra recién en 12,77, después del rótulo, y el reloj de ese tramo está puesto en 11:20
   (`assets/tres.js:1172`, `tp >= T.p3 ? [11, 20]`; a 11:20 serían 3). Además Mica tiene en brazos la verde de Graciela
   (la primera de la fila) y la pila ya tiene otras 3. Nadie lo va a calcular, pero es barato de arreglar: chip
   "11:40." desde P3 (10,01 s) y reloj en 11:40 desde `T.p3`.

8. **8,11-8,61 s · `assets/tres.js:539` (CHATS) · BAJA.** "Gracias!!" (visible en el cuadro 8,25 s) y "ok!" sin signo
   de apertura. → "¡Gracias!" y "¡Ok!" (o "Dale").

9. **38,84-40,54 s · `assets/tres.js:649` (panel) · BAJA.** "Rodrigo · Lámpara → otro producto" en minúscula, y al lado
   "Saldo a favor" y el botón "Otro producto" con mayúscula. → "Otro producto".

10. **45,03-47,93 s · cierre · BAJA.** Cuatro bloques de texto en 2,9 s (chip "11:10.", rótulo "Cambios de hoy: 18 de
    18 ✓ / Sin anotar: 0", tarjeta "Comentá CAMBIO…", línea chica + scalerics.com). Se leen la palabra y la web; el
    resto compite. Sugerencia: sacar el chip "11:10." (el rótulo ya dice "hoy") o dejar el rótulo en una línea.

11. **0-1,96 s · `gen.mjs:140` · BAJA.** "TIENDAS ONLINE" a 98 px; la regla del primer cuadro pide 110-150 px (el plan
    decía 130). Es el tamaño del resto de la serie; si entra en dos líneas a 120-130 px sin tapar la fila, mejor.

12. **`fuentes.md:47` · MEDIA (documentación).** Dice que los SFX tienen "su origen anotado en su `fuentes.md`" de
    `tienda-carrito`, pero ese archivo no nombra ninguno de los que usa este reel: remite a `tienda-paysandu`, que
    remite a `tienda-tenes-stock` "y los reels que cita". **Corrección:** citar directo el `fuentes.md` que sí los
    lista (por ejemplo `reels/anotamelo/fuentes.md` para stinger, campanita, puerta-abre, tic-real, zumbido, pasos,
    calle y pizzicato; `tienda-tenes-stock` para rasgado; `contable-papeles` para k-pep y madera-golpe) o copiar acá
    la lista de los ~30 archivos que usa `gen.mjs` con autor, sitio y licencia.

13. **`fuentes.md:26` · BAJA.** Lista los chips "26 de diciembre, 10:00.", "11:40." y "10:30." y falta "11:10.".

14. **`portada.json` · pendiente, no evaluable.** Cumple el punto 7 en los textos (`grande` "¿Tenés el ticket?", 3
    palabras entre signos; `chica` "26 de diciembre."; `sello` "TIENDAS ONLINE"; navy, velo "11,18,32", verde;
    `fondo_limpio`). El fondo limpio tiene a Paola, Mica, Graciela y la fila llenando los dos tercios de arriba, sin
    textos del video. Falta generar `portada.png` y mirarla. Ojo: el cartel "CAMBIOS →" queda en y ≈ 1.200-1.380 del
    fondo, donde suele caer el texto `grande`: verificar que no asome detrás de las letras (subir `foco` o más velo).

15. **Voces sin escuchar · MEDIA.** Además del punto 1: en `g4` (25,24 s) el STT no oye "¡Mirá!" en la toma elegida
    (13-graciela-c) y la burbuja sí lo muestra; en `g1` (0,3 s) no oye "Pao," en ninguna toma; `mi1` lo oye "la noto".
    Confirmar de oído esas tres.

## Lo que se verificó y está bien
- **Burbujas contra `guion.txt`:** las 20 idénticas (`assets/tres.js` GL), con signos de apertura, tildes y voseo
  ("¿Tenés…?", "¡Mirá!", "Comentá", "Leé el código", "Llevá la verde", "Cambialo desde tu casa", "¿Cómo lo querés?").
  "Es un regalo. No se pregunta." es el mismo globo en P1 y Q2. Sin rayas largas ni emojis.
- **Números del caso, iguales en código, guion, plan y fuentes:** 214 ventas; 18 en la fila; 25 minutos (reloj 10:00 →
  10:25); Volvieron 4; R$ 189,90; PAO-3907 (tarjeta, lector, encabezado del celular, confirmación, tablet); "Azul ·
  quedan 3" → panel azul 3 → 2 y verde 4 → 5; estante con 3 azules (una pasa al mostrador con "RESERVADA") y 4 verdes;
  18 confirmados · Retirados: 1 · Sin anotar: 0; "Cambio hecho: 2 minutos" (10:30 → 10:32); 18 × 2 = 36 min → "18 de
  18 ✓" a las 11:10. Ningún precio en pesos. El 26-12-2026 es sábado.
- **Rubro en el cuadro 0:** "TIENDAS ONLINE" entero desde el cuadro 0, sobre la fila ya en curso.
- **Dolor con su costo:** en tiempo (18 × 25 min) y en stock sin anotar; no hay plata, que la regla admite ("plata,
  horas o clientes").
- **Cierre:** CAMBIO en pantalla (140 px, recuadro verde), en la voz (salvo el punto 1) y en la primera línea de
  `descripcion.txt`; la línea "Agendá una videollamada gratis en scalerics.com (link en el perfil)" está, y hay 6
  hashtags. Tarjeta de 2,9 s.
- **Producto:** nada fuera de `plan.md`. No aparecen "bot", "chatbot" ni "agente". El cartel dice "Una tienda online
  más tarde…", sin "Scalerics". "Sin código no hay cambio" (tablet, Q4) no estaba en el plan pero es coherente con lo
  que no se promete.
- **Marcas:** ninguna. Chat, lector y QR genéricos; la etiqueta en reales no tiene comercio; "el Chuy" es un lugar.
- **Tono:** nadie queda mal. Walter pregunta "¿Segura?", confiesa enseguida y se va de buen humor: se lee como pícaro
  simpático, no como estafador. Graciela tiene razón las dos veces. Sin agresividad ni burla al que mira.
- **Remate:** pega. La etiqueta "R$ 189,90" está 1,15 s antes de "Tiene el precio en reales." y "El Chuy me queda
  lejos." llega tras 0,42 s; se entiende en mudo. Una dueña de tienda se lo manda a otra (el 26 de diciembre y "el del
  Chuy" son reconocibles). El callback "¿El código, Walter?" / "Me voy al Chuy." cierra bien.
- **Parte 2 sin sonido:** se entiende (tarjeta "Ticket de cambio · Sin precio", flujo del celular, tablet "Vuelve /
  Sale", panel con los contadores, rótulos verdes), con la salvedad de los tiempos del punto 4.
- **Desvíos del plan:** ninguno rompe el chiste. "Después." fuera de cuadro con el avatar de Paola funciona; el cartel
  CAMBIOS pegado en la punta del mostrador se lee; la tablet fuera de cuadro en 42,7-43,3 s no afecta porque la burbuja
  "¿El código, Walter?" ya lo explica.
- **`fuentes.md`:** no hay afirmaciones de afuera; todos los archivos de sonido de `gen.mjs` existen en `assets/`.
