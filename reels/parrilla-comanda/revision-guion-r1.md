# parrilla-comanda · revisión de guion y datos · ronda 1 (03-12)

Revisado: `guion.txt`, `plan.md`, `fuentes.md`, `descripcion.txt`, `portada.json` + `portada.png`, `NOTAS-constructor.md`,
`partes/voces.md`, "Hechos" de `ideas.md`, y el MP4 final (`renders/parrilla-comanda-final.mp4`, 49,51 s) en cuadros cada
0,25 s (`renders/qa-guion-r1/hoja0..7.png`, 6,25 s por hoja, 5x5) + tiras en 5,3-6,9 s y 17,9-19,5 s. STT (Google, `tiempos.mjs`)
sobre r5, f4, s4, r2, f6 y narrador. No se abrió Chrome.

## Veredicto
**Guion y datos: pasa en contenido, con 1 ALTA de portada (barata de arreglar).** El chiste pega: "Ya sale" tres veces
→ "Ya salimos nosotros." es un remate limpio que un dueño de parrilla (y cualquier mozo) reconoce y se lo manda a otro;
"Ya salió." con el papel engrasado es un buen remate del remate, y la parte 2 cierra con callbacks ("¿Ya?" / "Ya salió.",
la tabla por "Costumbre."). Nadie queda mal: Susana amable y con humor, Fabián va a buscar la comanda, Raúl nunca la
recibió. No repite remates de resto-reservas ("Llegaron."), parrilla-no-vuelve ("maestro") ni pizzeria-pedidos ("Cenamos.").
El rubro anterior en Hechos es talleres (no se repite rubro seguido).

## Lo que está bien (verificado en cuadros)
- Cuadro 0: "PARRILLAS" grande arriba + chip "Sábado, 21:40.", la mesa 9 con Susana pidiendo, el salón lleno (hoja0 f001).
- Plata del dolor: "Mesa 9 que se fue: 4 × $ 1.500 = $ 6.000" (17,25-18,1 s, cuenta correcta) y "2 entrañas, para nadie" (21 s).
- Libreta "M 9 · 21:40 · 2 ENTR. JUG. · 1 PROV." = papel engrasado en P6 = celular Q1 (Entraña ×2 Jugosa, Provoleta ×1,
  Enviada · 21:40) = pantalla (Mesa 9 · 21:40 · Fabián · 2 Entraña JUGOSA · 1 Provoleta) = "Mesa 9 · 14 min · Entregada ✓"
  a las 21:54 (21:40 + 14, cierra). Stock Q1 quedan 6 → 4 al enviar (cierra).
- Cartel "Un sistema / de comandas / más tarde…" sin "Scalerics" (22,25-24,9 s). Sin marcas: "Parrilla Raúl" inventado.
- "Comentá COMANDA" en tarjeta (45,6 s →), en la voz (r5) y en la línea 1 de `descripcion.txt`; videollamada en línea 5;
  6 hashtags. Producto = sistema a medida (pedidos + stock), dentro de lo que se vende.
- Voseo correcto ("Comentá", "¿Te la marco?"). Sin rayas largas, sin "bot". Ortografía de burbujas y carteles OK.
- Portada: personajes llenando la mitad de arriba, `chica` "Sábado, 22:25." (2 palabras), `grande` 3 palabras entre signos,
  `sello` PARRILLAS, navy + verde.

## Defectos
1. **ALTA** · portada · `renders/qa-guion-r1/portada-n.png`: con line-height .9 el punto de la "¿" de la primera línea cae
   justo sobre la N de la segunda y se lee **"¿Y LO ÑUESTRO?"**. Es lo que se ve en la grilla. (En anotamelo el punto cae sobre
   la D y no se confunde; con N sí.) Esperaría que no se toque: p. ej. `grande` en una línea, o que la segunda línea no arranque
   bajo la "¿" (correr el salto o subir el interlineado solo en esta portada).
2. **MEDIA** · 41,7-43,5 s (`hoja6`, f019-f023) contra 35,4-38,6 s: el panel dice **"Entraña: agotada a las 23:10"**, pero la
   última entraña la marca Fabián en Q4, que va entre Q3 (pantalla "21:44") y Q5 ("Sábado, 21:54."): se agotó antes de las 21:54.
   Cambiar el panel a una hora ≤ 21:54 (p. ej. "agotada a las 21:50") o darle a Q4 su propio chip coherente.
3. **MEDIA** · 5,5-6,7 s (`tira-papel.png`): la caída de la comanda, que sostiene todo el remate del remate, es un papelito de
   ~3 % del ancho que planea delante de las botellas y queda abajo del borde de la tabla casi invisible. Sin sonido no se
   registra que se cayó ni dónde quedó. El plan pedía el papel ≥ 25 % del ancho cuando se suelta y la esquina asomando con guía.
   Esperaría un inserto o push-in al papel soltándose y una flecha/guía chica a la esquina bajo la tabla.
4. **MEDIA** · voces: STT oye "comentá **con banda**" en r5 (cierre, la palabra a comentar: si suena así, nadie sabe qué
   escribir) y no oye el "Ya" inicial en s4 "Ya salimos nosotros." (el remate), f4 y f6. La envolvente de s4 arranca con
   habla a los 0,05 s, así que el "Ya" probablemente está pero recortado muy al ras. Escuchar las cuatro; regenerar r5 si
   "COMANDA" no se entiende y dejar 60-80 ms de aire antes del "Ya" en s4.
5. **MEDIA** · proporción / largo: 49,5 s (CLAUDE.md: con diálogos hasta ~45 s); parte 1 22,25 s (el plan pedía 20). Parte 2 +
   cierre = 50 % justo y su primer segundo (24,9-26 s) repite el pedido antes de que aparezca la interfaz: la solución
   en pantalla real arranca en 26 s (≈ 47 %). Recortar ~1,5-2 s de la parte 1 (P2 o P3) lo pone en regla.
6. **BAJA** · 32,2-35,3 s (`hoja5`): la pantalla dice "21:44" fija mientras la Mesa 9 (entró 21:40) pasa de 2 a 4 min, y la
   Mesa 12 salta de 19 a 22 min de golpe mientras las otras suben 1. Que la 12 pase 19 → 20 → 21 ("espera de más" al cruzar 20)
   y la 9 marque 4 min a las 21:44 (o el reloj de arriba avance).
7. **BAJA** · 29-33 s: tarjeta de la pantalla "2 Entraña" (debería ser "2 Entrañas"; mismo con "2 Chorizo", "2 Tira").
8. **BAJA** · `descripcion.txt` línea 2: "terminó pegada abajo de una tabla"; en el video queda abajo de la tabla sobre el
   mostrador (no pegada). Cambiar a "terminó abajo de la tabla de servir" o dejarla pegada en el 3D.
9. **BAJA** · 2,9-3,6 s (`hoja0`, f012-f015): "¡Ya sale!" sale de una cabeza tapada al fondo a la derecha; Fabián con la libreta
   no se distingue en el cuadro (el plan lo quería escribiendo en primer plano). Sin sonido no queda claro quién promete.
10. **BAJA** · 45,6-49,5 s: el cierre dura 3,8 s (la vara dice 2,5-3 s).
11. **BAJA** · 4,9-5,9 s: el rótulo "Sábado, 21:40: 15 comandas colgadas" repite la hora que ya está en el chip de arriba.
