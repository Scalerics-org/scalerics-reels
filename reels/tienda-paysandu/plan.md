> **r1 (03-12, coordinador):** sin las transferencias sin nombre (repetía `inmobiliaria-alquileres`): afuera "¿Y esta
> transferencia de quién es?" / "De alguien que compró." y "De Graciela. Entró paga."; Q2 queda como inserto mudo de la
> tablet. "¡La calle, Pao!" pasó a "¡Paola! ¡Es la calle!" (el STT oía "Lacalle Pou"). Total 45,8 s, cierre 2,97 s. Tiempos
> reales en `NOTAS-constructor.md`. Lo de abajo es el plan original.

# tienda-paysandu · plan · TIENDAS ONLINE (Casa Pao · Importados), dolor + solución (3D real), ~45,6 s

**De qué trata.** Lunes de diciembre, 8:00, el depósito de "Casa Pao · Importados" (Paola y Mica, de
`tienda-tenes-stock`). 38 ventas del fin de semana por mensajes de redes, cada una con su dirección escrita como vino.
Paola lee el chat y dicta: **"Graciela. Paysandú mil doscientos treinta y cuatro."** Mica escribe la etiqueta a mano y
pone "Ciudad: PAYSANDÚ". De paso, las transferencias: **"¿Y esta transferencia de quién es?"** / **"De alguien que
compró."** (8:00 → 13:00). Jueves: Graciela por audio, **"Pao, ¿cuándo llega el regalo de mi nieta?"** / **"Ya llegó,
Graciela."** / **"¿Seguro? No tocaron el timbre."** / pausa / **"Tocaron. En Paysandú."** El mapa: la cajita viaja más de 370
km al norte. **"¡Paola! ¡Es la calle!"** Remate del remate: Mica con la etiqueta siguiente, **"¿Y Colonia mil cuatrocientos
cincuenta?"** / **"Esa llevala vos. Caminando."** Cartel **"Una tienda online más tarde…"**. Parte 2: Graciela compra
en la tienda con los campos separados y el mapa (**"Departamento: Montevideo. Que quede clarito."**) y paga ahí; en el
depósito, el mismo "¿Y esta transferencia de quién es?" / **"De Graciela. Entró paga."**; la impresora saca las 38
etiquetas solas y el panel pasa a "Despachados 38" a las 9:10; Graciela vuelve a preguntar (mismo audio) y le entra el
aviso con el seguimiento y suena SU timbre: **"¡El timbre! ¡El de casa!"**; Mica con "Colonia 1450 · Montevideo"
impresa (mismo audio) / **"Montevideo. Sale con el resto."** / **"Y yo que me puse championes."** Cierre: Paola a
cámara, **"Comentá ENVÍOS y te mando cómo funciona para tu tienda."**

- **Producto: tienda online** (no es agente de IA). La clienta elige y en el checkout carga la dirección en campos
  separados (departamento y localidad en listas, calle, número, con el pin en el mapa para confirmar) y paga en la misma
  compra con tarjeta o débito; el pedido le entra a la tienda pago y con el nombre de quien compró; la etiqueta del envío
  se imprime sola con la dirección bien escrita; panel de pedidos pagos / para despachar / despachados; a la clienta le
  llega el aviso con el seguimiento. Se nombra en la línea chica final y en `descripcion.txt`. El cartel no dice
  "Scalerics".
- **Estructura:** parte 1 20,2 s + cartel 2,2 s + parte 2 20,2 s + cierre 3,0 s = ~45,6 s. Solución + cierre 23,2 s (51
  %). Si la parte 1 se alarga: P3 (las cajas al carro) baja a 0,8 s y el rótulo de P2 se acorta; nunca la pausa del
  remate ni la parte 2. Si aun así pasa de 20,5 s, "De alguien que compró." pasa a burbuja muda.
- **Nadie queda mal parado:** el chat decía "Paysandú 1234" y nada más; Mica escribió lo que leyó. Paola no se
  enoja, aprende al toque (remate del remate canchero). Graciela tampoco se equivoca: es la calle donde vive. El chiste
  es contra la dirección escrita como viene en un chat. Nada de empresas de envío culpadas ni nombradas.
