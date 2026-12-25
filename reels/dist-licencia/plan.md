# dist-licencia · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~52,7 s estimados

**De qué trata.** Martes 5 de enero: el pedido fijo de los martes sale solo y 9 de 14 comercios están cerrados por licencia. Rubén le discute a un cartel y el
cartel le contesta. Vuelven $ 216.000. Parte 2: en diciembre el sistema preguntó, el camión saltea a los cerrados, el cartel de Héctor le agradece y le devuelve
la pregunta. Rubén cierra media hora.

- **Producto:** automatización + hoja de ruta. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,7 s + cartel 2,2 s + parte 2 24,7 s + cierre 3,1 s. Parte 2 + cierre = 27,8 s (**53 %**).
- **Palabras:** 80 habladas (contando cartel y cierre), 23 tomas, ningún audio repetido.
- **Por qué Rubén va en el camión:** el ayudante del Ruso también está de licencia. No se explica ni hace falta.
- **Si la parte 1 se alarga:** 1) sale la 10 y "Saludos al Ruso." queda solo escrito (el gesto alcanza); 2) P2 baja a 1,6 s por cartel.
  **Si se alarga la parte 2:** 1) el celular de Q1 baja a 3,8 s; 2) sale la 19 y Héctor solo levanta las cejas. Tope: 53 s.
- **No se tocan:** la pausa antes de "Sí, a vos." (0,5 s) y la de después de "¿Y vos, cuándo cerrás?" (0,7 s); el rótulo de plata (≥ 2,2 s); cada cartel, ≥ 1,2 s
  legible y quieto; el "0" del panel (≥ 1,5 s); "de vuelta", que no se cambia por "perdidos".

## Voces (Gemini TTS; tonos en `partes/lineas.tsv`)
| id | quién | voz | texto | dónde |
|---|---|---|---|---|
| 01-ruso | Ruso | Zubenelgenubi | Cerrado por licencia. | P1 |
| 02-ruben | Rubén | Algenib | ¿Quién cierra en enero? | P1 |
| 03-ruso | Ruso | Zubenelgenubi | Todos, jefe. | P1 |
| 04-ruben | Rubén | Algenib | Héctor no cierra nunca. | P3 |
| 05-ruso | Ruso | Zubenelgenubi | Rubén: te avisé. | P3 |
| 06-ruben | Rubén | Algenib | ¿Cuándo? | P3 |
| 07-ruso | Ruso | Zubenelgenubi | En diciembre. Dos veces. | P3 |
| 08-ruben | Rubén | Algenib | ¿A mí? | P3 |
| 09-ruso | Ruso | Zubenelgenubi | Sí, a vos. | P3 (remate) |
| 10-ruso | Ruso | Zubenelgenubi | Saludos al Ruso. | P3 |
| 11-ruben | Rubén | Algenib | Los fideos pasearon más que yo. | P4 |
| 12-narrador | Narrador | Rasalgethi | Una pregunta más tarde. | cartel |
| 13-hector | Héctor | Sadaltager | Por fin. Alguien que anota. | Q1 |
| 14-ruben | Rubén | Algenib | ¿No parás? | Q2 |
| 15-ruso | Ruso | Zubenelgenubi | Están de licencia. | Q2 |
| 16-ruben | Rubén | Algenib | Pará. Hay un cartel. | Q3 |
| 17-ruso | Ruso | Zubenelgenubi | Rubén: gracias por preguntar. | Q3 |
| 18-ruso | Ruso | Zubenelgenubi | ¿Y vos, cuándo cerrás? | Q3 (remate) |
| 19-hector | Héctor | Sadaltager | ¿Ya? | Q4 |
| 20-ruso | Ruso | Zubenelgenubi | Dijiste el dieciocho. | Q4 |
| 21-nico | Nico | Fenrir | ¿Se tomó licencia? | Q5 |
| 22-ruso | Ruso | Zubenelgenubi | Media hora. | Q5 (remate) |
| 23-ruben | Rubén | Algenib | Comentá ENERO y te mando cómo funciona para tu distribuidora. | cierre |

El Ruso lee siempre igual de neutro: la gracia es que le pone la misma voz a "Cerrado por licencia." que a "Sí, a vos.". Riesgos de pronunciación: "avisé",
"parás", "pará", "cerrás", "Comentá" (todas agudas). "¿Ya?" y "¿A mí?" son cortísimas: el STT puede no oírlas, no descartarlas por eso.

