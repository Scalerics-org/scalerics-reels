# Revisión de arte · FINAL · tienda-por-privado

MP4: `renders/tienda-por-privado-final.mp4` (1080x1920, 30 fps, 53,0 s, 1590 cuadros) y `portada.png`.
Mirado: todo cada 0,25 s (`h01-h18.jpg`), 6 cuadros por cada uno de los 25 cortes (`c1-c5.jpg`) y cuadro por cuadro las tres entradas por la cortina, el giro de la etiqueta, la salida de la fila, el gesto de Walter, la apertura de la cortina de Mica, Q4 desde la pausa, la salida del cartel verde y la entrada del cierre (`t1-t19.jpg`). Q4a, cada 0,25 s más sus dos cortes.
Rutas relativas a `renders/rev/artefinal/`. `fNNNN.jpg` y `FNNNN.jpg` = cuadro; segundo = (NNNN - 1) / 30.

## Veredicto: SE PUBLICA
**0 ALTA · 1 MEDIA · 6 BAJA.** La ALTA de r2 está arreglada. La MEDIA no frena la entrega; son cuatro números y, si hay tiempo para otro render, conviene corregirla.

## MEDIA
1. **14,8-15,65 · Dos clientas de la fila se van pegadas y parecen una sola persona con la cabeza mitad rubia, mitad castaña.** Caminan al mismo paso, superpuestas, unos 25 cuadros, en primer plano abajo. A velocidad normal la vista va primero al "$ 14.310", pero es lo más grande que se mueve y quien mire abajo lo nota. `z1.jpg`, `t5.jpg`, `t6.jpg`, `F448.jpg`, `F456.jpg`.
   Causa: en `VAN` (`partes/src/05-poses.js`, línea 143) la 7 sale 0,4 s antes que la 6 y la alcanza. El orden lo propuse yo en r2.
   Arreglo: que salgan en orden, `VAN = { 3: 0, 4: 0.1, 5: 0.2, 6: 0.3, 7: 0.4 }`, y velocidad de salida 1,75 a 2,05 (línea 147) para que la última salga de cuadro antes del corte de 16,0. Calculado con el código, sin renderizar: hay que mirar 14,0-16,0.

## BAJA
2. **45,87-47,2 · Las cuatro cabezas ocupan justo el ancho.** Paola le tapa a Walter el borde del ojo derecho y el pelo de Graciela le pisa a Mica el ojo izquierdo. Las cuatro caras se leen y dura 1,3 s. `z3.jpg`.
3. **33,67-34,27 · El puño de Walter queda sobre la punta de la nariz:** puede leerse como que se la aprieta. Con "¿Se puede decir?" enseguida, se entiende. `t11.jpg`.
4. **37,3-39,2 · La etiqueta de la mesa sigue al ras del borde izquierdo** y Mica le tapa el derecho. El "$ 1.590" se lee entero. `z2.jpg` (derecha).
5. **3,2-7,0 y 11,77-13,95 · La mano que susurra está debajo de la boca, con los dedos grises.** Igual que en r2. `z4.jpg`.
6. **26,8-28,1 · "¡Ah, lo dice!" sin cola y tapando "Casa Pao".** Ya no está pegada arriba. `h10.jpg`.
7. **Portada · La firma "SCALERICS" cae en y ~1657,** fuera del recorte 4:5. No se pierde información. `p.jpg`.

## Estado de la ALTA y las MEDIA de r2
| r2 | Estado |
|---|---|
| 1 ALTA, mano de Paola y etiqueta | **Arreglado.** Mano en la panza hasta 31,3; después va al borde por delante. Tapa la última letra ~0,2 s mientras la agarra, sin atravesar. `t9.jpg`, `t10.jpg` |
| 2 Q4 amontonado | **Arreglado** con el plano de dos (41,87-45,87); queda la BAJA 2 |
| 3 caras de atrás en la fila | **Arreglado.** Se ven en los huecos y quedan enteras cuando se van los de adelante. La salida trae la MEDIA 1 |
| 4 mano en el hombro de Graciela | **Arreglado.** La mano sigue la tela y no toca a Graciela. `t3.jpg`, `t4.jpg` |
| 5 cejas del segundo cliente | **Arreglado.** Sobre la piel. `z4.jpg` |
| 6 dedo en la portada | **Arreglado.** Sobre los labios, se lee "shh" |

## Lo que había que mirar a 30 fps
- **Entradas por la cortina (1,5-2,65 · 21,0-22,5 · 47,1-48,3):** Paola y el invitado se tapan 4-8 cuadros al cruzarse. Se lee como entrar juntos; ninguna cara atravesada ni saltos.
- **Giro de la etiqueta (31,57-31,8):** continuo, sin cuadro vacío.
- **Cortes:** los 25 limpios, sin cuadros negros, texto fantasma ni burbujas adelantadas.
- **Cartel verde a parte 2 (25,1-25,33):** el círculo abre sobre el pelo de Graciela; 4 cuadros, correcto.
- **Cierre:** las tarjetas juntas, sin pedacitos de pantalón entre ellas; todo legible.

## No comprobado
Sonido, sincronía de labios y datos: no es de este rol.
