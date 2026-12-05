# inmobiliaria-busqueda · revisión de guion y datos · ronda 1

Revisor independiente (guion y datos). Material: guion.txt, plan.md, fuentes.md, descripcion.txt, portada.json,
portada.png, NOTAS-constructor.md y el render `renders/inmobiliaria-busqueda-final.mp4` (51,17 s), con cuadros cada 1 s
y cuadros sueltos en 5,9 · 7,7 · 22,9 · 25,8 · 37,95 · 38,2 · 43,7 · 46,3 s
(`/tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-inmo-guion-r1/`).

## Veredicto
Guion sólido y del rubro: "¿Me avisás?" / "Te aviso." es la promesa que toda inmobiliaria hace diez veces por día, y la
vuelta ("Ese. Me avisó otra inmobiliaria." con su propia ficha) más el post-it "¡AVISAR!" con pelusa pegan. Sí, un dueño
de inmobiliaria se lo manda a otro. Datos: todo es del caso y está en fuentes.md, coherente (4 + 59 = 63, $ 38.000 ≤
$ 40.000, 10:01 → 10:02, martes 18:00 → jueves). Sin marcas, portales ni logos. **Lo que lo frena: 51,2 s (tope ~45) y
que el remate repite la forma del de `inmobiliaria-disponible`.** Ningún defecto de datos ni de tono.

## Lo que cumple
- Cuadro 0: "INMOBILIARIAS" gigante + chip "Octubre." + la burbuja "Dos dormitorios en Pocitos. Que acepte perro. ¿Me
  avisás?" sobre la escena en curso (Agustina con el cachorro, Silvana con la birome). Dolor antes de 2 s: sí.
- Dolor con plata: "Lo tienen 3 inmobiliarias · cobra la que lo alquila" (10,6 s) prepara, y "Comisión de este alquiler:
  $ 38.000 · para otra inmobiliaria" (19,2 s) cobra. Ambos están en fuentes.md como "del caso".
- Lógica: se entiende que es el MISMO apartamento (push-in a la ficha POCITOS · 2 dorm. · acepta mascotas con "Ese." a
  los 17 s, y el rótulo de comisión "de este alquiler"). Se entiende que la comisión se fue.
- Solución: 25,6 s de 51,2 (50,1 %), sin contar el cartel. Se entiende qué se compra: búsqueda cargada con campos y
  tildes (26-29 s), "Coincide con 4 búsquedas de 63", "Aviso enviado" en cascada, "No coinciden: 59 · no se les manda
  nada" (31-35 s), el aviso con fotos y "Quiero visitarla" → "Visita agendada · Martes 18:00 con Diego" (36,7-38,4 s),
  ALQUILADO + "Comisión $ 38.000 ✓" (45,6-47,8 s). No se lo llama agente de IA. Bien.
- Callbacks: "¿Me avisás?" → "Cargada. Cuando entre, te llega."; mismo audio de don Alberto → "Cuatro lo buscaban. Ya
  les llegó."; "Me avisó otra inmobiliaria." → "Me avisaste vos." en el mismo lugar; el último post-it sirve para
  ALQUILADO. Cierre conectado, nada random.
- Cierre: "Comentá / AVISAME / y te mando cómo funciona para tu inmobiliaria" en pantalla (47,8-51,2 s), en la voz de
  Silvana (s7: "Comentá: AVISAME. Y te mando…") y en la primera línea de descripcion.txt; línea de videollamada presente
  antes de los hashtags. "AVISAME" sin tilde es correcto (llana terminada en vocal).
- Nadie mal parado: Agustina inocente y contenta, Silvana anotó con "¡AVISAR!" subrayado, la otra inmobiliaria no se
  nombra ni se muestra, don Alberto hace lo normal. El chiste es contra el post-it.
- Voseo correcto, sin rayas largas, ortografía y tildes bien en burbujas y rótulos que vi (avisás, Conseguí, Dónde, mascotas,
  búsquedas, Méndez, Martín).

## Defectos

