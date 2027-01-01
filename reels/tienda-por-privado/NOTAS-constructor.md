# tienda-por-privado · notas del constructor (01-01-2027) · wip en reel/tienda-por-privado

Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/, index.html, assets/audio/mezcla.wav). El 3D se edita en `partes/src/0*.js` y se arma con `./mk.sh` (nunca tocar assets/tres.js):
01 utilidades · 02 `grilla`, `tuboVar` · 03 el local, **LA CORTINA** (`crearCortina`, `cortPt(s, y, u)`), el estante de las nueve cajas (`ESTQ`), la lámpara luna (`LUNA`), la etiqueta (`ETQ`, `colgarEtq`), el rincón (x = 100), el living (x = 60), luces · 04 personajes, celular, tablet, globos · 05 posiciones y poses · 06 textos, CÁMARAS, PLANOS · 07 render (agarres, portada `PORT`).
Base: tienda-reyes (estructura, Paola, Mica) y tienda-cambio (Graciela, Walter, la fila, el living).

## Lo que hay que saber antes de tocar
- **`CAM_C0`** es el encuadre madre (P1, P2, P4, P4b, Q2, Q3, Q4): fijo, sin push-in, el mismo al píxel. **`CAM_PIES`** (P1p, P4p) entra cuando la tela ya se cerró (`ab + 1,2`): antes se veía a Paola cortada.
- **La tela** es función pura de `u`: ancho al 24 %, 9 pliegues, el borde derecho fijo. `cortU(t)` junta todas las aperturas. La coreografía es UNA sola (`poseHost` corre la tela y sigue, `poseInvitado` pasa primero) y se reusa en P1, P2, P4 y Q4 (ahí la que corre es Graciela y la invitada es Paola: los lugares cambiados). Tiempos en `AB`, `PASA`, `SIGUE`, `CIE`, desde `ab1/ab2/ab4/ab5`.
- `ver(pr, P)` gira la cabeza solo la mitad y los ojos hacen el resto: con el giro entero quedaban todos de perfil.
- `T`, en gen.mjs, tiene todos los beats; los `pk.sh` y `snap.sh` piden `beat+n`.

## Comandos (desde reels/tienda-por-privado)
```
bash partes/reintentar.sh ; bash partes/medir-tomas.sh   # ya hechos, NO repetir (partes/rec/medidas.tsv)
bash partes/procesar.sh       # assets/voice/ desde las tomas elegidas (sin STT)
./mk.sh ; node gen.mjs        # SINAUDIO=1 sin mezcla · MEDIR=1 stems · LIMPIO=1 portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav ; python3 lineas.py   # piden MEDIR=1
./pk.sh nombre p1+0.4 q3b+1   # solo 3D · ./snap.sh "$(python3 cortes.py)" ct ; ./pasada-snap.sh p1 0.5 0
bash partes/portada.sh        # fondo limpio + portada
FPS=15 bash paso10.sh ; FPS=15 python3 cortes-mp4.py ; bash wip.sh "<paso>"     # a 30: bash paso10.sh
```
No correr mk.sh, gen.mjs ni portada.sh durante un render.

## Voces (elegidas por STT, tono y silencios; NADIE las escuchó). STT: ~108 s de 300, cada toma una sola vez
Toma, tempo y recortes en `partes/procesar.sh`. g1, pa2, pa3 y w5 son el mismo archivo cuando vuelven.
- **El susurro (pa3) es un susurro de verdad:** la 03-d. Solo salió poniendo `[whispering]` al principio del TEXTO (con el pedido solo en el tono, Gemini habla bajito pero con voz: `partes/voceo.py` mide el % de ventanas con voz; 03-d da 4 %, las otras 80-90 %). Se le recortaron las dos pausas. **Dudoso:** el STT oyó "quinientos noventa", sin el "Mil"; en el espectro está entero (0-0,4 s) y la burbuja lo dice. Va al nivel de las otras voces.
- pa2 (02-b) y g18 (18-a) se eligieron juntas por la curva de tono: suben en "digo" y caen igual.
- **Dudosas:** mi14 (el STT oyó "fiesta 9": no oye "Pao," y se come "y estos") · pa8 (oyó "trabajás acamica", junta) · g16 (oyó "regaló") · pa20 (oyó "comentar privado", como siempre).
- Tomas 03-h, i, j descartadas sin medir (tenían voz).

