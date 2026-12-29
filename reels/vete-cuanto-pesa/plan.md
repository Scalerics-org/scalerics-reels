# vete-cuanto-pesa · plan · VETERINARIAS, dolor + solución (3D real), ~50,7 s

**De qué trata.** Coco no se queda quieto en la balanza, así que Gerardo se sube con él a upa y hay que restar. Dice que pesa ochenta y Coco da quince kilos. "Es el pelo." … "Ochenta y nueve." Nadie lo anota: al mes Gerardo dice "quince" en el mostrador y la caja vuelve abierta. Parte 2: cada pesada queda en la ficha con fecha, la tablet no le cree, el mostrador ve el último peso y qué caja lleva, y a Walter, con un peso de hace 14 meses, le avisa que pase por la balanza. Walter dice "Ochenta." y Gerardo: "Sumale nueve."

- **Producto:** sistema a medida con historial de peso en la ficha. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura (estimada):** parte 1 21,4 s + cartel 2,2 s + parte 2 24,0 s + cierre 3,1 s = 50,7 s. Parte 2 + cierre = 27,1 s (**53 %**).
- **Si la parte 1 pasa de 22 s:** 1) la pausa de P4 baja a 0,3 s; 2) P3 baja a 2,0 s; 3) sale "¿Coco?" de la 03.
  **Si se alarga la parte 2:** 1) Q3 baja a 2,1 s; 2) sale el suspiro de Q1b. Tope: 51,5 s.
- **No se tocan:** la pausa antes de "Ochenta y nueve." en P1; cada cuenta ≥ 1,1 s quieta; el rótulo de plata ≥ 1,8 s; "¿Seguro?" ≥ 1,0 s; la pausa antes de "Sumale nueve.".
- **Regla de oro:** la gracia es la mentirita, **nunca el cuerpo**. Nadie mira panzas, no hay plano de panza ni ruido de balanza que cruje, y nadie se ríe. Los tres hombres hacen exactamente el mismo gesto: miran para arriba y contestan rápido.
- **La cuenta manda:** visor, cuenta y burbuja coinciden siempre. Ver la tabla.

## La cuenta en pantalla
| escena | visor | dice | da (ámbar) | corregido (verde) |
|---|---|---|---|---|
| P1 y Q1 · Gerardo + Coco | 95,0 | 80 | 95 − 80 = 15 | 95 − 89 = 6 |
| P4 · Bruno + Coco | 85,0 | 70 | 85 − 70 = 15 | (no se corrige; serían 79) |
| Q4 · Walter + Simón | 127,0 | 80 | 127 − 80 = 47 | 127 − 89 = 38 |

Los tres se sacan nueve. No se dice hasta "Sumale nueve.".

