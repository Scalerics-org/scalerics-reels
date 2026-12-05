# parrilla-fin-de-ano · revisión de guion y datos · ronda 1 (05-12)

Revisado: `guion.txt`, `partes/guion-original.txt`, `plan.md`, `fuentes.md`, `descripcion.txt`, `portada.json` + `portada.png`,
`NOTAS-constructor.md`, `partes/voces.md` + `partes/rec/medidas.tsv` (STT de cada toma), "Hechos"/"En curso" de `ideas.md`, y el
MP4 final (`renders/parrilla-fin-de-ano-final.mp4`, 50,37 s) en cuadros cada 1 s + tiras en 5,9-8,0 s (P2), 13,5-18,3 s (P4),
36,5-38,5 s (Q3), 38,5-40,5 s (Q4) y 45,6-47,2 s (Q5c). Grep de "agente/bot/WhatsApp/medios de pago/rayas largas" en
compositions, gen.mjs, tres.js y descripcion.txt: nada. No se abrió Chrome.

## Veredicto
**Guion y datos: pasa en contenido, sin ALTAS. 3 MEDIAS** (una cuenta que no cierra en Q4, el "vendimos los 12" que no se
ve en Q4, y una portada que muestra la mesa llena en vez del vacío) más el largo de 50 s. El chiste se sigue entendiendo
tras los recortes: "Somos treinta. Después te confirmo." → "Entre veintiocho y vegetarianos." → contador que se frena en
18 → "¿Hacés precio?" / pausa / **"Muchos eran el lunes."** es un remate limpio, y un dueño de parrilla se lo manda a otro en
diciembre (es exactamente la cena de empresa que todos sufren). La parte 2 cierra con callbacks claros ("¿Cuántos son?" /
"Dieciocho. Tres vegetarianos.", "Somos dieciocho" / "Ya sé.", "Después te confirmo" / "Ya te llegó el link."). Nadie queda
mal parado (Leandro simpático, el chiste es contra la reserva de palabra sin seña).

**¿Restituir lo recortado?** No. "¡Somos de confianza!": sin ella "¿Y la seña?" queda sin respuesta, pero Raúl escribe el 30
igual y el rótulo rojo "Seña: no" (4,5-5,9 s) deja el dolor claro, también sin sonido. El bloque P5 ("Poné dieciocho."):
era buen remate del remate, pero el reel ya está en 50,4 s (sobre el ~45 s de CLAUDE.md) y la parte 1 termina fuerte en
"Muchos eran el lunes." + los dos rótulos de plata. Además el "cuarenta" de Q5 se sostiene solo: Leandro vuelve a inflar
el número y Raúl ya mandó el link. Restituir cualquiera de las dos bajaría la solución por debajo de la mitad.

## Lo que está bien (verificado en cuadros)
- Cuadro 0 (0,0 s): "PARRILLAS" gigante arriba en verde, chip "Lunes 7, 11:00.", Leandro y Raúl en el mostrador y la
  burbuja "Raúl, la cena de fin de año. Somos treinta." ya en pantalla. Rubro anterior en Hechos: inmobiliarias (no repite).
- Cuentas: 12 × $ 1.500 = $ 18.000 ✓ (20,0-21,6 s) · seña 20 % de 30 × $ 1.500 = $ 9.000 ✓ (27,2-29,6 s) · asado para 30 = 15 kg
  (0,5 kg/persona, con fuente en fuentes.md) ✓ (7,0-8,5 s) · 15 que comen asado × 0,5 = 7,5 kg → "sobraron 7,5 kg" ✓ ·
  2 grupos 8 + 6 = 14 ✓ (6,0-6,9 s) · tablet "Van 18 · No van 12 · Veg. 3" ✓ (32,0 s) · cocina "15 asado · 3 parrillada de
  verduras · Asado a pedir: 7,5 kg" ✓ · 18 + 8 + 4 = "30 lugares vendidos" ✓ (37,5 s).
- Fechas: 7/12/2026 lunes, 17 jueves, 18 viernes, 19 sábado ✓ (verificado). "Viernes 18, 12:00" + "Mañana 21:30" ✓.
  Pizarra coherente: "SÁB 19 / FIN DE AÑO / 30" → borrado → "18 / 3 VEG." en Q2b y Q5.
- Producto: automatización de reservas de grupo, dentro de lo que se vende; nunca "agente de IA" ni "bot". Cartel
  "Una reserva / con seña / más tarde…" sin "Scalerics" (21,7-24,4 s).
- GRUPOS: en la tarjeta (47,1 s →, recuadro verde), en la voz (17-a, STT "Comenta grupos y te mando…") y en la línea 1 de
  `descripcion.txt`. Línea de videollamada en `descripcion.txt` antes de los 6 hashtags. Línea chica final "Reservas de
  grupo con seña y confirmación de cada invitado · scalerics.com".
- Sin marcas: "Parrilla Raúl" inventado, credencial lisa, "Pagar seña" sin medios de pago, chats genéricos.
- Voseo correcto ("¿Hacés precio?", "Lleno, disculpá", "Reservá tu fecha", "Comentá"). "Confirma cada uno." es tercera
  persona (cada invitado confirma), correcto. Sin rayas largas. Ortografía de burbujas, chats, pizarra, rótulos, tablet y
  tarjeta: sin errores.
