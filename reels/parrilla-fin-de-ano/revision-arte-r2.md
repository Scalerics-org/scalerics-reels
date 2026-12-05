# parrilla-fin-de-ano · revisión de arte r2 (QA visual independiente, sobre el MP4)

Fuente: `renders/parrilla-fin-de-ano-final.mp4` (48,32 s, 1080x1920, 30 fps). Solo ffmpeg, sin Chrome.
Cuadros en `renders/qa-arte-r2/`: `c/NNNN.jpg` (cada 0,25 s, NNNN = t·4 + 1), `h/hNN.jpg` (hojas de 16 cuadros = 4 s:
hNN = segundos 4·(NN-1) a 4·(NN-1)+3,75), `cuts/c_<t>.jpg` (tiras a 30 fps de t-0,2 a t+0,2 en cada corte; juntas en
`cuts/A..D.jpg`), `full/t<t>.jpg` (cuadros a 1080), `crop/` (recortes de cabezas, rótulos), `m1.jpg` / `m2.jpg` (cuadros a 540).

Cortes medidos (scene > 0,15): 3,57 · 4,50 · 5,97 · 7,27 · 8,17 · 9,27 (borrado) · 9,93 · 12,20 · 14,37 · 16,60 · 17,37 ·
19,03 · 20,43 (cartel) · 23,00 (iris) · 24,63 · 28,40 · 29,80 · 31,23 · 33,83 · 36,50 · 38,50 · 40,00 · 42,57 · 43,87 · 45,07.
Coinciden con los tiempos de "Corrección r1" en NOTAS-constructor.md.

## Veredicto: SE PUEDE ENTREGAR después de corregir 1 MEDIA de cámara (P4c). 0 ALTA, 3 MEDIA, 9 BAJA.

Los tres ALTA de r1 están resueltos: ninguna cabeza se atraviesa (lo medí también en `tres.js`: cabeza R 0,27 + orejas
0,045, escala 0,72 → 0,45 m de oreja a oreja contra 0,52 m entre lugares: quedan ~7 cm libres), los comensales tienen cejas y
boca, Q4 muestra las tres mesas separadas con piso entre medio y la portada deja las 12 sillas vacías con sus platos ARRIBA
del texto. Lo que queda que no se entregaría así es el plano P4c (16,60-17,36): un plano marrón cruza el tercio de arriba en
diagonal (la cámara nueva, alta, queda por encima o pegada a una viga o al techo). Es una corrección de cámara chica; si se
arregla, no hace falta otra ronda completa, alcanza con mirar ese plano en el render nuevo.

## Estado de los puntos de r1

