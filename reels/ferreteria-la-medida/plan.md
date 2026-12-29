# ferreteria-la-medida · plan · FERRETERÍAS, dolor + solución (3D real), ~51,0 s estimados

**De qué trata.** Walter trae la medida de su casa en los brazos abiertos. Susana lo saluda, él la saluda, y la medida se fue. Gustavo corta: primero sobra, después falta. En la entrada ya hay tres clientes con los brazos en el aire. Parte 2: Walter mide, carga 82 × 25 en la tienda y el estante lo espera cortado. Al otro día entra otra vez con los brazos abiertos: es un abrazo. "¿De cuánto?"

- **Producto:** tienda online con cortes a medida. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura (estimada):** parte 1 22,1 s + cartel 2,3 s + parte 2 23,6 s + cierre 3,0 s = 51,0 s. Parte 2 + cierre = 26,6 s (**52 %**).
- **Si la parte 1 pasa de 22,5 s:** 1) sale la voz de la 05 y queda el gesto; 2) el segundo corte de sierra baja a 0,3 s; 3) el inserto del "84" se resuelve con la cinta en el plano general.
  **Si se alarga la parte 2:** 1) Walter ya está con la cinta al abrir Q1; 2) el inserto del hueco en Q3 baja a 0,9 s. Tope: 51,5 s, sin bajar del 52 %.
- **No se tocan:** los brazos en el cuadro 0; los 0,7 s con los brazos en alto; el rótulo de plata (≥ 2,2 s); los 1,5 s de silencio de P4; "82 × 25" en el celular (≥ 1,5 s quieto); el estante entre las manos (≥ 0,8 s); la pausa antes de "¿De cuánto?".
- **Regla de oro:** la medida es algo frágil y **todos la respetan**. Nadie se ríe de nadie. Gustavo, serio hasta el final.

## Voces (Gemini TTS; tonos completos en `partes/lineas.tsv`)
| id | quién | voz | texto | dónde |
|---|---|---|---|---|
| 01-walter | Walter | Umbriel | No me hables, que la pierdo. | P1 |
| 02-gustavo | Gustavo | Alnilam | ¿Qué cosa? | P1 |
| 03-walter | Walter | Umbriel | La medida. | P1 |
| 04-susana | Susana | Vindemiatrix | ¡Walter! ¿Cómo andás? | P2 y Q3 (mismo audio) |
| 05-walter | Walter | Umbriel | ¡Susana! | P2 |
| 06-walter | Walter | Umbriel | Era esto. | P2 y Q3 (mismo audio) |
| 07-susana | Susana | Vindemiatrix | Para mí era menos. | P2 (remate) |
| 08-walter | Walter | Umbriel | Sobra esto. | P3 |
| 09-walter | Walter | Umbriel | Falta esto. | P3 |
| 10-gustavo | Gustavo | Alnilam | Alargar, no alargo. | P3 (remate) |
| 11-gustavo | Gustavo | Alnilam | Levante la mano el que sigue. | P4 (remate) |
| 12-narrador | Narrador | Rasalgethi | Una tienda a medida más tarde. | cartel |
| 13-walter | Walter | Umbriel | Ochenta y dos. | Q1 |
| 14-gustavo | Gustavo | Alnilam | Esta no se mueve. | Q2 |
| 15-walter | Walter | Umbriel | Hablame, nomás. | Q3 |
| 16-gustavo | Gustavo | Alnilam | ¿Qué medida es? | Q4 |
| 17-walter | Walter | Umbriel | Es un abrazo. | Q4 |
| 18-gustavo | Gustavo | Alnilam | ¿De cuánto? | Q4 (remate final) |
| 19-gustavo | Gustavo | Alnilam | Comentá MEDIDA y te mando cómo funciona. | cierre |

19 tomas, 21 líneas oídas. La 06 se elige por segura: si duda, no sirve para Q3. La 08 y la 09 se eligen **juntas**, con la misma música. Medir cada toma una sola vez.

