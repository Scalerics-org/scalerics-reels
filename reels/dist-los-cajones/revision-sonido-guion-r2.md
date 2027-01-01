# dist-los-cajones · revisión de sonido, ritmo, guion y datos · ronda 2 (01-01)

Sobre `renders/dist-los-cajones-final.mp4` (04:51 UTC, 30 fps, 1583 cuadros), cada 0,5 s, más un cuadro antes y después de cada burbuja y de cada golpe. Los stems (04:28) coinciden con la mezcla y con el mp4 (correlación ≥ 0,995). Sin Speech-to-Text. Nadie escuchó el audio con oído humano.

**Total: 0 ALTA · 0 MEDIA · 8 BAJA. Veredicto: se puede entregar.** Ninguna BAJA justifica otro render por sí sola; B6 es solo texto en `fuentes.md`.

## BAJA
| # | s | Defecto | Arreglo |
|---|---|---|---|
| B1 | 41,32-43,56 | La tablet sigue justa (M3 de r1): ~85 caracteres en 2,24 s, sin voz. "138" se lee; "Comprados esta semana: 0" queda 1,2 s quieto y alcanza; "Panadería Rosa: 2 · Avisada" se pierde si el ojo va al 138. | Si se vuelve a renderizar: +0,2 s a la tablet (el total queda en 52,97). |
| B2 | 39,76-41,32 | El celular del Ruso: ~50 caracteres en 1,56 s. Se agarra "Walter tiene 12"; el 20 y el 12 de arriba, a medias. | Dejarlo. El dato que importa es el más grande. |
| B3 | 26,25-26,43 | La burbuja "Yo cuento once." aparece con nueve números puestos; el 10 y el 11 saltan en los 0,2 s siguientes (B4 de r1). La palabra "once" se dice después, y las once quedan quietas ~0,9 s. | Opcional: `T.pn` de 0,085 a 0,065, y el 11 entra con la burbuja. |
| B4 | 23,74-23,90 | Entre el narrador y "Tenés doce cajones." hay ~0,15 s, con cambio de lugar, voz y chip (B5 de r1; eran 0,19). | Opcional: +0,1 s en `T.u11`. No sumar junto con B1 sin recortar en otro lado: el tope es 53. |
| B5 | 1,46 · 38,23 | "¿Qué cajones?" (h2) y "Es retornable." (u16): el STT no oyó el "Qué" ni el "Es" en ninguna toma. El audio no está cortado y las burbujas los salvan. | Que una persona las oiga. No pedir más tomas. |
| B6 | fuentes.md | "Usados" todavía lista `sorbo`, que se sacó de la mezcla. | Borrarlo de la lista. |
| B7 | 50,93-52,77 | La línea final (~65 caracteres) está 1,8 s mientras Rubén habla. "scalerics.com" se agarra; "quién tiene tus cajones y cuántos", a medias. | Dejarlo: está en la descripción. |
| B8 | 39,13-39,20 | La burbuja "Es retornable." queda 3-4 cuadros sin cola, con el Ruso ya afuera (lo anotó el constructor). | Opcional: cerrarla en 39,12; la voz termina en 39,17. |

## Ronda 1, punto por punto
**Sonido**
- M1 "Tenés": resuelto, toma 11-d ("tenés 12 cajones"). M2 tics: resuelto, el conteo no pasa de -21 dBFS de pico y las filas de -24 (eran -13,6 y -19); el de la tablet ya no está. M3 pantallas: resuelto en lo que importa, queda B1 y B2. M4 plata: resuelto, suena desde 19,22 a -30/-34 dB RMS, en su cuadro. M5 mesa: resuelto, la voz termina en 6,52, golpea en 6,57 (pico -13 dBFS) y Graciela contesta en 6,87.
- B1 sorbos: resuelto. B2: r18 resuelto (18-c, "qué cajón", y subió a -12,1 LUFS); h2 igual (B5). B3: igual (B5). B4: igual (B3). B5: igual (B4). B6 aviso: resuelto, sin "Distribuidora Rubén". B7: "Comentá" sin toma nueva, aceptado. B8: resuelto, la voz termina en 52,59 y el fundido, al final. B9: resuelto en los cortes; quedan 100 ms a -55 dB en 44,25 (entre "Rubén," y "¿y mi cajón?") y en 46,1, que es la pausa buscada.

**Guion**
- 1 fechas del panel: resuelto ("esta semana" y "El depósito, viernes."). 2: ver B1 y B2; "Comprados" entra 0,95 s después. 3 mesa: resuelto, se inclina, la fuente se corre y cae una empanada. 4 quién confirma: resuelto, "Anotado" en el del Ruso y "El celular de Héctor" en la pantalla grande.
- 5 chip del viernes, 6 Walter conforme, 8 pila de Nico, 10 línea del cierre, 12 portada, 13 descripción, 14 fuentes: resueltos. 7 "Deja 12 llenos" no se ve en escena: aceptado. 9: igual, aceptado. 11: ver B5. 15: 52,77 s.

## Medido
- **Mezcla:** -14,1 LUFS · pico real -3,1 dBTP · LRA 9,8 · sin clipping.
- **Voz sobre el resto:** mínimo 8,7 LU, mediana 21,8; ningún tramo de 0,5 s bajo 6. Sin voz, máximo -31,0 LUFS. Líneas entre -11,2 y -12,5 LUFS.
- **Clics:** ninguno. Los saltos grandes entre muestras caen dentro de la voz. Los picos de efectos (-10 a -13 dBFS: pie, giro del cajón, barra, pasos) son golpes sobre su acción.
- **Sincronía:** las 18 burbujas entran entre 0,01 y 0,05 s de su voz; pie, mesa, filas, plata, toque, "12" verde y "CAJONES", en su cuadro.
- **Duración:** 52,73 s de armado, 52,77 s en el mp4 (tope 53). Parte 1 21,48 · cartel 2,30 · parte 2 25,99 · **cierre 2,96**. Parte 2 + cierre 55 %.
- **Silencios de los remates:** antes de "Vení, sentate." 0,72 s · los 120 cajones, 1,8 s sin música · el cajón crema, 1,39 s. Intactos.
- **Lectura:** plata 2,26 s para ~37 caracteres · celular de Héctor 1,58 s · aviso de Walter 2,06 s · cartel entero ~0,7 s, con voz.

## Textos y datos
- **Cuentas:** Héctor 3 + 3 + 4 + 1 = 11 numerados en pantalla, más el asiento = 12, igual que los 12 íconos. Walter 20 en el aviso, 20 íconos, 20 vacíos; deja 12, tiene 12. Panel 140 − 138 = 2, Panadería Rosa. 120 × $ 400 = $ 48.000.
- **Fechas:** lunes 9:00, 9:30, 10:00 y 11:00 · otro lunes 9:00 · viernes 18:00 · lunes 10:00 · viernes. Cierran con "esta semana".
- **Ortografía, voseo y signos:** correctos en burbujas, pantallas, tarjeta y portada. Sin rayas largas, emojis, "bot", marcas ni muletillas.
- **Coincidencias:** burbujas, `guion.txt` y voz dicen lo mismo. `fuentes.md` tiene las mismas cuentas que la pantalla. La descripción promete solo lo que se ve (anota el chofer, confirma el comercio, aviso antes de la entrega) y abre con CAJONES, como la tarjeta. Sin datos externos en el reel.
