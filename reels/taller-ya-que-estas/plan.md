# taller-ya-que-estas · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~51,4 s estimados

> **r1 (24-12): plan recortado y corregido. Lo que vale es `guion.txt`.** Sale la bocina en las dos partes: 4 agregados, 15 + 15 + 60 + 75 = 165 min = 2 h 45, 400 + 400 + 1.600 +
> 2.000 = $ 4.400, totales 7.300 → 7.700 → 8.100 → 9.700 → 11.700, chips "11:45." y "12:05". Cartel "Una orden / más tarde…". El bidón y la tablet van en un carrito, el
> asiento se vence con la puerta abierta y Walter va hacia la puerta de su auto, no al portón. Las tablas de abajo son las del plan original.
> **Arreglo final:** la 09 pasa a "Ya que estás." (la anterior nunca se oyó bien) y la 18 a "Dale.".

**De qué trata.** Jueves 9:00: Walter trae el auto por el aceite, "nada más". Y ya que está: la luz, el limpiaparabrisas, la bocina, el
asiento, la ventanilla. A las 12:00 Óscar va a cobrar solo el aceite, porque lo otro eran pavadas, y el aceite es lo único que no
se hizo. Parte 2: cada "ya que estás" entra a la orden con minutos y precio, Walter confirma el total y al cerrar no queda nada sin cobrar.

- **Producto:** sistema a medida de órdenes de trabajo con agregados. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 23,0 s + cartel 2,4 s + parte 2 22,9 s + cierre 3,1 s. Parte 2 + cierre = 26,0 s (**50,6 %**).
- **Si la parte 1 se alarga** (el margen es chico: medir apenas estén las voces): 1) sale P2b, la bocina muda, y su gemela de Q3, y
  se rehacen las cuentas a 4 agregados (2 h 45 · $ 4.400 · total $ 11.700 · chips 11:45 y 12:05); 2) "Ah." sale de la toma 13. **Si se alarga la parte 2:** Q2 baja a 1,4 s.
- **No se tocan:** el bidón cerrado visible en P1, P2a y P3; la pausa de 0,8 s antes de "¿Entonces no te debo nada?"; el rótulo de
  las 3 horas (≥ 1,8 s); el inserto de Q4 (≥ 2,2 s); la pausa de 0,7 s antes de "Pagame."
- **Nadie queda mal:** Walter pide de buena fe y paga con gusto; Óscar regala por buen tipo.
- **Base 3D: copia de `reels/taller-la-de-diez`** (ya tiene el taller, el hatchback de Walter con cabina hueca, Walter al volante y
  en la ventanilla, el vidrio del conductor que se muestra o se saca, los limpiaparabrisas, el atril, el reloj, el labio corregido
  de `personajes.js` y `./mk.sh`). De `taller-quien-autorizo`: el chat con botón (`chatCab`, `dibujarChat`) y la orden de la tablet
  (`dibujarOrden`). **No usar** el lector, las chapitas, el panel de siluetas protagonista ni el capó.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-walter | Walter | Umbriel | El aceite, Óscar. Nada más. | P1 | decidido, apurado, amable |
| 02-walter | Walter | Umbriel | Ya que estás… la luz de atrás. | P1 **y Q1 (mismo audio)** | se acuerda en el momento |
| 03-oscar | Óscar | Charon | Una pavada. | P1 | generoso, le resta importancia |
| 04-walter | Walter | Umbriel | Ya que estás… el limpiaparabrisas. | P2a | entusiasmado |
| 05-walter | Walter | Umbriel | Ya que estás… | P2c | canchero, corto, final abierto |
| 06-walter | Walter | Umbriel | …el asiento. | P2c | acostado, sorprendido, sin quejarse |
| 07-walter | Walter | Umbriel | Ya que estás… la ventanilla. | P2d y Q3 (mismo audio) | normal; se tapa en la mezcla |
| 08-maxi | Maxi | Puck | ¿Qué dice? | P2d **y Q3 (mismo audio)** | curioso |
| 09-oscar | Óscar | Charon | Ya que estás. | P2d | seco, sin mirar |
| 10-walter | Walter | Umbriel | ¿Cuánto es? | P3 | contento |
| 11-oscar | Óscar | Charon | El aceite, Walter. Lo otro, pavadas. | P3 | buen tipo, cansado |
| 12-maxi | Maxi | Puck | Jefe… el aceite no lo hicimos. | P3 (remate) | bajito, pausa en "Jefe…" |
| 13-walter | Walter | Umbriel | Ah. ¿Entonces no te debo nada? | P3 (remate del remate) | inocente, lo pregunta en serio |
| 14-narrador | Narrador | Rasalgethi | Una orden al día más tarde. | cartel | caricaturesco |
| 15-oscar | Óscar | Charon | Sumala, Maxi. | Q1 | tranquilo, su-MA-la |
| 16-walter | Walter | Umbriel | Dale. | Q2 | al toque |
| 17-walter | Walter | Umbriel | ¡Dale! | Q3 | acostado, desde adentro |
| 18-oscar | Óscar | Charon | Dale. | Q3 | igual que la 09 |
| 19-maxi | Maxi | Puck | Jefe… el aceite lo hicimos primero. | Q4 | orgulloso, el mismo "Jefe…" |
| 20-walter | Walter | Umbriel | Quedó bárbaro, Óscar. ¡Nos vemos! | Q5 | feliz, yéndose |
| 21-oscar | Óscar | Charon | Walter… ya que estás. | Q5 | imitándolo apenas |
| 22-oscar | Óscar | Charon | Pagame. | Q5 (remate final) | seco, corto, pa-GA-me |
| 23-walter | Walter | Umbriel | Y sí. Ya que estoy. | Q5 | riéndose |
| 24-oscar | Óscar | Charon | Comentá SUMA y te mando cómo funciona para tu taller. | cierre | a cámara, cálido |

