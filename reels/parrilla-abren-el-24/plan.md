# parrilla-abren-el-24 · plan plano por plano · RESTAURANTES Y PARRILLAS, dolor + solución (3D real), ~42 s

**De qué trata.** Sábado 12 de diciembre, 21:30, la parrilla de Raúl llena. Raúl, con la pinza en una mano y un chorizo
pinchado en el tenedor en la otra, no puede tocar el celular apoyado en el borde de ladrillo de la parrilla, que vibra
sin parar: "¿Abren el 24?", "¿Hasta qué hora?", "¿Hacen para llevar?", "¿Cuánto el kilo de asado?". Les contesta EN VOZ
ALTA, en fila: **"Sí. Hasta las diez. Sí. Mil cuatrocientos."** Fabián, con cuatro platos: **"Raúl, no te escucha."** /
**"Contestale vos."** / **"¿Con qué mano?"**. A las 23:50 son 47 sin contestar. Domingo 1:40, el salón vacío: Raúl
contesta todo de una ("¡Sí, abrimos el 24! ¿Te guardo?") y le llueven "ya encargué"; nota de voz de Walter: **"Raúl, ya
encargué. ¿Y vos qué hacés el 24?"** / pausa / la pizarra de ENCARGOS con 3 renglones / **"Ahora, nada."** (11 × $ 4.200
= $ 46.200 que encargaron en otro lado). Remate del remate: "¿Abren el 31?" / **"Sí."** (al aire) / **"No te
escucha."**. Cartel **"Un agente de IA más tarde…"**. Parte 2 (más de la mitad): el mismo sábado, el agente contesta cada
pregunta al instante con los datos reales (horario de fiestas, para llevar, precio del kilo); Raúl arranca **"Sí. Hasta
las…"** / **"Ya le contestó."** / **"Me ganó de mano."**; el chat de Walter: encargo de 12 con hora y cantidad
confirmado; la tablet "Encargos · 24 de diciembre" se llena (3 → 38) y aparte la tarjeta "Para vos, Raúl" (el lechón
entero); domingo 1:40, el MISMO audio de Walter: **"Es tu asado."** Cierre: Raúl a cámara, **"Comentá FIESTAS y te mando
cómo funciona para tu parrilla."**

- **Producto: agente de IA** en el WhatsApp e Instagram de la parrilla (chat genérico): contesta al instante con el
  **horario de fiestas** (24 de 11 a 22, 31 de 11 a 20, solo para llevar), **menú y precios**, sugiere cantidades, **toma
  el encargo con hora de retiro y cantidad**, lo deja en el **panel de encargos** por hora y **le pasa al dueño solo lo
  que es para él** (lechón entero, fuera de menú). Se dice "agente de IA" en el cartel, en el encabezado del chat
  ("Parrilla Raúl · agente de IA"), en la línea chica final y en `descripcion.txt`. Nunca bot ni chatbot. El cartel nunca
  dice "Scalerics".
- **Estructura:** parte 1 **17,6 s** + cartel **2,4 s** + parte 2 **18,5 s** + cierre **3,5 s** = **~42,0 s**. Parte 2 +
  cierre = 22,0 s (52 %). Si las tomas estiran la parte 1, recortar primero P3 (montaje mudo, mínimo 1,4 s) y la cascada
  de "ya encargué" de P4; nunca la pausa antes de "Ahora, nada." (≥ 0,5 s) ni la de antes de "No te escucha." de P5.
  Medir que el cartel arranque antes de los 18 s y que parte 2 + cierre duren ≥ 21 s. Si se pasa de 45 s, sale el
  "¿Abren el 31?" mudo del final de Q4.
- **Base técnica:** proyecto 3D con `gen.mjs` + `assets/tres.js` + `assets/personajes.js` copiados de
  `reels/parrilla-fin-de-ano` (el último set de NOCHE de la parrilla: brasas, brasero, campana, mostrador, pizarra de
  tiza, puerta con campanita, lámparas, mesas con mantel a cuadros, comensales, sillas, `crearCelInserto`, `crearGlobo`,
  `crearRotulo`, `crearGuia`, tablet). Sacar la mesa larga de 30 y el cajón de asado de fin-de-ano. Personajes:
  `ELENCO.raul`, `ELENCO.fabian`; Walter (`ELENCO.walter`) no aparece en cuerpo, solo nota de voz y nombre en el chat.
- **Nadie queda mal parado:** Raúl trabaja (no deja en visto por vago: no tiene manos) y contesta a todos apenas puede;
  Walter es cariñoso y pregunta por las fiestas de Raúl; Fabián lo banca. El chiste es contra la situación: el celular no
  escucha y diciembre no espera. La otra parrilla no se nombra ni se muestra.
