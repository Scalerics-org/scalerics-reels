# corralon-falta-una · plan · FERRETERÍAS Y CORRALONES, dolor + solución (3D real), ~48,1 s estimados

> **Lo que quedó (r2, 22-12), manda sobre el resto del plan:** 51,4 s · parte 1 21,8 · cartel 2,4 · parte 2 + cierre 27,2 s (53 %).
> La prima es beige rosado `#d0bba6` con brillo de porcelanato (no tostado) y las cajas, azul grisáceo `#6f86ab`. Pepe usa las botas de los
> insertos en P3k y P4 y tapa la baldosa entera: se ve recién a los 19,8. P4 y Q4 comparten un encuadre propio (Tito y Pepe / el
> lugar vacío), distinto del cuadro 0. Chip de Q1 "Antes de comprar.". Botón "Comprar" → "Compradas ✓". Rótulo de Q1 "Con los cortes
> incluidos, de la misma partida". Rótulo rojo: solo "La cocina se la compró a otro: $ 12.960". El cartón entra ya escrito. Q2 sin tablet
> en cuadro (va en el inserto). El pizarrón, sin precios.

**De qué trata.** Viernes 16:00, el living nuevo de Mónica: 48 baldosas puestas y un hueco. **"Gustavo, me falta una."** /
**"¿Una caja?"** / **"Una baldosa."** La cuenta se había hecho en un cartón (16 m² ÷ 1,44 = 12 cajas, "JUSTO"), sin los
cortes. Al otro día Gustavo trae una del mismo modelo: **"Es la misma."** / pausa / **"Es prima."** / **"De esa partida no
queda."** Pepe: **"¿Y si me paro acá?"**, y la tapa justo. Tres meses después el living está amueblado y Pepe sigue ahí:
**"Quedó divino el piso. ¿Y Pepe?"** / **"No lo muevas."** Cartel **"Una tienda online más tarde…"**. Parte 2: Mónica pone
16 m² en la tienda de Materiales Gustavo, le da 13 cajas con los cortes, ve que quedan 21 de la misma partida y las compra
(**"Trece. Todas hermanas."**). El viernes: **"Gustavo, me sobraron tres."** / **"¿Tres cajas?"** / **"Tres baldosas."** /
**"Guardalas de repuesto."** Tres meses después: **"¿Y Pepe?"** / **"Sentado."** Y Mónica compra el piso de la cocina.
Cierre: **"Comentá CAJAS y te mando cómo funciona para tu corralón."**

- **Producto: tienda online con calculadora de materiales y partida.** Lo que hace, lo que NO se promete y todas las
  cuentas, con fuentes: `fuentes.md`. Si se cambia un número, rehacer la cuenta entera ahí.
- **Estructura (estimada):** parte 1 20,0 s + cartel 2,4 s + parte 2 22,5 s + cierre 3,2 s = **48,1 s**. Parte 2 + cierre
  25,7 s (**53,4 %** del total sin contar el cartel como solución).
- **Tope de la parte 1: 21,0 s.** Con las tomas reales, si se pasa, recortar en este orden: (1) el inserto del cartón de
  1,0 a 0,7 s; (2) el plano de los tres asintiendo (P3) a 0,4 s; (3) la entrada de Tito, que arranque ya parado; (4) el
  inserto de las etiquetas, que quede solo bajo la voz de 06.
- **Si la parte 2 se alarga:** (1) el inserto de la tablet de Q2 (21 → 8); (2) "Guardalas de repuesto." (18) queda en
  burbuja muda sobre el corte; (3) el inserto de la cocina a 0,9 s, con el rótulo entrando sobre la voz de 20.
- **Nunca tocar:** la pausa antes de "Es prima." (≥ 0,6 s) y la de antes de "No lo muevas." (≥ 0,5 s); el inserto del pie que
  se levanta (≥ 0,8 s); el mismo audio de Tito en P4 y Q4; el mismo encuadre en P1/Q3 y en P4/Q4.
- **Nada fijo más de 3 s.** Los rótulos de plata duran ≥ 1,5 s y no se cortan ni cambian de tamaño en un corte.
- **Nadie queda mal parado:** ver la autocrítica en `ganchos.md`.