- Plata del dolor en el reel ($ 18.000 + 7,5 kg + 14 personas rechazadas) y solución con interfaz recreada (celular con
  seña, tablet de confirmaciones, panel "Grupos de diciembre"), parte 2 + cierre = 26,0 s (52 %).

## Defectos
1. **MEDIA** · 40,5-41,9 s (Q4b): el rótulo **"Asado comprado: para 18 ✓"** contradice el panel de 37 s, que dice "15 asado ·
   3 parrillada de verduras · Asado a pedir: 7,5 kg" (es decir, asado para 15). El que hizo la cuenta en la parte 1 ("Asado
   para 30: 15 kg" / "sobraron 7,5 kg") nota que no cierra. Sugerencia: callback directo al dolor, **"Asado: 7,5 kg · sobró
   0 ✓"** o "Asado justo: 7,5 kg ✓".
2. **MEDIA** · 38,5-40,5 s (Q4): la mesa larga se ve **llena de punta a punta, como una sola mesa de 30**; los 0,34/0,68 m
   entre los tramos no se distinguen y no se entiende que hay una mesa de 18 de Leandro y dos grupos más (8 y 4) que
   ocuparon los 12 lugares. Con el rótulo "18 cubiertos · 18 personas ✓" encima, la imagen parece decir 30 personas. Se
   pierde el payoff de "los lugares que no confirman, los volvés a vender". Sugerencia: separar los tramos de verdad (≥ 1 m,
   o manteles distintos) y/o cambiar el rótulo a **"Leandro: 18 ✓ · grupo de 8 ✓ · grupo de 4 ✓"** o "30 cubiertos · 30
   personas ✓" (callback del "30 cubiertos · 18 personas" rojo de 14 s).
3. **MEDIA** · portada (`portada.png`): el fondo muestra la mesa larga **llena** de comensales en primer plano; no se ven las
   12 sillas vacías, que son el dolor ("Reservaron 30. Vinieron 18."). La imagen contradice el texto. El plan pedía "12 sillas
   vacías con cubiertos en primer plano y la gente amontonada en la otra punta". Sugerencia: el fondo limpio desde la punta
   vacía (como el plano de P4 a 13,5-15 s, donde la mitad cercana está vacía con platos y los 18 al fondo) o el plano de las
   sillas vacías de P4c (17,6 s), con Raúl visible. Lo demás de la portada cumple: `grande` "¿Hacés precio?" (2 palabras,
   entre signos), `chica` de 4 palabras, `sello` PARRILLAS en verde, navy, todo entre y 285 y 1635.
4. **MEDIA** · largo: 50,37 s contra "hasta ~45 s" con diálogos (CLAUDE.md, El guion). Además los primeros 2,8 s de la parte 2
   (24,4-27,2 s) repiten el encuadre y el audio del cuadro 0 antes de que aparezca la interfaz: la solución en pantalla arranca
   en 27,2 s (≈ 46 % del reel). No restituir nada; si hay que recortar, Q1 puede entrar directo al celular a mitad de
   "Somos treinta" (~1 s) y P2/P4 pueden ceder medio segundo cada uno.
5. **MEDIA** · voz "Ya sé." (15-b, 40,5-41,9 s): el STT oye "siase" en las tres tomas y nadie la escuchó. Es el remate corto
   de la parte 2; está en burbuja, pero con sonido tiene que entenderse. Escucharla; si suena "siase", regenerar con una
   pausa ("Ya. Sé.") o "Ya lo sé.". Igual 17-a ("Comentá GRUPOS"): STT oye "Comenta" (no marca acento); escuchar que "grupos"
   se entienda (se oye bien según STT).
6. **BAJA** · 6,4-6,9 s (P2): el rótulo "Le dijo que no a 2 grupos (14 personas)" entra cuando solo se ve el primer pedido
   (8); el "¿Y para 6?" llega después. Que el rótulo entre con o después de "Lleno, disculpá" (~6,9 s).
7. **BAJA** · 41,9-47,1 s: el chip "Sábado, 0:40." es en rigor domingo de madrugada (fuentes.md lo justifica como habla del
   dueño). Aceptable; "Sábado, 0:40 (ya domingo)" no suma. Solo dejarlo anotado por si un comentario lo marca; alternativa
   "Sábado, 23:50." evita la discusión.
8. **BAJA** · 3,5-4,5 s → 4,5-5,9 s: sin "¡Somos de confianza!", "¿Y la seña?" queda sin respuesta y Raúl escribe el 30 igual;
   se entiende con "Seña: no", pero un gesto de Leandro (encoge hombros / abre los brazos sonriendo) en el plano de la pizarra
   daría la respuesta muda sin sumar tiempo.
9. **BAJA** · 47,1-50,37 s: el cierre dura 3,25 s (la vara de 8c dice 2,5-3 s).
10. **BAJA** · `descripcion.txt`: el hashtag `#findeaño` con ñ funciona en Instagram pero divide la búsqueda; considerar
    sumar `#findeano` o cambiarlo por `#cenadefindeaño`. Opcional.
