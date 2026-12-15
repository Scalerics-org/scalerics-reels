# gym-que-me-toca · revisión de guion y datos · ronda 2 (15-12)

Revisor independiente; no se arregló nada. Sin Chrome. Se miró `renders/gym-que-me-toca-final.mp4` (45,00 s) con
cuadros cada 0,5 s (hojas de 6x4) y cuadros sueltos a resolución completa (0; 10,9; 11,3; 11,7; 13,0; 14,0; 20,5; 36,6;
38,0; 44,9), `portada.png`, `guion.txt`, `partes/*.txt`, `descripcion.txt`, `portada.json`, `fuentes.md`,
`NOTAS-constructor.md` y `ideas.md`. No se escuchó el audio.

## Veredicto
**Pasa en guion y datos: ningún defecto de gravedad alta ni media nuevo.** Los 14 puntos de la ronda 1 que eran de
texto o datos están corregidos (detalle abajo). Queda 1 pendiente que no se puede cerrar sin escuchar (la voz de
"Comentá") y 5 de gravedad baja, ninguno bloquea la entrega.

¿Un dueño se lo manda a otro? Sí: la caja de zapatos con fichas, "¿Y cuántas van?" / pausa / "…Treinta y cinco." y
"Esa la sé de memoria." con la sentadilla a la par son reconocibles para cualquiera que tenga una sala. ¿El remate
pega? Sí, y el callback de la parte 2 ("¿Cuántas van?" / "Cuatro." en el mismo plano, "Esa no la sé.", "Dale cuatro
semanas.") lo cierra mejor que en el plan. ¿Se entiende qué compra? Sí: rutina en el celular del socio con la nota
del profe, panel "Hoy les toca cambio: 3", editor con "Guardar y enviar", panel del turno. El cierre retoma la
historia (Mauro en el mismo mostrador, la tablet donde estaba la caja, "Comentá RUTINA").

## Defectos

1. **Voz del cierre, 42,2-45,0 s · media si se confirma (pendiente de oído).** Sigue sin escucharse si Mauro dice
   "Comentá" (voseo, acento en la a) o "Comenta": el STT de todas las tomas oye "Comenta rutina". En pantalla y en
   `descripcion.txt` está bien. Lo mismo, menos grave, "¿Ya?" (n12, ~29,4 s) y "cambiás" (n3, ~6,5 s). Corrección:
   que el revisor de sonido o el coordinador lo escuche; si dice "Comenta", regenerar solo m18 con el tono marcando
   "comentá" (o escribirlo "comentá, rutina").

2. **Portada · baja.** En el recorte 4:5 de la grilla (y 285-1635) la cabeza de Graciela queda cortada arriba (el
   pelo) y el sello GIMNASIOS cae sobre su vincha; Mauro, atrás, queda oscuro y chico. Los textos cumplen el punto 7
   (`chica` "Lunes, 19:00.", `grande` "¿Qué me toca?", `sello` "GIMNASIOS", navy, velo 11,18,32, verde). Corrección
   opcional: `foco` un poco más abajo o el sello corrido a la derecha, sobre la pared, para no pisar la cabeza.

3. **36,6-38,5 s (Q4 y Q4n, "Nacho, ¿y eso?" / "Rutina nueva.") · baja.** Nacho tiene la pesa rusa verde colgando
   delante de la entrepierna con las manos juntas abajo, y en el primer plano de "Rutina nueva." ocupa el centro del
   cuadro. Es la posición baja del balanceo, pero quieta y en primer plano puede leerse con doble sentido en un
   reel que se comparte. Corrección: que en el primer plano la pesa esté arriba (a la altura del pecho, en el
   punto alto del balanceo) o en movimiento.

4. **11,3 s (dorso de la ficha) · baja (resto de G10).** El dedo todavía tapa la última tilde de la segunda fila de
   la primera ficha. Las tildes dan 10 + 10 + 10 + 5 = 35 (correcto) y el plano siguiente se entiende igual.
   Corrección opcional: el dedo un poco más abajo o a la derecha.

5. **38,6-41,5 s (Q4g) · baja.** El guion dice que Graciela "arranca a copiarlo por costumbre y se frena a mitad de
   camino"; en el render está de pie con las manos en la cintura cuando dice "Esa no la sé." (en 36,6 tiene las
   manos juntas adelante, insinuando el gesto). El chiste se entiende igual por la burbuja. Corrección opcional:
   medio balanceo con las manos vacías antes de frenarse.

6. **Rubro · baja (para el coordinador, no del reel).** Es el 5.º reel de gimnasios con Mauro desde el 25-11
   (gym-cupo, gym-baja, gym-prueba, gym-clase-suspendida). No repite rubro con el anterior (dist-pediste,
   distribuidoras), así que cumple la regla, pero conviene que el próximo de gimnasios espere.