## Proyecto 3D: copia de `reels/corralon-camion`
Tiene a los cuatro personajes (Gustavo, Mónica, Pepe, Tito) con sus accesorios, el mostrador de Materiales Gustavo, el
teléfono de pared con tubo (TUBO), la tablet, `crearCelInserto`, `crearBalde`, globos (incluido el de teléfono), rótulos con
guía, chips, tarjetas y los scripts de partes. Es más corto que copiar de `ferreteria-google`, que no trae a Mónica ni a Pepe.
- **Se saca:** el camión y la cabina, CAMINO, eucaliptos, tranquera, OBRA con medianera, hormigonera, LONA, montañas de
  arena, pala, el pin y los mapas, Cacho, el peón de Tito, y las pantallas de entrega, hoja de ruta y firma. También sus SFX
  (camión, descarga, hormigonera, marcha atrás).
- **Se trae de `reels/ferreteria-google/assets/tres.js`** (el living de la señora): el **sillón navy** y la planta/aparador si
  sirven. Nada de carpetitas ni teléfono fijo: es una casa nueva.
- **Se suma (nuevo):** la tabla de abajo.
- Ojo con `partes/procesar.sh`, `medir-tomas.sh`, `reintentar.sh`, `gen.mjs` y `assets/voice/`: vienen con las tomas de
  corralon-camion. Limpiar antes de generar.

**Solo 2 escenarios.** (1) **El living**, un único set con tres estados: contrapiso (Q1), piso casi terminado o terminado
(P1, P2, P3, Q3) y amueblado (P4, Q4). (2) **El mostrador** (P1, Q2, Q3, cierre).

| objeto nuevo | cómo | que no se confunda |
|---|---|---|
| **Piso 7 × 7** | InstancedMesh de 49 baldosas de 0,60 (la última fila y columna de 0,40, contra las paredes del fondo y del costado), 1 cm de espesor, junta gris de 6 mm (exagerada para que se lea) | que se vea grilla de baldosas, no un plano con líneas: canto y brillo leve |
| **El hueco** | sin la instancia de la fila 2 desde cámara, columna del medio: contrapiso gris oscuro hundido, con el peinado del adhesivo (surcos) | no una baldosa negra: tiene que haber profundidad y sombra en los bordes |
| **La baldosa prima** | misma pieza, otro material | ver "Los dos tonos" |
| **Caja de porcelanato** | caja de cartón chata (0,62 × 0,62 × 0,06), canto con etiqueta crema grande "0427" o "0512"; pila de 13 | etiqueta ≥ 40 px en pantalla; no parecer caja de pizza: que asomen los cantos de las 4 baldosas en la abierta |
| **El cartón de la cuenta** | pedazo de cartón corrugado roto, lápiz de carpintero, letra manuscrita (Caveat 700) | inserto ≥ 70 % |
| **Cinta métrica** | cuerpo navy, hoja verde de marca de 4 m que se enrolla | - |
| **Botas de Pepe** (inserto) | par de botas marrones con pantalón navy hasta la rodilla, set aparte del personaje | tapan la baldosa entera (60 × 60): botas grandes y pies separados; que el borde tostado no asome hasta que levanta el pie |
| **Muebles** (P4, Q4) | sillón, puf, planta grande, lámpara de pie, cuadro abstracto navy y verde, bandeja de bizcochos de Tito | solo contra las paredes: el piso queda despejado |

**Los dos tonos (lo más importante del reel).** Partida 0427: crema `#efeee5`. Partida 0512: beige rosado `#d0bba6`, mismo dibujo
y brillo. Se tiene que ver **en miniatura** (cuadro reducido a 270 px de ancho) en el cenital, en el plano de los tres y en el
pie que se levanta. Si con la luz de tarde se acercan, oscurecer la prima. No usar rojo.

## Voces (Gemini TTS; tonos completos en `partes/lineas.tsv`)
Confirmadas contra los planes de corralon-camion y corralon-cuenta: Gustavo **Alnilam** · Mónica **Laomedeia** · Pepe
**Algieba** · Tito **Enceladus**. Cartel **Rasalgethi**, reusado de `reels/tienda-paysandu/assets/voice/narrador.wav`.

