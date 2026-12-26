# dist-la-nuestra · plan · DISTRIBUIDORAS, dolor + solución (3D real), ~51 s estimados

**De qué trata.** Nico y Nati, de la misma distribuidora, visitan a Graciela en días distintos. Ella cuenta que vino otro; cada uno llama a Rubén, y Rubén ordena bajar el precio las dos
veces. El viernes uno festeja y la otra se lamenta por la misma venta. Parte 2: el sistema le avisa a Nati que ese cliente es de Nico, y ella va por uno de la competencia.

**Lo construido difiere de este plan (r2; mandan `guion.txt` y `assets/tiempos3d.js`):** 52,67 s · la 06 va sin "Bajale." y la 14 no está · el atril muestra "$ 540" tachado desde el cuadro 0 · la cuenta es "40 bidones a $ 420 /
Lista $ 540: − $ 4.800" · el apretón de manos tiene plano propio (P2d) · Q4 y Q5s son partidas · el panel dice "Clientes con dos vendedores", "20" tachado y "0" · el cierre se dice "Comentá vendedores y te mando cómo funciona." ·
portada "Perdimos a Graciela." / "¿Quién fue?".

- **Producto:** CRM con cartera asignada. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,9 s + cartel 2,1 s + parte 2 23,0 s + cierre 3,0 s. Parte 2 + cierre = 26,0 s (**51 %**).
- **Si la parte 1 se alarga:** 1) P2c baja a 0,9 s; 2) el "Bajale." de la 06 se corta y queda "A ver quién se funde primero.".
  **Si se alarga la parte 2:** 1) sale la 17 y Q4 queda sin voz, en 2,2 s; 2) sale la 14 y el inserto del pedido pasa debajo de "La nuestra.". Tope: 53 s.
- **No se tocan:** las dos pausas alrededor de "¿Qué otra?"; el rótulo de plata (≥ 2,4 s); el aviso ámbar (≥ 1,3 s quieto); "La de verdad."; "Había que probar.".

## Voces (Gemini TTS)
| id | quién | voz | texto | tono | dónde |
|---|---|---|---|---|---|
| 01-graciela | Graciela | Gacrux | Vino una chica. Me lo deja a menos. | cuenta una novedad, amable, sin regatear | P1; la primera frase, también en Q2 |
| 02-nico | Nico | Fenrir | Jefe, hay otra distribuidora. | bajito, al teléfono, alarmado | P1 |
| 03-ruben | Rubén | Algenib | Bajale el precio. | seco, automático | P1 |
| 04-graciela | Graciela | Gacrux | Vino un muchacho. | igual que la 01 | P2 |
| 05-nati | Nati | Callirrhoe | Jefe, hay otra distribuidora. | calcada de la 02 | P2 |
| 06-ruben | Rubén | Algenib | Bajale. A ver quién se funde primero. | picado, disfrutándolo | P2 |
| 07-nico | Nico | Fenrir | ¡Jefe! Le saqué Graciela a la otra. | triunfal | P3 |
| 08-nati | Nati | Callirrhoe | Jefe… la otra me sacó a Graciela. | derrotada, sincera | P3 |
| 09-ruben | Rubén | Algenib | ¿Qué otra? | despacio, ya sospecha | P3 y Q3 |
| 10-nico | Nico | Fenrir | La nuestra. | neutro, chiquito; tiene que servir para Q2 | P3 (remate) y Q2 |
| 11-ruben | Rubén | Algenib | Corrimos solos. Y salimos segundos. | grave, sin enojo, 0,3 s entre las dos | P4 |
| 12-graciela | Graciela | Gacrux | Rubén, ¿quién viene el lunes? | encantada | P5 y Q5 |
| 13-narrador | Narrador | Rasalgethi | Un sistema de clientes más tarde. | reusar `dist-cartera/assets/voice/narrador.wav` | cartel |
| 14-graciela | Graciela | Gacrux | Mejor. No sabía a cuál llamar. | aliviada | Q2 |
| 15-nati | Nati | Callirrhoe | Te atiende Nico. Le aviso. | cordial | Q1 |
| 16-nati | Nati | Callirrhoe | ¡Jefe! Le saqué Walter a la otra. | triunfal, calcada de la 07 | Q3 |
| 17-ruben | Rubén | Algenib | Ahora sí. Salimos primeros. | satisfecho, contenido | Q4 |
| 18-nati | Nati | Callirrhoe | La de verdad. | orgullosa, pausada | Q3 (remate) |
| 19-ruben | Rubén | Algenib | Nico. Al mismo precio. | cordial y firme | Q5 |
| 20-graciela | Graciela | Gacrux | Había que probar. | divertida | Q5 (remate) |
| 21-ruben | Rubén | Algenib | Comentá VENDEDORES y te mando cómo funciona para tu distribuidora. | a cámara | cierre |

