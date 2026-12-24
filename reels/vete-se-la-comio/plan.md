# vete-se-la-comio · plan · VETERINARIAS, dolor + solución (3D real), ~51,4 s estimados

**De qué trata.** Gerardo viene a cobrar el décimo baño gratis de Coco. Falta la tarjeta de sellos: se la comió Coco. Bruno le hace
otra, y Coco también se la come. Mientras tanto Mora dejó de venir y el cartón no lo dice. Parte 2: los puntos están en el celular,
Coco los canjea con la nariz, y a Mora le llegó el aviso.

- **Producto:** Scalerics Puntos. No es agente de IA. Qué se promete y qué falta confirmar: `fuentes.md`.
- **Estructura:** parte 1 21,7 + cartel 2,2 + parte 2 24,2 + cierre 3,3 = **51,4 s**; solución + cierre 27,5 s (**53 %**). Tiempos
  estimados: mandan las tomas. Tope 52 s. Son ~79 palabras nuevas (más de las 55-65 pedidas): las réplicas son de 1 a 6 palabras.
- **Si se alarga:** 1) sale "Yo no toqué nada." (Q2 se entiende igual); 2) sale "Tenía nueve." y el número pasa al inserto ("1 de 9");
  3) Q4 baja a 3,4 s. **No tocar:** el giro de cabeza de Coco (1 s, las dos veces), la pausa antes de "Los otros ocho, mañana." (0,5 s),
  el silencio antes del ÑAM (0,4 s) ni la pausa entre "Los puntos quedan." y "El celular, mañana.".
- **Nadie queda mal:** Gerardo dice la verdad y P4 lo prueba; Bruno e Inés son secos con la situación. **Coco está perfecto**: cola en
  movimiento, y la segunda tarjeta la tiene en la boca, no la traga.

## Base técnica
Copiar `reels/vete-cohetes` (recepción, mostrador, puerta, Inés, Bruno, Gerardo, Coco, Graciela con Mora en brazos, tablet en atril,
celular) **sin pisar estos cinco archivos**. **Sacar:** Walter, Simón, correa, fila, reloj, fichero, pan dulce, cohetes, cartel
ABIERTO/CERRADO, consultorio. **Clave:** Coco va SENTADO SOBRE EL MOSTRADOR, no en brazos: queda grande, a la altura de las caras, y
Gerardo solo le apoya una mano. Agrandarlo respecto de vete-cohetes (allá 0,6) hasta que ocupe ≥ 35 % del ancho en P1.

## Voces (Gemini TTS)
| id | quién | voz | texto | tono | dónde |
|---|---|---|---|---|---|
| 01-gerardo | Gerardo | Zubenelgenubi | El décimo es gratis, ¿no? | orgulloso, de buen humor | P1 y **Q1 (mismo audio)** |
| 02-bruno | Bruno | Schedar | ¿Y la tarjeta? | rutina, amable | P1 y **Q1 (mismo audio)** |
| 03-gerardo | Gerardo | Zubenelgenubi | Se la comió. | en serio, un poco apenado | P1 |
| 04-bruno | Bruno | Schedar | ¿Quién? | pregunta sincera, corta | P1 y **Q2 (mismo audio)** |
| 05-bruno | Bruno | Schedar | Acá queda un sello. | de perito | P2 |
| 06-gerardo | Gerardo | Zubenelgenubi | Tenía nueve. | defendiendo lo suyo | P2 |
| 07-ines | Inés | Sulafat | Está perfecto. | tranquila, profesional | P2 |
| 08-ines | Inés | Sulafat | Los otros ocho, mañana. | igual de tranquila, sin sonreír | P2 |
| 09-ines | Inés | Sulafat | ¿Y Mora? ¿Hace cuánto no viene? | se acuerda de golpe | P3 y **Q3 (mismo audio)** |
| 10-bruno | Bruno | Schedar | La tarjeta no dice. | plano | P3 |
| 11-bruno | Bruno | Schedar | Te hago otra. | servicial | P4 |
| 12-gerardo | Gerardo | Zubenelgenubi | ¿Vieron? | reivindicado, sin gritar | P4 |
| 13-narrador | cartel | Rasalgethi | Una tarjeta de puntos más tarde. | REUSAR ferreteria-gremio, no generar | cartel |
| 14-gerardo | Gerardo | Zubenelgenubi | Esta no se la come. | triunfal | Q1 |
| 15-gerardo | Gerardo | Zubenelgenubi | Yo no toqué nada. | sorprendido, manos atrás | Q2 |
| 16-bruno | Bruno | Schedar | Tres meses. Ya salió el aviso. | leyendo la tablet | Q3 |
| 17-graciela | Graciela | Gacrux | ¿Quién extraña a Mora? | encantada, desde la puerta | Q4 |
| 18-gerardo | Gerardo | Zubenelgenubi | ¿Y si se come el celular? | duda razonable | Q5 |
| 19-ines | Inés | Sulafat | Los puntos quedan. | seca | Q5 |
| 20-ines | Inés | Sulafat | El celular, mañana. | exactamente como la 08 | Q5 |
| 21-ines | Inés | Sulafat | Comentá SELLO y te mando cómo funciona para tu veterinaria. | a cámara, cálida | cierre |

