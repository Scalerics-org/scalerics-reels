# estetica-estoy-llegando · plan · CENTROS DE ESTÉTICA, dolor + solución (3D real), ~52,5 s estimados

**De qué trata.** "Lore, estoy llegando.", dice Carolina, con la toalla en la cabeza. Está en la esquina: la de su casa. Llega 25 minutos tarde, y a las 16:25 la sala entera está al teléfono diciendo "Estoy llegando." sin moverse del banco. Parte 2: la agenda pregunta antes. El martes siguiente la que está en la esquina del local es Carolina, y la de la toalla es Lorena.

- **Producto:** agenda online a medida con aviso de demora. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,0 s + cartel 2,4 s + parte 2 25,1 s + cierre 3,0 s = 52,5 s. Parte 2 + cierre = 28,1 s (**53 %**).
- **Si la parte 1 pasa de 22,5 s:** 1) sale la 02 "Dale, te espero." (Lorena levanta el pulgar); 2) el secador baja a 0,5 s.
  **Si se alarga la parte 2:** 1) sale la 13 "Llego tarde. Pero llego."; 2) Q2 baja a 3 s. Tope: 53 s.
- **No se tocan:** la toalla en el cuadro 0; la pausa y la apertura de plano antes de "La de casa." y de "La tuya."; el silencio de Lorena en P4 (0,9 s); los tres celulares en la oreja; el rótulo de plata (≥ 2,2 s); "No sabe: pregunta." (≥ 1,2 s); la pausa antes del último "Estoy llegando.".
- **Regla de oro:** nadie se queja ni acusa a nadie. Carolina nunca se siente en falta, porque para ella está llegando.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-carolina | Leda | Lore, estoy llegando. | P1 | convencida, alegre, con apuro fingido |
| 02-lorena | Kore | Dale, te espero. | P1 | cálida, de rutina |
| 03-carolina | Leda | Estoy en la esquina. | P2 y Q5 (mismo audio) | tranquila, informando |
| 04-lorena | Kore | ¿Qué esquina? | P2 y Q5 (mismo audio) | duda sincera, sin reproche |
| 05-carolina | Leda | La de casa. | P2 (remate) | como si fuera obvio |
| 06-carolina | Leda | ¿Viste? Estaba llegando. | P3 y Q3 (mismo audio) | contenta, con razón |
| 07-carolina | Leda | Qué lleno, Lore. ¿Venís atrasada? | P4 (remate) | admirada; la pregunta, con cariño |
| 08-marianoel | Callirrhoe | Estoy llegando. | P5 (remate) | al teléfono, segura, mintiendo mal |
| 09-mario | Algieba | Estoy llegando. | P5 (remate) | al teléfono, bajito, con pena |
| 10-mariacarmen | Vindemiatrix | Estoy en la esquina. | P5 (remate) | al teléfono, encantada |
| 11-narrador | Rasalgethi | Un aviso a tiempo más tarde. | cartel | caricaturesco; estira "tarde" |
| 12-carolina | Leda | ¿Cómo sabe? | Q1 | bajito, con sospecha cómica |
| 13-carolina | Leda | Llego tarde. Pero llego. | Q1 | confiesa; después, digna |
| 14-lorena | Kore | Tenemos veinticinco minutos. | Q2 | cómplice, con ganas |
| 15-lorena | Kore | Quince y veinticinco. En punto. | Q3 | satisfecha, media sonrisa |
| 16-carolina | Leda | ¿Y la gente? | Q4 | curiosa |
| 17-lorena | Kore | Llegando. | Q4 | tranquila, seca |
| 18-marianoel | Callirrhoe | Ni me senté. | Q4 | sorprendida, contenta |
| 19-carolina | Leda | La tuya. | Q5 (remate final) | obvia, simpática |
| 20-lorena | Kore | Estoy llegando. | Q5 (remate final) | calcada de la 01: misma música, mismo convencimiento |
| 21-lorena | Kore | Comentá LLEGANDO y te mando cómo funciona. | cierre | a cámara, cálida; "co-men-TÁ" |

