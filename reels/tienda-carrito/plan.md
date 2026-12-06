# tienda-carrito · plan · TIENDAS ONLINE (Casa Pao · Importados), dolor + solución (3D real), ~45,4 s

**De qué trata.** Jueves 17 de diciembre, 9:00, el depósito de "Casa Pao · Importados". La tienda online tiene 23
carritos abandonados, y la escena lo hace literal: el depósito está ocupado por **23 carritos de compra de rejilla, llenos
de cajas de freidoras, copas y regalos**, en filas, sin nadie. Mica empuja uno: **"Pao, ¿y estos quiénes son?"** / **"Ni
idea. Llenaron el carrito y se fueron."** La tablet: "Carritos abandonados: 23 · $ 61.400", todos "Invitado". Uno de los
23: el miércoles a las 21:40, Graciela en su sillón arma los regalos (**"La freidora para Susana, las copas para Marta…
¿y el envío cuánto sale?"**), entra la llamada de la nieta (**"¡Hola, mi amor!"**) y el celular queda boca abajo; corte
de continuidad al carrito del depósito con la freidora y las copas. El 26 de diciembre, audio de Graciela: **"Pao,
¿cuánto salía el envío de la freidora? Es para Navidad."** Paola mira el calendario (el 24 y el 25 tachados), pausa,
**"¿Para la del año que viene?"** Remate del remate: **"¿Y estos veintidós?"** / **"Esos vuelven para Carnaval."** (Mica se
sienta adentro de un carrito). Cartel **"Una automatización más tarde…"**. Parte 2: el mismo miércoles 21:40, la tienda
le pidió a Graciela nombre y WhatsApp en el primer paso; la misma pregunta y la misma llamada; a las 22:40 le llega sola
su carrito con foto, el envío ($ 190, llega el viernes 18) y "Terminar mi compra": **"¡Justo! Eso iba a preguntar."** →
Pagado ✓. Jueves 9:00, el mismo "Pao, ¿y estos quiénes son?" / **"Graciela, Lucía, Rodrigo… Y pagaron."** (Recuperados 0
→ 9, $ 26.100; nueve carritos salen rodando y quedan cajas de regalo en la mesa). Viernes 18: **"¡Pao, llegó! Y es para
Navidad."** / **"De esta."** Callback del remate del remate: **"¿Y los de Carnaval?"** / **"Volvieron hoy."** (9 → 11).
Cierre: Paola a cámara, **"Comentá CARRITO y te mando cómo funciona para tu tienda."**

- **Producto: automatización de carrito abandonado sobre la tienda online** (no es agente de IA: no conversa, manda un
  aviso). La tienda pide nombre y WhatsApp en el primer paso ("para avisarte del envío"); si la persona no paga, al rato
  le llega sola su carrito con foto, total, costo y día del envío y el botón "Terminar mi compra"; el pago entra en la
  tienda; panel "Carritos de la semana / Recuperados / $". Se nombra en el cartel ("Una automatización"), en la línea
  chica final y en `descripcion.txt`. El cartel no dice "Scalerics".
- **Estructura:** parte 1 21,0 s + cartel 2,2 s + parte 2 19,2 s + cierre 3,0 s = **~45,4 s**; solución + cierre 24,4 s
  (54 % contando el cartel; 49-51 % sin él). **Si la parte 1 se alarga:** P1i baja a 1,0 s (el rótulo queda sobre P2b) y
  P2b se funde con P3; después, en P2 el "La freidora para Susana, las copas para Marta…" va con atempo 1,12. **Nunca
  tocar:** la pausa antes de "¿Para la del año que viene?" (mín. 0,6 s), la de después (mín. 0,4 s), ni el plano del
  calendario (≥ 1,3 s con el 25 tachado legible). Si la parte 2 se alarga, Q1 usa solo la cola de 03-graciela ("¿Y el
  envío cuánto sale?") y Q4 corta antes del contraplano de Paola (la burbuja "De esta." sobre el calendario).
- **Ninguna escena fija de más de 3 s:** dentro de cada beat hay un corte o un cambio fuerte (columna Cámara).
- **Nadie queda mal parado:** Graciela no es despistada, la interrumpió su nieta (y vuelve sola, con ganas de comprar);
  Paola no se enoja: no tenía cómo saber quiénes eran (todos "Invitado") y el remate es seco y canchero. El chiste es
  contra el tiempo de diciembre (la Navidad que pasa) y contra un carrito sin nombre. Nadie pierde plata en pantalla
  más que con el número del caso.
- **Sin datos de afuera:** nada sobre carritos abandonados en general (ver `fuentes.md`). Todos los números son del caso.
- Proyecto 3D con `gen.mjs` y `armar.mjs`, copiado de `reels/tienda-paysandu` (tres.js con el depósito de Casa Pao, la
  mesa de despacho, las cajitas de regalo, la tablet en atril, Paola, Mica, Graciela, el living, celulares, globos,
  rótulos, tarjetas, time card).

## Voces
Ver `partes/voces.md`. Paola Aoede · Mica Zephyr · Graciela Gacrux · cartel Rasalgethi (toma reusada de
`contable-papeles`). 01-mica, 03-graciela (cola) y 04-graciela se reusan en Q1 y Q3 (mismo audio). Palabras habladas:
parte 1 53 · cartel 3 · parte 2 + cierre 36 nuevas + ~13 reusadas → 89 a generar (15 tomas).

## Personajes (los de `tienda-paysandu/assets/tres.js`, sin cambios de cara)
- **Paola** (buzo verde de marca, rodete) · `posePaola`. P1 con la tablet en la mano entre los carritos; P3 de pie junto
  a la pared del calendario, primer plano quieto en el remate; P4 sin levantar la vista de la tablet. Parte 2 tranquila,
  media sonrisa; en Q5 empuja el carrito con Mica adentro; cierre a cámara.
- **Mica** (chaleco crema, coleta) · `poseMica`. P1 empuja un carrito (manos en la manija, sin atravesarla); P4 apoyada
  en la fila, después se sienta ADENTRO de un carrito vacío (piernas colgando por el frente, sin atravesar la rejilla;
  si no sale limpio, sentada en el borde con un pie adentro); Q3 y Q5 igual, en Q5 adentro y empujada por Paola.
- **Graciela** (`ELENCO.clienta`) · `poseGraciela`. P2 y Q1-Q2 en el sillón del living con el celular; atiende la llamada
  con el celular en la oreja y lo deja boca abajo en el almohadón; Q2 lo da vuelta; Q4 de pie junto a la caja abierta,
  grabando el audio (celular delante de la boca, sin tapar la cara). En P3 solo por audio (avatar en la burbuja).

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-4,2 | General 3/4 alto del depósito, las filas de carritos llenando el cuadro de lado a lado (≥ 70 % del ancho) y Paola en el medio; push-in corto hacia Paola y Mica en "se fueron". Cuadro 0 con todo en escena y Mica ya empujando. | Depósito de Casa Pao (pared de bloque blanco con franja navy, estanterías con cajas kraft, mesa de despacho al fondo). **NUEVO: 23 carritos de compra** de rejilla (ver objetos), en 3 filas, llenos con semilla: cajas de freidora, cajas de copas, cajitas de regalo con moño verde. **NUEVO: guirnalda navideña** verde de marca en la franja de la pared. Paola con la tablet de mano. | "TIENDAS ONLINE" 130 px (caja navy, recuadro verde), chip "Jueves 17, 9:00.". Burbujas de Mica y Paola (sin pisar caras). |
| **P1i** 4,2-5,6 | Inserto de la tablet (≥ 60 %), push-in. | Tablet de Paola. | **Panel "Casa Pao · Carritos abandonados: 23"** (el 23 en rojo apagado) · renglones: "Invitado · $ 4.380 · Freidora de aire, Set de 6 copas · se fue en: Envío" · "Invitado · $ 2.290 · se fue en: Envío" · "Invitado · $ 1.490 · se fue en: Pago". Rótulo rojo apagado (1,3 s): "23 carritos · $ 61.400 · ni un nombre". |
| **P2** 5,6-11,0 | Living de Graciela, plano medio en el sillón; push-in al celular (inserto ≥ 60 %); corte a Graciela atendiendo; el celular boca abajo en el almohadón (plano detalle). | Living (ya existe), celular de Graciela. | Chip "Miércoles 16, 21:40." y chip chico "Uno de los 23". **Tienda "Casa Pao" · Tu carrito**: foto freidora de aire $ 3.290 · foto set de 6 copas $ 1.090 · "Total $ 4.380" · botón "Siguiente: Envío ›". Burbuja de Graciela. **Llamada entrante:** "Nieta" con avatar genérico y dos botones (rojo apagado / verde) a pantalla. Burbuja "¡Hola, mi amor!". |
| **P2b** 11,0-11,8 | Corte de continuidad: del celular boca abajo (encuadre centrado) a un carrito del depósito en el mismo lugar del cuadro, push-out. | El carrito con la caja de freidora y la de copas arriba, con un cartelito colgado de la manija. | Cartelito legible (≥ 40 px): "Invitado · $ 4.380". Sin burbujas. |
| **P3** 11,8-17,6 | Plano medio de Paola en el depósito con los carritos detrás; inserto del calendario (≥ 50 %, 1,3 s); tras la pausa, primer plano de Paola, carritos desenfocados. | **NUEVO: calendario de pared** de hoja grande (crema, DICIEMBRE arriba en navy, grilla de días; 24 y 25 tachados con cruz roja apagada a marcador, 26 con círculo). La guirnalda un poco caída (es el 26). | Chip "26 de diciembre, 11:00.". Burbuja de audio de Graciela (avatar + onda), texto "¿Cuánto salía el envío de la freidora? Es para Navidad.". En la pausa, nada en cuadro más que Paola. Burbuja "¿Para la del año que viene?". |
| **P4** 17,6-21,0 | Dos tiros Mica / Paola entre las filas; Mica se mete en un carrito vacío (plano medio, la cámara baja un poco). | Un carrito vacío en primer plano. | Burbujas. Stinger al terminar "Carnaval". |
| **Cartel** 21,0-23,2 | - | - | Time card verde: "Una automatización" / "más tarde…" (el de tienda-paysandu con otro texto; "automatización" tiene que entrar dentro del 80 % seguro: partir en "Una auto-" / "matización" NO; mejor tamaño menor). |
| **Q1** 23,2-26,6 | El encuadre de P2 (callback visible); inserto del celular; corte a la llamada y al celular boca abajo. | Lo mismo de P2. | Chip "Miércoles 16, 21:40.". **Tienda, primer paso:** "Tu nombre: Graciela" · "Tu WhatsApp, para avisarte de tu compra ✓" (campo con puntos, sin número legible) · "Departamento: Montevideo ✓" (r1: el aviso puede decir el costo del envío) · después el mismo carrito $ 4.380. Llamada "Nieta". Rótulo verde (1,2 s): "Carrito guardado: Graciela". Burbujas (las mismas de P2). |
| **Q2** 26,6-31,0 | Detalle del celular vibrando en el almohadón; Graciela lo da vuelta; inserto ≥ 60 % con push-in al botón; vuelta a Graciela contenta. | Celular de Graciela. | Chip "22:40.". **Chat genérico "Casa Pao"**: "Graciela, te guardamos tu carrito:" · foto freidora + copas · "$ 4.380" · "Envío a Montevideo: $ 190 · llega el viernes 18" · botón verde "Terminar mi compra" → pantalla "Pagado ✓ · $ 4.570". Burbuja "¡Justo! Eso iba a preguntar.". Rótulo (1,2 s): "Al rato le llega su carrito, solo, con el envío". |
| **Q3** 31,0-35,4 | El encuadre de P1 (callback); inserto de la tablet; travelling corto a la mesa de despacho donde quedan las cajas. | 9 carritos salen rodando por el lado del cuadro y en la mesa de despacho aparecen 9 cajitas de regalo con moño verde (pop una por una). Tablet. | Chip "Jueves 17, 9:00.". **Panel "Carritos de la semana: 23"** · "Recuperados: 0 → 9 ✓" (contador verde) · "$ 26.100" · renglones "Graciela · $ 4.570 · Pagado ✓" (resaltado), "Lucía · $ 2.290 · Pagado ✓", "Rodrigo · $ 1.490 · Pagado ✓". Rótulo "Cada carrito, con nombre y su aviso". Burbujas en el mismo lugar que P1. |
| **Q4** 35,4-39,2 | Living: Graciela de pie junto a la mesita con la caja abierta (plano medio, la freidora asoma); corte al depósito, el encuadre de P3: Paola y el calendario. | **NUEVO: freidora de aire** (ver objetos) en su caja abierta de envío, con la caja de copas al lado; moño verde. Calendario con el 18 marcado en verde (el 24 y el 25 sin tachar: falta para Navidad). | Chip "Viernes 18.". Burbuja de audio de Graciela; "De esta." en el mismo lugar y tamaño que "¿Para la del año que viene?". |
| **Q5** 39,2-42,4 | El encuadre de P4: quedan pocos carritos (12); Mica adentro de uno vacío, Paola lo empuja hacia la mesa (la cámara acompaña). | Carritos restantes; tablet. | Panel chico en la tablet: "Recuperados: 9 → 11 ✓". Burbujas. |
| **Cierre** 42,4-45,4 | Paola a cámara, plano medio, en la mesa de despacho con las cajitas de regalo listas y la tablet "Recuperados: 11 ✓". | - | Tarjeta "Comentá" / "CARRITO" (recuadro verde) / "y te mando cómo funciona para tu tienda" desde "Comentá" · línea chica "Tu tienda online, con el carrito que vuelve solo · scalerics.com" (scalerics.com en verde). |

## Objetos nuevos (que no se confundan con otra cosa)
- **Carrito de compra (el protagonista):** de supermercado, de rejilla metálica (canasto trapezoidal más ancho atrás,
  rejilla con barras de 6-8 px de grosor visual en los planos cercanos, no malla finita que se ablanda), chasis bajo con
  bandeja inferior, 4 rueditas giratorias, manija con empuñadura verde de marca, asiento plegable de chico atrás. Metal
  gris claro o crema, NO rojo ni con logo. ¿Alguien lo confunde con otra cosa? No si se ve de 3/4 con el canasto
  inclinado y las ruedas. Construir uno con `fusionar` e instanciar 23 (InstancedMesh o clones) con semilla fija:
  contenido variado (caja de freidora, caja de copas, 2-4 cajitas de regalo, alguna caja kraft "CASA PAO"). Cartelito de
  manija para el de Graciela.
- **Caja de freidora de aire:** caja crema/navy con el dibujo plano de la freidora en el frente (silueta). **Freidora de
  aire** (Q4): cuerpo redondeado navy oscuro o verde menta (las freidoras de `tienda-tenes-stock`, reusar si están en su
  tres.js), cajón al frente con manija, dial arriba, ventilación. Que no parezca una cafetera: el cajón con manija la fija.
- **Set de 6 copas:** caja con ventana transparente y 6 copas de vidrio (material físico transparente, o crema
  translúcido si el vidrio no se lee con SwiftShader).
- **Calendario de pared:** hoja grande crema con espiral arriba, DICIEMBRE en Lexend navy, grilla de 7 columnas con
  números ≥ 40 px en el inserto; dos versiones de textura: (P3) 24 y 25 tachados con cruz roja apagada, 26 con círculo;
  (Q4) 18 con círculo verde.
- **Guirnalda navideña:** tubo verde de marca con bolitas crema, colgada en ondas en la franja navy; en P3 un tramo caído.
- **Llamada entrante** (canvas en el celular): "Nieta", avatar genérico de círculo, botones de atender/cortar.
- Se reutiliza: depósito, estanterías y cajas kraft, mesa de despacho, cajitas de regalo con moño, tablet (de mano en P1/P3,
  en atril en Q3/cierre), celulares de Paola y Graciela, living con sillón y mesita, caja de regalo abierta (de la lámpara
  luna, ahora con la freidora), globos, rótulos, guías, tarjetas, time card. **Se sacan** de la escena: el mapa de Uruguay,
  el reloj de pared, el carro de despacho, la impresora, la mochila, la lámpara luna, las etiquetas a mano y el marcador
  (que nada recuerde a Paysandú).

## Interfaz: reglas y números coherentes
- Lexend, textos ≥ 36 px en el cuadro final; números en mono. Rojo apagado `#c7655b` SOLO para el problema
  ("Carritos abandonados: 23", "ni un nombre", las cruces del calendario); verde `#5ce611` para lo resuelto (✓, "Terminar
  mi compra", "Pagado", "Recuperados", CARRITO). Chat, llamada y tienda genéricos, sin colores ni logos de apps. Ninguna
  empresa de envío ni de pagos. Cada rótulo ≥ 1,2 s, uno por vez, sin pisar burbujas ni caras.
- Números idénticos en todas partes: 23 carritos · $ 61.400 · freidora $ 3.290 · copas $ 1.090 · total $ 4.380 · envío
  $ 190 · pagado $ 4.570 · Lucía $ 2.290 · Rodrigo $ 1.490 · recuperados 9 · $ 26.100 · al final 11 · 21:40 → 22:40 ·
  llega el viernes 18.

## SFX (de `assets/sfx` + los que se copian; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente de depósito bajo. P1: `pop` (título, burbujas), `bsb-rueditas` (el carrito que empuja Mica), `k-metal-click`
  (choca con otro carrito). P1i: `k-tick-1` por renglón, `glitch-1` suave con el rótulo rojo. P2: `key-press` (toca
  productos), `bsb-ring` (la llamada), `k-cloth_1` (el celular al almohadón). P2b: `whoosh-short`. P3: `notification`
  (audio), `papel` (el calendario); la música baja 0,5 s antes de "¿Para la del año…?"; nada encima. P4:
  `k-metal-medio-1` (Mica se mete en el carrito), `stinger`.
- Cartel: `whoosh` + `pop` por palabra. Q1: `key-press` (campos), `ding` en el ✓ del WhatsApp, `bsb-ring`, `k-cloth_1`.
  Q2: `vibra` (en el almohadón), `notification`, `click-soft` (botón), `cero`/`ding` en "Pagado ✓". Q3: `bsb-rueditas`
  (los 9 que salen), `pop` por cajita, `k-tick-1` por número del contador, `cero` en 9. Q4: `rasgado`/`papel` (la caja
  abierta), `notification`. Q5: `bsb-rueditas` (el carrito con Mica), `ding` en 11. Cierre: `pop`.
- Música: `bgm/pizzicato` en la parte 1 (con un toque navideño si hay una campanita: `campanita` suelta en P1, no un
  villancico con derechos), cortada seca en el stinger; `pizzicato-lleno` en la parte 2.

## Portada (propuesta)
Cuadro de P1, fondo limpio: el depósito con las filas de carritos llenos ocupando la mitad de arriba, Paola con la tablet
y Mica empujando uno. `chica` "23 carritos llenos." · `grande` "¿Quiénes son?" · `sello` "TIENDAS ONLINE".
Alternativa: Mica sentada adentro del carrito con las filas detrás (P4).

## Riesgos para el constructor
- **El carrito tiene que leerse como carrito de súper** en el cuadro 0 y con 23 a la vez: rejilla gruesa, ruedas visibles,
  3/4 alto. Con SwiftShader, 23 carritos con rejilla pueden ser pesados: rejilla como textura con alfa (alphaTest) en
  planos sobre un marco de tubos, e InstancedMesh.
- El chiste del remate depende de leer el calendario (25 tachado) y "Es para Navidad" en la burbuja: inserto ≥ 50 % y
  ≥ 1,3 s.
- P2b es la bisagra que explica que el carrito de Graciela es uno de los 23: el cartelito "Invitado · $ 4.380" legible.
- Continuidad: guirnalda en todo el depósito (caída solo en P3); 23 carritos en P1-P4, 23 en Q3 al empezar y 14 → 12 en Q5;
  el carrito de Graciela con la freidora arriba en P1, P2b y P3, y es de los que salen en Q3.
- "Carnaval" y "Susana" en el STT ("oyó:"). "De esta." corta: puede ir con la burbuja aunque el STT no la oiga.
- "Una automatización" es largo para el cartel: tamaño de letra que entre en el 80 % seguro.