## Duración: 52,9 s · parte 1 0-22,95 · cartel 22,95-25,26 · parte 2 25,26-49,99 · cierre 2,91 · parte 2 + cierre 27,6 s = 52 %
P1 0 (tela 1,44) · P1p 2,64 · al oído 3,20 · P2 7,01 (tela 10,21) · P3 11,04 · oídos 11,72 / 12,24 / 13,21 · la plata 13,94 · P4 15,96 · P4c 17,29 · P4b 18,90 (mira 20,43 · tela 21,15) · P4p 22,35 · Q1 25,26 · celular 26,28 (precio quieto 1,7 s, Comprar 28,03 · Retiro 28,61 · Pagar 29,03 · rótulo 29,29) · Q2 30,55 (gira 31,67) · etiqueta 32,03 · Q2b 33,79 · Q3 37,38 · Q3b 39,21 · tablet 40,44 · Q4 41,88 (pausa 45,90 · "Te lo digo…" 46,68 · tela 47,13 · oreja 48,33 · 19 48,67) · C 49,99.

## Qué cambió del plan
- **La parte 1 dura 22,95 (el plan pedía 20,8, tope 22):** las tomas reales son más largas. La 2 también, así que la proporción queda en 52 %.
- El encuadre madre es de cuerpo entero (fov 46, a ~4,8 m), no del muslo para arriba: así los zapatos abajo de la tela se ven en el mismo plano. Los pies van además en primer plano en P1 y P4; en Q4, en el encuadre madre.
- **P3:** la fila es una S en dos hileras vista desde arriba (ocho caras en un vertical); el general del principio quedó en 0,7 s. Se van tres, por adelante y hacia la izquierda; la puerta queda fuera de cuadro (campanita).
- P2: la tela se cierra detrás de Graciela y Paola la vuelve a correr: el mismo gesto con el mismo audio. Paola trae la lámpara.
- **No hay plano de Graciela contenta después del celular** (0,6 s): no entraba en 53 s.
- Q2 después de la etiqueta, y "Vieron el precio.", van en planos más cortos (Q2b, Q3b).
- El estante está al fondo del rincón (z -1,2), para que en Q4 entren dos; en Q4 falta la caja de Graciela, que la tiene en brazos.
- En Q4 la mesita está 18 cm más a la izquierda (Walter se para adelante).
- Mica tiene zapatos color suela y no blancos: así abajo de la tela se distingue de Paola.
- El celular va sin la mano, como en tienda-reyes.

## Mezcla
Voz-resto mínimo 12,5 LU (mediana 21,7); sin voz, máximo -31,2 LUFS. Líneas entre -11,1 y -13,3 (momentánea); el susurro, -11,5. La música se corta al pasar la tela (P1p, P3), al mirar a los lados (P4b) y en la pausa de "¿Cuántos?". "¡No te creo!" va con pasabajos de 2,5 kHz. La tela suena siempre igual (`cortinaS`).

## Pasadas propias
- Armado: todos de perfil, la mano de Paola en el ojo al susurrar, caja y etiqueta atravesando a Walter en Q4, fila de ocho que se veía de a cuatro, colas de burbuja quebradas contra el borde, letrero con dos azules.
- Pasada 1 (cada 0,5 s): Paola cortada en `CAM_PIES` mientras la tela se cerraba, burbuja de "Te lo digo" encima de TIENDAS ONLINE, chips pegados al letrero, la burbuja de Mica corría con ella, "PRIVADO" al ras de la tarjeta, cejas sobre el pelo en el cierre.
- Pasada 2 (desde 0,25 + un cuadro por lado de cada corte): al final de P2 Paola se metía sola en el rincón mientras hablaba, Walter no se tapaba la boca, Mica tironeaba el aire, cabeza de Paola al ras en Q3.
- Pasada 3 (mp4 de 15 fps, 8 cuadros por corte y cada 0,5 s): Walter no llegaba a taparse la boca y la mano subía tarde; los planos al oído, con las cabezas muy bajas.
- `check`: 0 errores (repetido después del último cambio).

