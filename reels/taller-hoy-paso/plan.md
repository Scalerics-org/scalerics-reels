# taller-hoy-paso · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~51 s estimados

**De qué trata.** El auto de Walter está pronto. Walter dice "¡Hoy paso!" mientras pasa de largo por la vereda, y así dos meses. El auto termina de mesa, de
perchero y con una planta al lado; Graciela no puede dejar el suyo. En diciembre ella le pregunta por el auto: "En el taller. Hace dos meses.", y encima lo
defiende a Óscar: "No lo apures. Es prolijo.". Parte 2: el aviso sale con total, pago y hora; Walter elige 17:30, y a las 17:30 pasa de verdad.

- **Producto:** automatización de retiro. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,3 s + cartel 2,3 s + parte 2 24,3 s + cierre 3,1 s = 51,0 s. Parte 2 + cierre = 27,4 s (**54 %**).
- **Si la parte 1 se alarga:** 1) P2 baja a 1,8 s; 2) sale el "Óscar," de la 04. **Si se alarga la parte 2:** 1) salen la 11 y la 12 y Q2 va sin voz, con el rótulo;
  2) Q4 queda en un solo corte (1,1 s). Tope: 53 s.
- **No se tocan:** que Walter cruce caminando durante "¡Hoy paso!" en P1; la pausa antes de "Y pasó."; el auto visible detrás de Walter en P5; la pausa de 0,8 s
  antes de "No lo apures."; el rótulo de plata (≥ 2 s); el celular de Q1 (≥ 3,2 s); la pausa de 0,7 s antes de "¿A qué hora?".
- **Regla de oro:** nadie comenta el mate, la campera, la planta ni la telaraña. Crecen solos, atrás.
- **Nadie queda mal:** Walter es buenazo y apurado, y habla bien de Óscar. Óscar hizo el trabajo y avisó.
- **Base 3D: copia de `reels/taller-el-ruido`** (taller con el portón a la calle, vereda, hatchback de Walter, Walter al volante, atril con tablet, celular a
  pantalla llena, Graciela, `crearManoToque`, `./mk.sh`, `personajes.js` más nuevo). **Sacar:** cabina de frente, asiento de atrás, esquina, rodado del termo, TAC, elevador en uso.
  La caminata es `paso` de `personajes.js` (mover x aparte); ejemplo de entrada desde el portón: `taller-te-transfiero/assets/tres.js`.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-oscar | Óscar | Charon | ¡Walter! ¡Tu auto está pronto! | P1 | contento, llamando a alguien en la vereda |
| 02-walter | Walter | Umbriel | ¡Hoy paso! | P1, P2, P3 y Q1 (mismo audio) | alegre, apurado, al pasar |
| 03-maxi | Maxi | Puck | Y pasó. | P1 y Q3 (mismo audio) | seco, constata un hecho; pa-SÓ |
| 04-graciela | Graciela | Gacrux | Óscar, ¿me lo mirás? | P3 | simpática; mi-RÁS |
| 05-oscar | Óscar | Charon | Cuando pase Walter. | P3 | resignado, sin enojo |
| 06-graciela | Graciela | Gacrux | Walter, ¿y el auto? | P5 | charla de vereda |
| 07-walter | Walter | Umbriel | En el taller. Hace dos meses. | P5 | natural, sin queja |
| 08-graciela | Graciela | Gacrux | ¿¡Dos meses, Óscar!? | P5 | escandalizada, "dos" bien marcado |
| 09-walter | Walter | Umbriel | No lo apures. Es prolijo. | P5 y Q5 (mismo audio) | cariñoso, sincero, cero ironía; a-PU-res |
| 10-narrador | Narrador | Rasalgethi | Una hora de retiro más tarde. | cartel | caricaturesco |
| 11-maxi | Maxi | Puck | ¿Y si no viene? | Q2 | curioso |
| 12-oscar | Óscar | Charon | Le escribe. | Q2 | tranquilo |
| 13-walter | Walter | Umbriel | Cinco y media, ¿no? | Q3 | orgulloso de su puntualidad |
| 14-graciela | Graciela | Gacrux | Óscar, ¿y el mío? | Q5 | ansiosa, amable |
| 15-oscar | Óscar | Charon | Mañana está, Graciela. | Q5 | seguro |
| 16-graciela | Graciela | Gacrux | ¡Mañana paso! | Q5 | alegre, el mismo cantito de la 02 |
| 17-oscar | Óscar | Charon | ¿A qué hora? | Q5 (remate) | rápido, serio |
| 18-maxi | Maxi | Puck | ¿A qué hora? | Q5, encima de la 17 | ídem |
| 19-oscar | Óscar | Charon | Comentá RETIRO y te mando cómo funciona para tu taller. | cierre | a cámara, cálido |

Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
La 17 y la 18 se alinean al arranque; si juntas no se entienden, queda la 18 sola. La 02 la dicen cuatro veces: elegir la toma más clara, no la más rápida.