## Los brazos (lo primero que hay que probar)
**La pose `BRAZOS.medida`** (nueva, en el módulo local), copiada de la forma de `BRAZOS.ofrece` (`personajes.js` ~930): `manoI [0.43, 0.40, 0.36]`, `manoD [-0.43, 0.40, 0.36]`, codos hacia afuera y abajo (`[0.8, -0.8, -0.2]`). Son unos 82 cm entre palmas y ~95 cm por afuera.
Alcance verificado: hombro en x 0,215 / y 0,44 y brazo de 0,56 (`L1 + L2`); el objetivo queda a ~0,42, así que el codo queda apenas doblado, sin estirarse en cruz.
- **Manos:** `crearManoAbierta(piel, izq)` (`que-blanco/tres.js` ~290), puestas con `ponerMano` (~327): dedos hacia adelante y apenas arriba, **palmas enfrentadas**, pulgar arriba. No usar la mano cerrada de siempre: el gesto se lee por las palmas.
- **Rigidez:** brazos y hombros son un bloque. Se mueven el cuerpo entero, los ojos y la boca. Al caminar, pasos cortitos; las manos no oscilan (fijarlas al cuerpo, sin balanceo).
- **Cuentas del cuadro 9:16:** para que 95 cm ocupen ~2/3 del ancho hacen falta ~1,43 m de ancho y ~2,5 m de alto a la altura de las manos: con fov 41, la cámara a ~3,4 m. La cabeza queda en ~200 px.

| plano | ¿las dos manos? |
|---|---|
| Encuadre madre (P1, P4, Q3, Q4) | **sí, siempre, con ≥ 60 px de aire a cada lado** |
| P2, brazos en alto y búsqueda | sí; en alto van hacia arriba, no hacia los costados (`manoI [0.36, 0.95, 0.12]`, dist. ~0,54, casi al límite: probarla). La búsqueda no pasa de 100 cm |
| Inserto del "84" | sí: solo las dos palmas y la cinta, sin cara |
| Primer plano de Walter ("La medida.", "Es un abrazo.") | no: cara y los ojos que bajan; entre dos planos con manos |
| "Sobra / Falta esto" | una mano, pinza cerca de la cara: `crearMano(piel, "pinza")` (~303) |

## Plano por plano
**El encuadre madre `CAM_M` (P1 = P4 = Q3 = Q4):** desde atrás del mostrador hacia la puerta, a la altura del pecho. Walter de frente, centrado, en el tercio del medio, recortado contra el vidrio claro. Gustavo, de espaldas y desenfocado, en la esquina de abajo a la izquierda: hombro y nuca, ≤ 25 % del ancho, **sin tapar una mano**. Si molesta, sale de cuadro.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el dato clave ≥ 120 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,0 | `CAM_M`: Walter ya tiene medio cuerpo adentro, girado ~25° para pasar por la puerta, y se endereza (2,0) · medio de Gustavo, 02 (0,9) · primer plano de Walter, 03: los ojos bajan (0,9) · plano a dos: Gustavo con la cinta, de puntillas (1,2) | "FERRETERÍAS" ≥ 120 px arriba, hasta 1,5 s. Chip "Sábado, 10:00." |
| **P2** 5,0-12,0 | `CAM_M` un poco más abierto: Susana asoma por la puerta, atrás, corrida a la derecha (1,4) · los brazos para arriba y congelado (1,5) · búsqueda en tres posiciones, 100 / 60 / 84 cm, y la 06 (1,7) · Susana, la cabeza ladeada, 07 (1,4) · inserto de la cinta (1,0) | Nada en la pausa. "84" ≥ 200 px, en la hoja de la cinta |
| **P3** 12,0-18,2 | Inserto de la sierra (0,8) · medio de Walter, 08 (1,1) · sierra (0,5) · **el mismo encuadre**, 09 (1,0) · plano a dos: pausa, 10; push-in a Gustavo (2,8) | Chips de hora. Rótulo rojo apagado, los dos renglones juntos, desde 16,0 |
| **P4** 18,2-22,1 | Medio de Gustavo, de espaldas a la puerta, 11 (1,9) · `CAM_M` algo más alta: los tres quietos (1,5) · Gustavo se da vuelta (0,5) | Burbuja de la 11, que se va antes del silencio |
| **Cartel** 22,1-24,4 | - | "Una tienda" / "a medida" / "más tarde…" |
| **Q1** 24,4-31,2 | Walter de frente al hueco, visto desde adentro del hueco: pared a un lado, heladera al otro, las palmas apoyadas en los dos (1,6) · la cinta en el hueco, 13 (1,2) · celular a pantalla llena (2,2 + 1,8) | Chip "Martes, 21:00.". Los datos entran de a uno; quedan quietos "82 × 25 cm" y "$ 700" |
| **Q2** 31,2-34,2 | Tablet a pantalla llena (1,1) · Gustavo, el dedo en el número, 14 (1,3) · los tres estantes etiquetados (0,6), con la sierra en el corte | "82 × 25 cm" ≥ 180 px. Etiquetas ≥ 60 px |
| **Q3** 34,2-41,6 | `CAM_M` idéntico: Walter, manos en los bolsillos; el dedo de Gustavo en los labios va en un contraplano de 0,7 · 15 (1,2) · Susana y el saludo (2,0) · Gustavo le da el estante; Walter en pose `medida` con el estante, 06 (1,8) · inserto del hueco (1,2) | Chip "Jueves, 10:00.". Rótulo verde "82 cm · A la primera" |
| **Q4** 41,6-48,0 | `CAM_M` idéntico al cuadro 0: brazos en la misma pose, ahora con sonrisa (1,3) · medio de Gustavo, la cinta ya afuera, 16 (1,1) · primer plano de Walter, 17 (1,2) · medio de Gustavo: pausa y 18 (1,6) · `CAM_M`: la hoja de la cinta de palma a palma, los dos quietos (1,2) | Chip "Al otro día.". Burbuja "¿De cuánto?" ≥ 100 px |
| **Cierre** 48,0-51,0 | Gustavo a cámara, el estante etiquetado al lado; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** brazos duros en la puerta → lo saludan y los levanta → "84" → sobra, falta, $ 15.600 → tres estatuas → un número en el celular → el mismo número en la tablet → el estante justo entre las manos → brazos abiertos otra vez, "Es un abrazo." → la cinta.