- **Sin datos de afuera salvo calles/ciudad/distancia** (ver `fuentes.md`).
- Proyecto 3D con `gen.mjs` y `armar.mjs`, copiado de `reels/tienda-tenes-stock` (tres.js con el depósito de Casa Pao,
  Paola, Mica, Graciela, el living, celulares, tablet en atril, globos, rótulos, tarjetas, time card).

## Voces
Ver `partes/voces.md`. Paola Aoede · Mica Zephyr · Graciela Gacrux · cartel Rasalgethi (toma reusada). 02-paola, 04-graciela
y 09-mica se reusan en Q2, Q4 y Q5 (mismo audio). Palabras habladas: parte 1 47 · cartel 5 · parte 2 + cierre 34 (12
reusadas) → 74 a generar.

## Personajes (los de `tienda-tenes-stock/assets/tres.js`, sin cambios de cara)
- **Paola** (buzo verde de marca, rodete) · `posePaola`. P1 con el celular leyendo, dicta; P2 pasa capturas; P4 mira el
  seguimiento, cara quieta en el remate; P5 sigue cerrando cajas sin mirar. Parte 2 tranquila, media sonrisa.
- **Mica** (chaleco crema, coleta) · `poseMica`. P1 escribe con marcador (mano en inserto); P5 levanta la etiqueta;
  **cambio de vestuario en Q5: mochila navy a la espalda y zapatillas blancas con cordones verdes** (las "championes";
  en P5 se mira los pies con las mismas zapatillas, continuidad).
- **Graciela** (`ELENCO.clienta`) · `poseGraciela`. Parte 1 solo por audio (avatar en la burbuja); parte 2 en su living
  (sillón navy2), con el celular; en Q4 se levanta con el timbre; después con la caja y la lámpara.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-3,3 | General 3/4 de la mesa de despacho con push-in corto a Mica escribiendo. Cuadro 0 con todo en escena. | Depósito de Casa Pao (pared de bloque blanco con franja navy, estanterías navy3 con cajas kraft). **NUEVO: mesa de despacho** crema, tapada de **cajitas de regalo** kraft con moño verde (~30, apiladas con semilla). **NUEVO: rollo de etiquetas en blanco y marcador navy.** Paola de pie con el celular; Mica sentada escribiendo. | "TIENDAS ONLINE" 130 px (caja navy, recuadro verde), chip "Lunes de diciembre, 8:00.", contador chico "Ventas del finde: 38". Burbuja de chat genérica "Graciela: Paysandú 1234" junto al celular. Inserto ≥ 50 %: etiqueta crema escrita a marcador "Graciela" / "1234" / "Ciudad: PAYSANDÚ" (PAYSANDÚ grande, de puño). Burbuja de Paola. |