| id | quién | texto | dónde | tono |
|---|---|---|---|---|
| 01-monica | Mónica | Gustavo, me falta una. | P1, cuadro 0 | seca, constata, sin gritar |
| 02-gustavo | Gustavo | ¿Una caja? | P1 | de rutina |
| 03-monica | Mónica | Una baldosa. | P1 | plana, ironía seca |
| 04-gustavo | Gustavo | Es la misma. | P2 | seguro, de buena fe |
| 05-monica | Mónica | Es prima. | P2 | bajito, muy seca, tras la pausa. Si suena actuada, regenerar |
| 06-gustavo | Gustavo | De esa partida no queda. | P2 | honesto, baja el tono; "partida" claro |
| 07-pepe | Pepe | ¿Y si me paro acá? | P3, remate | servicial, contento |
| 08-tito | Tito | Quedó divino el piso. ¿Y Pepe? | P4 **y Q4 (mismo audio)** | admirado; pausa; curioso de verdad |
| 09-monica | Mónica | No lo muevas. | P4, remate del remate | rápida, en voz baja, como cosa de todos los días |
| (10) | Narrador | Una tienda online más tarde. | cartel | toma reusada, no se genera |
| 11-pepe | Pepe | Cuatro por cuatro. | Q1 | de trabajo |
| 12-monica | Mónica | ¿Trece cajas? A mí me daban doce. | Q1 | sorprendida, hace la cuenta |
| 13-pepe | Pepe | Te faltan los cortes. | Q1 | el que sabe, sin sobrarla |
| 14-gustavo | Gustavo | Trece. Todas hermanas. | Q2 | orgulloso y seco |
| 15-monica | Mónica | Gustavo, me sobraron tres. | Q3 | el ritmo de 01, contenta |
| 16-gustavo | Gustavo | ¿Tres cajas? | Q3 | extrañado |
| 17-monica | Mónica | Tres baldosas. | Q3 | se le oye la sonrisa |
| 18-gustavo | Gustavo | Guardalas de repuesto. | Q3 | consejo de amigo; guar-DA-las |
| 19-pepe | Pepe | Sentado. | Q4, remate chico | feliz, una palabra |
| 20-monica | Mónica | Ahora voy por la cocina. | Q4 | entusiasmada |
| 21-gustavo | Gustavo | Comentá CAJAS y te mando cómo funciona para tu corralón. | cierre | a cámara, cálido; "cajas" en minúscula en el .txt |

**20 tomas a generar**, ~80 palabras; con Tito repetido y el cartel, ~91 dichas. Las líneas de Gustavo por teléfono (02, 16,
18) van **limpias**: siempre se lo ve a él hablando. Líneas de dos palabras: el STT puede fallar; elegir por duración.

**Callbacks**
| parte 1 | parte 2 |
|---|---|
| "me falta una" / "¿Una caja?" / "Una baldosa." | "me sobraron tres" / "¿Tres cajas?" / "Tres baldosas." |
| "Es prima." | "Trece. Todas hermanas." |
| "¿Y Pepe?" / "No lo muevas." | "¿Y Pepe?" (mismo audio) / "Sentado." |
| el cartón: "12 CAJAS · JUSTO" | la calculadora: "13 cajas"; el cartón, de posavasos del mate |
| la partida 0512 arruina el piso | la 0512, entera, es el piso de la cocina |
| "La cocina se la compró a otro: $ 12.960" (rojo apagado) | "El piso de la cocina, también acá: $ 12.960" (verde) |

## Personajes y poses
- **Mónica:** campera crema abierta sobre navy. Ojo: crema sobre piso crema; que la recorte la pared navy claro. Siempre de
  3/4 a cámara, el celular **a la altura del pecho**, nunca delante de la boca.
- **Pepe:** casco crema, camisa navy. P1 y Q3 **sentado en el balde dado vuelta** (pose ya hecha en corralon-camion), no en
  cuclillas: en taller-el-rayon las cuclillas no se leyeron. P3 y P4 parado, firme, brazos al costado; en P4 el mate en la
  mano a la altura del pecho. Q4 en el sillón, sin casco.
- **Gustavo:** chaleco navy, lápiz en la oreja. En el mostrador de frente, el tubo del lado de la oreja de atrás para que se
  le vea la boca. En P2 de pie con la caja abierta a la altura de la cintura.
- **Tito:** gorro navy, campera crema. Entra desde la izquierda de 3/4 hacia cámara, la bandeja a la cintura.

