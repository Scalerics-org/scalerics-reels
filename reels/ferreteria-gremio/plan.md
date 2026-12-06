# ferreteria-gremio · plan · FERRETERÍAS (Materiales Gustavo), dolor + solución (3D real), 45,7 s (construido)

**De qué trata.** Sábado, 9:30, el mostrador de "Materiales Gustavo". En el pizarrón: "PRECIO DE GREMIO · 10 %". Susana,
con un cartoncito de cueritos: **"Gustavo, ¿me hacés precio de gremio?"** / **"¿Sos del gremio?"** / **"Cambié un
cuerito."** / **"Diez por ciento."** Atrás espera Rulo, el sanitario, con una caja llena de caños: **"¿Y a mí, que vengo
todas las semanas?"** / **"Diez por ciento."** (el mismo audio). Los dos tickets, lado a lado: $ 200 y $ 12.000, el
mismo −10 %. Susana le ofrece el puño: **"Colega."** Tres meses después: "13 semanas sin Rulo · $ 140.400". Rulo pasa
por la vereda con su caja de herramientas: **"¡Rulo! ¿Qué te hicimos?"** / **"Nada."** / **"¿Y entonces?"** / pausa /
**"Eso. Nada."** Remate del remate: Susana, ahora con cajita de herramientas, **"Gustavo, ¿me hacés precio de gremio?"**
y Gustavo, mirando la calle: **"Diez por ciento."** Cartel **"Una tarjeta de puntos más tarde…"**. Parte 2: el mismo
sábado; la misma pregunta de Susana / **"Mejor. Sumás puntos."** (+2 en su celular); la misma de Rulo / **"A vos se te
nota."** (panel "Quién vuelve y cada cuánto": Rulo · cada semana · 1.080 pts; le faltan 120 para la cinta métrica);
~~**"Dos puntos."** / **"Colega."** (ahora lo dice Rulo).~~ **(RECORTADO: no está en el video)** Rulo falta tres semanas: el aviso le llega solo, **"¡Uh, la
cinta!"**; vuelve: **"¡Rulo! ¿Qué te hicimos?"** / **"Me escribieron."**, 1.200 puntos, premio canjeado, "Semanas sin
Rulo: 13 → 3". Cierre: Gustavo a cámara, **"Comentá GREMIO y te mando cómo funciona para tu ferretería."**

- **Producto: Scalerics Puntos.** Solo lo que hace: el cliente suma con cada compra y lleva la tarjeta en el celular,
  canjea premios; si deja de venir le llega un aviso; el dueño ve quiénes son y cada cuánto vienen. **No se promete**
  niveles, precios distintos por puntos ni descuentos automáticos: en la parte 2 no aparece ningún ticket con descuento
  y la frase es "Mejor. Sumás puntos." (NO "¿me hacés puntos?", que es de `me-haces-precio`). Se nombra en el cartel
  ("Una tarjeta de puntos"), en la línea chica final y en `descripcion.txt`. El cartel no dice "Scalerics" ni "Scalerics
  Puntos".
- **Palabra del cierre: GREMIO** (propuesta; la reserva decía PUNTOS). PUNTOS ya se usó en `puntos-que-vuelven`,
  `descuentos` y `mesa-doce`; los otros de Puntos usaron PREMIO y VUELVE. GREMIO no se usó, es del rubro y es la palabra
  del chiste. Si el coordinador prefiere PUNTOS, cambia en: guion (cierre), tarjeta, `18-gustavo` y `descripcion.txt`.
