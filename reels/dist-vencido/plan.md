# dist-vencido · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~43 s

**De qué trata.** Noviembre, el depósito de la Distribuidora Rubén. En la FILA 3 · MAYONESA (estiba a piso, cuatro
pallets de fondo contra la pared), Nico saca con la zorra el pallet de adelante y atrás aparece otro igual, gris de polvo
y con telaraña: **"Jefe, atrás de la mayonesa hay más mayonesa."** / Rubén, con el mate, sin mirar: **"Mejor. Más
stock."** Nico limpia la etiqueta: **"Venció en octubre."** ("LOTE 0712 · ENTRÓ: 12 JUL · VENCE: 12 OCT", sello VENCIDO).
Travelling por la fila como capas de una excavación: "ENTRÓ: NOV", "ENTRÓ: OCT", "ENTRÓ: SEP" y, al fondo, "ENTRÓ: JUL":
lo nuevo entró siempre adelante y salió primero. **60 cajas · $ 96.000 a la basura.** Nico, con buena voluntad: **"¿La
ponemos en oferta?"** Pausa. **"La oferta era en septiembre, Nico."** Remate del remate: Nico se asoma atrás del pallet:
**"Jefe… atrás hay otro."** (galletitas de agua, "VENCE: 20 AGO" (lote 0120, entró el 20 ENE, con el sello VENCIDO), doble telaraña) y Rubén, yéndose de espaldas: **"No
mires."** Cartel **"Un sistema más tarde…"**. Parte 2: 12 de julio, el mismo pallet entra y se carga en la tablet con su
vencimiento; agosto, el mismo "atrás de la mayonesa hay más mayonesa" (el mismo audio) / **"Ya sé. Es la que sale
primero."** y el armado del pedido manda a sacar del lote del fondo; 12 de septiembre, el aviso "Vence en 30 días · quedan
18 cajas · Promo lista"; "¿La ponemos en oferta?" (el mismo audio) / **"Ya salió. En septiembre."**; a Graciela le llega
la promo: **"¿Veinte por ciento? Mandame diez."** y el lote baja 18 → 8 → 0; octubre, el panel "Vence este mes" con
"Vencido en depósito: 0"; "Jefe… atrás hay otro." (el mismo audio) / **"Mirá tranquilo."** (galletitas con etiqueta
verde, vencen en mayo). Cierre: Rubén a cámara: **"Comentá VENCE y te mando cómo funciona para tu distribuidora."**

