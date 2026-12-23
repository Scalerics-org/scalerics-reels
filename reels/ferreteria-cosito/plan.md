# ferreteria-cosito · plan · FERRETERÍAS, dolor + solución (3D real), ~49,3 s estimados

**De qué trata.** Lunes 9:20. Susana pide "el cosito del coso", Nahuel (empleado nuevo) no sabe qué es y llama a Gustavo, que está en
el dentista con la boca dormida. Gustavo lo dice bien, la dentista lo traduce bien, y Nahuel trae un flotador: el de la pileta. Parte 2:
busca "cosito", elige por la foto, va a la gaveta y vende los dos flotadores. En el dentista el celular no suena, hasta que la que
pide un cosito es la dentista.

- **Producto:** sistema a medida de productos. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 21,6 s + cartel 2,5 s + parte 2 22,0 s + cierre 3,2 s = 49,3 s. Parte 2 + cierre = 25,2 s (**51 %**).
- **Si se alarga la parte 1:** 1) sale "Le pregunto a Gustavo." (corte directo al celular que vibra); 2) sale "¿Joa?"; 3) el inserto de
  la libreta baja a 2,0 s. **Si se alarga la parte 2:** 1) sale "Qué raro. Hoy no lo llaman." (queda el rótulo); 2) sale "Gaveta ciento quince."
  (se lee en la ficha). Tope 52 s y la solución nunca por debajo del 50 %.
- **No se tocan:** la pausa con el aro en el mostrador (≥ 0,9 s, sin música); "Ahí hago pie."; la ficha (≥ 1,8 s); la pausa antes del
  murmullo (≥ 0,7 s); "Justo eso no se le entendió."
- **Nadie queda mal:** Nahuel trae exactamente lo que le dijeron; Gustavo atiende hasta anestesiado; la dentista entiende todo; Susana es cariñosa.
- **El empleado no es Tito:** Tito es el albañil cliente de la serie (motivo en `ganchos.md`).

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-susana | Susana | Vindemiatrix | ¿Tenés el cosito del coso? | P1 **y Q1 (mismo audio)** | segura, como si fuera un nombre técnico |
| 02-nahuel | Nahuel | Zubenelgenubi | ¿Qué coso? | P1 | servicial, atento, sin burla |
| 03-susana | Susana | Vindemiatrix | El del cosito. | P1 | aclarando lo obvio |
| 04-nahuel | Nahuel | Zubenelgenubi | Le pregunto a Gustavo. | P1 | decidido, bajito |
| 05-gustavo | Gustavo | Alnilam | ¿Joa? | P2 | "hola" con la boca dormida, lengua pesada |
| 06-nahuel | Nahuel | Zubenelgenubi | Jefe, Susana quiere el cosito del coso. | P2, filtro de teléfono | textual, serio |
| 07-gustavo | Gustavo | Alnilam | ¡El jlotajó! | P2 | "¡el flotador!" sin poder mover los labios; se esfuerza, seguro |
| 08-nahuel | Nahuel | Zubenelgenubi | ¿El qué? | P2, filtro de teléfono | corto |
| 09-dentista | Dentista | Despina | El flotador. | P2 | sin levantar la vista, de rutina; leve filtro de barbijo |
| 10-nahuel | Nahuel | Zubenelgenubi | ¡Ah! ¡El flotador! | P2 | se le hizo la luz, contento |
| 11-susana | Susana | Vindemiatrix | Es para la cisterna, m'hijo. | P3 (remate) | dulce, después de la pausa |
| 12-susana | Susana | Vindemiatrix | Ahí hago pie. | P3 (remate) | informando, sin reírse |
| 13-gustavo | Gustavo | Alnilam | Ejtaba ahí. | P4 (remate del remate) | boca dormida, resignado, bajito |
| 14-narrador | Narrador | Rasalgethi | Un buscador de cositos más tarde. | cartel | caricaturesco |
| 15-nahuel | Nahuel | Zubenelgenubi | ¿Cuál de estos cositos? | Q1 | canchero, amable |
| 16-susana | Susana | Vindemiatrix | ¡Ese coso! | Q1 | triunfal |
| 17-nahuel | Nahuel | Zubenelgenubi | Gaveta ciento quince. | Q1 | como si lo supiera de toda la vida |
| 18-susana | Susana | Vindemiatrix | Y ese otro, para mi nieto. | Q2 | al pasar, simpática |
| 19-dentista | Dentista | Despina | Qué raro. Hoy no lo llaman. | Q3 | conversación de consultorio |
| 20-dentista | Dentista | Despina | Ya que está… ¿tiene el cosito de esta canilla? | Q3 | bajando la voz, pausa en "está…" |
| 21-dentista | Dentista | Despina | ¿Y me hace precio? | Q3 | esperanzada |
| 22-gustavo | Gustavo | Alnilam | Ñaj ñoj ñajñaj. | Q3 (remate final) | mucho más dormido que antes, haciéndose el distraído |
| 23-dentista | Dentista | Despina | Justo eso no se le entendió. | Q3 (remate final) | seca, lo agarró |
| 24-gustavo | Gustavo | Alnilam | Comentá COSITO y te mando cómo funciona para tu ferretería. | cierre | a cámara, cálido, dicción perfecta |

