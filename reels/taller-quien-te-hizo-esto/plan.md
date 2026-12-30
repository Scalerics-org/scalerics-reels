# taller-quien-te-hizo-esto · plan · TALLERES, dolor + solución (3D real), ~51,0 s estimados

**De qué trata.** Óscar se escandaliza por un escape atado con alambre. Lo ató él, en marzo, "hasta el lunes". Nadie lo anotó, y no es el único. Parte 2: el mismo viernes de marzo queda en la ficha con foto, precio y fecha; el sábado le llega a Walter, el lunes se hace y se cobra. En diciembre, la misma pregunta es un elogio.

- **Producto y qué no se promete:** `fuentes.md`.
- **Estructura (estimada):** parte 1 21,2 s + cartel 2,4 s + parte 2 24,4 s + cierre 3,0 s = 51,0 s. Parte 2 + cierre 27,4 s (**54 %**).
- **Si se alarga la parte 1:** 1) sale "Desde marzo." (−0,9; lo dice el chip); 2) P2 arranca directo en el inserto de las manos (−0,4). **Si se alarga la parte 2:** 1) Q1 entra en "El lunes venís…" (−0,9, cortando el audio en el silencio); 2) Q3 baja a 1,3 s. Tope 52 s.
- **No se tocan:** los 0,9 s antes de "Aguantó, ¿eh?"; el rótulo de plata (≥ 2,0 s); el inserto del doble moñito (≥ 0,7 s); los 0,7 s antes de "Se nota."; el llavero (≥ 0,9 s).
- **Regla de oro:** nadie se enoja. Walter dice "Vos." como quien da la hora.

## Voces (Gemini TTS)
| id | quién | voz | texto | tono | dónde |
|---|---|---|---|---|---|
| 01-oscar | Óscar | Charon | Qué desastre. ¿Quién te hizo esto? | indignado de oficio, casi ofendido | P1 |
| 02-walter | Walter | Umbriel | Vos. | natural, amable, sin reproche | P1 y Q5 (mismo audio) |
| 03-oscar | Óscar | Charon | Aguantó, ¿eh? | orgullo que se escapa | P1 (remate) |
| 04-walter | Walter | Umbriel | Desde marzo. | elogio sincero | P1 |
| 05-oscar | Óscar | Charon | Es provisorio. El lunes venís y lo hacemos bien. | tranquilo, convencido | P2, P5 y Q1 (mismo audio) |
| 06-walter | Walter | Umbriel | El lunes estoy. | convencidísimo | P2, P5 y Q1 (mismo audio) |
| 07-maxi | Maxi | Puck | ¿Y eso dónde está anotado? | curiosidad, sin acusar | P3 y Q1 (mismo audio) |
| 08-oscar | Óscar | Charon | Acá. | seco, seguro | P3 y Q1 (mismo audio) |
| 09-graciela | Graciela | Gacrux | Óscar, se me soltó el moñito. | como si fuera una pieza del auto | P4 |
| 10-narrador | Narrador | Rasalgethi | Una lista de pendientes más tarde. | el de siempre | cartel |
| 11-walter | Walter | Umbriel | Uh. El moñito. | se acuerda de golpe | Q2 |
| 12-graciela | Graciela | Gacrux | Óscar, me escribió el paragolpes. | asombrada y contenta | Q4 |
| 13-oscar | Óscar | Charon | Qué prolijo. ¿Quién te hizo esto? | la melodía de la 01, pero encantado | Q5 |
| 14-oscar | Óscar | Charon | Se nota. | bajito, satisfecho | Q5 (remate) |
| 15-walter | Walter | Umbriel | ¿Y el moñito? | un poco de pena | Q5 |
| 16-oscar | Óscar | Charon | Comentá PENDIENTES y te mando cómo funciona. | a cámara, amable | cierre |

16 tomas, 23 líneas oídas. La 05 se oye tres veces: elegirla primero, con ≥ 0,2 s de silencio después de "provisorio". La 02 tiene que servir para acusar y para felicitar: neutra. 02, 08 y 14 son cortísimas y el STT puede no oírlas: elegir por duración y onda. La 13 se elige escuchada al lado de la 01. Medir cada toma una sola vez.

## Set y cámaras
Un solo set: el taller. Más un rincón chico para Walter en Q2 (pared lisa crema, una mesada, luz de mañana).
| cámara | qué se ve |
|---|---|
| **`CAM_0`** (P1, P2, P5, Q1, Q5: idéntica) | De atrás del auto, cámara a ~1,5 m, mirando apenas hacia arriba. **Tercio de arriba:** el portón trasero y el paragolpes blancos (ahí van rubro y chip). **Medio (y 560-950):** el silenciador atravesado, ≥ 620 px de ancho, y el moñito ≥ 200 px. **Abajo (y 950-1500):** Óscar a la izquierda y Walter a la derecha, de pecho para arriba, a cada lado del caño, mirando hacia arriba en tres cuartos |
| **`CAM_M`** (inserto: P2, P5, Q3) | El moñito, o el soporte verde, ≥ 60 % del ancho, con las manos |
| **`CAM_G`** (P4, Q4) | El portón: la trompa del beige en diagonal, el paragolpes caído y la cara de Graciela por la ventanilla |

