# parrilla-comanda · revisión de arte r3b (verificación del retoque final, QA independiente sobre el MP4)

Fuente: `renders/parrilla-comanda-final.mp4` (09:49, 46,08 s, 1080x1920, 30 fps, 1382 cuadros). Solo ffmpeg.
Cuadros en `renders/qa-arte-r3b/`: `p6/NNN.jpg` (30 fps desde 16,4: t = 16,4 + (NNN−1)/30) y su hoja `p6-all.jpg`;
`q6/NNN.jpg` (30 fps desde 39,4) y `q6-all.jpg`; `q6z.jpg` (30 fps 40,38-41,55, recorte de la tabla y la parrilla);
`full/t<t>.jpg` (cuadros a 1080), montajes `m_p6.jpg` (17,15 · 17,4 · 17,7 · 18,05), `m_q6.jpg` (40,45 · 40,7 · 41,0 · 41,3),
recortes `zp6.jpg` (17,7) y `zq6.jpg` (40,45 · 40,7 · 41,3); hoja de todo el reel a 2 fps en `hoja1.jpg` (0-23,5) y
`hoja2.jpg` (24-46).

Cortes medidos (scene > 0,25): 3,83 · 4,93 · 6,87 · 8,87 · 10,07 · 11,67 · 12,83 · 14,17 · 16,00 · 17,10 · 18,17 · 18,70 ·
20,83 · 24,20 · 27,57 · 30,37 · 32,97 · 36,00 · 38,63 · 40,40 · 41,53 · 42,63. Igual que r3 menos el corte de 40,93
(el inserto Q6b ya no existe).

**Veredicto: SE ENTREGA. 0 ALTA, 1 MEDIA (nueva, no bloquea), 4 BAJA nuevas o que siguen en los tramos tocados.**
La ALTA de r3 (pantalla marrón lisa) desapareció y la MEDIA de la guía sobre la cara quedó resuelta. Fuera de los dos
tramos no cambió nada (hoja a 2 fps idéntica a r3: cuadro 0, P1-P5, cartel, Q1-Q5, tarjeta).

## Verificación de r3

| r3 | Estado | Nota |
|---|---|---|
| ALTA 1 · Q6b 0,6 s de pantalla marrón con astilla naranja (40,93-41,53) | **Resuelta** | Ya no hay inserto. Q6 es un solo plano 3/4 alto de 40,40 a 41,53: Raúl, la parrilla, la tabla que se corre, el mostrador y la pantalla entera "Comandas 0:50 · Sin comandas activas · Hoy: 61 comandas ✓". Ningún cuadro liso ni objeto cortado raro (`q6-all.jpg`, `m_q6.jpg`). |
| MEDIA 2 · guía de "2 entrañas jugosas, listas" cruza la cara (17,10-18,15) | **Resuelta** | Caja abajo a la derecha sobre el mostrador (y ≈ 1000-1130); la guía sale de la entraña y baja en diagonal corta, lejos de la cara en todos los cuadros (`m_p6.jpg`). Raúl parpadea (17,33-17,43) y después baja la mirada hacia la derecha, hacia el papel. Pero ver BAJA 1. |
| MEDIA 3 · manos tipo mitón sobre la parrilla en Q6 (40,40-40,93) | **Parcial → BAJA 2** | El plano nuevo es más abierto: las manos se ven más chicas y el gesto (una mano empuja la tabla) se lee. Siguen siendo bultos sin dedos y la mano derecha queda apoyada sobre la rejilla. A esta escala ya no llama la atención. |

## "Costumbre." ¿se lee como callback?
**Sí, suficiente.** La secuencia se lee como: panel "Perdidas 0 / Mesas que se fueron 0" → Raúl, solo y de noche, corre la
tabla por reflejo mirando abajo → la pantalla dice "Sin comandas activas" → primer plano "Costumbre." con media sonrisa. El que
vio P6 (la comanda pegada abajo de la tabla) entiende el gesto. Lo que no se ve es la "mancha de grasa donde estuvo la comanda"
que dicen las notas: el lugar que deja libre la tabla es madera marrón lisa, sin marca (BAJA 3). No frena: el gesto y la
pantalla vacía cargan el chiste.

## MEDIA

1. **40,60-41,53 · Q6: la tabla atraviesa el borde trasero de la parrilla.** Al correrse, la tabla se desliza hacia la izquierda
   por encima de la rejilla y la barra negra del borde de la parrilla la corta de lado a lado (franja oscura sobre la madera a
   40,7; a 41,3 la tabla queda medio "hundida" en el borde y flotando sobre las brasas). `zq6.jpg` (2.º y 3.º), `q6z.jpg`
   filas 2-4, `full/t40.7.jpg`, `full/t41.3.jpg`. En el celular se ve como una línea oscura sobre la tabla durante ~0,9 s,
   en un plano donde el ojo está en la pantalla y en la cara; no se lee como glitch grave. Esperaría la tabla un poco más
   alta (y) o corriéndose hacia el fondo/derecha, sin pasar por la parrilla. **No justifica otro render de ~50 min por sí
   sola**; si se re-renderiza por otra cosa, corregirla.

## BAJA (nuevas o que siguen en los tramos tocados)

1. **17,33-18,15 · P6: la caja del rótulo tapa la mitad de abajo de la comanda.** El papel sobre el mostrador queda justo
   detrás del borde superior de la caja: solo asoman "M 9" y "ENTR." y la punta de la guía cae encima del papel
   (`zp6.jpg`, `full/t17.7.jpg`). Raúl mira hacia ahí, así que el reveal funciona, y el inserto de 18,17-18,70 muestra el papel
   grande y legible. Mejor: caja ~80 px más abajo o la comanda un poco más a la derecha.
2. 40,40-41,53 · Q6: manos sin dedos (mitones), la derecha apoyada sobre la rejilla. Ver tabla de arriba.
3. 40,7-41,53 · Q6: no se ve la mancha de grasa donde estuvo la comanda; el lugar vacío es madera lisa. El callback se entiende
   igual por el gesto y la pantalla.
4. 40,40-41,53 · Q6: el texto de la pantalla mide ~34 px de alto ("Sin comandas activas") y "Hoy: 61 comandas ✓" un poco menos;
   se lee en el celular pero al límite. Raúl cortado por el borde izquierdo (oreja) y ojo derecho medio tapado por la nariz al
   mirar abajo, igual que en r3; leve.

Las 11 BAJA de r3 fuera de estos tramos siguen como estaban (no se tocaron): P2 riel chico, P5b bulto blanco, P5c Raúl chico,
Q2/Q4 cortes laterales, celular sin marco, Mesa 12 a las 21:54, panel vacío ~0,8 s, detalles de portada.

## Lo que está bien en los tramos tocados
- P6: guía y caja limpias, sin tocar la cara en ningún cuadro a 30 fps; parpadeo natural; mirada al papel; corte al inserto
  (18,17) y a "Ya salió." (18,70) sin pop ni cuadro intermedio raro.
- Q6: corte desde el panel (40,40) y hacia "Costumbre." (41,53) limpios, sin cuadro negro ni texto fantasma; la burbuja
  "Costumbre." entra a ~41,7 y queda hasta el plano de la tarjeta (42,63); la tarjeta entra a ~43,0 sin problemas.
- Ortografía de lo nuevo correcta: "2 entrañas jugosas, listas", "Comandas", "0:50", "Sin comandas activas", "Hoy: 61 comandas ✓"
  (61 coincide con el panel de la noche).