## Mp4 de REVISIÓN
15 fps, 52,9 s, -13,9 LUFS, pico -3,1 dBTP, lineal, ~4 min; posterior al último cambio. Falta el de 30: `bash paso10.sh`.

## Dudoso
- Nadie escuchó las voces (primero el "Mil" del susurro y "¿y estos nueve?").
- Q4 son 8 s en el encuadre madre, a propósito; Walter y Mica quedan tapados a medias por Paola y Graciela hasta que ellas entran.
- En Q3 y Q4 los nombres de las cajas no se leen en el general; se leen en Q3b y en la caja de Graciela.
- Al entrar, el invitado pasa por detrás de Paola y se tapan un instante (1,9-2,0 · 21,6-21,7 · 47,7): hay que mirarlo a 30.
- P2 (8,2-10,3): el brazo de Paola sigue en la tela por detrás de Graciela; puede leerse como una mano en su hombro.
- Q3 (37,5-37,7): la mano de Mica acompaña la tela de lejos, no la agarra hasta el final.
- P3: el rótulo tapa de la cintura para abajo a los que se van; los tres se ven cruzar por delante.
- 46,0-46,6: Graciela queda casi de perfil al mirar a Mica.

# Corrección r1 (arte, sonido, guion y decisiones del coordinador). Manda sobre lo de arriba
**53,0 s** · parte 1 0-23,07 · cartel 23,07-25,38 · parte 2 25,38-50,19 · cierre 2,81 · parte 2 + cierre 27,6 s = 52 %. Beats en `T` (assets/tiempos3d.js) y en guion.txt.
- **Voz:** mi14 = 14-m, toma nueva (el STT oyó "pao y estos 9", las cuatro palabras). Susurro: sigue la 03-d con el "Mil" 5 dB arriba (`procesar.sh`). Se pidieron 7 tomas más (l a r): ninguna salió susurrada (74-84 % con voz). Los n-r no se midieron con STT. STT: ~119 s de 300. pa20 con la pausa de "Comentá" recortada; colas de g1 y g6 más largas.
- **Aires:** 0,40 s entre "¡No te creo!" y el cierre · +0,14 antes de "Te lo digo" (P2) · +0,10 antes de "Y nunca". Se pagó con el general de la fila (0,56 s) y el "Pagado" (1,0 s).
- **Graciela** sin patillas. En el sillón, plano de la cintura para arriba. En P1 la cabeza gira menos: se ven los dos lentes en el cuadro 0.
- **Walter:** sin la banda navy del cuello; se tapa la boca (la mano va a un punto de la cabeza y la sigue). Ya no está en los oídos de P3 (a las 11:30 ya lo habían atendido): ahora un cliente, otro cliente y una clienta (`EXTRAS` 4, 2 y 6).
- **P2:** Paola deja el brazo abajo y agarra la tela recién con "Te lo digo por privado." · **Oídos:** más cerca, burbujas más grandes, la etiqueta también adentro.
- **P3:** el rótulo arriba, sobre la pared; se van cuatro, de cuerpo entero; las de coleta larga, con rodete y sin flequillo.
- **Q1:** "Precio, envío y stock / sin preguntar" desde 27,26 (con la ficha) hasta "Pagado" (29,41).
- **Q2:** la etiqueta muestra "Precio por privado" y al girarla aparece "$ 1.590". La mano, en el borde y por delante. **Sin QR:** un celular dibujado.
- **Q4:** los cuatro en abanico, Walter y Mica atrás con la cara a la vista, la mesita fuera de cuadro; en la pausa Graciela mira primero a Mica y después hacia Walter. Mica junta las manos. Tablet sin cajas atrás; Q3b sin el letrero.
- **Cierre:** Paola sonríe desde el corte; scalerics.com a 74 px. **Portada:** Paola adelante de la cortina, el índice sobre los labios; la fecha no pisa la etiqueta. El dedo va corrido del centro del puño e inclinado: derecho y al medio se leía como otra seña.
- **Sonido:** pasos y aros con pasabajos, menos pico y cadencia irregular; `calle` con pasaaltos de 60 Hz; stinger más alto.
- **Medidas:** voz-resto mínimo 11,2 LU (mediana 21,6); sin voz, máximo -31,2. Mp4 de revisión: 15 fps, 53,0 s, -13,9 LUFS, pico -3,1. `check` 0 errores.
- **Queda / dudoso:** nadie escuchó las voces (primero el "Mil") · Q4: en 2,2 m de ancho las cabezas todavía se rozan y la mirada a Walter pasa por Paola, que está en el medio; no se agregó el plano medio de Graciela para no cortar el encuadre madre · el giro de Paola al entrar dura ~0,3 s: mirarlo a 30 · los tres que se quedan en P3 tapan un poco la cara de la rubia de atrás.