21 tomas, 24 líneas oídas. Descripción base de cada voz (edad, acento): Lorena, María Noel, María del Carmen y Mario en `estetica-que-maria/partes/lineas.tsv`; Carolina en `estetica-lo-de-siempre/partes/lineas.tsv`. Mantener la separación de tono que ya tiene `estetica-que-maria/partes/procesar.sh`.
- **Elegir la 01 y la 20 juntas**, y la 05 con la 19.
- **Cortas:** 05, 17 y 19. Si el STT no las agarra, elegir por duración y onda; no regenerar por el "oyó:". Medir cada toma una sola vez.
- La 03, la 08, la 09, la 10 y la 20 van con un filtro de teléfono leve solo cuando se oyen del otro lado; si el que habla está en cuadro, limpias.

## Plano por plano
Burbujas ≥ 48 px, chips ≥ 44, rótulos ≥ 46, interfaz ≥ 44 y el dato clave ≥ 90 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,2 | Partida, 1080 × 960 cada mitad. **Arriba:** la puerta del gabinete abierta, Lorena a la izquierda en plano medio, la camilla vacía e iluminada atrás. **Abajo:** Carolina, plano medio corto; la toalla entera en cuadro y lo más claro de la mitad | "CENTROS DE ESTÉTICA" ≥ 120 px en dos líneas, sobre la mitad de arriba, sin tapar la cara de Lorena ni la camilla. Después el chip |
| **P2** 4,2-9,6 | Primer plano de Carolina, solo cielo atrás (1,5) · Lorena por la puerta de vidrio, desde afuera: se asoma y mira a los dos lados; 04 (2,3) · el plano de Carolina, 0,3 s igual, y travelling atrás de 0,5 s: la esquina, la puerta, la llave puesta; 05 (1,6) | Chip. En el primer plano, **nada que delate la casa** |
| **P3** 9,6-12,3 | `CAM_4` (puerta de vidrio desde adentro): Carolina entra de frente, Lorena de 3/4 | Chip "15:25." El reloj de pared visible, en hora |
| **P4** 12,3-16,0 | `CAM_3`: se abre el gabinete, 07 al salir (1,2) · contraplano por encima del hombro de Carolina: los tres en el banco, mirando (1,4) · primer plano de Lorena, quieta (1,1) | Chip "16:25." Sin rótulo: no pisar el silencio |
| **P5** 16,0-22,0 | El banco de frente (`CAM_5` abierta a tres) y cámara fija. Cada uno levanta el celular cuando le toca y lo deja en la oreja. En la 10, push-in mínimo | Una burbuja por vez. Rótulo rojo apagado desde el final de la 10, debajo del banco |
| **Cartel** 22,0-24,4 | - | "Un aviso" / "a tiempo" / "más tarde…" |
| **Q1** 24,4-32,2 | Encuadre de la mitad de abajo de P1, a pantalla entera, 0,6 · celular (1,7) · Carolina: toalla, ventana, 12 (1,4) y 13 (1,3) · celular (2,8) | Chip. Pantallas 1 a 3. Rótulo verde sobre la 12 |
| **Q2** 32,2-36,0 | Lorena con la tablet (0,5) · tablet a pantalla llena (2,0) · Lorena, 14; Vale entra al cuadro con el mate y el termo (1,3) | Pantalla 4. Rótulo verde en la tablet |
| **Q3** 36,0-39,4 | P3 idéntico; Carolina, peinada. Lorena señala el reloj | Chip "15:25." |
| **Q4** 39,4-43,4 | `CAM_3`: 16 y 17 con el banco vacío a la vista (2,0) · el banco: María Noel baja, no llega a apoyar, se endereza; 18 (2,0) | Chips "15:58." y "16:00." |
| **Q5** 43,4-49,5 | Primer plano de P2, idéntico, 03 (1,3) · Lorena en su casa: toalla y mate, 04 (1,1) · travelling atrás: la puerta de "Lorena Estética", 19 (1,6) · Lorena: se toca la toalla, 20 (2,1) | Chip "Martes 19, 8:35." Rótulo chico "Su turno: 9:00" al abrirse el plano |
| **Cierre** 49,5-52,5 | `CAM_C`: Lorena en el mostrador; atrás, el banco vacío y ordenado | Tarjeta del guion |

