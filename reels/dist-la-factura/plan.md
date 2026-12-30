# dist-la-factura · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~50,9 s estimados

**De qué trata.** Héctor pide la factura con tres facturas pegadas atrás. Rubén: "Nico. Más grande." Al otro día una lona de cuatro metros tapa el súper: "No veo nada. Se nubló." Sale, la ve, y la pide por mail. Parte 2: la factura entra en el celular, se sabe que la abrió tres veces y es viernes. Al final Rubén compra una yerba, pide la factura y le cae la lona encima.

- **Producto:** portal de clientes a medida. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,2 s + cartel 2,4 s + parte 2 24,3 s + cierre 3,0 s = 50,9 s. Parte 2 + cierre = 27,3 s (**54 %**).
- **Si la parte 1 pasa de 22,5 s:** 1) P2 baja a 0,9 s; 2) la 04 queda en "Más grande." con la mirada a Nico (y la 09 en "Más chica.").
  **Si se alarga la parte 2:** 1) Q1c baja a 3,2 s; 2) Q3c baja a 1,8 s. Tope: 52 s, sin bajar del 51 %.
- **No se tocan:** las tres hojas en el cuadro 0; la pausa antes de "Ahora sí."; la pausa antes de "¿Me la pasás por mail?"; el rótulo de plata (≥ 2,2 s); "Abierta 3 veces" (≥ 1,2 s quieto); la pausa y la caída de la lona en Q4; la lona de la yerba leíble (≥ 0,9 s) antes de "Se nubló.".
- **Regla de oro:** nadie está enojado ni se ríe. Héctor es amable y sincero siempre: no se hace el vivo, se cree sus excusas.

## Voces (Gemini TTS)
| id | voz | texto | dónde |
|---|---|---|---|
| 01-hector | Sadaltager | Rubén, ¿me pasás la factura? | P1, P3 (apagado) y Q1: mismo audio |
| 02-ruben | Algenib | ¿Otra vez? | P1b |
| 03-hector | Sadaltager | Es que sin factura no te puedo pagar. | P1b |
| 04-ruben | Algenib | Nico. Más grande. | P1b (remate) |
| 05-ruben | Algenib | ¿No la ves? | P3 |
| 06-hector | Sadaltager | No veo nada. Se nubló. | P3 (remate, apagado) |
| 07-hector | Sadaltager | Ahora sí. | P4 |
| 08-hector | Sadaltager | ¿Me la pasás por mail? | P4 (remate) |
| 09-ruben | Algenib | Nico. Más chica. | Q1 |
| 10-nico | Fenrir | ¿Más grande? | P5 (remate) |
| 11-narrador | Rasalgethi | Un portal de clientes más tarde. | cartel |
| 12-hector | Sadaltager | ¡Mirá qué chiquita! | Q1c |
| 13-hector | Sadaltager | Rubén, la factura no la vi. | Q2 |
| 14-ruben | Algenib | La abriste tres veces. | Q2t |
| 15-hector | Sadaltager | Es que quedó linda. | Q2h (remate) |
| 16-hector | Sadaltager | Igual, pago los viernes. | Q3 |
| 17-ruben | Algenib | Es viernes. | Q3 (remate) |
| 18-ruben | Algenib | Héctor, ¿me pasás la factura? | Q4 |
| 19-ruben | Algenib | Se nubló. | Q4 (remate final, apagado) |
| 20-ruben | Algenib | Comentá FACTURA y te mando cómo funciona. | cierre |