- **Sin marcas:** "Parrilla Raúl" inventado, chat genérico (burbujas crema/navy, nada del verde de ninguna app), celular
  y tablet sin logo, sifones y botellas sin etiqueta.

## Voces (Gemini TTS; tonos en `partes/lineas.tsv`, generar con `TOMAS="a b c" bash partes/reintentar.sh`)
Raúl **Iapetus** · Fabián **Achird** · Walter **Umbriel** (los de siempre en la serie) · cartel **Rasalgethi**: audio
REUSADO de `reels/abren-hoy-completo/assets/voice/narrador.wav` ("Un agente de IA más tarde", como resto-reservas); el
`09-narrador.txt` queda solo por si hace falta regenerarlo.

| archivo · texto | quién | ~dur | uso |
|---|---|---|---|
| 01-raul · "Sí. Hasta las diez. Sí. Mil cuatrocientos." | Raúl | 2,6 s | P1 (cada respuesta en su burbuja) |
| 02-fabian · "Raúl, no te escucha." | Fabián | 1,1 s | P2 |
| 03-raul · "Contestale vos." | Raúl | 0,8 s | P2 |
| 04-fabian · "¿Con qué mano?" | Fabián | 0,8 s | P2 |
| 05-walter · "Raúl, ya encargué. ¿Y vos qué hacés el veinticuatro?" | Walter | 2,6 s | P4 y Q4 (el MISMO audio) |
| 06-raul · "Ahora, nada." | Raúl | 0,9 s | P4, el remate |
| 07-raul · "Sí." | Raúl | 0,4 s | P5 |
| 08-fabian · "No te escucha." | Fabián | 0,8 s | P5, remate del remate |
| 09-narrador · "Un agente de IA más tarde." | narrador | 2,4 s | cartel (reusado) |
| 10-raul · "Sí. Hasta las..." | Raúl | 0,9 s | Q1 (se corta seco) |
| 11-fabian · "Ya le contestó." | Fabián | 0,8 s | Q1 |
| 12-raul · "Me ganó de mano." | Raúl | 0,9 s | Q1 |
| 13-raul · "Es tu asado." | Raúl | 0,6 s | Q4 |
| 14-raul · "Comentá fiestas y te mando cómo funciona para tu parrilla." | Raúl | 3,0 s | cierre (FIESTAS en mayúsculas en pantalla) |

Subtítulos: en pantalla los números van en cifras ("24", "$ 1.400") aunque la voz diga "veinticuatro". Ojo STT: "Comentá"
(acento), "mano" y "nada"; si "Mil cuatrocientos" sale corrido, aceptarlo (las burbujas lo dicen igual).

## Paleta y set (para "Hechos")
La parrilla de noche de la serie (paredes navy claro `#16243d`, madera oscura `#3b2a20`, manteles crema `#efeee5` a
cuadros navy, lámparas de chapa navy con luz crema, brasas `#d9772f` apagado como único naranja). Lo nuevo: **el
celular apoyado de pie contra el borde de ladrillo de la parrilla** (protagonista, con el humo pasando adelante), **las
burbujas de chat 3D** encima (crema las de los clientes, navy con "agente de IA" las del agente, crema con borde navy y
cola hacia Raúl las que dice él en voz alta), **el contador "Sin contestar"** (rojo apagado en la parte 1, verde en 0 en
la parte 2), **la pizarra de tiza "ENCARGOS 24/12"**, la **tablet de encargos** y el salón de madrugada con sillas
arriba y la mitad de las lámparas apagadas. Fondo de chips y rótulos navy `#0b1220`.

## Plano por plano (segundos objetivo; el constructor los ajusta a las tomas)

