# Revisión de arte · ronda 2 · taller-la-traje-yo-final.mp4 (30 fps, 1545 cuadros)
Cuadros en `renders/qa-arte2/`: `hNN.jpg` (cada 0,25 s), `eNN.jpg` (todos los cuadros, ±0,3 s de los 40 cortes y cambios), `z.jpg`, `y.jpg`, `g.jpg` y `rN.jpg` (ampliaciones y tramos).

## ALTA
Ninguna.

## MEDIA
1. **29,767 (Q2, un solo cuadro, el 893).** Entre "Jefe…" y "Jefe… le sobra un agujero." el recuadro de Maxi desaparece un cuadro: destellan los botones "Le sirve / No le sirve" y el recuadro vuelve a entrar más chico, con pop. Se ve como un parpadeo. Es el único cambio de texto con hueco (5,73, 18,17, 21,27 y 35,60 pasan directo). Causa: `08-render.js:152`, `m5c` termina en `c - 0.04` y `m5b` arranca con pop en `c`. Arreglo: dejar `m5c` hasta que `m5b` esté a tamaño completo, o que `m5b` entre sin pop (los dos recuadros miden lo mismo). `parpadeo-0893.jpg`, `g.jpg` (fila 4)

## BAJA (ninguna frena la entrega)
2. **29,20-30,97 (Q2).** El recuadro de Maxi tapa los dos botones y pisa el marco de abajo de la tablet. Los botones se ven enteros después, en 32,47. Arreglo: bajarlo a la franja libre. `y.jpg`, `e11.jpg`
3. **9,27-9,83 (P2i).** La sombra del recuadro "Jefe…" sigue recortando el borde de arriba de la maza (r1 n.º 15). Los cuatro espárragos se ven enteros. Arreglo: subirlo 30 px. `y.jpg`
4. **44,97-45,63 (Q6o).** Las cabezas de Walter y Óscar se tocan: el pelo de Óscar tapa el borde de la sien de Walter. Los ojos y las caras quedan libres. Arreglo: Óscar unos 40 px a la derecha. `z.jpg`, `y.jpg`
5. **46,83-48,80 (Q6w).** El faro del auto asoma entre el mentón y la llave y parece un aro del llavero. Arreglo: correr el auto. `y.jpg`, `r5.jpg`
6. **3,53-4,47 (P1w).** La mano y el borde de abajo siguen cortando "DE FRENO" (r1 n.º 16). Se leyó entero justo antes. `e02.jpg`
7. **24,87-25,63 y 34,17-34,53 (cocina).** La sombra de la lámpara queda como una mancha oscura suelta en la pared, arriba de la cabeza. Muy tenue. Arreglo: que la lámpara no proyecte sombra. `y.jpg`
8. **Portada.** "SCALERICS" queda en y 1657, debajo del límite 1635 del recorte 4:5. Sale de `herramientas/portada.mjs`, igual en todas. `portada.png`

## Defectos de r1, uno por uno
- **1 llantas:** resuelto. Cuatro agujeros en P1, P1o, P1w, P1c, Q4, Q4w y portada; en Q6 la rueda sale cortada por el borde y lo visible coincide con cuatro.
- **2 toque en la tablet:** resuelto. En 32,47-32,90 el dedo entra a la pantalla de frente y toca "No le sirve".
- **3 llave de Q6:** resuelto. Mano y control sobre el paño navy, por encima del capó y sin tocarlo; luz roja y candado: se entiende que no abre.
- **4 palmada:** resuelto. Dedos enteros sobre la caja, sin tapar la boca.
- **5 foto:** resuelto. La etiqueta se ve en la cámara del celular y después en su pantalla; a cámara queda el frente de la caja.
- **6 y 7 cabezas en P1, Q4 y P3:** resuelto. Maxi atrás y entero, con las dos caras libres. En Q6o queda el roce del punto 4.
- **8 auto tapado en P1:** mejor. Se ven el elevador, la trompa y una rueda.
- **9 manos de Maxi:** resuelto (mangas, puños y pulgares).
- **10 "Acá dice.":** resuelto, el encabezado se lee entero.
- **11 encabezado de la tablet:** resuelto; quedan los puntos 1 y 2.
- **12 boca del cierre:** resuelto hasta el último cuadro. `fin.jpg`
- **13 y 14 disco viejo y maza:** resuelto. La grieta se ve en el primer golpe, las mitades duran ~0,6 s y la pinza queda libre.
- **15 y 16:** siguen (puntos 3 y 6). **17, 19 y 22:** resueltos. **24:** sello resuelto, marca igual (punto 8).

## Veredicto
Sin defectos altos. Corregir el punto 1 (una línea) y volver a renderizar antes de entregar; con eso, se entrega. Los bajos no justifican otra ronda.