- **Construido (r2, 06-12):** parte 1 0-20,65 · cartel 20,65-22,82 · parte 2 22,82-42,71 · cierre 42,71-45,7 = **45,7 s**; parte 2 + cierre 22,88 s = 50,07 %. "Dos puntos." / "Colega." de Q2 RECORTADAS; P2g sacado; P5 con tres planos (general, Susana, push-in a Gustavo); Q4 con contraplano de Gustavo (Q4g).
- **Estructura (plan original):** parte 1 20,2 s + cartel 2,2 s + parte 2 19,4 s + cierre 3,0 s = **~44,8 s**; solución + cierre 22,4 s
  (50 %; 55 % con el cartel). **Si la parte 1 se alarga:** P3 se funde con el arranque de P4 (el chip y el rótulo de
  los $ 140.400 quedan sobre Rulo pasando por la vereda, −1,2 s); después, el inserto de los tickets baja a 1,6 s;
  después se saca "¿Y entonces?" (Gustavo abre los brazos, burbuja muda "¿Y?"). **Nunca tocar:** la pausa antes de "Eso.
  Nada." (mín. 0,6 s) y el aire de después (mín. 0,4 s), ni P5 (el tercer "Diez por ciento."). **Si la parte 2 se
  alarga:** se saca "Dos puntos." / "Colega." de Q2 (−1,6 s); después, Q4 termina en "Canjeado ✓" sin el chasquido de la
  cinta.
- **Ninguna escena fija de más de 3 s:** cada beat tiene un corte, un inserto o un movimiento fuerte (columna Cámara).
- **Nadie queda mal parado:** Gustavo es justo (le da a todos lo mismo) y lo quiere a Rulo; Susana es canchera y dice
  la verdad (cambió un cuerito); Rulo no es un traidor ni está enojado: no le hicieron nada, y ese es el tema. No se
  muestra ni se nombra dónde compra ahora (nada de bolsas ni camiones de otro: eso es de `dist-cliente-grande` y
  `corralon-presupuesto`). El chiste es contra el descuento a ojo, que no distingue.
- **Sin datos de afuera** (ver `fuentes.md`). Todos los números son del caso.
- Proyecto 3D con `gen.mjs` y `armar.mjs`, copiado de `reels/corralon-cuenta` (mostrador de Materiales Gustavo, pizarrón,
  portón, calle, obra, camioneta, tablet en atril, insertos de celular y tablet, globos, rótulos, tarjetas, time card).
  De `reels/ferreteria-encargo/assets/tres.js` se trae a Susana (y su pose) y la pared de cajoncitos crema si entra en
  el mostrador de corralon-cuenta sin romper el encuadre.

## Voces
Ver `partes/voces.md`. Gustavo Alnilam · Susana Vindemiatrix · Rulo Achird (nuevo; fallback Umbriel) · cartel Rasalgethi
(toma reusada de `parrilla-no-vuelve`). 17 tomas a generar, ~62 palabras; con las reusadas se oyen ~95.

## Personajes
- **Gustavo** (`poseGustavo`, sin cambios: chaleco acolchado navy, lápiz de carpintero en la oreja). P1-P2 atrás del
  mostrador, el gesto mecánico de marcar en la registradora en cada "Diez por ciento." (el mismo gesto las tres veces).
  P4 en el portón, una mano levantada llamando; en "¿Y entonces?" abre las manos. P5 de espaldas al local, quieto,
  mirando la calle (se le ve la cara desde la vereda: resignado). Parte 2 con media sonrisa; Q1 señala el QR con el
  lápiz; Q2 gira la tablet; Q4 alcanza la cinta métrica; cierre a cámara.
- **Susana** (la de `ferreteria-encargo`, ~60, sin cambios de cara). Cuadro 0 con el cartoncito de cueritos en alto
  entre dos dedos (a la altura del hombro, sin tapar la cara ni la boca). "Colega.": ofrece el puño hacia Rulo y lo deja
  en el aire (sin contacto: evita manos que se atraviesan). P5 con cajita de herramientas verde colgando de una mano y
  una llave stilson en la otra (apoyada en el mostrador, no delante de la cara). Q1 escanea el QR con el celular; Q2 le
  muestra el celular a Rulo.
