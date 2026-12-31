# vete-una-preguntita · plan · VETERINARIAS, dolor + solución (3D real), ~51,2 s estimados

**De qué trata.** Todos le traen a Inés "una preguntita" y cada una es más grande: Coco, Simón, una vaca. Son las 11 y Graciela, que tenía turno a las 10, sigue esperando. Parte 2: para las preguntitas hay turno de diez minutos, online y pago. Gerardo mete tres. El jueves la vaca vuelve al local: tiene turno. No pasa por la puerta.

- **Producto:** consultas cortas online con reserva y pago (sistema a medida). Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,2 s + cartel 2,5 s + parte 2 24,5 s + cierre 3,0 s = 51,2 s. Parte 2 + cierre = 27,5 s (**54 %**).
- **Si la parte 1 pasa de 22 s:** 1) P3 baja a 1,7 s; 2) sale "Come bien.".
  **Si se alarga la parte 2:** 1) Q4 baja a 1,8 s; 2) Q2 baja a 3,5 s. Tope: 52 s, sin bajar del 51 %.
- **No se tocan:** Coco tapando a Inés en el cuadro 0; la pausa de la vaca en P4; el rótulo de plata (≥ 2,2 s); "10 minutos · $ 500" (≥ 1,5 s quieto); "Cobrado: $ 3.000 ✓" (≥ 1,3 s); el TOC y la pausa antes de "No pasa.".
- **Regla de oro:** nadie está molesto. Todos preguntan de buena fe, Inés atiende bien a todos y no pone cara de víctima. Graciela no se queja: constata.

## Voces (Gemini TTS; `partes/lineas.tsv`)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-gerardo | Zubenelgenubi | Doctora, una preguntita. | P1 y Q1 (mismo audio) | simpático, apurado |
| 02-ines | Sulafat | ¿Una? | P1 y Q3 (mismo audio) | sin ironía, midiendo |
| 03-gerardo | Zubenelgenubi | Por ahora. | P1 (remate) | sincero |
| 04-walter | Umbriel | Doctora, una preguntita. | P2 y P4 (mismo audio) | calcado de la 01 |
| 05-ines | Sulafat | Grandecita. | P2 | constata |
| 06-walter | Umbriel | Come bien. | P2 | orgulloso |
| 07-ines | Sulafat | Walter. Es una vaca. | P4 | tranquila, pausa en el punto |
| 08-walter | Umbriel | Es de mi cuñado. | P4 (remate) | aclara |
| 09-graciela | Gacrux | Yo tenía turno. | P5 (remate) | seca, sin queja |
| 10-narrador | Rasalgethi | Un turno de diez minutos más tarde. | cartel | caricaturesco |
| 11-bruno | Schedar | Para eso hay turno. | Q1 | servicial |
| 12-graciela | Gacrux | ¿Ya? | Q1 | sorprendida de verdad |
| 13-gerardo | Zubenelgenubi | En diez minutos entran tres. | Q3 (remate) | hizo la cuenta |
| 14-ines | Sulafat | Esa la quiero ver. Traelo mañana. | Q3 | profesional, amable |
| 15-graciela | Gacrux | Walter, es una vaca. | Q5 | misma música que la 07 |
| 16-walter | Umbriel | Tiene turno. | Q5 (remate) | muy digno |
| 17-ines | Sulafat | Que pase. | Q5 | de rutina, desde otra pieza |
| 18-bruno | Schedar | No pasa. | Q5 (remate final) | informe técnico |
| 19-ines | Sulafat | Comentá PREGUNTITA y te mando cómo funciona. | cierre | a cámara, cálida |

19 tomas, 23 líneas oídas. La 01 y la 04 se eligen **juntas**, y también la 07 con la 15. A vigilar: "¿Una?" y "¿Ya?", muy cortas: si salen raras, pedirlas dentro de una frase y recortar. "Traelo" es tra-É-lo. Medir cada toma una sola vez.