## Planos, objetos e insertos por beat
| beat | cámara | capa plana |
|---|---|---|
| **P1** 0-5,8 | **Cuadro 0:** cámara alta (≈ 2,2 m) de 3/4 desde la entrada; el piso llena la mitad de abajo y el hueco, adelante y al medio, ≥ 30 % del ancho. Pepe a la izquierda en el balde, Mónica a la derecha, los dos enteros y con la cara a cámara. Push-in **al hueco**. 1,8 corte a Gustavo (plano medio frontal). 2,8 Mónica plano medio con el hueco en el borde inferior. 3,8 cenital. 4,8 inserto del cartón. | "CORRALONES" ≥ 130 px hasta 1,6 s; chip. Burbujas en la franja de pared entre el título y las cabezas. Rótulo rojo en el cenital, sin tapar el hueco. |
| **P2** 5,8-11,4 | Plano de los tres con el hueco en primer término; Pepe apoya la baldosa (0,8 s). Cenital 1,0 s con push-in a la prima. 7,5 Gustavo plano medio. Pausa: los tres mirando para abajo, cámara a ras del piso con la prima adelante. 9,0 Mónica primer plano. 9,9 inserto de etiquetas con la voz de Gustavo; vuelve a su cara en "no queda". | Burbujas. En el inserto, la burbuja abajo, fuera de las etiquetas. |
| **P3** 11,4-14,2 | Pepe plano medio. 13,0 inserto de las botas a ras del piso (0,7 s). 13,7 plano de los tres (0,5 s). | Burbuja. |
| **P4** 14,2-20,0 | **El encuadre del cuadro 0** con muebles: Pepe parado al centro, entero, Tito a la izquierda, Mónica a la derecha. 16,5 plano medio de Pepe saludando. 17,0 Mónica primer plano. 17,9 inserto del pie (0,9 s). 18,8 vuelve a Pepe, entero, sonriendo a cámara. Stinger. | Chip. Rótulo rojo con guía a la baldosa desde 18,0, mismo lugar y tamaño a través del corte. |
| **Cartel** 20,0-22,4 | - | "Una tienda" / "online" / "más tarde…". El iris abre fuera del texto. |
| **Q1** 22,4-30,6 | Living en contrapiso: la cinta verde cruza el cuadro, Pepe adelante, Mónica atrás. 23,7 inserto del celular. 25,2 Mónica plano medio, termina su línea. 26,9 Pepe plano medio, la cinta se enrolla. 28,0 inserto del celular. | Pantallas 1 y 2. Rótulo verde ≥ 1,5 s. |
| **Q2** 30,6-33,8 | Mostrador: la pila de 13 cajas ocupa la mitad del cuadro, etiquetas a cámara; Gustavo al costado, entero; la tablet de cara a cámara. Push-in por las etiquetas. 32,9 inserto de la tablet. | Burbuja del lado libre. Pantalla 3. |
| **Q3** 33,8-39,2 | **El plano exacto del cuadro 0.** Cae la última baldosa (clac). 35,9 Gustavo, el mismo plano de P1. 36,8 Mónica plano medio con las tres de repuesto contra la pared. 37,8 Gustavo; el mate arriba del cartón, en primer término. | Chip. Burbujas. |
| **Q4** 39,2-44,9 | **El encuadre de P4**, sin nadie en el centro: Tito le habla al lugar vacío. 41,6 corte al sillón, Pepe hundido (plano medio, los pies en primer término). 42,7 Mónica en el brazo del sillón, el celular al pecho. 43,7 inserto del celular. | Chip. Pantalla 4. Rótulo verde. |
| **Cierre** 44,9-48,1 | Gustavo a cámara, plano medio, la pila de cajas al costado; push-in suave. | Tarjeta "Comentá" / "CAJAS" / resto, **debajo del mentón**: la boca a la vista. Línea chica ≥ 2 s. |

## Interfaz recreada (canvas, Lexend; nada de lo que se lee por debajo de 36 px en 1080 × 1920)
1. **Calculadora:** cabecera navy "Materiales Gustavo" · foto grande de la baldosa crema · "Porcelanato crema 60 × 60" ·
   "¿Cuántos m²?" con el campo grande "16" · "+10 % para cortes: 17,6 m²" · caja verde, enorme (≥ 120 px): "13 cajas".