24 tomas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
- **05, 07, 13 y 22 no se pueden validar por STT** (va a oír cualquier cosa): se miden una vez como todas y se eligen por duración y por
  no estar vacías. Nadie puede escuchar si suenan graciosas: decirlo en el informe. Si 07 sale como letras deletreadas, probar el texto
  "¡El flotador!" con el tono "habla con la boca totalmente anestesiada, no puede mover los labios".
- **Texto de las burbujas dormidas (exacto):** "¿Joa?" · "¡El jlo-ta-jó!" · "Ejtaba ahí." · "Ñaj ñoj ñajñaj."

## Plano por plano (24 planos)
Burbujas ≥ 48 px, blancas con borde navy de 8 px (el fondo es crema); chips ≥ 44 px; rótulos ≥ 46 px; tablet ≥ 42 px y el dato clave ≥ 80 px,
medidos en el cuadro final. Una burbuja por vez.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,4 | **1)** Cuadro 0: 3/4 del mostrador: Susana en primer término a la izquierda, de 3/4 a cámara, las manos dibujando en el aire; Nahuel a la derecha; la pared de gavetas llena el fondo. **2)** Medio de Nahuel, "¿Qué coso?". **3)** Medio de Susana, junta el índice y el pulgar. **4)** Nahuel de espaldas frente a la pared, push-in | "FERRETERÍAS" ≥ 130 px (caja navy, recuadro verde), hasta 1,5 s. Chip "Lunes, 9:20.". Rótulo chico navy en el 4: "144 gavetas" (0,9 s) |
| **P2** 5,4-12 | **5)** General del consultorio, bajo: Gustavo recostado ocupa la mitad, la dentista al lado, de 3/4; el celular vibra en la bandeja. **6)** Primer plano de Gustavo con el celular: cachete y baberito, "¡El jlo-ta-jó!". **7)** Nahuel con el tubo, "¿El qué?". **8)** La dentista, de barbijo, mirando el instrumental, "El flotador."; Gustavo asiente señalándola. **9)** Nahuel, cejas arriba | Chip "Gustavo, en el dentista.". Las líneas por teléfono, con burbuja de borde punteado e ícono de teléfono |
| **P3** 12-16,4 | **10)** General del mostrador: el aro cae al centro (pop, rebota una vez) y ocupa ≥ 60 % del ancho; Susana y Nahuel atrás, a los lados. Quieto 0,9 s; solo se mueven los ojos de Susana. **11)** Primer plano de Susana detrás del aro, las dos frases | Nada en la pausa. Después, las burbujas |
| **P4** 16,4-21,6 | **12)** Inserto cenital ≥ 60 %: la libreta (2,4 s). **13)** Medio de Nahuel contra la pared: entra Gustavo con el baberito y abre la 115 justo al lado de la cabeza de Nahuel; Nahuel gira los ojos. **14)** Primer plano de Gustavo: mate, y el chorrito por la comisura al baberito; mirada a cámara | Chip "11:30.". Libreta: título "Para preguntarle a Gustavo" y cinco renglones ≥ 50 px que entran de a uno. Rótulo rojo apagado en dos tiempos: "5 clientes que se fueron: $ 3.060" / "18 mañanas así en el año: $ 55.080" |
| **Cartel** 21,6-24,1 | - | Time card verde: "Un buscador" / "de cositos" / "más tarde…" |
| **Q1** 24,1-31,9 | **15)** El mismo encuadre del cuadro 0, con la tablet en el atril. **16)** Inserto del buscador (2,2 s). **17)** Nahuel gira la tablet y Susana señala. **18)** Inserto de la ficha (2,0 s). **19)** Nahuel abre la 115 sin mirar, con la mano atrás; el flotador de cisterna entra grande al mostrador (≥ 50 % del ancho) | Chip "Otro lunes, 9:20.". **Buscador:** se escribe "cosito" → "3 cositos" y tres tarjetas con foto. Rótulo verde "Busca por el nombre que usa la gente". **Ficha:** foto · "Flotador de cisterna" · "Le dicen: cosito de la cisterna, boya" · "Gaveta 115" (100 px, verde) · "Quedan 12" · "$ 650" (90 px) |
| **Q2** 31,9-34,7 | **20)** General: el aro cuelga del exhibidor; Susana lo señala con la cabeza. A la mitad de la frase, corte a ella con el aro al hombro y el flotador en alto; la tablet, al costado | Ticket ≥ 46 px: "Flotador de cisterna $ 650" · "Flotador de pileta $ 450" · "Total $ 1.100 ✓" (1,3 s) |
| **Q3** 34,7-46,1 | **21)** El encuadre del 5: Gustavo con las manos cruzadas, el celular quieto. **22)** La dentista y, en primer término, la canilla de la pileta que gotea. **23)** Inserto del celular (1,8 s) en la mano de Gustavo. **24)** Plano a dos, fijo hasta el final: "¿Y me hace precio?", él mira el techo, murmullo, ella se levanta la lupa y lo mira; guiño a cámara | Chip "Mientras tanto…". Rótulo verde "Llamadas a Gustavo: 0" (1,4 s). **Celular:** "cosito de la canilla" → "Cartucho de canilla 35 mm" · "Gaveta 103" · "Quedan 8" · "$ 220". En la pausa, nada |
| **Cierre** 46,1-49,3 | Gustavo a cámara en su mostrador, sin baberito ni cachete, el flotador de cisterna en la mano; push-in suave | Tarjeta "Comentá" / "COSITO" (recuadro verde) / "y te mando cómo funciona para tu ferretería" · último 1,5 s: "Cada producto: foto, gaveta, stock y precio" / "scalerics.com" |