## Voces (Gemini TTS; `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-ines | Inés | Sulafat | ¿Y vos cuánto pesás? | P1, P4, Q1 y Q4 (mismo audio) | de rutina, neutra: sirve para los tres |
| 02-gerardo | Gerardo | Zubenelgenubi | Ochenta. | P1 y Q1 (mismo audio) | rápido, demasiado seguro |
| 03-ines | Inés | Sulafat | ¿Quince? ¿Coco? | P1 | no le cierra |
| 04-gerardo | Gerardo | Zubenelgenubi | Es el pelo. | P1 (remate) | explicación técnica |
| 05-gerardo | Gerardo | Zubenelgenubi | Ochenta y nueve. | P1 (remate) y Q1 (mismo audio) | confiesa, bajito |
| 06-ines | Inés | Sulafat | Bajaste nueve kilos, Coco. | P1 | felicita al perro, seria |
| 07-gerardo | Gerardo | Zubenelgenubi | La pipeta de Coco. | P2 y Q2 (mismo audio) | pedido de todos los meses |
| 08-bruno | Bruno | Schedar | ¿Cuánto pesaba? | P2 | sincero, perdido |
| 09-gerardo | Gerardo | Zubenelgenubi | ¿Yo? Ah… Quince. | P2 (remate) | a la defensiva; después, muy seguro |
| 10-bruno | Bruno | Schedar | Setenta. | P4 (remate) | calcado de la 02 |
| 11-narrador | Narrador | Rasalgethi | Un historial de peso más tarde. | cartel | arrastra "más taaarde" |
| 12-ines | Inés | Sulafat | No te cree. | Q1 | informa |
| 13-gerardo | Gerardo | Zubenelgenubi | ¿Lo mío también queda? | Q1b | en confianza |
| 14-ines | Inés | Sulafat | Solo Coco. | Q1b | seca, tranquiliza |
| 15-bruno | Bruno | Schedar | Seis kilos. Esta. | Q2 | resuelto |
| 16-walter | Walter | Umbriel | Solo, no sube. | Q4 | natural |
| 17-walter | Walter | Umbriel | Ochenta. | Q4 | calcado de la 02 |
| 18-gerardo | Gerardo | Zubenelgenubi | Sumale nueve. | Q4 (remate) | de colega a colega |
| 19-ines | Inés | Sulafat | Comentá BALANZA y te mando cómo funciona. | cierre | a cámara, cálida |

19 tomas, 25 líneas oídas. La 02, la 10 y la 17 se eligen **juntas**: misma velocidad, misma seguridad. La 01 se elige por clara y neutra, porque suena cuatro veces. La 09 puede partirse y ajustar la pausa. "Sumale" se dice su-MA-le. Medir cada toma una sola vez.

## Plano por plano
**El encuadre madre (P1 = P4 = Q1 = Q4):** la balanza de frente, apenas de costado, de rodillas para arriba, cabezas ≥ 190 px. El que se pesa al centro; el visor en su columna, a la izquierda, a la altura del pecho, ≥ 340 px de ancho; Inés a la derecha. La cuenta va en la franja de abajo (y 1180-1420), siempre en el mismo lugar. Gerardo (P4 y Q4) y Bruno (Q4) atrás, entre la columna e Inés, sin tapar el visor.
**El mostrador (P2 = P3 = Q2):** Gerardo a la izquierda, Bruno a la derecha, las tres cajas adelante.
Burbujas ≥ 60 px; chips y rótulos ≥ 48 px; interfaz ≥ 44 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-10,3 | Encuadre madre con push-in (3,2) · medio de Inés en la 03 y contraplano corto de Coco (1,7) · primer plano de Gerardo y Coco en la 04; se queda quieto en la pausa mientras Coco gira la cabeza, y en la 05 (3,4) · madre en la 06 (2,0) | "VETERINARIAS" ≥ 98 px hasta 1,5 s; chip "Coco no se queda quieto.". Visor "95,0 kg". Cuenta ≥ 130 px, el resultado el más grande |
| **P2** 10,3-15,2 | Los dos y el mostrador (2,6) · primer plano de Gerardo en la 09 (1,5) · la mano de Bruno empuja la caja (0,8) | Chip "Un mes después.". Rangos de las cajas ≥ 60 px |
| **P3** 15,2-17,5 | La caja abierta cae en la pila; push-in corto | Tres renglones, "$ 5.400" ≥ 130 px |
| **P4** 17,5-21,4 | Encuadre madre, igual que el cuadro 0, sin push-in · corte a Inés mirando a cámara (0,6) | Visor "85,0 kg"; la misma cuenta, en el mismo lugar |
| **Cartel** 21,4-23,6 | - | "Un historial" / "de peso" / "más tarde…" |
| **Q1** 23,6-31,0 | Encuadre madre (2,5) · tablet llena (1,5) · Inés muestra la tablet (1,2) · Gerardo y Coco en la 05 (1,2) · tablet llena (1,0) | "¿Seguro?" ≥ 150 px; "La última vez: 5,9 kg" ≥ 64 px; "6,0 kg" ≥ 200 px |
| **Q1b** 31,0-33,6 | Plano a dos, cerca | Solo burbujas |
| **Q2** 33,6-37,5 | Mostrador (1,2) · ficha llena (1,6, con la 15 arriba) · Bruno le da la caja (1,1) | "hasta 10 kg" ≥ 130 px. Rótulo "6 → 0 ✓" |
| **Q3** 37,5-39,9 | Celular lleno; toque a 1,6 s | Mensaje ≥ 60 px; "hace 14 meses" en negrita |
| **Q4** 39,9-47,6 | Encuadre madre (4,0) · Gerardo, medio, en la pausa y la 18 (1,7) · madre: Walter asiente, la cuenta se corrige (2,0) | Visor "127,0 kg"; 47 en ámbar, 38 en verde; "Guardado hoy ✓" |
| **Cierre** 47,6-50,7 | Inés a cámara, manos abajo; push-in suave | Tarjeta del guion |

