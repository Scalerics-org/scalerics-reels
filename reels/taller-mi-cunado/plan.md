# taller-mi-cunado · plan · TALLERES, dolor + solución (3D real), ~50,4 s estimados

**De qué trata.** "Mi cuñado dice que es la batería." "¿Es mecánico?" "Tiene auto." No era la batería, ni el alternador, ni el burro: es el parlante del baúl, que queda prendido. Se lo puso el cuñado. Parte 2: la orden separa lo que pidió de lo que encontraron, con video. Walter se lo reenvía al cuñado: "Yo te dije." Al final viene el cuñado, mandado por el suyo: Walter.

- **Producto:** sistema a medida de diagnóstico con prueba. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 20,1 s + cartel 2,4 s + parte 2 24,9 s + cierre 3,0 s = 50,4 s. Parte 2 + cierre = 27,9 s (**55 %**).
- **Tope: 53 s, sin bajar del 51 %.**
  **Si la parte 1 pasa de 22 s:** 1) el inserto de la batería baja a 0,7 s; 2) sale la 05 y Walter niega con la mano.
  **Si se alarga la parte 2:** 1) Q4b baja a 0,9 s; 2) sale la cocina y Q3 arranca en el celular.
- **No se tocan:** la pausa antes de "Tiene auto."; el apagón; la pausa después de "Me lo puso mi cuñado."; el rótulo de plata (≥ 2,4 s); las dos veces "escribiendo…"; los 0,9 s del final.
- **Regla de oro:** nadie se burla del cuñado ni de Walter. Óscar pregunta en serio, Walter contesta en serio. **Nadie dice nunca "era culpa de tu cuñado".** Lo ve el que mira.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-walter | Umbriel | Mi cuñado dice que es la batería. | P1 y Q1 (mismo audio) | seguro, cita a una autoridad |
| 02-oscar | Charon | ¿Es mecánico? | P1 y Q6 (mismo audio) | curiosidad sincera, sin ironía |
| 03-walter | Umbriel | Tiene auto. | P1 (remate) | como si fuera un título; cae |
| 04-oscar | Charon | ¿La medimos? | P2 | ofrece, tranquilo |
| 05-walter | Umbriel | Ya la miró él. | P2 | amable; mi-RÓ |
| 06-walter | Umbriel | Mi cuñado dice que es el alternador. | P3 | la misma música que la 01 |
| 07-walter | Umbriel | Mi cuñado dice que es el burro. | P4 | la misma música; un poco cansado |
| 08-maxi | Puck | Jefe… ¿y esa luz? | P5 | bajito, intrigado |
| 09-oscar | Charon | ¿Y esto? | P5 | seco |
| 10-walter | Umbriel | Me lo puso mi cuñado. | P5 (remate) | orgulloso |
| 11-walter | Umbriel | Dice que no gasta nada. | P5 | informa, contento |
| 12-narrador | Rasalgethi | Un diagnóstico con prueba más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 13-oscar | Charon | Anotado. Ahora miramos. | Q1 | de rutina, sin discutir |
| 14-maxi | Puck | El auto está apagado. El parlante, no. | Q2 (remate) | informa a cámara del celular; pausa en la coma, "no" claro |
| 15-walter | Umbriel | Mi cuñado dice que era el parlante. | Q5 | la misma música que la 01 |
| 16-oscar | Charon | Sabe, tu cuñado. | Q5 (remate) | muy serio, generoso |
| 17-cunado | Schedar | Mi cuñado dice que es la batería. | Q6 | copia la música de la 01 |
| 18-cunado | Schedar | Tiene auto. | Q6 (remate final) | copia la música de la 03 |
| 19-oscar | Charon | Comentá CUÑADO y te mando cómo funciona. | cierre | a cámara, cálido |