- **Rulo · NUEVO** (`ELENCO.rulo`, sanitario, ~45): mismo estilo del módulo. Mameluco o camisa de trabajo navy con
  tiradores crema, piel trigueña clara, **rulos canosos cortos** (peinado "rulos" que ya existe para Graciela, corto y
  gris; cuidar que no quede casquete: si no sale bien, peinado "texturado" con gorro de lana NO, que es de Tito: mejor
  una gorra con visera crema). Bigote no (es de Rubén). Cara tranquila, cejas que suben. P1 al fondo abrazado a la caja
  de caños; P2 apoya la caja y habla con media sonrisa; mira el puño de Susana y después a Gustavo (cejas arriba). P4
  camina por la vereda con la caja de herramientas en una mano, frena, gira medio cuerpo; "Nada." liviano; "Eso. Nada."
  con un hombro que sube; saluda y sigue. Q2 ofrece él el puño. Q3 apoyado en la camioneta, celular en mano. Q4 entra
  con el celular en alto; estira la cinta métrica con las dos manos.
- Tito no actúa (solo su nombre en el panel). Sin Mónica ni Pepe.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-5,4 | General 3/4 del mostrador desde el lado del cliente: Susana en primer término a un lado, Gustavo atrás del mostrador, Rulo y su caja al fondo-costado, el pizarrón arriba legible. Cuadro 0 con todo en escena, el cartoncito ya en alto y la burbuja asomando. Corte a contraplano de Gustavo en "¿Sos del gremio?"; primer plano de Susana y los cueritos en "Cambié un cuerito." (push-in); vuelta a Gustavo y la registradora en "Diez por ciento.". | Mostrador de Materiales Gustavo. **Pizarrón versión A: "PRECIO DE GREMIO" / "10 %"** en tiza (el 10 % grande). **NUEVO: cartoncito "CUERITOS ×2"**, rollo de teflón, **caja de caños de Rulo**, **registradora** (ver objetos). | "FERRETERÍAS" 130-150 px (caja navy, recuadro verde), chip "Sábado, 9:30.". Burbujas de Susana y Gustavo (sin pisar caras ni el pizarrón). Que el título no corte el pizarrón (en corralon-cuenta quedó "…ECIOS" cortado arriba: bajar el pizarrón o subir la cámara). |
| **P2** 5,4-10,6 | Plano medio de Rulo que apoya la caja (la caja entra grande, llena el ancho, con pop); contraplano corto de Gustavo (mismo gesto); inserto de los tickets (≥ 60 %, 2,0 s, push-in a los dos "−10 %"); dos tiros Susana / Rulo para el puño (1,4 s). | Caja de caños sobre el mostrador. Dos tickets de papel térmico saliendo de la registradora (o planos pegados a cámara como inserto). | Burbujas. **Tickets:** "Susana" · "Cueritos ×2 + teflón" · "$ 200" · "Gremio −10 %" · "$ 180" // "Rulo" · "Caños, codos y flexibles" · "$ 12.000" · "Gremio −10 %" · "$ 10.800". Círculo rojo apagado en cada "−10 %". Rótulo rojo apagado (1,4 s): "Una vez por año o todas las semanas: lo mismo". Burbuja "Colega.". |
| **P3** 10,6-11,8 | El encuadre de P2, fijo, con el hueco de Rulo: la caja ya no está (queda la marca en el polvo del mostrador) y un push-in lento. | Mostrador sin caja; luz un poco más baja (otra estación: opcional). | Chip "Tres meses después.". Rótulo rojo apagado: "13 semanas sin Rulo" / "$ 10.800 × 13 = $ 140.400" (el total cuenta rápido). |
| **P4** 11,8-17,6 | Desde adentro del local hacia el portón: Rulo cruza la vereda de lado a lado (travelling corto que lo acompaña); Gustavo sale hasta el portón (plano de los dos, cada uno en un tercio); "Nada." en plano medio de Rulo; "¿Y entonces?" contraplano de Gustavo; pausa; primer plano de Rulo en "Eso. Nada."; general corto: Rulo se va, Gustavo queda. | Portón y vereda/calle (ya existen). **NUEVO: caja de herramientas navy de Rulo.** | Burbujas, una por vez. En la pausa, nada en cuadro más que Rulo. Ningún rótulo en este beat. |
| **P5** 17,6-20,2 | Contraplano desde la vereda: Gustavo en primer término, de frente a cámara pero mirando a un costado (la calle); al fondo, enfocada, Susana en el mostrador. Push-in corto a Gustavo en "Diez por ciento.". | **NUEVO: cajita de herramientas verde de Susana y llave stilson.** El pizarrón "PRECIO DE GREMIO · 10 %" al fondo. | Burbuja de Susana (la misma del cuadro 0, mismo tamaño) y la de Gustavo. Stinger al terminar. |
| **Cartel** 20,2-22,4 | - | - | Time card verde: "Una tarjeta" / "de puntos" / "más tarde…" (el de `parrilla-no-vuelve`/`me-haces-precio`; copiar el layout de 3 líneas). |
| **Q1** 22,4-26,8 | El encuadre del cuadro 0 (callback visible); push-in al atril del QR cuando Gustavo lo señala; inserto del celular de Susana (≥ 60 %, 1,8 s). | **Pizarrón versión B: "SUMÁ PUNTOS" / "CON CADA COMPRA"** (tiza, "PUNTOS" en verde). **NUEVO: atril con QR** en el mostrador. Tablet en su atril (existe). | Chip "Sábado, 9:30.". Burbujas (la de Susana, idéntica a la del cuadro 0). **Tarjeta de Susana** (ver Interfaz). Rótulo verde (1,3 s): "Suma con cada compra, en el celular". |
| **Q2** 26,8-32,0 | El encuadre de P2 (Rulo apoya la caja); Gustavo gira la tablet; inserto de la tablet (≥ 60 %, 1,8 s); corte al celular de Rulo (1,4 s, push-in a la barra); dos tiros para "Dos puntos." / "Colega." (1,6 s). | Tablet que gira en el atril; caja de caños. | Burbujas. **Panel "Quién vuelve y cada cuánto"** y **tarjeta de Rulo** (ver Interfaz). Rótulo verde (1,3 s) sobre el panel: "El dueño ve quién vuelve y cada cuánto". |
| **Q3** 32,0-36,4 | Detalle de la tablet sola en el mostrador (1,6 s: el renglón rojo pasa a "Aviso enviado ✓" sin que nadie toque); corte a Rulo apoyado en la camioneta en la obra (plano medio, 1,0 s); inserto de su celular (≥ 60 %, 1,6 s); vuelta a Rulo en "¡Uh, la cinta!". | Tablet. La obra y la **camioneta crema** de corralon-cuenta (Rulo apoyado en la caja de carga, su caja de herramientas arriba). | Chip "Tres semanas sin Rulo.". **Panel "Dejaron de venir"** y **aviso a Rulo** (ver Interfaz). Rótulo verde (1,3 s): "Al que deja de venir, le llega un aviso". Burbuja. |
| **Q4** 36,4-41,8 | El eje de P4 invertido: desde el mostrador hacia el portón, Rulo ENTRA (en P4 pasaba de largo); plano medio de Rulo con el celular en alto en "Me escribieron."; inserto del celular (≥ 60 %, 1,6 s: +120, barra llena, ¡Premio!, Canjeado ✓); Gustavo le alcanza la cinta (la cinta entra grande, con pop); detalle de la tablet "Rulo · ✓ volvió" con el rótulo; Rulo estira la cinta y se enrolla. | **NUEVO: cinta métrica de 8 m.** Caja de caños nueva de Rulo. Tablet. | Chip "Ese sábado.". Burbujas. **Tarjeta de Rulo con premio.** Rótulo verde (1,4 s): "Semanas sin Rulo: 13 → 3" (el 13 en rojo apagado, tachado; el 3 en verde). |
| **Cierre** 41,8-44,8 | Gustavo a cámara, plano medio atrás del mostrador, el QR a un lado y la tablet al otro, el pizarrón B arriba. | - | Tarjeta "Comentá" / "GREMIO" (recuadro verde) / "y te mando cómo funciona para tu ferretería" desde "Comentá" · línea chica "Tarjeta de puntos con aviso al que deja de venir · scalerics.com" (scalerics.com en verde). |

