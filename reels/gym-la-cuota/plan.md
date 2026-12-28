# gym-la-cuota · plan · GIMNASIOS, dolor + solución (3D real), ~50,0 s estimados

**De qué trata.** A Mauro le da vergüenza cobrar y esconde la cuota en el conteo: "Ocho… nueve… la cuota… diez.". Cada vez que no se anima, sigue contando, y Leandro termina haciendo
24. Parte 2: el aviso, el pago y el recordatorio salen solos, y Mauro vuelve a contar repeticiones y nada más.

- **Producto:** automatización de cobro de cuotas. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,2 s + cartel 2,1 s + parte 2 22,7 s + cierre 3,0 s. Parte 2 + cierre = 25,7 s (**51 %**). Tope: 51 s; parte 1, 22,5 s.
- **Si la parte 1 se alarga:** 1) P2 baja a dos cortes (15 y 24); 2) el inserto del cuaderno baja a 1,9 s. **Si se alarga la parte 2:** 1) salen la 13 y la 14 ("¿Nada más?" /
  "Nada más."); 2) Q3 baja a 1,8 s.
- **No se tocan:** el cartelito "la cuota" entre el 9 y el 10; la pausa antes de "Once. Doce."; la pausa antes de "Te dije."; "HOY SÍ" legible; Q4 idéntico a P1; la pausa entre
  "sí" y "Con las sentadillas, no.".
- **Nadie queda mal:** Mauro está incómodo, nunca enojado ni vengativo. Leandro se olvidó. A nadie se le mira ni se le comenta el cuerpo.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-mauro | Mauro | Sadaltager | Ocho… nueve… la cuota… diez. | P1; en Q4 sin "la cuota" (mismo audio) | contando firme; "la cuota" bajito y rápido; "diez" firme otra vez |
| 02-leandro | Leandro | Puck | ¿Diez qué? | P1 y Q4 (mismo audio) | curioso, sin aire; tiene que servir para las dos |
| 03-mauro | Mauro | Sadaltager | Once. Doce. | P1 | escapándose, demasiado rápido |
| 04-leandro | Leandro | Puck | Mauro… ¿no eran diez? | P3 | sin aire, de buen humor |
| 05-mauro | Mauro | Sadaltager | Diez días que venció la cuota. | P3 | bajito, con apuro, sin reproche |
| 06-leandro | Leandro | Puck | ¿Y por qué no me dijiste? | P3 | sincero, casi preocupado |
| 07-mauro | Mauro | Sadaltager | Te dije. Entre la nueve y la diez. | P3 (remate) | honesto, seco; pausa corta después de "dije" |
| 08-graciela | Graciela | Gacrux | Mauro, ¿yo estoy al día? | P4 y Q5 (mismo audio) | al pasar, tranquila |
| 09-mauro | Mauro | Sadaltager | Por las dudas, hacé diez. | P4 (remate) | rendido, amable; ha-CÉ |
| nar | Narrador | Rasalgethi | Un recordatorio automático más tarde. | cartel | reusar `veterinaria-vacunas/assets/voice/narrador.wav` |
| 10-leandro | Leandro | Puck | Vence el diez. Listo, pagada. | Q1 | lee; pausa para el toque; conforme |
| 11-graciela | Graciela | Gacrux | Qué amable. Ni parece que debo. | Q2 | encantada, sin ironía |
| 12-mauro | Mauro | Sadaltager | Diez. Descansá. | Q4 | contento, liviano; descan-SÁ |
| 13-leandro | Leandro | Puck | ¿Nada más? | Q4 | desconfiado |
| 14-mauro | Mauro | Sadaltager | Nada más. | Q4 | con alivio, disfrutándolo |
| 15-mauro | Mauro | Sadaltager | Con la cuota, sí. Con las sentadillas, no. | Q5 (remate) | seguro, sin pensar; después seco y cariñoso |
| 16-graciela | Graciela | Gacrux | Nueve… diez. Listo. | Q5 (remate final) | cuenta fuerte, canchera; "Listo." cortito |
| 17-mauro | Mauro | Sadaltager | Comentá SENTADILLA y te mando cómo funciona para tu gimnasio. | cierre | a cámara, cálido; comen-TÁ |

**El narrador reusado dura 2,40 s:** el cartel real va a ser de ~2,4 s y el total de ~50,3 s (o recortarle el silencio del final).

17 tomas nuevas; 20 parlamentos en total con los tres repetidos, más el cartel. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de
locutor. Natural.".
- **La 01 es la toma más importante.** Necesita un silencio limpio antes y después de "la cuota" para poder sacarla en Q4. Largo objetivo 3,2 s; sin "la cuota", 2,3 s. Si no hay
  silencio limpio, regenerarla; no grabar otra para Q4.

