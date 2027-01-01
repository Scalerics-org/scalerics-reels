# dist-los-cajones · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~52,6 s estimados

**De qué trata.** "¿Y mis cajones?" "¿Qué cajones?", y Héctor está sentado en uno. Graciela se hizo la mesa; Walter, la barra. Nico compra 120 usados: "ya vienen con tu nombre". Parte 2: el Ruso cuenta doce, Walter recibe el aviso y la barra vuelve al camión. Al final Héctor viene por el suyo: Rubén lo usa de asiento.

- **Producto:** sistema a medida de envases retornables. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,4 s + cartel 2,4 s + parte 2 25,8 s + cierre 3,0 s = 52,6 s. Parte 2 + cierre = 28,8 s (**55 %**).
- **Tope: 53 s, sin bajar del 51 %.**
  **Si la parte 1 pasa de 21,8 s:** 1) la 04 queda en "Ojo con la mesa."; 2) los dos sentados de P1 bajan a 0,6 s; 3) sale la 08 "¿A cuánto?".
  **Si se alarga la parte 2:** 1) Q4 baja a 1,7 s; 2) Q3c pierde "Confirmado por Walter ✓" y baja a 1,6 s.
- **No se tocan:** el cajón RUBÉN legible en el cuadro 0; la pausa antes de "Vení, sentate."; el giro de los cajones en P4; el rótulo de plata (≥ 2,2 s); "20 cajones" (≥ 1,2 s quieto); la pausa y la bajada de cámara de Q5.
- **Regla de oro:** nadie esconde nada y nadie se enoja. **Ningún personaje dice nunca "estás sentado en uno".** Lo ve el que mira.

## Voces (Gemini TTS)
| id | voz | texto | dónde | tono |
|---|---|---|---|---|
| 01-ruben | Algenib | ¿Y mis cajones? | P1 y P2 (mismo audio) | pregunta de trabajo, cansado; ca-JO-nes |
| 02-hector | Sadaltager | ¿Qué cajones? | P1 | curiosidad sincera, cero picardía |
| 03-hector | Sadaltager | Vení, sentate. | P1 | hospitalario; ve-NÍ, sen-TA-te |
| 04-graciela | Gacrux | Ni uno, Rubén. Ojo con la mesa. | P2 | segura; la segunda frase lo cuida a él |
| 05-walter | Umbriel | ¿Viste la barra? Es reciclada. | P3 | orgulloso |
| 06-ruben | Algenib | Ya la conocía. | P3 (remate) | seco, sin ironía marcada |
| 07-nico | Fenrir | Jefe, conseguí cajones. Usados. | P4 | contento; pausa corta antes de "Usados" |
| 08-ruben | Algenib | ¿A cuánto? | P4 | corto, desconfiado |
| 09-nico | Fenrir | ¡Y ya vienen con tu nombre! | P4 (remate) | entusiasmado de verdad |
| 10-narrador | Rasalgethi | Un control de cajones más tarde. | cartel | caricaturesco, arrastra "más taaarde" |
| 11-ruso | Zubenelgenubi | Tenés doce cajones. | Q1 | lee, neutro |
| 12-hector | Sadaltager | Yo cuento once. | Q1 | amable, seguro |
| 13-ruso | Zubenelgenubi | Parate, Héctor. | Q1 (remate) | tranquilo; pa-RA-te |
| 14-walter | Umbriel | ¿Veinte? ¿Dónde? | Q2 | sorpresa sincera; pausa en el medio |
| 15-walter | Umbriel | ¿Te llevás la barra? | Q3 | un poco de pena; lle-VÁS |
| 16-ruso | Zubenelgenubi | Es retornable. | Q3 (remate) | informa, cayendo |
| 17-hector | Sadaltager | Rubén, ¿y mi cajón? | Q5 | la misma música que la 01 |
| 18-ruben | Algenib | ¿Qué cajón? | Q5 | la misma música que la 02 |
| 19-ruben | Algenib | Vení, sentate. | Q5 (remate final) | copia la 03, más grave |
| 20-ruben | Algenib | Comentá CAJONES y te mando cómo funciona. | cierre | a cámara, cálido |