20 tomas, 22 líneas oídas. La 01 se elige por clara y simpática: suena tres veces. La 04 y la 09 se eligen **juntas**: misma música, cambia una palabra. La 18 copia la melodía de la 01. "Apagado" = pasabajos ~1,4 kHz con ffmpeg, sin perder la palabra; en P3 la primera frase puede ir más filtrada, la 06 tiene que entenderse. "Mail" escrito "meil" si la voz lo lee mal. Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_L` (P3 = P4 = Q4 = cierre un poco más cerca):** frente del súper, cámara a ~1,7 m de alto y ~7 m de la fachada, fov ~46, apuntando un poco hacia arriba. La lona ocupa el centro, entre y 300 y 1450. Los personajes adelante, uno de cada lado, de la cintura para arriba en la mitad de abajo, cabezas ≥ 170 px; no pueden tapar "FACTURA" ni el importe.
**La vereda `CAM_H` (P1):** Héctor de pecho, a la izquierda del centro; las tres hojas a la derecha y arriba, en la puerta, nítidas.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-2,1 | `CAM_H`, push-in lento | "DISTRIBUIDORAS" ~98 px hasta 1,4 s. Chip. "FACTURA" de la hoja más grande ≥ 90 px, de la mediana ≥ 60 |
| **P1b** 2,1-7,0 | Partida: Héctor arriba (con las hojas atrás), Rubén abajo de pecho, Nico a su lado. En la 04 Rubén gira la cabeza; Nico asiente | Burbujas en cada mitad |
| **P2** 7,0-8,3 | La lona se desenrolla de arriba a abajo y llena el cuadro; termina en primerísimo de "FACTURA" | Nada más. "FACTURA" ≥ 230 px |
| **P3** 8,3-13,7 | La cámara retrocede de la lona a `CAM_L` en 0,7 s y se queda. Rubén mira a la lona y a cámara, Nico orgulloso | Chip "Al otro día.". Burbujas de Héctor con franja "Héctor" (`globoTel`) y la cola hacia la lona. "$ 144.000" ≥ 110 px |
| **P4** 13,7-18,0 | Héctor aparece por el borde derecho de la lona y avanza dos pasos (1,0) · mira a los dos, levanta la cabeza (0,8) · corte a medio de Héctor con la lona desenfocada atrás para la 08 | Burbujas; en la pausa, nada |
| **P5** 18,0-21,2 | Medio de Rubén, quieto; Nico entra por el costado y ofrece la soga | Rótulo rojo apagado abajo desde el corte; "$ 144.000" ≥ 130 px |
| **Cartel** 21,2-23,6 | - | "Un portal" / "de clientes" / "más tarde…" |
| **Q1** 23,6-27,2 | La partida de P1b, misma cámara; Nico muestra el tamaño con pulgar e índice | Chip "Lunes, 9:00." |
| **Q1c** 27,2-31,0 | Celular a pantalla llena: el saldo y dos facturas (1,3) · toque: la factura crece y se abre (1,5) · Bajar PDF y tilde (1,0) | Ver "Pantallas" |
| **Q2 / Q2t / Q2h** 31,0-36,9 | Partida (1,9) · tablet a pantalla llena con la 14 (2,0) · primer plano de Héctor: los ojos al costado, la pausa y la 15 (2,0) | Chip "Viernes, 10:00." |
| **Q3 / Q3c** 36,9-42,4 | Partida (3,3) · celular: Pagar y "Pagada ✓" (2,2) | - |
| **Q4** 42,4-47,9 | `CAM_L`: Rubén al medio, en la puerta, con la yerba; Héctor a la derecha con la soga; el rollo arriba, visible (1,7) · pausa (0,7) · tirón y caída (0,9) · se lee (0,9) · 19 (1,3) | Chip "Viernes, 11:00.". Burbuja final con franja "Rubén" y la cola hacia la lona |
| **Cierre** 47,9-50,9 | Rubén a cámara; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** un hombre pide la factura con tres atrás → una lona tapa el súper → la pide por mail → $ 144.000 parados → la misma factura en un celular → "Abierta 3 veces" → "Es viernes." → Pagada ✓ → a Rubén lo tapa la factura de una yerba.

## Pantallas (textos exactos)
- **Q1c · lista:** cabecera "Distribuidora Rubén" · "Hola, Súper Héctor" (52 px) · "Tu saldo" / "$ 228.000" (≥ 150 px) · dos tarjetas de ≥ 260 px: "Factura 1048" · "$ 144.000" · "Vence el viernes" / "Factura 1055" · "$ 84.000" · "Vence en 19 días".
- **Q1c · factura abierta:** una hoja crema igual a la lona ("FACTURA" / "SÚPER HÉCTOR" / "120 cajas" / "$ 144.000") y dos botones: "Bajar PDF" (navy) y "Pagar" (verde). Después: "PDF bajado ✓". Rótulo: "Cada factura aparece sola".
- **Q2t · tablet:** "Súper Héctor · Factura 1048" · "Abierta" / "3 veces" (≥ 200 px, verde) · "Lunes 9:02 · Martes 13:40 · Jueves 23:15" (≥ 48 px) · abajo "Reenvíos de la semana: 0".
- **Q3c:** "Factura 1048" · "Vence hoy" · "$ 144.000" · botón "Pagar" → "Pagada ✓" (≥ 180 px) · "Tu saldo: $ 84.000".
Sin menú, sin RUT, sin QR, sin la palabra "e-Factura" ni nada que imite un comprobante oficial.

## Objetos 3D
**Base: copia de `reels/dist-es-urgente`** (`partes/src/01` a `08`, `personajes.js`, scripts `mk.sh`, `pk.sh`, `snap.sh`, `pasada*.sh`, `paso10.sh`; se edita `partes/src/` y se arma con `mk.sh`).
- **Ya está:** la fachada `SUPER` (`02-lugares.js` 98-157: puerta de vidrio, toldo, cartel, techo a 4,6 m); el depósito, las filas y carteles (fondo de Rubén); la partida (`PARTIDA`, `COSTURA`); celular (`celT`, `CELU`, `marco`) y tablet (`marcoTab`, la de la mano); `crearManoToque`, `crearAgarre`; `globoTel`; Rubén, Nico y Héctor con sus poses; el mate.
- **Sacar:** el muro, las etiquetas, el rincón con telaraña, Graciela y la rotisería, Darío, el Ruso.
- **Nuevo, poco:**
  - **Las tres hojas:** planos crema en la puerta (0,3 / 0,5 / 0,8 m de ancho) con el mismo lienzo, un poco torcidas, con cinta.
  - **La lona:** un plano de ~3,4 × 3,9 m con 24 segmentos de alto, colgado del borde del techo y **por delante del toldo** (z ≈ `FZ + 1,4`), con dos brazos navy y un caño abajo. Se desenrolla por función del tiempo: alto visible 0→1 y un cilindro arriba que se achica; al final, una onda chica que se apaga. Dos lienzos: factura de Héctor y, del revés, la de la yerba. Sin simulación de tela.
  - **La soga** al costado, y **el paquete de yerba** (caja verde apagado y crema, "YERBA", sin marca).
- **Continuidad:** en P3, P4 y Q4 la puerta queda tapada. En Q1 y Q2 la puerta está limpia. En Q4 el rollo se ve arriba desde el corte. Atrás de la lona nadie se dibuja (visible = false), salvo cuando Héctor sale.

## Fondo y paleta
`dist-es-urgente` fue depósito navy con piso crema. Este vive en la vereda: **fachada navy claro, piso gris claro y la lona crema enorme con letras navy**: el feed cambia de una mancha roja a una hoja crema gigante. Rojo apagado solo en el rótulo de P5; verde solo en la parte 2. Recurso principal: el tamaño.

## Sonido
La música se corta en la pausa de P4 y en la de Q4.
| acción | SFX |
|---|---|
| La lona cae (P2 y Q4, **el mismo**) | `k-cloth_1.wav` + `k-cloth_2.wav` (en otros reels del repo) + `whoosh.mp3`; al tope, `k-book_place_1.wav` |
| Notificación de Héctor / toques / tildes | `notification.mp3` / `click-soft.mp3` / `cero.mp3` |
| La factura se abre / PDF | `papel.wav` |
| Rótulo de plata / fin de P5 | `glitch-1.mp3` / `stinger.wav` |
| Pasos de Héctor / vereda / mate | `paso-0..4.wav` / `calle-tramo.wav`, muy bajo / `sorbo.wav` |
| Cortes | `whoosh-short.mp3` |

## Riesgos para construcción
- **Las tres FACTURAS leíbles en el cuadro 0** con Héctor adelante: probarlo primero. Si no entran las tres, dos, y la grande bien grande.
- **La lona contra el toldo y el cartel:** va por delante de los dos; que no los atraviese al ondular (onda ≤ 3 cm).
- **P3 con la cara de Rubén grande y la lona entera** compiten. Si no da, la lona se corta abajo (de la cintura de los personajes para abajo no hay texto) antes que achicar a Rubén.
- **Que se entienda que Héctor está atrás:** la cola de la burbuja sale de la lona, y dos golpecitos de la mano la abultan apenas (onda local). Si no queda bien, solo la burbuja.
- El celular al oído no puede tapar la boca de Héctor; Rubén en Q2 lleva mate y tablet: usar la pose de Q4r de la base, y el altavoz.
- La lona del revés no puede verse espejada: es otro lienzo, no la cara de atrás.

## Portada
Cuadro limpio de P3 (~12,5 s; `fondo_limpio`, sin burbujas, chip ni logo): Rubén y Nico adelante, la lona "FACTURA" tapando el súper, en la mitad de arriba.
`chica` "Por quinta vez." · `grande` "¿Y la factura?" · `sello` "DISTRIBUIDORAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Para la portada, mover la cámara si hace falta: la palabra FACTURA de la lona entera y por debajo de y 285.