## Personajes (4)
- **Gustavo** (`ferreteria-google`, armado en su `tres.js`: chaleco navy, lápiz en la oreja). Variante dormida: baberito verde con cadenita,
  un cachete inflado (esfera de su piel pegada a la mejilla, sin costura visible) y la comisura de ese lado caída. En el sillón va sin lápiz.
- **Susana** (`ferreteria-gremio`), igual.
- **Nahuel** (nuevo, `ELENCO.nahuel`, ~22): partir de `mica` o `maxi` en proporciones; piel trigueña, pelo castaño oscuro texturado, sin
  barba, remera crema y delantal de trabajo verde `#365f28`. No puede confundirse con Nico, Maxi, Bruno ni Pepe.
- **Dentista** (nueva, `ELENCO.dentista`, ~40): partir de `ines`; ambo blanco crema con cuello verde, pelo negro recogido, **barbijo puesto**
  (el de `vete-castracion`, subido), lupa o visor arriba de los ojos y guantes. Sin boca visible: actúa con cejas, ojos y cabeza.

## Sets y objetos 3D
**Base: copia de `reels/ferreteria-google`** (mostrador, tablet en atril, mate, celular a pantalla, globo de teléfono, goteo). Scripts y mezcla
de `reels/taller-la-de-diez` (`mk.sh`, `partes/*.sh`, `paso10.sh`, `labioContorno` en `personajes.js`).
- **Reusar:** pared de cajoncitos y el cajoncito que sale hacia afuera, `crearFlotador`, `crearCartucho`, `crearSifon`, `crearBisagras` y
  `crearCanilla` (`ferreteria-encargo`); sillón, lámpara y pared de azulejos (`por-que-el-recordatorio`, ZONA D, **un solo** sillón); pose
  recostada (`estetica-sesiones`, Carolina en la camilla); barbijo y guantes (`vete-castracion`).
