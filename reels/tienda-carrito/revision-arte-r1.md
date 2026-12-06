# tienda-carrito · revisión de arte r1 (QA visual independiente sobre renders/tienda-carrito-final.mp4, 47,5 s)

Método: cuadros cada 0,25 s (12 hojas en `renders/qa-arte-r1/hoja00-11.png`, 4 s por hoja), cuadro por cuadro a 30 fps ±0,3 s
en los 27 cortes (`renders/qa-arte-r1/cut/c_<t>.png`, agrupados en `cut/g0-g8.png`), recortes a tamaño completo
(`renders/qa-arte-r1/full_<t>.png`, `crop_<t>.png`, `c_*.png`), alambre (`wire_1.png`, `wire_17.png`) y portada (`portada_s.png`).
Todas las rutas son relativas a `reels/tienda-carrito/renders/qa-arte-r1/`.

## Gravedad ALTA (no se entrega con estos)

1. **0,0-31,6 (todos los planos cercanos de Graciela: 4,27-5,02 · 9,28-10,68 · 25,14-26,54 · 26,54-27,24 · 37,76-40,30) · ALTA.**
   La patilla de los anteojos se ve ATRAVESANDO el ojo derecho: una barra navy horizontal sale del aro y llega a la pupila
   ("—●" dentro del lente derecho). Está en cada primer plano de Graciela. Cuadros: `crop_9.8.png`, `c_26_27.png`,
   `c_37_38.png`, `c_4_6.png`. Arreglo: acortar/rotar la patilla para que vaya por detrás de la cabeza, o esconderla
   (renderOrder/depthTest) y que el lente sea solo el aro.
2. **9,28-10,68 y 25,14-26,54 (Graciela atiende) · ALTA.** El celular es un palito negro flotando delante del cachete y la mano
   no se ve: el puño verde se mete adentro de la cara/cachete. Geometría que atraviesa al personaje. `crop_9.8.png`,
   `cut/g1.png` (fila 4-5). Arreglo: celular de canto pero con grosor visible apoyado en la oreja, mano (piel) cerrada sobre el
   celular por fuera de la cabeza; mover el antebrazo hacia afuera ~4-5 cm.
3. **32,82-33,0 (los 9 que se van) · ALTA.** Los carritos desaparecen en 2-3 cuadros (encogen de golpe), incluido EL CARRITO
   QUE MICA TIENE AGARRADO: queda con las manos en el aire. Se lee como pop/corte de continuidad, no como "salen rodando".
   Además se vacían casi todas las filas del fondo (parecen irse más de 9). `cut/t3282.png`, `cut/g6.png` (fila 3-4).
   Arreglo: que rueden fuera de cuadro en 0,8-1,2 s escalonados (traslación, no escala), y que el de Mica no sea de los que se van.
4. **0,0-2,77 y 31,61-34,51 (P1 y su callback Q3) · ALTA.** "Pao, ¿y estos quiénes son?" lo dice Mica, pero Mica queda chica
   detrás de Paola, con media cara tapada por la cabeza de Paola y el globo encima de su pelo; la cola del globo cae entre las dos,
   casi sobre la cabeza de Paola: en el cuadro 0 parece que habla Paola. `c_0_1.png` (derecha), `hoja00.png`, `hoja08.png`.
   Arreglo: separar a Mica a la izquierda (que se le vea la cara entera), globo de Mica sobre Mica con la cola a su boca.

## Gravedad MEDIA

5. **17,09-21,0 · 31,6-35 · 41,70-44,46 · MEDIA.** El chaleco crema de Mica tiene bordes dentados/desgarrados (como z-fighting o
   malla rota) y una mota negra en el panel izquierdo; cuello muy largo y finito. `c_19.png`, `c_40_43.png` (derecha).
   Arreglo: separar el chaleco del torso (offset/escala 1,02), revisar normales; cuello más corto.
6. **19,60-20,10 · MEDIA.** Mica sube al carrito levitando: en 0,3 s flota y las piernas pasan a través del borde/rejilla del
   canasto. `cut/g3.png` (fila 4-5), `c_19.png`. Arreglo: arco de salto con las piernas por encima del borde, o corte a ella ya sentada.
7. **19,6-20,15 · MEDIA.** "Esos vuelven para Carnaval." (Paola): al subir Mica, su cabeza queda justo bajo la cola del globo
   y parece que lo dice Mica. `c_20_24.png` (izquierda). Arreglo: mover el globo/cola sobre Paola o encuadrar a Paola libre.