**20 tomas a generar**, cada una medida una sola vez (`medidas.tsv`). Cortas a vigilar: "¿Quién?", "¿Vieron?", "Tenía nueve.".

## Plano por plano (burbujas ≥ 60 px, chips y rótulos ≥ 48 px, interfaz ≥ 44 px)
| beat | cámara | 3D | capa plana (textos exactos) |
|---|---|---|---|
| **P1** 0-5,8 | Desde el lado del cliente, 3/4: Coco al centro, Gerardo a la izquierda, Bruno atrás del mostrador; push-in lento. "¿Quién?": contraplano de Bruno 0,5 s, y corte a Coco en primer plano (1 s) que gira la cabeza | Miga crema en el hocico (hija de la cabeza). Pedacito mordido sobre el mostrador. Cartel de pared con diez huellitas | "VETERINARIAS" ≥ 130 px y chip "Martes, 10:15." desde el cuadro 0. Cartel: "EL DÉCIMO BAÑO ES GRATIS" |
| **P2** 5,8-11,8 | Inserto del pedacito ≥ 60 % (1,2 s). Plano medio de Inés frente a Coco; ella no se mueve entre las dos frases. Gerardo reacciona (0,5 s); Bruno a cámara | Cartón con borde mordido y una huellita verde | Etiqueta con línea guía en el inserto: "1 sello" |
| **P3** 11,8-16,7 | Paneo corto de Inés al banco de espera vacío; vuelve a Bruno, que mira el pedacito | Banco (ya está) con una correa roja apagada, del color del collar de Mora | Rótulo rojo apagado, fijo 1,8 s: "Dejaron de venir: 12" / "12 baños × $ 1.200 = $ 14.400" / "Nadie se enteró" |
| **P4** 16,7-21,7 | Inserto cenital de la tarjeta: nueve golpes en 1,4 s, acelerando. Plano a tres mirando a la derecha, 0,4 s de silencio. ÑAM fuera de cuadro. Primer plano de Coco a cámara con la tarjeta cruzada en la boca; se abre a Gerardo en "¿Vieron?" | Tarjeta de cartón 10 casilleros + sello de madera que baja solo (sin mano). Otra copia de la tarjeta, hija de la cabeza de Coco | Tarjeta: "Veterinaria Inés" · 10 casilleros · el último dice "GRATIS". Cartelito "¡ÑAM!" verde, como el "¡PUM!" de vete-cohetes |
| **Cartel** 21,7-23,9 | - | - | "Una tarjeta" / "de puntos" / "más tarde…" |
| **Q1** 23,9-30 | EL MISMO encuadre y push-in del cuadro 0. Inserto del celular ≥ 65 % (1,8 s) | Celular en soporte sobre el mostrador, a un costado de Coco; tablet en atril del lado de Bruno | Chip "Martes, 10:15.". Cartel: "SUMÁ PUNTOS CON CADA BAÑO". Celular: "Coco" · "9 baños · 900 puntos" (90 px) · nueve huellitas · "Premio: baño gratis" · [Canjear]. Rótulo verde "Suma con cada baño, en el celular" |
| **Q2** 30-34,8 | Lateral a ras del mostrador: el hocico entra y toca. Corte a la pantalla (0,9 s). Gerardo; Bruno; EL MISMO primer plano y giro de Coco | - | "Baño gratis" · "Canjeado ✓" (100 px) |
| **Q3** 34,8-39,3 | El mismo paneo de P3; inserto de la tablet ≥ 65 % (2,4 s) con la voz de Bruno encima | - | "Quién vuelve y cada cuánto" · "Coco · cada 5 semanas ✓" · "Mora · hace 3 meses" (rojo apagado) → "Aviso enviado ✓" (verde) · "Dejaron de venir: 12 · Avisos: 12 ✓" |
| **Q4** 39,3-43,5 | Campanita; inserto del chat (1,8 s) sobre fondo liso; Graciela en la puerta con Mora. Plano de Inés y Bruno, que levantan una mano a la vez | Graciela y Mora de vete-cohetes | Chat genérico: "Hola, Graciela. Extrañamos a Mora. Tiene 300 puntos esperándola." Rótulo verde 1,6 s: "Volvieron: 6 → 7 de 12" / "7 baños × $ 1.200 = $ 8.400 ✓" |
| **Q5** 43,5-48,1 | Coco huele el celular, Gerardo atrás. Medio de Inés, fijo, para las dos frases. Coco retira el hocico y mira a cámara (0,6 s) | - | Burbujas "Los puntos [quedan.]" y "El celular, [mañana.]", de a una |
| **Cierre** 48,1-51,4 | Inés a cámara, plano medio, Coco sentado al lado | Recepción | "Comentá" / "SELLO" (recuadro verde) / "y te mando cómo funciona para tu veterinaria" · último 1,5 s: "Puntos en el celular y aviso al que deja de venir" / "scalerics.com" |

