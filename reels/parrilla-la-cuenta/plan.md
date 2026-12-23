# parrilla-la-cuenta · plan · PARRILLAS, dolor + solución (3D real), ~51,9 s estimados

**De qué trata.** Sábado 22:40, seis amigos terminaron de comer y piden dividir la cuenta. Nadie tomó vino, nadie pidió la
provoleta y Pérez dejó doscientos. Faltan $ 1.950 y la fila de la puerta se va. Parte 2: cada uno abre la cuenta con el
código de la mesa, marca lo suyo y paga; el mozo ve qué falta, y la mesa se libera.

- **Producto:** sistema a medida de cuenta por mesa. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,0 + cartel 2,6 + parte 2 24,2 + cierre 3,1 = 51,9 s. Parte 2 + cierre = 27,3 s (**53 %**).
- **Si se alarga la parte 1:** 1) "¿Y qué comió?" sale y Susana sigue sola: "Entrecot."; 2) el rótulo de los $ 7.500 va
  sobre la fila que ya sale. **Si se alarga la parte 2:** 1) Q2 baja a 1,1 s; 2) sale el inserto del vino (queda la
  confesión de Walter); 3) "Cada uno marca lo suyo." va encima del inserto. Techo 52 s; parte 2 + cierre nunca bajo el 50 %.
- **No se tocan:** el inserto de los cinco tenedores (≥ 1,0 s); los cinco mirando el techo (≥ 0,6 s, sin música); la pausa
  antes de "Ahora sí." (≥ 0,8 s); el inserto "Falta marcar" (≥ 1,6 s); la pausa antes de "Yo. Recién.".
- **Nadie queda mal:** son amigos distraídos, no vivos: apenas pueden marcar, marcan solos. Fabián es paciente, Raúl generoso y
  Pérez, en la parte 2, es el primero en pagar.
- **Seis comensales, no once:** así se dibujan todos, se pueden contar, y la cuenta cierra ítem por ítem. (`ideas.md` dice "mesa de once".)
- **Base 3D: `reels/parrilla-abren-el-24`** (set de noche más nuevo, `crearProvoleta`, puerta, campanita, insertos de
  celular). De `parrilla-fin-de-ano`: un tramo de mesa larga (`TRAMOS`, `MANTEL_L`). De `parrilla-comanda`: Susana y Jimena
  sentadas, plato y copas. De `parrilla-para-llevar`: `ELENCO.perez` (no está en los otros), la fila (`FILA`, `FILA_POS`) y Pérez
  que sale. De `taller-la-de-diez`: scripts (`mk.sh`, `pasada.sh`, `partes/*.sh`, `wip.sh`) y `bsb-pip.wav`.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-leandro | Leandro | Puck | ¿Nos dividís la cuenta? | P1 **y Q1 (mismo audio)** | amable, sobremesa, voseo: di-vi-DÍS |
