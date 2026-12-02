# inmobiliaria-alquileres · plan plano por plano · INMOBILIARIAS, dolor + solución (3D real), ~44,9 s

**De qué trata.** Día 10 en "Silvana Propiedades". Don Alberto, por altavoz: **"Silvana, ¿me depositaste?"** / **"Ya le
confirmo."** Silvana tiene el extracto del banco impreso: tres "TRANSFERENCIA RECIBIDA · $ 30.000" iguales. **"Diego,
¿Agustina pagó?"** / **"Hay tres de treinta mil. Sin nombre."** / **"¿Y cuál es la de ella?"** / **"Una."** Deciden de
buena fe y los dos le transfieren: **"Paga siempre. Le deposito."** / **"Listo, le deposité."** Don Alberto: **"Silvana,
me entraron dos."** / **"Devuélvame una. Con su nombre."** / **"¡Cómo no!"** Ding: al extracto le entra "TRANSFERENCIA
RECIBIDA · $ 25.800". **"Entró una. Sin nombre."** Cartel **"Un sistema de alquileres más tarde…"**. Parte 2: día 1, a
Agustina le llega su alquiler con el botón y la referencia (**"Listo. Pagado."**); el panel con los tres de $ 30.000 con
nombre (**"¿Y cuál es la de Agustina?"** / **"Esta."**); recordatorio a los 5 que faltan, 41 → 45 de 46; día 10, la
liquidación de don Alberto: **"Silvana, me depositaste."** / **"¿Dos veces?"** / **"Una. Con nombre y todo."** Cierre:
Silvana a cámara, **"Comentá ALQUILER y te mando cómo funciona para tu inmobiliaria."**

- **Producto: automatización / sistema de administración de alquileres.** Se ve en la parte 2, se nombra en el cartel
  ("Un sistema de alquileres"), en la línea chica final y en `descripcion.txt`. No se dice "se conecta con tu banco": el
  pago "entra con la referencia de su contrato" y queda identificado.
- **Sin marcas:** extracto genérico ("EXTRACTO DE CUENTA" en mono, sin logo ni colores de banco), chat genérico, botón
  "Pagar ahora" sin logo de pasarela, ninguna garantía nombrada.
- **Cifras, todas del caso** (ver `fuentes.md`): 46 alquileres · 3 × $ 30.000 · M. Rodríguez $ 22.000 · 18 horas ·
  liquidación 30.000 − 2.400 − 1.800 = **25.800** · depositado dos veces: $ 25.800 de más · 41 → 45 de 46 · 18 → 0.
- **Estructura:** parte 1 **19,9 s** + cartel **2,3 s** + parte 2 **19,0 s** + cierre **3,7 s** = **44,9 s**; solución +
  cierre 22,7 s (50,6 %). **Si las tomas estiran:** recortar primero P3 (los dos depósitos, hasta 3,0 s) y sacar la voz
  de "¡Cómo no!" (queda en burbuja); si la parte 1 pasa de 20 s, estirar Q3 o el panel final lo mismo para no bajar del
  50 %. Nunca tocar las pausas de "Una." y "Entró una. Sin nombre.".
- **Ninguna escena fija de más de 3 s:** dentro de cada beat hay al menos un corte o un cambio fuerte (ver columna
  Cámara).
- **Quién dice "Comentá ALQUILER": Silvana**, a cámara.

## Paleta y set (para "Hechos")
Fondo navy claro `#16243d` dominante en la oficina (pared de ladrillo pintado crema, franja verde, piso navy2) vista
desde un ángulo nuevo: **el escritorio de Silvana de frente con el escritorio de Diego y su monitor atrás** (ni el
plano con tablero de llaves de visitas ni el de la vidriera de disponible). Recurso principal: **el extracto en papel
(parte 1) contra el panel en el monitor (parte 2)**. Rojo apagado `#c7655b` solo para "18 horas…", "$ 25.800 de más" y
los "¿?" del extracto; verde `#5ce611` para todo lo resuelto. Chips: "Día 10, 9:00." · "Día 10, 9:20." · [cartel] ·
"Día 1, 9:00." · "Día 5." · "Día 9." · "Día 10, 9:00.". Anotar en "Hechos": "oficina de Silvana Propiedades de frente
con el extracto del banco en tira larga y resaltador; palier 3B; parte 2 con interfaz recreada (aviso de alquiler con
botón y referencia, panel Alquileres de diciembre, liquidación al propietario); cartel verde".

## Qué se reutiliza y qué es nuevo
**De `reels/inmobiliaria-disponible` (copiar `assets/tres.js`, `assets/personajes.js`, `assets/vendor/`, `assets/sfx/`,
`gen.mjs`, `prev.mjs`, `snap.sh`):**
- Personajes: Silvana, Diego y Agustina tal cual (`poseSilvanaOf`, `poseAgustina`, `celEnManos`, `hablar`, `callada`).
  Don Alberto sigue sin cuerpo: `pantLlamada` con el avatar "DA" + `parlante`.
