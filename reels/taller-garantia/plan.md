# taller-garantia · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~45,5 s

> **Estado al 02-12 (retoque r3):** 45,8 s · parte 1 0-20,56 · cartel 20,56-22,64 · parte 2 + cierre 22,64-45,80 (50,6 %) · cierre desde 42,77. Se sacó Q2w ("¡Catorce! ¡Cómo pasa el tiempo!") y "¡Ese soy yo!" va en burbuja muda. Cartel "Un / historial / más tarde…". Tiempos de cada plano: `NOTAS-constructor.md`, "Corrección r2". Lo de abajo es el plan original (tiempos viejos).

**De qué trata.** Lunes, 8:30, "Mecánica Óscar". Walter con el capó abierto: **"Óscar, esto me lo cambiaste vos. Hace
dos meses."** Nadie sabe: **"¿A este le cambiamos el alternador?"** / **"¿Al blanco? Jefe, son todos blancos."** La
lata de boletas: **"Alternador. W."** / **"¡Ese soy yo!"** / **"O Washington. O Wilson."** Sin fecha, sin matrícula, sin
número de serie: **"Cambiáselo, Maxi."** ($ 6.800 + $ 2.100 = **$ 8.900 gratis** y la mañana de Maxi). Remate:
**"¿Y este cuánto tiene de garantía?"** / pausa / **"La que vos digas, Walter."** Remate del remate: **"¡Dos años!
Anotalo, eh."** y Maxi anota otra boleta igual: "ALTERNADOR · W. · 2 AÑOS (dijo él)". Cartel **"Un historial por
matrícula más tarde…"**. Parte 2: la matrícula en la tablet (**"Blancos hay nueve. Con esta matrícula, uno."**), el
historial con foto (**"Fui yo, sí. Hace catorce meses."** / **"¡Catorce! ¡Cómo pasa el tiempo!"**), la orden nueva con
tildes y "$ 8.900 · cobrado ✓", el panel de garantías ("Regalado por no tener el papel: $ 0"), y el comprobante en el
celular de Walter: **"La que dice ahí, Walter."** / **"¿Dos años, no?"** / **"Seis meses. Anotado."** Cierre: Óscar a
cámara, **"Comentá HISTORIAL…"**.

- **Producto: sistema a medida.** Historial de cada auto por matrícula: cada orden de trabajo con qué se hizo, el
  repuesto y su n.º de serie, foto, fecha, kilómetros y hasta cuándo tiene garantía; se busca por matrícula; el cliente
  recibe el comprobante. Se nombra en la línea chica final y en `descripcion.txt`. El cartel nunca dice "Scalerics".
  No es agente de IA.
- **Estructura:** parte 1 19,5 s + cartel 2,3 s + parte 2 20,7 s + cierre 3,0 s = ~45,5 s. Solución + cierre = 23,7 s
  (52 %). Si las tomas alargan la parte 1, se recorta P4 (el montaje del cambio, mínimo 2,2 s) y P2, nunca la parte 2
  ni la pausa del remate. Si la parte 1 pasa de 20 s, sale "¡Ese soy yo!" (queda en burbuja muda).
- **Nadie queda mal parado:** Walter cree de verdad que fueron dos meses (el Walter de taller-service); Óscar no lo
  acusa nunca y en la parte 2 dice "Fui yo, sí" con la foto en la mano. El chiste es contra la boleta sin datos.
- **Sin marcas y nada legal:** ver `fuentes.md`. La garantía es "la garantía del taller".
- Proyecto 3D con `gen.mjs` y `armar.mjs`, copiando `reels/taller-service` (assets/tres.js, assets/personajes.js,
  assets/vendor, sfx).

## Voces
Ver `partes/voces.md`. Óscar Charon · Walter Umbriel · Maxi Puck · cartel Rasalgethi. 01-walter se reusa en Q1 y
08-walter en Q5 (mismo audio).

## Personajes (ELENCO de `reels/taller-service/assets/personajes.js`, sin cambios)
- **Óscar = `ELENCO.oscar`** (`poseOscar`). P1 escucha con el trapo; P2 duda; P3 ojos entrecerrados leyendo; P4
  resignado; P5 cara quieta (el remate); P6 mira caer la boleta. Parte 2: tranquilo, media sonrisa.