| **P2** 3,3-7,2 | Contraplano a Paola, el celular a cámara; vuelta a dos tiros. | Lo mismo. **NUEVO: reloj de pared** redondo crema/navy (agujas 8:00 → 13:00 en 1,2 s). | En el celular: tres capturas "Transferencia recibida · $ 1.490" iguales, sin nombre; chats con direcciones ("frente a la farmacia, rejas verdes", "el de siempre"). Burbujas. Rótulo rojo apagado "38 direcciones a mano · 38 comprobantes" (1,3 s). |
| **P3** 7,2-8,6 | Plano del carro de despacho, la caja de Graciela arriba con la etiqueta de frente. | **NUEVO: carro de despacho** (zorra plana con manija navy), las cajitas apiladas. | Chip "Jueves, 17:00.". Sin burbujas. |
| **P4** 8,6-15,8 | Plano medio de Paola en el depósito; inserto del celular ≥ 60 %; tras la pausa, primer plano de Paola. | Celular de Paola. | Burbuja de audio de Graciela (avatar + onda). Seguimiento genérico: "Pedido de Graciela · Entregado ✓" (sin la ciudad todavía). Chip. En el remate, nada más en cuadro. |
| **P4b** 15,8-17,4 | Inserto a pantalla (tarjeta 3D grande, ≥ 70 %). | **NUEVO: mapa de Uruguay** en silueta plana navy sobre crema (tarjeta con un poco de espesor), puntos Montevideo y Paysandú, la cajita (mini caja kraft 3D) que viaja en arco al noroeste. | Rótulos "Montevideo → Paysandú · más de 370 km" y "Reenvío: $ 390" (rojo apagado). Burbuja de audio "¡Paola! ¡Es la calle!". |
| **P5** 17,4-20,2 | Dos tiros Mica / Paola en la mesa; tilt corto a las zapatillas de Mica en "Caminando." | Etiqueta en la mano de Mica. Zapatillas blancas con cordón verde (en P5 ya las tiene). | Inserto: etiqueta "Colonia 1450" / "Ciudad: COLONIA?" (el signo a marcador). Burbujas. Stinger. |
| **Cartel** 20,2-22,4 | - | - | Time card verde: "Una tienda" / "online" / "más tarde…" (el de tienda-tenes-stock). |
| **Q1** 22,4-27,0 | Living de Graciela en el sillón; push-in al celular ≥ 60 %. | Living (ya existe), celular de Graciela. | **Tienda "Casa Pao"**: lámpara luna $ 1.490 · "Comprar" → "Envío a domicilio" con campos: Departamento "Montevideo ▾" · Localidad "Montevideo ▾" · Calle "Paysandú" · Número "1234" (se teclean) · mini mapa con el pin en el Centro de Montevideo ✓ → "Pagar con tarjeta o débito" → "Pagado ✓ · $ 1.490 + envío". Burbuja de Graciela. Rótulo "Dirección en campos, con el mapa" (1,2 s). |
| **Q2** 27,0-30,6 | Depósito, encuadre de P2 (callback); push-in a la tablet en el atril ≥ 70 %. | Tablet en atril (ya existe). Mesa ordenada. | Chip "Lunes, 8:00.". **Panel "Pedidos del finde"**: Pagos 38 · Para despachar 38 · Despachados 0; renglones "Graciela · Lámpara luna · $ 1.490 · Pagado ✓", dos más. Burbujas (el mismo globo y lugar que P2). Rótulo "Cada pedido entra pago y con nombre". |
| **Q3** 30,6-33,8 | Primer plano de la impresora escupiendo etiquetas; Mica pega y apila; vuelta a la tablet. | **NUEVO: impresora de etiquetas térmica** (caja navy chica con ranura; las etiquetas salen enrolladas en tira, se cortan). Cajitas con etiqueta impresa. | Inserto ≥ 50 %: etiqueta impresa "Graciela" / "Paysandú 1234" / "Montevideo, Montevideo" / "Pedido #388 · Pagado ✓" (verde). Panel: Para despachar 38 → 0, Despachados 0 → 38 ✓. Chip "Lunes, 9:10.". Rótulo "La etiqueta sale sola, con la dirección bien escrita". |
| **Q4** 33,8-38,6 | Living, el encuadre de Q1; inserto del aviso; Graciela se levanta; corte a ella con la caja abierta. | Celular; **NUEVO: lámpara luna** (esfera crema con cráteres en canvas, base de madera clara, emisiva cálida) en una caja de regalo kraft abierta con moño verde. | Burbuja de audio (Graciela graba). Aviso genérico: "Casa Pao · Tu pedido llega hoy · Paysandú 1234, Montevideo · Ver seguimiento" (verde ✓). Burbuja "¡El timbre! ¡El de casa!". |
| **Q5** 38,6-42,6 | Depósito, encuadre de P5 (callback); tilt a la mochila y las zapatillas de Mica al sentarse en una caja. | **NUEVO: mochila navy** en la espalda de Mica. | Inserto: etiqueta impresa "Colonia 1450 · Montevideo, Montevideo · Pagado ✓". Burbujas en el mismo lugar que P5. |
| **Cierre** 42,6-45,6 | Paola a cámara, plano medio, la mesa ordenada con la pila de cajas etiquetadas y la tablet "Despachados 38 ✓". | - | Tarjeta "Comentá" / "ENVÍOS" (recuadro verde) / "y te mando cómo funciona para tu tienda" · línea chica "Tu tienda online: paga, etiqueta y aviso solos · scalerics.com". Arranca sobre "Comentá". |

## Objetos nuevos (que no se confundan con otra cosa)
- **Cajitas de regalo de diciembre:** cajas kraft chicas (20-30 cm) con cinta verde de marca cruzada y moño (dos lazos
  + nudo), algunas con etiqueta pegada; ~30 con semilla fija. Que se lea "regalo", no "contenedor".
- **Etiqueta a mano / impresa:** rectángulo crema con espesor; a mano: letra de marcador irregular (Caveat o similar),
  torcida; impresa: Lexend/mono parejo con el ✓ verde. El contraste a mano / impresa es el chiste visual.
