# taller-filtro · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~45 s

> **Estado (constructor, r2 05-12):** render de 46,33 s (parte 1 19,99 · cartel 2,17 · parte 2 + cierre 24,17 = 52 %; la orden con el filtro reservado se ve desde el primer cuadro de Q1). En r1: P6 lateral, P4 en cuatro planos (moto · auto arriba + reloj · Walter · sedán), Q4 en dos (auto abajo + llave · contraplano), Q3 con la correa en ámbar (SDA 6182). Cortes por duración: sin "Maxi. La moto." ni el plano del casco (P3m) y sin el plano del casco colgado en Q3. El banco quedó a la derecha y el cierre es Óscar delante de la estantería. Ver NOTAS-constructor.md.

**De qué trata.** Martes 15/12, 8:00, "Mecánica Óscar". El auto de Walter arriba del elevador, el aceite cayendo al balde:
**"Son veinte minutos, ¿no?"** / **"Veinte. Maxi, alcanzame un filtro."** La caja "FILTRO DE ACEITE" no pesa nada:
**"Jefe… está vacía."** / **"Imposible. De esos siempre hay."** (las cajas de al lado suenan huecas). El aceite ya está
afuera, el auto no baja: **"Maxi. La moto."** Montaje: el elevador parado 1:30, **"Óscar, ¿ya van los veinte?"**, la
bocina del turno de las 9:30 (corrido a las 10:00, y con él todo el día). Maxi vuelve con el filtro de apuro ($ 690; al proveedor, $ 420).
Remate: Walter, de buena fe, admira la pared de cajas: **"¡Qué surtido tenés, Óscar!"** / pausa / **"De cajas."** Remate
del remate: Óscar le saca a Maxi la caja vacía camino al tacho y la vuelve a poner en el estante: **"Dejala. Que se vea
que hay."** Cartel **"Un sistema más tarde…"**. Parte 2: la misma caja ahora pesa y dice "Reservado · SBC 4127 · Walter"
(**"Jefe… está llena."** / **"De esos siempre hay."**); al usarlo, el stock baja de 4 a 3, llega al mínimo y aparece el
pedido armado de 10 filtros a $ 420 (**"Jefe, quedan tres."** / **"Ya está pedido."**, un botón); el panel de los turnos
de mañana con el repuesto de cada uno (la correa que faltaba ya se pidió el lunes; "Comprado de apuro este mes: $ 0");
8:20, **"¿Ya? ¡Veinte minutos!"** / **"Veinte."** / **"¡Qué surtido tenés, Óscar!"** / **"Y con algo adentro."**; Maxi tira la
última caja vacía y Óscar gira la tablet: **"Ahora se ve lo que hay."** Cierre: Óscar a cámara, **"Comentá REPUESTO…"**.

- **Producto: sistema de stock de repuestos a medida.** Cada repuesto con su cantidad y su mínimo; el que se usa en una
  orden de trabajo se descuenta solo; al llegar al mínimo, aviso con el pedido al proveedor ya armado (cantidad y precio)
  y un botón para mandarlo; al agendar un turno, el repuesto queda apartado para ese auto o el sistema avisa que falta y
  se pide antes de levantar el auto; panel de turnos de mañana con sus repuestos y panel de stock. Se ve en la parte 2, se
  nombra en el cartel ("Un sistema"), en la línea chica final y en `descripcion.txt`. **No es agente de IA:** nadie lo
  llama así, no conversa con nadie.
- **Estructura:** parte 1 19,6 s + cartel 2,2 s + parte 2 20,4 s + cierre 3,0 s = **~45,2 s**; solución + cierre 23,4 s
  (52 %). **Si las tomas estiran:** recortar primero el montaje P4 (mínimo 2,8 s: la moto, el reloj y la bocina) y la
  línea de Óscar en Q4 ("Veinte.", puede ir en burbuja muda); si la parte 1 pasa de 20,5 s, sale "Maxi. La moto." (queda
  el gesto del casco). **Nunca tocar:** la pausa antes de "De cajas." (mín. 0,6 s), la de después (mín. 0,4 s), ni el gesto
  completo de Óscar poniendo la caja en el estante antes de "Que se vea que hay".