8. **5,02-8,78 (3,76 s) y 27,24-30,91 (3,67 s) · MEDIA.** Insertos del celular fijos más de 3 s sin cambio (solo cambia el globo).
   Contra "ninguna escena fija de más de 3 s". `hoja01.png`, `hoja07.png`. Arreglo: push-in al botón "Siguiente: Envío" /
   "Terminar mi compra", un dedo/tap, o volver a Graciela a mitad.
9. **5,02-8,78 · 24,0-26,5 · 27,2-30,9 · MEDIA.** Globos y rótulos tapan el encabezado del celular: "Casa Pao · Importados" no se
   ve en P2i; en Q1 asoma una "C" suelta al costado del globo; en 27,5-28,6 el rótulo "Al rato le llega su carrito..." corta
   "Casa Pao" por la mitad (letras cortadas); en 28,6-30,9 el globo "¡Justo!..." tapa "Casa Pao". `c_4_6.png`, `c_20_24.png`
   (derecha), `c_26_27.png` (derecha). Arreglo: bajar el celular ~140 px o subir el globo fuera de la pantalla; rótulo abajo.
10. **2,77-4,27 · MEDIA.** En el inserto de la tablet asoma a la izquierda media cara gigante de Mica (ojo, nariz, cejas) cortada
    por el borde. `full_3.7.png`. Arreglo: esconder a Mica en el inserto o desplazar la cámara.
11. **10,68-11,43 (P2b, la bisagra) · MEDIA.** Arriba a la izquierda asoma una mano con puño verde y un pedazo de cabeza cortados por
    el borde; y el carrito tiene una caja de regalo con moño, no la caja de freidora + la de copas: se pierde el vínculo visual con
    el carrito de Graciela (solo queda el cartelito). `c_11_15.png` (izquierda). Arreglo: sacar al personaje del encuadre y poner
    la caja "FREIDORA DE AIRE" y la de copas arriba del canasto.
12. **36,51-37,76 (Q3m) · MEDIA.** El 45 % de abajo es mantel navy liso + cartones + piso borroso: plano vacío y chato. Hay más de 9
    cajitas (fila llena, ~14). `c_37_38.png` (izquierda), `cut/g7.png` (fila 2-3). Arreglo: cámara más baja y cerca (cajitas
    llenando el cuadro), exactamente 9, o meter a Paola/Mica.
13. **37,76-40,30 (Q4) · MEDIA.** El globo "¡Pao, llegó!..." tapa la parte de arriba de la cabeza de Graciela (pelo y frente), y la
    caja "SET DE 6 COPAS" queda cortada en el borde derecho; no hay caja abierta de envío. `c_37_38.png` (derecha). Arreglo:
    cámara un poco más abierta/baja, globo más arriba, la caja entera en cuadro.
14. **41,70-44,46 y 44,46-47,5 · MEDIA.** El callback "Recuperados 9 → 11" no aparece nunca legible: en Q5 no se ve la tablet y en el
    cierre la tablet queda tapada por la tarjeta (asoma 0,1 s en 44,46 y después sólo su borde navy arriba de la tarjeta).
    `cut/g8.png`, `c_46.png`. Arreglo: inserto corto de la tablet 9→11 en Q5 o tablet en atril visible en el cierre.
15. **17,09-20,15 y 41,70-44,46 (P4/Q5) · MEDIA.** Planos generales con los personajes chicos (~25 % del alto) y la mitad de abajo de
    piso; Paola medio escondida detrás de Mica. El empujón final (43,86) casi no se nota. `hoja04.png`, `hoja10.png`. Arreglo:
    cámara más cerca/baja, Paola al costado.
16. **0-2,77 y 31,6-33 (cámara en movimiento) · MEDIA.** El alambre de los paneles laterales vistos en ángulo rasante hace moiré:
    puntillado que cambia cuadro a cuadro (titila); en Instagram va a quedar como bloques. Los paneles de frente están bien.
    `wire_1.png` (comparar los 8 cuadros: paneles inclinados a la izquierda). Arreglo: mipmaps/anisotropía en la textura de
    rejilla, o barras más gruesas y menos densas en los paneles laterales.