19 tomas, 21 líneas oídas. Base de cada voz: `taller-salgo-manana/partes/lineas.tsv` (Óscar, Walter, Maxi). El cuñado: "hombre uruguayo de 42 años, seguro, simpático".
- **Se eligen juntas** 01, 06, 07, 15 y 17; y 03 con 18. Si no suenan a la misma frase, se pierde la serie.
- **Pronunciación:** "cuñado" está en siete líneas: en `vete-una-preguntita` una toma salió "cuñada". Descartar cualquiera sin la "o" final clara. En la 19 el medidor siempre oye "Comenta": pedir co-men-TÁ. "¿Y" al principio de la 08 y la 09 suele perderse. "Scalerics" no se dice.
- Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_0` (P1 = P3 = P4 = P5 = Q1 = Q5 = Q6)**, el de `taller-salgo-manana/partes/src/07-escena.js:27`: el auto de atrás en el centro, Walter a la izquierda, Óscar a la derecha. El baúl está en cuadro desde el segundo 0, cerrado. Lo que cambia es la fila de piezas del piso, la luz y quién está parado a la izquierda.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,8 | `CAM_0`, push-in leve. 01 (1,9) · aire (0,15) · 02 (0,8) · pausa (0,5) · 03 (0,8) · quietos (0,65) | "TALLERES" ≥ 150 px hasta 1,4 s, después el chip |
| **P2** 4,8-8,0 | Medio de Óscar y Walter, 04 (0,8) · aire (0,2) · 05 (1,0) · inserto del vano, la batería baja (1,2) | Etiqueta "Batería nueva: $ 6.900" |
| **P3** 8,0-10,1 | `CAM_0`, 06 (2,1) · Maxi apoya el alternador | Chip. "Alternador: anda bien" |
| **P4** 10,1-12,2 | `CAM_0`, 07 (1,9) · Maxi apoya el burro | Chip. "Burro: anda bien" |
| **P5** 12,2-20,1 | `CAM_0`. Apagón (0,7) · 08 (1,4) · el portón sube y push-in al parlante (0,8) · 09 (0,7) · aire (0,2) · 10 (1,4) · pausa (0,7) · 11 (1,5) · Óscar a cámara (0,5) | Chip. Rótulo rojo apagado desde el final de la 10: "$ 8.000" ≥ 130 px |
| **Cartel** 20,1-22,5 | - | "Un diagnóstico" / "con prueba" / "más tarde…" |
| **Q1** 22,5-28,1 | `CAM_0`, 01 (1,9) · aire (0,3) · 13 (1,6) · tablet (1,8) | Chip. "Lo que pidió" / "Lo que encontramos" ≥ 80 px |
| **Q2** 28,1-30,9 | Cerca del baúl abierto: el parlante, la pinza en el cable, Maxi grabando. 14 (2,6) | "1,2 A" ≥ 150 px · "Con el auto apagado" |
| **Q3** 30,9-34,4 | Cocina (0,7) · celular (1,8) · botones (1,0) | "El parlante queda prendido" ≥ 64 px |
| **Q4** 34,4-37,2 | Chat. Sale el video (0,5) · escribiendo (0,7) · nada (0,4) · escribiendo (0,4) · "Yo te dije." (0,8) | "Yo te dije." ≥ 110 px |
| **Q4b** 37,2-38,4 | Celular: el toque y la confirmación | "el arreglo ✓" ≥ 120 px |
| **Q5** 38,4-42,2 | `CAM_0`, 15 (2,1) · pausa (0,6) · 16 (1,1) | Chip. Rótulo verde |
| **Q6** 42,2-47,4 | `CAM_0`, auto gris. 17 (1,9) · aire (0,2) · 02 (0,8) · pausa, Walter asoma (0,6) · 18 (0,8) · la luz late, los ojos de Óscar (0,9) | Chip y "El cuñado" con guía |
| **Cierre** 47,4-50,4 | Óscar a cámara; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** "mi cuñado dice" / "Tiene auto." → batería nueva → alternador, burro, la fila crece → apagón, la luz verde → el parlante, "Me lo puso mi cuñado" → $ 8.000 → dos renglones → 1,2 A → el video al cuñado → "Yo te dije." → el cuñado en el lugar de Walter.

## Pantallas (textos exactos)
1. **Tablet (Q1):** "Orden 1.731" · "SBC 4127 · Walter" · bloque crema "Lo que pidió" / **"Cambiar la batería"** · bloque con borde verde "Lo que encontramos" / "Falta la prueba" · [Grabar video].
2. **Celular de Walter (Q3), mensaje:** "Mecánica Óscar" · gris: "Lo que pediste" / "Batería nueva · $ 6.900" · verde: "Lo que encontramos" / miniatura del parlante con ▶ y "0:12" / **"El parlante queda prendido"** / "Arreglo · $ 2.400".
3. **Celular (Q3), botones:** "¿Qué hacemos?" · [Lo que encontraron] · [Lo que pedí] · [Compartir] (toca este).
4. **Chat (Q4):** "Cuñado" · el video, a la derecha · "escribiendo…" ×2 · **"Yo te dije."** a la izquierda. Chat genérico: sin los colores ni el fondo de ninguna app.
5. **Celular (Q4b):** toca [Lo que encontraron] → **"Elegiste: el arreglo ✓"** · "Batería probada: anda bien" · "10:34 · queda en la orden".

## Objetos 3D
**Base: copia de `reels/taller-salgo-manana`** (`partes/src/01` a `08`, `assets/personajes.js`, `mk.sh`, `pk.sh`, `snap.sh`, `pasada-snap.sh`, `paso10.sh`). Ya tiene el baúl que se abre, el encuadre, la cocina, la tablet y el celular.
| cosa | archivo |
|---|---|
| Auto de Walter con `baul: true` y `porton` con bisagra; `T_ABIERTO` | `taller-salgo-manana/partes/src/02-taller.js:9-37`; `04-mundo.js:41-45` |
| Auto gris: otro `crearAuto` igual, con otro color y patente | la misma función |
| Taller, panel de herramientas, elevador | `taller-salgo-manana/partes/src/04-mundo.js:10-40` |
| Cocina de Walter, celular en la mano | `taller-salgo-manana/partes/src/04-mundo.js:145` y `:154` |
| Celular y tablet a pantalla llena | `taller-salgo-manana/partes/src/05-pantallas.js` (dibujos nuevos) |
| Mate, manos | `taller-salgo-manana/partes/src/04-mundo.js:143`; `04b-manos.js` |
| Vano motor visto de arriba, con el lugar de la batería | `taller-salgo-manana/partes/src/02-taller.js:94-110` (`vano`) |
| Alternador | `/home/user/scalerics-reels/reels/taller-garantia/assets/tres.js:381` (`crearAlternador`) |
| Un parlante de referencia, chico | `/home/user/scalerics-reels/reels/gym-clase-suspendida/assets/tres.js:178` |
| El cuñado: entrada nueva en `ELENCO`, copia de `daniel` | `taller-salgo-manana/assets/personajes.js:191` |

- **Sacar:** la carga, las reposeras, la sombrilla, la heladerita, la de auxilio, la correa, Graciela, Sergio y Héctor.
- **Nuevo:**
  1. **El parlante (lo primero que hay que probar).** Caja navy oscuro de ~1,15 × 0,55 × 0,4 m (en medidas del auto sin escalar, que el hueco útil es de ~1,27), dos conos grandes crema con aro verde emisivo. Tiene que llenar el baúl y pasar por encima del borde de abajo de la luneta, para que el brillo se vea con el portón cerrado. `luz(t)`: late de 0,35 a 1, una vez por segundo.
  2. **El apagón.** Las luces del taller bajan al 15-20 % en 0,15 s, con un relleno azulado, más una luz verde puntual en el baúl. Las caras se tienen que leer: es noche de dibujo, no negro. Queda así hasta el cartel.
  3. **Batería** (también en la fila): caja navy de ~0,3 × 0,2 × 0,2 m, tapa crema, dos bornes, franja verde la nueva y gris la vieja.
  4. **Burro de arranque:** cilindro de acero con otro más chico encima y un piñón. No hace falta detalle: la etiqueta lo nombra.
  5. **Pinza de medir:** cuerpo verde, mordaza, visor crema. Alcanza con el plano de Q2.
  6. **El cuñado:** la cara de Daniel **sin lentes**, chomba verde apagado de manga corta, sin campera. Que se note a la primera que no es Walter.
- **Continuidad:** la fila del piso es batería vieja (P3), + alternador (P3), + burro (P4, P5). En la parte 2 no hay ninguna pieza en el piso. El parlante está en el auto de Walter siempre, también en P1 y Q1: apenas un brillo verde en la luneta, para el que lo mire dos veces. En Q5 sigue puesto, apagado.

## Fondo y paleta
`taller-salgo-manana` fue celeste con zócalo navy; `quien-te-hizo-esto`, navy liso. Este: **pared verde salvia claro (~`#c9d6c0`), zócalo navy, piso crema.** El auto blanco se recorta contra el zócalo; el gris, también. En el apagón todo vira a navy y lo único verde vivo es el parlante. Por eso en la parte 1 **no hay otro verde `#5ce611` en la escena** antes de los 12 s (sí en los textos). Rojo apagado `#c7655b` solo en el rótulo de P5.
Recurso principal: el mismo encuadre siete veces, y lo que cambia es el piso, la luz y el hombre.