- **Producto: sistema de stock a medida con lotes y vencimientos.** (1) Cada entrada de mercadería se carga con su lote y
  su **fecha de vencimiento**; (2) el **armado de pedidos indica de qué lote sacar** ("primero vence, primero sale"), esté
  donde esté el pallet; (3) **30 días antes** de que venza un lote, le avisa al dueño con **la promo lista para mandar a
  los clientes** (la manda él, con un toque); (4) panel **"Vence este mes"**. **No es agente de IA:** no se lo llama así
  en ningún lado. Se nombra en el cartel ("Un sistema más tarde…"), en la línea chica final ("Stock con lotes y
  vencimientos · scalerics.com") y en `descripcion.txt`. El cartel nunca dice "Scalerics".
  - Lo que NO se promete (cuidarlo en pantalla): no hay escaneo de códigos ni lectura automática de la fecha (se carga a
    mano en la tablet: `dice-cuarenta` ya mostró escaneo, acá no hace falta); la promo NO sale sola (Rubén toca "Enviar");
    Graciela contesta por el chat con texto ("Mandame 10"), sin botón de compra; el sistema no reubica pallets, dice de
    cuál sacar.
- **Sin marcas:** mayonesa genérica (caja kraft con etiqueta crema y franja navy "MAYONESA · 12 × 500 g" y un pote crema
  de tapa verde de marca dibujado; nada de azul con amarillo ni de rojo con amarillo), "GALLETITAS DE AGUA" y "DULCE DE LECHE
  1 kg" (ronda 1: reemplaza a las arvejas en lata, que no vencen a los 3 meses) igual de genéricas; chat genérico (sin el verde ni el logo de WhatsApp); tablet, celulares y monitor sin logo;
  "Distribuidora Rubén", "Rotisería Graciela" y "Súper Héctor" inventados.
- **Sin datos de afuera:** todo es del caso. 60 cajas × $ 1.600 = **$ 96.000**; entró el 12 JUL y venció el 12 OCT; en la
  parte 2, de las 60 salieron 42 a precio de lista y a 30 días quedaban **18**; promo **20 %** → **$ 1.280** la caja
  (18 × 1.280 = $ 23.040, no hace falta mostrarlo); se manda a **35 clientes**; Graciela pide **10** (18 → 8 → 0). Nada
  de "las distribuidoras pierden X %". **No hace falta `fuentes.md`** (salvo para anotar un SFX CC0 nuevo, si se baja uno).
- **Estructura (estimada con 0,37 s por palabra + 0,3 s entre parlamentos; la fija el constructor con las tomas):**
  parte 1 **~17,4 s** + cartel **2,2 s** + parte 2 **~19,8 s** + cierre **3,5 s** = **~42,9 s**. Solución + cierre =
  23,3 s (54 %). **13 tomas (12 nuevas + el narrador reusado), 16 parlamentos sonando (3 repetidos), 78 palabras
  sonando (62 en tomas nuevas).** Si las tomas alargan: primero se recorta P3 (el travelling, mínimo 2,0 s), después Q1
  (mínimo 2,2 s) y la pausa de P4 (mínimo 0,45 s); si aun así pasa de 45 s, se saca "Venció en octubre." como voz (queda
  en la etiqueta y en la burbuja de Nico sin audio). Nunca se recorta Q2-Q5. Proyecto 3D con gen.mjs (T1/T2) y
  `armar.mjs unir`, copiando `reels/dist-camion` (mismo depósito, elenco y helpers).
- **Nadie queda mal parado:** Rubén no es descuidado: estibar lo nuevo adelante es lo que hace todo depósito sin
  sistema, y "más stock" es buena noticia hasta que se mira la fecha. Nico encuentra el problema y propone lo correcto,
  dos meses tarde. Graciela gana (20 % en algo que gasta en una semana). El chiste es contra el fondo de la fila.

## Voces (Gemini; sin Orus)
| # | quién | voz | línea | tono |
|---|---|---|---|---|
| 01 | Nico | **Fenrir** | Jefe, atrás de la mayonesa hay más mayonesa. | curiosidad medio divertida, sin alarma, de corrido. **El mismo audio en P1 y Q2.** |
| 02 | Rubén | **Algenib** | Mejor. Más stock. | grave, cansado, contento y corto, sin mirar |
| 03 | Nico | Fenrir | Venció en octubre. | bajando la voz, plano, mala noticia sin querer |
| 04 | Nico | Fenrir | ¿La ponemos en oferta? | buena voluntad, optimista, cero ironía. **El mismo audio en P4 y Q3.** |
| 05 | Rubén | Algenib | La oferta era en septiembre, Nico. | PLANO, seco, después de ~0,6 s de pausa y con la cama baja; ni reto ni queja. Si suena a reto, regenerar. |
| 06 | Nico | Fenrir | Jefe… atrás hay otro. | con miedo de decirlo, casi en secreto. **El mismo audio en P5 y Q5.** |
| 07 | Rubén | Algenib | No mires. | de espaldas, bajo, cortante y resignado |
| 08 | Narrador | **Rasalgethi** | Un sistema más tarde. | **reusar `reels/ya-lo-cargo/assets/voice/narrador.wav`** (el mismo texto; también está en `reels/dist-comisiones/assets/voice/narrador.wav`); la línea queda en `lineas.tsv` solo por si hay que regenerarla; atempo 1,1 si pasa de 2,4 s |
| 09 | Rubén | Algenib | Ya sé. Es la que sale primero. | tranquilo, seguro, como algo obvio |
| 10 | Rubén | Algenib | Ya salió. En septiembre. | satisfecho y seco; "septiembre" apenas marcado (callback de 05) |
| 11 | Graciela | **Gacrux** | ¿Veinte por ciento? Mandame diez. | sorprendida y contenta, rápida para el negocio |
| 12 | Rubén | Algenib | Mirá tranquilo. | relajado, cómplice, media sonrisa (callback de 07) |
| 13 | Rubén | Algenib | Comentá VENCE y te mando cómo funciona para tu distribuidora. | a cámara, cálido, de dueño a dueño; "vence" un poco marcado |

- Callbacks con el MISMO audio: `01-nico` (P1 y Q2), `04-nico` (P4 y Q3), `06-nico` (P5 y Q5). Las respuestas de Rubén
  cambian y van en el mismo lugar y tamaño de burbuja que la de la parte 1.
- "septiembre": si Gemini lo dice raro, probar "setiembre" en el .txt de voz (así se dice acá); en pantalla, la burbuja
  dice lo mismo que se oye. En las etiquetas, "SEP" (ronda 1: igual que el audio y el chip). "VENCE" se dice normal; en pantalla, en mayúsculas en el recuadro verde.
- `partes/lineas.tsv` tiene 3 columnas (id, voz, tono), como el modelo: `reintentar.sh` lee `id voz tono` y el texto sale
  de `partes/<id>.txt` (una línea por archivo, el texto de la tabla de arriba). Los .txt los crea el constructor.
- Burbujas sin voz: las etiquetas de los pallets, los chips de mes, el sello VENCIDO, "Mandame 10" en el chat, las
  pantallas, los rótulos.

## Personajes (`assets/personajes.js` de `reels/dist-camion`, sin cambios)
- **Rubén = `ELENCO.ruben`** (NO `almacenero`): camisa navy arremangada, bigote, panza, el mate (`crearMate`) siempre en la
  mano. P1 contento sin mirar (`sonrisa`); P3 el mate a medio camino (`sorpresa` chica); P4 cara quieta, ojos
  entrecerrados (`resignado`) para el remate; P5 de espaldas, yéndose por el pasillo (que no se le vea la cara: el chiste
  es que no mira). Parte 2 relajado, media sonrisa; Q5 sentado en la oficina, no se levanta. `poseRuben`,
  `bigoteSegunCamara` y `herradura` de dist-camion.
- **Nico = `ELENCO.empleado`** (`poseNico`): P1 con las manos en el timón de la zorra; P2 limpia la etiqueta con la manga
  (la mano va a la etiqueta, no a la cara); P4 una mano sobre una caja, `esperanza`; P5 asomado por el costado del pallet,
  `sorpresa`; Q1 con la tablet; Q5 festeja con el puño (el personaje no tiene pulgar).
- **Graciela = `ELENCO.clienta`** con el delantal crema (`poseGraciela`), en su rotisería con el spiedo (el set de
  dist-camion P1). Una sola línea, Q4.
- **Darío, el operario** (sin voz): el de `reels/dice-cuarenta/assets/tres.js` (`operario` con gorra navy de visera verde,
  `poseOperario`); en Q2 trae el pallet del fondo al frente con la zorra. Si complica, lo hace Nico. **(En el reel no está: lo hace Nico.)**
- Héctor: solo el nombre "Súper Héctor" en el armado de Q2. Sin el Ruso, sin Marta, sin Sofi.

## Qué se reusa de `reels/dist-camion/assets/tres.js` (copiar el archivo y podar) y qué es nuevo
**Se reusa tal cual:**
- Depósito y carga: `crearPallet()`, `cargaPallet(g, tipo)`, `cargarCapas()`, `crearCajaAceite()`, `crearBolsaHarina()`,
  `crearPackAgua()` (relleno de los racks del fondo), `crearRack(largo, bahias)`, `crearZorra()`, `fusionar()`,
  `crearCamion()` + `ponerPuertas()` (el camión en el muelle, de fondo en Q1), `ponerLuces()`.
- Pantallas: `crearCel()` y la forma de `dibujarCelR` (celular de Rubén), `dibujarCelG` + `chatDist()` + `avatar()` (el
  chat de "Distribuidora Rubén" en el celular de Graciela), `dibujarMon` (monitor de la oficina), `camPantalla()` /
  `enPantalla()` / `enPantallaCam()` para los insertos, `crearManoInserto()` (el dedo que toca "Enviar"),
  `crearTablet()` y `crearCelular()` de `personajes.js`.
- Capa de diálogo y rótulos: `crearGlobo()`, `ponerGlobo()`, `globo2()`, `hablar()`, `crearRotulo()`, `crearGuia()`,
  `ponerGuia()`, `crearTarjeta()` + `textoSel()` (la tarjeta de cierre con la palabra en el recuadro verde).
- Cámara y poses: `catmull()`, `ponerCam()`, `planoEn()`, `aCuerpo()`, `celEnMano()`, `poseRuben`, `poseNico`,
  `poseGraciela`, `renderAt`.
- De `personajes.js`: `crearTelarana(r, grosor, seed)` (dos, con semillas distintas; más grandes que el default: r ≥ 0,45
  para que se lean), `crearMate()`, `crearTermo()`.
- De `reels/dist-comisiones/assets/tres.js`: `frenteCaja()` / `crearCajaPila()` (cajas con etiqueta al frente) y
  `luzModo()` si hace falta cambiar la luz entre partes. De `reels/dice-cuarenta`: `poseOperario` y el operario.
- Sets que ya existen: el depósito con racks y muelle, la oficina vidriada de Rubén (Q5), la rotisería de Graciela (Q4).

**Objetos y sets nuevos:**
1. **La FILA 3 · MAYONESA (estiba a piso):** rincón del depósito contra la pared crema, marcado en el piso con líneas
   verdes apagadas y el cartel colgante "FILA 3 · MAYONESA" (navy, Lexend 800). Cuatro pallets en fila hacia la pared,
   cada uno 5 capas × 12 cajas = 60 cajas kraft con film. Que se lea "fila en profundidad", no rack: en `dice-cuarenta`
   era un rack de aceite con un 40 colgado; acá es piso, pared y fondo.
2. **La caja de mayonesa:** kraft con etiqueta crema al frente, franja navy, "MAYONESA · 12 × 500 g" y el pote crema con
   tapa verde dibujado (canvas; texto ≥ 36 px en los planos donde se lee).
3. **Las etiquetas de pallet (protagonistas):** hoja crema A4 dentro del film, a la altura de los ojos: "MAYONESA 12 ×
   500 g · LOTE 0712 · ENTRÓ: 12 JUL · VENCE: 12 OCT". Tres estados: gris con polvo (P1), "12 OCT" en rojo apagado + sello
   "VENCIDO" (P2-P5), verde con ✓ (parte 2). Las de adelante: "ENTRÓ: NOV / OCT / SEP". En el push-in de P2 la etiqueta
   llena ≥ 60 % del ancho.
4. **El pallet vencido:** el mismo pallet con capa de polvo (material más gris y mate, sin brillo en el film), la
   telaraña grande de la esquina de arriba a la pared y una chica entre dos cajas. Sin motas sueltas en el aire.
5. **El pallet de galletitas del fondo (P5/Q5):** cajas más chatas, crema, "GALLETITAS DE AGUA"; en P5 todavía más gris,
   doble telaraña, etiqueta "VENCE: 20 AGO" (lote 0120, entró el 20 ENE, con el sello VENCIDO) en rojo apagado; en Q5 limpio, etiqueta verde "VENCE: 14 MAY · Falta: 7
   meses ✓". Entra grande en el contraplano (cámara por encima del pallet de mayonesa).
6. **El sello "VENCIDO"** (rojo apagado, rotado 8°, cae con golpe sobre la etiqueta).
7. **Contador del lote (Q4):** placa 3D o chip grande "18 → 8 → 0 · Salió todo ✓" sobre el lugar del pallet, que queda
   vacío y barrido (las líneas verdes del piso a la vista).

## Escenarios y planos
| Plano | Escenario | Protagonista en cuadro (grande) |
|---|---|---|
| P1 / Q2 | Pasillo del depósito, la fila 3 de costado en 3/4; el mismo encuadre las dos veces | el pallet nuevo saliendo en la zorra y el del fondo en el hueco; Rubén y Nico de cuerpo entero en la mitad de arriba |
| P2 | Push-in a la etiqueta del pallet del fondo | la etiqueta (≥ 60 %), la manga de Nico, el sello |
| P3 | Travelling lateral por la fila (cámara continua, Catmull-Rom), de adelante al fondo | cada pallet llena el ancho al pasar; la telaraña al llegar |
| P4 / Q3 | Rubén y Nico frente al pallet del fondo; primer plano de Rubén para el remate (P4) | P4: el pallet con telaraña entre los dos · Q3: el celular de Rubén a pantalla |
| P5 / Q5b | Contraplano por encima del pallet, hacia la pared | el pallet de galletitas; en P5, Rubén chico de espaldas al fondo del pasillo |
| Q1 | El muelle, el camión de fondo con las puertas abiertas | el pallet nuevo y la tablet (inserto ≥ 60 %) |
| Q4 | Rotisería de Graciela | su celular a pantalla; corte al lugar vacío de la fila con el contador |
| Q5a | Oficina vidriada | el monitor girado a cámara con el panel (≥ 70 %) |
| Cierre | Pasillo, la fila 3 ordenada con etiquetas verdes atrás | Rubén a cámara con el mate; tarjeta VENCE |

- Cuadro 0: nada en negro; el pallet de adelante ya está a medio salir y el del fondo ya se ve. "DISTRIBUIDORAS" arriba,
  dentro del 80 % seguro, sin pisar cabezas.
- En las transiciones (P2→P3, P5→cartel, Q4→Q5) siempre hay un pallet, una etiqueta o una pantalla grande en cuadro.

## Interfaz recreada (pantallas canvas, Lexend, textos ≥ 36 px en el cuadro final)
1. **Entrada de mercadería (tablet, Q1):** título "Entrada de mercadería" · "Producto: Mayonesa 12 × 500 g" · "Cantidad:
   60 cajas" · "Lote: 0712" · campo destacado con borde verde **"Vence: 12 OCT"** (se escribe con pop) · botón verde
   "Guardar ✓" → "Guardado ✓ · Fila 3". Rótulo: **"Cada entrada, con su vencimiento"**.
2. **Armado del pedido (celular de Rubén, Q2):** "Armado · Pedido Súper Héctor" · "Mayonesa 12 × 500 g × 6 cajas" ·
   bloque verde **"SACÁ DE: Lote 0712 · Fila 3 · fondo"** · "Vence 12 OCT" · debajo, en gris, "Lote 0815 · vence 15 NOV ·
   después" · pie "Primero vence, primero sale". Rótulo: **"Te dice qué lote sale primero"**.
3. **Aviso de vencimiento (celular de Rubén, Q3):** notificación que entra con vibración: **"Vence en 30 días"** ·
   "Mayonesa 12 × 500 g · Lote 0712 · quedan 18 cajas" · tarjeta "Promo lista: 20 % off · $ 1.280 la caja" · botón verde
   "Enviar a 35 clientes" → "Enviada ✓ · 35 clientes". Rótulo: **"Te avisa 30 días antes, con la promo lista"**.
4. **La promo en el chat (celular de Graciela, Q4):** cabecera "Distribuidora Rubén" (`avatar()` navy) · globo "Promo de
   la semana · Mayonesa 12 × 500 g · **20 % off · $ 1.280 la caja** · Quedan 18 · Vence 12 OCT" · su respuesta, que se
   escribe: "Mandame 10" ✓✓.
5. **Panel "Vence este mes" (monitor, Q5):** título "Vence este mes · Octubre" · fila verde "Mayonesa 12 × 500 g · Lote
   0712 · 12 OCT · 0 cajas · Salió todo ✓" · fila "Dulce de leche 1 kg · Lote 0728 · 30 OCT · 12 cajas · Promo enviada" ·
   total grande en verde **"Vencido en depósito: 0 cajas · $ 0"**. Rótulo: **"Vence este mes: todo a la vista"**.
- Colores: rojo apagado `#c7655b` SOLO para el problema ("12 OCT" vencido, el sello VENCIDO, "60 cajas · $ 96.000 a la
  basura", "VENCE: 20 AGO" (lote 0120, entró el 20 ENE, con el sello VENCIDO)); verde `#5ce611` para lo resuelto (etiquetas, ✓, "SACÁ DE", "Enviar", "Vencido en depósito:
  0", VENCE). Texto navy sobre crema o crema sobre navy; nada blanco sobre claro.
- Burbujas como en dist-camion (crema, borde navy 8 px, sombra dura, Lexend 800 navy ≥ 48 px). "Ya salió. En
  septiembre." en el lugar de "La oferta era en septiembre, Nico."; "Mirá tranquilo." en el de "No mires.".

## Rótulos (caja navy, texto crema, línea guía)
- P3: "Lo nuevo entró adelante · 4 meses" y, al llegar al fondo, "60 cajas · $ 96.000 a la basura" (rojo apagado, guía
  al pallet) · Q1: "Cada entrada, con su vencimiento" · Q2: "Te dice qué lote sale primero" · Q3: "Te avisa 30 días antes,
  con la promo lista" · Q5: "Vence este mes: todo a la vista". Chips de tiempo: "Noviembre." (P1) · "12 de julio." (Q1) ·
  "Agosto." (Q2) · "12 de septiembre." (Q3) · "Octubre." (Q5).

## SFX (uno por acción visible; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
Ruedas de la zorra y el pallet que se apoya (`k-metal-pesado-*`, `madera-golpe`), sorbo de mate (`sorbo`), la manga
sobre el film (`k-cloth_1`), golpe del sello VENCIDO (`k-book_place_*`), whoosh del travelling, pop por burbuja, rótulo y
chip (`pop`), la música que baja en la pausa de P4, pasos de Rubén yéndose y `stinger` en "No mires."; parte 2: tap de la
tablet y ding de "Guardado" (`click-soft`, `notification`), la zorra trayendo el pallet del fondo, vibración del aviso
(`vibra`), tap de "Enviar" y swoosh de enviado (`whoosh-short`), chisporroteo del spiedo de fondo (`chisporroteo`),
notificación en el celular de Graciela, tic del contador 18 → 8 → 0, ding final del panel. Todo está en
`reels/dist-camion/assets/sfx`; si falta uno (un "tac" de sello más seco), CC0 real anotado en `fuentes.md`, nunca
sintetizado.

## Portada (punto 7 de "ANTES QUE TODO"; copiar `portada.json` de `reels/dist-camion` y cambiar `t`, textos y fondo)
- `grande`: **"Venció en octubre."** (3 palabras, la frase que el dueño escucha; entre comillas en la portada) · `chica`:
  **"El pallet del fondo."** · `sello`: **"DISTRIBUIDORAS"** · acento y sello `#5ce611`, fondo `#0b1220`, velo "11,18,32".
  Alternativa si el constructor ve que pica más: `grande` "Atrás hay otro." con la misma `chica`.
- `fondo_limpio`: un cuadro limpio de **P4** (~10 s, LIMPIO=1, sin burbujas, rótulos ni chip): Rubén con el mate y Nico
  con la mano en la caja llenando la mitad de arriba, y entre los dos el pallet gris con la telaraña y la etiqueta con el
  "12 OCT" en rojo y el sello VENCIDO (el objeto con el dato que duele). Los dos con los ojos abiertos. Nunca la tablet ni
  el celular solos.

## Paleta y set (para "Hechos")
Depósito de la distribuidora de día, pared crema y piso de hormigón gris claro, **la fila 3 estibada a piso** (set nuevo)
con kraft y film; parte 1 con el fondo de la fila apagado (gris polvo, telaraña crema) y rojo apagado `#c7655b` solo en
fechas y sello; parte 2 con etiquetas verdes `#5ce611`; oficina vidriada y rotisería reusadas; cartel verde de marca.
Distinto de `dice-cuarenta` (rack del aceite y el 40 colgado) y de `dist-camion` (muelle a las 18:00, cabina, veredas).