| # | Segundo | Defecto | Gravedad |
|---|---|---|---|
| 1 | todo | **Dura 51,2 s; el tope con diálogos es ~45 s.** Sobran ~6 s (ver "Qué recortar"). | Alta |
| 2 | 12,8-19,2 y 40,1-45,6 | **El remate repite la forma del de `inmobiliaria-disponible`:** la misma Agustina vuelve feliz y la inmobiliaria se entera de que ya consiguió en otro lado ("¡Qué bueno! Yo ya no." → "¡Silvana! ¡Conseguí!… Me avisó otra inmobiliaria."), y la parte 2 cierra con el mismo espejo ("¡Qué bueno! Yo también." → "Me avisaste vos."). La mecánica es distinta (memoria, no respuesta) y el post-it lo salva, pero el seguidor de la serie ve el mismo chiste. Mínimo: sacar el "¡Qué bueno!" de Silvana (14,9 s; es la frase textual de disponible): "¿Ah, sí? ¿Dónde?" o directamente "¿Dónde?". | Media |
| 3 | 28,8 | "Cargada." (Silvana) repite la palabra-remate de Diego en `inmobiliaria-visitas` ("Cargada."). Menor; si se toca la línea, "Anotada en el sistema. Cuando entre, te llega." o "Listo. Cuando entre, te llega." | Baja |
| 4 | 43,4-44,4 | En Q4 el "Ese." se dice con Agustina de espaldas y la ficha chica al fondo (~10 % del ancho) sin el dedo visible: el espejo de P5 (push-in grande a la ficha) se pierde. Como está, "Me avisaste vos." igual se entiende, pero la vuelta pegaría más con el mismo push-in o el mismo encuadre que a los 17 s. | Baja |
| 5 | 36,7-38,4 | Chat del aviso: "$ 38.000acepta mascotas" pegado y la tilde verde encima de "mascotas". Además el chat copia el patrón de la app de mensajería (burbuja de respuesta verde clarito, campo "Mensaje", botón redondo verde de enviar); el verde es el de marca, no el de la app, así que no es infracción, pero conviene que la burbuja "Martes 18:00 con Diego." sea crema o blanca. | Baja (texto pegado: media para arte) |
| 6 | 31,1-34,9 | "Aviso enviado✓": la tilde va pegada a la palabra (falta espacio). | Baja |
| 7 | 17,0 | El "Ese." de P5 aparece como cartel sin cola debajo de la ficha: puede leerse como etiqueta de la ficha y no como lo que dice Agustina. Una cola hacia el borde izquierdo (donde está ella) lo resuelve. | Baja |
| 8 | 0-6 | El monitor de Silvana muestra "Correo · bandeja de entrada · 214": no estorba, pero un número de mails sin leer suma un segundo dolor (el de no contestar, que este reel evita). Mejor una pantalla neutra o borrosa. | Baja |
| 9 | portada | `chica` "Dos dormitorios, con perro." ocupa 3 líneas gigantes y compite con `grande`; además no es contexto (punto 7: "Octubre.", "Lunes, 8 de la mañana.") sino parte del pedido, y tapa al cachorro y la mitad de la cara de Agustina (que está de espaldas/perfil). Sugerencia: `chica` "Octubre, en la oficina." o "Lo dicen diez veces por día." (2-4 palabras: "Diez veces por día."), y el cachorro y las dos caras arriba del texto. Sello, verde, navy, velo y `grande` "¿Me avisás?" bien; todo dentro de 285-1635. | Media |

## Qué recortar para llegar a ~45 s (sin bajar del 50 % de solución)
Parte 1 (23,3 s → ~19,5 s):
1. **P3, don Alberto: sacar "Dos dormitorios, acepta perro."** (≈ 8,4-10,6 s). La ficha que pega Diego ya lo dice
   en grande; queda "Silvana, te dejo el de Pocitos." / "¡Divino!". Ahorra ~1,8-2 s. Es el mismo recorte que ya se usa en
   la parte 2 (al1c).
2. **P1, Silvana: "Te anoto. Apenas entre algo, te aviso." → "Te anoto. Te aviso."** (o solo "Te aviso."). Ahorra
   ~0,8-1 s y deja la promesa más seca, que es lo que se da vuelta.
3. **P4, la entrada por la puerta** (12,8-14,9 s): acortar el plano general de la puerta a ~0,9 s. Ahorra ~0,8 s.
No tocar: la pausita antes de "Ese.", la sonrisa congelada (19,2-20,0) ni el inserto del post-it con pelusa.

Parte 2 (25,6 s → ~22,5 s):
4. **Q3b "¡Nos avisaron!"** (38,4-40,1 s): sacarlo o dejarlo como burbuja muda de 0,6 s sobre el final del inserto del
   chat. El chat ya mostró que le llegó; ahorra ~1,1-1,7 s.
5. **Q4: arrancar en "¿El de Pocitos?"** sin repetir la entrada "¡Silvana! ¡Conseguí!" (40,1-42,2 s), o dejar solo el
   ruido de la campanita y la burbuja "¡Conseguí!" encima de un plano de 0,8 s. Ahorra ~1,3-2 s. (Además alivia el
   defecto 2: menos espejo literal de disponible.)
Total: ~6-7 s → ~44-45 s, con la solución en ~22 de ~44 s (≥ 50 %). Q2i (panel de coincidencias, 3,8 s) no se recorta:
es lo que se compra.
