# Revisión de arte · FINAL · taller-mi-cunado

MP4 revisado: `renders/taller-mi-cunado-final.mp4` (1080x1920, 30 fps, 53,0 s, 1590 cuadros) y `portada.png`. Hojas cada 0,25 s de todo el reel, 6 cuadros seguidos en 25 cortes y cambios, y cuadro por cuadro la batería, el alternador, el burro, la cuerda y el apagón, el portón, el desplazamiento del celular, los toques, la entrada de Walter y el cierre.
Rutas relativas a `renders/rev/arte3/`. `f/NNNN.jpg` = cuadro completo (NNNN = segundo x 30 + 1); `h/*.jpg` = hojas.
Límite: solo imagen, no se escuchó el sonido.

**Conteo: 0 ALTA · 0 MEDIA · 5 BAJA.**
**Veredicto: SE PUBLICA.** Ninguna BAJA justifica otro render. La 1 se arregla solo en la portada, sin tocar el video.

## Las MEDIA de la ronda 2
| r2 | Estado |
|---|---|
| 1 brazos de la batería | **Arreglado.** Los dos brazos enteros de 6,77 a 7,43; sueltan y salen por abajo en 4 cuadros, sin astillas ni pedazos sueltos. `h/bat.jpg`, `h/zbat.jpg` |
| 2 mano de Óscar en el portón | **Arreglado.** Agarra la manija hasta 15,13, la suelta en 15,17 y sale abajo a la derecha, siempre delante de la chapa. Sin destellos. `h/porton.jpg`, `h/zport.jpg` |
| 3 reacción oscura y verdosa | **Arreglado.** Las dos caras se leen y se despegan del fondo; el verde queda solo de costado. De la boca de Óscar queda un resto (2, BAJA). `h/zcara.jpg`, `h/z1.jpg` |

Las BAJA de r2: boca de día (4), casi resuelta, ahora es una línea fina; polea y batería (5), arreglada, hay aire (`h/z5.jpg`); celular sobre Walter (6), arreglada, no le tapa los ojos (`h/z2.jpg`); luneta (7), más tenue, queda como guiño; firma de la portada (8), **sigue** (1).

## BAJA
1. **Portada · la firma "SCALERICS" sigue fuera de la zona 285-1635.** Medida en el PNG: y 1647-1666. Las notas dicen que se subió, pero está donde estaba. En la grilla 4:5 se corta; el gancho, el sello y las caras entran enteros. `h/port.png`. Arreglo: subirla ~45 px y regenerar solo la portada.
2. **20,17-20,70 · Primer plano de Óscar: debajo del bigote asoman las dos puntas de la boca**, como una barrita oscura cortada. Menos de 0,6 s; se lee como boca seria. `f/0612.jpg`, `h/z1.jpg`. Arreglo para el próximo reel: ocultar la boca cerrada cuando hay bigote.
3. **20,2-20,7 · Una rayita de piel atraviesa la ceja izquierda de Óscar** (el párpado), y otra asoma bajo la derecha. Solo se ve ampliando. `h/z1.jpg`. Arreglo: párpado más atrás en `personajes.js`.
4. **10,47-10,50 · Los bornes del burro pasan por delante del mate.** Dos cuadros, en movimiento. `h/z4.jpg`.
5. **31,5-32,1 · La boca de Walter en la cocina es una barra de puntas rectas.** Se entiende como desconcierto. `h/z3.jpg`.

## Cortes, textos y portada
- Cortes limpios: sin texto fantasma, cuadros vacíos, carteles a medio aparecer ni saltos de continuidad.
- Movimientos rápidos limpios a 30 fps. Walter asoma de atrás del cuñado sin atravesarlo.
- Textos legibles, sin cortes en el borde ni errores de ortografía.
- Cierre: la tarjeta entra a los 0,07 s del corte y queda fija hasta el final.
- Portada: pasa, con la salvedad de la firma.