**Prueba sin sonido:** la toalla → la esquina es su casa → tres celulares en la oreja en la misma sala → "¿Llegás en hora?" → 15:25 en punto → el banco vacío → la puerta cerrada del local → la toalla de Lorena.

## Pantallas (textos exactos)
1. **Chat, 14:30:** "Lorena Estética" · "Hola, Carolina. Tu turno es a las 15:00. **¿Llegás en hora?**" · [Llego en hora] [Llego tarde] [Hoy no puedo].
2. **"¿A qué hora llegás?"** · 15:10 · **15:25** · 15:40.
3. **"A esa hora entra:"** · "Limpieza exprés · 30 min · $ 1.000" · "Completa · 1 h · $ 1.800" / "Jueves 14, 16:00" → **"Te esperamos 15:25 ✓"**.
4. **Tablet, "Martes 12":** "15:00" tachado → "15:25 Carolina · Exprés, 30 min ✓" · "16:00 María Noel · igual ✓" · "16:20 Mario · igual ✓" · "16:40 María del Carmen · igual ✓" · "19:00 Último turno ✓".

## Objetos 3D
**Base: copia de `reels/estetica-que-maria`** (`partes/src/01` a `08`, `personajes.js`, `gen.mjs`, `mk.sh`, `pk.sh`, `snap.sh`, `full.sh`, `paso10.sh`). Es la única con el banco para tres, la puerta de vidrio con campanita, el gabinete con hoja, el mostrador del cierre y las pantallas a lienzo. No copiar `partes/rec`, `assets/voice`, `assets/audio`, revisiones ni portada.
- **Ya está ahí:**
  - La sala, `HOJA`, `VIDRIO`, `CAMPANA`, `RELOJ`, `MESITA`, `MOSTR`: `partes/src/02-mundo.js` (banco ~l. 26; gabinete y camilla ~l. 29-35; puertas y reloj ~l. 62-75).
  - Un living (`LIV`, x = 40): `02-mundo.js` ~l. 74-84. Sirve para las dos casas: cambiar la ventana de noche a día y, para Lorena, los almohadones.
  - `TABLET` y `REVISTA`: `04-objetos.js` ~l. 41-50. `PANT` y `marco()`: `05-pantallas.js` ~l. 16-26. `enBanco()`: `06-poses.js` ~l. 39.
  - Cámaras `CAM_3`, `CAM_4`, `CAM_5`, `CAM_LIV`, `CAM_C`: `07-escena.js` ~l. 62-76.
  - `ELENCO.lorena`, `vale`, `carolina`, `mariaNoel`, `mariaCarmen`, `mario`: `assets/personajes.js` ~l. 118-126 y 208-214. Carolina está en el elenco, pero no en la escena: hay que crearla.
- **Traer:**
  - La pantalla partida (dos cámaras con `setViewport` y `setScissor`): `dist-descuento/assets/tres.js` ~l. 1640-1645.
  - El mate y el termo: `estetica-te-toca/assets/tres.js` ~l. 562-577.
  - Lorena de entrecasa: `lorenaCasa`, `estetica-consultas/assets/tres.js` ~l. 449-457.
  - Las llaves: `LLAVES`, `gym-clase-suspendida/assets/tres.js` ~l. 710.