- **Walter = `ELENCO.walter`** (`poseWalter`), siempre con la llave en la mano. P3 se señala el pecho (mano lejos de la
  cara). Nunca enojado.
- **Maxi = `ELENCO.maxi`** (`poseMaxi`). P2 en la pila de cubiertas; P4 y Q3 trabajando en el vano motor; P6 solo su
  mano (`crearManoInserto`) escribiendo; Q1 con la tablet; Q5 al fondo con la lata.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-3,4 | General 3/4 del auto con push-in corto al capó abierto. Cuadro 0 ya con todo en escena. | Set de taller-service (`ponerElevador`, banco, pila de `crearCubierta`, portón). `crearAuto` blanco SBC 4127 con `capot` abierto (ya existe el capó como pieza: rotarlo ~60°, con su varilla). **NUEVO: alternador** (ver abajo) visible en el vano motor. | "TALLERES MECÁNICOS" 130 px, chip "Lunes, 8:30.", inserto redondo del tablero con la **luz roja de la batería** (ícono de batería genérico, rojo apagado), guía "Alternador". Burbuja de Walter. |
| **P2** 3,4-6,8 | Contraplano a Maxi; paneo siguiendo su mirada al portón, que termina con los cuatro blancos en cuadro. | **Tres `crearAuto` blancos más** en la vereda (variar largo/alto: sedán, hatchback, utilitario; matrículas distintas), llenando el ancho del portón. | Burbujas de Óscar y Maxi. Sin rótulo: el chiste es la fila. |
| **P3** 6,8-11,2 | Plano medio del banco, zambullida a la boleta en la mano de Óscar (inserto ≥ 50 %), vuelta a dos tiros Óscar / Walter. | **NUEVO: lata de boletas** y **montaña de boletas** (ver abajo). Boleta protagonista con textura canvas. | Boleta: talonario crema, "MECÁNICA ÓSCAR" impreso chico, a birome "ALTERNADOR · W.", "Fecha:" bajo una huella de grasa, "Matrícula:" vacío. Rótulo rojo apagado "Sin fecha. Sin matrícula. Sin número de serie." Burbujas. |
| **P4** 11,2-14,2 | Corte a primer plano del vano motor desde arriba; el alternador nuevo entra grande con pop. | Alternador viejo (gris opaco, polea manchada) sale; **caja crema lisa** de la que sale el nuevo (aluminio limpio). Pistola neumática simple en la mano de Maxi (cilindro navy con gatillo). | Rótulo con guía "Alternador $ 6.800 + mano de obra $ 2.100" → "$ 8.900 · gratis" (≥ 90 px, rojo apagado). Arriba chico (≥ 40 px) "Y la mañana de Maxi". |
| **P5** 14,2-17,3 | Dos tiros Walter / Óscar con el auto de fondo, capó cerrado; corte a primer plano de Óscar tras la pausa. | Lo mismo, capó cerrado. La lata y la montaña siguen en el banco (continuidad). | Chip "Lunes, 12:10.". Burbujas. Nada más en cuadro durante el remate. |
| **P6** 17,3-19,5 | Walter abriendo la puerta del auto; inserto de la mano escribiendo; plano corto de la lata al caer la boleta. | `crearManoInserto` con birome; boleta nueva; tapa de la lata que cierra. | Boleta: "ALTERNADOR · W. · 2 AÑOS (dijo él)". Burbuja de Walter. |
| **Cartel** 19,5-21,8 | - | - | Time card verde con manchas y burbujas: "Un" / "historial" / "más tarde…". Copiar el de taller-service. |
| **Q1** 21,8-26,6 | El encuadre del cuadro 0 (callback visible); push-in a la tablet en manos de Maxi. | `crearTablet` (la `tabletO` de mano y la `tabletBanco` en atril ya existen). La lata NO está en el banco. | **Buscador:** campo "Matrícula" con "SBC 4127" que se teclea letra por letra → resultado "1 auto · Walter · Hatchback blanco · 5 trabajos" (✓ verde). Rótulo "Buscás por matrícula: 2 segundos". Burbuja de Maxi. |
| **Q2** 26,6-31,0 | Tablet ≥ 70 % del cuadro; Óscar la gira y queda dos tiros con Walter mirándola. | Tablet. | **Historial:** cabecera "Historial · SBC 4127 · Walter". Orden desplegada: "15/09/2025" · "Alternador nuevo 90 A" · "N.º de serie A-20931" · "131.200 km" · "Foto ✓" (miniatura: el alternador puesto) · "$ 8.900" · en rojo apagado "Garantía del taller, 6 meses: venció el 15/03/2026". Debajo, colapsadas en gris: "12/03/2026 · Service" · "08/07/2026 · Pastillas de freno". Burbujas. |
| **Q3** 31,0-35,0 | Primer plano del vano motor (el encuadre de P4), destello de la foto, corte a la tablet a pantalla llena. | Alternador nuevo; tablet como cámara (en su pantalla, el alternador). | **Orden nueva**, renglones que entran con tilde verde: "Orden 1.482 · 16/11/2026" · "Alternador nuevo 90 A ✓" · "N.º de serie B-77410 ✓" · "148.900 km ✓" · "Foto ✓" · "Garantía del taller: hasta el 16/05/2027 ✓". Grande: "$ 8.900 · gratis" (rojo apagado) se tacha → "$ 8.900 · cobrado ✓" (verde). Rótulo "Qué se puso, cuándo y hasta cuándo tiene garantía". |
| **Q4** 35,0-38,0 | Push-in a la tablet del atril, ≥ 70 %. | `tabletBanco`. | **Panel "Garantías · noviembre":** "SBC 4127 · Alternador · Vencida · Cobrado $ 8.900 ✓" · "SAF 2290 · Batería · Vigente ✓ · Con n.º de serie para el proveedor" · "SCD 7315 · Amortiguadores · Vencida · Presupuesto enviado" · contador verde "Regalado por no tener el papel: $ 0" (baja de $ 8.900 a $ 0). Rótulo "Cada reclamo, con la prueba a la vista". |
| **Q5** 38,0-42,5 | El encuadre de P5; inserto del celular de Walter ≥ 60 %; vuelta a dos tiros; rack al fondo con Maxi y la lata. | Celular de Walter (el de `dibujarCel`). Lata abierta con **bizcochos** (4-5 medialunas chicas doradas low-poly). | **Comprobante** (chat genérico): "Mecánica Óscar" · "Comprobante · SBC 4127" · "Alternador nuevo 90 A" · "16/11/2026 · 148.900 km" · foto · "Garantía hasta el 16/05/2027 ✓" (verde). Chip "Lunes, 12:10.". Burbujas; "La que dice ahí, Walter." en el mismo lugar y tamaño que "La que vos digas, Walter.". |
| **Cierre** 42,5-45,5 | Óscar a cámara, plano medio, apoyado en el banco. | Tablet en el atril con el historial, lata de bizcochos al lado. | Tarjeta "Comentá" / "HISTORIAL" (recuadro verde) / "y te mando cómo funciona para tu taller" · línea chica "El historial de cada auto, por matrícula · scalerics.com". Arranca sobre "Comentá". |