**Prueba sin sonido:** hombre con perrito en una balanza → 95 − 80 = 15 → "Es el pelo." → 95 − 89 = 6 → "Quince." y caja equivocada → cajas abiertas, $ 5.400 → otro hombre, la misma cuenta → "¿Seguro?" → 6,0 kg guardado → la caja correcta → otro hombre con un perro enorme → "Sumale nueve.".

## Objetos 3D
**Base: copia de `reels/vete-cohetes`** (`partes/src/t-*.js`, `mk.sh`, `gen.mjs`, `prev.mjs`, `snap.sh`, `pasada2.sh`, `paso10.sh`), sin pisar los textos de esta carpeta. Ya tiene la recepción con mostrador, la tablet en atril, el celular de Walter y a los cuatro: Inés, Bruno, Gerardo y Walter, más Simón. Verificado con grep:
- **Perro a upa:** `conPerro` en `renderAt` de `vete-cohetes/assets/tres.js` (~980): ancla el perro al torso con `cuerpo.localToWorld(V3(0.12, 0.06, 0.25))`; lo usan Gerardo con Coco y la fila. Subirla a función de módulo y dejar que reciba la pose del perro (hoy está fija). Para las manos por debajo: `poseGerardo` de `vete-control/assets/tres.js` (~976: `manoI`/`manoD` y codos con Coco a upa) y `COCO_BRAZOS` (942).
- **Coco expresivo:** `PERROS.cocoPro` está en `assets/perro.js` de `vete-la-pastilla`, no en el de `vete-cohetes`. Traer ese archivo entero (tiene también a Simón) y probar que Simón se vea igual. Escala de Coco a upa: arrancar en 0,6.
- **Visor:** `dibujarBal` y `BAL` de `vete-la-pastilla/assets/tres.js` (~482-486).
- **Plataforma:** la balanza de piso de `veterinaria-vacunas/assets/tres.js` (~215), agrandada.
- **Tablet y celular a pantalla llena:** `inserto`, `dibujarFicha`, `dibujarChat`, `boton`, `tarjetaOk` de `vete-cohetes`. Simón sentado: `poseSimon`.
- **Sacar:** cohetes, reloj, fila, Graciela y Mora, fichero, cartel ABIERTO/CERRADO, cartera de Inés, pan dulce, correa, consultorio.
- **Nuevo, poco:**
  - **La balanza:** plataforma de acero de ~1,2 × 0,8 × 0,07 m con goma oscura, y una columna navy a la izquierda con el visor (~0,5 × 0,2 m, dígitos verdes). La misma en todo el reel.
  - **La cuenta:** una tarjeta crema con borde navy, tres números y el resultado (`crearTarjeta` + `redibujar`). Una sola función para las cinco cuentas.
  - **Las cajas:** tres prismas crema con franja navy, silueta de perro (chico, mediano, grande) y el rango. Versión abierta: la solapa levantada y el sobre cerrado asomando. Sin marca ni nombre de droga.