Calculado a ojo, no renderizado. **Lo primero que hay que probar es `CAM_0`**, achicada a 270 px: que se lea "escape atado con un moñito". Alto del elevador: arrancar en 1,65 (`H_ARR` de `taller-la-traje-yo`); si las cabezas tocan el silenciador, subir el auto, no achicar a la gente. Ojo: para mirar arriba, girar la cabeza ~0,35 y que los ojos acompañen; más que eso muestra el cuello y pierde la cara.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el dato clave ≥ 120 px, medidos en el cuadro final.

## Plano por plano
| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-6,0 | `CAM_0`; Óscar da un toquecito y el silenciador se balancea desde el cuadro 0 (3,0) · pausa y "Aguantó" en plano más cerrado de Óscar, el moñito arriba en cuadro (2,0) · Walter (1,0) | "TALLERES MECÁNICOS" ≥ 130 px. Chip "Diciembre, 9:00.". Burbuja "Vos." ≥ 110 px, sola |
| **P2** 6,0-10,3 | `CAM_M` en gris azulado con viñeta: las manos cierran el moñito (1,6) · `CAM_0` en gris (2,7) | Chip "Marzo. Viernes, 18:30." |
| **P3** 10,3-12,7 | Medio de Maxi con la hoja (1,3) · medio de Óscar, el índice en la frente (1,1) | "Acá." ≥ 100 px |
| **P4** 12,7-17,0 | `CAM_G`: el beige entra y frena, el paragolpes golpea (1,0) · Graciela habla (1,5) · push-in al moñito del paragolpes (1,8) | Rótulo rojo apagado, dos renglones; "$ 61.400" ≥ 130 px |
| **P5** 17,0-21,2 | `CAM_0` a color: Óscar con el rollito (3,5) · `CAM_M`: dos moñitos (0,7) | Nada escrito en el inserto |
| **Cartel** 21,2-23,6 | - | "Una lista" / "de pendientes" / "más tarde…" |
| **Q1** 23,6-31,0 | `CAM_0` a color (3,5) · Maxi, ahora con la tablet (1,2) · Óscar: el dedo sube hacia la frente y baja a la tablet (0,8) · tablet a pantalla llena (1,9) | Chip "Marzo. Viernes, 18:30." |
| **Q2** 31,0-35,6 | Celular a pantalla llena (2,5) · Walter en la cocina (1,3) · celular: toque y "Reservado ✓" (0,8) | Chip "Sábado, 10:00." |
| **Q3** 35,6-37,4 | `CAM_M`: el alicate corta (0,6) · corte: el soporte verde puesto (1,2) | Chip "Lunes, 8:30.". Rótulo verde |
| **Q4** 37,4-41,8 | `CAM_G`: Graciela de pie, el celular a cámara; el beige atrás, el paragolpes todavía atado (1,9) · tablet a pantalla llena (2,5) | La foto en su celular ≥ 200 px. Chip "Diciembre." sobre el panel |
| **Q5** 41,8-48,0 | `CAM_0` (2,9) · Óscar, plano cerrado: pausa y 14 (1,4) · Walter (0,9) · inserto de la llave con el moñito y la cara de Walter atrás (1,0) | Chip "Diciembre, 9:00.". "Se nota." ≥ 90 px |
| **Cierre** 48,0-51,0 | Óscar a cámara, push-in suave, el auto arriba atrás | Tarjeta del guion |

**Pantallas (textos exactos)**
- **Tablet Q1:** arriba "SBC 4127 · Walter". Título "Quedó para después". Foto del moñito (≥ 45 % del alto). "Soporte de escape" · "$ 2.600" (≥ 130 px) · "Lunes 16, 8:30" · botón [Guardar] → "Guardado ✓".
- **Celular Q2:** "Mecánica Óscar". Foto del moñito a todo el ancho. "Tu escape quedó provisorio." / "El soporte nuevo, colocado: $ 2.600." · [Reservar lunes 8:30] en verde · [Otro día]. Después: "Reservado ✓" / "Lunes 16, 8:30".
- **Tablet Q4:** "Para después · 2026". "Hechos: 10" / "$ 47.600 cobrados". "Con turno: 2" / "$ 13.800". Abajo, lo más grande: "Sin fecha: 0". Nada más: no poner lista de nombres.
Las fotos son miniaturas sacadas una vez de la misma escena (así lo hace `taller-el-ruido/partes/src/08-render.js`).

**Prueba sin sonido:** el moñito → "¿Quién te hizo esto?" / "Vos." → marzo, "El lunes venís" → el dedo en la frente → otro auto con el mismo moñito → $ 61.400 → dos moñitos → el dedo en la tablet → la foto en el celular → cortar el alambre → "Sin fecha: 0" → "¿Quién te hizo esto?" / "Vos." / "Se nota." → el llavero.