## Plano por plano
**El encuadre madre (P1 = P2 = P3 = Q1 = Q3):** cámara adentro, mirando al portón. El auto de Walter a la izquierda, tres cuartos, con el capó hacia cámara; Óscar a su
lado; el portón a la derecha, con la vereda por la que cruza Walter, **de cintura para arriba y grande** (cabeza ≥ 200 px). Si Walter queda chico atrás, el chiste no se lee.
Burbujas y chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,9 | Encuadre madre. Walter entra por la derecha y cruza en 2,2 s, mano en alto en "¡Hoy paso!". Medio de Maxi en la 03 | "TALLERES MECÁNICOS" ≥ 130 px hasta 1,5 s. Chip "Martes 6 de octubre." |
| **P2** 4,9-7,3 | Mismo cuadro. Walter cruza al revés, con bolsa de pan. Óscar, ya sin levantar la llave | Chip "Viernes 9 de octubre." |
| **P3** 7,3-12,1 | Mismo cuadro. Graciela en el portón; medio de Óscar en la 05; vuelta al general y Walter cruza por detrás con paraguas | Chip "Martes 10 de noviembre." |
| **P4** 12,1-14,2 | Push-in al frente del auto: planta, telaraña, mate, campera. Sin personas | Chip "Martes 8 de diciembre.". Rótulo rojo apagado, cifra ≥ 110 px |
| **P5** 14,2-21,3 | A tres: Graciela y Walter en el portón, Óscar adentro, el auto en el medio. Corte a Graciela en la 08. Corte a Óscar quieto en la pausa. Medio de Walter en la 09. Óscar a cámara | Burbuja "Hace dos meses." ≥ 80 px. Sin rótulo |
| **Cartel** 21,3-23,6 | - | Time card verde |
| **Q1** 23,6-31,0 | Encuadre madre, auto limpio. Tablet 1,1 s. Walter frena y mira el celular (1,0 s). Celular a pantalla llena, sin mano, un pulso verde marca los toques (total y pagar 1,4 · hora 1,2 · confirmación 0,8). Vuelta: Walter saluda y sigue | Las pantallas del guion. "Hoy 17:30" es lo más grande |
| **Q2** 31,0-33,7 | Tablet en el atril, push-in. Voces en off | Panel de dos filas. Rótulo verde |
| **Q3** 33,7-37,2 | Encuadre madre. Walter viene igual que en P1 y **dobla hacia adentro**. Medio de Maxi en la 03 | Chip "17:30." |
| **Q4** 37,2-39,1 | Mismo ángulo, dos cortes: piso vacío (0,8 s), auto de Graciela (1,1 s) | Rótulo verde |
| **Q5** 39,1-47,9 | Desde la vereda: Walter en la ventanilla en primer término, los otros tres en el portón. El auto sale de cuadro y quedan los tres. Óscar y Maxi giran la cabeza a la vez | Burbuja compartida "¿A qué hora?" ≥ 110 px |
| **Cierre** 47,9-51,0 | Óscar a cámara, manos vacías; push-in suave | Tarjeta "Comentá" / "RETIRO" |

**Prueba sin sonido:** "¡Hoy paso!" y pasa de largo, tres veces, con el auto llenándose de cosas → $ 58.500 → "Hace dos meses." / "¿¡Dos meses, Óscar!?" → la hora elegida en
el celular → 17:30 y dobla → "¡Mañana paso!" / "¿A qué hora?".

## Objetos 3D
- **Reusar:** taller, portón, vereda, atril, tablet, celular, hatchback de Walter, los cuatro personajes. Auto de Graciela: `crearAuto` en otro color, SAF 2290.
  De `personajes.js`: `crearMate`, `crearTermo`, `crearCamperaColgada`, `crearTelarana`, `crearBolsaPapel`.
- **Nuevo, poco:** planta en maceta sobre un cajón, un modelo en dos tamaños (P3 y P4), que se lea planta y no piedra: hojas grandes y separadas; paraguas abierto (cúpula navy y
  mango); repasador (caja fina con dos rayas verdes).
- **Manos:** Óscar tiene la llave fija en P1. Walter lleva la bolsa y el paraguas fijos. **La entrega de la llave no se ve:** se salta con el corte de Q4.
- **Continuidad:** P1 y Q1 a Q3, auto limpio · P2, repasador y mate · P3, más campera y planta chica · P4 y P5, más planta grande y telaraña. Desde Q4 ese auto ya no está adentro.
- **Mate en P5:** Óscar lo tiene en la mano; no puede estar a la vez en el capó. Ahí queda el termo solo sobre el repasador.

## Fondo y paleta
Paredes navy claro `#16243d` y zócalo crema, para no repetir la pared crema de `taller-el-ruido`; la vereda, clara, para que Walter se recorte. Verde `#5ce611` en la interfaz, los
tildes y la planta (más oscuro, `#3fa60a`); rojo apagado solo en el rótulo de P4. Luz de día pareja en las cuatro fechas: el tiempo lo cuentan los objetos.

## Sonido
La música se corta en la pausa de P5 y en la de Q5.
| acción | SFX |
|---|---|
| Vereda / pasos de Walter | `calle-tramo.wav` bajo / `paso-0.wav` a `paso-3.wav` (de `anotamelo/assets/sfx`) |
| Cambio de fecha | `k-tick-1.wav` |
| Rótulo de plata / Óscar a cámara | `glitch-1.mp3` / `stinger.wav` |
| Aviso que llega / toques / hora elegida | `notification.mp3` / `click-soft.mp3` / `cero.mp3` |
| Walter que dobla y entra (Q3) | un golpe corto de música |
| Auto que sale | `auto-pasa.wav` |
| Cortes de cámara | `whoosh-short.mp3` |

## Riesgos para construcción
- El doble sentido depende de que Walter **no frene** en P1, P2 y P3, y de que en Q3 se vea el giro completo.
- En P5 el auto tiene que estar entre los que hablan. Si no se ve, "En el taller." parece otra cosa.
- Q5 junta a cuatro personajes y un auto: si queda apretado, Maxi entra recién cuando el auto se va.
- El paraguas no puede taparle la cara a Walter ni a Graciela.

## Portada
Cuadro limpio de P1 (~2,3 s, `fondo_limpio`, sin gancho, burbujas ni logo): Walter cruza saludando, Óscar con la llave en alto. Los dos en la mitad de arriba.
`chica` "Pronto desde octubre." · `grande` "¡Hoy paso!" · `sello` "TALLERES" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