| 02-fabian | Fabián | Achird | ¿En partes iguales? | P1 | servicial, con esperanza |
| 03-carolina | Carolina | Leda | Yo comí ensalada. | P1 | rápida, simpática, un dato |
| 04-walter | Walter | Umbriel | Yo no tomé vino. | P1 | inocente total |
| 05-fabian | Fabián | Achird | ¿Quién pidió la provoleta? | P2, **Q3 y Q5 (mismo audio)** | profesional, leyendo un papel, neutro: tiene que servir las tres veces |
| 06-susana | Susana | Sulafat | Pérez dejó doscientos. | P2 | queriendo ayudar |
| 07-fabian | Fabián | Achird | ¿Y qué comió? | P2 | bajito, temiendo la respuesta |
| 08-susana | Susana | Sulafat | Entrecot. | P2 | honesta, corta |
| 09-graciela | Graciela | Gacrux | ¿Falta mucho? | P3 **y Q4 (mismo audio)** | amable, cansada de estar parada |
| 10-fabian | Fabián | Achird | Casi dos mil. | P3 | distraído, haciendo la cuenta, sin chiste |
| 11-raul | Raúl | Iapetus | ¿Y la provoleta? | P4 | tranquilo, curioso |
| 12-susana | Susana | Sulafat | Pensamos que invitaba la casa. | P4 | de buena fe, cariñosa |
| 13-raul | Raúl | Iapetus | Ahora sí. | P4 (remate) | seco, bajito, sin enojo, pausa antes |
| 14-perez | Pérez | Enceladus | Perdón… ¿sobró vuelto? | P5 (remate del remate) | tímido, educado |
| 15-narrador | Narrador | Rasalgethi | Una cuenta que se divide sola más tarde. | cartel | caricaturesco |
| 16-fabian | Fabián | Achird | Cada uno marca lo suyo. | Q1 | liviano, contento |
| 17-walter | Walter | Umbriel | El vino… lo probé. | Q1 | confesión chiquita, pausa en "vino…" |
| 18-fabian | Fabián | Achird | Pérez. | Q3 | caso resuelto |
| 19-fabian | Fabián | Achird | ¿Y esos tenedores? | Q3 | cómplice, sin acusar |
| 20-fabian | Fabián | Achird | Nada. Pasen. | Q4 | contento, invitando |
| 21-graciela | Graciela | Gacrux | Una provoleta. | Q5 | con ganas |
| 22-graciela | Graciela | Gacrux | Yo. Recién. | Q5 | extrañada, pausa entre las dos |
| 23-fabian | Fabián | Achird | Gracias. | Q5 (remate final) | emocionado de verdad, bajito |
| 24-raul | Raúl | Iapetus | Comentá CUENTA y te mando cómo funciona para tu parrilla. | cierre | a cámara, cálido |

24 tomas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
Jimena y Héctor no hablan.

## Plano por plano (26 planos)
Burbujas ≥ 44 px; chips ≥ 44 px; rótulos ≥ 46 px; textos de interfaz ≥ 40 px y el dato clave ≥ 80 px, medidos en el cuadro final.