### Parte 1 · el problema (0,0-17,6)
| plano | t | qué se ve (objetos 3D) | cámara | audio |
|---|---|---|---|---|
| P1a | 0,0-2,4 | **Cuadro 0:** "PARRILLAS" gigante arriba + chip "Sábado 12, 21:30.". La parrilla a pleno (tiras de asado, 6 chorizos, provoleta, brasas, humo en planos), Raúl detrás con la pinza (der.) y un chorizo pinchado en el tenedor (izq.), comensales desenfocados al fondo. En el borde de ladrillo, el **celular de pie** (≥ 25 % del alto) con la burbuja "¿Abren el 24?" ya en pantalla; contador "Sin contestar: 1". | general 3/4 desde el salón, a la altura del mostrador, push-in lento hacia el celular | salón, chisporroteo, vibra |
| P1b | 2,4-4,6 | Pop de 3 burbujas (cada 0,4 s) sobre el celular: "¿Hasta qué hora?", "¿Hacen para llevar?", "¿Cuánto el kilo de asado?" (contador 4). Raúl, mirando la carne, contesta: cada respuesta ("Sí." · "Hasta las 22." · "Sí." · "$ 1.400.") sale de su boca en una burbuja crema chica que vuela al celular, **rebota en la pantalla y cae al humo** (pop + golpecito). | plano medio de Raúl con el celular en primer plano a la izquierda (≥ 40 % del cuadro entre los dos) | 01-raul, pop ×4, vibra |
| P2a | 4,6-6,4 | Fabián entra por la derecha con **cuatro platos** (dos por brazo, con tira y papas). El celular vibra: contador 9. | plano de dos, Raúl y Fabián, celular entre ellos | 02-fabian, 03-raul |
| P2b | 6,4-8,2 | Contraplano: Fabián levanta un poco los brazos con los platos, cara obvia. | plano medio de Fabián desde atrás de la parrilla (humo en primer plano) | 04-fabian |
| P3 | 8,2-10,0 | Montaje mudo de tres golpes: el celular en primer plano vibrando, contador 9 → 23 → 47 (cada número con pop); burbujas que entran y se apagan en gris: "¿Hola?", "¿Están?", "Bueno, gracias igual"; chip "Sábado, 23:50.". | primer plano del celular, tres empujes cortos de cámara | vibra ×3, tick del contador |
| P4a | 10,0-11,8 | Chip "Domingo, 1:40.". El salón vacío, **sillas arriba** de las mesas, la mitad de las lámparas apagadas, brasas casi apagadas. Raúl sentado en un banco del mostrador con el celular en las dos manos; atrás la **pizarra "ENCARGOS 24/12"** con 3 renglones de tiza. Inserto del celular (≥ 60 %): escribe "¡Sí, abrimos el 24! ¿Te guardo?" → enviar; caen 4 respuestas en cascada, rojo apagado: "Ya encargué, gracias" · "Gracias, ya está" · "Ya encargué en otro lado" · "Ya encargué, igual gracias". | general del salón vacío → corte (o grúa) al inserto | tecleo, whoosh enviar, pop ×4 |
| P4b | 11,8-15,0 | Entra la nota de voz "Walter · 1:41" (onda verde que avanza) mientras se oye; pausa; Raúl levanta la vista a la pizarra de 3 renglones; primer plano de Raúl. Después: rótulos rojo apagado, de a uno: "Encargos del 24: 3" · "Encargaron en otro lado: 11 × $ 4.200 = $ 46.200". | inserto → plano de la pizarra por encima del hombro → primer plano de Raúl (push-in corto en la pausa) | 05-walter, silencio, 06-raul, golpe grave suave en cada rótulo |
| P5 | 15,0-17,6 | Remate del remate: Fabián baja sillas al fondo. El celular, en el mostrador, vibra: burbuja "¿Abren el 31?". Raúl, sin tocarlo: "Sí." (su burbuja rebota otra vez en la pantalla). Fabián, sin mirar, con una silla en la mano. | plano de dos desde la punta del mostrador, celular en primer plano | vibra, 07-raul, 08-fabian, stinger |

### Cartel (17,6-20,0)
Time card de siempre (fondo verde de marca con manchas y burbujas, letras que rebotan): **"Un agente de IA" / "más
tarde…"**. Entrada girando desde el último cuadro de P5, salida con iris al primer cuadro de Q1. Audio reusado.