## Los carteles (literales; son el reel)
Hoja crema, marcador navy a mano (Caveat 700), título en mayúsculas, dos tiras de cinta. Título ≥ 90 px y segunda línea ≥ 80 px en el cuadro final.
| dónde | título | segunda línea |
|---|---|---|
| Rotisería Graciela (P1) | CERRADO POR LICENCIA | Vuelvo el 18. O el 25. ("O el 25." con otra birome, apretado) |
| Kiosco Susana (P2) | CERRADO POR LICENCIA | Estoy en la playa. Vos no. |
| Bar Walter (P2) | CERRADO POR LICENCIA | Si viene a cobrar: vuelvo en marzo. |
| Súper Héctor (P3), por dobleces | CERRADO POR LICENCIA | Rubén: te avisé. / En diciembre. Dos veces. / Sí, a vos. / Saludos al Ruso. |
| Súper Héctor (Q3), por dobleces | CERRADO POR LICENCIA | Rubén: gracias por preguntar. / ¿Y vos, cuándo cerrás? |
| Oficina de Rubén (Q5) | CERRADO POR LICENCIA | Vuelvo 14:30. |

## Plano por plano
Burbujas ≥ 44 px; chips ≥ 44 px; rótulos ≥ 46 px; textos del celular y del panel ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final. Cuando el Ruso lee un
cartel que está en pantalla, **no lleva burbuja**: el texto ya está en la hoja y se marca con un subrayado verde al ritmo de la voz.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,5 | 3/4 desde el cordón: persiana y cartel al centro, el Ruso a la izquierda con la zorra, Rubén a la derecha con los brazos en jarra, la cola del camión asomando. Push-in corto. Primer plano de Rubén en la 02; plano a dos en la 03, el Ruso gira la cabeza despacio | "DISTRIBUIDORAS" ≥ 130 px hasta 1,5 s, sin tapar el cartel. Chip "Martes 5 de enero.". "FIJO · MARTES" en las cajas |
| **P2** 4,5-8,4 | Dos cortes secos de 1,9 s, el mismo encuadre: hombros de los dos de espaldas abajo, cartel ≥ 60 % del ancho. En el segundo, Rubén ya tiene los hombros caídos | "Cerrados: 2" → "3" en rojo apagado |
| **P3** 8,4-18,8 | Rubén de frente, caminando, la persiana desenfocada atrás (el que mira la ve antes que él). Se da vuelta. Perfil: Rubén y la hoja frente a frente, el Ruso al lado desdoblando. **Inserto de la hoja en cada doblez**, contraplano de Rubén en "¿Cuándo?" y "¿A mí?". Final: el Ruso con la mano en el pecho, Rubén lo mira | Sin rótulos. Subrayado verde en cada línea leída |
| **P4** 18,8-22,7 | El muelle, el camión de culata. Se abren las hojas: lleno hasta el techo, igual que a la mañana. Medio de Rubén con un paquete de fideos | Chip "18:00.". Rótulo rojo apagado: "9 de 14, cerrados" / "$ 216.000 de vuelta" (≥ 110 px) |
| **Cartel** 22,7-24,9 | - | Time card verde: "Una pregunta" / "más tarde…" |
| **Q1** 24,9-31,3 | Héctor en la puerta, persiana arriba, góndolas con luz. Celular a pantalla llena, un pulso verde marca los toques (pregunta 1,2 · calendario 1,2 · pedido 1,1 · anotado 0,8). Vuelta a Héctor en la 13 | Chip "Diciembre.". Las pantallas del guion. Rótulo verde "Le llega solo a cada comercio" |
| **Q2** 31,3-35,1 | Cabina de frente, sin parabrisas: el Ruso al volante, Rubén de copiloto girando la cabeza detrás de cada persiana que pasa. Inserto de la hoja de ruta en el soporte (1,5 s) | Chip "Martes 5 de enero.". "Hoy: 5 paradas" ≥ 90 px. Rótulo verde "Ya saltea a los cerrados" |
| **Q3** 35,1-41,2 | Cabina en la 16; corte al **encuadre exacto de P3**, sin zorra ni cajas. Inserto del primer doblez; Rubén orgulloso. Inserto del segundo; **primer plano de Rubén, 0,7 s, boca abierta sin voz** | Subrayado verde |
| **Q4** 41,2-46,0 | Desde adentro del súper: la persiana sube y descubre de abajo hacia arriba la zorra, las cajas y al Ruso. Medio de Héctor. Inserto del panel | Chip "Lunes 18, 8:00.". "HÉCTOR · PARA LA VUELTA" en las cajas. Panel del guion, el "0" ≥ 200 px. Rótulo verde "$ 216.000 que no salieron a pasear" |
| **Q5** 46,0-49,6 | El descanso: Nico y el Ruso, hombro con hombro, frente a la puerta vidriada; el cartel entre los dos; atrás del vidrio Rubén dormido, el pecho sube y baja. Push-in al cartel en la 22 | Chip "14:00.". "Vuelvo 14:30." ≥ 90 px |
| **Cierre** 49,6-52,7 | Rubén a cámara en la oficina, sombrero corrido hacia atrás, el cartel en la mano y el panel en el monitor | Tarjeta "Comentá" / "ENERO" (recuadro verde) / "y te mando cómo funciona para tu distribuidora" · último 1,5 s: "Enero, Carnaval o Turismo: pregunta antes" / "scalerics.com" |

