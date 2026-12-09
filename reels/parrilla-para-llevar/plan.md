> **Estado (09-12, constructor):** construido (pasos 3-9 + portada). 45,97 s · parte 2 + cierre 23,0 s (50 %) · check 0
> errores · 2 pasadas de snapshots · portada.png lista. Recortes contra el guion: ver NOTAS-constructor.md. Falta: render
> (paso 10) y revisión independiente.

# parrilla-para-llevar · plan · RESTAURANTES Y PARRILLAS, dolor + solución (3D real), ~45 s

**De qué trata.** Domingo, 12:30, la parrilla de Raúl a pleno con los pedidos para llevar. Fabián, con el tubo del
teléfono de pared entre la oreja y el hombro, anota en servilletas: **"Dos de asado y un chorizo. ¿A nombre de quién?"**
/ **"Martínez."**; riiing: **"¿A nombre de quién?… Martínez."**; riiing: **"¿También Martínez?"** / Raúl, sin mirar:
**"Preguntale el segundo apellido."**. Riiing, riiing: **"Descolgalo."** El tubo queda colgando del cable; en el celular
de Ana Martínez, "Parrilla Raúl · ocupado" seis veces. 13:20: la fila en la puerta (40 minutos), el asado listo desde
12:55 secándose en la parrilla, tres bandejas de aluminio con la tapa que dice "MARTÍNEZ". Fabián: **"¿Martínez?"** y
levantan la mano dos Martínez y un señor: **"Yo soy Pérez. Pero ya me da igual."** Fabián se la da. Raúl cuelga el tubo,
suena al instante: **"¡Por fin! Soy Martínez. ¿Y mi pedido?"** / pausa, Pérez se va saludando con la bolsa /
**"Se lo llevó Pérez."** (pedido rehecho: $ 1.900 otra vez a la parrilla; 40 minutos descolgado: "¿cuántos no
pudieron pedir?"). Cartel **"Unos pedidos online más tarde…"**. Parte 2: el mismo domingo 12:30, el teléfono callado,
la pantalla de pedidos al lado: **"Tres Martínez."** / **"¿Segundo apellido?"** / **"Nombre, hora y pagado."**; Pérez
pide desde el link (menú con fotos, retiro 13:00, paga); Raúl cocina por hora de retiro: **"Una menos cuarto: cuatro de
asado."**; Fabián levanta el tubo, escucha el tono, lo cuelga; 13:00, sin fila: **"Pérez."** / **"Carlos Pérez, la
una."** / **"¿La mía, mía?"** / **"Con nombre y apellido."**; panel del domingo (14 pedidos entre 12:50 y 13:30, la hora
en que antes daba ocupado); suena el teléfono una vez: **"Soy Martínez. ¿Y mi pedido?"** / **"Mirá el celular."** y le
vibra "Tu pedido está listo". Cierre: Raúl a cámara, **"Comentá LLEVAR…"**.

- **Producto: pedidos online para llevar** (tienda online / sistema a medida; NO es agente de IA y no se lo llama así,
  ni "bot"). El cliente pide desde un link en el celular: menú con fotos y precios, elige la franja de retiro y paga
  online; el pedido cae en la pantalla de la parrilla ordenado por hora de retiro, con nombre y apellido y lo que lleva;
  cuando el pedido está pronto, sale solo el aviso "Tu pedido está listo" por WhatsApp; panel del domingo para el dueño.
  Se nombra en la línea chica final y en `descripcion.txt`. El cartel nunca dice "Scalerics". Sin nombres de apps ni
  medios de pago en pantalla ("Pagar" a secas; el aviso es un chat genérico, sin logo).
- **Estructura:** parte 1 20,2 s + cartel 2,2 s + parte 2 19,5 s + cierre 3,4 s = 45,3 s. Parte 2 + cierre = 22,9 s
  (50,6 %). Si las tomas alargan la parte 1, se recorta P2 (inserto del celular de Ana, mínimo 1,6 s) y el primer
  "¿A nombre de quién?… Martínez." (02) pasa a burbuja muda con el ring; nunca la pausa antes de "Se lo llevó Pérez." ni
  la tercera mano de Pérez. En la parte 2, lo primero que sale si falta lugar es 17-fabian "Con nombre y apellido.".