## Objetos nuevos (que no se confundan con otra cosa)
- **Cartoncito de cueritos:** cartón crema con perforación para colgar, dos arandelas de goma navy/negras a la vista
  (aro con agujero, ≥ 3 cm a escala de dibujito) y el texto "CUERITOS ×2" en navy. En el primer plano de "Cambié un
  cuerito." el texto se lee (≥ 40 px). ¿Se confunde? Sin el texto, sí (dos puntitos): por eso el cartoncito y no el
  cuerito suelto. Se puede partir de `crearBlister` de `ferreteria-encargo`.
- **Rollo de teflón:** carretel crema con cinta blanca, en el mostrador al lado de Susana.
- **Caja de caños de Rulo:** caja kraft abierta de la que asoman 4-5 caños de PVC crema (cortos, de 40-60 cm, distintos
  diámetros), 3 codos a 90° y 2 flexibles trenzados grises con tuercas en las puntas. Tiene que verse "compra grande" al
  lado de los dos cueritos. `crearSifon`, `crearLlavePaso` y `crearCanilla` de `ferreteria-encargo` suman piezas.
- **Registradora / caja del mostrador:** si el mostrador de corralon-cuenta no tiene una, una caja registradora baja
  navy con visor y la ranura de donde salen los tickets (el gesto de "Diez por ciento." es un dedo que marca). Sin marca.
