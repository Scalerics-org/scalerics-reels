# inmobiliaria-alquileres · revisión de guion y datos · ronda 1 (02-12)

Revisado solo por lectura (sin Chrome ni audio): guion.txt, ganchos.md, plan.md, fuentes.md, descripcion.txt,
portada.json, NOTAS-constructor.md, partes/*.txt, gen.mjs, assets/tres.js, y "Hechos" de ideas.md.

## Veredicto
**Pasa con correcciones menores. Ninguna ALTA de guion ni de datos.** 5 MEDIAS (dos son de una línea de código, una es
de oído para el revisor de sonido, una es decisión del coordinador, una es nota para "Hechos") y 9 BAJAS.

## Lo que está bien (verificado)
- Rubro en el cuadro 0: "INMOBILIARIAS" entero desde t = 0 + chip "Día 10, 9:00." (gen.mjs 146-162), con la burbuja
  "Silvana, ¿me depositaste?" desde el cuadro 0.
- Dolor con plata y horas del caso: "Depositado dos veces · $ 25.800 de más" y "46 alquileres · del 1 al 10 · 18 horas
  buscando quién pagó".
- Cuentas: 30.000 − 2.400 − 1.800 = 25.800 (liquidación, las dos transferencias, el rótulo y el renglón del remate
  coinciden). 46 − 41 = 5 sin pagar = 5 deudores = 5 recordatorios; 41 + 4 = 45; queda 1 para llamar; liquidaciones 45;
  18 → 0. 8 días hábiles del 1 al 10 (coincide con fuentes.md). Chip 9:20 y renglón "HOY · 9:21" coherentes.
- Nombres y unidades sin choques: 3B Agustina, 2A Flia. Sosa, 5C Bruno M., 1D Lucía P. (paga M. Rodríguez); deudores
  4A, 6B, 2C, 1B, 7A. El recordatorio va a Carla R. (no a Bruno, que ya figura pago). Referencias ALQ-xx-12 coherentes.
- Las 20 burbujas (tres.js 795-818) coinciden palabra por palabra con partes/01-20; el cartel con partes/13.
- Cierre: "Comentá / ALQUILER / y te mando cómo funciona para tu inmobiliaria" en pantalla (gen.mjs 257), en voz
  (partes/21) y en la línea 1 de descripcion.txt; línea de videollamada antes de los hashtags (6).
- Solución + cierre 23,33 s de 46,50 (50,2 %): cumple, justo. Se entiende qué compra (aviso con botón y referencia,
  panel, recordatorio, liquidación).
- Sin emojis, sin rayas largas (los "−" son signo menos), sin "bot/chatbot", sin marcas (extracto, chat y transferencia
  genéricos), nada legal, voseo correcto (Silvana trata de usted a don Alberto, coherente). Tildes revisadas: sin errores.
- Nadie queda mal parado; el callback es doble ("Esta." y "Una. Con nombre y todo.") y el rollito de pisapapeles.
- Portada: grande "¿Me depositaste?" (2 palabras, entre signos), chica "Día 10 del mes." (4), sello "INMOBILIARIAS".
- Rubro anterior en "Hechos": talleres (no repite rubro seguido). No repite remates de inmobiliaria-disponible ni
  inmobiliaria-visitas (otro gesto, otro dolor).

## Defectos

### MEDIA
1. **El orden de "Silenciar" rompe la lógica de la respuesta** (gen.mjs 42-44: `T.sil` y recién 0,12 s después
   `T.s1`; ~1,92 s y ~2,04 s). Silvana silencia y DESPUÉS dice "Ya le confirmo.": don Alberto no la oye, y sin sonido se
   lee cartel "Silenciado" + burbuja de respuesta, que es contradictorio. Además la llamada nunca se corta en pantalla:
   sigue "en llamada" hasta que pasa a la transferencia. Arreglo barato: primero la burbuja "Ya le confirmo." y el
   "Silenciado" al terminarla (antes de "Diego, ¿Agustina pagó?"), que es lo que en verdad quiere tapar.
2. **Palabras clave dudosas de oído** (NOTAS-constructor 51-54): el STT oye "Diego Agustín apagó" en 03, "comment
   alquiler" en 21 (la palabra del cierre) y "está" en 17. La palabra a comentar tiene que oírse limpia: que el revisor
   de sonido lo confirme escuchando; si no, regenerar solo esas frases.
3. **Promesa de mover plata** (gen.mjs 271 "Cobro y liquidación de alquileres, automáticos"; tres.js ~852 "Depositado
   hoy $ 25.800 ✓"; descripcion.txt línea 3 "su liquidación con el detalle y el depósito"). fuentes.md dice que no se
   promete conexión con el banco, pero "cobro automático" + "depositado" dentro de la liquidación se lee como que el
   sistema cobra y deposita solo. Decisión del coordinador: dejarlo, o bajar a "Avisos, cobros identificados y
   liquidaciones, automáticos" / en la descripción "con el detalle de lo depositado".
4. **Los celulares dicen "día 10" durante toda la parte 2** (tres.js 503, 506, 510 y 516: `pantHora(..., "9:00",
   "día 10")` para Silvana y Diego desde P2), mientras los chips dicen "Día 1", "Día 5" y "Día 9". Si la pantalla se
   llega a leer en Q2 (plano de la oficina) es una contradicción de fecha; que el director de arte lo mire. Arreglo:
   sacar el día de esa pantalla o atarlo al chip.
5. **Mecánica ya vista** (no es de 01-12/02-12, pero conviene anotarlo): aviso el día 1 con botón de pago +
   recordatorio + panel "X de N" es la de `pilates-cuota` (17-11) y `dist-quien-debe` (18-11, que ya lleva la nota "no
   publicar pegado"). Y el callback "¿Y cuál es la de Agustina?" / "Esta." tiene la misma forma que "¿Cuál pongo?" /
   "Hay uno solo." de `dist-cuanto-vendimos`, entregado hoy. Los remates no se repiten; alcanza con anotar en "Hechos"
   "no publicar pegado a dist-cuanto-vendimos ni a pilates-cuota / dist-quien-debe".

### BAJA
6. tres.js 470: la llamada ENTRANTE de don Alberto dice "Llamando…" (eso es una llamada saliente). En P5 y Q4b el
   celular está en primer plano: mejor "Llamada entrante".
7. tres.js ~843: "para Don Alberto · propietario": "don" va en minúscula en medio de la frase.
8. Q2 (27,06-32,05 s) no tiene chip de día: viene de "Día 1, 9:00." y el panel ya muestra 41 de 46 cobrados; recién
   después aparece "Día 5.". Puede leerse como que 41 pagaron el día 1 a las 9.
9. Extracto en papel contra extracto en el monitor: el papel tiene seis renglones "10/12" debajo del 09/12 (tres.js
   575) y el de P6 salta de "HOY · 9:21" a 09/12 (599); además "DE: M. RODRÍGUEZ" en el papel y "TRANSF. DE M.
   RODRÍGUEZ" en pantalla. Nadie lo va a cruzar, pero no es el mismo extracto.
10. Rótulo "El día 1, a cada inquilino, solo" (tres.js 824): sin verbo, cuesta leerlo de un vistazo. Sugerido: "El día
    1 le llega solo / a cada inquilino".
11. descripcion.txt línea 2 mezcla dos diálogos: en el reel es "¿Y cuál es la de ella?" / "Una." (la versión con
    "Agustina" se contesta "Esta.").
12. "INMOBILIARIAS" sale a ~1,5 s (gen.mjs 146, `sale = T.p1b − 0,05`): cumple "en el cuadro 0", pero dura poco;
    podría quedarse hasta el corte de P2 (3,0 s).
13. Duración 46,5 s (tope de CLAUDE.md con diálogos: ~45 s) y cierre de 3,6 s (pauta 2,5-3 s). En línea con los
    últimos entregados (45-47 s); queda anotado.
14. Documentación: guion.txt conserva los tiempos estimados y el "Hola, Bruno." del recordatorio (en pantalla es
    Carla); fuentes.md no tiene los créditos de los SFX (copiarlos de inmobiliaria-disponible).

## Preguntas de 8d
- **¿El remate pega?** Sí. "Devuélvame una. Con su nombre." / ding / "Entró una. Sin nombre." es circular, se entiende
  mudo y es contra la situación. "Una." funciona como remate chico.
- **¿Un dueño de inmobiliaria se lo mandaría a otro?** Sí: "¿me depositaste?" es la pregunta del rubro y las tres
  transferencias iguales sin nombre son reconocibles al instante.
- **¿El cierre se conecta?** Sí, sin salto genérico.
- **¿Se entiende sin sonido?** Sí, salvo el punto 1 (Silenciado + respuesta).