20 tomas, 21 líneas oídas. Base de cada voz: `dist-quien-firmo/partes/lineas.tsv` (Rubén, Héctor, Nico, Ruso); Graciela, `dist-es-urgente/partes/lineas.tsv`; Walter, `taller-salgo-manana/partes/lineas.tsv`, con "dueño de un bar".
Se eligen **juntas** 02 con 18, y 03 con 19: si no suenan a la misma respuesta, se pierde el final. La 05 y la 16 tienen que dejar limpias "reciclada" y "retornable". Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre `CAM_S` (P1 = Q1 y, con otros cajones, el final de Q5):** cámara baja, a ~1,15 m, a ~2,6 m, fov 46. Dos lugares: izquierda (Héctor, sentado) y derecha (el que llega, parado). El cajón-asiento abajo a la izquierda, de frente, **"RUBÉN" ≥ 300 px de ancho**, sin piernas delante: Héctor con los pies a los costados o las rodillas giradas hacia el centro.
**La barra `CAM_B` (P3 = Q3):** de frente, general. **El depósito `CAM_D` (P4 = Q5):** medio de Rubén, cortado en la cintura.
Burbujas ≥ 48 px; chips ≥ 44 px; rótulos ≥ 46 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,2 | `CAM_S`, push-in leve. 01 (1,2) · 02 (1,0) · pausa (0,6) · el pie acerca el cajón, 03 (1,1) · corte al mismo encuadre: los dos sentados, pasa el mate (0,9) | "DISTRIBUIDORAS" ~98 px hasta 1,4 s. Chip |
| **P2** 5,2-9,6 | Medio de Graciela y Rubén con la mesa en primer término, 01 (1,2) · la mano, la mesa se mueve, 04 (2,3) · la cámara baja al costado de la mesa (0,7) | Chip. "RUBÉN" ≥ 200 px al bajar |
| **P3** 9,6-14,2 | Walter de pecho, los codos abajo, fuera de cuadro; 05 (2,2) · retrocede a `CAM_B` desde "Es reciclada" (0,7) · pausa (0,5) · Rubén de 3/4, 06 (1,1) | Chip |
| **P4** 14,2-21,4 | `CAM_D`: Rubén adelante a la derecha, Nico a la izquierda, la pared de cajones atrás. 07 (2,4) · 08 (0,8) · Nico gira el de arriba, 09 (1,8) · giran las filas (0,5) · Rubén quieto | Chip. Rótulo rojo apagado desde que terminan de girar: "$ 48.000" ≥ 130 px |
| **Cartel** 21,4-23,8 | - | "Un control" / "de cajones" / "más tarde…" |
| **Q1** 23,8-28,8 | `CAM_S` con el Ruso. 11 (1,4) · Héctor gira la cabeza, los números, 12 (1,4) · pausa (0,6) · 13 (1,0) · se para (0,6) | Chip. Números ≥ 70 px sobre cada cajón; el "12" verde ≥ 150 px |
| **Q1c** 28,8-30,9 | Celular a pantalla llena, un toque | "12 cajones" ≥ 190 px |
| **Q2** 30,9-35,2 | Celular (2,4) · Walter de pecho, 14 (1,2), mira sus codos (0,7) | Chip. "20 cajones" ≥ 190 px |
| **Q3** 35,2-39,2 | `CAM_B`: la barra baja de a filas (1,0), 15 (1,3), 16 (1,0), el codo en el aire (0,7) | Chip |
| **Q3c** 39,2-41,2 | Celular del Ruso | "Walter tiene 12" ≥ 120 px |
| **Q4** 41,2-43,2 | Tablet, push-in | "138" ≥ 260 px |
| **Q5** 43,2-49,6 | `CAM_D`: entra Héctor, 17 (1,5) · 18 (0,9) · pausa con la cámara bajando al cajón crema (0,9) y volviendo (0,4) · el pie, 19 (1,1) · corte a `CAM_S` en el depósito: los dos sentados, pasa el mate (0,9) | Chip. "SÚPER HÉCTOR" ≥ 300 px |
| **Cierre** 49,6-52,6 | Rubén a cámara, sentado; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** pregunta por sus cajones a uno sentado en uno → la mesa → la barra → 120 comprados, $ 48.000, ya eran de él → 11… y 12 → aviso "20 cajones" → la barra se va en la zorra → 138 volvieron → Rubén sentado en el de Héctor.

