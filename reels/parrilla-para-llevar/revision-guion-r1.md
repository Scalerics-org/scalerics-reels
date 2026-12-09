# parrilla-para-llevar · revisión de GUION Y DATOS · ronda 1 (revisor independiente)

Base: CLAUDE.md, plan.md, guion.txt, NOTAS-constructor.md, fuentes.md, descripcion.txt, portada.json/png, gen.mjs, assets/tres.js, hojas renders/snap/p3 (cada 0,5 s desde 0,25).

**Veredicto.** El chiste funciona: "¿A nombre de quién?" / "Martínez." / "¿También Martínez?" / "Preguntale el segundo apellido." / "Descolgalo." / tres manos / "Yo soy Pérez. Pero ya me da igual." / "Se lo llevó Pérez." se entiende sin sonido (globos grandes, "Ana Martínez · llamada" en el encabezado). Un dueño de parrilla se lo manda a otro. Los cuatro recortes no rompen el chiste: el pedido está escrito en la servilleta del push-in (1,25-1,75 s) y "MARTÍ…" alcanza para la segunda llamada. Lo único que pierde peso es el payoff "nada se seca" (ver 3). Lo que está bien: PARRILLAS y el chip en el cuadro 0 sobre la escena en curso. Las cuentas cierran: 2×800+300 = 1.900, 46×1.900 = 87.400, 14×1.900 = 26.600. En el KDS, "Tres Martínez" (Jorge, Luis, Ana) coincide con la pantalla, y el 12:45 da 4 asado (Rosa 2 + Martín 2), coherente con "cuatro de asado". "Comentá LLEVAR" sale en voz, en la tarjeta y en la primera línea de descripcion.txt, y la línea de videollamada está. No aparecen "bot", marcas, emojis ni rayas largas. Voseo bien. fuentes.md es honesto: todos los números son del caso.

## Defectos

1. **MEDIA · lógica temporal del panel (Q5, ~36,5-38,3 s; tres.js:896-901, gen.mjs:166-169).** El panel aparece entre "Domingo, 13:00." y "Domingo, 13:10.". Muestra "Pedidos del día 46 · $ 87.400" y "De 12:50 a 13:30: 14 pedidos", o sea una franja que todavía no terminó. También muestra "Llamadas 1" ANTES de que Ana llame (Q6, 13:10). **Corrección:** mover Q5 después de Q6 (justo antes del cierre) con su chip "Domingo, 16:00." (o "Domingo, cierre."). Así "Llamadas: 1" ya es la de Ana y los totales son del día terminado. Si no se reordena, cambiar a "Hasta ahora" y sacar la caja "Llamadas".

2. **MEDIA · chip incoherente en P2 (~7,5-9,0 s; gen.mjs:164).** El chip sigue en "Domingo, 12:30." mientras en pantalla están el rótulo "Teléfono descolgado: 12:50 a 13:30" y el celular de Ana con "ocupado" de 12:52 a 13:22. **Corrección:** cortar s01-chip en T.p2 y en P2 poner sin chip o un chip "Domingo, 12:50.".

3. **MEDIA · el "se seca" quedó sin setup (Q3 ~29,8-32,3 s, rotQ3 "Cocina por hora de retiro: nada se seca").** El constructor recortó el rótulo de la parte 1 "Listo a las 12:55: se seca", y en las hojas no se ve asado reseco en P3. El payoff responde a algo que el que mira nunca vio. **Corrección:** devolver en P3 o P4 un rótulo corto sobre la parrilla, "Listo desde 12:55", aunque sea 0,8 s. Si no entra, cambiar el rótulo de Q3 a "Sale justo para la hora de retiro".

4. **MEDIA-BAJA · fin del descolgado contra la escena (P2/P3/P4).** El rótulo dice "12:50 a 13:30", pero Raúl cuelga el tubo enseguida después de la escena de las 13:20. Con eso, "40 min" de fila a las 13:20 implica que esperan desde las 12:40. **Corrección (la más simple):** el chip de P3 a "Domingo, 13:30." (y la `chica` de la portada igual). Así cuelga a las 13:30, la fila de 40 min arranca a las 12:50 con el descolgado y el último "ocupado" (13:22) queda antes.