- **Nadie queda mal parado:** Fabián hace lo que puede con un teléfono y una birome; Pérez es un señor cansado y
  simpático (se resigna con humor, no se aprovecha: lleva 40 minutos en la puerta); Ana tiene razón; Raúl es seco pero
  generoso. El chiste es contra la servilleta y el teléfono de línea, no contra los clientes.
- Proyecto 3D con `gen.mjs` + `assets/tres.js` + `assets/personajes.js` copiados de `reels/parrilla-fin-de-ano` (mismo
  set: brasas, brasero, campana, mostrador, puerta con campanita, lámparas, mesas). **De día de domingo** (luz de
  mediodía por la ventana, pocas mesas ocupadas en el salón: el movimiento es de los que retiran). Sacar la mesa larga,
  el cajón de carnicería, la pizarra con texto de fin de año y la credencial de Leandro. La **pantalla de pedidos** de la
  parte 2 sale de la pantalla de comandas de `reels/parrilla-comanda` (mismo soporte, interfaz nueva).

## Voces
Raúl **Iapetus** · Fabián **Achird** (los de siempre en la serie de la parrilla) · Pérez **Enceladus** (nuevo; señor
uruguayo de ~55, cansado y simpático, voz con aire) · Ana Martínez **Aoede** (nueva en la parrilla; solo por teléfono:
pasarla por un filtro de línea, highpass 300 Hz + lowpass 3400 Hz, para que se entienda que es la llamada) · cartel
**Rasalgethi** (toma nueva: "Unos pedidos online más tarde."; no hay audio viejo con este texto).

| archivo · texto | quién | ~dur | uso |
|---|---|---|---|
| 01a-fabian · "Dos de asado y un chorizo. ¿A nombre de quién?" | Fabián | 2,3 s | P1 (tubo en el hombro, rápido) |
| 01b-fabian · "Martínez." | Fabián | 0,6 s | P1 (repite lo que le dicen, escribiendo) |
| 02-fabian · "¿A nombre de quién?… Martínez." | Fabián | 1,8 s | P1 (más cansado; la pausa es la respuesta que no oímos) |
| 03-fabian · "¿También Martínez?" | Fabián | 0,9 s | P1 (incrédulo, la birome en el aire) |
| 04-raul · "Preguntale el segundo apellido." | Raúl | 1,5 s | P1b (seco, sin darse vuelta, la pinza en la mano) |
| 05-raul · "Descolgalo." | Raúl | 0,7 s | P2 (harto, corto) |
| 06-fabian · "¿Martínez?" | Fabián | 0,6 s | P3 (en voz alta hacia la puerta, bandeja en alto) |
| 07-perez · "Yo soy Pérez. Pero ya me da igual." | Pérez | 2,1 s | P3, el remate (tranquilo, resignado, sin enojo) |
| 08a-ana · "¡Por fin!" | Ana | 0,5 s | P4 (al teléfono, alivio con fastidio) |
| 08b-ana · "Soy Martínez. ¿Y mi pedido?" | Ana | 1,5 s | P4 y Q6 (el mismo audio) |
| 09-raul · "Se lo llevó Pérez." | Raúl | 1,0 s | P4, remate del remate (seco, mirando la puerta) |
| 10-narrador · "Unos pedidos online más tarde." | narrador | 2,1 s | cartel |
| 11-fabian · "Tres Martínez." | Fabián | 0,8 s | Q1 (leyendo la pantalla, tranquilo) |
| 12-raul · "¿Segundo apellido?" | Raúl | 0,8 s | Q1 (por costumbre) |
| 13-fabian · "Nombre, hora y pagado." | Fabián | 1,3 s | Q1 (media sonrisa) |
| 14-raul · "Una menos cuarto: cuatro de asado." | Raúl | 1,6 s | Q3 (leyendo la pantalla, poniendo las tiras) |
| 15-perez · "Pérez." | Pérez | 0,5 s | Q4 |
| 16-fabian · "Carlos Pérez, la una." | Fabián | 1,1 s | Q4 (le da la bolsa sin buscar) |
| 17-perez · "¿La mía, mía?" | Pérez | 0,9 s | Q4 (sorprendido, contento) |
| 18-fabian · "Con nombre y apellido." | Fabián | 1,1 s | Q4 (callback del segundo apellido) |
| 19-raul · "Mirá el celular." | Raúl | 0,8 s | Q6 (tranquilo, mirando la pantalla) |
| 20-raul · "Comentá llevar y te mando cómo funciona para tu parrilla." | Raúl | 3,0 s | cierre |

