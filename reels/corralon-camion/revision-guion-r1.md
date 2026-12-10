# corralon-camion · revisión de GUION Y DATOS · ronda 1

Base: plan.md, guion.txt, partes/lineas.tsv y partes/*.txt, fuentes.md, descripcion.txt, portada.json, gen.mjs,
assets/tres.js (globos, rótulos, hoja, pantallas), assets/tiempos3d.js, NOTAS-constructor.md y las hojas de
renders/snap/pasa2 (cuadro i = 0,5 + 0,5·i s). Comparado con corralon-cuenta, parrilla-para-llevar, dist-camion y
"Hechos" de ideas.md. No escuché el audio (solo STT/notas): lo de voz queda "a verificar".

**Veredicto: el guion está a la altura y se entrega con arreglos menores. Sin defectos de gravedad alta.** El chiste
pega: la hoja "después del eucalipto" → la grúa → "Son todos eucaliptos." (pausa real de 1,05 s: g4 termina 10,85,
c5 arranca 11,90) → "Al de al lado." → Tito: "¡Gracias, Gustavo!". El remate del remate funciona. Un dueño de corralón
se lo manda a otro: es exactamente como se dan las direcciones en la Costa o en Canelones. La parte 2 tiene callback
("Después del eucalipto." → "Mandame la ubicación." → "Era este eucalipto.") y cierra con Tito en el mostrador.

## Lo que está bien (verificado)
- Cuadro 0 (0,0 s): "CORRALONES" gigante en el recuadro verde, el chip "Martes, 9:40." y Pepe con la pala junto a
  Mónica al celular. La escena ya está en curso.
- Dolor con plata y números del caso, coherentes: sale a las 8; Pepe "desde las 8 con la pala"; 10:30 llega al vecino;
  3 m³ × $ 2.400 (el pizarrón de la serie) = $ 7.200. Rulo "20 portland" y Susana "2 m³ arena" coinciden entre la hoja y
  el panel. Sin estadísticas de mercado.
- Solución: Q1 23,71 → cierre 48,43 = 24,7 s de 48,4 s (51 %, sin contar el cartel). Se entiende qué se compra:
  ubicación con pin, franja, aviso "Tu pedido salió · Llega 10:40", foto y firma, "Entregado 10:41" y el panel
  "9 de 9 a la primera · Segundos viajes: 0".
- "Comentá REPARTO": en pantalla (45,85 s, recuadro verde), en la voz (g19) y en la primera línea de descripcion.txt.
  La línea de videollamada está en la descripción, con 6 hashtags.
- El cartel dice "Un sistema de reparto más tarde…" y no nombra a Scalerics. No aparecen "bot" ni "agente de IA".
  "Scalerics" sale solo en la línea chica final.
- No hay marcas reales: Materiales Gustavo es inventado, el camión y los celulares no tienen marca, y el mapa y el chat
  son genéricos (WhatsApp aparece solo en la descripción). No hay calles ni barrios reales.
- Voseo correcto: "Mandame", "Comentá", "te mando". No hay rayas largas (—) en ningún texto visible. La ortografía de
  globos, rótulos, chips, la hoja y las pantallas está bien.
- Nadie queda mal parado: Cacho lee lo que dice el papel y tiene razón, y Pepe espera porque no hay arena. El chiste es
  contra la hoja de papel.
- portada.json cumple el punto 7: grande "¿Y la arena?" (3 palabras, entre signos), chica "Martes, 9:40.", sello
  CORRALONES, navy, velo 11,18,32 y verde #5ce611. Es el mismo molde que corralon-cuenta.

## Defectos

| # | Segundo | Gravedad | Defecto | Sugerencia |
|---|---|---|---|---|
| 1 | todo (fuentes.md) | **media** | Faltan créditos de SFX y música. fuentes.md acredita solo bsb-descarga, bsb-pala, bsb-hormigonera, bsb-viento y bsb-ring (este último sin usar). La mezcla también usa estos, sin crédito: bgm/pizzicato.wav, bgm/pizzicato-lleno.wav, bsb-camion, bsb-carretilla, bsb-foto, calle-tramo, k-motor-bajo, k-bolsa-*, k-tierra-*, k-tick-1, pajaro, zumbido, vibra, stinger, birome, papel, madera-golpe, cero, pop, whoosh, whoosh-short, click-soft, key-press y notification. Además, sigue el texto "A completar por el constructor". | Copiar las líneas de crédito (autor, sitio, licencia) de corralon-cuenta/fuentes.md y de los reels de origen, para cada archivo que use gen.mjs. Borrar el placeholder y sacar bsb-ring si no se usa. |
| 2 | 19,94-21,19 | **media** | El rótulo de la plata (el dolor con su número, punto 2 de ANTES QUE TODO) dura 1,25 s, tiene 3 líneas y es el texto más chico del reel (≈46 px, la 2ª y 3ª línea más chicas todavía). No llega a leerse. Además "Arena al vecino: $ 7.200" no dice quién pierde la plata. | Que entre antes (sobre "¡Gracias,", ~18,7 s) o que siga hasta el barrido del cartel. Agrandarlo a ≥ 52 px en las tres líneas. Opción de texto: "Arena regalada al vecino: $ 7.200". |
| 3 | 16,05-16,8 (y 9,19-10,85; 3,76-4,6) | **media** | Las voces por teléfono no tienen marca visual. En el cuadro de 16,5 s, el globo "¿Viste?" (es de Gustavo, por el teléfono) sale de Mónica, que está de espaldas al celular. Sin sonido se lee como si lo dijera ella. Pasa lo mismo con "Sí. Después del eucalipto." durante la grúa, donde la cola no apunta a nadie. plan.md pedía un ícono chico de teléfono en esos globos. | Poner el ícono de teléfono (o un borde punteado) en los globos de llamada g4 y g7, y en g2 si sirve. |
| 4 | 35,26-36,8 | **media** | "Era este eucalipto.", el callback clave de la parte 2, lo dice un Cacho de nuca (cuadros de 35,5 a 36,5 s). Solo se ven la gorra y la ventanilla con el pin, nunca la cara, y el remate pierde fuerza. | Contraplano 3/4 de Cacho mirando el árbol, con el pin detrás, como en el primer plano de "Son todos eucaliptos.". |
| 5 | 45,53 | **media (a verificar)** | El STT oye "Comenta reparto…" en g19. Puede ser un "comenta" sin acento (tuteo), justo en la palabra del cierre. Tampoco se escucharon c16 (el STT oye "ucalipto" en todas las tomas, y es la palabra del callback) ni m6 ("llegó la arena", que en otras tomas sonaba "avena"). | Escuchar g19, c16 y m6. Si "comentá" no lleva la fuerza en la "a", o si "eucalipto" sale "ucalipto", regenerar solo esa línea. |
| 6 | 0,0 / portada | **media** | Se repite dist-camion (26-11): el mismo chip "Martes, 9:40." en el cuadro 0, la misma chica de portada ("Martes, 9:40.") y el mismo producto con las mismas piezas (aviso con hora, firma con el dedo y foto, panel "Entregas de hoy", "N de N"). En el feed van a parecer el mismo reel. | Cambiar la hora en el chip, en la portada y en el plan (por ejemplo "Martes, 10:05." encaja con "salió a las ocho"). Dejar en Hechos la nota "no publicar pegado a dist-camion". |
| 7 | portada | **media (pendiente)** | `portada-src/fondo-limpio.png` no existe todavía. El constructor la dejó para después, y sin ese archivo `portada.mjs` no tiene fondo. | Generarla con el comando de NOTAS-constructor (VER=portada, LIMPIO=1) y mirar que Pepe y Mónica llenen la mitad de arriba. |
| 8 | 40,0-44,1 | baja | En Q5 la tablet del mostrador, delante de Tito, todavía muestra "Nueva entrega · Martes · Ubicación: esperando…", la pantalla del lunes vacía. Contradice el "ya no" de Gustavo. | Mostrar la pantalla del panel o una entrega "Agendada ✓". |
| 9 | 44,14-45,49 | baja | El panel "Entregas de hoy" muestra las 9 entregas hechas (la última a las 16:50) y "9 de 9", pero la escena de Tito en el mostrador es de mañana (galpón de mañana, según NOTAS). Además "13:10 Obra Tito · arena 3 m³" va resaltada en verde y nada lo explica. El gag está bueno (Tito ahora compra la suya), pero pasa sin que se vea. | Poner un chip "Martes, 18:00." en Q5, o bajar el panel a "6 de 6 hasta ahora". Si queda el resaltado de Tito, una flechita o un rótulo corto ("Tito: con ubicación"). |
| 10 | 6,23-9,1 | baja | En la hoja de reparto, el "³" de "arena 3 m³" queda cortado en el borde derecho, y "frente a la cancha" (ítem 3) queda tapado por el globo, que deja ver una "f" suelta. | Correr el texto unos 30 px a la izquierda y cortar la hoja después del ítem 3, o subir el globo. |
| 11 | 27,5 | baja | En la tablet, el pin cae mientras todavía dice "Ubicación: esperando…" (cuadro de 27,5 s). | Cambiar a "Ubicación ✓" en cuanto toca el mapa. |
| 12 | 29,05-30,5 / descripcion.txt | baja | descripcion.txt vende "la hoja de ruta del día en el celular del chofer", que en el reel casi no se ve: el inserto se sacó, y el celular de Cacho solo muestra "Llegaste" chiquito. | Mostrar 0,5 s de la hoja de ruta en el celular de Cacho, o suavizar la frase de la descripción ("el chofer va con el mapa de cada entrega"). |
| 13 | todo | baja | 48,4 s, más largo que el ~30 s de 8d y que los anteriores de la serie (corralon-cuenta 45,8; corralon-presupuesto 45,0). | Si sonido y ritmo pide recortar: P3h (2,9 s) o la parte final de Q5. La pausa antes de "Son todos eucaliptos." no se toca. |
| 14 | 18,0-21,2 / 40,0 | baja | Tito se queda con arena que no pagó (su peón la palea) y en Q5 "prueba suerte". Es el pícaro de siempre de la serie y el tono es amable, así que no ofende. Lo dejo anotado. | Nada, o que en el panel se vea que Tito ahora la compra (ver #9). |

## Resumen
- Altas: 0.
- Medias: 7 (#1 créditos de SFX; #2 rótulo de la plata ilegible; #3 globos de teléfono; #4 Cacho de nuca en el
  callback; #5 voces a escuchar, sobre todo "Comentá"; #6 repetición con dist-camion; #7 falta el fondo de la portada).
- Bajas: 7.
- El chiste, el remate, la pausa, el callback, el cierre REPARTO, la descripción y el cartel cumplen CLAUDE.md.