## Objetos 3D
**Base: copia de `reels/ferreteria-que-blanco`** (`partes/src/01` a `07`, `personajes.js` y los scripts `mk.sh`, `pk.sh`, `snap.sh`, `full.sh`, `paso10.sh`). Ya tiene a Gustavo, Susana y Graciela con todos los arreglos de ropa, el mostrador (`MOS`), `TABLET`, `CEL`, `crearMano`, `crearManoAbierta`, `ponerMano`, rótulos, globos y el espacio de la casa (`LIV`, x = 40).
- **Traer:**
  - Walter: `taller-mas-o-menos/assets/tres.js` ~584 (`mkP({ ...ELENCO.walter, … })`) **con el bloque de arreglo de cuello y campera que sigue**.
  - La cinta métrica: `CINTA`, `hojaT`, `HOJA` y `enManoDe` de `corralon-falta-una/assets/tres.js` (~356-358 y ~960); la hoja estirada, ~1040.
  - La pantalla de la tienda: los `dibujar…`, `boton` y `txt` de `corralon-falta-una` (~672-740), con otros datos.
  - La orden en la tablet: la ficha de `que-blanco` (`03-pantallas.js`).
- **Sacar:** casillero de tarros, tapas, rodillo, parches, marcos, sillón y la foto.
- **Nuevo, poco:**
  - **La entrada:** el frente del local (z = 4,7) hoy solo tiene una vidriera plana. Hace falta una puerta de vidrio con marco navy, vano de ~1,0 m, abierta hacia adentro y quieta, y un plano claro de vereda atrás. Cajas y planos.
  - **El estante:** `caja` de 0,82 × 0,018 × 0,25 (engrosarlo a 0,03 para que se lea), madera clara, con etiqueta (`etiqT`). El mismo objeto en P3, Q2, Q3 y cierre, con otro ancho en P3 (no se nota: no hace falta exactitud).
  - **La sierra:** mesa navy con ranura, guarda crema y medio disco. En el inserto se ve el estante que avanza y **el pedacito que cae**; las manos de Gustavo lejos del disco.
  - **Tablas paradas** en vertical contra las paredes: cajas instanciadas en 3 tonos de madera.
  - **El hueco:** en `LIV`, pared crema a la izquierda y heladera (caja redondeada crema con manija navy) a la derecha, 82 cm entre medio.