## Objetos nuevos (específicos, que no se confundan con otra cosa)
- **Alternador:** cuerpo cilíndrico corto de aluminio con **aletas de ventilación radiales** y ranuras por donde se ve
  el **bobinado cobre**, tapa trasera navy con un borne, **polea acanalada** al frente con la correa negra, dos orejas
  de fijación. Viejo: gris opaco con manchas; nuevo: aluminio limpio con brillo. En P4 y Q3 llena ≥ 60 % del ancho.
  Pregunta de control: ¿se confunde con una bomba de agua (la de taller-esta-pronto)? No si se ven el cobre y la polea
  con correa; la guía "Alternador" de P1 lo fija.
- **Lata de boletas:** lata redonda de galletitas, crema con una franja navy, abollada, tapa aparte, sin texto ni
  marca. En Q5 y en el cierre, la misma lata con bizcochos.
- **Montaña de boletas:** 25-30 rectángulos crema de talonario (algunos doblados, uno o dos hechos un bollo), con
  huellas de grasa (manchas navy oscuro en canvas), apilados con semilla fija. Tres con textura legible ("ALTERNADOR ·
  W." ×3, para "O Washington. O Wilson."); el resto con renglones.
- **Fila de autos blancos:** variantes de `crearAuto` (mismo blanco, distinta silueta y matrícula).
- **Caja del repuesto:** caja crema lisa con una etiqueta blanca con código de barras genérico y "N.º de serie B-77410".
- Se reutiliza sin tocar: taller, elevador, banco, cubiertas, tablets, celular, `crearGlobo`, `crearRotulo`,
  `crearGuia`, `crearTarjeta`, `crearManoInserto`, luces. No hacen falta: grúa, humo (`ponerHumo`), rollo de
  papelitos, odómetro (`dibujarOdo`): sacarlos de la escena para que no asomen.

## Interfaz: reglas
- Pantallas canvas en Lexend, textos ≥ 36 px en el cuadro final; matrícula en mono. Rojo apagado `#c7655b` SOLO para el
  problema ("$ 8.900 · gratis", "Sin fecha…", "venció el 15/03/2026"); verde `#5ce611` para lo resuelto (✓, "cobrado",
  "hasta el 16/05/2027", "$ 0", HISTORIAL). Chat genérico: sin el verde ni el logo de WhatsApp.
- Cada rótulo ≥ 1,2 s en pantalla, uno por vez, sin pisar burbujas ni caras.

## SFX (de `reels/taller-service/assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente: `calle-tramo` bajo en todo el taller; `auto-pasa` en P2 (la vereda).
- P1: `pop` (título y burbuja), `k-tick-1` (luz roja). P2: `whoosh-short` (paneo), `pop`.
- P3: `k-metal-click` (tapa de la lata), `papel` (la montaña cae), `pop` por burbuja, `glitch-1` suave con el rótulo rojo.
- P4: `bsb-neumatica` (pistola), `k-chapa-pesada` (capó), `pop` (rótulos de plata).
- P5: `llaves`; la música baja 0,5 s antes de "La que vos digas"; nada encima del remate.
- P6: `puerta-auto`, `papel` (boleta a la lata), `k-metal-click` (tapa), `stinger`.
- Cartel: `whoosh` + `pop` por palabra.
- Q1: `k-tick-1` por tecla, `cero` (resultado). Q2: `whoosh-short` (push-in), `pop`. Q3: `bsb-neumatica` corto,
  `click-soft` (foto; o un obturador CC0 anotado en fuentes.md), `k-tick-1` por tilde, `cero` en "cobrado ✓".
- Q4: `whoosh-short`, `cero` en "$ 0". Q5: `vibra` + `notification` (comprobante), `llaves`, `k-metal-click` (lata).
- Cierre: `pop` (tarjeta).
- Música: `bgm/pizzicato` como taller-service, cortada seca en el stinger; más llena en la parte 2.

## Portada (propuesta)
Cuadro de **P3**, fondo limpio (sin burbujas, título ni rótulos): Óscar de frente con la boleta engrasada en la mano y
la lata volcada con la montaña de boletas; atrás Walter señalando el capó abierto del hatchback blanco. Personajes en
la mitad de arriba. `chica` "Me lo cambiaste vos." · `grande` "¿Fui yo?" · `sello` "TALLERES". Cámara propia
(CAM_PORTADA) como en taller-service. Alternativa si P3 queda apretado: P5, Óscar en primer plano y Walter con la llave.

## Riesgos para el constructor
- "Alternador. W.": en voz va "doble ve" (04-oscar.txt); verificar el "oyó:".
- Parte 1 con 10 parlamentos en 19,5 s: tomas rápidas (atempo hasta 1,2 como en taller-service) y burbujas cortas.
- Fechas y cifras tienen que ser idénticas en historial, orden, panel y comprobante (tabla de arriba y `fuentes.md`).
- Continuidad de la lata: en el banco con boletas en P3-P6; ausente en Q1-Q4; con bizcochos en Q5 y cierre.