**Prueba sin sonido:** cartel de la pared → "Se la comió." → Coco disimula → 1 sello → plata en rojo → nueve sellos → ÑAM → celular →
la nariz canjea → aviso a Mora → "7 de 12".

## Objetos nuevos (pocos y quietos)
Pedacito mordido con miga; tarjeta de 10 casilleros (dos copias: mostrador y boca); sello de madera con base verde; soporte de celular;
cartel de pared con dos textos. Todo lo demás existe.

## Paleta y fondo
Como vete-cohetes, pero de mañana y con la pared en crema `#efeee5` y zócalo navy, para que no se confundan en el feed. **Ojo: Coco es
blanco:** detrás de él, siempre el azulejo verde oscuro `#365f28` o navy, nunca la pared crema. Rojo apagado `#c7655b` solo en P3 y en
"hace 3 meses".

## SFX (techo -31 LUFS; voz ≥ 6 LU arriba)
P1 `pop`; giro de Coco `k-tick-1` y silencio. P2 `papel`. P3 `whoosh-short`; plata `k-tick-2`. P4 `madera-golpe` corto ×9, música cortada
seca, `bsb-rasga` + `bsb-masticar` (0,4 s; están en vete-guarderia, igual que `bsb-olfateo` y `madera-golpe`), `stinger`. Cartel `whoosh` + `pop`. Q1 `click-soft`. Q2 `bsb-olfateo`, `ding`. Q3 `cero` en
cada tilde. Q4 `campanita`, `notification`, `pop`. Q5 `bsb-olfateo`. Música `bgm/pizzicato.wav`.

## Portada
Cuadro limpio de P1: Coco grande con la miga en el hocico, mirando para otro lado, y Gerardo al lado, en la mitad de arriba.
`chica` "Tenía nueve sellos." · `grande` "¿Se la comió?" · `sello` "VETERINARIAS" · navy `#0b1220`, velo "11,18,32", acento y sello
`#5ce611`. No usar la tarjeta en la boca: quema P4.

## Riesgos
- **La miga y la tarjeta en la boca** son hijas de la cabeza: mirar cuadro por cuadro que no atraviesen el hocico al girar.
- **La nariz sobre "Canjear"**: que apoye en el botón y no entre en la pantalla. Probar ese cuadro primero.
- **Los dos giros de cabeza de Coco** tienen que ser idénticos: es el callback. Misma función, mismo encuadre.
- **Coco sobre el mostrador**: patas apoyadas, sin hundirse; que no tape la boca de Bruno ni la de Gerardo.
- **"El celular, mañana."** repite el tono y el encuadre de "Los otros ocho, mañana.": es el callback (decisión del coordinador).