- Sets: la oficina `OF` (con `escritorio`, `silla`, `tazaS`, monitor) y el palier `PA` (puerta 3B, felpudo, planta). El
  living `LV` no se usa: sacarlo de la escena.
- Infraestructura: `crearTarjeta`/`redibujar` (insertos pegados a cámara), `crearGlobo`/`ponerGlobo`, `crearRotulo`,
  `crearGuia`/`ponerGuia`, `ponerContador`, `cabChat`, `globoChat`, `avatar`, `icono`, `textoEnLineas`, `textoSel`,
  `vistaPantalla`, cámara Catmull-Rom (`catmull`, `ponerCam`, `PLANOS`), `ponerLuces`, y el cartel verde del time card.
- Se sacan: `bandeja`, `crearConsulta`, `chatAgustina`, la ficha ALQUILA con franja RESERVADO y el contador "Sin
  contestar".

**Objetos NUEVOS (específicos, que no se confundan con otra cosa):**
1. **El extracto del banco en tira larga** (el protagonista de la parte 1): hoja continua crema de ~0,22 m de ancho,
   con las perforaciones de arrastre a los dos lados, que sale de las manos de Silvana, hace una panza sobre el
   escritorio y cae en zigzag (3 pliegues) hasta el piso. Geometría: plano segmentado con curva; textura de canvas:
   encabezado "EXTRACTO DE CUENTA · DICIEMBRE" en mono, renglones grises, varios pasados con **resaltador verde**
   (banda semitransparente), y la zona de lectura con los tres "TRANSFERENCIA RECIBIDA · $ 30.000" seguidos + "¿?" a
   birome roja apagada al margen + "M. RODRÍGUEZ · $ 22.000". Texto de la zona de lectura ≥ 40 px en el push-in.
2. **El resaltador verde** (cuerpo cilíndrico verde `#5ce611`, capuchón, punta biselada): en la mano de Silvana en P1,
   destapado en el remate (el capuchón salta con pop), en el lapicero en la parte 2.
3. **El lapicero** (cilindro navy3 con 2 biromes y el resaltador) para el escritorio despejado de la parte 2.
4. **La planilla de colores** en el monitor de Diego (función de canvas nueva para `dibujarMonitor`): 46 filas chicas,
   celdas verde, amarillo apagado, rojo apagado y gris, sin texto legible (es decorado, no es el chiste).
5. **Pantallas nuevas** (canvas): `pantTransferir(x, w, h, estado)` ("Transferir a: Alberto M." · "$ 25.800" · botón →
   "Enviada"), `extractoPantalla` (el mismo extracto en el monitor, con el renglón que entra arriba),
   `chatAlquiler` (Q1), `panelAlquileres(t)` (Q2, Q3, final) y `liquidacion` (Q4).
6. **El rollito:** el extracto enrollado con una gomita, sobre el escritorio, en el último plano (callback mudo).