21 tomas (una reusada de otro reel) y cuatro que suenan dos veces (01 en parte, 09, 10, 12). La 01 necesita ≥ 0,25 s de silencio después de "chica." para poder cortarla.
Riesgos de pronunciación: "saqué", "sacó", "Comentá" (agudas) y "Bajale" (grave: "bajále"). Nati: fallback Leda.

## Plano por plano
Burbujas y chips ≥ 44 px; rótulos ≥ 46 px; textos del celular y del panel ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,2 | 3/4 del mostrador: Graciela atrás, a la derecha; Nico adelante, a la izquierda; al centro el bidón y el atril. Push-in corto. A los 2,3 s, partida: arriba Nico, girado para que Graciela no oiga; abajo Rubén. Vuelve al mostrador para el cambio de precio | "DISTRIBUIDORAS" ≥ 130 px hasta 1,5 s, sin tapar caras ni atril. Chip "Miércoles.". Atril "$ 510" → "$ 480" |
| **P2** 5,2-10,6 | El MISMO encuadre, corte seco. Primero la carpeta que cae sobre el mostrador (0,5 s legible), después Nati. Partida igual que P1; Rubén se inclina hacia adelante | Chip "Jueves.". Atril "$ 480" → "$ 450" |
| **P2c** 10,6-11,8 | El MISMO encuadre: Nico y Graciela se dan la mano | Chip "Viernes.". Atril "$ 420". Rótulo "Nos cuesta $ 470" |
| **P3** 11,8-18,6 | Oficina, general: la puerta al fondo, Rubén de frente en el escritorio. Nico entra; Nati aparece detrás. Plano a dos: se miran y bajan la vista a las carpetas. Primer plano de Rubén en la 09; vuelta al plano a dos en la 10 | Chip "Viernes, 18:00." |
| **P4** 18,6-21,2 | Primer plano de Rubén, el mate quieto a medio camino | Burbuja en dos tiempos. Abajo, los dos renglones de plata; el segundo a los 0,7 s, "− $ 96.000" ≥ 100 px |
| **P5** 21,2-22,9 | El celular en primer término sobre el escritorio; los tres atrás, mirándolo | Pantalla: "Rotisería Graciela". La cola de la burbuja va al celular |
| **Cartel** 22,9-25,0 | - | "Un sistema" / "de clientes" / "más tarde…" |
| **Q1** 25,0-30,6 | El mostrador, Nati llega (0,9 s). Celular a pantalla llena, un pulso verde marca los toques (ficha 0,6 · aviso ámbar 1,4 · avisado 0,4 · Bar Walter 0,8). Vuelta al mostrador en la 15 | Chip "Martes.". Atril "$ 540". Rótulo verde |
| **Q2** 30,6-36,2 | El encuadre EXACTO del cuadro 0. Primer plano de Nico en "La nuestra.". Inserto del pedido | Chip "Miércoles.". Atril "$ 540", no cambia nunca |
| **Q3** 36,2-41,0 | Los mismos tres planos de P3 | Chip "Viernes, 18:00." |
| **Q4** 41,0-43,8 | Push-in al monitor | Panel del guion; el "0" ≥ 200 px. Rótulo verde |
| **Q5** 43,8-48,0 | El encuadre de P5; en la 20, partida: Graciela arriba en la rotisería, Rubén abajo | - |
| **Cierre** 48,0-51,0 | Rubén a cámara; atrás, Nico y Nati | Tarjeta del guion |

**Prueba sin sonido:** $ 510 → 480 → la misma carpeta → 450 → 420 (cuesta 470) → uno festeja, la otra no → "La nuestra." → − $ 96.000 → "Ya la atiende Nico" → $ 540, Pedido ✓ → "La de verdad." →
Con dos vendedores: 0. Se entiende entero.

