# Revisión de sonido y ritmo · ronda 1 · estetica-estoy-llegando

Sobre `renders/estetica-estoy-llegando-final.mp4` (15 fps, 53,0 s) y los stems. Sin STT: "oyó:" leído de `partes/rec/medidas.tsv`. Nadie escuchó el audio: todo es medición, espectrograma y cuadros.
**Conteo: 1 ALTA · 6 MEDIA · 8 BAJA.** Lectura calculada a 15 caracteres/s.

## Defectos

| # | s | gravedad | defecto | arreglo |
|---|---|---|---|---|
| 1 | 31,71-33,33 | **ALTA** | La tarde en la tablet no se lee: ~100 caracteres en 1,62 s, y el rótulo "Si a alguna le cambia la hora, le avisa" (39 car., pide 2,6 s) está 0,92 s. Es la pantalla que explica qué se compra | Dejar el rótulo también sobre Q2r hasta 35,21 (da 2,8 s, sin alargar el reel), abajo y sin tapar a Lorena ni a Vale; sumarle 0,3-0,5 s a la tablet |
| 2 | 26,55-33,45 | MEDIA | 6,9 s seguidos sin voz en plena solución: el sonido cae de -12 a -31/-37 LUFS (unos 21 LU); en el celular parece que se cortó. Antes, 23,4-25,76, otros 2,4 s | Poner la c13 ya grabada ("Llego tarde. Pero llego.", 1,66 s) en off sobre Q1d desde ~28,0, con el toque de [Llego tarde]: no suma duración. Si no, subir música y toques hasta rozar -31 |
| 3 | 18,97-21,15 | MEDIA | Rótulo de la plata: ~67 car. (4,5 s) en 2,18 s; "Uno por semana: $ 7.200 menos al mes" está 1,76 s y pide 2,4 | Acortar: "Un turno menos: $ 1.800" / "Al mes: $ 7.200" (38 car.), y el segundo dato a los 0,3 s |
| 4 | 26,59-27,84 | MEDIA | "No sabe: pregunta." / "A todas, antes del turno": 42 car. (2,8 s) en 1,25 s | Dejar solo "No sabe: pregunta." (1,2 s) o darle 0,6 s más y acortar la segunda línea |
| 5 | 28,30-31,19 | MEDIA | "¿A qué hora llegás?" con tres horarios dura 0,88 s y "A esa hora entra:" con dos opciones, ~1 s hasta el toque (~75 car. = 5 s). La elección de la exprés se pierde | Sacar "Jueves 14, 16:00" o la tarjeta "Completa" entera, y correr el toque de la exprés ~0,3 s |
| 6 | 23,46-23,96 | MEDIA | El chip "Martes, 14:30." (14 car. = 0,9 s) dura 0,50 s y es lo único que dice que volvimos al mismo día, media hora antes | Mantener el chip sobre la pantalla del celular (Q1c), arriba del marco, al menos hasta 24,5 |
| 7 | 51,32-53,0 | MEDIA | Línea final: 63 car. (4,2 s) en 1,68 s, y a la vez que la tarjeta de "Comentá" | "La agenda que pregunta antes" + scalerics.com (41 car.) y entrar ~50,9 |
| 8 | 11,424 y 40,66 | BAJA | Una muestra suelta casi en cero en plena vocal (salto de ~0,14 y ~0,11) en c7 "Qué lleno" y c16 "¿Y la gente?". En el mp4 el AAC casi la borra | Ampliar los rangos y el umbral de `partes/deglitch.py` (en c7 y c16 no la agarró) e interpolarla |
| 9 | 33,5-34,1 | BAJA | Vale entra caminando sin pasos; el golpe del termo suena en 34,38, con ella ya quieta | `pasos(T.q2r + 0.12, T.q2r + 0.7)` y el plástico en ~34,05 |
| 10 | 45,27 | BAJA | Suena un sorbo, pero el mate está a la altura de la panza y nunca va a la boca | Sacar el sorbo o cambiarlo por un roce de tela |
| 11 | 42,02 | BAJA | Campanita de entrada, pero María Noel ya está parada delante del banco: el sonido no tiene acción visible | Que dé un paso al entrar en cuadro (0,2 s), o dejar solo la campanita antes del corte |
| 12 | 47,2 | BAJA | Resto en -30,4 LUFS (calle + whoosh del travelling), 0,6 LU sobre el techo. Está bajo "La tuya." con 17 LU de diferencia: no molesta | Bajar 1 dB el whoosh de `T.abre2` |
| 13 | 35,21-39,46 | BAJA | Q3: 4,25 s en un solo encuadre; cambian burbujas y gestos, no el plano | Un push-in corto sobre Lorena en "En punto." (38,87) |
| 14 | 16,1 · 5,9 · 42,9 | BAJA | n8 "oyó: estoy llevando"; l4 y n18 con la primera palabra sin transcribir (detalle abajo) | Escucharlas una vez; no regenerar por el STT solo |
| 15 | todo | BAJA | El mp4 está a 15 fps (copia de revisión) | Render de entrega a 30 y volver a medir |