- **Sacar:** el cuaderno, la letra, la hoja grande, la mascarilla, el bol, el pincel, María José.
- **Nuevo, poco:**
  - **LA TOALLA TURBANTE (lo primero que hay que probar):** casquete de esfera blanco crema que tapa todo el pelo, borde grueso (toro aplanado) sobre la frente y un rollo retorcido arriba (3 toros o una `TubeGeometry` en espiral corta que cae hacia atrás). **La misma pieza** para Carolina y Lorena. La capucha de `gym-clase-suspendida` (~l. 700) sirve de punto de partida, no de resultado: es una capucha. Con la toalla puesta, ocultar la coleta y la melena.
  - **LA ESQUINA:** un solo módulo de ~5 × 3 m: dos paredes en ángulo recto, ochava con puerta, vereda, cordón y cielo. Dos vestidos: casa de Carolina (crema, puerta de madera, un farolito, número "1520") y local (puerta de vidrio navy con "Lorena Estética", persiana a medias). Mismo encuadre en P2 y Q5.
  - **Tres celulares** sin logo (hay `CELM` en `04-objetos.js` ~l. 56) y la pose de celular en la oreja.
  - **El secador:** cilindro, boquilla y mango, solo en P1.
- **Continuidad:** en P3 el pelo de Carolina sigue húmedo (más oscuro); en Q3 y Q5, seco y con la coleta prolija. Nadie en ropa interior ni bata: buzo y pantalón. El reloj marca la hora del chip en todos los planos.

## Fondo y paleta
`estetica-que-maria` fue sala crema con panel azul. Acá: **panel del banco en verde apagado `#4d6b55`, paredes crema, y las dos esquinas con cielo celeste liso**. Las casas, navy claro `#16243d` de fondo para que la toalla crema sea lo más claro del cuadro. Verde `#5ce611` solo en la parte 2; rojo apagado `#c7655b` solo en el rótulo de P5.
Recurso principal: el plano que se abre y muestra dónde está de verdad el que dice "estoy llegando".

## Sonido
La música se corta en el silencio de P4 y antes del último "Estoy llegando.".
| acción | SFX (origen) |
|---|---|
| Puerta de vidrio (P2, P3, Q3, Q4) | `campanita.wav` (`estetica-que-maria`) |
| Puerta del gabinete | `puerta-abre.wav` |
| La calle en las dos esquinas y al asomarse | `calle-tramo.wav` (`ferreteria-google`), bajo |
| La llave en la puerta | `llaves.wav` (`dist-cartera`) |
| Se abre el plano (P2 y Q5, igual) | `whoosh-short.mp3` |
| Cada celular que sube a la oreja | `k-cloth_1.wav`, `k-cloth_2.wav` |
| WhatsApp / toques / tilde | `vibra.wav` y `notification.mp3` / `click-soft.mp3` / `cero.mp3` |
| Renglones de la tablet | `k-tick-1.wav` |
| El mate de Lorena | `sorbo.wav` (`vete-turno-bano`), bajo |
| Rótulo de plata / fin de P5 | `glitch-1.mp3` / `stinger.wav` |
| El secador | no está en el repo: CC0 real, o que no llegue a prenderlo |

## Riesgos para construcción
- **La toalla** tiene que leerse como toalla de recién bañada en 0,3 s y no como gorro ni venda. Volumen arriba y pliegues marcados.
- **El cuadro 0 partido:** título, dos caras, camilla y toalla. Si no entra, el título baja a 105 px; la camilla no se tapa.
- P2: si en el primer plano se ve la puerta, se quema "La de casa.". Lo mismo en Q5 con el local.
- P5: tres manos con celular en la oreja, sin atravesar rulos, lentes ni rodete. Si molesta, el celular del lado de afuera de cada cabeza.
- Que se entienda que hablan con **otra** gente: miran al frente o al piso, nunca a Lorena.
- Q4: María Noel no llega a tocar el banco.
- Q5: Lorena en su casa no puede parecer Carolina: melena castaña tapada, pero buzo verde, mate, otros almohadones, y el chip visible.

## Portada
Cuadro limpio de P1 con cámara propia (`fondo_limpio`, sin título, burbujas ni logo): Carolina con la toalla en la cabeza y el celular en la oreja, muy tranquila, y arriba, Lorena con la camilla vacía; todo en la mitad de arriba. No mostrar la sala ni la esquina: queman los remates.
`chica` "Martes, 15:00." · `grande` "“Estoy llegando”" · `sello` "ESTÉTICA" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `estetica-que-maria` y cambiar `t`, los textos y el `fondo_limpio`.
