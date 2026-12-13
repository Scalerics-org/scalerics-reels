# dist-pediste · revisión de arte r4 (pasada final, sobre renders/r4/dist-pediste-final.mp4, 45,97 s, 30 fps, 1.379 cuadros)

Método: solo ffmpeg. 184 cuadros cada 0,25 s en `renders/qa-arte-r4/f/NNNN.png` (NNNN = t*4+1), 16 hojas de 12 cuadros en
`renders/qa-arte-r4/sheets/h00..h15.png` (etiqueta amarilla = segundo), todas miradas. Cuadro por cuadro (14 cuadros, -6/+7,
etiqueta = número de cuadro) en los 14 cortes de las zonas tocadas y sus vecinos: `renders/qa-arte-r4/cortes/c<t>.png`
(6,33 · 7,57 · 9,13 · 16,80 · 17,70 · 19,87 · 22,30 · 31,83 · 33,80 · 34,67 · 35,70 · 40,10 · 41,70 · 42,77). Ampliaciones a
tamaño real en `renders/qa-arte-r4/big/`. Detección de cortes: los mismos 28 de r3 (más el iris 25,37/25,40); 0 cuadros
negros. No medí la diferencia cuadro a cuadro de los 1.379 cuadros como en r3: fuera de los 14 cortes mirados a 30 fps, el
resto está visto cada 0,25 s.

**Veredicto: SE ENTREGA.** 0 ALTA, 0 MEDIA. Los dos MEDIA de r3 están resueltos, los arreglos puntuales se ven en el
render y no encontré regresiones en las zonas tocadas ni en sus cortes. Quedan solo BAJAS (una nueva de 0,4 s y las que
ya se habían decidido no tocar).

## Verificación de los arreglos (13-12)

| Arreglo | Zona | Estado en r4 |
|---|---|---|
| M1 celular "Pidió este." | 31,83-33,77 | **Resuelto.** "En camino" y la tilde con ≈ 25 px de aire; "200" y "fardos" separados ≈ 20 px, "fardos" ya no parece subíndice. Burbuja con cola a la coronilla, cara y boca libres, los dos índices no pisan el texto ("Llega el lunes" entero). Resto mínimo: nuevo B2. `big/t32.9.png`, `cortes/c31.8333.png`. |
| M2 inserto de las tres órdenes | 17,70-19,87 | **Resuelto.** Nico sin celular; con las tres tarjetas puestas (18,17+) no se ven piernas ni zapatos; "Enviado" en navy sobre píldora crema, ≈ 46 px, se lee de un vistazo; tarjetas en x ≈ 30-1050 (sombra hasta ≈ 1068), sin tocar bordes. Mientras entran (17,82-18,17) se ven piernas y zapatos enteros debajo de la primera tarjeta: se lee natural, no como "tarjetas con pies". Resto mínimo: nuevo B3. `big/t17.95.png`, `big/t18.6.png`, `big/a1.png`, `cortes/c17.7.png`, `cortes/c19.8667.png`. |
| "confirmada ✓" | 34,67-35,67 | **Correcto.** Tarjeta "Papelera · orden 0412 / 200 fardos · confirmada" con tilde verde, x ≈ 30-1046, y ≈ 1100-1200, entra con pop de 2 cuadros (1041-1042), tapa el pie del monitor sin pisar texto. `big/g2.png` arriba izq., `cortes/c34.6667.png`. |
| B1 cola de Darío | 6,38-7,54 | **Resuelto.** La cola se ve entera todo el plano y apunta a la gorra. `cortes/c6.3333.png`, `cortes/c7.5667.png`, `big/g2.png` abajo izq. |
| B2 cola nueva de Nico | 7,76-9,13 | **Resuelto.** Cola corta desde la esquina inferior izquierda de la burbuja hacia la coronilla/jopo de Nico; no pisa cara, ojos ni boca; la burbuja ya no apoya en el pelo. Aparece en 7,73 (cuadro 232) con pop limpio. `cortes/c7.5667.png`, `cortes/c9.1333.png`, `big/g1.png` abajo der. |
| B8 colas del inserto de la semana | 40,10-41,68 | **Resuelto en la cola.** Las dos burbujas ("Quince empleados." y "Y nadie se tiene que acordar.") con cola abajo a la izquierda hacia Rubén; no pisan el celular ni el título "Primera semana". Sigue la media cara de Rubén cortada por el borde izquierdo (B5). `cortes/c40.1.png`, `cortes/c41.7.png`, `big/g1.png` abajo izq. |
| B3 "altavoz" | 16,80-22,28 | **Resuelto.** "altavoz" ≈ 32 px en verde, legible; "En llamada" ≈ 24 px (detalle diegético). `big/a23.png` der. |
| B9 párpados de Rubén | 22,0-22,28 | **Resuelto.** Cuadros 663-668: ojos abiertos hasta el corte, sin bultos de piel. `cortes/c22.3.png`. |