- **Tickets:** papel térmico crema, borde dentado, textos en mono.
- **Caja de herramientas de Rulo:** metálica navy, de las de bandejas que se abren (tipo fuelle) o simple con manija
  crema y dos trabas; llave stilson asomando NO (va cerrada). Tamaño de mano.
- **Cajita de herramientas de Susana (P5):** más chica, plástico verde de marca con manija crema, nueva. **Llave
  stilson:** roja apagada NO (el rojo es solo para el problema): mango navy, mordaza metálica gris.
- **Atril con QR:** acrílico de mostrador en L, hoja crema con "SUMÁ PUNTOS" arriba, el QR navy (patrón con semilla
  fija; que no sea un QR real escaneable) y abajo "Materiales Gustavo". Hay un QR en `reels/mesa-doce/assets/tres.js`,
  y tótem/atril con QR en `parrilla-no-vuelve` y `gym-baja`: copiar el que mejor se lea.
- **Cinta métrica de 8 m:** carcasa redondeada navy con botón de freno verde, clip metálico, y la cinta crema con rayas
  y números navy, gancho metálico en la punta; etiqueta "8 m" en la carcasa. En Q4 la cinta sale ~60 cm y vuelve. Que no
  parezca un yo-yo ni un llavero: la cinta afuera con números la fija.
- Se reutiliza de corralon-cuenta: mostrador, pizarrón (otra textura), portón, vereda y calle, obra, camioneta crema,
  tablet en atril, insertos de tablet y celular, avatares en círculo, globos, rótulos, guías, tarjetas, time card,
  lápiz de carpintero, mate y termo. **Se sacan:** el cuaderno de retiros, la birome con piolín, la carretilla, las
  bolsas de portland del primer plano, el casco y la billetera (que nada recuerde a `corralon-cuenta`).

## Interfaz: textos exactos
Lexend, textos ≥ 36 px en el cuadro final; números en mono. Rojo apagado `#c7655b` SOLO para el problema (círculos del
−10 %, "13 semanas sin Rulo", "Dejaron de venir", el 13 tachado); verde `#5ce611` para lo resuelto (+puntos, barra, ✓,
"Canjear", GREMIO). Tarjeta, panel y chat genéricos, sin colores ni logos de ninguna app. Cada rótulo ≥ 1,2 s, uno por
vez, sin pisar burbujas ni caras.
- **Tarjeta de puntos, celular de Susana (Q1):** cabecera "Materiales Gustavo" · "Hola, Susana" · tarjeta navy con
  borde verde: "Tus puntos" / **"2"** (cuenta de 0 a 2) · chip verde "Esta compra: +2" · renglón chico "1 punto cada
  $ 100".