Ojo con el STT: "Martínez" (puede salir "martinez" sin tilde: aceptarlo), "Pérez", "descolgalo" (no "descolgado"),
"apellido", "una menos cuarto", "LLEVAR" (generar en minúscula, como la 17 de parrilla-fin-de-ano). "¿La mía, mía?" tiene
que sonar a doble "mía" con la segunda más baja; si la toma lo dice como una sola palabra, regenerar con el tono.

## Personajes
- **Raúl = `ELENCO.raul`** (camisa navy, delantal crema, pinza). Parte 1 siempre en la parrilla, sudando, de espaldas o
  de 3/4; P1b primer plano seco sin darse vuelta del todo; P4 con el tubo del teléfono en la mano, mirando la puerta.
  Parte 2 tranquilo, media sonrisa, lee la pantalla de pedidos.
- **Fabián = `ELENCO.fabian`** (chaleco navy). P1 con el tubo entre la oreja y el hombro, birome y servilleta; P3 en la
  puerta con la bandeja de aluminio en alto; Q1 frente a la pantalla de pedidos; Q4 en el mostrador con las bolsas.
- **Pérez = `ELENCO.perez`** (NUEVO, mismo estilo del módulo): ~55, canoso con entradas, bigote corto gris, chomba
  celeste apagado, bermuda beige, gorrita navy sin logo, las manos en los bolsillos. Cara de paciencia infinita.
- **Ana Martínez:** NO aparece en cuerpo: solo su voz y su celular (inserto con mano genérica). Así no se suma un
  personaje.
- **Los dos Martínez de la puerta** (Jorge y Luis, sin voz) y la fila: extras del módulo (`crearComensal` y variantes de
  Héctor, Nico, Jimena, Mariana) en ropa de domingo de verano. NO usar Walter, Susana, Graciela ni Leandro.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-6,6 | Plano medio desde el salón: Fabián de 3/4 en primer plano con el tubo en el hombro, el teléfono de pared a la izquierda, Raúl atrás en la parrilla con humo. Push-in corto a la servilleta en "Martínez." y vuelta. Cuadro 0 con todo en escena. | **Teléfono de pared** beige con cable en espiral estirado; **servilletas** de papel blanco con birome azul ("2 ASADO 1 CHORIZO · MARTÍNEZ", canvas Caveat); otras servilletas apiladas debajo de un salero para que no vuelen. Parrilla con **brasas**, **tiras de asado** y **chorizos** (`crearTira`, existe). | "PARRILLAS" 130 px + chip "Domingo, 12:30." desde el cuadro 0. Burbujas de Fabián. Con cada ring, una onda chica arriba del teléfono (pop). |
