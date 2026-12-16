# dist-inventario · fuentes

Reel de la línea "ANTES QUE TODO" (rubro + dolor + solución), comedia de situación con personajes inventados de la serie
de la distribuidora (Rubén, Nico, Darío del depósito, el contador por altavoz; el resto del equipo de fondo, sin nombre).
**No afirma estadísticas, años, datos del mercado, normas ni datos de empresas reales**, así que no hubo afirmaciones para
verificar con WebSearch: todo lo que se dice es lo que le pasa a la Distribuidora Rubén un 30 de diciembre. No se dice
que el inventario anual sea obligatorio, ni por qué lo pide el contador, ni nada contable, impositivo o legal (ni "cierre
de ejercicio", ni "balance", ni la DGI). Que el inventario a mano lleve un día entero o que dos personas cuenten distinto
no se presenta como dato del sector: es el caso.

## Números del caso (inventados, coherentes entre sí; no son estadísticas ni promesas de resultado)
- Depósito con **1.240 productos** (artículos distintos); **40 planillas** impresas; **12 empleados** contando, más Rubén
  (sus horas no se cuentan).
- Parte 1: de **7:00 a 23:50** (casi **17 horas**). Horas extra: **12 empleados × 9 horas × $ 500 = $ 54.000** (a Rubén nadie le paga horas extra) (valor
  hora extra del caso, en pesos uruguayos; no es un salario de convenio). Cena prevista **21:00**; llamada del contador
  **22:40**; la caja de galletitas se abre a las **23:50**.
- Pallet de **galletitas surtidas, caja ×20 paquetes**: conteos **38 (Nico) · 41 (Darío) · 39 · 43**; hay **38** (lo
  confirma la parte 2).
- Parte 2: **12 pasillos, uno por empleado** (el celular de Rubén: "12 pasillos · 12 personas", "Cada uno, su pasillo."); conteo desde las **7:00**; Nico **38 = 38 ✓ Coincide**; **1.240 productos · Coinciden 1.237 · Diferencias: 3**:
  aceite girasol 900 ml ×12 (sistema 52 · contado 50 → recontado 52 ✓), arroz 1 kg ×10 (30 · 31 → recontado 30 ✓),
  fideos 500 g ×20 (64 · 60 → recontado 60 · ajustado) → **Diferencias: 0 · 1 ajuste** → **Inventario cerrado ✓ 11:40**;
  al contador **recibido 11:41**; **Horas extra: $ 0 · Abrimos 12:00**.

## Lo que se dice del producto
Que el sistema de stock a medida mueve el stock solo con cada venta y cada entrada durante el año; que para el inventario
cada persona cuenta su pasillo con el celular (escanea la caja o elige el producto y carga la cantidad); que el sistema
compara lo contado con lo que debería haber y muestra solo las diferencias para recontar; que lo que sigue distinto se
ajusta y queda anotado; que el inventario queda cerrado con fecha y hora y se le manda al contador en un toque. Son
funciones de un sistema a medida de los que arma Scalerics ("Sistemas a medida" en CLAUDE.md: stock, pedidos,
proveedores, caja, varios locales), las mismas que ya mostró `dice-cuarenta` (stock que se mueve solo) más el conteo; no
se presentan como de ningún producto del mercado. **No se dice** que el sistema cuente solo, que encuentre robos o diga
por qué falta algo, que reemplace al contador, nada contable ni legal, que no haga falta cerrar el depósito, ni
resultados en números fuera del caso. No es agente de IA (no se dice "agente", "bot" ni "chatbot").

## Sin marcas
"Distribuidora Rubén" es inventada; el contador no tiene nombre ni estudio con nombre. Galletitas, aceite, arroz y fideos
genéricos, sin marca (la banda de la caja dice solo "GALLETITAS SURTIDAS ×20"). Celulares, monitor, lapiceras, cúter,
tablas y racks genéricos. Pantallas con los colores de Scalerics (sin el verde ni los íconos de ninguna app de mensajería
ni de ninguna planilla); en pantalla se dice "planilla", no el nombre de ningún programa.

## Sonido
SFX de `assets/sfx` copiados de los dist-* (con su origen anotado en los reels de donde vienen). Si hacen falta la
lapicera escribiendo, el cúter cortando cinta o la persiana metálica que sube, el constructor suma uno real CC0 y anota
acá autor, sitio y licencia; nunca sintetizado.
Cartel: toma reusada de narrador ("Un sistema más tarde.", Gemini Rasalgethi, de `reels/ya-lo-cargo`, también en
`reels/dist-pediste/assets/voice/nar.wav`).
Voces: Gemini TTS (Algenib, Fenrir, Schedar, Algieba).

## Sonido (constructor, 16-12)
- `sfx/bsb-cortina.wav` (la persiana que sube en Q5; tramo 5,0-6,35 s): "Manual roller shutter, opening out #1" (#2470),
  BigSoundBank, CC0 1.0, https://bigsoundbank.com/manual-roller-shutter-opening-out-1-s2470.html (de `reels/taller-el-lunes`).
- `sfx/bsb-cinta.wav` (el cúter en la cinta de la caja de galletitas): "Adhesive tape #2" (#0298), BigSoundBank, CC0 1.0
  (de `reels/dist-armado` / `corralon-camion`, crédito completo allí).
- `sfx/bsb-fibron.wav` (la lapicera que anota y los tachones; recortes cortos, pasaaltos): "Whiteboard marker" (#0807),
  BigSoundBank, CC0 1.0, https://bigsoundbank.com/whiteboard-marker-s0807.html (de `reels/dist-descuento`).
- `sfx/reloj.wav` (el tic del reloj de noche, P4): "Clock ticking", Mortifreshman, Freesound
  (https://freesound.org/people/Mortifreshman/sounds/237210/), CC0 1.0 (de `reels/anotamelo`).
- `sfx/k-bolsa-m.wav` (las solapas de la caja): "impactSoft_medium_001", Kenney (kenney.nl), CC0 1.0 (de `reels/corralon-camion`).
- `sfx/k-plastico.wav` (los paquetes de galletitas), `k-tick-1`, `k-cloth_1`, `k-page-turn`, `papel.wav`, `pop`, `whoosh*`,
  `cero.mp3`, `click-soft`, `notification`, `vibra`, `glitch-1`, `stinger`, `calle-tramo` (ambiente de la nave con pasabajos):
  los mismos de `reels/dist-pediste` (créditos allí). Ningún sonido sintetizado.
- `sfx/bsb-masticar.wav` (Darío muerde la galletita arriba del pallet, P5d; una mordida, 1,33-1,69 s): "Eating potato chips #2"
  (#1432), Joseph Sardin, BigSoundBank, https://bigsoundbank.com/eating-potato-chips-2-s1432.html, CC0 1.0 (de
  `reels/pizzeria-pedidos`; crédito original en `reels/vete-racion/fuentes.md`).
- (r1) Sacada la línea "Recuenten." (r5): la parte 1 corta seco al reloj después de que Nico y Darío asienten.