- **Panel del dueño, tablet (Q2):** título **"Quién vuelve y cada cuánto"** · filas con avatar:
  "Rulo · sanitario" / "cada semana · 9 compras" / "1.080 pts" (resaltada en verde) ·
  "Tito · albañil" / "cada 2 semanas · 4 compras" / "460 pts" ·
  "Susana" / "1 compra" / "2 pts".
- **Tarjeta de puntos, celular de Rulo (Q2):** "Hola, Rulo" · "Tus puntos" / **"1.080"** (de 960 a 1.080) · chip
  "Esta compra: +120" · barra al 90 % · "Te faltan 120 para tu premio:" / "Cinta métrica de 8 m" (con el dibujo de la
  cinta).
- **Panel "Dejaron de venir" (Q3):** título "Dejaron de venir" · fila "Rulo · venía cada semana" / "hace 3 semanas que
  no viene" (rojo apagado) → sello verde "Aviso enviado ✓" y, chico, "automático".
- **Aviso a Rulo (Q3), chat genérico de "Materiales Gustavo":** "Rulo, hace 3 semanas que no te vemos." / "Te faltan 120
  puntos para tu cinta métrica de 8 m." (un solo globo, con el dibujo de la cinta).
- **Tarjeta de Rulo con premio (Q4):** "Esta compra: +120" · "1.200" · barra llena · "¡Premio!" / "Cinta métrica de
  8 m" · botón verde "Canjear" → "Canjeado ✓".
- **Tablet (Q4):** la fila "Rulo · ✓ volvió" en verde.

**Números idénticos en todas partes:** 10 % · Susana $ 200 → $ 180 · Rulo $ 12.000 → $ 10.800 · 13 semanas ·
$ 10.800 × 13 = $ 140.400 · 1 punto cada $ 100 · Susana +2 = 2 · Rulo +120, 1.080 (9 compras; 10 después del canje) · premio a los 1.200, faltan 120 ·
3 semanas sin venir · 1.080 + 120 = 1.200 · Tito 460 pts, 4 compras · "13 → 3".

## SFX (solo los que existen en `reels/corralon-cuenta/assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente: `calle-tramo` bajo en todo el local; `calle` más presente en P4-P5.
- P1: `pop` (título, burbujas), `tiza` (el pizarrón, al entrar el título), `k-plastico` (el cartoncito en alto),
  `key-press` + `bsb-pip` (la registradora en "Diez por ciento.").
- P2: `madera-golpe` + `k-metal-medio-1` (la caja de caños al mostrador), `key-press` + `bsb-pip` (el mismo, otra vez),
  `bsb-imprime` (los tickets), `k-tick-1` por cada círculo rojo, `glitch-1` suave con el rótulo.
- P3: `whoosh-short` (el salto de tiempo), `k-tick-2` rápido en el contador de los $ 140.400.
- P4: `paso-0..4` (Rulo en la vereda; frenan en "¡Rulo!"), `auto-pasa` lejos en la pausa; la música baja 0,5 s antes
  de "Eso. Nada."; nada encima del remate; `paso-*` cuando se va.
- P5: `k-metal-click` (la stilson en el mostrador), `key-press` + `bsb-pip` NO (Gustavo no marca: está en el portón);
  `stinger` al terminar.
- Cartel: `whoosh` + `pop` por línea.
- Q1: `pop`, `bsb-pip` (escanea el QR), `ding` (+2), `k-tick-1`.
- Q2: `madera-golpe` (la caja), `k-creak` (la tablet que gira), `k-tick-1` por fila del panel, `k-tick-2` en el contador
  960 → 1.080, `ding`, `pop` ("Colega.").
- Q3: `k-tono` suave o `glitch-1` bajo en el renglón rojo, `ding` en "Aviso enviado ✓", `vibra` + `notification` (el
  celular de Rulo), `pajaro` de ambiente en la obra.