| **P1b** 6,6-8,2 | Primer plano de Raúl de 3/4, la pinza dando vuelta un chorizo; no mira a Fabián. | Pinza, chorizos. | Burbuja de Raúl. |
| **P2** 8,2-10,8 | (a) el teléfono suena dos veces, Fabián lo descuelga y deja el tubo colgando del cable, balanceándose (péndulo, 2-3 vaivenes) · (b) inserto del celular de Ana (≥ 60 %), mano genérica. | Tubo colgando (función del tiempo, amortiguado). Celular (`crearCelular`). | Celular: "Llamadas · Parrilla Raúl" con 6 filas "12:52 ocupado · 12:58 ocupado · 13:04 ocupado…" (rojo apagado). Rótulo: "Teléfono descolgado: 12:50 a 13:30". |
| **P3** 10,8-15,2 | General desde atrás del mostrador hacia la puerta: la fila hasta la vereda; corte a la parrilla (las tiras ya negras en un costado); vuelta a la puerta, plano medio de las tres manos. | **Bandejas de aluminio** para llevar con **tapa de cartón** escrita con marcador "MARTÍNEZ" (tres iguales, apiladas en el mostrador), bolsa de papel madera. Fila de 6 extras. Las tiras de asado del costado de la parrilla más oscuras que las de P1. | Chip "Domingo, 13:20.". Rótulos de a uno: "Esperando en la puerta: 40 min" · con guía a las tiras: "Listo a las 12:55: se seca" (rojo apagado). Burbujas. |
| **P4** 15,2-20,2 | Raúl va al teléfono y cuelga el tubo; suena al instante (corte seco, golpe de humor); plano medio de Raúl con el tubo en la oreja; contraplano a la puerta: Pérez se va saludando con la bolsa (la tapa "MARTÍNEZ" a la vista); pausa en Raúl. | Tubo en la mano de Raúl; Pérez con la bolsa; puerta con campanita (`PUERTA_HOJA`). | Burbuja de Ana con icono de teléfono (sin cara). Después del remate, nunca encima, rótulos rojos de a uno: "Pedido de Ana Martínez: otra vez a la parrilla · $ 1.900" · "40 minutos descolgado: ¿cuántos no pudieron pedir?". Stinger. |
| **Cartel** 20,2-22,4 | - | - | Time card verde con manchas y burbujas: "Unos pedidos" / "online" / "más tarde…". El de parrilla-fin-de-ano con el texto nuevo. |
| **Q1** 22,4-26,1 | El encuadre del cuadro 0 (callback visible): Fabián ahora frente a la pantalla de pedidos, el teléfono de pared quieto al lado; Raúl en la parrilla; push-in a la pantalla. | **Pantalla de pedidos** (la de parrilla-comanda) en la pared junto al teléfono. Servilletas: una sola, debajo del salero, sin escribir. | Chip "Domingo, 12:30.". Pantalla "Para llevar · hoy" ordenada por hora: "12:45 · Jorge Martínez · 1 vacío + morcilla · pagado ✓" · "13:00 · Luis Martínez · 2 asado · pagado ✓" · "13:00 · Carlos Pérez · 2 asado + chorizo · pagado ✓" · "13:15 · Ana Martínez · 2 asado + chorizo · pagado ✓". Burbujas. |
| **Q2** 26,1-29,5 | Inserto del celular de Pérez (≥ 65 %), su mano con la gorrita al borde; whoosh de pantalla en pantalla. Sin voz. | Celular. | "Parrilla Raúl · Para llevar" · menú con fotos: "Asado $ 800" · "Vacío $ 850" · "Chorizo $ 300" · "Morcilla $ 300" · "Provoleta $ 450" → carrito "2 asado + 1 chorizo · $ 1.900" → "Retiro: 12:45 · **13:00** · 13:15" → botón "Pagar" → "Pedido confirmado ✓ · Carlos Pérez · retirás a las 13:00". Rótulo "Pide desde un link: menú, hora de retiro y pago". |
| **Q3** 29,5-32,7 | Plano por encima del hombro de Raúl: la pantalla a la izquierda, la parrilla a la derecha; pone 4 tiras justas; corte corto a Fabián que levanta el tubo del teléfono de pared, escucha el tono y lo cuelga (gag mudo, 0,8 s). | Tiras que entran a la parrilla (4), pantalla, teléfono. | Pantalla agrupada por hora: "12:45 → 4 asado · 1 vacío · 1 morcilla" · "13:00 → …" · al terminar: "12:45 · Jorge Martínez · Listo ✓ → Aviso enviado: Tu pedido está listo". Rótulo "La parrilla cocina por hora de retiro: nada se seca". |
| **Q4** 32,7-36,7 | El encuadre de P3 (callback): la puerta sin fila, Pérez entra; dos tiros Pérez / Fabián en el mostrador. | **Bolsa de papel madera** con **etiqueta impresa** "Carlos Pérez · 13:00 · pagado ✓" y la bandeja de aluminio con su tapa. Estante de bolsas listas, cada una con su etiqueta. | Chip "Domingo, 13:00.". Burbujas. Rótulo verde: "Espera en la puerta: 0 min". |
| **Q5** 36,7-39,1 | Push-in a la tablet de Raúl en el mostrador (≥ 70 %). Sin voz. | Tablet (la de resto-reservas). | Panel **"Domingo · para llevar"**: "46 pedidos · $ 87.400" · "De 12:50 a 13:30: 14 pedidos · $ 26.600" · "Pedidos cambiados: 0" · "Llamadas: 1". Rótulo "14 pedidos a la hora en que antes daba ocupado". |
| **Q6** 39,1-41,9 | Suena el teléfono de pared (una vez); Raúl atiende con la pinza en la otra mano; inserto del celular de Ana que vibra. | Teléfono, celular de Ana. | Burbuja de Ana con icono de teléfono. Celular: chat genérico "Parrilla Raúl: Ana, tu pedido está listo. Retirás a las 13:15 ✓". |
| **Cierre** 41,9-45,3 | Raúl a cámara, plano medio, la parrilla y la pantalla de pedidos atrás. | Pinza en la mano. | Tarjeta "Comentá" / "LLEVAR" (recuadro verde) / "y te mando cómo funciona para tu parrilla" desde "Comentá" · línea chica "Pedidos para llevar desde el celular, con hora de retiro y pago · scalerics.com". |