## Plano por plano
**El encuadre `CAM_M` (P1 = P2 = Q1):** de perfil al mostrador, el cliente a la izquierda, Inés a la derecha, el animal en el medio y Graciela atrás, entre los dos. Partir de cámara (-1,6; 1,55; 0) mirando a (0,75; 1,4; 0), fov ~56, y ajustar. Cabezas ≥ 190 px; Coco ≥ 40 % del ancho.
**El encuadre `CAM_V` (P4 = Q5):** desde el lado de Inés hacia la puerta, tipo `KW` / `K0` de `vete-cohetes`. Walter a un costado; la vaca en el centro, la cabeza ≥ 40 % del ancho.
Burbujas ≥ 56 px; chips y rótulos ≥ 48 px; interfaz ≥ 44 px y el dato clave ≥ 120 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-4,3 | `CAM_M`, push-in lento. Coco en alto; en la 02 Inés asoma los ojos | "VETERINARIAS" ~98 px hasta 1,4 s. Chip. En el último medio segundo la hora corre |
| **P2** 4,3-8,5 | `CAM_M` exacto, corte seco. Simón parado contra el mostrador, más alto que Inés | Chip "10:10." |
| **P3** 8,5-10,6 | Celular a pantalla llena; un mensaje cada 0,55 s | Tres burbujas iguales, con nombre y hora |
| **P4** 10,6-16,9 | `CAM_V`, Walter solo (1,5) · entra la cabeza de la vaca y queda (0,9, sin música) · contraplano de Inés en la 07 (1,7) · `CAM_V`, Walter gira y la mira, 08 (2,2) | Chip "10:50.". En la pausa, nada escrito |
| **P5** 16,9-21,2 | Primer plano de Graciela con Mora; el hocico de la vaca entra por el costado | "TURNO 10:00" ≥ 60 px. Rótulo por renglones; "$ 3.000" ≥ 130 px |
| **Cartel** 21,2-23,7 | - | "Un turno" / "de diez minutos" / "más tarde…" |
| **Q1** 23,7-28,3 | `CAM_M` igual al cuadro 0, con Bruno al lado de Inés (3,1) · medio de Graciela en la 12 (1,5) | Chip "Otro martes, 10:00." |
| **Q2** 28,3-32,3 | Celular a pantalla llena; toque a 2,6 s | Ver "Pantallas" |
| **Q3** 32,3-39,0 | Partida (2,8) · tablet (1,5) · partida en la 14 (2,4) | Chip "18:10.". El turno presencial entra como rótulo verde |
| **Q4** 39,0-41,2 | Tablet a pantalla llena | Ver "Pantallas" |
| **Q5** 41,2-48,2 | `CAM_V`: 15 y 16 (3,2) · la 17 en off, la vaca avanza, TOC (1,5) · pausa, todos quietos (0,8) · medio de Bruno con el marco y la vaca, 18 (1,5) | Chip "Jueves, 10:00.". Celular de Walter: "10:00 ✓" ≥ 60 px. Burbuja de la 17 con franja "Inés" y la cola hacia el consultorio |
| **Cierre** 48,2-51,2 | Inés a cámara; la vaca atrás, en la puerta; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** ver el último punto de `ganchos.md`.

## Pantallas (textos exactos)
- **P3 · chat:** "Veterinaria Inés" · "Majo · 10:20", "Fede · 10:30", "Vero · 10:40", los tres "Doctora, una preguntita".
- **Q2 · reserva:** cabecera "Veterinaria Inés" · "Consulta corta online" · "10 minutos" / "$ 500" (≥ 150 px) · "Hoy, 18:10" (marcado en verde) · "Para dudas. Si hay que revisarlo, turno presencial." · botón "Reservar y pagar". Después: "Reservada y pagada ✓" (≥ 110 px) · "Hoy, 18:10".
- **Q3 · tablet:** "Las de Coco" · "¿Cada cuánto lo baño? ✓" · "¿Puede ir a la playa? ✓" · "Se rasca mucho" en ámbar, con "Hay que verlo". Tres renglones de ≥ 64 px, nada más. Rótulo después de la 14: "Turno presencial · mañana, 9:30 ✓".
- **Q4 · tablet:** "Consultas cortas · martes" · "6 en 1 hora" · "Cobrado" / "$ 3.000 ✓" (≥ 180 px) · última fila: "18:50 · Walter · una vaca" / "Turno presencial, jueves 10:00".
Sin logos ni colores de ninguna app, sin síntomas detallados, sin respuestas médicas.

## Objetos 3D
**Base: copia de `reels/vete-cohetes`** (`partes/src/t-*.js`, `mk.sh`, `gen.mjs`, `prev.mjs`, `snap.sh`, `pasada2.sh`, `paso10.sh`), sin pisar los textos de esta carpeta. Revisado en el código:
- **Ya está ahí:** la recepción con mostrador (`MOS`), la puerta de vidrio (`PUE`, `HOJA`), la ventana, la vereda y la calle (`assets/tres.js` 404-500); Walter, Gerardo, Graciela, Bruno, Inés, Simón y Mora; `conPerro` (~980); chat, `inserto`, `boton`, `tarjetaOk`, tablet y celular; el consultorio (LUGAR 2).
- **Traer de `reels/vete-cuanto-pesa/assets`:** `perro.js` (tiene `cocoPro`) y `personajes.js` (brazos con `largo`, `ojoLejano`), y mirar que Simón y Graciela se vean igual. También sus scripts `r.sh`, `cxc.sh` y `cortes-mp4.py`, y `cocoAUpa` / `crearManoAb` de sus `partes/src`.
- **Perro parado contra el mostrador:** `erguido: 1` con `apoyo`, como en `vete-castracion/assets/tres.js` línea 1292.
- **Pantalla partida:** `COSTURA` y el doble render con `setScissor` de `dist-la-factura/partes/src/08-render.js` (línea 9 y 95-97). El sillón de Gerardo, de `vete-la-pastilla` (alcanza con el respaldo y la pared).
- **Sacar:** cohetes, reloj de pared (la hora la dice el chip), fila de la vereda, fichero, cartel ABIERTO/CERRADO, cartera, pan dulce, correa.
- **Nuevo, poco:**
  - **La vaca.** Es el objeto del reel. Cabeza larga y ancha (cráneo + hocico rosado grande con dos ollares), orejas horizontales a los costados, dos cuernos cortos, mancha blanca en la frente, ojos grandes a los lados con pestaña, cuello grueso, hombros y pecho. Crema con manchas navy oscuro, caravana verde `#5ce611` en una oreja, sin número. Cabeza de ~0,65 m de largo, cruz a ~1,45 m. Del cuerpo, atrás, un volumen simple con manchas que se vea por la ventana. Las patas de adelante se ven poco; las de atrás, no se hacen. Animación: cabeza (giro, asiente), orejas, mandíbula, parpadeo. En `assets/vaca.js`, con `poner(p)` como `perro.js`.
  - **El papelito** "TURNO 10:00", crema, en la mano libre de Graciela.