2. **Partida y compra:** muestra crema grande + "Partida 0427" (≥ 70 px) · "Todas del mismo tono" · "Quedan 21 cajas" ·
   botón verde "Comprar 13 · $ 18.720" → "Compradas ✓". El dedo toca el borde del botón, sin tapar el texto.
3. **Tablet:** "Pedido web 1.208" · "Mónica · 13 cajas" · "Partida 0427 ✓" · "Quedan 21" → "Quedan 8".
4. **Cocina:** "Cocina · 11 m²" · "9 cajas" · muestra tostada "Partida 0512" · "$ 12.960" → "Compradas ✓".
Pocos renglones y grandes, sin mitades vacías. Sin íconos ni colores de marcas de tiendas o chat.

## Fondo y paleta
Paredes del living navy claro `#16243d` con zócalo crema (recortan el piso y a los personajes); piso crema protagonista;
verde `#5ce611` en la cinta, lo resuelto y CAJAS; rojo apagado `#c7655b` solo en los dos rótulos del problema. Luz de tarde
en P1/P2/Q3, de mañana en Q1, cálida de lámpara en P4/Q4. Para "Hechos": fondo piso crema y pared navy claro.

## Sonido (SFX por acción; carpeta `assets/sfx` de corralon-camion)
| acción | SFX |
|---|---|
| Ambiente del living vacío / del mostrador | `pajaro.wav` lejano / `calle-tramo.wav` |
| Push-ins y cortes grandes | `whoosh-short.mp3` |
| Gustavo da vuelta el cartón | `papel.wav` |
| Caja que se abre | `rasgado.wav` corto |
| **Baldosa en el hueco (P2, Q3)** | **FALTA: baldosa o cerámica que se apoya, real y CC0**; si no aparece, `k-plato-000.wav` + `bsb-ladrillo.wav` |
| Maza de goma (Q3) | `madera-golpe.wav` bajo |
| Pausa antes de "Es prima." | la música baja y queda el pájaro |
| Botas que se plantan | `paso-0.wav`, `paso-2.wav` |
| Salto de tres meses | `whoosh.mp3` |
| Pausa antes de "No lo muevas." | la música se corta seca |
| Pie que se levanta y vuelve | `k-cloth_1.wav` + `paso-1.wav` |
| Rótulos | `pop.mp3` |
| Fin de la parte 1 | `stinger.wav` |
| Cinta que se estira / se enrolla | `bsb-cinta.wav` |
| Teclear 16, tocar Comprar | `key-press.mp3`, `click-soft.mp3` |
| Sube a 13 / cada ✓ | `k-tick-1.wav` / `cero.mp3` |
| Pedido en la tablet | `ding.mp3` |
| Gustavo palmea la pila | `bsb-cajon-madera.wav` bajo |
| Pepe en el sillón | `k-cloth_2.wav` + `sorbo.wav` |

## Defectos de siempre, prevenidos de entrada
De `taller-el-rayon` y `gym-pausa`, revisiones de arte r1:
1. El objeto del dolor no se veía: acá el hueco y la prima van en primer término; todos los push-ins van a la baldosa.
2. Burbujas encima de caras u objetos: siempre sobre la pared, con la cola corta. Ninguna sobre el hueco, la prima ni el pie.
3. Plano a dos con el que habla de nuca: nadie dice su línea de espaldas. Si no entran los dos de 3/4, plano y contraplano.
4. Personajes cortados: enteros o fuera. Revisar P2, P3 y P4, que tienen tres.
5. Objetos que flotan de la mano: el tubo, la maza, la caja abierta y la bandeja necesitan dedos que agarren.
6. Rótulo de plata de medio segundo: 1,8 s y sin saltos.
7. Tablet de dorso: siempre con la pantalla a cámara.
8. Continuidad: Pepe parado en la MISMA baldosa en P3 y P4; las tres de repuesto en Q3; la prima no existe en la parte 2.

## Portada
`portada.json` (borrador): "Piso nuevo, doce cajas." / **"¿Falta una?"** / sello CORRALONES. Fondo limpio con el encuadre del
cuadro 0: Pepe, Mónica y **el hueco en la mitad de arriba**, por encima del texto (hace falta una cámara propia, `VER=portada`).
