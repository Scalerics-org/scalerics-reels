# parrilla-comanda · plan · RESTAURANTES Y PARRILLAS, dolor + solución (3D real), ~45 s

> **Estado al 03-12 (construcción r0):** 49,5 s · parte 1 0-22,25 · cartel 22,25-24,93 · parte 2 + cierre 24,93-49,47 (50 %). Cambios contra este plan: la clienta es **Susana** (nueva, Sulafat), no Graciela; las tres amigas del lado del fondo (Susana, Nélida, Mariana) y Jimena en la cabecera; sin el plano de la parrilla P4d (las entrañas caen al final del primer plano de Raúl); el riel y la pantalla cuelgan delante del mostrador con un estante de botellas atrás; la tabla se levanta del lado de la manija y la comanda queda en el mostrador; la "mesa 3" de Q4 es la mesa de la izquierda del salón. Ver NOTAS-constructor.md.

**De qué trata.** Sábado, 21:40, "Parrilla Raúl" llena. Susana, en la mesa 9 con tres amigas: **"Dos entrañas,
jugosas. Y una provoleta."** Fabián lo escribe a las apuradas en la libreta: **"¡Ya sale!"**, y engancha la hoja en el
riel de la parrilla con otras 14. Con el aire caliente de la campana, el papelito se suelta y se mete abajo de la tabla
de servir: nadie lo ve, el que mira sí. 22:05: **"¿Y lo nuestro?"** / **"Ya sale."** 22:25, más seca: **"¿Y lo
nuestro?"** / **"Raúl, ¿y la de la nueve?"** / **"¿Qué nueve?"** (Raúl tira dos entrañas de apuro). 22:40, Fabián sin
plato: **"Ya sale…"** / pausa / Susana, ya con el abrigo: **"Ya salimos nosotros."** (campanita; "Mesa 9 que se fue:
$ 6.000"). Remate del remate: Raúl levanta la tabla para servir las entrañas y abajo, pegada con grasa, la comanda:
**"Ya salió."** ("2 entrañas, para nadie"). Cartel **"Un sistema de comandas más tarde…"**. Parte 2: el mismo pedido en
el celular de Fabián ("Entraña · quedan 6", "Enviada ✓"), la comanda cae en la pantalla de la parrilla con su reloj
(**"Nueve. Jugosas."**), las mesas con reloj y el aviso de la que espera de más, el stock antes de prometer (**"Queda
una. ¿Te la marco?"**), el plato en la mesa a los 14 minutos (**"¿Ya?"** / **"Ya salió."**) y al cierre el panel de la
noche mientras Raúl levanta la tabla por reflejo: nada abajo, **"Costumbre."**. Cierre: Raúl a cámara, **"Comentá
COMANDA…"**.

- **Producto: sistema de comandas a medida** (sistema a medida, no agente de IA). El mozo carga el pedido en el celular
  en la mesa (mesa, corte, punto, cantidad); cae al instante en la pantalla de la parrilla/cocina con mesa y hora; cada
  mesa con su reloj y aviso cuando espera de más; la parrilla marca "Lista" y al mozo le llega; el stock de cortes se
  descuenta solo y el mozo lo ve antes de prometer; el dueño ve el resumen de la noche en el celular. Se nombra en la
  línea chica final y en `descripcion.txt`. El cartel nunca dice "Scalerics".
- **Estructura:** parte 1 20,0 s + cartel 2,2 s + parte 2 19,8 s + cierre 3,0 s = ~45 s. Parte 2 + cierre = 22,8 s (51 %).
  Si las tomas alargan la parte 1, se recorta P2 (el viaje del papelito, mínimo 2,8 s) y P3, nunca la pausa antes de
  "Ya salimos nosotros." ni la de "Ya salió.". Si hace falta más aire, sale "Ya sale…" (07) y Fabián llega en silencio.
- **Nadie queda mal parado:** Susana es amable y remata con humor; Fabián cumple (lleva cuatro platos por vez); Raúl
  no sabe porque el papel nunca le llegó. El chiste es contra el papelito.
- Proyecto 3D con `gen.mjs` + `assets/tres.js` + `assets/personajes.js` copiados de `reels/resto-reservas` (mismo set de
  la parrilla: brasas, brasero, campana, mostrador, pizarra, puerta con campanita, lámparas, mesas, comensales).

## Voces
Ver `partes/voces.md`. Raúl Iapetus · Fabián Achird · Susana Sulafat · cartel Rasalgethi. 01-susana y 02-fabian se
reusan en Q1 (mismo audio, callback).

## Personajes
- **Raúl = `ELENCO.raul`** (camisa navy, delantal crema, pinza). P1 al fondo en la parrilla; P4 primer plano "¿Qué nueve?"
  (cejas arriba, boca neutra, sin culpa); P6 levanta la tabla y se queda quieto con el papel en la mano (la pausa).
  Parte 2 tranquilo, media sonrisa; Q6 limpia la parrilla con el trapo al hombro.
- **Fabián = `ELENCO.fabian`** (chaleco navy). Libreta + birome en P1; cuatro platos en los brazos en P3 (dos en cada
  mano, uno sobre el antebrazo); sin plato en P5 (manos juntas, sonrisa forzada); celular en la parte 2.
- **Susana = `ELENCO.susana`** (nueva, mismo estilo: ~58, melena corta castaña rojiza, blusa bordó apagado, sin lentes) + tres amigas extras (Nélida, Silvia y Mariana del módulo, sin voz). P5: las cuatro
  paradas con `campera` (Susana con abrigo navy y cartera crema al hombro). Siempre amable.
- **Cliente de la mesa 3** (Q4): un extra del módulo (`crearComensal` o Héctor), burbuja muda "¿Hay entraña?".
- Walter NO aparece (estuvo en los dos reels de la parrilla).

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-3,8 | General desde el salón, a la altura de la mesa 9 (primer plano) con la parrilla, Raúl y el riel al fondo; push-in corto a la libreta. Cuadro 0 ya con todo en escena. | Set de resto-reservas. **Mesa 9 (para 4)**: panera, sifón, copas, 4 cubiertos. Susana + 3 amigas. Fabián con **libreta de comandas** y birome. **Riel de comandas** sobre la parrilla con 14 papelitos. | "PARRILLAS" 130 px, chip "Sábado, 21:40.". Inserto de la libreta (≥ 50 % del ancho): "M 9 · 2 ENTR. JUG. · 1 PROV." en Caveat. Burbujas Susana / Fabián. |
| **P2** 3,8-7,4 | Travelling siguiendo a Fabián a la parrilla; primer plano del riel; tilt hacia abajo siguiendo el papel que planea hasta la tabla. | El riel (barra de aluminio con ruedita/broches) y **papelitos** de talonario que se mueven con el calor (vaivén con semilla). La **tabla de servir** de madera con manija, al costado de la parrilla. El papel de la 9 se desliza abajo de la tabla y queda una esquinita asomando. | Rótulo "Sábado: 15 comandas colgadas" (≤ 1,4 s). Sin voz. |
| **P3** 7,4-10,4 | Plano medio de la mesa 9 de frente (Susana), Fabián cruza de izquierda a derecha; corte corto a su mirada al riel. | Mesa 9 solo con la panera vacía y el sifón. Fabián con **4 platos** con comida (`crearPlatoComida`). | Chip "Sábado, 22:05.". Burbujas. |
| **P4** 10,4-14,0 | Contraplano desde la parrilla (Susana levanta la mano al fondo); dos tiros Fabián / Raúl en la parrilla; primer plano de Raúl. | Fabián revisando los papelitos (mano en el riel). **Dos entrañas** que caen en la parrilla, chispas (las LLAMAS del brasero suben un toque). | Chip "Sábado, 22:25.". Burbujas. |
| **P5** 14,0-17,0 | El encuadre de P3: las cuatro paradas con abrigos; Fabián entra sin plato; corte a Susana tras la pausa; plano de la puerta con la campanita. | Camperas; sillas corridas; puerta que se abre (`PUERTA_HOJA`). | Chip "Sábado, 22:40.". Burbujas. Rótulo rojo apagado "Mesa 9 que se fue: 4 × $ 1.500 = $ 6.000" DESPUÉS de "nosotros", nunca encima del remate. |
| **P6** 17,0-20,0 | En la parrilla: Raúl pasa las entrañas a la tabla; al levantarla, inserto del papel pegado abajo (≥ 50 %); corte a primer plano de Raúl, quieto. | Tabla con las 2 entrañas; el papel con mancha de grasa (canvas), pegado a la cara de abajo. | Papel: "M 9 · 2 ENTR. JUG. · 1 PROV." con una huella de grasa. Rótulo rojo apagado "2 entrañas, para nadie". Burbuja "Ya salió.". |
| **Cartel** 20,0-22,2 | - | - | Time card verde con manchas y burbujas: "Un sistema" / "de comandas" / "más tarde…". El de resto-reservas con el texto nuevo. |
| **Q1** 22,2-26,2 | El encuadre del cuadro 0 (callback visible); push-in al celular de Fabián. | Fabián con **celular** (crearCelular) en vez de libreta. El riel ya NO está: en su lugar, la pantalla. | **Celular del mozo** (inserto ≥ 60 %): "Mesa 9" · "Entraña × 2 · Punto: jugosa ✓" · "Provoleta × 1 ✓" · chip "Entraña · quedan 6" · botón "Enviar a la parrilla" → "Enviada ✓ 21:40". Burbujas. |
| **Q2** 26,2-29,6 | La cámara viaja del celular a la parrilla (whoosh) y termina en la pantalla + Raúl. | **Pantalla de comandas** al lado de la campana (monitor apaisado navy con marco negro, brazo a la pared). Entrañas a la parrilla. | En la pantalla: la tarjeta "MESA 9 · 21:40 · 2 Entraña · JUGOSA · 1 Provoleta" entra con pop y su reloj 00:00 corre. Rótulo "Del celular a la parrilla, al instante". Burbuja de Raúl. |
| **Q3** 29,6-32,6 | Push-in a la pantalla ≥ 70 % del cuadro; inserto del celular de Fabián que vibra. | Pantalla, celular. | Grilla de 8 mesas con reloj (verde < 20 min). "Mesa 12 · 22 min" pasa a rojo apagado "Espera de más" → aviso en el celular "Mesa 12 espera hace 22 min". Raúl toca "Lista ✓" en la Mesa 4 → al celular "Mesa 4 · lista para llevar ✓". Rótulo "Cada mesa con su reloj · aviso si espera de más". Sin voz. |
| **Q4** 32,6-35,4 | Plano medio de la mesa 3 con el cliente y Fabián; inserto del celular. | Mesa 3, cliente extra, celular. | Burbuja muda del cliente "¿Hay entraña?". Celular: "Entraña · queda 1" → "Entraña × 1 ✓" → "quedan 0 · agotada" (se apaga en gris). Rótulo "El stock de cortes se descuenta solo". Burbuja de Fabián. |
| **Q5** 35,4-38,4 | El encuadre de P3 (callback): Fabián apoya los platos; inserto chico de la pantalla. | Mesa 9: **dos entrañas** en tabla + **provoleta** humeante, las cuatro sentadas. | Chip "Sábado, 21:54.". Pantalla: "Mesa 9 · 14 min · Entregada ✓" (verde). Burbujas "¿Ya?" / "Ya salió." en el mismo lugar que "Ya salimos nosotros.". |
| **Q6** 38,4-42,0 | Plano medio de la parrilla apagada (luz baja, brasas rojas, sillas arriba al fondo); inserto del celular de Raúl; Raúl levanta la tabla (el encuadre de P6). | Celular de Raúl; tabla vacía, sin papel abajo. | Chip "Domingo, 0:50.". **Panel de la noche**: "Sábado · 112 cubiertos" · "Comandas: 61" · "Perdidas: 0" (verde) · "Mesas que se fueron: 0" (verde) · "Entraña: agotada a las 23:10". Burbuja "Costumbre.". |
| **Cierre** 42,0-45,0 | Raúl a cámara, plano medio, la parrilla y la pantalla atrás. | Pinza en la mano. | Tarjeta "Comentá" / "COMANDA" (recuadro verde) / "y te mando cómo funciona para tu parrilla" · línea chica "Comandas del celular a la parrilla, con reloj y stock · scalerics.com". Arranca sobre "Comentá". |

## Objetos nuevos (específicos, que no se confundan con otra cosa)
- **Entraña:** lonja LARGA y finita (≈ 0,32 × 0,07 m), sin hueso, apenas curvada en S, marrón oscuro con **marcas de la
  parrilla en diagonal** (canvas) y la **fibra longitudinal** marcada, un borde de membrana más claro. ¿Se confunde con
  la tira? No: la tira tiene los huesitos a la vista (ya está en el set, `crearTira`); la entraña es lisa y larga. Cruda
  (P4) rojo apagado; lista (P6, Q5) dorada oscura.
- **Riel de comandas:** barra de aluminio horizontal (≈ 1,2 m) atornillada al frente de la campana, con canaleta y
  bolitas que apretan los papeles; 14 papelitos crema de talonario colgando, con renglones a birome ilegibles (canvas
  con semilla), algunos doblados por el calor, con vaivén suave. En la parte 2 el riel no está: la pantalla ocupa su lugar.
- **Comanda de la mesa 9:** papel de talonario crema (≈ 0,08 × 0,12 m) con "M 9 · 2 ENTR. JUG. · 1 PROV." y la hora,
  en Caveat; en P6 con mancha de grasa. Cae planeando (curva con giro, semilla fija) y se mete abajo de la tabla.
- **Libreta de comandas:** talonario con tapa navy, hojas crema, birome atada (como el cuaderno de resto-reservas).
- **Tabla de servir:** madera clara con manija y canaleta para el jugo; se levanta con la mano de Raúl (pivotea en el
  borde opuesto).
- **Pantalla de comandas:** monitor apaisado (≈ 0,9 × 0,5 m), marco negro fino, brazo a la pared al lado de la campana;
  interfaz canvas: grilla de tarjetas por mesa con reloj.
- **Platos:** `crearPlatoComida` (existe) para los 4 de Fabián; provoleta (`crearProvoleta`, existe) en Q5.
- **Abrigos:** `campera` del módulo en Susana y las amigas (P5).
- Se reutiliza sin tocar: set de la parrilla, brasero, campana, mostrador, pizarra (cambiar "VIERNES" por "SÁBADO"),
  puerta con campanita, lámparas, mesas y comensales de fondo, `crearCelular`, `crearGlobo`, `crearRotulo`, `crearGuia`,
  `crearTarjeta`, insertos de celular. Sacar de la escena: la mesa 7 con el RESERVADO y la vela, el cuaderno de reservas,
  el living de Walter, la tablet del plano de mesas.

## Interfaz: reglas
- Pantallas canvas en Lexend, textos ≥ 36 px en el cuadro final; hora y número de mesa en mono. Rojo apagado `#c7655b`
  SOLO para el problema ("$ 6.000", "2 entrañas, para nadie", "Espera de más"); verde `#5ce611` para lo resuelto (✓,
  "Enviada", "Entregada", "Perdidas: 0", COMANDA). Sin logos.
- Cada rótulo ≥ 1,2 s en pantalla, uno por vez, sin pisar burbujas ni caras.
- Coherencia de datos: mesa 9, 21:40, 2 entrañas jugosas + 1 provoleta, 14 min en la pantalla, el celular y el panel.

## SFX (de `assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente: `salon` (murmullo lleno) + `fuego`/`chisporroteo` bajo en la parrilla; en Q6 `grillos` y el salón apagado.
- P1: `pop` (título, burbujas), `birome` (escribe), `k-page-turn` (arranca la hoja). P2: `whoosh-short` (travelling),
  `k-metal-click` (el riel), papel que planea (`k-cloth_1` muy bajo o un papel CC0 anotado en fuentes.md), `madera-golpe` suave.
- P3: `k-plato-000`/`k-plato-001`, `paso-*`. P4: `chisporroteo` fuerte cuando caen las entrañas. P5: `silla`, `k-cloth_2`
  (abrigos), `campanita`, `glitch-1` suave con el rótulo rojo; la música baja 0,5 s antes de "Ya salimos nosotros".
- P6: `madera-tabla` (levanta la tabla), papel; nada encima de "Ya salió."; `stinger`.
- Cartel: `whoosh` + `pop` por palabra. Q1: `key-press`/`k-tick-1` por toque, `notification` (Enviada).
- Q2: `whoosh` (viaje), `ding` (la comanda cae), `chisporroteo`. Q3: `vibra` + `notification`, `k-tick-1` (Lista).
- Q4: `k-tick-2`, `click-soft` (agotada). Q5: `k-plato-000`, `cero` en "Entregada ✓". Q6: `madera-tabla`, `ventilador`.
- Cierre: `pop` (tarjeta). Música: `bgm/pizzicato`, cortada seca en el stinger; más llena en la parte 2.

## Portada (propuesta, ver portada.json)
Cuadro de **P4** con fondo limpio y cámara propia: la mesa 9 en la mitad de arriba, Susana de frente con la mano
levantada, la panera vacía, las amigas; Fabián de perfil; al fondo la parrilla con el riel. `chica` "Sábado, 22:25." ·
`grande` "¿Y lo nuestro?" · `sello` "PARRILLAS". Alternativa: P6, Raúl con la tabla levantada y el papel pegado.

## Riesgos para el constructor
- "jugosas", "nueve", "COMANDA": verificar el "oyó:" (voces.md).
- El papelito que cae tiene que leerse en el celular: inserto con el papel ≥ 25 % del ancho cuando se suelta y la
  esquina asomando abajo de la tabla al final de P2 (con guía, si hace falta). Si no se entiende, P6 no pega.
- Continuidad: el riel solo en la parte 1; la pantalla solo en la parte 2. La pizarra dice "SÁBADO" en las dos.
  La mesa 9 en P1 con comida de las amigas (pan, copas), vacía en P3-P4, con abrigos en P5, con los platos en Q5.
- Fabián con cuatro platos: manos y platos sin atravesarse (los platos pegados a las manos con `manoA`).
- Parte 1 con 10 parlamentos en 20 s: tomas rápidas (atempo hasta 1,15) y burbujas cortas.