- **Continuidad:** Inés con planilla y birome en la parte 1, tablet en la 2 · Gerardo sin Coco en P2, P3, Q2 y Q4 (en P4 lo trajo: lo tiene Bruno) · en Q4 Gerardo lleva la caja cerrada de Q2 · en P3 la caja es la de "10 a 25 kg".

## Fondo y paleta
Distinta de `vete-la-pastilla` (living verde oscuro, consultorio navy), `vete-se-la-comio` (pared crema) y `vete-cohetes` (navy claro, atardecer): **pared verde muy claro `#cfeebc` lisa, zócalo y piso navy `#16243d`, luz de mañana**. Mostrador crema.
**Ojo: Coco es blanco y la camisa de Gerardo es crema (`0xf3e6c8`): a upa desaparece.** Gerardo va con camisa verde oscura: `PJ(ELENCO.gerardo, { camisa: 0x365f28, cuello: 0x365f28 })`. Bruno ya es navy.
Verde `#5ce611` en el visor, los tildes y el resultado corregido. Ámbar solo en las cuentas que no dan y en "¿Seguro?". Rojo apagado solo en P3.
Recurso principal: la misma balanza, tres personas y la misma pregunta.

## Sonido
La música se corta en la pausa de P1 (antes de "Ochenta y nueve.") y en la de Q4.
| acción | SFX (carpeta de donde sale) |
|---|---|
| Cambia el visor | `bsb-pip.wav` (`gym-baja`), siempre el mismo |
| Cada número de la cuenta / resultado que no da | `k-tick-1.wav` / `k-tick-4.wav` (`vete-cohetes`) |
| Resultado corregido, "Guardado" | `cero.mp3` (`vete-cohetes`) |
| Coco patalea / se mueve a upa | `k-cloth_1.wav` (`vete-cohetes`), bajo |
| Caja en el mostrador / en la pila | `madera-golpe.wav` / `bsb-papel.wav` (`vete-se-la-comio`) |
| Plata / Inés a cámara | `k-tick-2.wav` / `stinger.wav` |
| WhatsApp / toque | `notification.mp3` / `click-soft.mp3` |
| Cortes | `whoosh-short.mp3` |

## Riesgos para construcción
- **Coco a upa** (probar primero, con el cuadro 0): la cola y las patas de atrás no atraviesan la panza ni los antebrazos; una mano por debajo y la otra en el pecho; la cabeza de Coco a un costado, más baja que el mentón, sin tapar la boca. En `vete-guarderia` pasó justo eso. Que patalee solo con las patas de adelante y poco.
- Bruno tiene menos panza que Gerardo: el ancla de Coco va por persona, no una sola.
- **El visor:** tres dígitos ("127,0") tienen que entrar con el mismo cuerpo que "95,0".
- **Que se entienda la resta en el cuadro 0:** visor y burbuja alcanzan. La cuenta entra recién con "Ochenta.".
- Simón y Walter en la misma plataforma: sentado adelante, a un costado, patas adentro del borde. No levantarlo en brazos.
- Con "VETERINARIAS" arriba, el chip y las cabezas: el visor queda abajo de las burbujas.
- "Sumale nueve." no puede parecer una opinión sobre el cuerpo de Walter: Gerardo le habla a Inés, mirándola a ella, y Walter asiente enseguida.
- Q1 repite P1 a propósito: tiene que ir más rápido y tener la tablet a la vista desde el primer cuadro.

## Portada
Cuadro limpio de P1 (~2,2 s, `fondo_limpio`, sin rubro, burbujas ni logo): Gerardo con Coco a upa en la balanza, mirando para arriba, y el visor en "95,0 kg", en la mitad de arriba.
`chica` "Con el perro a upa." · `grande` "¿Cuánto pesás?" · `sello` "VETERINARIAS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32". Copiar el `portada.json` de `dist-una-caja`.
No mostrar la cuenta: quema el remate.