### Parte 2 · la solución (20,0-38,5)
| plano | t | qué se ve (objetos 3D) | cámara | audio |
|---|---|---|---|---|
| Q1a | 20,0-22,4 | Chip "Sábado 12, 21:30.". **El MISMO encuadre del cuadro 0** (callback): Raúl con la pinza y el chorizo, el celular de pie en el ladrillo. Las mismas burbujas entran y **cada una trae su respuesta al instante** en burbuja navy con "agente de IA": "¿Abren el 24?" → "¡Hola! El 24 abrimos de 11 a 22, solo para llevar." · "¿Cuánto el kilo de asado?" → "Asado $ 1.400 el kilo. ¿Para cuántos?". Contador **"Sin contestar: 0"** en verde, quieto aunque entren mensajes. | general 3/4, push-in al celular | salón, vibra, pop + ding suave por respuesta |
| Q1b | 22,4-24,6 | Raúl arranca "Sí. Hasta las…" (su burbuja sale y se frena en el aire, se desinfla), mira el celular ya contestado; Fabián pasa con los cuatro platos y señala con el mentón; Raúl, media sonrisa, vuelve a la carne. | plano de dos (el de P2a, callback) | 10-raul, 11-fabian, 12-raul |
| Q2 | 24,6-28,6 | Inserto del celular a casi toda la pantalla (≥ 65 %), encabezado **"Parrilla Raúl · agente de IA"**: Walter "Raúl, ¿abren el 24? Somos 12." → agente "¡Hola, Walter! El 24 abrimos de 11 a 22, para llevar. Para 12 te sugiero 5 kg de asado y 12 chorizos: $ 10.600. ¿A qué hora retirás?" → Walter "20:00" → tarjeta "Encargo confirmado ✓ · jueves 24 · 20:00 · Walter · 12 personas". Rótulo con guía: "Contesta con tus horarios y precios, y toma el encargo con hora y cantidad". | push-in sobre el celular; cada burbuja nueva empuja la anterior hacia arriba | tecleo, pop, ding en el ✓ |
| Q3 | 28,6-32,8 | La **tablet** de Raúl apoyada en la pizarra, panel **"Encargos · 24 de diciembre"**: franjas 18:00 · 19:00 · 20:00 · 21:00 que se llenan en cascada con tildes verdes (nombres y cantidades inventados; "Walter · 12 · 20:00 ✓" en la de las 20), contador arriba **"Encargos: 3 → 38"**, abajo **"Asado a pedir: 114 kg"**. Entra aparte una tarjeta crema **"Para vos, Raúl · Lechón entero para el 31 · no está en el menú: lo decidís vos"**. Rótulo: "Te pasa solo lo que es para vos". Al final, contraplano corto: Raúl la mira de reojo y sigue con la pinza. | travelling desde el celular a la tablet (sin corte), push-in a la tarjeta | ticks en cascada, pop de la tarjeta |
| Q4a | 32,8-35,4 | Chip "Domingo, 1:40.". **El MISMO encuadre de P4** (sillas arriba, lámparas a medias), pero Raúl tranquilo en el mostrador con la tablet llena; Fabián borra los 3 renglones de la pizarra y escribe **"38"** grande. El celular: "Sin contestar: 0". Llega la nota de voz de Walter (el MISMO audio). | general del salón → plano medio de Raúl | tiza, 05-walter |
| Q4b | 35,4-38,5 | Raúl, media sonrisa: "Es tu asado." Rótulos verdes de a uno: "Encargos del 24: 38 ✓" · "38 × $ 4.200 = $ 159.600". El celular vibra "¿Abren el 31?" y se contesta solo al instante: "Sí: el 31 de 11 a 20, para llevar. ¿Te anoto?"; Raúl ni lo mira. | primer plano de Raúl → plano del celular en el mostrador | 13-raul, ding ×2, vibra |
| cierre | 38,5-42,0 | Raúl a cámara detrás de la parrilla, la pinza en la mano, el celular de pie contestando solo atrás (burbujas navy que entran). Tarjeta debajo de la cara desde "Comentá": "Comentá" / **"FIESTAS"** (recuadro verde de selección) / "y te mando cómo funciona para tu parrilla". El último 1,5 s, abajo, chico: "Un agente de IA que contesta y toma los encargos por vos" / "scalerics.com" en verde. | plano medio de frente, push-in lento | 14-raul, música sube y corta |

## Objetos 3D nuevos o que cambian (lista para el constructor)
1. **Celular de pie en el borde de ladrillo** de la parrilla (RoundedBox, pantalla canvas con varias pantallas por T,
   leve tembleque al vibrar, sin logo). Que no atraviese el ladrillo al vibrar.
2. **Burbujas de chat 3D** sobre el celular (las del cliente crema, las del agente navy con "agente de IA", las de Raúl
   crema con cola hacia él que vuelan, rebotan en la pantalla y caen al humo; en Q1b la de Raúl se frena y se desinfla).
   Texto ≥ 36 px en el cuadro final.
3. **Contador "Sin contestar: N"** pegado arriba del celular (rojo apagado 1 → 4 → 9 → 23 → 47; verde 0 en la parte 2).
4. **Raúl con pinza (der.) y tenedor con chorizo (izq.)**: que el chorizo no atraviese la cara ni la panza.
5. **Fabián con cuatro platos** (dos por antebrazo, con tira y papas): manos que no atraviesen los platos.
6. **Pizarra de tiza "ENCARGOS 24/12"**: 3 renglones (parte 1: "Gómez · 2 kg", "Lucía · 3 kg", "Sosa · 4 kg"), en Q4
   borrada con "38".
7. **Salón de madrugada**: sillas arriba de las mesas, mitad de las lámparas apagadas, brasas bajas (reusar de
   fin-de-ano / resto-reservas).
8. **Tablet de encargos** (panel por franjas horarias) y **tarjeta "Para vos, Raúl"**.
9. **Humo** en planos que pase delante del celular en la parte 1 (sin tapar la burbuja de turno).