- **Ninguna escena fija de más de 3 s:** dentro de cada beat hay un corte o un cambio fuerte (columna Cámara).
- **Nadie queda mal parado:** Walter es de buena fe (el Walter de la serie, el que mira el estante y ve surtido); Maxi hace
  lo que le dicen y resuelve; Óscar es el dueño que dice lo que todos piensan, y la caja vacía en el estante es un hábito
  de todos los talleres, no un defecto suyo. La casa de repuestos no se nombra ni se muestra por dentro (se ve solo la
  bolsita) y no queda como la mala: cobra el precio del mostrador.
- **Sin marcas:** ni de autos (el hatchback blanco genérico de la serie, el sedán genérico), ni de repuestos (cajas crema
  lisas con etiqueta de texto: "FILTRO DE ACEITE", "PASTILLAS", "CORREA", "FILTRO DE AIRE"; el filtro es un cilindro
  navy liso, sin logo), ni de la moto, ni de la casa de repuestos, ni de chat. "El de siempre" nunca lleva modelo de auto.

## Voces (Gemini TTS; tomas por archivo en `partes/`, como taller-garantia)
Óscar Charon · Walter Umbriel · Maxi Puck · cartel: reusar `reels/ya-lo-cargo/assets/voice/narrador.wav` ("Un sistema
más tarde.", Rasalgethi).
- 01 walter "Son veinte minutos, ¿no?" (tranquilo, sentado, de buena fe; se reusa en Q1)
- 02 oscar "Veinte. Maxi, alcanzame un filtro." (seguro, de oficio, debajo del auto; se reusa en Q1)
- 03 maxi "Jefe… está vacía." (desconcertado, la caja en la mano, una pausita después de "Jefe")
- 04 oscar "Imposible. De esos siempre hay." (convencido, la frase hecha del dueño)
- 05 oscar "Maxi. La moto." (seco, sin levantar la voz, resignado)
- 06 walter "Óscar, ¿ya van los veinte?" (inocente, mirando el reloj, sin queja)
- 07 walter "¡Qué surtido tenés, Óscar!" (admirado de verdad, despidiéndose; se reusa en Q4)
- 08 oscar "De cajas." (primer plano, seco, plano, remate; lento)
- 09 oscar "Dejala. Que se vea que hay." (práctico, convencido, como quien explica un método)
- 10 maxi "Jefe… está llena." (sorprendido para bien, el mismo ritmo que 03)
- 11 oscar "De esos siempre hay." (tranquilo, con media sonrisa: ahora es verdad; toma nueva, no recorte de 04)
- 12 maxi "Jefe, quedan tres." (dato, mirando la tablet)
- 13 oscar "Ya está pedido." (liviano, sin darle importancia)
- 14 walter "¿Ya? ¡Veinte minutos!" (sorprendido y contento)
- 15 oscar "Veinte." (canchero, mínimo)
- 16 oscar "Y con algo adentro." (media sonrisa, remate cálido)
- 17 oscar "Ahora se ve lo que hay." (satisfecho, mostrando la tablet)
- 18 oscar "Comentá REPUESTO y te mando cómo funciona para tu taller." (a cámara, de dueño a dueño; co-men-TÁ;
  "repuesto" un poco marcado)
Ojo de oído: "alcanzame" con voseo (al-can-ZÁ-me), "dejala" (DE-ja-la), "surtido" claro (que no salga "su tirito").

## Personajes (ELENCO de `reels/taller-garantia/assets/personajes.js`, sin cambios)
- **Óscar = `ELENCO.oscar`** (`poseOscar`). P1 debajo del auto con el filtro viejo en la mano (brazo arriba, sin que la
  mano atraviese el cárter); P2 asoma la cabeza por el costado del auto (no por adentro de la carrocería); P3 mira el balde;
  P5 primer plano quieto en el remate; P6 camina al estante y pone la caja con las dos manos. Parte 2: tranquilo, el trapo
  en el hombro, media sonrisa.
- **Walter = `ELENCO.walter`** (`poseWalter`). Sentado en una silla de plástico (NUEVA, ver objetos) con la llave y el
  celular; P4 con el mate terminado (reusar el mate de la serie si existe en el módulo; si no, el celular solo); P5 de pie,
  admirando la pared (mira arriba, mano abierta hacia el estante). Nunca enojado.
- **Maxi = `ELENCO.maxi`** (`poseMaxi`). P2 en la estantería (la caja que sube de golpe: el brazo "espera" peso y no lo
  hay); P3-P4 con el **casco** (NUEVO) y en la moto; P5 entra con el casco puesto y la bolsita; Q1 con la caja que pesa
  (la mano baja); Q2 con la tablet de mano; Q5 aplasta la caja vacía.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-3,6 | General 3/4 bajo, desde el piso, con el auto arriba llenando la mitad de arriba del cuadro y el estante atrás; push-in corto a Óscar debajo. Cuadro 0 ya con todo en escena y el hilo de aceite cayendo. | Set de taller-garantia (`ponerElevador` con el auto ARRIBA, banco, cubiertas, portón). `crearAuto` blanco SBC 4127 en el elevador levantado. **NUEVOS:** estantería de repuestos, balde con aceite, hilo de aceite, filtro viejo, silla de plástico (ver abajo). | "TALLERES MECÁNICOS" 130 px, chip "Martes, 8:00.". Burbujas de Walter y Óscar. |
| **P2** 3,6-7,4 | Plano medio de Maxi en la estantería (la pared de cajas ≥ 60 % del cuadro); la caja sube de golpe; contraplano corto de Óscar asomando por debajo del auto; vuelta a Maxi golpeando las cajas en fila (paneo lateral). | Estantería con ~46 cajas crema; la caja protagonista "FILTRO DE ACEITE" con la tapa que se abre y queda dada vuelta (adentro: cartón navy oscuro, vacío). | Burbujas. Rótulo rojo apagado con guía (1,3 s): "46 cajas en el estante · cuántas con algo adentro: nadie sabe". Onomatopeya chica "toc" ×3 opcional (≥ 48 px). |
| **P3** 7,4-9,6 | Inserto picado del balde (≥ 50 %): el aceite negro brillante, el hilo que termina de caer del cárter; corte a Maxi descolgando el casco. | Balde, aceite, cárter con el tapón afuera; casco en un gancho de la pared. | Rótulo rojo apagado: "El aceite ya está afuera. El auto no baja." Burbuja de Óscar. |
| **P4** 9,6-13,6 | Montaje de 3 tomas: (a) la moto sale por el portón, cámara desde adentro con el auto arriba en primer plano; (b) el reloj de pared, push-in, agujas que giran 8:20 → 9:30; (c) Walter en la silla mirando el reloj, y el sedán en el portón que toca bocina. | **NUEVOS:** moto (de `reels/caso-pedidosya`, sin caja de reparto, navy), reloj de pared, sedán del turno (variante de `crearAuto`, otro color de la paleta: crema o navy claro, otra matrícula). | Chips "8:20." → "9:30.". Contador con guía al elevador: "Elevador parado: 0:00 → 1:30" (rojo apagado, sube en vivo). Rótulo "Turno de las 9:30 → 10:00 · y se corre todo el día" con guía al sedán. Burbuja de Walter. |
| **P5** 13,6-16,6 | Maxi entra por el portón con la bolsita (plano general); inserto de la bolsita con el filtro nuevo; Walter de pie con la llave mirando la pared (dos tiros); tras la pausa, primer plano de Óscar con la pared de cajas desenfocada detrás. | Bolsita de nylon translúcida con el filtro nuevo (cilindro navy liso, base con rosca); el auto ya ABAJO. | Chip "9:50." → "9:55.". Rótulo con guía a la bolsita (1,3 s): "Filtro de apuro: $ 690 · al proveedor: $ 420". Burbujas; nada más en cuadro durante "De cajas.". |
| **P6** 16,6-19,6 | Plano medio: Maxi camina al tacho con la caja; Óscar entra en cuadro, se la saca y la pone en el hueco del estante (la cámara lo sigue, termina con la caja al centro y la etiqueta legible); corte a Maxi mirando. | Tacho de basura (NUEVO, cilindro navy con bolsa crema), la caja vacía, el hueco en el estante. | Burbuja de Óscar. Etiqueta de la caja legible: "FILTRO DE ACEITE". Stinger. |
| **Cartel** 19,6-21,8 | - | - | Time card verde con manchas y burbujas: "Un sistema" / "más tarde…". Copiar el de taller-garantia. |
| **Q1** 21,8-27,0 | El encuadre del cuadro 0 (callback visible); corte al plano de P2: la caja baja la mano de Maxi; zambullida a la tablet del atril. | Lo mismo de P1. Caja con **etiqueta blanca "Reservado · SBC 4127 · Walter"** y el filtro asomando por la tapa. Tablet del atril (`tabletBanco` de la serie). | **Orden del turno** (canvas): "Turno · martes 8:00 · SBC 4127 · Walter · Cambio de aceite y filtro" · "Filtro de aceite: reservado ✓ (desde el lunes 18:10)". Rótulo "Al agendar el turno, el repuesto queda apartado". Burbujas. |
| **Q2** 27,0-31,4 | Tablet en mano de Maxi ≥ 70 % del cuadro; corte a la mano de Óscar que toca "Enviar"; vuelta a los dos. | Tablet de mano (`tabletO`). | **Stock:** "Filtro de aceite · en estante: 4 → 3 · mínimo: 3" → aviso ámbar apagado "Llegó al mínimo" → "Pedido al proveedor · Filtro de aceite × 10 · $ 420 c/u · $ 4.200 · [Enviar]" → "Enviado ✓ · llega el jueves 17/12". Rótulo "Se descuenta solo y el pedido ya está armado". Burbujas. |
| **Q3** 31,4-35,0 | Push-in a la tablet del atril (≥ 70 %); travelling corto al gancho con el casco colgado y, por el portón, la moto quieta en la vereda. | `tabletBanco`, casco en el gancho, moto estacionada. | **Panel "Turnos de mañana · repuestos":** "8:00 · SAF 2290 · Pastillas de freno ✓ en estante" · "9:30 · SDA 6182 · Correa de distribución: no había → pedida el lunes ✓ · llega mañana 7:30" · "11:00 · SBA 5518 · Filtro de aire ✓ en estante" · contador verde "Comprado de apuro este mes: $ 0". Rótulo "Antes de levantar el auto, ya sabés si está". |
| **Q4** 35,0-39,8 | El encuadre de P5: Walter recibe la llave (dos tiros); corte al MISMO primer plano de Óscar de "De cajas.". | Auto abajo; el portón libre, sin sedán. | Chip "8:20.". Burbujas; "Y con algo adentro." en el mismo lugar y tamaño que "De cajas.". |
| **Q5** 39,8-42,2 | Plano medio: Maxi aplasta la caja vacía y la tira al tacho; Óscar gira la tablet a cámara (≥ 60 %). | Caja que se aplana (escala en un eje), tacho, tablet. | **Panel "Repuestos":** "46 repuestos · bajo el mínimo: 0 · pedidos en camino: 2 ✓". Burbuja de Óscar. |
| **Cierre** 42,2-45,2 | Óscar a cámara, plano medio, apoyado en el banco, la estantería atrás. | Estantería, tablet en el atril. | Tarjeta "Comentá" / "REPUESTO" (recuadro verde) / "y te mando cómo funciona para tu taller" desde "Comentá" · línea chica "El stock de repuestos de tu taller, al día y con el pedido armado · scalerics.com" (scalerics.com en verde). |

## Objetos nuevos (específicos, que no se confundan con otra cosa)
- **Estantería de repuestos:** estante metálico navy de 4-5 niveles (parantes perforados, como los de taller), a lo ancho
  de la pared, con **~46 cajas crema** de tamaños parecidos (cubos y prismas, RoundedBox), cada una con una etiqueta blanca
  con texto en mono ("FILTRO DE ACEITE", "PASTILLAS", "CORREA", "FILTRO DE AIRE", "BUJÍAS", "LAMPARITAS"…; ≥ 40 px en los
  planos cortos). Llena, ordenada, se ve "surtida" (es el chiste de Walter). Semilla fija para la variación de tamaños. En
  P6 tiene un hueco que la caja vuelve a llenar. Puede partir de `crearRack` de `reels/dist-vencido` achicado.
- **Caja "FILTRO DE ACEITE":** la protagonista, un poco más grande que las otras, tapa con bisagra que se abre; adentro,
  cartón navy oscuro y vacío. En Q1, la misma caja llena (el filtro navy asoma) con la etiqueta "Reservado". En Q5, una
  caja vacía que se aplasta.
- **Filtro de aceite:** cilindro corto navy liso (sin logo) con la base metálica con rosca y la junta de goma negra. El
  viejo, sucio (manchas oscuras). Pregunta de control: ¿se confunde con una lata? No si se ve la base con la rosca y la
  junta; el rótulo "Filtro de apuro" y la etiqueta de la caja lo fijan.
- **Balde con aceite:** balde navy claro de plástico con el aceite negro brillante (material con poco roughness) y el
  hilo de aceite (tubo fino que se acorta) desde el cárter.
- **Casco:** casco abierto navy con visera crema, en un gancho de la pared y en la cabeza de Maxi (que no atraviese el pelo).
- **Moto:** la de `reels/caso-pedidosya` sin la caja de reparto, navy con detalles crema, sin marca.
- **Reloj de pared:** redondo crema con borde navy, números grandes, agujas navy que giran según t.
- **Sedán del turno de las 9:30:** variante de `crearAuto` (sedán) en navy claro o crema, matrícula SCD 7315.
- **Silla de plástico** (crema) para Walter, **tacho** (cilindro navy con bolsa crema), **bolsita de nylon** translúcida.
- Se reutiliza sin tocar: taller, elevador (arriba en P1-P4 y Q1-Q3, abajo desde P5 y Q4), banco, cubiertas, tablets,
  celular, `crearGlobo`, `crearRotulo`, `crearGuia`, `crearTarjeta`, luces, cartel. No hacen falta: el alternador, la lata
  de boletas, la montaña de boletas, los tres autos blancos de la vereda: sacarlos de la escena para que no asomen.

## Interfaz: reglas y números coherentes
- Pantallas canvas en Lexend, textos ≥ 36 px en el cuadro final; matrículas y códigos en mono. Rojo apagado `#c7655b`
  SOLO para el problema ("El aceite ya está afuera…", "Elevador parado", "$ 690", "Turno de las 9:30 → 10:00", "nadie sabe");
  ámbar apagado solo para "Llegó al mínimo" (aviso, no problema); verde `#5ce611` para lo resuelto (✓, "reservado",
  "Enviado", "$ 0", REPUESTO). Cada rótulo ≥ 1,2 s, uno por vez, sin pisar burbujas ni caras.
- Números (todos del caso, ver `fuentes.md`): 46 cajas/repuestos · promesa 20 minutos · moto 8:20, vuelve 9:50, Walter se
  va 9:55 · elevador parado 1 h 30 · turno de las 9:30 → 10:00 (y se corre todo el día) · filtro de apuro $ 690 · al proveedor $ 420 · en la parte 2:
  orden 1.530, reservado el lunes 14/12 18:10, stock 4 → 3 con mínimo 3, pedido 10 × $ 420 = $ 4.200, llega jueves 17/12,
  Walter se va 8:20, "Comprado de apuro este mes: $ 0", "pedidos en camino: 2" (los filtros y la correa).
- Matrículas: SBC 4127 (Walter, la de la serie), SAF 2290 y SCD 7315 (las del panel de taller-garantia), SBA 5518
  (nueva). Formato uruguayo genérico, sin escudo.

## SFX (de `reels/taller-garantia/assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente: `calle-tramo` bajo en todo el taller; goteo de aceite chico en P1 y Q1 (si no hay uno CC0 en el repo, buscar
  uno real CC0 y anotarlo en `fuentes.md`; nunca sintetizado).