## Lo que está bien (medido)

- **Mezcla final:** -14,0 LUFS, pico -3,1 dBTP, LRA 7,1, 0 muestras saturadas. Audio y video alineados (1 ms entre stem y mp4).
- **Voz sobre el resto:** mínimo 9,3 LU en tramos de 0,5 s con voz; mediana 25,6. En ventanas de 0,1 s, los únicos valores menores a 6 son arranques y colas de palabra (5,9 · 7,0 · 11,2 · 23,7 · 26,9 · 46,6 · 48,3), con la voz por debajo de -29.
- **Efectos:** sin voz, máximo -31,0 a -31,1 LUFS. Con voz, solo el punto 12.
- **Silencio digital:** ninguno (nada bajo -58 dB por 100 ms). Sin caídas secas no buscadas.
- **Pausas de remate intactas:** antes de "La de casa." 0,94 s · Lorena quieta 13,74-15,16, sin música y con dos tics · "La tuya." 0,94 s · "Estoy llegando." final 1,09 s, sin música.
- **Burbujas:** entran 0,04-0,07 s antes de la voz, todas; las partidas (c7, l15) caen en su mitad.
- **SFX en su lugar:** secador 3,07, puerta y campanitas, llaves, los tres celulares, toques de pantalla, tics de la tablet, toalla.
- **Duración:** 53,0 s (en el límite de 48-53) · parte 2 + cierre 29,56 s = 55,8 % · cierre 2,77 s. No hay margen: lo que se alargue tiene que salir de otro lado.

## "Oyó:" contra el guion

| línea | toma | oyó | lectura |
|---|---|---|---|
| "¿Qué esquina?" | 04-a | esquina | El "¿Qué" está: sílaba sonora fuerte en 0,03-0,17 s, separada de "esquina" |
| "La de casa." | 05-b | la de casa | Coincide |
| "La tuya." | 19-b | la pulla | Compatible con la "y" uruguaya: hay fricativa clara entre las dos vocales |
| "Llegando." | 17-b | llegando | Coincide |
| María Noel, "Estoy llegando." | 08-b | estoy llevando | La "ll" se ve clara; la duda es g/v. La burbuja lo resuelve |
| Mario, "Estoy llegando." | 09-b | estoy llegando | Coincide |
| María del Carmen, "Estoy en la esquina." | 10-b | estoy en la esquina | Coincide |
| "Ni me senté." | 18-b | senté | "Ni me" está: tramo sonoro de 0,3 s antes de "senté" |
| "Qué lleno, Lore. ¿Venís atrasada?" | 07-b | lleno Lore venís atrasada | El "Qué" está, corto y bajo (0,07-0,17 s) |

El resto coincide, salvo tildes ("Comenta", "llegó"). La c13 no se usa hoy: "llego tarde pero llegó".