17. **15,15-17,09 · MEDIA.** Primer plano del remate: la ceja derecha de Paola está montada sobre el pelo (separada de la frente) y el
    carrito de atrás le corta el brazo derecho (parece atravesarlo). `c_11_15.png` (derecha). Arreglo: bajar esa ceja al plano de la
    cara; correr el carrito.
18. **26,54-31,0 y 33,4-34,5 · MEDIA (expresión).** Graciela con cejas en V (cara de enojada) cuando recibe el carrito y paga
    ("¡Justo!"), y Paola con cejas fruncidas en "Graciela, Lucía, Rodrigo... Y pagaron.". `c_26_27.png`, `hoja08.png`. Arreglo:
    cejas arriba/curvas (contenta) en la parte 2.
19. **Portada · MEDIA.** Paola de espaldas/perfil tapa media escena; los carritos casi no se ven (quedan detrás de "23 CARRITOS
    LLENOS"); franja superior vacía de ~200 px; el sello pisa el cartel "CASA PAO · IMPORTADOS" (asoman letras cortadas); el
    "SCALERICS" chico queda en y≈1656, fuera del recorte 4:5 (285-1635). `portada_s.png`. Arreglo: fondo limpio con Mica y Paola
    de frente y carritos llenos arriba del texto (otro t o zoom/foco); sello sin pisar el cartel.

## Gravedad BAJA

20. **0-2,77 · BAJA.** En P1 (jueves 17) el calendario del pilar ya tiene el 24 tachado en rojo (asoma en el borde derecho): la textura
    "p1" con cruces se usa antes del 26. `cal.png` (izquierda). Arreglo: textura sin cruces en P1/P4-anterior; cruces solo desde P3.
21. **0-2,77 · 11,4-14,1 · 17-20 · 40,3-41,7 · BAJA.** El cartel "CASA PAO · IMPORTADOS" queda cortado por el título y el chip (letras
    a medias entre las dos cajas) y por los bordes ("IMPORTA", "MPORTADOS"). `c_0_1.png`, `full_40.8.png`. Arreglo: encuadre o
    cartel más chico/centrado.
22. **13,9-14,1 · BAJA.** El chip "26 de diciembre, 11:00." se funde encima del cartel de la pared y se leen las dos cosas
    superpuestas un instante. `cut/g2.png` (fila 2).
23. **5,02-8,78 · BAJA.** La pantalla del carrito tiene ~35 % de abajo crema vacío; el celular 3D en la mano muestra dos puntitos
    marrones abajo que el inserto no tiene. `c_4_6.png`.
24. **4,27-11 · 22,4-31 · BAJA.** La falda/piernas de Graciela son un bloque rectangular con textura zigzag verde: parece una caja
    sobre el sillón. `c_4_6.png` (izquierda).
25. **8,78-9,28 · 24,69-25,14 · BAJA.** Botones de la llamada: el verde es una "sonrisa", el rojo un "–"; se leen raros. Sin plano
    del celular boca abajo (P2/Q1) ni vibrando (Q2) como pedía el plan.
26. **30,91-31,6 · BAJA.** Debajo de la tarjeta "Pagado ✓" se transparenta "Llega el viernes 18". `cut/g5.png` (fila 6).
27. **44,46-47,5 · BAJA.** Cierre: borde navy de la tablet asomando sobre la tarjeta; la tarjeta blanca y la línea navy se pisan
    en el borde; "con el carrito que / vuelve solo" corta feo en dos líneas. `c_46.png`.
28. **40,30-41,70 · BAJA.** La mano derecha de Paola toca/entra en el borde del carrito. `c_40_43.png` (izquierda).

## Lo que está bien
Textos de interfaz ≥ 36 px en tablet, celular y tarjetas (`full_3.7.png`, `full_35.5.png`); números coherentes (23 · $ 61.400 ·
$ 4.380 · $ 190 · $ 4.570 · 9 · $ 26.100); calendario de diciembre 2026 correcto (1 en martes) y el 24/25 tachado legible en el
inserto (14,1-15,15, `c_11_15.png`); cartel "Una automatización / más tarde…" dentro del área segura; ortografía de globos y
carteles sin errores; sin texto blanco sobre claro; sin cuadros negros en los cortes; alambre de frente estable entre cuadros
(`wire_17.png`).

## Totales
ALTA 4 · MEDIA 15 · BAJA 9 · total 28