## Pantallas (textos exactos)
1. **Celular de Héctor (Q1c):** "Distribuidora Rubén" · "Súper Héctor" · "Tenés" · **"12 cajones"** · [Confirmar] → "Confirmado ✓".
2. **Celular de Walter (Q2):** "Distribuidora Rubén" · franja verde "Aviso automático" · burbuja "Hola, Walter. El lunes pasa el Ruso." · "Para devolver:" · **"20 cajones"**.
3. **Celular del Ruso (Q3c):** "Bar Walter" · "Se lleva" / "20 vacíos" · "Deja" / "12 llenos" · **"Walter tiene 12"** · "Confirmado por Walter ✓".
4. **Tablet (Q4):** "Cajones · esta semana" · "Para devolver: 140" · "Volvieron" / **"138"** · "Panadería Rosa: 2 · Avisada" · "Comprados este mes: 0".

## Objetos 3D
**Base: copia de `reels/dist-es-urgente`** (`partes/src/01` a `08`, `assets/personajes.js`, scripts `mk.sh`, `pk.sh`, `snap.sh`, `pasada*.sh`, `paso10.sh`). Ya tiene el depósito, la vereda del súper, la rotisería y a Rubén, Nico, el Ruso, Héctor y Graciela con el código partido.
| cosa | archivo |
|---|---|
| Depósito `DEP` y cajas instanciadas `cajasInst` | `dist-es-urgente/partes/src/02-lugares.js:15` y alrededores |
| Fachada del súper `SUPER`; la fruta y los canastos | `dist-es-urgente/partes/src/02-lugares.js:98` y `:142` |
| `crearLocal` y la rotisería; el bar es otro local con letrero "WALTER" / "BAR" | `dist-es-urgente/partes/src/02-lugares.js:166` y `:179`; colores del bar en `dist-licencia/partes/src/02-calle.js` (`L_WAL`) |
| Celular y tablet a pantalla llena, `marco`, `marcoTab`, `pulsoV` | `dist-es-urgente/partes/src/05-pantallas.js:7-27` (dibujos nuevos) |
| Mate, `crearCel`, mano que toca, agarre de tablet | `dist-es-urgente/partes/src/04-objetos.js:96-140` |
| Zorra de dos ruedas | `dist-una-caja/partes/src/02-lugares.js:76` (`crearZorra`) |
| Campera de Héctor corregida | `dist-la-factura/partes/src/06-poses.js:29-40` |
| Walter sin corbata | `ferreteria-la-medida/partes/src/05-escena.js:28` |
| Sentarse en algo bajo | `taller-el-repuesto/assets/tres.js:1142` y `:1164-1167` (`Y_CAJA`, la caja de Óscar) |
| Pararse de un asiento, con resorte | `estetica-estoy-llegando/partes/src/06-poses.js:32` (`enBanco`) |
| Planta con hojas | `taller-hoy-paso/partes/src/04-mundo.js:36` (`crearPlanta`) |

- **Sacar:** el muro, las etiquetas URGENTE, las filas y carteles de días, el rincón con telaraña, Darío, el pallet de Héctor, la transpaleta.
- **Nuevo:**
  1. **EL CAJÓN (lo primero; es el reel).** ~0,50 × 0,38 × 0,38 m. Marco de plástico con esquinas redondeadas, borde superior grueso, dos ranuras de agarre y **una cara grande y lisa con el nombre** en Lexend 800. Dos materiales: navy `#1f3254` con letras crema y franja verde (RUBÉN), crema `#efeee5` con letras navy (SÚPER HÉCTOR). La cara de atrás, lisa, para P4. Una geometría, `InstancedMesh`.
  2. **La mesa:** ocho cajones (2 × 2 × 2), una tabla y un mantel crema y verde, rígido, que tapa solo la mitad de arriba. Se mueve 2 cm.
  3. **La barra:** 5 × 3 cajones + tabla angosta de madera; dos banquetas de dos y el macetero. Por filas, para poder sacarlas: cada fila sale en arco hacia la zorra según `t`.
  4. **La pared del depósito:** 15 × 8 = 120. En P4 cada fila gira 180° sobre su eje vertical, con 0,06 s de diferencia. Separarlos lo justo para que no se atraviesen al girar.
  5. **Los 12 llenos** (opcional, Q3): picos de botella lisos, cilindros instanciados verde oscuro con tapa crema.