- Q4: `paso-*` (entra), `bsb-pip` (QR), `k-tick-2` hasta 1.200, `cero` o `ding` en "¡Premio!", `click-soft`
  ("Canjear"), `pop` (la cinta), `bsb-cinta` (la cinta que sale, si suena a cinta métrica; si suena a cinta de embalar,
  usar `k-metal-liviano-2`) y `k-metal-click` (el chasquido al enrollarse).
- Cierre: `pop` en "GREMIO".
- **Música:** `bgm/pizzicato` en la parte 1, baja en la pausa de P4 y corta seca en el stinger; `bgm/pizzicato-lleno` en
  la parte 2 y el cierre. (Ojo CLAUDE.md, nota de `me-haces-precio`: la música que se corta antes del remate ya se usó
  mucho; acá BAJA en la pausa pero no se corta hasta el stinger de P5.)

## Portada (propuesta)
Cuadro de P4, fondo limpio: Gustavo en el portón con la mano levantada y Rulo de medio cuerpo, dado vuelta, con la caja
de herramientas, llenando la mitad de arriba. `chica` "Tres meses sin venir." · `grande` "¿Qué te hicimos?" · `sello`
"FERRETERÍAS". Copiar el `portada.json` de `corralon-cuenta` (navy `#0b1220`, velo "11,18,32", verde `#5ce611`) y cambiar
`t`, textos y `fondo_limpio`. Alternativa: el cuadro 0 limpio (Susana con los cueritos, Gustavo y el pizarrón) con
`chica` "Sábado, 9:30." · `grande` "¿Precio de gremio?".

## Riesgos para el constructor
- **Rulo es nuevo:** los rulos cortos pueden quedar "casquete" (defecto que el director de arte busca). Probarlo en
  primer plano antes de animar; plan B, gorra con visera crema.
- **El chiste de P1 depende de leer "CUERITOS ×2"** y de ver la diferencia de tamaño entre las dos compras: cartoncito
  con texto grande y caja de caños llenando el mostrador. Los dos tickets, legibles a la vez (≥ 40 px los montos).
- **"Eso. Nada."** depende de la pausa y de un Rulo amable: si la cara queda de enojo, Rulo pasa a ser el malo. Cejas
  arriba, media sonrisa, hombro que sube.
- **Tres veces el mismo audio y gesto de "Diez por ciento."**: tiene que notarse que es idéntico (mismo globo, mismo
  lugar relativo a Gustavo, mismo `bsb-pip`), salvo en P5 (sin registradora, de espaldas al local).
- **Callbacks de encuadre:** Q1 = cuadro 0, Q2 = P2, Q4 = P4 con Rulo entrando en vez de pasar. El pizarrón cambia de
  texto entre partes (A en P1-P5, B en Q1-cierre) y nunca queda a medio borrar ni cortado por el título.
- **Puño de "Colega.":** sin contacto en P2 (Susana lo deja en el aire); en Q2, si chocan puños, que no se atraviesen
  (5 cm de aire alcanza).
- **Continuidad:** la caja de caños está en P1 (en brazos), P2 (mostrador), no en P3; otra caja en Q4. La caja de
  herramientas de Rulo en P4 y Q3. La cajita verde de Susana solo en P5. El QR, la tablet y el pizarrón B en toda la
  parte 2 y en el cierre; ninguno de los tres en la parte 1.
- **Q3 cambia de lugar dos veces en 4,4 s** (mostrador → obra → celular): el chip "Tres semanas sin Rulo." queda fijo
  todo el beat y el aviso sale "volando" de la tablet como en `parrilla-no-vuelve` para que se entienda que es el mismo.
- **STT:** "cuerito", "Colega." y "Nada." pueden no oírse; valen por burbuja. "GREMIO" claro en el cierre.
- **Duración:** si las tomas dejan la parte 1 en más de 20,5 s, aplicar los recortes de "Estructura" en ese orden; la
  parte 2 + cierre no baja de 22 s.
- **Para el revisor de guion:** la parte 2 no dice qué pasa con el 10 % de gremio (a propósito: Puntos no promete
  precios por nivel). Si se pide aclararlo, la única línea que cambia es "Mejor. Sumás puntos.".