## Objetos nuevos (específicos, que no se confundan con otra cosa)
- **Teléfono de pared:** aparato beige de línea, con teclado, el tubo con cable en espiral (extrusión de una hélice) que
  se estira hasta el hombro de Fabián. ¿Se confunde? No: el cable en espiral es el teléfono del boliche de toda la vida.
  El tubo colgando y balanceándose es el plano del dolor.
- **Servilletas de papel:** cuadradas, blancas, con borde calado, manchadas de grasa, con letra de birome azul (canvas
  Caveat): "2 ASADO 1 CHORIZO · MARTÍNEZ", "1 VACÍO 1 MORCILLA · MARTÍNEZ", "2 ASADO · MARTÍNEZ?". Debajo de un salero.
- **Bandejas de aluminio para llevar** con tapa de cartón blanco y el apellido escrito con marcador negro grueso, las tres
  "MARTÍNEZ". Bolsa de papel madera con manijas.
- **Pantalla de pedidos** (parte 2): la de comandas de parrilla-comanda en la pared junto al teléfono, con la interfaz
  nueva ordenada por hora de retiro.
- **Etiqueta impresa** de la bolsa en la parte 2 (callback de la tapa escrita a mano).
- Se reutiliza sin tocar: set de la parrilla, brasero, campana, mostrador, puerta con campanita, lámparas, mesas,
  `crearTira`, `crearCelular`, `crearGlobo`, `crearRotulo`, `crearGuia`, `crearTarjeta`, insertos de celular, tablet.

## Interfaz: reglas
- Pantallas canvas en Lexend, textos ≥ 36 px en el cuadro final; horas, montos y números en mono. Rojo apagado
  `#c7655b` SOLO para el problema ("ocupado", "40 min", "se seca", "$ 1.900", "¿cuántos no pudieron pedir?"); verde
  `#5ce611` para lo resuelto (✓, "pagado", "Listo", "0 min", "14 pedidos", LLEVAR). Sin logos, sin nombres de apps ni de
  medios de pago: "Pagar" a secas; el aviso es un chat genérico.