## Planos
| # | t (s) | dur | Qué se ve | Objetos 3D | Cámara | Audio / SFX |
|---|---|---|---|---|---|---|
| P1 | 0,00-3,60 | 3,6 | **Cuadro 0:** "INMOBILIARIAS" gigante + chip "Día 10, 9:00." · Silvana de frente con el extracto en las dos manos (la tira cae al piso, ya desplegada en el cuadro 0), resaltador en la derecha · celular parado en altavoz "Don Alberto · propietario" · Diego atrás con la planilla de colores · burbuja del celular: "Silvana, ¿me depositaste?" · Silvana toca "Silenciar" (ícono de micrófono tachado) y contesta al aire "Ya le confirmo." | oficina, Silvana, Diego, extracto en tira, resaltador, celular con `pantLlamada`, monitor con planilla | plano general a la altura del pecho con push-in lento; a los 1,9 s corte a plano medio de Silvana | `vibra` cortito antes del 0 no: arranca ya en llamada · ambiente de oficina bajo · `papel` al mover la tira · `click-soft` en Silenciar |
| P2 | 3,60-7,70 | 4,1 | Silvana gira la silla hacia Diego: "Diego, ¿Agustina pagó?" · Diego se acerca · zambullida al extracto (≥ 70 % del cuadro): los tres renglones idénticos entran de a uno con pop y su "¿?"; debajo "M. RODRÍGUEZ · $ 22.000" con el rótulo "¿Rodríguez? No hay ningún inquilino Rodríguez" · "Hay tres de treinta mil. Sin nombre." | extracto (zona de lectura), mano de Diego, rótulo con guía | órbita corta de Silvana a Diego y, a los 5,2 s, grúa que baja al papel | `k-page-turn`, `pop` ×3 (uno por renglón), `whoosh-short` en la zambullida |
| P3 | 7,70-10,60 | 2,9 | Los dos sobre el papel; el dedo de Diego baja por los tres renglones · "¿Y cuál es la de ella?" · 0,5 s · Diego levanta la vista: "Una." · rótulo con guía al extracto: "46 alquileres · del 1 al 10" / "18 horas buscando quién pagó" (rojo apagado) | Silvana, Diego, extracto | contraplano de dos; en "Una." primer plano de Diego | `tic-real` ×3 con el dedo · silencio de música 0,5 s antes de "Una." |
| P4 | 10,60-14,30 | 3,7 | Silvana suelta la tira (cae y se enrosca) y agarra su celular: "Paga siempre. Le deposito." · inserto izquierdo `pantTransferir` → "Enviada" · Diego, de espaldas en su escritorio, celular en mano: "Listo, le deposité." · inserto derecho igual → "Enviada" · los dos giran y se miran · rótulo rojo apagado: "Depositado dos veces · $ 25.800 de más" | 2 celulares, 2 tarjetas de transferencia (cada una ≥ 45 % del ancho, texto ≥ 44 px), extracto en el piso | plano medio de Silvana; a los 12,6 s corte a Diego; a los 13,8 s plano general de los dos mirándose | `papel` (la tira que cae), `key-press`, `whoosh` (envío 1), `whoosh` (envío 2), `k-tick-1` en la mirada |
| P5 | 14,30-18,00 | 3,7 | Chip "Día 10, 9:20." · vibra el celular: "Don Alberto · propietario" · "Silvana, me entraron dos." · Silvana, ojos al techo: "Devuélvame una. Con su nombre." · "¡Cómo no!" | celular con `pantLlamada`, Silvana | primer plano del celular que vibra y gira un poco sobre la mesa; a los 16,1 s push-in a Silvana | `vibra`, `click-soft` (atiende), tono de corte `k-tono` al colgar |
| P6 | 18,00-19,90 | 1,9 | **Remate del remate.** El monitor de Diego con el extracto en pantalla: con un ding entra arriba de todo un renglón nuevo, resaltado: "TRANSFERENCIA RECIBIDA · $ 25.800" · 0,5 s · Diego gira la silla: "Entró una. Sin nombre." · Silvana cierra los ojos y destapa el resaltador (el capuchón salta) | monitor con `extractoPantalla` (≥ 65 % del cuadro, renglón ≥ 44 px), Diego, Silvana, resaltador | plano del monitor; a los 19,0 s corte seco a Silvana | la música se corta seca en el `ding` · `pop` del capuchón · `stinger` |
| C | 19,90-22,20 | 2,3 | Cartel time card verde: "Un sistema" / "de alquileres" / "más tarde…" | cartel 2D con manchas y burbujas | fijo, letras que rebotan | narrador (13) · `pop` por línea |
| Q1 | 22,20-26,50 | 4,3 | Chip "Día 1, 9:00." · palier 3B: Agustina sale, mochila al hombro, celular en la mano · vibra · inserto ≥ 65 %: `chatAlquiler` (cabecera "Silvana Propiedades") · "Hola, Agustina. Tu alquiler de diciembre:" · tarjeta "Apto. 3B · $ 30.000 · vence el 10" · botón verde "Pagar ahora" · chico: "o transferí con tu referencia: ALQ-3B-12" · el pulgar toca · "Pago recibido ✓ · Recibo enviado" · "Listo. Pagado." · rótulo: "El día 1, a cada inquilino, solo" | palier `PA`, Agustina, celular, tarjeta del chat | plano medio de Agustina; a los 23,2 s zambullida al celular; a los 25,6 s vuelve a ella | `puerta-abre`, `notification`, `click-soft` (botón), `ding` (pago recibido) |
| Q2 | 26,50-31,50 | 5,0 | La oficina, encuadre del cuadro 0, escritorio despejado (lapicero con el resaltador) · los dos miran el monitor · inserto ≥ 70 %: `panelAlquileres` "Alquileres de diciembre" · contador "Cobrados 0 → 41 de 46" · los tres renglones de $ 30.000 se llenan uno por uno con referencia, nombre y ✓ (Agustina · 3B / Flia. Sosa · 2A / Bruno M. · 5C) · "$ 22.000 · ALQ-1D-12 · paga M. Rodríguez → contrato de Lucía P. · 1D ✓" · "Pagos sin identificar: 0" · "Tres de treinta mil." / "¿Y cuál es la de Agustina?" / "Esta." (el renglón se agranda) · rótulo: "Cada pago entra con la referencia de su contrato" | oficina, Silvana, Diego, monitor, lapicero | plano de los dos de frente (1,2 s); travelling al monitor (panel lleno a los 28,0 s); a los 30,6 s contraplano de Diego señalando | `tic-real` en el contador, `pop` + `ding` suave por renglón, `pop` en "Esta." |
| Q3 | 31,50-34,70 | 3,2 | Sin voz · chip "Día 5." · el panel: "Sin pagar: 5" · cinco "Recordatorio enviado ✓" en cascada + burbujita de chat "Hola, Bruno. Te recordamos tu alquiler de diciembre: vence el 10." · chip "Día 9." · "Cobrados 41 → 45 de 46" · "1 para llamar → para vos, Silvana" · rótulo: "Al que no pagó, el recordatorio le sale solo" | monitor, panel | push-in continuo al contador; a los 33,2 s salta el chip y corre el número | `whoosh-short` ×5 bajitos, `tic-real` ×4, `ding` en 45 |
| Q4a | 34,70-36,90 | 2,2 | Chip "Día 10, 9:00." · inserto ≥ 65 %: `liquidacion` "Silvana Propiedades · Liquidación de diciembre · Apto. 3B" · "Alquiler $ 30.000" · "Comisión − $ 2.400" · "Sanitario (canilla) − $ 1.800" · línea · "Depositado hoy $ 25.800 ✓" · "Comprobante adjunto" · rótulo: "Al propietario, su liquidación con el detalle" | tarjeta de la liquidación sobre la oficina desenfocada | la tarjeta entra desde el monitor y llena el cuadro; renglones de a uno | `pop` por renglón, `whoosh` del envío, `ding` en el ✓ |
| Q4b | 36,90-39,60 | 2,7 | La oficina · vibra el celular: "Don Alberto · propietario" · Silvana y Diego se miran un instante (la misma mirada de P4) · "Silvana, me depositaste." / "¿Dos veces?" / "Una. Con nombre y todo." · Diego vuelve a lo suyo | celular con `pantLlamada`, Silvana, Diego | el encuadre de P5 (celular en primer plano), push-in a Silvana en "¿Dos veces?" | `vibra`, `click-soft` |
| Q4c | 39,60-41,20 | 1,6 | El monitor: "Alquileres de diciembre · Cobrados 45 de 46 ✓ · Liquidaciones enviadas 45 ✓ · Pagos sin identificar: 0" · rótulo: "Horas buscando quién pagó: 18 → 0" (18 tachado en rojo apagado, 0 verde) · sobre el escritorio, el extracto enrollado con una gomita | monitor, rollito | travelling corto del rollito al monitor | `cero` en el 0, `ding` |
| Z | 41,20-44,90 | 3,7 | Silvana a cámara, monitor verde atrás · tarjeta "Comentá" / "ALQUILER" (recuadro verde de selección) / "y te mando cómo funciona para tu inmobiliaria" · último 1,5 s, abajo, chico (≥ 36 px): "Cobro y liquidación de alquileres, automáticos" / "scalerics.com" verde | Silvana, monitor | plano medio fijo con push-in mínimo | `pop` en la tarjeta |