- **La fila de P4:** Walter adelante al centro, pose `medida`. Atrás, Susana a la izquierda (una mano a la cintura, otra a la altura de los ojos) y Graciela a la derecha (palmas a 40 cm). Cámara a ~2,1 m de altura para que las cabezas y manos de atrás asomen por arriba. Si no entran sin taparse: tres franjas horizontales, una por cliente, que el 9:16 aguanta muy bien.
- **Continuidad:** la puerta abierta en todos los `CAM_M`. Sin tablet en la parte 1. Los tres estantes etiquetados siguen contra la pared en Q3.

## Fondo y paleta
`ferreteria-cosito` fue crema con gavetas y `ferreteria-que-blanco`, navy claro con living crema. Este va de **madera clara y luz de calle**: paredes laterales con tablas de pino paradas, el frente navy oscuro `#0b1220` con la puerta y la vidriera muy claras en el centro, piso crema. Walter se recorta contra el vidrio; su campera crema necesita el borde del marco navy o un vidrio gris azulado, no blanco puro.
Verde `#5ce611` en la hoja de la cinta, las etiquetas, la medida en pantalla y los tildes. Rojo apagado `#c7655b` solo en el rótulo de P3.
Recurso principal: la misma pose, tres veces en el mismo encuadre (aire, estante, abrazo).

## Sonido
La música se corta con los brazos en alto (P2), en el silencio de P4 y en la pausa de Q4. En P4, solo la calle y un reloj.
| acción | SFX |
|---|---|
| Puerta / alguien entra | `campanita.wav`, `puerta-abre.wav` (`ferreteria-encargo`) |
| Pasitos de Walter y de Gustavo | `paso-0..4.wav`, bajos |
| Brazos para arriba / buscan la medida | `whoosh-short.mp3` / `k-cloth_2.wav` |
| La cinta que sale y se enrolla | `bsb-cinta.wav` (es cinta adhesiva: probar corta y baja) + `k-tick-1.wav` al trabarse |
| **La sierra** | **FALTA**: "Table saw, cut" #1136 de BigSoundBank, CC0 (ver `fuentes.md`). Corta, con fundido, bien por debajo de -31 LUFS: es áspera |
| El pedacito que cae / el estante en el hueco | `madera-tabla.wav` (`ferreteria-encargo`) / `madera-golpe.wav` |
| Rótulo de plata / silencio de P4 / fin de P4 | `glitch-1.mp3` / `tictac.wav` muy bajo (`trabajar-con-scalerics`; copiar su crédito a `fuentes.md`) / `stinger.wav` |
| Escribir la medida / comprar / llega la orden | `bsb-teclas.wav` / `click-soft.mp3` / `notification.mp3`, `cero.mp3` |
| Calle / cortes | `calle-tramo.wav` bajo / `whoosh-short.mp3` |

## Riesgos para construcción
- **Que el gesto se lea a tamaño de celular.** Palmas enfrentadas, fondo claro liso entre las manos, nada atrás de ese hueco. Es lo primero que hay que probar.
- **Que los 82 de la parte 2 sean la pose del cuadro 0:** mismo objetivo de manos, misma cámara. El estante tiene que tocar las dos palmas, sin atravesarlas.
- **P2:** al subir y bajar, los brazos no atraviesan cabeza ni campera. Movimiento rápido (0,25 s) y quieto.
- "Era esto." tiene que verse distinto de la medida original: por eso la búsqueda ancha y angosta antes.
- **"Es un abrazo."** es la misma pose, no una nueva: si se abren más, se pierde el chiste (y el cuadro).
- La hoja de la cinta en Q4 va por delante del pecho de Walter, no a través.
- Q1: dos pantallas con muchos datos. Si no se leen en el celular, sale "Fondo 25 cm" como campo y queda en el dibujo.
- Susana entra dos veces por la misma puerta: que en Q3 no parezca un error, sino que siempre lo saluda igual.
- El "84" y el "82" nunca juntos en pantalla.

## Portada
Cuadro limpio de P1 (~1,0 s, `fondo_limpio`, sin rubro, burbujas ni logo): Walter en la puerta con los brazos abiertos, las dos manos adentro del cuadro, en la mitad de arriba.
`chica` "Vino con los brazos así." · `grande` "¿Cuánto mide?" · `sello` "FERRETERÍAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `ferreteria-que-blanco` y cambiar `t`, textos y `nota`.
Mostrar solo a Walter: la fila de P4 quema el remate.