## Objetos 3D y de dónde salen
**Base técnica: copia de `reels/taller-el-ruido`** (`partes/src/01` a `08`, `mk.sh`, `pk.sh`, `snap.sh`, `full.sh`, `paso10.sh`): tiene el taller con elevador y portón, los cuatro personajes, tablet, celular y miniaturas.
| cosa | archivo |
|---|---|
| Autos: `crearAuto(color, patente, {hatch})`; blanco de Walter (SBC 4127), beige de Graciela (SAF 2290) | `taller-el-ruido/partes/src/02-taller.js:8`; el beige, `taller-hoy-paso/partes/src/04-mundo.js:7-10` |
| Elevador: `ELEV`, `ponerElevador(h, abre)`; portón | `taller-el-ruido/partes/src/02-taller.js:149-169` y `:97` |
| La panza y el escape que ya trae el auto | `taller-el-ruido/partes/src/02-taller.js:45-48` (el silenciador actual es un cilindro chico a lo largo: ocultarlo en el blanco) |
| Tablet y celular a pantalla llena, toque `pulsoV` | `taller-el-ruido/partes/src/05-pantallas.js` (dibujos nuevos) |
| Llave `crearLlave` | `taller-la-traje-yo/partes/src/04-mundo.js:92` |
| Manos: `crearManoAbierta`, `crearManoAgarra`, `crearManoInserto`, `crearBrazoLibre` | `taller-la-traje-yo/partes/src/04-mundo.js:121, 153, 161, 141` |
| La cocina de Walter (x = 60) | `taller-la-traje-yo/partes/src/02-taller.js` |

- **Sacar:** termo, interior del auto, cinturones, capó abierto, carrito.
- **Nuevo, cuatro cosas:**
  1. `crearEscape()`: silenciador ovalado atravesado (~0,8 × 0,28 × 0,34 m, metal gris claro, dos costuras), caño que llega y cola que sale. Pivote arriba, para balancearlo.
  2. `crearMonito(n)`: alambre plateado grueso (tubo de radio ~0,012) con dos lazos y dos puntas. Es el protagonista: exagerarlo, y contra el fondo navy de la panza.
  3. `crearSoporte()`: dos ganchos y una goma en forma de ocho, **verde de marca**.
  4. El paragolpes suelto del beige: ocultar el delantero de `crearAuto` y poner uno aparte que cae ~12° de un lado, colgado del moñito.
- **Continuidad:** moñito único en P1-P4 y Q1; doble solo en P5; soporte verde desde Q3. En Q4 Graciela viene a que se lo arreglen: el paragolpes sigue atado. El moñito del llavero es el que se cortó.

## Fondo y paleta
Los últimos talleres: exterior crema y verde (`el-del-fondo`), crema con paño navy (`la-traje-yo`). Este: **pared navy claro `#16243d` lisa, piso crema**, y el auto blanco recortado encima. Verde en los brazos del elevador, el soporte y la interfaz: en la parte 1, nada verde en el escape. Rojo apagado `#c7655b` solo en el rótulo de P4.
Recurso principal: el mismo encuadre cinco veces con el objeto cambiado.

## Sonido
La música se corta en las pausas de P1 y Q5. Todo está en `taller-el-ruido/assets/sfx`.
| acción | SFX |
|---|---|
| El silenciador se balancea / Óscar lo toca | `k-metal-click.wav` baja / `k-metal-medio-1.wav` |
| Recuerdo | `whoosh.mp3` |
| Cierra el moñito / corta el alambre | `fs-clinc-1.wav` corta / `k-metal-click.wav` |
| El paragolpes, clan clan clan | `fs-clinc-2.wav` + `k-chapa-pesada.wav`, y `auto-entra.wav` |
| Rótulo de plata / final de P5 | `glitch-1.mp3` / `stinger.wav` |
| El dedo en la tablet / guardado | `click-soft.mp3` / `cero.mp3` |
| Celular / reservado | `vibra.wav`, `notification.mp3` / `pop.mp3` |
| Panel "Sin fecha: 0" | `k-tick-1.wav` × 2 y `cero.mp3` |
| La llave con el moñito | `llaves.wav` corta |

## Riesgos para construcción
- **`CAM_0` es el reel.** Si caras y silenciador no entran grandes a la vez, acercar los cuerpos al caño y dejar afuera los costados del auto.
- El alambre fino desaparece con la compresión: grueso, claro, sobre navy.
- Alicate y manos: cerrar el corte con un corte de plano, no animar la herramienta entera.
- El dedo en la frente apoya, no atraviesa. En Q1 el gesto arranca igual y se desvía a mitad de camino: ahí está el chiste.
- El recuerdo gris y Q1 usan las mismas poses: hacerlas una vez, y cambiar solo el tratamiento de color.
- Las columnas del elevador no pueden tapar a Óscar ni a Walter: si molestan, correrlas afuera de cuadro.

## Portada
Cuadro limpio propio (`fondo_limpio`): `CAM_0` con el moñito y las dos caras en la mitad de arriba, sin rubro, chip ni burbujas. `chica` "Escape con alambre." · `grande` "¿Quién fue?" · `sello` "TALLERES". No mostrar los dos moñitos ni el soporte verde.