| # | r1 | Estado r2 |
|---|----|-----------|
| 1 | ALTA · cabezas atravesadas en P4 / P4c | **Resuelto** (no se atraviesan). Queda como MEDIA nueva (N2) que en P4 (12,2-14,36), con cámara en el eje de la mesa, las filas se leen como una columna de pelos con los ojos asomando al costado. |
| 2 | ALTA · Q4 pared de cabezas, cabezas gigantes cortadas, no se ven las mesas de 8 y 4 | **Resuelto.** Tres tramos con piso entre medio, sin cabezas cortadas abajo, rótulo "30 cubiertos · 30 personas ✓ / Leandro 18 · grupo de 8 · grupo de 4". `full/t36.8.jpg`, `crop/q4_mid.jpg`. |
| 3 | ALTA · portada: cabezas fundidas, texto tapa las sillas vacías | **Resuelto.** Sillas y platos vacíos en y 600-1080, por encima del texto; los 18 arriba a la izquierda. Ver N9 (detalles BAJA). |
| 4 | Pizarra con rectángulos fantasma | **Resuelto** (`full/t5.6.jpg`, `full/t9.5.jpg`, `full/t40.5.jpg`). |
| 5 | Q3 pastillas desbordadas | **Resuelto** (`full/t35.9.jpg`: "Grupo de 8 · seña ✓" y "Grupo de 4 · seña ✓" dentro, "30 lugares vendidos" con margen). |
| 6 | Q1i textos tocando bordes, chip pisando burbuja | **Resuelto** (`h/h07.jpg`, 25,25-27,75). |
| 7 | Leandro pelo casquete + astillas de cuello; astillas en el chaleco de Fabián | **Pelo: resuelto** (volumen texturado, cejas por delante). **Astillas: no resuelto** (ver N5, BAJA). |
| 8 | Q5 saco como placa gris | **Resuelto** (saco puesto, `full/t40.5.jpg`). |
| 9 | Chip "Sábado, 0:40." | **Resuelto** ("Sábado, 23:50."). |
| 10 | "Confirma cada uno." de borde a borde | **Resuelto** (dos líneas, `full/t28.6.jpg`). |
| 11 | Tablet cortada y pantallas vacías en primeros planos | **Resuelto** (sin tablet; el celular de Raúl dice "Cena 2027 / Leandro · grupo / Seña online"; ver N7). |
| 12 | Q4b encuadre flojo | **Resuelto** (`full/t38.9.jpg`: altura de ojos, pinza en cuadro, rótulo abajo). |
| 13 | Rótulo P4 tapa los cubiertos vacíos | **Resuelto** (rótulo a la derecha, punta vacía libre, `full/t13.6.jpg`). |
| 14 | P2 plano flojo, mostrador vacío | **Parcial.** Ya no hay cuadros vacíos (el chat queda hasta que cae el cajón), pero el celular 3D sigue chico (~20 % del ancho) con burbujas en blanco y la mitad de abajo es mostrador liso. BAJA (N8). |
| 15 | Comensales sin cara | **Resuelto** (cejas y boca, `full/t16.7.jpg`). |
| 16 | Chip aplastado en el primer cuadro; falta chip en Q1 | **Aplastado: resuelto.** Falta de chip: sigue y se suma Q2 (N6, BAJA). |
| 17 | Tiza flotando | **Parcial:** se ve un punto blanco en la yema, no una tiza en la palma (`full/t5.6.jpg`). BAJA (N5). |
| 18 | Q3 panel con mitad vacía | **Resuelto** (el aviso entra a los 0,1 s; la mitad de abajo se llena en ~1,5 s con tarjetas que entran de a una, se lee como animación, no como vacío). |
| 19 | Q2 fila cortada, navy vacío arriba | **Resuelto en lo esencial** (la lista scrollea y Diego queda entero desde 31,0). |
| 20 | Mancha verde cortada en el borde derecho del cierre | **No resuelto:** un rectángulo verde (la franja del mostrador) cortado por el borde en x 1015-1080, y 1560-1620, de 45,07 a 48,32. `full/t45.6.jpg`. BAJA. |
| 21 | Cabezas cortadas por el borde en P1/P3; cola de la burbuja en el pelo de Leandro | **Cabezas: resuelto.** **Cola: sigue** clavada en el pelo de Leandro en P1 (`full/t0.5.jpg`) y Q5 (`full/t40.5.jpg`). BAJA. |
| 22 | Iris con punto oscuro | **Resuelto** (`cuts/B.jpg` última fila: el iris abre ya mostrando la escena). |
| 23 | Párpados como bultos | **Sigue apenas** (una sombra de piel bajo la ceja derecha en 38,5-39,9, `full/t38.9.jpg`). BAJA, módulo. |
| 24 | Raúl sin tiza en el cuadro 0; Fabián borra sin trapo | **Trapo: resuelto** (8,5-9,25). **Tiza en el cuadro 0: no se ve.** BAJA. |
| 25 | Calva asomando sobre la lámpara en Q4 | **Resuelto** como tal; ahora la cabeza de Raúl al fondo queda cortada por el borde de abajo de la burbuja (N4, BAJA). |
| 26 | Portada: `chica` de 5 palabras casi del tamaño de `grande` | **No resuelto** (decisión del coordinador según NOTAS). BAJA. |

## Defectos nuevos o que quedan

### MEDIA

**N1 · 16,60-17,36 · P4c (la pausa antes de "Muchos eran el lunes."): plano marrón que corta el tercio de arriba en
diagonal.** La cámara nueva "desde arriba en diagonal" queda pegada o por encima de una viga / del techo: una placa marrón
oscura lisa ocupa desde la esquina superior derecha hasta x≈0, y≈180 y x≈1080, y≈560 (~25 % del cuadro), y debajo se ven
comensales de las mesas de atrás cortados por ese plano (la cabeza de arriba a la izquierda en x 0-100). Es una pantalla
lisa sin objeto en el plano que tiene que vender el remate. `full/t16.7.jpg`, `full/t17.0.jpg`, `h/h05.jpg` (16,5-17,0),
`cuts/c_16.6.jpg`. Sugerencia: bajar la cámara bajo la altura del techo o esconder la viga/techo de ese plano (visible =
false en P4c), y verificar que arriba quede la pared navy o la mesa.

**N2 · 12,20-14,36 · P4 (cuenta de 0 a 18): las dos filas se leen como columnas de pelo.** Ya no se atraviesan, pero con la
cámara en el eje de la mesa cada cabeza tapa la cara de la siguiente: quedan bochas de pelo en fila con los ojos asomando
al costado (`crop/p4_heads.jpg`), y arriba a la derecha dos cabezas canosas se juntan en una sola mancha gris (x 560-700,
y 690-810 en `full/t13.6.jpg`). Se lee "mucha gente", que es lo que importa, pero en el celular parece una masa. Sugerencia:
cámara un poco más alta o corrida al costado (como en la portada) para que se vean las caras de una fila.

**N3 · 28,40-29,79 (Q1c) y 42,57-43,86 (Q5b): Raúl en primerísimo plano con la cara cortada por el borde derecho.** El ojo
y la ceja derecha tocan / salen por x=1080 y la cabeza ocupa 100 % del ancho; además la calva gris muestra anillos de
degradé (bandas) que la compresión de Instagram va a empeorar. `full/t28.6.jpg`, `h/h08.jpg` (28,5-29,5), `h/h11.jpg`
(42,5-43,5). Sugerencia: abrir el plano ~15 % o centrar la cara para que los dos ojos queden dentro del 90 % seguro.

