# gym-que-me-toca · plan · GIMNASIOS, dolor + solución (3D real), ~47 s (estimado)

> **Estado (guionista, 13-12):** guion, ganchos, plan, descripción, fuentes y portada borrador. Falta todo lo demás
> (proyecto 3D, voces, tiempos, escenas, render). Los tiempos de este plan son ESTIMADOS (0,34 s por palabra + 0,35 s
> entre parlamentos + pausas).

**De qué trata.** Lunes, 19:00, la sala de musculación de Estudio Mauro, llena. Mauro, dueño y profe, agachado con el
cronómetro al lado de Nacho en plancha; Graciela le toca el hombro: **"Mauro, ¿qué me toca hoy?"** / **"Ya te digo.
Busco tu ficha."** Montaje mudo: la caja de zapatos con 180 fichas de cartón, los dedos pasando "Gabriel, Gimena,
Gonzalo, Gustavo" (Graciela no está), la cola frente al mostrador, el contador "¿Qué me toca?: 1 … 9 … 23", el reloj de
19:00 a 19:35, Nacho que sigue en plancha al fondo hasta que se desploma; rótulo "23 socios · 35 min buscando fichas".
Nacho llega al mostrador: **"Mauro, ¿me cambiás la rutina?"** / Mauro saca su ficha, la más gastada: **"Acá dice:
cambiar en cuatro semanas."** / **"¿Y cuántas van?"** / pausa, la ficha dada vuelta, llena de tildes, con otra
abrochada / **"…Treinta y cinco."** (remate; rótulo "La misma rutina hace 8 meses" → "Este año se fueron 4 con la
rutina del primer día" → "4 × $ 1.900 = $ 7.600 por mes"). Remate del remate, la caja dada vuelta: **"Graciela, la tuya
no aparece. Hacé la de Nacho."** / pausa / **"Esa la sé de memoria."**, y los dos haciendo la sentadilla a la par, con
dos socios más siguiéndolos. Cartel **"Un sistema más tarde…"**. Parte 2: el mismo encuadre del cuadro 0, pero el
cronómetro llega a 0:30 ✓ y el que pregunta es Mauro: **"Graciela, ¿qué te toca hoy?"** / **"Piernas. Acá la tengo."**
(su rutina en el celular, con la nota de Mauro). En el mostrador, la tablet con el panel "Rutinas": "Hoy les toca
cambio: 3"; **"Nacho. Semana cuatro. Te toca cambio."** / **"¿Ya? ¿Cuántas van?"** / **"Cuatro."**; Mauro cambia tres
ejercicios, "Guardar y enviar", y la rutina nueva aparece en el celular de Nacho. Panel del turno a las 19:35: "¿Qué me
toca?: 0", 23 de 23, rutinas vencidas 0, y Mauro corrigiéndole la sentadilla a Graciela ("Mauro: enseñando"). Nacho
balancea la pesa rusa; Graciela arranca a copiarlo por costumbre y se frena: **"Nacho, ¿y eso?"** / **"Rutina nueva."**
/ **"Esa no la sé."** / Mauro, pasando: **"Dale cuatro semanas."** Cierre: Mauro a cámara, **"Comentá RUTINA y te mando
cómo funciona para tu gimnasio."**

- **Producto: sistema a medida de rutinas.** Solo lo que hace de verdad: (1) **cada socio tiene su rutina en el
  celular**: el día que le toca, los ejercicios con series, repeticiones y kilos, y la nota del profe; (2) el socio
  **marca cada ejercicio** que hizo (✓); (3) **el profe arma y cambia la rutina desde un panel** (tablet o compu):
  cambia un ejercicio, las series o los kilos, "Guardar y enviar", y al socio le aparece la nueva; (4) el panel muestra
  **en qué semana va cada rutina y a quién le toca cambio** ("Hoy les toca cambio: 3"); (5) el panel muestra **quién la
  hizo** ("hizo 11 de 12", "Ya marcaron ejercicios: 23 de 23"). Se nombra en el cartel ("Un sistema más tarde…"), en
  la línea chica final ("La rutina de cada socio, en su celular · scalerics.com") y en `descripcion.txt`.
  **NO se promete:** que el sistema arme o invente las rutinas solo (las arma el profe), que reemplace al profe, que
  cuente repeticiones o controle la técnica, videos de ejercicios, resultados físicos, que nadie se dé de baja ni
  ningún número de retención fuera del caso, cobro de cuotas, control de acceso ni reservas (son otros reels).
  **No es agente de IA:** nunca "agente", "bot" ni "chatbot"; nadie lo llama así. El cartel nunca dice "Scalerics".
- **Palabra del cierre: RUTINA.** Verificado con grep en `ideas.md`: ningún reel cerró con RUTINA (sí FICHA, SOCIOS,
  CUPO, PRUEBA, PIJAMA, CUOTA, SISTEMA y AVISO: por eso no se usa ninguna de esas). Es lo que se vende y lo que dice
  Nacho en la parte 1.
- **Estructura (estimada):** parte 1 **0-22,0** + cartel **22,0-23,7** + parte 2 **23,7-43,6** + cierre **43,6-47,0**
  = **~47 s**. Parte 2 + cierre = 23,3 s (**49,6 %**; **53 %** con el cartel). 18 parlamentos + el cartel, 82 palabras
  habladas. Ningún audio se repite (los callbacks son frases nuevas que contestan a las de la parte 1).
  **Si la parte 1 se alarga:** primero el montaje P2 baja a 2,6 s (salen los dedos pasando fichas con nombres: queda
  la caja, la cola y el contador); después el rótulo de la plata pasa de tres pasos a dos ("La misma rutina hace 8
  meses" → "4 se fueron así · $ 7.600 por mes"); después la sentadilla a la par baja a 0,6 s. **Si la parte 2 se
  alarga:** el editor de Q2 muestra un solo cambio (la sentadilla → la pesa rusa) en vez de tres; después Q3 pierde el
  plano de Mauro corrigiendo (el rótulo "Mauro: enseñando" va sobre el panel). **Si parte 2 + cierre queda por debajo
  del 50 % sin contar el cartel**, recortar la parte 1 (P2), nunca Q4. **Nunca tocar:** la pausa antes de "…Treinta y
  cinco." (≥ 0,7 s, con el dedo recorriendo las tildes), la pausa antes de "Esa la sé de memoria." (≥ 0,4 s) ni la
  pausa corta antes de "Dale cuatro semanas." (0,3 s). Tope duro: 48 s.
- **Ninguna escena fija de más de 3 s:** cada beat tiene un corte, un inserto o un movimiento de cámara.
- **Nadie queda mal parado:** Mauro es buen profe (cronometra, corrige, se acuerda de la rodilla de Graciela); lo que
  falla es el cartón: nadie lleva 180 fichas al día a mano. "Treinta y cinco." lo dice él, leyendo su letra, sin que
  nadie se lo eche en cara. Nacho pregunta bien y viene siempre (35 semanas de tildes). Graciela espera sin reclamar y
  remata con cariño. Los 4 que se fueron no tienen nombre ni cara: es un rótulo.
- **Sin marcas** y **sin datos de afuera** (ver `fuentes.md`). Todos los números son del caso.

## Números del caso (no son estadísticas; idénticos en todas partes)
- **180 socios** en el estudio → **180 fichas** en la caja (la misma escala de "SOCIOS (183)" de gym-clase-suspendida,
  sin repetir el número).
- Turno de las 19 del lunes: **23 socios en sala** → **23 "¿qué me toca?"** (uno por socio; contador 1 → 9 → 23).
- **35 minutos buscando fichas:** el reloj va de 19:00 a 19:35 (23 × 1,5 min por ficha = 34,5 ≈ 35).
- La ficha de Nacho: **"RUTINA A · 13/4 · Cambiar en 4 semanas"**; lleva **35 semanas** tildadas (del lunes 13 de
  abril al lunes 14 de diciembre: 245 días = 35 semanas = **8 meses**). En la voz solo "cuatro semanas" y "treinta y
  cinco"; "8 meses" solo en el rótulo. La grilla de la ficha tiene 20 casilleros y la abrochada otros 15 tildados
  (20 + 15 = 35).
- La plata: **4 socios** se fueron en el año con la rutina del primer día → **4 × $ 1.900 = $ 7.600 por mes** (la cuota
  de $ 1.900 es la de Estudio Mauro en gym-baja y gym-prueba; allá eran 6 bajas / $ 11.400 y 10 pruebas / $ 19.000:
  acá otro número y otra causa).
- Parte 2: Graciela, **Día 2 · Piernas · Semana 2 de 4**, 5 ejercicios (marca "1 de 5" en Q1 y va "3 de 5" en Q4).
  Panel: "Turno 19:00 · **23 en sala**" · "Hoy les toca cambio: **3**" (Nacho, Majo, Sole). Nacho: **Rutina A · semana
  4 de 4 · hizo 11 de 12** (3 veces por semana × 4 semanas = 12). "Enviada a Nacho ✓ · **19:02**". Nacho pasa a
  **Rutina B · Semana 1 de 4**. Panel del turno a las **19:35**: "¿Qué me toca?: **0**" · "Ya marcaron ejercicios:
  **23 de 23**" · "Con la rutina vencida: **0**".
- No hay ningún número de plata en la parte 2 (no se promete que vuelvan los 4 ni que nadie se vaya): la vuelta del
  $ 7.600 es "Con la rutina vencida: 0".

## Proyecto 3D (qué se reusa y qué es nuevo)
**Base: copia de `reels/gym-clase-suspendida`** (el más nuevo de la serie): `gen.mjs` (CORTE, chips, cartel verde,
burbujas, rótulos con guía, contadores, insertos de celular), `armar.mjs`, `assets/personajes.js` (`ELENCO.mauro`,
`ELENCO.clienta` versión gimnasio, `ELENCO.nacho`, y `majo` / `sole` de relleno), `prev.mjs`, `snap.sh`, `hojas.sh`,
`medir.py`, `medir-sfx.py`, `paso10.sh`, `partes/*.sh`, `assets/vendor`, `assets/sfx`, `assets/bgm`. Se sacan el
dormitorio, la calle con lluvia, la casa de Graciela, el pijama, el paraguas y las tomas de voz.

**LA SALA DE MUSCULACIÓN (nueva, armada con piezas que ya existen):**
- **La caja de la sala** es la de spinning de gym-cupo / gym-clase-suspendida (pared navy con franja crema, cartel
  ESTUDIO MAURO, reloj digital verde, ventilador, parlante, piso oscuro) **sin las bicis ni la tarima**. Que no se lea
  como "la sala de spinning vacía": piso de goma con dos franjas crema, un espejo largo en la pared del fondo (plano
  claro con marco navy, sin reflejo real: un degradé plano y dos brillos en diagonal) y los objetos de abajo llenándola.
- **Las pesas rusas** (`crearKettle`, verde de marca y navy), **el cajón pliométrico** y **las colchonetas** de
  `reels/gym-prueba/assets/tres.js` (l. ~352-372).
- **El mostrador** de la recepción de `reels/gym-baja/assets/tres.js` (l. ~214-222: mesada crema, cuerpo navy3, canto
  verde) puesto en un costado de la sala, y **la tablet con su atril** de gym-prueba (l. ~781) o la de gym-baja
  (l. ~783) para la parte 2.
- **El reloj** de la pared marca 19:00 (P1, Q1) y 19:35 (P3, Q3): mismo objeto, mismo lugar, que se lea.

**Nuevo (con costo estimado):**
1. **La caja de zapatos con las fichas** (el objeto del reel, ~medio día): caja de cartón crema con tapa apoyada
   detrás, "FICHAS" escrito a marcador navy en el frente (Lexend no: trazo de marcador, mayúsculas), y adentro 180
   fichas paradas (una `InstancedMesh` de láminas de cartulina crema, kraft y celeste apagado, con alturas y giros de
   semilla fija para que se vean apretadas y desparejas, puntas dobladas, tres separadores con letras). Sin marca.
   Tres estados: llena (P2), dada vuelta con las fichas desparramadas sobre el mostrador (P4, posiciones fijas por
   semilla, nada flotando ni atravesando la mesada), y en la parte 2 de pie, con "FICHAS" tachado, "BANDAS" escrito
   abajo y bandas elásticas verdes asomando.
2. **La ficha de Nacho** (protagonista del remate): cartulina crema blanda y gastada, bordes redondeados por el uso,
   una esquina doblada, una mancha circular de vaso; frente: "NACHO · RUTINA A · 13/4", arriba subrayado dos veces
   **"Cambiar en 4 semanas"**, y cuatro renglones a mano ("Sentadilla 3 × 12", "Remo 3 × 12 · 40 kg", "Press banco
   3 × 10", "Plancha 3 × 30 s"); dorso: grilla de 20 casilleros todos tildados y **una segunda ficha abrochada** (el
   broche metálico visible) con 15 tildes más. Texturas canvas, letra manuscrita ≥ 44 px en el cuadro final en los
   insertos. Que se dé vuelta sobre su eje en la mano de Mauro sin atravesar los dedos.
3. **Mancuernas y su rack** (un rack corto de dos estantes con 6 pares, cabezas hexagonales navy y agarre crema), **un
   banco plano** (tapizado navy, patas crema) y **un rack de sentadilla simple** al fondo (dos parantes navy y una barra
   con discos verdes apagados): tienen que leerse como gimnasio de barrio, no como depósito.
4. **El cronómetro** en la mano de Mauro (digital, chico, con cordón verde al cuello; la pantalla se lee en el inserto:
   0:14 en P1, 0:30 ✓ en Q1).
5. **Poses nuevas:** plancha de Nacho (antebrazos en la colchoneta, cuerpo recto; en P2 tiembla con una oscilación
   chica y se desploma boca abajo, cara de costado, sin atravesar la colchoneta), sentadilla de Graciela y Nacho a la
   par (P4; misma curva de animación con el mismo `t` para que vayan en espejo exacto), sentadilla al banco (Q3),
   balanceo de pesa rusa (Q4; hay una animación de relleno en gym-prueba, l. ~1162).
6. **Socios de relleno:** 5 en la cola del mostrador (P2) y 6-8 en la sala (genéricos del módulo con ropa de gimnasio
   de marca: navy, crema, verde apagado), sin caras de primer plano. "23" es el número del contador: no hace falta
   mostrar 23 personajes.
7. **Interfaz recreada** (texturas canvas, `crearCelInserto` y la tablet): la rutina de Graciela, el panel "Rutinas",
   el editor, la rutina nueva de Nacho, el panel del turno (detalle abajo).

## Planos
| t (s) | plano y cámara | qué pasa | objetos 3D | SFX |
|---|---|---|---|---|
| 0-4,4 | **P1 · 19:00.** La sala llena, plano general de 3/4 a la altura del pecho: Nacho en plancha en primer término abajo, Mauro agachado a su lado con el cronómetro, Graciela ya tocándole el hombro (cuadro 0 con el gesto en curso), dos socios detrás con la mano levantada. 2,4 Mauro se para: la cámara sube con él (grúa corta) y gira hacia el mostrador, donde se ve la caja. | "GIMNASIOS" gigante arriba · chip "Lunes, 19:00." · dos burbujas mudas chicas "¿Qué me toca?" sobre los de atrás (ya en el cuadro 0) · inserto chico del cronómetro "0:14" · 0,3-2,0 **Graciela: "Mauro, ¿qué me toca hoy?"** · 2,4-4,3 **Mauro: "Ya te digo. Busco tu ficha."** | sala, espejo, rack de mancuernas, pesas rusas, colchoneta, Nacho en plancha, Mauro con cronómetro, Graciela con toalla y bidón, 6-8 socios, mostrador con la caja al fondo | ambiente de sala (hierros lejos, música de gimnasio baja) · `k-tick-1` del cronómetro · `pop` del título y las burbujas · `whoosh-short` en la grúa |
| 4,4-7,8 | **P2 · montaje de la caja.** Tres beats de ~1,1 s con empujón de cámara. 4,4 inserto cenital de la caja (≥ 60 %), los dedos de Mauro pasando fichas. 5,6 plano general desde atrás del mostrador: la cola de cinco socios, Mauro de espaldas con la caja; al fondo, en foco medio, Nacho en plancha. 6,8 Nacho se desploma; 7,0 push-in a la caja. | Fichas que pasan con los nombres "Gabriel", "Gimena", "Gonzalo", "Gustavo" (ninguna Graciela) · burbujas mudas "¿Qué me toca?" que se apilan sobre la cola · contador arriba "¿Qué me toca?: 1 … 9 … 23" (rojo apagado) · el chip del reloj corre 19:00 → 19:35 · 7,0 rótulo rojo apagado: "23 socios · 35 min buscando fichas" | la caja de zapatos llena, las fichas, mostrador, cola de 5, Nacho en plancha y desplomado | `papel` / cartón por cada ficha (rápido, seco) · `pop` bajo por burbuja · `k-tick-1` por número del contador · golpe sordo en la colchoneta cuando Nacho cae (`k-cloth` + impacto blando) |
| 7,8-16,0 | **P3 · el remate, 19:35.** Plano medio a dos en el mostrador: Nacho llega secándose con la toalla, Mauro con la caja. 9,8 Mauro saca la ficha de un tirón; **inserto de la ficha (≥ 65 %)**, frente. 12,2 contraplano de Nacho. 13,3 Mauro da vuelta la ficha: inserto del dorso, el dedo recorre las tildes y llega a la ficha abrochada (push-in lento durante la pausa). 14,2 primer plano de Mauro. 15,0 primer plano de Nacho, quieto, con los rótulos. | Chip "19:35." · 7,9-9,6 **Nacho: "Mauro, ¿me cambiás la rutina?"** · 10,0-12,0 **Mauro: "Acá dice: cambiar en cuatro semanas."** (seguro, leyendo) · 12,3-13,3 **Nacho: "¿Y cuántas van?"** · 13,3-14,0 pausa (el dedo, las tildes) · 14,0-15,2 **Mauro: "…Treinta y cinco."** · 15,0-16,0 rótulo rojo apagado, de a uno: "La misma rutina hace 8 meses" → "Este año se fueron 4 con la rutina del primer día" → "4 × $ 1.900 = $ 7.600 por mes" | mostrador, caja, la ficha de Nacho (frente y dorso con la abrochada), toalla | `papel` al sacar la ficha · la música de sala baja a casi nada en la pausa · `k-tick-1` muy bajo por tilde que toca el dedo · `glitch-1` suave con el rótulo de la plata |
| 16,0-22,0 | **P4 · remate del remate.** 16,0 la caja dada vuelta, las fichas desparramadas en el mostrador (plano corto, 0,5 s), sube a plano medio de Mauro con Graciela enfrente. 19,0 primer plano de Graciela (mira a Nacho, mira a Mauro). 20,6 corte al plano general de la sala: Graciela y Nacho en sentadilla a la par, dos socios más atrás siguiéndolos; Mauro a un costado con la caja vacía en las manos. | 16,3-19,0 **Mauro: "Graciela, la tuya no aparece. Hacé la de Nacho."** (rendido, práctico) · pausa 0,4 · 19,4-21,0 **Graciela: "Esa la sé de memoria."** (tranquila, ya yendo) · 21,0-21,9 la sentadilla a la par, burbujas mudas chicas "1…" "2…" · 21,9 stinger | caja dada vuelta, fichas sueltas, Graciela, Nacho, 2 socios, Mauro con la caja vacía | cartón al volcarse · `whoosh-short` al corte · `pop` por número · **stinger** 21,9 (la música de sala cortada con el stinger) |

Último cuadro de P4 → `assets/img/fin-parte1.png` para el giro del cartel.

## CARTEL (22,0-23,7 s)
Time card de siempre: fondo verde de marca con manchas y burbujas, letras que rebotan: **"Un sistema"** / **"más
tarde…"** (navy sobre verde, centrado, dentro del 80 % seguro). Audio del narrador (Rasalgethi): se reusa
`reels/dist-pediste/assets/voice/nar.wav` ("Un sistema más tarde."). Nunca "Scalerics".

## PARTE 2 · la solución (23,7-43,6 s)
| t (s) | plano y cámara | qué pasa | objetos 3D | SFX |
|---|---|---|---|---|
| 23,7-28,8 | **Q1 · el mismo 19:00.** El MISMO encuadre del cuadro 0 (callback exacto: Nacho en plancha, Mauro agachado con el cronómetro). 24,2 el cronómetro llega a 0:30 ✓ y Nacho se levanta entero. Entra Graciela por donde entró antes, mirando su celular, sin tocarle el hombro. 26,6 **zambullida al celular de Graciela** (≥ 65 %). | Chip "Lunes, 19:00." · inserto chico del cronómetro "0:30 ✓" (verde) · 24,6-26,3 **Mauro: "Graciela, ¿qué te toca hoy?"** (de pasada, con media sonrisa) · 26,6-27,9 **Graciela: "Piernas. Acá la tengo."** · celular: la rutina de Graciela (detalle abajo) · toca el primer ejercicio → ✓ "1 de 5" · rótulo con guía: "Cada socio, su rutina en el celular" | sala, Mauro, Nacho, Graciela con celular, toalla y bidón | ambiente de sala · `cero` (ding) en 0:30 ✓ · `k-tick-2` al tocar · `pop` del ✓ |
| 28,8-35,3 | **Q2 · el panel.** El mostrador: la tablet en su atril donde estaba la caja; la caja al lado, con "BANDAS". Plano medio de Mauro en la tablet; 29,4 inserto de la tablet (≥ 70 %). 30,0 plano a dos con Nacho, que se acerca con la toalla. 32,6 inserto del editor (≥ 70 %), el dedo de Mauro. 34,4 inserto corto del celular de Nacho en su mano. | Panel "Rutinas · Turno 19:00 · 23 en sala" · "Hoy les toca cambio: 3" · 29,8-32,0 **Mauro: "Nacho. Semana cuatro. Te toca cambio."** · 32,3-33,3 **Nacho: "¿Ya? ¿Cuántas van?"** · 33,5-34,0 **Mauro: "Cuatro."** (seco, con el dedo ya en "Cambiar") · editor: tres cambios → "Guardar y enviar" → **"Enviada a Nacho ✓ · 19:02"** · vibra: "Rutina B · nueva · de Mauro · Semana 1 de 4" · rótulo: "El profe la cambia desde el panel" | mostrador, tablet con atril, caja con bandas, celular de Nacho (funda verde apagado, la de gym-baja) | `k-tick-2` por toque · `whoosh-short` al arrastrar el ejercicio · `cero` en "Enviada ✓" · `vibra` + `notification` en el celular de Nacho |
| 35,3-38,0 | **Q3 · el turno, 19:35.** 35,3-36,8 la tablet (≥ 70 %), push-in lento. 36,8-38,0 la sala: plano medio de Mauro al lado de Graciela, que baja en sentadilla hasta el banco; él le acomoda el hombro con dos dedos. | Chip "19:35." (el mismo reloj de P3) · panel "Turno 19:00 · 23 en sala" · "¿Qué me toca?: 0" (verde, el MISMO contador de P2, mismo lugar) · "Ya marcaron ejercicios: 23 de 23 ✓" (cuenta) · "Con la rutina vencida: 0" · rótulo verde: "19:35 · Mauro: enseñando" | tablet, sala, banco, mancuerna de Graciela, Mauro | `k-tick-1` por número · `pop` del ✓ · ambiente de sala |
| 38,0-43,6 | **Q4 · callback del remate.** Plano general corto: Nacho balancea la pesa rusa verde; Graciela a su lado (la misma posición de la sentadilla a la par de P4) arranca a copiarlo sin pesa y se frena con los brazos a medio camino. 39,4 plano medio de Graciela; contraplano de Nacho. 41,6 Mauro pasa por detrás con la tablet bajo el brazo. 42,8 inserto corto del celular de Graciela. | 38,6-39,5 **Graciela: "Nacho, ¿y eso?"** · 39,8-40,6 **Nacho: "Rutina nueva."** (contento, sin parar) · 40,9-42,0 **Graciela: "Esa no la sé."** · pausa 0,3 · 42,3-43,3 **Mauro: "Dale cuatro semanas."** · el celular de Graciela: "Piernas · 3 de 5 ✓" · Graciela se ríe y sigue con la suya | sala, pesa rusa verde, Nacho, Graciela, Mauro con tablet | el aire de la pesa rusa (`whoosh-short` bajo, en ritmo) · `pop` del ✓ · la música de sala más llena |

## CIERRE (43,6-47,0 s)
Mauro a cámara, apoyado en el mostrador con la tablet, la sala llena detrás (desenfocada), la caja con las bandas a un
costado. Tarjeta desde "Comentá": **"Comentá"** / **"RUTINA"** (en el recuadro verde de selección) / **"y te mando cómo
funciona para tu gimnasio"**. El último 1,5 s, abajo, chico: "La rutina de cada socio, en su celular" / "scalerics.com"
en verde. **Mauro: "Comentá RUTINA y te mando cómo funciona para tu gimnasio."**

## Interfaz recreada, pantalla por pantalla (Lexend, ≥ 36 px en el cuadro final; números en mono)
Rojo apagado `#c7655b` SOLO para el problema (el contador "¿Qué me toca?: 23", "35 min buscando fichas", "8 meses", "4
se fueron", "$ 7.600 por mes"); verde `#5ce611` para lo resuelto. Pantallas genéricas con los colores de Scalerics (sin
el diseño ni los íconos de ninguna app de entrenamiento ni de mensajería). Sistema: "Estudio Mauro · Rutinas".
- **Q1 · celular de Graciela:** cabecera "Estudio Mauro" · "Hola, Graciela" · tarjeta "Hoy te toca: **Día 2 · Piernas**"
  · "Semana 2 de 4" (barra de cuatro tramos, dos en verde) · lista con casillero a la izquierda: "Sentadilla con
  mancuerna · 3 × 12 · 8 kg" · "Estocadas · 3 × 10" · "Puente de glúteos · 3 × 15" · "Gemelos · 3 × 15" · "Plancha ·
  3 × 30 s" · recuadro crema "Nota de Mauro: cuidá la rodilla, bajá hasta el banco." · al tocar el primero: casillero
  verde ✓ y abajo "1 de 5".
- **Q2 · tablet, panel "Rutinas":** cabecera "Rutinas · Turno 19:00 · 23 en sala" · bloque "Hoy les toca cambio: **3**"
  con tres renglones: "Nacho · Rutina A · semana 4 de 4 · hizo 11 de 12 · [Cambiar]" · "Majo · Rutina A · semana 4 de 4
  · hizo 12 de 12 · [Cambiar]" · "Sole · Rutina B · semana 4 de 4 · hizo 9 de 12 · [Cambiar]" · debajo, más tenue, "Al
  día: 20".
- **Q2 · tablet, el editor:** "Nacho · Rutina A → Rutina B" · renglones con manija para arrastrar: "Sentadilla 3 × 12"
  → se reemplaza por "Balanceo con pesa rusa 3 × 15" (verde un instante) · "Remo 3 × 12 · 40 kg" → "45 kg" · "Press
  banco 3 × 10" (igual) · "Plancha 3 × 30 s" → "45 s" · "Cambia en: 4 semanas" · botón verde **"Guardar y enviar"** →
  **"Enviada a Nacho ✓ · 19:02"**. (Los renglones de arranque son los MISMOS de la ficha de cartón de P3.)
- **Q2 · celular de Nacho:** notificación "Estudio Mauro · Rutina nueva" → "**Rutina B** · de Mauro · Semana 1 de 4" y
  el primer renglón "Balanceo con pesa rusa · 3 × 15".
- **Q3 · tablet, panel del turno:** "Turno 19:00 · 23 en sala" · "¿Qué me toca?: **0**" · "Ya marcaron ejercicios:
  **23 de 23** ✓" · "Con la rutina vencida: **0**".
- **Q4 · celular de Graciela:** la misma lista, tres casilleros en verde, "3 de 5".
- **Tarjeta del cierre:** "Comentá" / "RUTINA" / "y te mando cómo funciona para tu gimnasio" · "La rutina de cada
  socio, en su celular · scalerics.com".

## El callback del cierre
Cada momento de la parte 1 tiene su vuelta: "Mauro, ¿qué me toca hoy?" → pregunta Mauro, "Graciela, ¿qué te toca hoy?"
/ "Piernas. Acá la tengo." (mismo encuadre del cuadro 0); la plancha abandonada (Nacho que se desploma) → el
cronómetro que llega a 0:30 ✓; "Cambiar en cuatro semanas" en el cartón, con 35 tildes → "Semana cuatro. Te toca
cambio." en el panel, "¿Cuántas van?" / "Cuatro."; los renglones de la ficha → los mismos renglones en el editor, que
cambian con un dedo; el contador "¿Qué me toca?: 23" → "0"; 19:35 buscando fichas → "19:35 · Mauro: enseñando"; "Esa la
sé de memoria." (la sentadilla a la par) → "Esa no la sé." / "Dale cuatro semanas."; la caja de FICHAS → la misma caja
con BANDAS.

## Voces (Gemini; sin Orus) · `partes/lineas.tsv` (id, voz, tono) + `partes/<id>.txt`
| id | quién | voz | texto | largo objetivo | notas |
|---|---|---|---|---|---|
| 01-graciela | Graciela | **Gacrux** | "Mauro, ¿qué me toca hoy?" | ~1,6 s | Recién llegada, contenta, sin apuro. Es la frase del reel: clara, "toca" bien marcado. |
| 02-mauro | Mauro | **Sadaltager** | "Ya te digo. Busco tu ficha." | ~1,9 s | Amable, parándose, en automático: lo dice treinta veces por día. |
| 03-nacho | Nacho | **Achird** | "Mauro, ¿me cambiás la rutina?" | ~1,6 s | Agitado de la plancha, de buen humor, sin queja. |
| 04-mauro | Mauro | Sadaltager | "Acá dice: cambiar en cuatro semanas." | ~2,0 s | Seguro, leyendo, casi orgulloso de tenerlo anotado. |
| 05-nacho | Nacho | Achird | "¿Y cuántas van?" | ~0,9 s | Curioso de verdad, no irónico. |
| 06-mauro | Mauro | Sadaltager | "…Treinta y cinco." | ~1,2 s | EL remate, después de 0,7 s de pausa: bajito, seco, contando todavía. Sin risa. Si suena a chiste actuado, regenerar. |
| 07-mauro | Mauro | Sadaltager | "Graciela, la tuya no aparece. Hacé la de Nacho." | ~2,7 s | Rendido y práctico, sin drama. |
| 08-graciela | Graciela | Gacrux | "Esa la sé de memoria." | ~1,5 s | Remate del remate: tranquila, con cariño, ya caminando. Si suena a burla o a reproche, regenerar. |
| - | cartel | Rasalgethi | "Un sistema más tarde." | ~1,6 s | Reusar `reels/dist-pediste/assets/voice/nar.wav`. |
| 09-mauro | Mauro | Sadaltager | "Graciela, ¿qué te toca hoy?" | ~1,6 s | De pasada, con media sonrisa: ahora pregunta él. |
| 10-graciela | Graciela | Gacrux | "Piernas. Acá la tengo." | ~1,3 s | Canchera, mostrando el celular. |
| 11-mauro | Mauro | Sadaltager | "Nacho. Semana cuatro. Te toca cambio." | ~2,2 s | Tres golpes cortos, leyendo la tablet. |
| 12-nacho | Nacho | Achird | "¿Ya? ¿Cuántas van?" | ~1,0 s | Sorprendido para bien. "¿Cuántas van?" con la misma melodía del 05. |
| 13-mauro | Mauro | Sadaltager | "Cuatro." | ~0,5 s | Seco, satisfecho. Es la vuelta de "Treinta y cinco.": mismo plano, mismo tamaño de burbuja. |
| 14-graciela | Graciela | Gacrux | "Nacho, ¿y eso?" | ~0,9 s | Frenándose a mitad del gesto. |
| 15-nacho | Nacho | Achird | "Rutina nueva." | ~0,8 s | Contento, balanceando, sin parar. |
| 16-graciela | Graciela | Gacrux | "Esa no la sé." | ~1,1 s | Medio ofendida en chiste. |
| 17-mauro | Mauro | Sadaltager | "Dale cuatro semanas." | ~1,1 s | De pasada, sin frenar, seco. |
| 18-mauro | Mauro | Sadaltager | "Comentá rutina y te mando cómo funciona para tu gimnasio." | ~3,0 s | A cámara, de colega a colega; "rutina" un poco marcado (en minúscula en el .txt). Si pasa de 3,2 s, atempo 1,06. |
- Sin voz: las burbujas "¿Qué me toca?", los nombres de las fichas, los rótulos, el contador, las pantallas, los socios
  de relleno.
- Si alguna voz de siempre (Sadaltager, Gacrux, Achird, Rasalgethi) no anda, no cambiarla: avisar.
- Pronunciación a verificar en el "oyó:": "cambiás" (cam-BIÁS), "Hacé" (ha-CÉ), "Acá dice" (que no suene "acá dise…
  cambiar" pegado: hay dos puntos), "Treinta y cinco", "Dale".

## Personajes
- **Mauro** (`ELENCO.mauro`): la ropa de siempre (remera navy3 con franja verde), sin vincha de micrófono (no es
  spinning); el cronómetro colgado del cuello con cordón verde; toalla crema al hombro. Expresiones: P1 concentrado en
  el cronómetro → amable; P2 buscando (`concentrada`); P3 seguro al leer → la cara se le va cayendo mientras cuenta
  tildes (`resignado` suave, ojos abiertos); P4 práctico, con la caja vacía y media sonrisa de "y bueno"; parte 2
  tranquilo, `sonrisa`. Que no cierre los ojos al hablar.
- **Graciela** (`ELENCO.clienta`, versión gimnasio de gym-cupo: calzas y remera, toalla al cuello, bidón): P1 recién
  llegada; P4 paciente → pícara; Q1 con el celular; Q3 concentrada en la sentadilla; Q4 se frena, `incredula` en
  chiste, y se ríe.
- **Nacho** (`ELENCO.nacho`, el de gym-baja): musculosa verde apagado o remera crema, toalla. P1-P2 en plancha
  (esfuerzo, tiembla, cae); P3 secándose, de buen humor; P4 en sentadilla, serio y prolijo; Q1 se levanta entero; Q2
  sorprendido para bien; Q4 contento con la pesa rusa.
- Majo y Sole: solo como nombres en el panel de Q2 (y, si suma, entre los socios de relleno, sin primer plano).
- 6-8 socios genéricos en la sala y 5 en la cola (P2), sin caras de primer plano.

## Paleta y texto
- Navy `#0b1220` / navy claro `#16243d` / navy3 `#1f3254`, crema `#efeee5`, verde `#5ce611`; kraft y celeste apagado
  solo en las fichas de cartón; **rojo apagado `#c7655b` SOLO para el problema**; verde para lo resuelto.
- Burbujas de diálogo como en gym-cupo (crema, borde navy 8 px, Lexend 800 ≥ 48 px). "…Treinta y cinco." y "Cuatro."
  en el MISMO lugar y tamaño. Las burbujas mudas "¿Qué me toca?" más chicas y sin nombre.
- Chips de tiempo: "Lunes, 19:00." · "19:35." · "Lunes, 19:00." · "19:35.".
- Anotar en "Hechos": "sala de musculación de Estudio Mauro (la caja de la sala de spinning sin bicis, con espejo,
  rack de mancuernas, banco, pesas rusas y colchonetas), mostrador con la caja de zapatos de fichas; interfaz recreada
  (rutina del socio en el celular, panel Rutinas en la tablet, editor, panel del turno); cartel verde".

## Sonido
- Ambiente de sala de musculación (hierros lejos, un disco que apoya, murmullo) y la música de gimnasio baja de
  `assets/bgm`; cartón y papel para las fichas; golpe blando de Nacho en la colchoneta. Si falta alguno en
  `assets/sfx`, uno real con licencia CC0 (autor, sitio y licencia en `fuentes.md`), nunca sintetizado.
- Techo por efecto -31 LUFS; voz siempre ≥ 6 LU por encima de música + SFX mientras habla. En la pausa antes de
  "…Treinta y cinco." la música baja a casi nada (no se corta seca: ese recurso ya se usó de más); stinger al final de
  P4; en la parte 2 la música más llena.

## Riesgos para el constructor
- **La caja tiene que leerse como caja de zapatos llena de fichas** en el primer vistazo (P1 al fondo, P2 de cerca):
  tapa apoyada, "FICHAS" a marcador, cartulinas desparejas. Que no parezca un fichero de oficina ni una caja de
  delivery.
- **La ficha de Nacho:** "Cambiar en 4 semanas" legible en el inserto del frente (≥ 56 px), y en el dorso las tildes
  contables a ojo (20 + 15) con el broche visible; al darla vuelta no atraviesa los dedos de Mauro.
- **La plancha y la caída de Nacho:** antebrazos apoyados, sin atravesar la colchoneta; al caer queda de costado con
  la cara visible, no un bulto. Es fondo en P2: no puede tapar el contador.
- **La sentadilla a la par (P4):** los dos con la misma fase exacta; rodillas y caderas sin atravesar la ropa; los dos
  socios de atrás un cuarto de ciclo tarde, para que se note que copian.
- **La sala no puede verse vacía** al sacar las bicis: llenar con el rack, el banco, el rack de sentadilla, el espejo
  y los socios; nada de pared navy lisa en más de un tercio del cuadro.
- **El espejo:** sin reflejo real (no hace falta) pero sin quedar como una ventana negra ni una pantalla vacía.
- **Q1 = cuadro 0:** misma cámara, misma posición de los tres; la diferencia tiene que leerse sola (Graciela mira el
  celular y no le toca el hombro; el cronómetro termina).
- Insertos de celular y tablet: textos ≥ 36 px en el cuadro final; el editor de Q2 es la pantalla más cargada: si no
  se lee en un celular, dejar tres renglones.

## Portada (borrador, para `portada.json`)
Cuadro limpio (`fondo_limpio`) de **P2/P3** (~7,6 s): Mauro con la caja de zapatos de fichas en las manos y la cola de
socios detrás, llenando la mitad de arriba (alternativa: P4, Mauro con la caja dada vuelta y Graciela enfrente).
- `chica`: "Lunes, 19:00."
- `grande`: "¿Qué me toca?"
- `sello`: "GIMNASIOS"
- Fondo navy `#0b1220`, `velo` "11,18,32", acento y sello `#5ce611`; copiar el `portada.json` de `anotamelo` y cambiar
  solo `t`, los textos y el `fondo_limpio`.