- Cada rótulo ≥ 1,2 s en pantalla, uno por vez, sin pisar burbujas ni caras.
- Coherencia de datos: asado $ 800, vacío $ 850, chorizo $ 300, morcilla $ 300, provoleta $ 450; "2 asado + chorizo" =
  $ 1.900; teléfono descolgado 12:50 a 13:30 (40 min); espera en la puerta 40 min; asado listo 12:55; parte 2: 46 pedidos
  · $ 87.400 (ticket promedio $ 1.900), 14 entre 12:50 y 13:30 · $ 26.600; Ana retira 13:15, Pérez 13:00, Jorge 12:45.

## SFX (de `assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- P1: `fuego` y `chisporroteo` (la parrilla) de fondo, `salon` bajo, `birome` al escribir, **`bsb-ring`** (copiado de
  reels/contable-honorarios: "Phone Ring #5", BigSoundBank, CC0) cortado a un ring por golpe, `pop` (título, burbujas).
- P2: `bsb-ring` × 2, `k-plastico` (el tubo que cae y queda colgando), `k-tono` como tono de ocupado en el inserto (si
  no convence, uno real CC0 de "busy signal" y anotarlo en fuentes.md), `glitch-1` suave con las filas "ocupado".
- P3: `salon`, `campanita`, `k-metal-liviano-2` (la bandeja de aluminio), `k-page-turn`/`k-plastico` (la bolsa de
  papel), `pop` por burbuja y por mano levantada.
- P4: `k-metal-click` (cuelga el tubo) y `bsb-ring` pegado, `campanita` cuando sale Pérez; la música baja 0,5 s antes de
  "Se lo llevó Pérez."; nada encima del remate; `stinger`.
- Cartel: `whoosh` + `pop` por palabra. Q1: `fuego` bajo, `k-tick-1` por pedido que entra a la pantalla.
- Q2: `key-press` por toque, `cero`/`notification` en "Pedido confirmado ✓". Q3: `chisporroteo` al poner las tiras,
  `ding` en "Listo ✓", `notification` en "Aviso enviado"; `k-tono` corto cuando Fabián escucha el tono.
- Q4: `campanita`, bolsa. Q5: `k-tick-2` por número del panel. Q6: `bsb-ring` una vez, `vibra` en el celular de Ana.
  Cierre: `pop` (tarjeta). Música `bgm/pizzicato`, cortada seca en el stinger; más llena en la parte 2.

## Portada (propuesta)
Cuadro de **P3/P4** con fondo limpio y cámara propia: la puerta con la fila, las tres manos levantadas (los dos Martínez
y Pérez) y Fabián de espaldas con la bandeja "MARTÍNEZ" en alto, llenando la mitad de arriba. `chica` "Domingo, 13:20." ·
`grande` "¿Y mi pedido?" (lo que el dueño escucha, entre signos, 3 palabras) · `sello` "PARRILLAS". Copiado el
`portada.json` de `anotamelo` (t estimado 13,6; afinarlo con la tira del render).

## Riesgos para el constructor
- Que se lea "MARTÍNEZ" tres veces: las tapas de las bandejas y las servilletas con el apellido grande (≥ 60 px en
  cuadro); si no se ve que son tres Martínez, "Preguntale el segundo apellido." y las tres manos no pegan.
- Que se entienda que Pérez NO es Martínez: la burbuja de "Yo soy Pérez" grande y Fabián que duda medio segundo antes de
  darle la bolsa. Que se vea la tapa "MARTÍNEZ" en la bolsa que se lleva en P4.
- El teléfono de pared con el cable en espiral: cable que no atraviese a Fabián ni el mostrador; el tubo colgando con
  un péndulo amortiguado (función pura del tiempo).
- Continuidad: parte 1 con servilletas y bandejas escritas a mano; parte 2 sin servilletas escritas, con la pantalla y
  las etiquetas impresas. De día los dos (domingo al mediodía): luz de ventana.
- Fila de 6 extras en la puerta: que no se atraviesen entre ellos ni con la puerta (grilla fija con semilla).
- Parte 1 con 11 parlamentos en 20,2 s: tomas rápidas (atempo hasta 1,15) y burbujas cortas; los rings son golpes de
  ritmo, no tiempo muerto.