## Objetos 3D
**Base: copia de `reels/dist-descuento`** (`assets/tres.js`): ya tiene la rotisería de Graciela (`ROT`, `MOSTR`, spiedo, celular en soporte), la oficina vidriada con puerta y monitor, la pantalla
partida con dos cámaras, `crearCel`, `crearManoCel`, avatares, globos y rótulos.
- **`personajes.js`:** el de `dist-licencia`. Nico es `ELENCO.empleado`; Graciela, `ELENCO.clienta`. Los scripts (`mk.sh`, `pk.sh`, `snap.sh`, `paso10.sh`), también los de `dist-licencia`.
- **La carpeta:** `carpeta` de `dist-camion`, agrandada, navy con etiqueta crema "DISTRIBUIDORA RUBÉN" (≥ 60 px en el cuadro de P2).
- **Sacar:** stickers, pilas de cajas y fajos, Héctor y su vereda, camión, depósito en grúa.
- **Nuevo:**
  - **Nati** (`nati`), ~30: partir de `jimena`, con `coletaAlta`, pelo castaño rojizo y **la misma camisa verde de mangas cortas y pantalón navy que Nico**. Es el uniforme: la pista del reel.
  - **Graciela lleva también camisa verde:** acá va con blusa crema y delantal navy, para que solo los vendedores estén de verde.
  - **El bidón de 5 L:** amarillo translúcido, asa y tapa verde, etiqueta crema "ACEITE 5 L". Alto como la cabeza de un personaje.
  - **El atril de precio:** pizarra navy sobre el mostrador, tiza crema, "Bidón 5 L" y el número ≥ 110 px. Al cambiar: el viejo se tacha, el nuevo entra con pop. De $ 450 para abajo, en rojo apagado.
  - **Pantallas:** ficha con aviso ámbar, comercio cercano, pedido, panel.

## Fondo y paleta
Rotisería clara (azulejo blanco, guarda verde, spiedo cálido) contra oficina navy de tardecita. Verde `#5ce611` en uniforme, rótulos de la solución, tildes y el "0"; rojo apagado solo en el atril
bajo el costo y en los rótulos de plata; ámbar solo en el aviso. Recurso principal: el mismo encuadre con el precio que baja.

## Sonido
Música seca después de "¿Qué otra?" las dos veces, y en la pausa antes de "Había que probar.".
| acción | SFX |
|---|---|
| Rotisería | `chisporroteo.wav`, muy bajo |
| Cambio de día | `whoosh-short.mp3` |
| La carpeta cae | `k-book_place_1.wav` |
| El precio cambia | `bsb-fibron.wav` + `pop.mp3`; el de $ 420, `glitch-1.mp3` |
| Entran a la oficina | `puerta-abre.wav`, `paso-0..4.wav` |
| Plata | `impact-bass-1.mp3`, bajo |
| Suena el celular | `vibra.wav` |
| Aviso ámbar / toques / avisado y pedido | `notification.mp3` / `click-soft.mp3` / `cero.mp3` |

## Riesgos para construcción
- **La carpeta y el uniforme tienen que verse en P2.** Si el que mira no entiende ahí que Nati es de la misma distribuidora, "La nuestra." llega de la nada.
- P1, P2, P2c, Q1 y Q2 son el mismo encuadre al milímetro: solo cambian el vendedor, el chip y el atril.
- En P1 y P2 no puede leerse "Graciela" del lado de Rubén (pantalla de llamada: "Nico", "Nati").
- El atril no se toca con la mano: el número cambia solo, para no atravesar dedos.
- La puerta de la oficina: que Nati no atraviese a Nico al entrar. Nico da un paso al costado antes.
- La carpeta contra el pecho de Nati: que no atraviese brazos ni tape la boca.
- P4: rótulo abajo y burbuja arriba, nunca sobre la cara ni el mate.
- "VENDEDORES" tiene diez letras: medir el recuadro verde dentro del 80 % seguro.

## Portada
Cuadro limpio de P3 (~14,8 s, `fondo_limpio`, sin burbujas ni logo): Nico festejando, Nati derrotada y Rubén entre los dos, en la mitad de arriba, con las dos carpetas iguales a la vista.
`chica` "Nos bajan el precio." · `grande` "¿Quién fue?" · `sello` "DISTRIBUIDORAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
No poner "La nuestra" en la portada: quema el remate.