# Corrección r2 y render final. Manda sobre lo de arriba
**53,0 s**, mismos totales (52 %). Beats que cambiaron: g4 5,62 · p2 7,09 · pa13 35,49 · mi14 37,64.
- **Q4 en dos planos:** `Q4a` (41,84-45,86, `CAM_Q4A`, Graciela y Paola solas) y, al cortarse la música, el encuadre madre, donde se descubre que Walter y Mica escuchaban. Las poses son las de Q4 (`pq` en 07-render). Graciela mira a Mica y a Walter y Paola sigue las dos miradas.
- **Fila:** `FILA` con los de atrás en los huecos, cámara a 4 m, se van los cinco de adelante; rótulo "9 clientes sin saber el precio"; el chip 11:30 sigue hasta el final de la escena.
- **Manos de Paola:** en Q2 sobre la panza hasta que gira la etiqueta; en P2 la mano se queda en la tela (sin el gesto de invitar).
- El segundo cliente del oído, con `cortoMechas` (las cejas en la piel). Walter mira a los lados solo con los ojos mientras se tapa. La mesita, 7 cm a la derecha en Q2 y 3 en Q3. "por privado" con más aire en la etiqueta. En Q1, el celular y sus textos, ~48 px más abajo. Tarjetas del cierre juntas. Portada: el índice sobre los labios.
- **Sonido:** +0,12 s antes de "Gracias." y antes de "Está en la página"; stinger más alto. Voz-resto mínimo 11,2 LU; sin voz, máximo -31,2. `check` 0 errores.
- **Render FINAL a 30 fps, el que vale** (posterior al último cambio): h264 1080x1920 + aac, 1590 cuadros, 53,0 s, -13,9 LUFS, pico -3,1 dBTP, lineal. Fue el tercero: en el primero las caras de Graciela y Paola se rozaban en Q4a (ahora x 0,5 y -0,3, cámara más abierta); en el segundo el letrero asomaba cortado en ese plano (`LETRERO` oculto en Q4a). Mirados 8 cuadros por corte, las entradas por la tela, el giro de la etiqueta, la fila y Q4 cuadro por cuadro en los dos primeros; en el último, Q4a cuadro por cuadro y el resto cada 0,5 s (lo demás no cambió).
- **Queda:** en la pausa de Q4 (45,9-47,1) las cuatro cabezas ocupan justo el ancho del encuadre madre: el pelo de Graciela y la cara de Mica se pisan apenas. Al salir de la fila, dos se cruzan y se tapan ~0,5 s (14,9-15,5). Las caras de los de atrás se ven de la nariz para arriba hasta que se van los de adelante. Nadie escuchó las voces.

# Último retoque (coordinador, después del control final de arte)
- Salida de la fila (14,0-16,0): `VAN = { 3: 0, 4: 0.1, 5: 0.2, 6: 0.3, 7: 0.4 }` y velocidad 2,05 (`partes/src/05-poses.js`): salen en orden y nadie camina superpuesto. Mirado cuadro por cuadro. El render final que vale es el posterior a este cambio; `check` se corrió antes del cambio (0 errores) y solo cambió el 3D.
