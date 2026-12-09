> **Estado (constructor, ronda 2 de correcciones, 09-12):** 45,97 s; parte 1 0-21,2 · cartel 21,2-22,82 · parte 2 22,82-45,97 (50,4 %). Antes (r1): parte 2
> 22,72-46,0 (50,6 %) · cierre 42,96. Cambios de guion de la ronda 1: "Dieciocho pedidos. Ninguno me esperó." (panel
> "Pedidos que esperaron a Rubén: 0"); la ficha de Héctor es Arroz 10 × 1 kg a $ 1.150 ("Mil ciento cincuenta, Héctor.");
> Darío arma el pedido 215 de Súper Héctor (B-3); cuaderno "PRECIOS · CLIENTES · SALDOS"; burbuja "¿Héctor está al día?".
> Detalle en `NOTAS-constructor.md`. Falta: render (paso 10) y la ronda 2 de revisión.

# dist-vacaciones · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~45 s (estimado)

**De qué trata.** **2 de enero, 10:00, día 1 de 10**: Rubén, por fin, en la playa (genérica, sin nombre de balneario).
Reposera navy, sombrilla verde y crema, sombrero de paja, mate, el celular boca abajo arriba de la heladerita. Se baja el
sombrero: **"Diez días sin la distribuidora."** No termina de acomodarse y vibra. Nico, desde la vereda de Súper Héctor,
con Héctor esperando de brazos cruzados: **"Jefe, ¿a cuánto le vendo a Héctor?"** / **"Al precio de Héctor."** / **"¿Y
cuál es?"** / **"Está en el cuaderno."** / pausa: Rubén mira el bolso de playa, mete la mano y saca el cuaderno de tapa
dura navy, gastado, lleno de señaladores: **"Que está acá."** Montaje mudo de 1,8 s: Día 1 → Día 3, la sombra de la
sombrilla gira, burbujas mudas que se apilan ("¿Dónde quedó lo de Graciela?" · Darío / "¿Héctor nos debe?" · Nico / "¿Le
hago precio a Walter?" · Javi), la playa se vuelve oficina (laptop arriba de la heladerita, calculadora en la arena,
post-its en el palo de la sombrilla, birome en la cinta del sombrero), contador "Llamadas: 3 → 17 → 41". Día 3, rótulo
"41 llamadas · 6 pedidos frenados · $ 380.000". Vibra: Graciela, dulce: **"¿Estás de vacaciones? No te molesto. Le pido a
otro."** / pausa / **"¡No! ¡Molestame!"** (remate; tono de cortado; rótulo "Rotisería Graciela · $ 86.000 · a otro").
**Día 4, 8:00**, la oficina vidriada: Rubén en el escritorio con la camisa navy, el sombrero de paja todavía puesto y la
nariz roja; Nico en la puerta: **"¿No eran diez días?"** / **"Acá descanso más."** (remate del remate; stinger; "Vacaciones:
3 de 10"). Cartel **"Un sistema más tarde…"**. Parte 2: **el mismo 2 de enero, el mismo encuadre del cuadro 0**, el mismo
audio **"Diez días sin la distribuidora."**, y el celular no vibra (1,2 s de olas; Rubén levanta el sombrero, lo mira:
nada). Vereda de Súper Héctor: Nico con la ficha del cliente en el celular (precio especial, saldo al día): **"Mil
doscientos noventa, Héctor. Y estás al día."** / **"¿Sin llamar a Rubén?"** / Nico levanta el celular: **"Lo tengo acá."**
→ "Pedido ✓". Depósito, mudo: Darío con la tablet, "Pedido 214 · Rotisería Graciela · Pallet 3 · estante B" → escanea →
"Armado ✓". Vibra UNA vez en la playa: **"¿Estás de vacaciones? No te molesto. Le pido a Nico."** / **"Eso. Molestalo a
él."** Atardecer: "Resumen de hoy · Mientras no estabas: 18 pedidos · $ 640.000 · Cobrado $ 410.000 · Llamadas a Rubén:
0": **"Dieciocho pedidos. Cero llamadas."** y mete el celular adentro de la heladerita, con el hielo, y cierra la tapa.
Cierre: Rubén a cámara en la reposera, **"Comentá PLAYA y te mando cómo funciona para tu distribuidora."**

- **Producto: sistema a medida de gestión para la distribuidora.** Solo lo que hace de verdad: (1) la **ficha de cada
  cliente** con su precio especial, su saldo de cuenta corriente y sus últimos pedidos, en el **celular de cada vendedor**
  (cada uno ve sus clientes); (2) el vendedor **carga el pedido desde la ficha** y el pedido entra solo al depósito; (3)
  el depósito ve cada **pedido con su lugar** (pallet, estante) en la tablet y lo marca armado; (4) el **stock por
  depósito** al día; (5) al dueño le llega **el resumen del día** (pedidos, ventas, cobrado, pendientes). **NO se
  promete:** que el sistema venda solo, que negocie, que cobre solo, facturación electrónica, conexión con bancos, ni
  resultados en números fuera del caso. No es agente de IA; nunca "bot". "Llamadas a Rubén: 0" es un chiste del panel
  (rótulo del caso), no una función que cuente llamadas: en el SPEC va como renglón del resumen escrito por el equipo
  ("Consultas a Rubén: 0" si el revisor de datos prefiere que no parezca que el sistema mide llamadas). Se nombra en el
  cartel ("Un sistema más tarde…"), en la línea chica final ("Tu distribuidora en el celular de cada uno · scalerics.com")
  y en `descripcion.txt`. El cartel nunca dice "Scalerics".
- **Palabra del cierre: PLAYA.** No se usó nunca. VACACIONES ya la usó `si-te-vas-una-semana` (28-10). PLAYA es la del
  set y la del deseo del dueño.
- **Lo que NO se repite** (ver `ganchos.md`): `vete-historia` (la empleada en la playa, "Eso lo sabe Inés", la mancha de
  mate), `houston-marta` / `el-testamento` (línea vieja), `dist-precio-viejo` ("en mi compu", "Ahí no vendo."),
  `dist-cliente-grande` (Héctor que deja de pedir). Acá el objeto del dolor es **el cuaderno en el bolso de playa** y la
  **playa que se vuelve oficina**; el remate es la súplica "¡Molestame!".
- **Estructura (estimada, ~0,34 s por palabra + 0,35 s entre parlamentos + pausas):** parte 1 **0-20,6** + cartel
  **20,6-22,6** + parte 2 **22,6-41,6** + cierre **41,6-45,4** = **~45,4 s**. Parte 2 + cierre = 22,8 s (**50 %**; 55 %
  con el cartel). **Si la parte 1 se alarga:** primero el montaje P3 baja a 1,4 s; después "Al precio de Héctor." / "¿Y
  cuál es?" se juntan sin aire (0,2 s); después el rótulo de Día 4 baja. **Nunca tocar:** la pausa antes de "Que está
  acá." (≥ 0,6 s), la pausa antes de "¡No! ¡Molestame!" (≥ 0,7 s) ni el aire después de "Acá descanso más." (≥ 0,6 s).
  **Si la parte 2 se alarga:** el silencio de Q1 baja a 0,8 s; después el inserto de Darío (Q3) baja a 1,4 s. **Si la
  parte 2 queda < 50 %:** el panel de Q5 suma 0,8 s sin voz. Tope duro: 46 s.
- **Ninguna escena fija de más de 3 s:** cada beat tiene corte, inserto, pantalla partida o movimiento de cámara.
- **Nadie queda mal parado:** Nico pregunta lo que tiene que preguntar (no tiene el precio); Darío y Javi, ídem; Graciela es
  amable (no quiere molestar en vacaciones); Héctor es el Héctor de siempre. Rubén es picante contra la situación ("Acá
  descanso más."), nunca contra el equipo ni contra el que mira. El que queda en evidencia es el cuaderno.
- **Sin datos de afuera** (ver `fuentes.md`). Todos los números son del caso. La playa no tiene nombre.
- **Proyecto 3D:** copia de `reels/dist-precio-viejo` (ya está en esta carpeta sin las tomas viejas ni las revisiones):
  depósito, oficina vidriada, rotisería de Graciela, vereda de Súper Héctor, `crearCel`, `crearManoCel`, globos, rótulos,
  guías, tarjeta, pantalla partida, cartel. **Se suma la playa de `reels/vete-historia/assets/tres.js`** (sección "LA
  PLAYA": arena, mar navy claro con franjas de espuma, sombrilla a gajos verde/crema, reposera navy, heladerita crema,
  termo navy, viento). Se sacan de este reel la factura, la calculadora con rollo como protagonista (queda chica, en la
  arena, en el montaje), la tablet de lista de precios y el monitor con la planilla. El cartel `narrador.wav` ("Un
  sistema más tarde.", Rasalgethi) ya está en `assets/voice/`.

## Números del caso (no son estadísticas; idénticos en todas partes)
- Vacaciones: **10 días**, del **2 al 11 de enero**. En la parte 1 vuelve el **día 4** ("Vacaciones: 3 de 10").
- Día 3: **41 llamadas** (contador 3 → 17 → 41: 3 a las 10:30 del día 1, 17 al final del día 1, 41 el día 3).
- **6 pedidos frenados** esperando un precio, una ubicación o un saldo: **$ 380.000** en total.
- Graciela le pidió a otro: **$ 86.000** (Rotisería Graciela). En la parte 2 ese mismo pedido lo toma Nico: **$ 86.000**.
- Súper Héctor: precio especial del aceite girasol 900 ml ×12 **$ 1.290** (el mismo de `dist-precio-viejo`, continuidad);
  saldo **al día**; último pedido **26/12**; pedido nuevo de la parte 2: **$ 112.000**.
- Darío: **Pedido 214 · Rotisería Graciela · Pallet 3 · estante B**.
- Resumen del día 1 en la parte 2: **18 pedidos · $ 640.000 · Cobrado $ 410.000 · Pendientes: 0 · Llamadas a Rubén: 0**
  (los $ 112.000 de Héctor y los $ 86.000 de Graciela están dentro de los $ 640.000).

## Voces (ver `partes/lineas.tsv`)
Rubén **Algenib** · Nico **Fenrir** · Graciela **Gacrux** · Héctor **Sadaltager** · Darío sin voz · cartel:
`assets/voice/narrador.wav` reusado (Rasalgethi, "Un sistema más tarde."). Nico (P1/P2) y Graciela (P4, Q4) con filtro de
teléfono (llamada); Nico en Q2 y P5 sin filtro (en persona). Se reusa con el MISMO audio en la parte 2: `01-ruben`
("Diez días sin la distribuidora."). 17 tomas a generar (01 a 17), 88 palabras; con la reusada se oyen 93 (más la del cartel).

| archivo | texto | quién · voz | uso |
|---|---|---|---|
| 01-ruben | Diez días sin la distribuidora. | Rubén · Algenib | P1 y Q1 (mismo audio) |
| 02-nico | Jefe, ¿a cuánto le vendo a Héctor? | Nico · Fenrir | P1 (filtro de teléfono) |
| 03-ruben | Al precio de Héctor. | Rubén · Algenib | P2 |
| 04-nico | ¿Y cuál es? | Nico · Fenrir | P2 (filtro de teléfono) |
| 05-ruben | Está en el cuaderno. | Rubén · Algenib | P2 |
| 06-ruben | Que está acá. | Rubén · Algenib | P2 (pausa ≥ 0,6 s antes; toma aparte para controlar la pausa) |
| 07-graciela | ¿Estás de vacaciones? No te molesto. Le pido a otro. | Graciela · Gacrux | P4 (filtro de teléfono) |
| 08-ruben | ¡No! ¡Molestame! | Rubén · Algenib | P4, **remate** (pausa ≥ 0,7 s antes) |
| 09-nico | ¿No eran diez días? | Nico · Fenrir | P5 |
| 10-ruben | Acá descanso más. | Rubén · Algenib | P5, **remate del remate** |
| 11-nico | Mil doscientos noventa, Héctor. Y estás al día. | Nico · Fenrir | Q2 |
| 12-hector | ¿Sin llamar a Rubén? | Héctor · Sadaltager | Q2 |
| 13-nico | Lo tengo acá. | Nico · Fenrir | Q2 |
| 14-graciela | ¿Estás de vacaciones? No te molesto. Le pido a Nico. | Graciela · Gacrux | Q4 (filtro de teléfono; misma entonación que 07) |
| 15-ruben | Eso. Molestalo a él. | Rubén · Algenib | Q4 |
| 16-ruben | Dieciocho pedidos. Cero llamadas. | Rubén · Algenib | Q5 |
| 17-ruben | Comentá playa y te mando cómo funciona para tu distribuidora. | Rubén · Algenib | cierre |

## Personajes
- **Rubén = `ELENCO.ruben`** (NO `almacenero`). En la playa: **sombrero de paja** (ala ancha, cinta navy; prop nuevo
  pegado a la cabeza, que no atraviese el pelo ni las orejas), la camisa navy abierta sobre una remera crema (si el
  módulo no lo permite: la camisa navy de siempre con las mangas arremangadas), bermuda navy claro, descalzo o con ojotas
  (opcional; si los pies se ven raros, encuadre de la cintura para arriba). Mate en la mano. P1 acostado, se baja el
  sombrero sobre los ojos, lo levanta con un dedo cuando vibra; P2 al teléfono, mira el bolso, saca el cuaderno y lo
  levanta a cámara (el cuaderno no atraviesa la mano ni la cara); P3/P4 sentado en la reposera como en un escritorio, la
  laptop en las rodillas; en "¡Molestame!" se incorpora de golpe, cejas arriba, la mano libre extendida hacia el
  celular. P5 en la oficina, sentado, sombrero puesto, **nariz roja de sol** (un toque de color en la nariz y los
  pómulos, no la cara entera), mira el cuaderno, no a Nico. Parte 2: relajado, media sonrisa, el mate; Q5 mete el celular
  en la heladerita; cierre a cámara.
- **Nico = `ELENCO.empleado`**: P1/P2 en la vereda de Súper Héctor con el celular al oído, cara de esperar una respuesta
  (no de queja); P5 en la puerta de la oficina, sorprendido, sin burla. Q2 en la misma vereda, tranquilo, celular en la
  mano mostrando la ficha.
- **Héctor = `ELENCO.hector`**: P2 en la puerta de Súper Héctor, brazos cruzados, esperando (paciente, no enojado). Q2
  conforme, sorprendido de que no haya que llamar a nadie.
- **Graciela = `ELENCO.clienta`**, delantal crema, en la rotisería, celular al oído, dulce y considerada en P4 y en Q4
  (la misma pose las dos veces: callback).
- **Darío = `ELENCO.dario`** (gorra), solo en Q3, con la tablet y el lector; y como burbuja muda en P3.
- Javi y Walter solo como nombres en burbujas mudas. Marta, Sofi y Patricia no aparecen.

## Planos, objetos e insertos por beat (tiempos estimados)
| beat | s | cámara | 3D | capa plana |
|---|---|---|---|---|
| **P1** | 0-5,0 | **Cuadro 0:** "DISTRIBUIDORAS" gigante arriba y chip "2 de enero, 10:00 · Día 1 de 10"; plano general bajo desde la arena: Rubén acostado en la reposera ocupando el ancho, la sombrilla arriba, el mar navy claro atrás; la heladerita con el celular en primer término a la derecha. Push-in lento. En "distribuidora." se baja el sombrero; vibra (la heladerita tiembla, el celular salta un poco); inserto 0,7 s de la pantalla "Nico · llamando"; atiende. | Playa de vete-historia: arena, mar, sombrilla (gajos verde `#5ce611` / crema), reposera navy, heladerita crema, termo clavado en la arena, **bolso de playa** (tela crema con dos franjas navy y asas, abierto). Celular de Rubén (`crearCel`). | Chip. Burbuja Rubén; burbuja Nico (con ícono de llamada dibujado). |
| **P2** | 5,0-10,6 | Pantalla partida (la de dist-precio-viejo P4): arriba Nico en la vereda de Súper Héctor, Héctor atrás de brazos cruzados; abajo Rubén en la reposera, plano medio. En la pausa, corte a plano medio de Rubén solo: mira el bolso, mete la mano, saca el **cuaderno** y lo levanta a cámara: push-in al cuaderno (≥ 45 % del ancho) en "Que está acá.". | Set `SUPER` de dist-precio-viejo. **Cuaderno de Rubén** (objeto nuevo). | Burbujas. Rótulo rojo apagado con guía al cuaderno (1,2 s): "Precios, saldos, pedidos: acá". |
| **P3** | 10,6-12,4 | Montaje mudo de 1,8 s: órbita corta alrededor de la reposera (la cámara da un cuarto de vuelta), la sombra de la sombrilla gira, el cielo un poco más cálido; los objetos de oficina aparecen con pop uno por uno: laptop abierta arriba de la heladerita, calculadora chica en la arena, 3 post-its en el palo de la sombrilla, birome en la cinta del sombrero. | Laptop genérica navy, calculadora chica (la de dist-precio-viejo, escalada), post-its crema y verde apagado, birome. | Chip "Día 1" → "Día 2" → "Día 3". Burbujas mudas que se apilan sobre el celular (3, 0,5 s cada una): "¿Dónde quedó lo de Graciela?" · Darío / "¿Héctor nos debe?" · Nico / "¿Le hago precio a Walter?" · Javi. Contador "Llamadas: 3 → 17 → 41" (mono, arriba a la derecha). |
| **P4** | 12,4-17,0 | Plano medio de Rubén sentado en la reposera como en un escritorio, la laptop en las rodillas, el cuaderno abierto en la arena. Rótulo de la plata arriba (≥ 1,4 s, sin pisar la cara). Vibra; pantalla partida: arriba Graciela en la rotisería; abajo Rubén. En la pausa, push-in a Rubén; en "¡Molestame!" se incorpora de golpe, la laptop se desliza (no atraviesa la reposera). Tono de cortado. | Rotisería de Graciela (set de dist-precio-viejo). | Rótulo rojo apagado: "Día 3 · 41 llamadas · 6 pedidos frenados · $ 380.000". Burbujas. Rótulo rojo apagado final (1,0 s): "Rotisería Graciela · $ 86.000 · a otro". |
| **P5** | 17,0-20,6 | Corte seco a la oficina vidriada (atrás el depósito): chip "Día 4 de 10, 8:00."; plano medio de Rubén en el escritorio con el sombrero y la nariz roja, el cuaderno abierto, el mate; contraplano de Nico en la puerta; vuelta a Rubén que no levanta la vista; aire ≥ 0,6 s, ceba un mate, stinger. | Oficina de dist-precio-viejo (sin la factura ni la calculadora). El sombrero y el cuaderno, idénticos a la playa. | Chip. Burbujas. Rótulo rojo apagado chico: "Vacaciones: 3 de 10". |
| **Cartel** | 20,6-22,6 | - | - | Time card verde: "Un sistema" / "más tarde…" (el de dist-precio-viejo, sin cambios). |
| **Q1** | 22,6-26,0 | **El encuadre del cuadro 0** (callback), misma cámara, mismo push-in; sin bolso con cuaderno (el bolso está, pero solo con la toalla). En "distribuidora." se baja el sombrero; 1,2 s de olas; el celular boca abajo no se mueve; Rubén levanta el sombrero con un dedo, mira el celular: nada. | Igual que P1. | Chip "2 de enero, 10:00 · Día 1 de 10". Burbuja Rubén. Rótulo verde (1,2 s): "Cada uno tiene lo suyo en el celular". |
| **Q2** | 26,0-31,6 | La vereda de Súper Héctor: plano a dos, Nico y Héctor; inserto del celular de Nico (≥ 60 % del alto, 2,0 s) con la ficha; contraplano de Héctor en "¿Sin llamar a Rubén?"; Nico levanta el celular (el mismo gesto con que Rubén levantó el cuaderno) en "Lo tengo acá."; toca "Nuevo pedido" → "Pedido ✓". | Set `SUPER`. Celular de Nico (`crearManoCel`). | Interfaz Q2. Burbujas. |
| **Q3** | 31,6-33,4 | Depósito, sin voz: plano medio de Darío con la tablet; inserto de la tablet (≥ 55 %); travelling corto al pallet 3, Darío escanea la caja; "Armado ✓". | Depósito y racks, pallet con cajas, tablet, lector. | Interfaz Q3. Rótulo verde: "Cada pedido, con su lugar en el depósito". |
| **Q4** | 33,4-38,2 | Vibra UNA vez en la playa. Pantalla partida como P4: arriba Graciela (la misma pose), abajo Rubén relajado con el mate, sin laptop ni post-its (la playa limpia). | Playa, rotisería. | Burbujas Graciela / Rubén. Inserto chico al final: "Pedido ✓ · Rotisería Graciela · $ 86.000 · tomado por Nico". |
| **Q5** | 38,2-41,6 | Atardecer (cielo y mar más cálidos, sombra larga). Vibra suave; inserto del celular (≥ 60 % del alto) con el resumen; Rubén lo lee, sonríe; abre la heladerita (la tapa gira en su bisagra), mete el celular entre el hielo y las botellas, cierra. | Heladerita con tapa que abre (cubos de hielo y 3 botellas genéricas sin etiqueta). | Interfaz Q5. Burbuja Rubén. Rótulo verde: "Te llega lo del día, en un mensaje". |
| **Cierre** | 41,6-45,4 | Rubén a cámara en la reposera, plano medio, atardecer; la heladerita cerrada al lado; el mate. | Playa. | Tarjeta desde "Comentá": "Comentá" / "PLAYA" (recuadro verde) / "y te mando cómo funciona para tu distribuidora" · el último segundo: "Tu distribuidora en el celular de cada uno · scalerics.com". |

## Objetos nuevos (específicos, que no se confundan con otra cosa)
- **Cuaderno de Rubén:** cuaderno de tapa dura navy, tamaño A5, con elástico crema que lo cierra, esquinas gastadas
  (crema), **lomo hinchado de hojas** y 5-6 **señaladores de colores** (verde apagado, crema, rojo apagado) asomando
  arriba; en la tapa una etiqueta crema con "PRECIOS · CLIENTES · DEBEN" escrito a mano en navy. Abierto (P4/P5): dos
  páginas crema con renglones y anotaciones a mano ilegibles salvo un renglón grande "Héctor · aceite 1.290". Es el
  objeto del dolor: P2, P4, P5. No aparece en la parte 2.
- **Sombrero de paja:** ala ancha, copa baja, color paja claro (`#d9c79a` aprox., cálido pero no amarillo chillón), cinta
  navy. En P3 una birome clavada en la cinta. Idéntico en la playa y en la oficina (P5).
- **Bolso de playa:** tela crema con dos franjas navy, asas de soga, abierto: asoma una toalla verde apagado; en la parte
  1 el cuaderno adentro.
- **Laptop:** genérica navy, pantalla con una planilla genérica (grilla crema, sin logo), abierta sobre la heladerita
  (P3) y en las rodillas de Rubén (P4).
- **Post-its** en el palo de la sombrilla (3, crema y verde apagado, con garabatos), **calculadora chica** en la arena.
- **Heladerita:** la de vete-historia (crema, tapa navy) con tapa que abre en Q5: adentro cubos de hielo (cubitos
  translúcidos) y 3 botellas genéricas sin etiqueta.
- Se reutiliza sin tocar: playa (vete-historia), depósito, racks, oficina vidriada, escritorio, rotisería, vereda del
  súper, celulares, globos, rótulos, guías, tarjeta, pantalla partida, cartel.

## Interfaz recreada, pantalla por pantalla (Lexend, ≥ 36 px en el cuadro final; números en mono)
Rojo apagado `#c7655b` SOLO para el problema (41 llamadas, $ 380.000, $ 86.000 a otro, "Vacaciones: 3 de 10"); verde
`#5ce611` para lo resuelto. Pantallas genéricas con los colores de Scalerics (sin el verde ni los íconos de ninguna app de
mensajería).
- **P1 · celular de Rubén:** "Nico · llamando" con dos botones redondos (verde / rojo apagado) dibujados.
- **P3 · burbujas mudas:** "¿Dónde quedó lo de Graciela?" · Darío / "¿Héctor nos debe?" · Nico / "¿Le hago precio a
  Walter?" · Javi. Contador "Llamadas: 3 → 17 → 41".
- **P4 · rótulos:** "Día 3 · 41 llamadas · 6 pedidos frenados · $ 380.000" y "Rotisería Graciela · $ 86.000 · a otro".
- **Q2 · celular de Nico (sistema "Distribuidora Rubén"):** ficha "Súper Héctor" · "Precio especial · Aceite girasol 900
  ml ×12 · **$ 1.290**" · "Saldo: **al día ✓**" · "Último pedido: 26/12" · botón verde "Nuevo pedido" → "**Pedido ✓** ·
  Súper Héctor · $ 112.000".
- **Q3 · tablet de Darío:** "Pedido 214 · Rotisería Graciela" · "Pallet 3 · estante B" · renglones de 3 productos con
  cantidad → escaneo → "**Armado ✓**".
- **Q4 · inserto chico:** "Pedido ✓ · Rotisería Graciela · $ 86.000 · tomado por Nico".
- **Q5 · celular de Rubén:** notificación "Resumen de hoy" → pantalla "Mientras no estabas" · "18 pedidos · $ 640.000" ·
  "Cobrado: $ 410.000" · "Pendientes: 0" · "Llamadas a Rubén: 0" (verde, el renglón del chiste).
- **Tarjeta del cierre:** "Comentá" / "PLAYA" / "y te mando cómo funciona para tu distribuidora" · "Tu distribuidora en
  el celular de cada uno · scalerics.com".

## El callback del cierre
La parte 2 vuelve al **mismo encuadre del cuadro 0** con el **mismo audio** ("Diez días sin la distribuidora.") y cambia
solo una cosa: el celular no vibra. Cada línea de la parte 1 tiene su vuelta: "¿a cuánto le vendo a Héctor?" → Nico lo ve
en la ficha ("Mil doscientos noventa, Héctor."); "¿Héctor nos debe?" (burbuja muda) → "Y estás al día."; "Está en el
cuaderno. Que está acá." (Rubén levanta el cuaderno) → "Lo tengo acá." (Nico levanta el celular, el mismo gesto); "¿Dónde
quedó lo de Graciela?" (burbuja muda) → Darío: "Pallet 3 · estante B ✓"; "Le pido a otro." / "¡No! ¡Molestame!" → "Le pido a
Nico." / "Eso. Molestalo a él."; "41 llamadas" → "Llamadas a Rubén: 0"; "Acá descanso más." (la oficina) → el cierre es en
la playa, al atardecer, con el celular adentro de la heladerita.

## SFX (de `assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente: **playa** (olas suaves y viento; el de vete-historia si está en sus `assets/sfx`, o uno real CC0 anotado en
  `fuentes.md`; gaviotas solo si el sonido es real y CC0); vereda con calle; rotisería con `chisporroteo`; oficina con
  pasabajos y el depósito lejos.
- P1: `pop` (título y burbujas), `vibra` (la heladerita tiembla), `click-soft` (atiende). P2: `k-cloth_1` o `papel` (saca el
  cuaderno del bolso), silencio antes de "Que está acá.". P3: `pop` por objeto que aparece, `k-tick` por número del
  contador, `vibra` corto por burbuja, `whoosh-short` en la órbita. P4: `glitch-1` suave con el rótulo de la plata, `vibra`,
  un golpe seco en "¡Molestame!" (la laptop que se desliza), tono de llamada cortada (real, CC0, o `notification` corto si
  no hay). P5: `puerta` si existe, `stinger` al final.
- Cartel: `whoosh` + `pop` por línea. Q1: solo olas (el silencio ES el chiste). Q2: `click-soft` + `ding` (Pedido ✓). Q3:
  `beep` del lector (si no hay, `click-soft` agudo), `ding` (Armado ✓). Q4: `vibra` UNA vez. Q5: `notification`, la tapa de
  la heladerita (abre/cierra), hielo. Cierre: `pop` en "PLAYA".
- Si falta un sonido (olas, tono de cortado, hielo, lector), uno real CC0 (anotar autor, sitio y licencia en
  `fuentes.md`), nunca sintetizado.
- Música: la cama pizzicato de los dist-*, cortada seca en el stinger; en la parte 2 más llena y relajada.

## Portada (provisional, ver portada.json)
Cuadro limpio de **P1/P2** (~2,6 s): Rubén en la reposera con el celular al oído y el sombrero levantado con un dedo, la
sombrilla y el mar atrás, llenando la mitad de arriba. `chica` "Primer día de playa." · `grande` "Jefe, ¿a cuánto?" ·
`sello` "DISTRIBUIDORAS". Alternativa: P2, Rubén levantando el cuaderno en la playa.

## Riesgos para el constructor
- **El cuaderno tiene que leerse como cuaderno de negocio** (tapa dura, elástico, señaladores, etiqueta "PRECIOS ·
  CLIENTES · DEBEN") en el push-in de P2, y no atravesar la mano ni el bolso al salir.
- **El sombrero de paja:** que no atraviese el pelo ni las orejas, que no tiemble, y que en P5 sea el mismo de la playa.
- **La playa que se vuelve oficina (P3):** cada objeto aparece con pop y queda apoyado (la laptop sobre la tapa de la
  heladerita, no flotando; los post-its pegados al palo, no atravesándolo).
- **La heladerita en Q5:** la tapa gira en su bisagra, el celular entra sin atravesar las paredes, se ve el hielo.
- Pantallas partidas (P2, P4, Q4): caras completas, sin cortar el mentón en el borde de la mitad.
- Continuidad: cuaderno en el bolso (P1-P2), en la arena (P4), en el escritorio (P5); nunca en la parte 2. La laptop y los
  post-its solo en P3-P4. El sombrero en todo menos Q2/Q3.
- Pronunciación a verificar en el "oyó:": "Molestame" (mo-LES-ta-me), "Molestalo", "Mil doscientos noventa", "Dieciocho",
  "Comentá playa" (en minúscula en el .txt). "Que está acá." como continuación, no como pregunta.
- "¡Molestame!" no puede sonar a enojo con Graciela: es súplica, casi riéndose de sí mismo.
- La nariz roja de P5: sutil (un tono de piel más cálido en nariz y pómulos), que no parezca golpe ni payaso.