**La mesa 8:** un tramo a lo largo. Lado izquierdo: Leandro, Walter. Lado derecho: Carolina, Susana. Cabecera del fondo:
Jimena. El lugar más cercano a cámara, a la derecha: **la silla de Pérez**. Fabián, de pie en la punta de cámara, a la izquierda, de 3/4.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,3 | 1) Cuadro 0: general medio desde la punta: Fabián de 3/4 con calculadora y ticket largo, los cinco mirándolo; la puerta con siluetas al fondo. 2) Primer plano de Fabián. 3) Frontal de la mesa: se miran (0,5 s) y Carolina habla. 4) Medio de Walter con la copa en alto; la baja detrás del sifón | "PARRILLAS" ≥ 130 px (caja navy, recuadro verde), hasta 1,5 s. Chip "Sábado, 22:40." |
| **P2** 5,3-11,7 | 5) Fabián lee el ticket. 6) **Inserto cenital ≥ 60 %: provoletera vacía, cinco tenedores** (1,0 s). 7) Frontal: los cinco mirando el techo (0,7 s). 8) Susana señala; la silla vacía y el billete bajo el vaso en primer término. 9) Plano a dos Fabián / Susana | Billete "200" legible en el plano 8, sin texto encima |
| **P3** 11,7-15,8 | 10) La puerta: Graciela, Héctor y tres extras, Fabián de espaldas con el ticket (6 en cuadro). 11) Medio de Fabián, sin mirar. 12) La fila sale, puerta abierta | Chip "23:05.". Rótulos rojo apagado, de a uno: "La cuenta: $ 9.000" / "Faltan $ 1.950" (guía al ticket); "Los 5 que esperaban la mesa: $ 7.500" (guía a la puerta) |
| **P4** 15,8-20,0 | 13) Raúl entra por la izquierda con la pinza y mira la provoletera. 14) Medio de Susana. 15) **Primer plano de Raúl**, push-in en la pausa (0,9 s) | - |
| **P5** 20,0-22,0 | 16) Pérez asomado a la puerta, medio cuerpo. 17) Fabián a cámara (0,5 s) | - |
| **Cartel** 22,0-24,6 | - | Time card verde: "Una cuenta" / "que se divide sola" / "más tarde…" |
| **Q1** 24,6-31,9 | 18) **El encuadre del cuadro 0**, apenas más cerrado: el lugar de Pérez queda fuera de cuadro (así son 6). Fabián señala el cartelito. Inserto del celular de Carolina (1,8 s). 19) Walter con la copa y el celular. Inserto del vino (1,2 s) | Chip "Otro sábado, 22:40.". Celular: título "Mesa 8 · $ 9.000", ítems con casilla que se tilda, "Tu parte: $ 910" (90 px, verde). Vino: "Lo compartieron: Leandro, Susana, Walter" · "$ 600 cada uno ✓" (90 px) |
| **Q2** 31,9-33,5 | 20) Pérez de pie, medio cuerpo, celular a cámara; guarda, saluda, sale | Chip "22:43.". Celular o tarjeta: "Entrecot y agua" · "$ 1.100" · "Pagado ✓" |
| **Q3** 33,5-41,6 | **Inserto del celular de Fabián (1,7 s).** 21) Fabián pregunta. 22) **El frontal del plano 7**: miran el techo; pip; sobre el mismo plano entra la tarjeta de Pérez; los cinco aflojan los hombros. 23) Fabián mira la provoletera: el cenital del plano 6 (0,5 s) bajo su voz. Inserto de los cinco pips (1,6 s) | "Marcado: $ 8.550 de $ 9.000" · "Falta marcar:" / "Provoleta $ 450" (90 px, rojo apagado). Rótulo verde "El mozo ve qué falta antes de que se levanten". Después: avatares de a uno, "Provoleta · entre 6" · "$ 75 cada uno ✓" |
| **Q4** 41,6-44,6 | Inserto del celular de Fabián (1,1 s). 24) **El encuadre del plano 10**; Fabián les señala la mesa | Chip "22:46.". "Pagado: $ 9.000 ✓" (90 px) · "Falta: $ 0". Rótulo verde "De pedir la cuenta a pagada: 6 minutos" |
| **Q5** 44,6-48,8 | 25) La mesa 8 limpia con los cinco nuevos, Fabián de pie (6 en cuadro). Medio de Graciela con la mano levantada. Medio de Fabián, la mano en el pecho | Chip "22:55." |
| **Cierre** 48,8-51,9 | 26) Raúl a cámara delante de la parrilla, la provoleta humeante en una mano; push-in suave | Tarjeta "Comentá" / "CUENTA" (recuadro verde) / "y te mando cómo funciona para tu parrilla" · último 1,5 s: "Cada uno marca y paga lo suyo desde la mesa" / "scalerics.com" |

## Interfaz: coherencia
- Los montos salen de la tabla de `fuentes.md`; no inventar otros. "Tu parte" de Carolina pasa de $ 910 a $ 985 después de la provoleta (si se vuelve a ver).
- Orden: marcar → compartir → pagar. En Q3 dice **"Marcado"**; "Pagado" recién en Q4 (y en Pérez, que paga lo suyo antes de irse).
- Q3: la cuenta de Pérez sigue abierta en su celular hasta que la mesa cierra: por eso puede marcar desde afuera.
- En la pantalla de pago, chico (≥ 36 px) si entra: "Propina: la elegís vos". No nombrar medios de pago ni bancos. El código de la mesa es un
  dibujo que **no se puede escanear** (patrón inventado).

## Objetos 3D
- **Reusar:** set, brasas, campana, mostrador, puerta con campanita, lámparas, tramo de mesa larga, sillas, platos, copas, botellas,
  sifón, `crearProvoleta`, `crearTenedor`, celular, insertos, Raúl, Fabián, Leandro, Walter, Susana, Carolina, Jimena, Graciela, Héctor,
  Pérez y tres extras de la fila. **Unificar `personajes.js`:** sumar `perez` al de `parrilla-abren-el-24` (tiene los demás).