- **Nuevo:**
  - **Pared de gavetas:** la de 8 × 6 de `ferreteria-encargo`, repetida en tres módulos: 1-48, 49-96 y **97-144 al centro**. Así la 115
    queda en la fila 3, columna 3 (a la altura de la cabeza) y la 103 en la fila 1, columna 7. Una textura por módulo, sin 144 mallas.
  - **Flotador de cisterna:** ampliar `crearFlotador`: cuerpo de válvula de **bronce** con rosca, varilla larga y **bocha verde de marca**.
    A escala exagerada (~2×) en la mano y el mostrador. En la gaveta, 4 o 5 bochas asomando.
  - **Flotador de pileta:** toro de 70 cm, ocho gajos alternados verde y crema, válvula chica y brillo de plástico. Sin dibujos ni texto.
  - **Libreta de Nahuel:** hoja crema con renglones y letra de mano legible; la S del sifón, dibujada.
  - **Consultorio:** un sillón, bandeja con celular e instrumental simple, pileta de pared con canilla que gotea. Un fondo y un costado.
- **Continuidad:** en la parte 1 no hay tablet a la vista. El aro cuelga del exhibidor desde el cuadro 0, en un borde y sin llamar la atención;
  en Q2 está en el mismo gancho. El baberito sigue puesto en P4 y no está en el cierre.

## Fondo y paleta
Los dos últimos fueron navy claro `#16243d` con panel crema. Este va **crema de fondo**: la pared de gavetas `#efeee5` de lado a lado con
manijas y números navy, y el consultorio con azulejos blancos y crema. El navy oscuro `#0b1220` queda para el mostrador, los rótulos y
la ropa; verde `#5ce611` en la bocha, el aro, el baberito y lo resuelto; rojo apagado `#c7655b` solo en el rótulo de P4. Luz de mañana.
Las burbujas van en blanco con borde navy para no perderse sobre el crema. Para "Hechos": fondo crema, pared de gavetas.

## Sonido
| acción | SFX |
|---|---|
| Ambiente ferretería / consultorio | `calle-tramo.wav` / **FALTA: torno de dentista lejano, real, CC0** (si no aparece, `zumbido-largo.wav` de estetica-lo-de-siempre, muy bajo) |
| Cortes de cámara | `whoosh-short.mp3` |
| Marca / tono de llamada / celular que vibra | `k-tono.wav` / `bsb-tono-fijo.wav` / `vibra.wav` |
| El aro cae y rebota | `k-plastico.wav` + `pop.mp3` |
| Pausa del aro | música cortada seca |
| Libreta, cada renglón | `birome.wav` |
| Gaveta 115 sale / se cierra | `bsb-cajoncito.wav` / `bsb-cajon-cierra.wav` |
| Mate / chorrito | `sorbo.wav` / `gota.wav` × 3 |
| Mirada a cámara | `stinger.wav` |
| Tecleo / tarjetas / elegir | `bsb-teclas.wav` / `pop.mp3` / `click-soft.mp3` |
| Flotador de cisterna al mostrador | `k-metal-medio-1.wav` |
| Ticket ✓ | `cero.mp3` |
| Canilla que gotea (Q3) | `gota.wav`, pareja; se calla en la pausa del precio |
| Rótulos | `pop.mp3` |

## Portada
Cuadro limpio del 0,9-1,8 s (`fondo_limpio`): Susana con las manos en el aire y Nahuel frente a la pared de gavetas, en la mitad de arriba.
`chica` "Lunes, 9:20." · `grande` "¿Qué coso?" · `sello` "FERRETERÍAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
Copiar el `portada.json` de `ferreteria-google`. No usar el aro en el mostrador: quema el remate.