- **Continuidad:** en P1 y Q1, los mismos doce cajones: diez en la exhibición (2 filas de 5), el que Héctor acerca (el 11, libre en Q1) y el asiento (12). En Q5 Rubén ya está sentado en el crema **desde P4**: mismo objeto, misma posición. Después de Q3 no queda ningún cajón en el bar.

## Fondo y paleta
Las últimas distribuidoras: fachada navy claro con lona crema (`la-factura`), depósito navy (`es-urgente`), playa de carga navy (`una-caja`). Este va al revés: **todo el fondo claro y cálido, y el navy solo en los cajones**, para que se cuenten de un vistazo.
- Súper: fachada crema `#efeee5` (hoy es navy: cambiar `fm`), toldo verde apagado. Rotisería crema cálido. Bar verde salvia claro `#cfdcc4`. Depósito: pared gris claro `#cfd6de`, piso crema.
- Ropa de Rubén: la camisa navy se confunde con los cajones. Que nunca quede delante de la pared sin aire o sin contraluz; si no alcanza, pared del fondo de cajones 15 % más clara.
- Verde `#5ce611` en la franja del cajón, el "12" y las pantallas. Rojo apagado `#c7655b` solo en el rótulo de P4.
Recurso principal: el mismo objeto, cada vez con otro uso.

## Sonido
La música se corta cuando terminan de girar los cajones (P4) y en la pausa de Q5.
| acción | SFX (todos en el repo) |
|---|---|
| Cajón que se apoya, se arrastra o se saca | `k-plastico.wav` (`dist-pediste`), **siempre el mismo** |
| Sentarse / pararse | `k-cloth_1.wav` / `k-creak.wav`, bajo |
| La mesa que se mueve | `k-book_place_1.wav`, bajo |
| Filas que giran (P4) / números de Q1 | `k-tick-1.wav`, uno por fila y por número |
| Rótulo de plata / fin de P4 / cortes | `glitch-1.mp3` / `stinger.wav` / `whoosh-short.mp3` |
| Aviso / toque / tildes | `vibra.wav` / `click-soft.mp3` / `cero.mp3` |
| La zorra / vereda / mate | `bsb-rueditas.wav` / `calle-tramo.wav`, muy bajo / `sorbo.wav` |

## Riesgos para construcción
- **Que en el cuadro 0 se lea "RUBÉN" debajo de Héctor.** Probarlo antes que nada. Si las piernas lo tapan, girar a Héctor 35° y dejar el cajón de frente. Si sigue chico, dos cajones apilados de asiento.
- **Que se sepa que Rubén es el que pregunta:** la burbuja de la 01 puede llevar la franja "Rubén" (`globoTel`, `07-escena.js:5`), y el camión no hace falta.
- **Los once tienen que contarse de verdad.** Nada de cajones tapados por Héctor ni por el Ruso.
- Piernas y pollera: Graciela siempre parada. Nadie más que Héctor y Rubén se sienta.
- P3 cerrado: que no asome ningún cajón antes de retroceder.
- En P4 el cajón crema **no se ve**; si asoma, que no se lea. En Q5 el encuadre es el mismo.
- Q3: la última fila sale de abajo de la tabla; la tabla queda apoyada contra la pared, no flotando. El codo de Walter en el aire, 0,7 s, sin temblar.
- Nada de colores rojos, azules vivos ni amarillos en cajones o botellas: recuerdan marcas.

## Portada
Cuadro limpio de P1 (~1,8 s, `fondo_limpio`, sin rubro, burbujas, chip ni logo), con cámara propia: Héctor sentado en el cajón "RUBÉN", con el mate, y Rubén parado al lado, serio; todo en la mitad de arriba y el nombre del cajón por encima del título. No mostrar la barra ni el cajón crema.
`chica` "Te los dejé acá." · `grande` "¿Y mis cajones?" · `sello` "DISTRIBUIDORAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `dist-la-factura` y cambiar `t` y textos.
