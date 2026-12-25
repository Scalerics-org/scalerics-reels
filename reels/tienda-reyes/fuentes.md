# tienda-reyes · fuentes

Comedia con personajes inventados y los tres Reyes Magos. No afirma estadísticas, plazos de ningún correo ni nada sobre empresas reales.
Búsquedas hechas el 25-12-2026.

## Lo que se afirma y de dónde sale
| Afirmación en el reel | Fuentes |
|---|---|
| "Reyes es el seis" (6 de enero, feriado en Uruguay) | Ley 16.805, IMPO: https://www.impo.com.uy/bases/leyes/16805-1996 · Ministerio de Trabajo: https://www.gub.uy/ministerio-trabajo-seguridad-social/institucional/derecho-laboral-uruguayo/feriados |
| "Ese no se corre." | Las mismas dos. El artículo 2 exceptúa del traslado a los feriados "correspondientes al 1° y 6 de enero": se observan el día en que caen |
| En 2027 cae miércoles | https://www.officeholidays.com/countries/uruguay/2027 · calculado con python `datetime` |
| "A los diecinueve" (Uruguay tiene 19 departamentos) | https://en.wikipedia.org/wiki/Departments_of_Uruguay · https://statoids.com/uuy.html |
| El pasto y el agua para los camellos (utilería, no se dice) | https://www.lacapital.com.ar/zoom/tradicion-reyes-magos-que-se-dejan-zapatos-recibir-regalos-el-6-enero-n10238366.html · https://www.todojujuy.com/sociedad/las-seis-tradiciones-la-noche-reyes-cual-es-la-tuya-n129932 |