24 tomas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
- **La 07 se mide limpia** y después se tapa en la mezcla (pasabajos ~500 Hz, -3 dB). La gracia es que no se entienda: el STT no va sobre la tapada.
- **06 y 17**: apenas tapadas (pasabajos ~2.500 Hz), se tienen que entender.

## Plano por plano
Burbujas ≥ 44 px; chips ≥ 44 px; rótulos ≥ 46 px; textos de tablet ≥ 40 px y el dato clave ≥ 80 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,1 | Cuadro 0: 3/4 trasero del auto; Walter junto a la rueda trasera, Óscar enfrente, el banco en primer término abajo con el bidón y la llave apoyada. Walter gira medio cuerpo para irse y vuelve (0,3 s). Push-in corto a la luz apagada en "la luz de atrás". Plano medio de Óscar | "TALLERES MECÁNICOS" ≥ 130 px (caja navy, recuadro verde), hasta 1,5 s. Chip "Jueves, 9:00.". Contador "Ya que estás × 1" desde 4,1 |
| **P2a** 5,1-7,1 | 3/4 delantero: Walter al volante, los dos limpiaparabrisas barren a destiempo; el bidón cerrado en el banco, a un costado | Contador × 2, con pop y golpe de escala |
| **P2b** 7,1-8,1 | Frente del auto, tiembla con el bocinazo | Burbuja muda "Ya que estás… la bocina." Contador × 3 |
| **P2c** 8,1-10,6 | Lateral a la ventanilla abierta: Walter habla (1,0 s), crac, cae para atrás y abajo en 0,2 s y el hueco queda vacío. La cámara no se mueve | La cola de la burbuja sale de adentro del hueco. Contador × 4 |
| **P2d** 10,6-14,5 | Mismo lateral, más abierto: vidrio cerrado con dos reflejos crema, Walter detrás moviendo la boca, Óscar y Maxi afuera. Contraplano a dos en "Ya que estás." | Burbuja "Mm mm mmm…" · etiqueta con guía "la ventanilla". Contador × 5 |
| **P3** 14,5-23,0 | Plano a tres junto al banco. Medio de Óscar. Maxi baja la mirada al banco. **Inserto del bidón ≥ 60 %, precinto verde puesto (0,8 s, música cortada).** Walter en primer plano. Óscar a cámara 0,5 s | Chip "12:00.". Rótulo rojo apagado, desde "Lo otro": "5 pavadas: 3 horas" / "Mano de obra: $ 4.800" (1,8 s). Al final: "Cobrado: $ 0" (≥ 120 px) |
| **Cartel** 23,0-25,4 | - | Time card verde: "Una orden" / "al día" / "más tarde…" |
| **Q1** 25,4-30,2 | **El mismo encuadre del cuadro 0**, con el atril de la tablet. Medio de Óscar. Inserto ≥ 60 % de la tablet (1,8 s) | Chip "Jueves, 9:00.". "Orden 1.691 · SBC 4127" · "Aceite y filtro $ 7.300" · "+ Luz de atrás · 15 min · $ 400" (fila verde que entra) · "Total $ 7.700" (100 px). Rótulo verde "Cada agregado, con minutos y precio" |
| **Q2** 30,2-31,9 | Celular a pantalla completa, sin mano: un pulso verde marca el toque | "Agregado: luz de atrás $ 400" · "Total: $ 7.700" (90 px) · [Confirmar] → "Confirmado ✓ 9:02" |
| **Q3** 31,9-38,0 | Los encuadres de P2a, P2b, P2c y P2d (0,8 · 0,8 · 1,3 · 3,2 s). En P2a el bidón está abierto y volcado, vacío | El contador es ahora el total, verde, con ✓: 8.100 → 8.500 → 10.100 → 12.100. Burbuja "Mm mmm…" |
| **Q4** 38,0-40,6 | Inserto de la tablet en el atril, push-in al total | Chip "12:20.". Seis filas con ✓ que caen en 0,8 s y quedan quietas. "Total confirmado $ 12.100" (100 px) |
| **Q5** 40,6-48,3 | Walter saluda y se va hacia el portón. Medio de Óscar. Walter de espaldas frena (pausa) y se da vuelta. Óscar: "Pagame." Walter se ríe. Corte a la tablet | "Cobrado $ 12.100 ✓" · "Sin cobrar: $ 0" (110 px) |
| **Cierre** 48,3-51,4 | Óscar a cámara, manos vacías, el auto y el atril atrás; push-in suave | Tarjeta "Comentá" / "SUMA" (recuadro verde) / "y te mando cómo funciona para tu taller" · último 1,5 s: "Cada agregado, en la orden y en la cuenta" / "scalerics.com" |