**Prueba sin sonido:** cartel → cartel → cartel → la hoja que contesta → camión lleno, $ 216.000 → "¿Cerrás en enero?" → 5 paradas → "gracias por preguntar" → 0 de vuelta →
"Vuelvo 14:30.". Se entiende entero.

## Objetos 3D
**Base: copia de `reels/dist-camion`** (`assets/tres.js`): es el único que ya tiene la calle, el camión, la cabina, el muelle, la oficina vidriada, Héctor y el Ruso juntos.
- **De ahí se reusa:** LA CALLE con Súper Héctor y la persiana de lamas (`persiana`, y `cartelBanco` como hoja pegada), `crearCamion` y `puertasCam`, la zorra, LA CABINA con la rambla,
  EL MUELLE, LA OFICINA VIDRIADA con el descanso, la hoja de ruta en el soporte, `crearRotulo`, `crearManoInserto`.
- **`personajes.js`:** el de `dist-el-sobrino`, el más nuevo que tiene al Ruso (el de `taller-el-ruido` no lo tiene). Nico es `ELENCO.empleado`. El Ruso con el chaleco de franjas de `dist-camion`.
- **De `dist-un-paquete`:** la persiana que sube (`ponerPersiana`) para Q4 y el paquete de fideos. **De `dist-vacaciones`:** el sombrero de Rubén.
- **Sacar:** rotisería y cafetería por dentro, remitos, mapa, pantalla partida.
- **Nuevo:**
  - **Fachada con persiana baja, una sola:** cambian letrero, color de pared y cartel (Graciela, Susana, Walter). Letreros "ROTISERÍA GRACIELA", "KIOSCO SUSANA", "BAR WALTER".
  - **La hoja doblada:** cinco paneles con bisagra, cada uno rota de 180° a 0 en 0,25 s con un rebote chico. Los de abajo, ocultos hasta que se abren. Texturas distintas en P3 y Q3.
  - **Copiloto:** segunda butaca y la ventanilla derecha con persianas que pasan (reusar la fachada).
  - **Pantallas:** chat con botones, calendario de enero, hoja de ruta, panel.
- **Manos:** el Ruso toca el borde de la hoja y corta al inserto; el doblez se abre solo, sin mano en cuadro.

## Fondo y paleta
De día y con sol: paredes crema y navy claro, cielo celeste liso. La hoja crema tiene que destacarse: persianas navy `#16243d`, no grises. Verde `#5ce611` para el
subrayado, la hoja de ruta y el "0"; rojo apagado solo en el contador de P2 y el rótulo de P4. Recurso principal: el cartel a mano gigante.

## Sonido
Música seca en la pausa antes de "Sí, a vos.", en la de "¿Y vos, cuándo cerrás?" y en Q5 (queda el ronquido bajito).
| acción | SFX |
|---|---|
| Calle de enero | `calle-tramo.wav`, muy bajo |
| La zorra | `bsb-rueditas.wav` |
| Cortes de P2 | `k-tick-1.wav` |
| Cada doblez de la hoja | `papel.wav`; el de "Sí, a vos.", `papel-fuerte.mp3` |
| Rubén se da vuelta | `whoosh-short.mp3` |
| Puertas del camión / rótulo de plata | `k-chapa-pesada.wav` / `glitch-1.mp3` |
| Llega el mensaje / toques / anotado | `notification.mp3` / `click-soft.mp3` / `cero.mp3` |
| Cabina | `k-motor-bajo.wav`; al frenar, `k-neumatico-abre.wav` |
| La persiana sube | `bsb-cortina.wav` |
| Rubén dormido | `bsb-ronquido.wav`, bajito |

## Riesgos para construcción
- **La legibilidad de los carteles es todo.** Si uno no se lee en 1 s en el celular, se agranda la hoja, no se acorta el plano.
- En P3 la hoja abierta es larga: en el inserto se encuadra el doblez nuevo y el anterior, nunca los cinco.
- El que mira no puede leer un doblez antes de tiempo: ni en el plano general ni en Q3.
- Las cuatro fachadas tienen que parecer cuatro locales: color, letrero y ancho distintos.
- P4: que las cajas sean las mismas y en la misma posición que en P1.
- Q5: el sombrero no puede atravesar la cara ni la silla; si molesta, va en el escritorio y Rubén duerme con la cabeza hacia atrás.

## Portada
Cuadro limpio de P1 (~2,6 s, `fondo_limpio`, sin gancho, burbujas ni logo): Rubén incrédulo y el Ruso con la zorra, la persiana y el cartel entre los dos, en la mitad de arriba.
`chica` "Primera semana de enero." · `grande` "¿Otro cerrado?" · `sello` "DISTRIBUIDORAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
No usar la hoja de Héctor: quema el remate.