### BAJA

**N4 · 36,50-38,49 · Q4:** la cabeza de Raúl al fondo (detrás de la parrilla, x 500-560, y≈660) queda cortada por el borde
inferior de la burbuja "¡Raúl! ¡Somos dieciocho!": asoma media cara naranja. `full/t36.8.jpg`, `crop/q4_mid.jpg` arriba.
Sugerencia: burbuja un poco más arriba o Raúl visible entero (es a quien le hablan).

**N5 · astillas y tiza:** el cuello blanco de Leandro sigue con picos de polígonos sueltos (x 660-860, y 1140-1200 en
`full/t0.5.jpg`; también 40,0-43,86 en `full/t40.5.jpg`), y el chaleco de Fabián muestra los mismos picos blancos en los
hombros (x 190-240 y 400-440, y≈1100 en `full/t40.5.jpg`). La tiza de P1d es un punto blanco en la yema (`full/t5.6.jpg`)
y Raúl no tiene la tiza en el cuadro 0.

**N6 · chip ausente:** no hay chip de tiempo en 23,00-23,23 (el iris de Q1) ni en todo Q2 (29,80-31,22, la tablet de
confirmaciones). Los demás planos lo tienen. `h/h07.jpg` (29,75-31,0), `cuts/c_23.0.jpg`. Sugerencia: "Lunes 7" o un día
intermedio en Q2 ("Miércoles 16.").

**N7 · 28,40-29,79 · el celular de Raúl dice "Cena 2027" el lunes 7** (cuando la cena que está armando es la de este año).
Se lee apenas (~25 px), pero contradice la escena; en Q5b sí corresponde. Sugerencia: "Cena fin de año" en Q1c y "Cena 2027"
solo en Q5b.

**N8 · 5,97-7,26 · P2:** el celular 3D queda chico con burbujas en blanco (la información está en la tarjeta plana) y la mitad
de abajo es mostrador liso; en 5,97-6,03 la tarjeta "Mensajes · Raúl" aparece vacía 2 cuadros. `full/t6.3.jpg`, `cuts/A.jpg`
fila 3. En 8,17-8,27 la tarjeta "Leandro" también arranca vacía 3 cuadros (`cuts/A.jpg` fila 5), y en 29,80-29,95 la tablet de
Q2 arranca con los contadores en 0 y la lista vacía (`cuts/C.jpg` fila 3): se lee como "carga", aceptable.

**N9 · portada:** el sello "PARRILLAS" tapa las cabezas de la fila de comensales (x 70-440, y 285-395); los comensales de la
izquierda quedan cortados por el borde (x 0-60); los primeros 260 px son navy vacío; `chica` sigue con 5 palabras y casi del
tamaño de `grande` (#26). Nada de esto cae fuera del 4:5 (texto en y 1110-1590). Sugerencia: subir el encuadre o bajar el sello
a una zona de piso; `chica` "Sábado, 21:30." si el coordinador lo acepta.

**N10 · 45,07-48,32 · cierre:** rectángulo verde cortado en el borde derecho (x 1015-1080, y 1560-1620) (= #20).

**N11 · 0,00-3,54 y 40,00-43,86:** la cola de la burbuja se clava en el pelo de Leandro (= #21); en Q5 la burbuja va de x 15 a
x 1065 (casi borde a borde).

**N12 · párpados de Raúl** (= #23), sombra leve en 38,5-39,9.

Ortografía revisada sin errores: "Raúl, la cena de fin de año. Somos treinta.", "¿Y la seña?", "Seña: no", "Le dijo que no a
2 grupos (14 personas)", "Asado para 30: 15 kg", "Raúl, capaz somos 28", "Ah, hay vegetarianos", "¿Cuántos son?", "Entre
veintiocho y vegetarianos.", "30 cubiertos / 18 personas", "Raúl, somos muchos. ¿Hacés precio?", "Muchos eran el lunes.",
"12 lugares vacíos: 12 × $ 1.500 = $ 18.000", "Asado para 30: sobraron 7,5 kg", "Una reserva con seña más tarde…", "Pagar
seña", "Seña paga", "Confirma cada uno.", "Cada invitado confirma y elige su plato", "Dieciocho. Tres vegetarianos.",
"Grupos de diciembre", "parrillada de verduras", "Lugares libres el sábado: 12", "¡Raúl! ¡Somos dieciocho!", "Ya sé.",
"Asado: 7,5 kg · sobró 0 ✓", "¡El año que viene, cuarenta! Después te confirmo.", "Ya te llegó el link.", "Reservá tu fecha",
"Comentá GRUPOS y te mando cómo funciona para tu parrilla", "scalerics.com". Cuentas coherentes (15 asado × 0,5 = 7,5 kg;
sobra 7,5 de 15; 18 + 8 + 4 = 30).
