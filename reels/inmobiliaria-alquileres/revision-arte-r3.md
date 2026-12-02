# inmobiliaria-alquileres · revisión de arte r3 (QA visual independiente, sobre el MP4)

Fuente: `renders/inmobiliaria-alquileres-final.mp4` (46,70 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-r3/`: `c/NNNN.jpg` (cada 0,25 s, t = (N-1)·0,25, pts rotulado), `hs/hNN.jpg` (hojas de 8 cuadros,
hNN = 2·NN s a 2·NN+1,75 s), `cuts/kNN_<t>.jpg` (12 cuadros a 30 fps desde t-0,2 en cada corte), `cuts/g0..g6.jpg`
(las mismas tiras apiladas de a 4), `full/` (cuadros a 1080 y la portada con las líneas 285/1635).
Cortes medidos (scene > 0,2): 1,77 · 3,10 · 4,67 · 6,90 · 8,37 · 9,53 · 11,60 · 12,77 · 13,73 · 15,70 · 18,03 · 19,10 ·
21,07 · 23,1-23,25 (iris) · 23,93 · 25,83 · 27,20 · 27,77 · 29,20 · 30,70 · 32,20 · 35,20 · 36,80 · 38,87 · 40,30 · 42,30 ·
43,67. Coinciden con "Corrección r2". Todos limpios: ningún cuadro suelto de otro plano, ni flashes.

**Veredicto: NO se entrega todavía por UN defecto (ALTA, barato): la cola de "Esta." apunta al renglón de Bruno M.
(ALQ-5C-12) y no al de Agustina, justo en el remate de la parte 2. Las 3 MEDIAS de r2 quedaron arregladas. Con la cola
corregida (y, si se puede, la MEDIA 1), se entrega.**

## Verificación de r2

| r2 | Estado | Dónde |
|---|---|---|
| M1 mano que atiende sin tocar / índice suelto | OK: no hay mano; anillo en el botón verde 13,87-13,90 y 36,93-36,97, después "0:00" | `cuts/g2.jpg` fila 1, `cuts/g5.jpg` fila 4 |
| M2 cuadro de pantalla de bloqueo en Q4b | OK: "Llamada entrante" desde el primer cuadro (36,80) | `cuts/k23_36.8.jpg` |
| M3 cuadro de oficina vacía en Q4a | OK: el primer cuadro (35,20) ya tiene la tarjeta de liquidación | `cuts/k22_35.2.jpg` |
| B2 "Pagos sin identificar: 0" con filas identificando | OK: "Identificando pagos…" en gris hasta 28,7; recién ahí el verde | `hs/h14.jpg` |
| B4 chip "Día 9." pisando el marco | OK | `full/f33.9.png` |
| B5 chip "Día 10, 9:00." cortado | OK: se apaga en el lugar (4,50-4,63) | `cuts/g0.jpg` fila 3 |
| B6 panel final textos chicos / título al borde | OK: textos grandes, título con aire | `full/m4.jpg` (3.º) |
| B1 silla de Diego bloque negro | OK: navy con borde (también en la portada) | `full/m4.jpg` (2.º) |
| B3, B7, B8, B9 | Siguen (aceptados por el constructor; bajos) | — |

Cuadro 0: "INMOBILIARIAS" gigante y entero, chip "Día 10, 9:00.", burbuja de Don Alberto con la cola al celular,
Silvana con la tira del extracto y Diego atrás: OK (`full/f0.png`). Portada: OK (Silvana y la tira llenando la mitad de
arriba, sello "INMOBILIARIAS", "Día 10 del mes." / "¿Me depositaste?", textos dentro de 285-1635; `full/portada.jpg`).
Ortografía de burbujas, carteles e interfaces: sin errores (Rodríguez con tilde en los dos lados, "Devuélvame", "Entró",
"Comentá"). Cuentas: 30.000 − 2.400 − 1.800 = 25.800; contadores 0 → 41 → 42 → 43 → 45 de 46 coherentes con "Sin pagar".

## ALTA

1. **30,83-32,13 · la cola de la burbuja "Esta." apunta al renglón equivocado.** La burbuja de Diego quedó sobre el
   renglón de $ 22.000 y su cola sube hasta la etiqueta "ALQ-5C-12" de **Bruno M. · 5C**. El renglón que se agranda y
   queda resaltado es el de Agustina (ALQ-3B-12), arriba de todo. Es el remate de la parte 2 ("¿Y cuál es la de
   Agustina?" / "Esta."): la flecha le dice al que mira "la de Bruno", justo lo contrario del chiste de identificar el
   pago correcto. `full/f31.2.png`, `hs/h15.jpg`, `cuts/g4.jpg` (fila 4, 30,83). Arreglo: la cola hacia el renglón de
   Agustina (p. ej. burbuja a la derecha del renglón 3B, debajo del tilde, con la cola para arriba hacia "ALQ-3B-12"), o
   sin cola (en off, como "Ni los llamé.") y un recuadro/flecha verde propio sobre el renglón de Agustina.

## MEDIA

1. **33,60-34,85 · "Ni los llamé." tapa el título del panel.** La burbuja (bien: sin cola, cabecera "Diego", 1,25 s)
   se apoya arriba a la derecha y deja el título cortado: se lee "Alquiler | día 9", como texto mal cortado. Abajo del
   panel, entre la última fila (Lucas F.) y el borde inferior, hay una franja vacía de ~200 px de canvas.
   `full/f33.9.png`, `hs/h16.jpg`, `cuts/g5.jpg` (fila 2). Arreglo: bajar la burbuja a esa franja vacía (y ~1460-1640) o
   ponerla sobre el ladrillo arriba del monitor, sin pisar el título.

## BAJA

1. **9,53-9,70 · Silvana levanta el celular delante de la boca** mientras arranca "Ella paga siempre."; parece que habla
   tapada por el teléfono hasta que entra el inserto (9,75). `full/m4.jpg` (1.º). Opcional: el celular a la altura del
   pecho.
2. **5,6-6,9 · el rótulo "¿Rodríguez? No hay ningún inquilino Rodríguez" tapa renglones del extracto** y asoman cifras
   cortadas ("0") a su derecha; durante el trazado (5,9) la guía se ve como "//". `full/f5.9.png`, `full/f6.5.png`.
3. **4,75-6,90 · "EXTRACTO DE CUENTA" pegado al borde superior** del cuadro durante el push-in (el título queda a ~20 px
   del borde). `hs/h02.jpg`, `hs/h03.jpg`.
4. Siguen de r2 (aceptados): B3 índice de "Una." de canto (8,75-9,5), B7 textos chicos del celular ("propietario",
   "altavoz/silenciar/colgar") y mancha de piel en la esquina izquierda (13,7-15,7 · 36,8-42,3), B8 cierre cerrado con
   Diego y Silvana cortados por los bordes y "SILVANA PROPIEDADES" rozando el borde superior (43,67-46,70), B9 rodete de
   la portada arriba de y 285.
