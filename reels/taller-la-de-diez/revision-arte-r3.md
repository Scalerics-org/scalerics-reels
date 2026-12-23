# taller-la-de-diez · revisión de arte r3 (QA visual independiente sobre el MP4 final)

Fuente: `renders/taller-la-de-diez-final.mp4` (1080x1920, 30 fps, 1604 cuadros, 53,47 s) y `portada.png`. Solo ffmpeg y PIL, sin Chrome.
Método: cuadros cada 0,25 s (`h_NN.jpg`), 6 a cada lado de cada corte (`c/`), cuadro por cuadro en los tramos cambiados (`t/pausa_*`, `t/q2q3_*`,
`t/q3b_*`, `t/q5_*`) y una medición de saltos entre cuadros consecutivos en los 1604. Rutas relativas a `renders/qa-arte-r3/`; `f/NNNN.jpg` = segundo x 30.
Se miraron cuadros, no el video en reproducción.

**Veredicto: no se entrega todavía. 1 ALTA, 1 MEDIA, 5 BAJAS.** La ALTA ya estaba en el render r2 y la revisión r2 no la vio. Todo lo ALTO y MEDIO de r2 quedó corregido.

| # | Gravedad | Segundo | Ruta | Qué se ve | Qué debería verse |
|---|---|---|---|---|---|
| A1 | ALTA | 3,70-3,90 | t/cabeza2.jpg, t/cabeza.jpg (f/0111 a f/0117) | Primer plano, "Ayer la compré.": la cabeza de Óscar salta de 3/4 abajo a frente a cámara en UN cuadro (3,70 a 3,73), vuelve a girar a la derecha (3,83) y regresa al frente (3,90). La cola de la burbuja salta con ella. Es un tic en la cara, a pantalla casi llena y en el gancho | Un solo giro continuo de la mirada baja a la cámara (~0,25 s) |
| M1 | MEDIA | 41,83-43,93 | t/z5.jpg (f/1300) | En la tablet, "Torquímetro · La tiene Óscar" y "Crique · La tiene Maxi": son masculinos, se lee como error de concordancia | "Lo tiene Óscar" / "Lo tiene Maxi", o solo el nombre. El rótulo "quién la tiene" puede quedar (la herramienta) |
| b1 | BAJA | 44,70-46,40 | t/z2.jpg (f/1385) | La mano de Walter, ahora de costado, todavía se puede leer como saludo | Ahuecada y pegada a la oreja |
| b2 | BAJA | 37,30-37,33 | t/giros.jpg (f/1119, f/1120) | Corte entre dos encuadres muy parecidos del motor: la mano aparece de golpe con la llave agarrada | Un encuadre más distinto o la mano entrando |
| b3 | BAJA | 24,6-25,0 | h_12.jpg, h_13.jpg | "más tarde…" completo se lee poco (sin cambios desde r2) | ~0,6 s |
| b4 | BAJA | 28,07-28,4 | t/z6.jpg (f/0844) | Las columnas del elevador asoman como astillas grises en los dos bordes y se van con el push-in | Fuera de cuadro o enteras |
| b5 | BAJA | portada | portada.png | El reloj se corta a la derecha. No molesta | Entero o afuera |

**Causa probable de A1** (leída en el código, no probada): `assets/tres.js`, línea 1066, plano `P1o`. El destino de la mirada cambia de golpe con `v > 0 ? VC(CAM_1O) : ...`
cuando el peso `max(u*(1-v), v)` todavía vale casi 1; después el peso baja a ~0,5 y sube, y eso da el vaivén. Haría falta encadenar dos mezclas
(Maxi a mirada baja con `u`, y eso a cámara con `v`). No cambia tiempos ni audio.

## Estado de r2
| r2 | Estado |
|---|---|
| A1 Walter hecho una cabeza sobre la losa | Corregida: torso, tablero e interior oscuro (t/fin1.jpg) |
| N1 el motor desaparece | Corregida: motor y llave a la vista hasta que el capó apoya y desde el primer cuadro en que sube |
| N2 la mano no agarra la llave | Corregida: puño cerrado sobre la llave (t/fin2.jpg). Queda b2 |
| M2 pausa sin objeto reconocible | Corregida: batería "12 V" con bornes y las dos cabezas enteras (t/pausa_2.jpg) |
| M5 mano junto a la cara | Corregida: destornillador en una mano y la otra en la columna (t/z1.jpg) |
| Bajas | Corregidas la cola de la burbuja, la boca de perfil, el pelo de Walter, la entrega de la llave, la franja del capó, la punta del auto y la matrícula de la portada. Siguen "más tarde…" y la mano en la oreja |

## Audio del mp4
Integrado **-14,1 LUFS**, pico real **-2,9 dBFS**. Pista AAC estéreo de 53,48 s contra 53,47 s de video. Hay audio de punta a punta:
ningún tramo de 0,1 s o más por debajo de -60 dB, ni de 0,25 s o más por debajo de -45 dB. El segundo más bajo es 15-16 (-45,9 dB RMS), la pausa buscada antes de las siete llaves.