## Cuidados para el constructor y los revisores
- "TRANSFERENCIA RECIBIDA · $ 30.000" tiene que leerse en el celular: en la zambullida de P2 cada renglón ocupa todo el
  ancho seguro. Los tres renglones de Q2 van en la MISMA posición de pantalla que en P2 (que se lea el antes y el
  después).
- El renglón "$ 25.800" de P6 es el chiste entero: solo, arriba, sin nada que compita, ≥ 0,5 s quieto antes de la voz.
- El papel no atraviesa el escritorio, las manos ni el celular; la tira no se sale por el borde de abajo en el cuadro 0.
- Don Alberto nunca tiene cara: avatar "DA". Ojo con el nombre en las pantallas: "Don Alberto · propietario" en la
  llamada y "Alberto M." en la transferencia.
- "Silenciar" en P1 debe verse (ícono + palabra), para que "Ya le confirmo." no suene a que le miente en la cara.
- En la liquidación, los signos menos son "−" con espacio; nada de rayas largas. Sin emojis: los ✓ son tildes dibujadas.
- Música: se corta seca en el ding de P6; vuelve en el cartel. Voz ≥ 6 LU sobre música + SFX; SFX con techo −31 LUFS.

## Portada
Cuadro limpio de P1 (~0,05 s, boca cerrada): Silvana de frente con el extracto largo y el resaltador, el celular en
altavoz con "Don Alberto · propietario", Diego atrás; los personajes en la mitad de arriba. `chica` "Día 10 del mes." ·
`grande` "¿Me depositaste?" · `sello` "INMOBILIARIAS". Fondo limpio como en inmobiliaria-disponible
(`VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs`).