## Regresiones buscadas (ninguna)
- Texto fantasma: ninguno en los 14 cortes. Cada burbuja o tarjeta entra con pop de 1-3 cuadros después del corte y no
  asoma antes.
- Burbujas sobre caras: ninguna. Las tres burbujas subidas o con cola nueva no tapan a nadie.
- Bordes: nada nuevo cortado. Lo que toca borde es lo ya anotado en r3 (cartel del rack, monitor de Q1, cara de Rubén en
  el inserto).
- Continuidad: en el inserto de las órdenes Nico va sin celular y en el plano anterior de Nico (7,57-9,13) tampoco se
  le ve la mano: no hay salto.

## Defectos

### ALTA
Ninguno.

### MEDIA
Ninguno.

### BAJA
B1 (nuevo, no visto en r3; no sé si es de este arreglo). **La cola de la última burbuja de Rubén se aplasta contra la
    cabeza** · ≈ 42,35-42,73 s (`sheets/h14.png` 42,50, `cortes/c42.7667.png` cuadros 1277-1282, `big/g1.png` arriba
    izq.). Rubén sube unos píxeles y la burbuja "Quince empleados. Y nadie se tiene que acordar." queda apoyada en la
    coronilla; la cola pasa de triángulo (42,0-42,25) a un muñón achatado. 0,4 s antes del corte al cierre; no tapa la
    cara. Si se toca: burbuja 40 px más arriba.
B2. **"fardos" justo contra el borde derecho de la tarjeta verde del celular** · 31,83-33,77 s (`big/t32.9.png`): quedan
    ≈ 8 px entre la "s" y el borde. Se lee bien; es margen, no pisado.
B3. **Astillas de zapatos bajo la tercera tarjeta** · 18,17-19,87 s (`big/a1.png`): 3-6 px oscuros y blancos asomando
    bajo la sombra de la tarjeta de Darío (y ≈ 1615-1625). Invisible en el celular.
B4. **Párpados caídos de Rubén antes del corte de 16,80** · 16,67-16,77 s (`cortes/c16.8.png` cuadros 500-503). Gesto de
    resignación con la boca ya cerrada (no habla); se lee como gesto. Mismo caso en 13,27-13,60 (r3 B9, segunda parte).
B5. **Media cara de Rubén cortada por el borde izquierdo en el inserto de la semana** (r3 B8, parte no tocada) ·
    40,10-41,70 s.
B6-B10. Siguen como en r3, decididas no tocar: cartel del rack cortado en el pasillo (r3 B4); rótulo "PAPEL HIGIÉNICO ·
    0 / 215" sobre las piernas de Darío con guía hacia afuera (r3 B5); franja inferior lisa en Q3, ahora algo más
    ocupada por la tarjeta "confirmada" (r3 B6); monitor de Q1 cortado 0,33 s (r3 B7); manos anudadas en el triángulo
    9,6-10,45 (r3 B10); cuadro 0 sin el hueco del rack (r3 B11).

## Pasada general (cada 0,25 s)
- Cuadro 0: "DISTRIBUIDORAS" grande en verde, chip de fecha, los tres personajes y el rollo; no está negro ni vacío.
- Personajes que hablan con la boca libre y los ojos abiertos en todas sus líneas.
- Sin geometría atravesando caras, manos sueltas, texturas vacías ni carteles semitransparentes.
- Cartel "Un sistema más tarde…" (23,80-25,37) limpio, sin "Scalerics"; iris de entrada ya grande.
- Cierre: tarjeta "Comentá REPONER…" desde 43,0-43,25 hasta el final (≈ 2,8 s), línea "Un sistema que avisa antes de
  que se acabe · scalerics.com" desde 44,5, todo dentro de la zona segura, boca de Rubén libre.
- Ortografía de burbujas, chips e interfaces: correcta.