## Plano por plano
Burbujas y chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final. **El número de repeticiones** es siempre el mismo objeto: 3D,
≥ 260 px, navy sobre la pared crema, en el mismo lugar del cuadro, sin tapar caras.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,6 | Plano a dos, 3/4 de frente, cuerpo entero a rodillas: Leandro a la izquierda en sentadilla (arranca abajo), Mauro a la derecha, medio cuerpo girado hacia él; el número entre los dos, arriba. Una bajada por número. Push-in corto a la cara de Mauro en la pausa antes de la 03 | "GIMNASIOS" ≥ 130 px hasta 1,3 s. Chip "Día 20, 19:00.". 8 (0,2) → 9 (1,1) → "la cuota" rojo apagado, ≥ 60 px (1,9) → 10 (2,7) → 11 → 12 |
| **P2** 5,6-8,2 | El mismo encuadre, tres cortes de ~0,85 s. Cambian el color de la cara de Leandro, el temblor y la cara de Mauro, que toma aire | 15, 19, 24. Burbujas mudas de a una: "La cuo…" (0,35 s) → "¡La espalda!" (0,45 s) |
| **P3** 8,2-15,9 | Leandro sentado en el banco, Mauro parado. Medio de Mauro en la 05; medio de Leandro en la 06; **plano a dos quieto 0,7 s, sin música**, y la 07 con push-in lento a Mauro | "24" chico arriba hasta la 05. "Entre la nueve y la diez." ≥ 60 px |
| **P4** 15,9-22,2 | Graciela en primer término a la derecha, con la mancuerna; Mauro detrás. Inserto del cuaderno 2,3 s. Vuelta a Mauro cerrándolo. Graciela baja una vez | "HOY SÍ" ≥ 110 px en letra manuscrita. Los dos rótulos, desde 0,6 s del inserto. Número "1" en el último 0,3 s |
| **Cartel** 22,2-24,3 | - | "Un recordatorio" / "automático" / "más tarde…" |
| **Q1** 24,3-28,9 | Leandro en el banco (1,0 s). Celular a pantalla llena, sin mano, un pulso verde marca el toque (3,2 s: mensaje 1,7 · toque 0,3 · pagada 1,2). Vuelta corta | Chip "Día 7, 19:40.". "vence el 10" ≥ 80 px. "Pagada ✓" ≥ 110 px |
| **Q2** 28,9-32,7 | Celular a pantalla llena (2,2 s, el mensaje se lee entero) y corte a Graciela para "Ni parece que debo." | Chip "Día 13, 10:00.". "Se te pasó la cuota del 10." ≥ 64 px |
| **Q3** 32,7-35,1 | Push-in a la tablet en el atril del mostrador, sobre el cuaderno cerrado | Tres bloques apilados con número ≥ 150 px: 171 / 6 / 3. Las filas de Leandro y Graciela, abajo |
| **Q4** 35,1-40,5 | **El encuadre exacto de P1.** Mauro no desvía la mirada ni una vez. En la 02 Leandro ya empieza a bajar y Mauro lo frena con la palma | 8, 9, 10, sin cartelito; el 10 pasa a verde con ✓ en la 12 |
| **Q5** 40,5-47,0 | **El encuadre exacto de P4.** Medio de Mauro en la 15, con la pausa en el medio. Vuelta a Graciela: una sola bajada en "Nueve… diez.", se para y deja la mancuerna. Mauro quieto 0,4 s | Número 9 → 10 en una sola bajada. Burbuja "Con las sentadillas, no." ≥ 60 px |
| **Cierre** 47,0-50,0 | Mauro a cámara, manos vacías; push-in suave; atrás Leandro con la botella y Graciela con la toalla | Tarjeta del guion |

**Prueba sin sonido:** 8, 9, "la cuota", 10, "¿Diez qué?" → 11, 12… 24 → "Diez días que venció la cuota." → "Entre la nueve y la diez." → "HOY SÍ" → "Por las dudas, hacé diez." → vence
el 10, Pagada ✓ → "Qué amable." → 171 / 6 / 3 → 8, 9, 10 ✓ → Graciela pasa de 9 a 10 en una bajada.

## Objetos 3D
**Base: copia de `reels/gym-que-me-toca`** (`gen.mjs`, `assets/tres.js`, `personajes.js`, scripts, sfx). Ya tiene la sala, el banco, el mostrador, la tablet en atril, los celulares de
inserto, las pesas rusas (`crearKettle`), las mancuernas (`crearMancuerna`), la pose `sentadilla()` con `cicloSent()`, a Mauro y a Graciela de gimnasio.
- **De `reels/gym-el-lunes-arranco`:** Leandro de gimnasio. `ELENCO.leandro` está en su `personajes.js`; el armado (`LEA`, `leandroG`, `VINCHA_L`, `SUDOR`, la mano abierta), en su
  `tres.js`, líneas ~700-770. Traer solo ese bloque. **Sin la etiqueta de la ropa** (se la arrancaron en ese reel).