- P1: `pop` (título y burbujas). P2: `k-cloth_1` (la caja que sube de golpe), `papel`/cartón (la tapa), toc ×3 (cartón
  hueco: golpe de nudillos real CC0 o `k-tick-1` grave recortado), `glitch-1` suave con el rótulo rojo.
- P3: `k-metal-click` (el casco del gancho). P4: arranque y alejamiento de una moto real CC0 (anotar), `whoosh-short`
  por toma, tic-tac del reloj (`k-tick-1`), bocina corta real CC0 (anotar), `auto-pasa` en la vereda.
- P5: `bsb-cinta`/nylon (la bolsita), `llaves`; la música baja 0,5 s antes de "De cajas."; nada encima del remate.
- P6: cartón que se apoya en el estante (`k-cloth_1` o `papel`), `stinger`.
- Cartel: `whoosh` + `pop` por palabra.
- Q1: `k-chapa-pesada` suave o golpe sordo (la caja que pesa), `cero` en "reservado ✓". Q2: `k-tick-1` en el 4 → 3,
  `notification` en "Llegó al mínimo", `click-soft` en "Enviar", `cero` en "Enviado ✓". Q3: `whoosh-short`, `cero` en
  "$ 0". Q4: `llaves`. Q5: cartón aplastado (`papel`), tapa del tacho (`k-metal-click`), `pop`. Cierre: `pop` (tarjeta).