5. **MEDIA · portada (portada.json / portada.png).** El fondo de 10,75 s son cabezas en primer plano cortadas: Pérez con la cara tapada por la gorra y una cabeza marrón enorme a la derecha que no se entiende. No aparece la bandeja MARTÍNEZ. Además, "¿Y mi pedido?" no es lo que pasa en esa imagen (lo dice Ana por teléfono, no la fila). También se parece mucho a la portada de parrilla-comanda ("¿Y lo nuestro?", sello PARRILLAS), y quedarían dos portadas casi iguales en el feed. **Corrección:** `grande` "¿Martínez?" (lo que pasa en la imagen: tres manos levantadas), con un fondo_limpio donde se vean la bandeja MARTÍNEZ en alto y las tres manos con las caras enteras. Alternativa: Raúl con el tubo en la oreja y `grande` "¿Y mi pedido?". La `chica` va acorde al punto 4.

6. **MEDIA-BAJA · peso de la solución y duración.** Parte 2 + cierre = 23,0 s de 45,97 s (50,05 %). Sin el cierre, la solución pura son ~19,5 s (42 %). Además 46 s pasa el techo de "~45 s" con personajes. **Corrección:** recortar ~1 s de la parte 1 (p. ej. P4b o el respiro antes de los rótulos de la plata) o del cartel, para que la solución sin cierre quede más cerca del 45-50 % y el total ≤ 45 s.

7. **BAJA · cronología de Q2 (~27,5 s).** El KDS de las 12:30 ya muestra "13:00 Carlos Pérez pagado ✓" y después vemos a Pérez haciendo el pedido. Se lee como algo que ya pasó, pero sin marca. **Corrección:** chip en Q2 "Domingo, 11:40." (o "Más temprano.").

8. **BAJA · repetición con parrilla-comanda (03-12).** Repite el mismo gag de reflejo en la parte 2 ("¿Segundo apellido?" por costumbre, como "Costumbre." de comanda) y la misma "pantalla de la parrilla" con pedidos. Es el 5.º reel de parrillas y el 3.º con Raúl+Fabián en seis días (comanda 03-12, fin-de-ano 05-12). No es defecto del guion, pero conviene que el próximo reel no sea de restaurantes y, si se puede, mostrar la pantalla de Q1 un poco distinta de la de comanda (vertical u ordenada por franja).

9. **BAJA · segunda llamada muda sin sonido (~2,0-2,3 s).** En las hojas no se ve el rótulo "riiing" en la segunda llamada (sí aparece en 5,75 s). Sin sonido, "¿También Martínez?" llega sin ver que entró otra llamada. **Corrección:** el mismo rótulo "riiing" en T.ring1 (0,3 s).

10. **BAJA · "Listo ✓ aviso" (tres.js:831).** El chip se lee cortado o raro. **Corrección:** "Listo ✓ · avisado" o "Avisado ✓".

11. **BAJA · rótulo de la plata chico (~19,3-20,6 s; tres.js:953-954).** "Pedido de Ana: otra vez a la parrilla" va a 42 px y "40 min descolgado:" a 46 px, con lo que en el celular apenas se lee. Es el único momento en que el dolor se pone en plata. **Corrección:** 48-50 px mínimo, o partir en dos líneas ("Pedido de Ana:" / "otra vez a la parrilla").

12. **BAJA · tiempos de cocina (Q3).** Raúl tira el asado a las 12:40 para retirar a las 12:45: cinco minutos es poco para una tira. **Corrección:** chip Q3 "Domingo, 12:30." (sacar el 12:30 de Q1 y dejar Q1 en "Domingo, 12:15.") o mantenerlo si se prefiere no tocar. Detalle de rubro que un parrillero puede notar.

13. **BAJA · Pérez y Fabián en la parte 1.** Pérez se lleva a sabiendas un pedido ajeno y Fabián se lo da. Queda gracioso y la culpa es de la situación (40 min de fila), no del cliente. No hay humillación. Se puede dejar así; en la parte 2 Pérez queda bien parado ("¿La mía, mía?").

Sin defectos de ortografía ni tildes en los textos visibles revisados (globos, rótulos, KDS, celulares, panel, tarjeta, cartel "Unos pedidos online más tarde…", s00 "PARRILLAS" / "Domingo, 12:30.").
