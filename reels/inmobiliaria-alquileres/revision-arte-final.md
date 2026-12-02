# inmobiliaria-alquileres · revisión de arte FINAL (QA visual independiente, sobre el MP4)

Fuente: `renders/inmobiliaria-alquileres-final.mp4` (46,30 s, 1080x1920, 30 fps). Solo ffmpeg.
Cuadros en `renders/qa-final/`: `c/NNNN.jpg` (cada 0,5 s, rotulados), `hs/h0..h7.jpg` (hojas de 6 s),
`cuts/k_<t>.jpg` y `cuts/g0..g5.jpg` (12 cuadros a 30 fps desde t-0,2 en cada corte), `full/` (cuadros a 1080 y `m.jpg`).
Cortes (scene > 0,2): 1,77 · 3,07 · 4,60 · 6,80 · 8,23 · 9,37 · 11,40 · 12,57 · 13,53 · 15,50 · 17,80 · 18,87 · 20,80 ·
22,8-23,0 (iris) · 23,67 · 25,60 · 26,93 · 27,50 · 28,90 · 30,40 · 31,90 · 34,90 · 36,50 · 38,53 · 39,93 · 41,90 · 43,27.
Todos limpios: ningún cuadro suelto de otro plano, ni flashes, ni texto fantasma, ni geometría atravesando personajes.

**Veredicto: SE PUBLICA. ALTAS: no. MEDIAS: no. Quedan solo bajas.**

## Verificación de r3
| r3 | Estado | Dónde |
|---|---|---|
| ALTA cola de "Esta." al renglón de Bruno | OK: burbuja sin cola (cabecera "Diego"), el renglón de Agustina agrandado con borde verde y tilde, los demás apagados (30,53-31,87). Se lee "esta = la de Agustina". | `full/m.jpg` (1.º), `cuts/g3.jpg` fila 5, `cuts/g4.jpg` fila 1 |
| MEDIA "Ni los llamé." tapando el título | OK: burbuja arriba a la derecha, fuera del panel; título "Alquileres de diciembre / día 9" entero (33,5-34,87) | `hs/h5.jpg`, `cuts/g4.jpg` fila 2 |
| B1 celular delante de la boca en P4 | Mejoró: en el pecho desde ~9,50; queda 9,37-9,47 a la altura de la boca (2-3 cuadros con la burbuja ya puesta) | `full/m.jpg` (3.º), `cuts/g1.jpg` fila 1 |
| B2 rótulo "¿Rodríguez?" tapando cifras | OK: de borde a borde, sin cifras cortadas a la derecha | `full/m.jpg` (4.º) |
| B3 "EXTRACTO DE CUENTA" pegado arriba | OK: con aire | `hs/h0.jpg`, `hs/h1.jpg` |

Cuadro 0 (INMOBILIARIAS, chip, burbuja de Don Alberto, Silvana con el extracto): OK. Cierre 43,27-46,30: "Comentá ALQUILER" y scalerics.com legibles.
Ortografía: sin errores. Cuentas: 30.000 − 2.400 − 1.800 = 25.800; contadores 41 → 44 → 45 de 46 coherentes con "Sin pagar".

## BAJA (no frenan la publicación)
1. 9,37-9,47 · Silvana con el celular a la altura de la boca mientras entra "Ella paga siempre." (ya anotado por el constructor).
2. 5,6-6,8 · bajo el rótulo "¿Rodríguez?" asoma la mitad superior del renglón "10/12 · PAGO DE SERVICIOS" cortada por la burbuja de Diego, y la guía cruza "PAGO|DE". Menor.
3. 34,90-35,00 · la tarjeta de liquidación arranca con solo el título (las filas entran animadas): construcción, no vacío; OK.
4. Siguen aceptados de rondas anteriores: B7 textos chicos del celular (altavoz/silenciar/colgar), B8 letrero "SILVANA PROPIEDADES" cortado por el borde superior en el cierre (43,27-46,30), B9 rodete de la portada.