- Música: `bgm/pizzicato` como la serie, cortada seca en el stinger; `pizzicato-lleno` en la parte 2.

## Paleta y set (para "Hechos")
Fondo del set de taller-garantia (navy y crema, portón a la vereda) con una **pared de estantería de repuestos crema
llena de cajas** como fondo dominante en casi todos los planos (en vez de los autos blancos de la vereda) y el auto
ARRIBA del elevador. Anotar en "Hechos": "taller con el auto en el elevador levantado, balde de aceite, estantería de
cajas crema, moto y casco de Maxi, reloj de pared; interfaz recreada (orden con repuesto reservado, stock con mínimo y
pedido al proveedor, panel de turnos de mañana con repuestos, panel de stock); cartel verde".

## Portada (propuesta)
Cuadro de **P2** con fondo limpio (sin burbujas, título ni rótulos): el auto arriba del elevador ocupando la mitad de
arriba, Maxi adelante con la caja "FILTRO DE ACEITE" dada vuelta, Walter en la silla con la llave y la pared de cajas
atrás. `chica` "Martes, 8:00." · `grande` "¿Veinte minutos?" · `sello` "TALLERES". Cámara propia (CAM_PORTADA) como en
taller-garantia. Alternativa: el primer plano de Óscar de "De cajas." con la pared atrás y `grande` "De cajas.".

## Riesgos para el constructor
- El auto arriba del elevador: que los brazos del elevador toquen los puntos de apoyo y el auto no flote; Óscar debajo sin
  que la cabeza atraviese el auto (P2: asoma por el costado).
- La caja vacía tiene que leerse vacía en un celular: tapa abierta hacia cámara, interior oscuro, y el gesto del brazo que
  sube de más. La caja de Q1 tiene que leerse llena (el filtro asomando) y la mano que baja.
- La caja de P6 vuelve al MISMO hueco y con la etiqueta para afuera: es el chiste; legible ≥ 0,8 s.
- Continuidad: auto arriba P1-P4 y Q1-Q3, abajo P5-P6 y Q4-cierre; balde con aceite donde corresponda; casco en el
  gancho (P1-P2, Q todo) o en Maxi (P3-P5); en Q5 queda una sola caja vacía (la que se aplasta) y ninguna en el estante.
- "De cajas." y "Y con algo adentro." en el mismo lugar y tamaño de burbuja, mismo encuadre (que se lea la vuelta).
- Las cifras tienen que ser idénticas en rótulos, pantallas y `descripcion.txt`.