- **Impresora de etiquetas térmica:** caja navy redondeada de ~18 cm, ranura al frente, un led verde; la tira de
  etiquetas sale y se corta (no confundir con una caja registradora: sin teclado ni pantalla).
- **Mapa de Uruguay:** silueta reconocible (río Uruguay al oeste, Río de la Plata al sur, la costa atlántica), sin
  división de departamentos o con línea finita; dos puntos con su nombre en Lexend ≥ 40 px.
- **Lámpara luna:** esfera con cráteres, luz cálida; base de madera.
- **Reloj de pared, carro de despacho, rollo de etiquetas, marcador, mochila, zapatillas con cordón verde.**
- Se reutiliza: depósito, estanterías y cajas kraft, tablet en atril, celulares de Paola y Graciela, living, globos,
  rótulos, guías, tarjetas, time card. **Se sacan** de la escena: freidoras, mesa de fotos con aro de luz, rollo de papel,
  cuaderno colgado, pistola lectora, cajas "CONT. MARZO" (que nada recuerde al chiste del stock).

## Interfaz: reglas
- Lexend, textos ≥ 36 px en el cuadro final; números en mono. Rojo apagado `#c7655b` SOLO para el problema ("38
  direcciones a mano", "Reenvío: $ 390"); verde `#5ce611` para lo resuelto (Pagado ✓, Despachados 38, el pin ✓, ENVÍOS).
  Chat y aviso genéricos, sin colores ni logos de apps. Ninguna empresa de envío ni de pagos.
- Cada rótulo ≥ 1,2 s, uno por vez, sin pisar burbujas ni caras.

## SFX (de `assets/sfx` + `bsb-*` de otros reels; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente de depósito bajo; `calle` lejos. P1: `pop` (título, burbuja), `bsb-marcador` (escribir). P2: `k-tick-1`
  (capturas), `tic-real` (reloj que corre), `glitch-1` suave con el rótulo rojo. P3: `k-plastico`/`madera-golpe` (cajas
  al carro), ruedas. P4: `notification` (audio), `pop`; la música baja 0,5 s antes de "Tocaron."; nada encima. P4b:
  `whoosh` (la cajita viaja), `pop` por rótulo. P5: `papel`, `stinger`.
- Cartel: `whoosh` + `pop` por palabra. Q1: `key-press` por campo, `ding`/`cero` en "Pagado ✓". Q2: `whoosh-short`,
  `pop`. Q3: `bsb-impresora` (cada etiqueta), `bsb-cinta`, `k-tick-1` por contador, `cero` en "Despachados 38". Q4:
  `vibra` + `notification`, `bsb-timbre`, `rasgado`/`papel` (abre la caja), `interruptor` (lámpara). Q5: `k-cloth_1`
  (mochila), `madera-golpe` (se sienta). Cierre: `pop`.
- Música: `bgm/pizzicato` en la parte 1, cortada seca en el stinger; `pizzicato-lleno` en la parte 2.

## Portada (propuesta)
Cuadro de P1/P3, fondo limpio: Paola con el celular y Mica sosteniendo la etiqueta "Ciudad: PAYSANDÚ" en alto, la mesa
tapada de regalos; personajes en la mitad de arriba. `chica` "38 envíos a mano." · `grande` "¿A Paysandú?" · `sello`
"TIENDAS ONLINE". Alternativa: primer plano de Paola en el remate con el mapa detrás.

## Riesgos para el constructor
- "Paysandú" y "championes" en el STT ("oyó:"); "llevala" con voseo.
- Parte 1 con 10 parlamentos en ~20 s: tomas rápidas (atempo hasta 1,15) y burbujas cortas.
- El chiste depende de leer "Ciudad: PAYSANDÚ" en P1: inserto ≥ 50 % y ≥ 1,3 s. Sin eso el remate no se entiende sin
  sonido (el mapa de P4b lo refuerza).
- Continuidad: zapatillas blancas de Mica en P5 y Q5; mochila solo en Q5; cajitas sin etiqueta impresa en la parte 1.
- Cifras idénticas en tienda, panel, etiqueta y aviso: $ 1.490, #388, 38, Paysandú 1234, Colonia 1450, 9:10.