- **La costumbre en Uruguay:** las dos fuentes que describen el pasto y el agua son argentinas. De Uruguay solo apareció un relato literario de
  Carmelo que nombra zapatos, pasto y camellos (https://prensamercosur.org/2024/12/29/107042-queridos-reyes-magos/). No se encontró
  una nota uruguaya que la documente. Por eso queda como utilería y no se afirma en la voz ni en la descripción.
- **Es feriado común, no de los pagos:** la página del Ministerio no lo incluye entre los pagos. El reel no dice que se cierre ni que no se trabaje.
- **Si se corriera:** por la ley, los de martes o miércoles van al lunes anterior. La flecha de Paola al lunes 11 es su deseo, no la regla.

## Envíos a todo el país (contexto, no se nombra a nadie)
- Correo Uruguayo: "Distribución de paquetería en todo el territorio nacional":
  https://www.gub.uy/tramites/paqueteria-nacional-envio-paqueteria-todo-territorio-nacional
- DAC, presencia en todo el país: https://www.forbesargentina.com/negocios/trece-envios-minuto-claves-gaston-bouvier-gerente-general-dac-mantener-cercania-cliente-boom-e-commerce-n78043
  (del resumen del buscador, no se abrió la nota; el sitio de DAC no apareció).
- Ninguna empresa aparece en pantalla y ningún plazo del reel es de ellas.

## Calendario (verificado con python `datetime`)
Miércoles 30/12/2026 · jueves 31/12 · viernes 1/1/2027 · sábado 2 · domingo 3 · lunes 4 · martes 5 · **miércoles 6** · jueves 7 · lunes 11.
**El 2 de enero es sábado:** "Rivera: llega el viernes 2", del pedido original, no existe. En el reel es "martes 5".

## Los plazos del caso (inventados: los carga Casa Pao)
La tienda no reparte sábados, domingos, 1° ni 6 de enero. La compra vale para ese día si entra antes de las 20:00.
| Días de reparto | Departamentos | Comprando mié 30 | Comprando jue 31 | Para Reyes, hasta |
|---|---|---|---|---|
| 1 | Montevideo, Canelones, San José, Maldonado (4) | jueves 31 | lunes 4 | lunes 4 |
| 2 | Salto, Paysandú, Río Negro, Soriano, Colonia, Flores, Florida, Durazno, Lavalleja, Rocha, Treinta y Tres, Tacuarembó (12) | lunes 4 | martes 5 | domingo 3 |
| 3 | **Rivera**, Cerro Largo (2) | **martes 5** | **jueves 7** | **miércoles 30** |
| 4 | **Artigas** (1) | **jueves 7** | viernes 8 | martes 29 |

El 30 llegan 18 de 19. Paola contesta un día después y Rivera pasa del 5 al 7: **la demora en contestar es lo que hace que no llegue.**

## Números del caso (inventados)
- Monopatín: $ 1.890 más envío. 41 preguntas sin contestar; 12 no esperaron: 12 × $ 1.890 = **$ 22.680**.
- Compra de los Reyes: 18 envíos + 2 para retirar (Artigas y el de Melchor).
- Panel de la parte 2: "Sin contestar: 0" y "Salen hoy: 27 pedidos". No se comparan ventas de una parte con la otra.
- Oriente 18:00 = Uruguay 12:00 (UTC+3 contra UTC-3): por eso allá es de noche y acá mediodía.

## Lo que hace el producto
Tienda online. En la ficha el cliente elige el departamento y ve qué día llega y hasta cuándo comprar; si no llega para la fecha, se lo dice antes
de pagar y ofrece retirar en el local; paga ahí. La fecha se calcula con los días de reparto, los feriados y la hora de corte **que carga el
comercio**. En la ficha se lee "Fecha estimada con los días de reparto de la tienda".
**No se promete:** que el correo cumpla, seguimiento en vivo, envío gratis, ni una compra única a 19 direcciones (en pantalla son compras
separadas, "Compra 1 de 19"). No es agente de IA.

## Tradición y marcas
Ningún diálogo, chat, rótulo ni descripción dice o sugiere quién más compra los regalos. Baltasar es el más sabio de los tres y tiene el remate; piel
morena natural, misma corona y mismo rango. Sin marcas de tienda, correo, mensajería ni juguetes.

## Voces
Gemini TTS (`herramientas/voz.mjs`): Melchor Algieba, Baltasar Iapetus, Paola Aoede, Mica Zephyr. El narrador del cartel es el audio de
`reels/tienda-paysandu` (Rasalgethi), acelerado a 1,1.

## Sonido (cada archivo que suena; todos ya estaban en otros reels del repo, ninguno sintetizado)
| archivo | dónde | origen |
|---|---|---|
| `calle.wav` | aire y local | "Small quiet street ambience", Oper8, https://freesound.org/people/Oper8/sounds/241135/ · CC0 |
| `bsb-viento.wav` | la duna | "Wind", BigSoundBank #0595 · CC0 (como en `reels/dist-vacaciones/fuentes.md`) |
| `bsb-marcador.wav` | la flecha del almanaque | "Whiteboard marker" #0807, Joseph Sardin, BigSoundBank · CC0 |
| `bsb-rueditas.wav` | el monopatín | "Trash can rolling on a road #1" #1287, https://bigsoundbank.com/trash-can-rolling-on-a-road-1-s1287.html · CC0 1.0 |
| `campanita.wav` | entran los Reyes | "Shop door bell.wav", 775noise, https://freesound.org/people/775noise/sounds/494565/ · CC0 |
| `vibra.wav` | la consulta que entra | "Cell phone vibrate, on table hard surface", SpliceSound · Freesound · CC0 1.0 |
| `stinger.wav` | el camello dice que no | "Vibraphone Transition Music Cue", DanJFilms · Freesound · CC0 1.0 |
| `cero.mp3` | dings | "[UI Sound] Approval - High Pitched Bell Synth", GabFitzgerald, https://freesound.org/people/GabFitzgerald/sounds/625174/ · CC0 1.0 |
| `k-page-turn`, `k-book_place_1`, `k-cloth_1/2`, `k-tick-1/2`, `k-tono`, `puerta-abre`, `paso-0..4` (.wav) | cuaderno, cajas, ropa, tics, "no llega", puerta, pasos | Kenney (RPG Audio, Interface Sounds, Digital Audio, Impact Sounds), kenney.nl · CC0 1.0 |
| `pop`, `whoosh`, `whoosh-short`, `click-soft`, `notification`, `glitch-1`, `key-press` (.mp3) | interfaz y cortes | biblioteca de HyperFrames del molde (sin autor individual anotado en el repo) |
| `bgm/pizzicato.wav`, `bgm/pizzicato-lleno.wav` | música | "Pizzicato Intrigue", younoise, https://freesound.org/people/younoise/sounds/569642/ · CC0 1.0 |

El camello va mudo: no se buscó un bufido real.