- **Nuevo:**
  - **Provoletera:** sartencita redonda de hierro negro con dos orejas, sobre tabla de madera; raspada, con hilos de queso y
    orégano; los cinco tenedores en abanico, mangos hacia los cinco lugares. Variante llena para el cierre.
  - **Ticket largo** de papel crema (0,08 × 0,45 m), curvado, con renglones; **calculadora** navy con visor crema.
  - **Billete** genérico crema y verde con "200" grande, sin retrato ni escudo, bajo un vaso.
  - **Cartelito de la mesa:** acrílico crema parado, "MESA 8" y código decorativo. **Solo en la parte 2.**
- **Continuidad:** la provoletera con los cinco tenedores está igual en P1-P5 y Q1-Q4; en Q5 la mesa está limpia. En la parte 1 no hay
  cartelito ni celulares sobre la mesa. En la parte 2 Fabián no tiene calculadora ni ticket. La gorrita de Pérez, siempre.
- **SwiftShader:** máximo 6 personajes visibles por plano; ocultar (`visible = false`) a los que quedan fuera. Los insertos de celular, solo.

## Fondo y paleta
Los dos últimos fueron navy claro `#16243d` con panel crema. Acá: **paredes crema `#efeee5` con zócalo de madera oscura `#3b2a20`, y mantel
navy `#0b1220` con cuadros crema finos**: sobre el mantel oscuro saltan el ticket, el billete, los platos y el cartelito. Ventanas y puerta
con la noche en navy. Rojo apagado `#c7655b` solo en los rótulos de P3 y en "Falta marcar"; verde `#5ce611` solo en lo resuelto. Lámparas cálidas, sin que la
crema se vaya a amarillo. Chips y rótulos sobre caja navy. Ojo con la gente de ropa clara contra la pared: contraluz navy.

## Sonido
| acción | SFX |
|---|---|
| Ambiente | `salon.wav`, `fuego.wav` y `chisporroteo.wav` bajos |
| Teclas de la calculadora | `key-press.mp3` |
| Ticket | `k-page-turn.wav` |
| Walter baja la copa | `copas.wav` muy bajo |
| Inserto de los tenedores | `tenedor.wav`; la música se corta |
| Vaso sobre el billete | `k-metal-click.wav` muy bajo |
| Puerta, fila que sale, Pérez | `puerta-abre.wav`, `campanita.wav`, `paso-0..4.wav` |
| Rótulos | `pop.mp3` |
| Pausa antes de "Ahora sí." | música cortada seca, queda el fuego |
| Fabián a cámara | `stinger.wav` |
| Casillas que se tildan | `click-soft.mp3` |
| Pérez marca, y los cinco | `bsb-pip.wav` (los cinco, subiendo apenas el volumen, no el tono) |
| "Falta marcar" | `notification.mp3` |
| "Pagado ✓" | `cero.mp3` |
| La mesa nueva se sienta | `silla.wav`, `cubiertos.wav` |
| Provoleta del cierre | `chisporroteo.wav` |
| Cámara | `whoosh-short.mp3` |

No falta ningún efecto: todos están en `assets/sfx` de `parrilla-abren-el-24`, salvo `bsb-pip.wav` (`taller-la-de-diez`).

## Portada
Cuadro limpio propio (`fondo_limpio`, `CAM_PORTADA` cerca del plano 1): Fabián con el ticket largo y la calculadora, Walter con la copa en alto y
Carolina, en la mitad de arriba. `chica` "Sábado, 22:40." · `grande` "¿La dividimos?" · `sello` "PARRILLAS" · acento y sello `#5ce611` ·
fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `parrilla-abren-el-24`. No usar los tenedores: queman el chiste.