- **Sacar:** la caja de FICHAS, las 180 fichas y las sueltas, `FICHA`, el cronómetro, la plancha de Nacho y Nacho mismo, la cola de socios, BANDAS y las pantallas de rutinas.
- **Ejercicio: sentadilla con una pesa rusa contra el pecho, no con barra.** La pose ya lleva las manos juntas adelante; una barra en la espalda obliga a brazos nuevos y tapa la cara.
  La barra queda en su rack, de fondo. Cámara siempre 3/4 de frente, nunca de atrás ni de abajo.
- **Nuevo, poco:**
  - **El número** (`TextGeometry`, un grupo con 1, 8, 9, 10, 11, 12, 15, 19 y 24): navy; verde solo en el 10 de Q4 y Q5. Entra con pop en el punto más bajo de cada bajada.
  - El cuaderno "CUOTAS": tapa navy, y un inserto plano con letra Caveat.
  - Interfaz: dos chats con botón de pago y un panel de tres bloques (partir de `cabecera`, `burbujaTxt` y `dibujarTurno`).
- Dos o tres socios de relleno al fondo, quietos o con curl. **Ninguno hace sentadillas** (que no compitan con el número).
- **Manos:** la pesa fija a las dos manos de Leandro; la mancuerna fija a una mano de Graciela, colgando al costado mientras habla.

## Fondo y paleta
`gym-el-lunes-arranco` fue vereda navy claro con interiores crema; `gym-pausa`, mostrador navy. Acá, **sala de musculación clara**: paredes crema `#efeee5` lisas (sin la franja diagonal), una
banda navy abajo, piso gris claro, espejo y equipamiento navy. Son los colores de `C2` en `tres.js`; las franjas y el zócalo también cambian. Ojo: el número crema no se lee sobre crema:
**sobre esta pared va en navy `#0b1220`**, y en verde con borde navy cuando está resuelto. Chips y burbujas, con borde navy. Rojo apagado solo en "la cuota" y en los rótulos de P4.
Recurso principal: el número gigante.

## Sonido
Todo está en `gym-que-me-toca/assets/sfx` y `bgm`. Música `pizzicato.wav`; se corta antes de "Te dije.", antes de "Por las dudas," y antes de "Con las sentadillas, no.".
| acción | SFX |
|---|---|
| Cada número | `pop.mp3`, siempre igual: es la firma sonora |
| El cartelito "la cuota" | `gota.wav`, bajito, en lugar del pop |
| Cortes del montaje | `whoosh-short.mp3` |
| Leandro apoya la pesa / Graciela deja la mancuerna | `k-metal-pesado-0.wav` / `k-metal-medio-1.wav` |
| Cuaderno se abre / se cierra | `k-book_open.wav` / `k-book_close.wav` |
| Rótulo de plata | `glitch-1.mp3` |
| Remate final de la parte 1 | `stinger.wav` |
| Llega el mensaje / toque / pagada | `vibra.wav` / `click-soft.mp3` / `cero.mp3` |
| El 10 en verde | `ding.mp3` |

## Riesgos para construcción
- **Sincronía:** el número, la bajada y la palabra tienen que caer juntos. Marcar los tiempos con el STT por palabra de la 01 y ajustar el período de la sentadilla a eso, no al revés.
- **Que parezca un castigo.** Se define en la cara de Mauro en P2: cejas de apuro (`CARA.resignado`), nunca fastidio.
- El cartelito "la cuota" dura 0,8 s: si no se lee, el reel no se entiende sin sonido. Es lo primero que hay que probar.
- Al recolorear la sala, revisar texto blanco o crema sobre pared crema.
- Rodillas y pies en la sentadilla: que no atraviesen el piso; la pesa, que no entre en el mentón al bajar.
- Q5: si la bajada de Graciela no se ve entera, se pierde el último chiste.

## Portada
Cuadro limpio de P1 (~3,4 s, en "¿Diez qué?"; `fondo_limpio`, sin gancho, burbujas ni logo): Leandro arriba con la pesa contra el pecho, mirando a Mauro; Mauro mirando para otro lado;
el **10** gigante entre los dos. Todo en la mitad de arriba.
`chica` "Ocho, nueve…" · `grande` "¿Diez qué?" · `sello` "GIMNASIOS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
Copiar el `portada.json` de `gym-que-me-toca`. La pared es clara: controlar que el velo deje legible el texto. No mostrar "la cuota".