## Ronda 1: lo corregido (verificado en el mp4)
- G1/G2: la plata ahora va en dos pasos, "La misma rutina / hace 8 meses" (≈12-13,2 s) y "4 se fueron así / $ 7.600
  por mes" (≈13,2-14,8 s, 1,55 s, sigue sobre la caja dada vuelta y el arranque de "Graciela, la tuya…"). Se lee y
  ya no es ambiguo. 4 × $ 1.900 = $ 7.600.
- G3: la tarjeta "Comentá / RUTINA / y te mando cómo funciona para tu gimnasio" va en y ≈ 940-1320 y la línea
  "La rutina de cada socio, en su celular / scalerics.com" en y ≈ 1350-1490: dentro de la zona segura.
- G4/G9: el panel del turno ya no tiene el contador. Muestra "Ya marcaron ejercicios 16 → 23 de 23 ✓", "Les toca
  cambio 0 ✓", "Al día 23" (20 + 3 de Q2 = 23); "¿Qué me toca?: 0" en verde es la tarjeta de la parte 1, arriba,
  con el reloj 19:35. La interfaz solo promete lo que se vende.
- G5: 45,00 s. Parte 2 + cierre 22,84 s (51 %), más el cartel 1,74 s.
- G6: portada nueva con Graciela preguntando y Mauro con la ficha "Gustavo" sobre la caja FICHAS; cabezas y caja
  enteras en el cuadro, mano en la ficha. Queda lo del punto 2.
- G7: el rótulo "Le llega al instante" no está. G8: "cumplió la semana 4 · hizo 11 de 12 sesiones" (Majo 12 de 12,
  Sole 9 de 12): cierra. G11: Gimena y Gustavo se leen, con el nombre a la derecha y la mano al costado. G12: no hay
  chips "19:02." ni "19:35." duplicando el reloj 3D. G13: "3 de 5 ✓" se ve ~0,8 s (≈41,7-42,5 s). G14: licencias
  en `fuentes.md` completas salvo el link de stinger.wav (autor y licencia sí están).

## Lo que se verificó y está bien
- **Cuadro 0:** "GIMNASIOS" gigante (verde, Lexend 900, ~140 px) arriba, chip "Lunes, 19:00.", la sala en curso
  (Nacho en plancha, Mauro con el cronómetro 0:14, Graciela le toca el hombro, dos socios con la mano levantada y
  dos "¿Qué me toca?").
- **Números del caso, iguales en guion, descripción, fuentes y pantalla:** contador 1 / 23, reloj 19:00 → 19:12 →
  19:32 → 19:35, "23 socios · 35 min buscando fichas", "NACHO · RUTINA A · 13/4 · Cambiar en 4 semanas", 35 tildes
  (13/4 al 14/12 = 35 semanas ≈ 8 meses), "Treinta y cinco.", 4 × $ 1.900 = $ 7.600 por mes, Graciela "Día 2 ·
  Piernas · Semana 2 de 4", 5 ejercicios, 0 → 1 → 3 de 5, "Turno 19:00 · 23 en sala", "Hoy les toca cambio: 3",
  "Al día: 20", editor Sentadilla 3 × 12 → Balanceo con pesa rusa 3 × 15, Remo 40 → 45 kg, Plancha 30 → 45 s,
  "Cambia en: 4 semanas", "Enviada a Nacho ✓ 19:02", "Cuatro.". La ficha de cartón y el editor tienen los mismos
  cuatro renglones. "Veintitrés veces" de la descripción = el contador.
- **Burbujas contra `guion.txt` y `partes/*.txt`:** los 18 parlamentos y el cartel ("Un sistema / más tarde…", sin
  "Scalerics"), palabra por palabra. Ortografía y tildes correctas (qué, cuántas, Acá, Hacé, sé, cambiás, Comentá,
  cómo, Día, glúteos, cuidá, bajá, enseñando), signos de apertura, voseo; Scalerics en plural en la descripción
  ("Hacemos"). Sin rayas largas ni emojis en texto visible. Sin "bot", "chatbot" ni "agente".
- **Sin marcas reales:** "Estudio Mauro" inventado; pantallas genéricas con colores de Scalerics; la caja sin marca.
- **Cierre "ANTES QUE TODO" punto 4:** "Comentá RUTINA" en pantalla (recuadro verde, grande), en la voz (m18) y en la
  primera línea de `descripcion.txt`, antes de "Agendá una videollamada gratis en scalerics.com (link en el perfil)".
  6 hashtags. RUTINA no se usó antes.
- **Tono:** Mauro queda bien parado (cronometra, se acuerda de la rodilla, enseña); nada agresivo ni muletillas
  prohibidas.
