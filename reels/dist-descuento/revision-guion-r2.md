# dist-descuento · revisión de guion y datos · ronda 2

Sobre el render nuevo (`renders/dist-descuento-final.mp4`, 47,23 s; cuadros cada 0,5 s y recortes a 540 px) y la
portada.png nueva. Textos nuevos revisados en assets/tres.js.

## Puntos de la ronda 1
| # r1 | qué | estado |
|---|---|---|
| 1 | Duración 52,2 s | **Resuelto**: 47,23 s. Parte 2 desde ~22,9 s (≈ 52 %). Pausas de los remates intactas (15,5-16,0 Nico piensa antes de "Por eso hay que venderle más."; 39,0-39,5 antes de "Entonces vendamos menos."). |
| 2 | "$ 333.700" ilegible | **Resuelto**: chapa roja con número crema grande (10,0-13,0 y 18-20,5); "$ 4.800.000" en chapa crema y "$ 660.500" en chapa verde, todo legible. |
| 3 | Portada sin el dolor | **Resuelto**: las dos pilas, las dos chapas ($ 4.800.000 / $ 333.700) y el marco de "Octubre: $ 615.000" quedan en la mitad de arriba, con Rubén entre las pilas; sello en y ≈ 292 (adentro del 285-1635); todo el texto entre las líneas de recorte. `chica` "30 de noviembre" (sin punto, está bien). |
| 4 | Calendario en 12 en Q5 | **Resuelto**: 30 en Q5 (41,5-44 s). También en P3 (9,0 s): las notificaciones pasan a ser del mismo 30, antes de las 19:00. Coherente. |
| 5 | Llamada o audio | **Resuelto**: el celular de Graciela dice "Nico · Distribuidora · En llamada"; el de Héctor muestra a Nico en P2/Q2 y a Rubén en P5/Q5 (`dibujarCelH`). Todo se lee como llamada, de punta a punta. |
| 6 | Rubén sin celular | **Resuelto**: en P5 (19,0 s) y Q5 (43,0 s) Rubén tiene el celular en la mano. |
| 7 | "Noviembre" en la parte 2 | Sigue el chip "Noviembre." en Q1 (23-24,5 s). Opcional, se acepta (replay del formato). |
| 8 | Botones chicos | Mejor: "Pedir ok a Rubén" entra más grande. "Contraoferta" del botón chico (28,0 s) sigue justo (~30 px). Baja. |
| 9 | Voces dudosas | No las escuché; queda para sonido. |
| 10 | Comentario viejo en gen.mjs (línea 5: "de reservas", "Comentá RESERVA") | Sigue. Mínima, no visible. |

## Textos nuevos: ortografía y números
- "Pedir ok a Rubén", "Enviado a Rubén", "Nico pasó su tope", "Aprobado · Nico ya cierra", "Contraoferta · 8 % · Flete a
  cargo del cliente · Te queda $ 5.040", "Aceptado · Súper Héctor · 8 % · Te queda $ 5.040 · Pedido confirmado · Sale
  mañana ✓", "Descuentos por vendedor · Nico 1,9 % tope 5 % · Javi 0,9 % tope 5 % · Arriba del tope: 14 · 9 sí · 4
  contraoferta · 1 no · Margen 13,8 %": **sin errores de ortografía**, con tildes ("pasó", "Rubén", "mañana", "decidís").
- Números: los mismos de r1 y siguen cerrando (333.700 / 615.000 / 660.500, 2.400, −4.200, 5.040, 14 = 9 + 4 + 1, 13,8 %).
  El contador del panel (38,5 s: 1,0 % / 0,5 % subiendo a 1,9 % / 0,9 %) es animación, está bien.

## Fajos de la parte 2 no proporcionales: ¿confunde?
**No confunde.** Parte 1: la pila de fajos queda en ~1/3 del marco de octubre (proporcional sería 54 %): exagera la caída,
y eso ayuda al chiste. Parte 2: la pila pasa claramente el marco de octubre (sube ~40 % por encima, cuando 660.500 es
solo 7 % más que 615.000) y es ~3 veces la de la parte 1 (la cifra dice ×1,98). Sin sonido se lee lo que se tiene que
leer, "ahora ganamos más que en octubre y mucho más que antes", y la cifra exacta está en la chapa verde, grande. Nadie
mide la pila contra la chapa en 2 s. Si se quiere afinar sin re-trabajo grande: 2-3 fajos menos en Q4 para que la punta
quede apenas arriba del marco. **Opcional.**

## Defectos nuevos o que quedan
1. **"No" en Q1r y "Rechazar" en Q2r** · 28,0 s contra 30,0-33,0 s · **baja**. Es la misma pantalla "Aprobar descuento"
   y el botón cambia de nombre. Sugerencia: "Rechazar" en las dos (o "No" en las dos, si "Rechazar" no entra en Q1r).
2. **El globo de Rubén tapa el rótulo de octubre** · 37,0-38,0 s · **baja-media** (para el director de arte). En el
   push-in de "Y ganamos casi el doble." el globo se come la "O" de "Octubre: $ 615.000" y la chapa "$ 4.800.000" queda
   cortada en el borde izquierdo (37,6 s: ".800.000"). Justo cuando se compara con octubre. Sugerencia: globo más arriba
   o push-in un poco más corto.
3. **En P5 el rótulo "Octubre: $ 615.000" queda pegado a la cara y al celular de Rubén** · 18,0-20,5 s · **baja**. Se
   entiende, pero el celular (la llamada de Héctor) queda medio tapado. Sugerencia: rótulo a la derecha del marco.
4. Comentario viejo en gen.mjs, línea 5 · **mínima**.

Sin cambios en lo que ya estaba bien en r1: cuadro 0 con "DISTRIBUIDORAS", DESCUENTO en la tarjeta, en la voz y en la
primera línea de descripcion.txt, cartel "Un sistema más tarde…" sin Scalerics, callbacks, tono de Rubén, sin marcas,
voseo, sin rayas largas. El "SCALERICS" chico de la plantilla de portada no cuenta.

## Veredicto
**Aprobado en guion y datos.** No queda nada de gravedad alta. Lo de arriba es pulido: el 2 conviene arreglarlo si hay
otra ronda de arte; el 1 es un cambio de una palabra.