**Prueba sin sonido:** "Nada más" → contador que sube → "3 horas · $ 4.800" → bidón con precinto → "Cobrado: $ 0"; después el mismo contador en pesos → "Sin cobrar: $ 0".

## Objetos 3D
- **Reusar:** taller, portón, banco, atril con tablet, celular, hatchback, los tres personajes.
- **Nuevo (poco y sin manos):**
  - **Bidón de aceite:** crema, asa, tapa navy, "ACEITE" navy ≥ 60 px en cuadro, sin marca, precinto verde. Dos estados: cerrado / abierto y volcado.
  - **Luz trasera izquierda** con dos estados (apagada gris rojiza, prendida).
  - **Limpiaparabrisas con pivote:** los del auto base son cajas fijas; sacarlos de `fusionar` y colgarlos de un grupo en su base.
  - **Caída de Walter:** se mueve el personaje entero (rota hacia atrás y baja), recortado por la puerta. No hace falta modelar el
    mecanismo. Mirar cuadro por cuadro que la cabeza no cruce el parante ni el techo.
- **Nadie agarra nada:** la llave del auto, el bidón y la tablet están siempre apoyados.
- **Continuidad:** luz trasera apagada en P1 y Q1, prendida desde P2a y Q3; precinto en toda la parte 1 y en Q1; vidrio abajo en P2a y P2c, arriba en P2d.

## Fondo y paleta
Paredes navy claro `#16243d`, zócalo crema `#efeee5`, acento verde `#5ce611`; rojo apagado solo en el rótulo de P3 y "Cobrado: $ 0".
Capa plana sobre navy `#0b1220`. Recurso principal: el contador grande arriba, que en la parte 2 pasa de "×" a pesos.

## Sonido
Todo existe en `taller-la-de-diez/assets/sfx`; no hay que buscar ninguno.
| acción | SFX |
|---|---|
| Ambiente | `calle-tramo.wav`, `bsb-neumatica.wav` lejana |
| Cortes de cámara | `whoosh-short.mp3` |
| Cada suba del contador | `pop.mp3` |
| Luz que prende | `click-soft.mp3` |
| Limpiaparabrisas | `k-cloth_1.wav` / `k-cloth_2.wav` alternados, uno por barrida |
| Bocina | `bocina.wav`, más aguda y corta |
| Respaldo que se vence / Walter que cae | `k-metal-click.wav` / `madera-golpe.wav` bajo |
| Murmullo detrás del vidrio | la voz 07 tapada |
| Pausa del bidón | música cortada seca |
| Óscar a cámara | `stinger.wav` |
| Fila que entra / total que gira | `click-soft.mp3` / `k-tick-1.wav` |
| Llega el mensaje / cada ✓ | `notification.mp3` / `cero.mp3` |
| Walter se va y frena | `paso-0..4.wav` |
| Rótulos | `pop.mp3` |

## Portada
Cuadro limpio de P1 (~2,6 s, `fondo_limpio`): Walter dándose vuelta con el índice en alto, Óscar enfrente y el bidón ACEITE, en la mitad de arriba.
`chica` "Jueves, 9:00." · `grande` "¿Ya que estás…?" · `sello` "TALLERES" · acento y sello `#5ce611` · fondo `#0b1220` · velo
"11,18,32". Copiar el `portada.json` de `taller-la-de-diez`. No usar el inserto del bidón: quema el remate.