- **Continuidad:** Graciela con Mora y papelito en P1, P2, P5 y Q1, siempre en el mismo lugar; en P4 `CAM_V` no la muestra o la muestra ahí · Simón no está en P4 ni Q5 · Gerardo no está desde P2 · la puerta abierta desde P4 y en Q5; en `CAM_M` no se ve · en Q5 Graciela está en el mostrador, sin papelito, con Bruno.

## Fondo y paleta
`vete-cuanto-pesa` fue pared verde clara con zócalo navy; `vete-cohetes`, atardecer navy. Este: **pared crema cálida `#efe6cf`, zócalo y piso navy claro, mostrador navy con tapa crema, día de sol en la calle**. Coco es blanco: Gerardo va con camisa verde oscura (como en `vete-cuanto-pesa`) e Inés, atrás de él, tiene que recortarlo con su ropa; si no contrasta, pared de atrás más oscura. Verde `#5ce611` en tildes, botones y la caravana. Rojo apagado solo en el rótulo de P5. Ámbar solo en "Se rasca mucho".
Recurso principal: el tamaño del animal en un mismo encuadre.

## Sonido
La música se corta en la pausa de P4 y en la de Q5.
| acción | SFX |
|---|---|
| Mugido (P4 y, corto, Q5) | **nuevo:** Freesound 163727, CC0 (`fuentes.md`). Recortar un mugido limpio |
| Los hombros contra el marco (TOC) | `madera-golpe.wav` (`vete-cuanto-pesa`) + `campanita.wav` de la puerta, que queda sonando |
| La hora que corre | `k-tick-1.wav` × 3 |
| Patas de Simón en el mostrador | `madera-golpe.wav`, bajo |
| Mensajes de P3 / toque / tildes | `vibra.wav` / `click-soft.mp3` / `cero.mp3` |
| Pasos de la vaca | `paso-*.wav`, más graves |
| Rótulo de plata / fin de P5 | `k-tick-2.wav` / `stinger.wav` |
| Videollamada que entra / cortes | `notification.mp3` / `whoosh-short.mp3` |

## Riesgos para construcción
- **Que la vaca sea una vaca.** Probarla primero, sola, en `CAM_V` y achicada a 360 px. No puede parecer un perro grande ni un toro enojado. Lo que la define: hocico rosado ancho, orejas de costado y manchas. Si no sale en dos intentos, avisar antes de seguir: sin vaca no hay reel.
- **La puerta mide 0,88 m de ancho y 2,15 de alto.** La cabeza y el cuello pasan; los hombros (≥ 1 m) no. En P4 la vaca asoma sin tocar el marco; en Q5 el choque es con los hombros, por fuera. Mirar cuadro por cuadro que no atraviese el marco ni la hoja abierta.
- **Coco en alto:** los brazos de Gerardo pasan por arriba del mostrador (0,55 m de fondo): usar `largo`. Las manos por debajo del pecho de Coco, sin atravesarlo. Coco de perfil a cámara, mirando a Inés; nunca de cola a la cara.
- **`CAM_M` es un encuadre nuevo** y es angosto para dos personas: si Inés y Gerardo no entran, rotar la cámara antes que achicarlos. Que se vea a Graciela sin que Coco la tape.
- **Hocico de la vaca y cara de Graciela** en P5: ≥ 10 cm de aire entre los dos y que no le tape la boca.
- **P4 repite el audio de P2:** la vaca entra **después** de la frase, no durante.
- Q3 tiene tres elementos en 6,7 s: si no se lee, sacar "Hay que verlo" y dejar el renglón en ámbar.

## Portada
Cuadro limpio de P4 (~13,5 s; `fondo_limpio`, sin chip, burbujas ni logo), con cámara propia si hace falta: la cabeza de la vaca en la puerta, enorme, y Walter al lado, en la mitad de arriba.
`chica` "Martes, 10:50." · `grande` "¿Una preguntita?" · `sello` "VETERINARIAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `vete-cuanto-pesa`.
Muestra la vaca antes del remate a propósito: es lo que hace parar el dedo, y el chiste es la respuesta de Walter.