## Sonido
La música se corta en el apagón y no vuelve hasta el cartel; se corta otra vez en Q4 y en la pausa de Q6.
| acción | SFX |
|---|---|
| Batería que entra / piezas al piso | `k-metal-click.wav` / `k-chapa-pesada.wav`, una por pieza |
| El apagón | `k-metal-click.wav`, fuerte y seco |
| Portón del baúl | `puerta-auto.wav` |
| Rótulo de plata / fin de P5 / cortes | `glitch-1.mp3` / `stinger.wav` / `whoosh-short.mp3` |
| Celular / toques / tildes | `vibra.wav` / `click-soft.mp3` / `cero.mp3` |
| "escribiendo…" / "Yo te dije." | silencio / `pop.mp3`, solo |
| Ambiente del taller | `calle-tramo.wav`, muy bajo |

El parlante no suena nunca: está prendido, no en uso. Si sonara, lo habrían encontrado el lunes.

## Riesgos para construcción
- **La luz en la luneta con el portón cerrado.** Si el vidrio (opacidad 0,6) la come, bajarle la opacidad solo en P5. En P1 tiene que ser casi invisible: si se ve mucho, se quema el remate.
- **Maxi** está en P1, P3, P4 y P5, y apoya las piezas adelante, sin tapar a Walter ni a Óscar. Si caminar cuesta, que la pieza ya esté en su mano al corte y solo la apoye.
- **P3 y P4 son cortes sobre el mismo encuadre:** nadie puede saltar de lugar, salvo Maxi.
- **Q4 es el mejor chiste de la parte 2 y es mudo.** Nada más en pantalla, nada moviéndose. "Yo te dije." entra de golpe.
- **Q6:** que se entienda en 1 segundo que es otro hombre y otro auto. El chip "El cuñado" entra con la primera palabra. Walter asoma entero de hombros para arriba, del lado izquierdo del auto, no atrás de la burbuja.
- El portón, al abrirse, no atraviesa la cabeza de Óscar: que lo levante parado al costado.
- "Lo que pediste" y "Lo que encontramos" nunca aparecen con un tilde o una cruz: no es una corrección.

## Portada
Cuadro limpio de P1 (~1,2 s, `fondo_limpio`, sin rubro, burbujas, chip ni logo): Walter con el celular en alto, muy seguro, Óscar con el mate mirándolo y el auto en el medio, todo en la mitad de arriba. Pose propia para la portada: Maxi entre los dos con la batería nueva en brazos, grande. No mostrar el baúl abierto ni la luz verde.
`chica` "Mi cuñado dice:" · `grande` "¡Es la batería!" · `sello` "TALLERES" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `taller-salgo-manana` y cambiar `t` y textos.
