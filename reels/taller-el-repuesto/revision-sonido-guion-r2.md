# taller-el-repuesto · revisión SONIDO, RITMO, GUION Y DATOS · ronda 2 (21-12)

Revisor independiente (no construí el reel, no arreglé nada). Material: `renders/taller-el-repuesto-final.mp4` (53,27 s, 19:29),
stems `assets/audio/stem-voz.wav` / `stem-resto.wav` (18:38, mismo gen.mjs que el render), `assets/voice/*.wav`, `partes/rec/*`,
`partes/rec/medidas.tsv` (no corrí tiempos.mjs ni STT ni Chrome). Cuadros cada 0,5 s y análisis (RMS 10-100 ms, f0 por
autocorrelación, formantes LPC, energía > 5 kHz en ventanas de 5 ms) en /tmp/claude-0/rev/taller-el-repuesto-sonido-guion/.

**Veredicto: pasa. Ningún defecto de gravedad alta.** Los dos altos de la r1 (música que no cortaba en la pausa y duración)
quedaron resueltos. Quedan un medio para una escucha humana y algunos bajos.

## Números (todos pasan)

| Medida | Valor | Vara |
|---|---|---|
| Integrada (mp4 final) | -14,0 LUFS | -14 |
| True peak / sample peak | -2,8 / -3,2 dBFS | ≤ -1,5 |
| Clipping | 0 (flat factor 0) | 0 |
| LRA | 3,8 LU | — |
| Voz sobre resto (medir.py, ventanas pareadas, 0,5 s) | mínimo 6,0, mediana 30,8 | ≥ 6 |
| Mi medición propia (máx. voz vs máx. resto del tramo, voz > -35) | < 6 solo en 29,5 s (+5,2) y 38,5 s (+3,6): ataque de m16 y cola de "¡Llegó!" (voz -29 LUFS momentánea, no es habla) | ≥ 6 |
| Máximo sin voz (medir-sfx.py sobre el mp4) | **-31,1 LUFS** en 36,5 s (la notificación de Walter) | ≤ -31 (pasa por 0,1) |
| Cierre | 50,24-53,23 = 2,99 s | ≤ 3 |
| Plano fijo más largo | Maxi "Jefe… está sentado arriba" 16,31-19,39 = 3,08 s (es la pausa + el remate: correcto) | ≤ 3 |
| Solución (parte 2 + cierre) | 26,63 / 53,23 = 50,0 % | ≥ 50 % |
| STT | cada toma medida una vez (stt-uso.tsv: 4 tomas nuevas 18:25) | — |

Loudness por línea en el mp4 (rango 3,0 LU, antes 4,7): w1 -13,6 · o2 -13,7 · m3 -13,2 · o4 -14,0 · o5 -12,7 · w6 -12,1 · o7
-13,0 · w8 -12,6 · o9 -13,9 · o10 -14,1 · **h11 -14,7** · m12 -12,8 · w6b -12,1 · o13 -14,5 · o15 -14,4 · **m16 -11,7** · o17
-14,5 · h18 -11,9 · w19 -11,7 · w21 -12,8 · o22 -13,1 · w23 -12,4 · m24 -14,0 · o25 -14,3 · o26 -14,0 · narrador -12,0.

## La pausa y la música (pedido especial)

- La cama `pizzicato-lleno` del montaje va de 6,50 a 15,86 s: necesita 9,36 s y el archivo tiene 9,68 s desde 3,0, así que
  **no llega a hacer loop (no hay costura)**. Suena entera debajo de "Hugo, ¿y el radiador…?" y de "Te lo dejé el martes."
  (ducking 0,6) y **corta seca en 15,86-15,90** (fin 0,03 s), 60 ms después de "martes".
- Debajo de Hugo está el ambiente del mostrador (-50, lp 1800) además de la música: ya no queda en silencio digital.
- Pausa: **silencio total en 15,90-16,60** (0,70 s) y "Jefe…" en 16,71. La calle vuelve en 19,39 (T.p3s, cuando Óscar se
  para), y el whoosh de T.p3m ya no está. El corte se siente.
- Detalle: en 16,65 suena un pop (pico -28 en el stem antes de la ganancia; parece el de la burbuja de "Jefe…"), 60 ms antes
  de la voz. Ver B3.

## Empalmes nuevos

**w1 "Óscar, ¿llegó" (01-walter-b) + "el radiador?" (01-walter-d)**. El empalme está en 0,949 s de w1, que es **1,10 s del
reel**.
- Clic: no hay. La energía por encima de 5 kHz cae justo en el empalme (-75 dB) y los dos fundidos (15 y 12 ms) no dejan
  escalón.
- Nivel: el valle entre "-gó" y "el" queda en -24 dB entre picos de -14. La toma b original tiene ese mismo valle (-27), así
  que es natural.
- Tono: **ver M1.**

**o10 "Hugo, ¿y el radiador de Walter?" (10-oscar-c, una sola toma)**. El único recorte es el silencio interno 0,401-0,729,
que queda en 0,2 s, y es silencio de verdad: la toma ahí está en -58/-62 dB, sin respiración cortada.
- "Hugo," sale agudo (190-330 Hz) contra 105-130 Hz del resto de la frase. Las tomas a, b y d tienen la misma curva, así que es
  la entonación de "llamar" de la voz Charon y no un pegado.
- STT de c: "Hugo y el radiador de Walter" (correcto).
- La frase termina cayendo (vocal fry hasta 66 Hz en "Walter"): es un reclamo cansado y le queda bien.
- Ahora P3 dura 2,18 s. **Pasa.**

## Defectos

| # | Segundo | Gravedad | Defecto | Corrección |
|---|---|---|---|---|
| M1 | 0,95-1,30 | **media (pedir escucha humana)** | En w1 el pedazo de 01-walter-d arranca a mitad de vocal (d 0,895). Ese tramo es justo el que el STT de d oyó como "soy **un**" ("Óscar soy un radiador"). Por eso "el" sale de d y no de b. En f0, el final de "-gó" de b va 291→276 Hz y "el" de d entra en 286→235 Hz: **sube ~1,5 semitonos y +6 dB en 20 ms**. En la toma b natural, "el" va a ~186 Hz, una quinta más abajo. Puede sonar "¿llegó… ÉL radiador?", con "el" acentuado, o como "un". No lo puedo confirmar sin oído. Es la primera línea y el tema del reel; la burbuja dice "el radiador" en 1,0 s, así que no se pierde el sentido. | Escuchar 0,8-1,4 s. Si se nota, empalmar en la consonante y no en la vocal: b hasta ~1,15 s (incluye su "el", que el STT oyó bien: "llegó el rallador") + d desde ~0,98 s (la /r/ sorda de "radiador": zcr alta, sin voz). Un corte en consonante sorda no deja salto de tono. No hace falta STT nuevo. |
| M2 | 6,2 (inserto del chat) vs 26,6-28,9 (Q1) | media-baja | **Hora del pedido distinta en las dos partes.** El audio del chat de la parte 1 es del "vie 11/12 · **9:12**". La parte 2 dice "Viernes, **17:00.**" y "Pidió: Óscar · vie 11/12 · **17:02**". Es el mismo pedido del mismo viernes, contado con y sin sistema. El que mira con atención (o el que lo pausa) ve dos horas distintas. Además, a las 9:12 el auto ya tenía que estar en el taller, y el chip de Q1 dice que Walter lo dejó a las 17:00. | Que el audio del chat diga 17:02 (o 17:01) en vez de 9:12. Como alternativa, el chip de Q1 "Viernes, 9:10." y "vie 11/12 · 9:12" en la tablet. Así vale también para "Lugar ocupado: 5 días". |
| B1 | 29,9 / 30,8 | baja | m16 "¿Quién lo pidió?" sigue entre las más fuertes (-11,7, a la par de w19) y 2,8 LU arriba de la respuesta o17 "Yo. Dice acá." (-14,5). Mejoró (antes 4,2 LU). | Opcional: m16 -1,5 dB más, u o17 +1 dB. Volver a medir medir.py. |
| B2 | 14,54-15,80 | baja | h11 "Te lo dejé el martes." es la línea más baja del reel (-14,7) y es la que prepara el remate. Es voz de teléfono y no molesta, pero es 1-2 LU más baja que m12 (-12,8). | Opcional: h11 +1 dB. |
| B3 | 16,65 | baja | Hay un pop en medio de la pausa en seco ("en la pausa, nada"). Está pegado a "Jefe…" (60 ms antes), así que casi no se separa de la voz. | Opcional: sacar el pop de la burbuja de m12, como se hizo con el de m16, para que la pausa quede muda del todo. |
| B4 | 17,40-17,70 | baja | Adentro de m12 ("Jefe… │ está sentado arriba"), el hueco recortado a 0,38 s es silencio digital absoluto y no hay nada abajo (la música cortó y la calle vuelve recién en 19,39). En auriculares puede sonar a corte de audio más que a pausa. Lo mismo pasa, más corto, en w1 0,45-0,62 (pero ahí está la calle debajo). | Opcional: en lugar de `anullsrc`, rellenar ese hueco con el ruido de sala de la propia toma (-60) o con un room tone a ≤ -58. |
| B5 | 38,28 | baja | La cama de la parte 2 (`loop`, desde 1,0) hace la costura del loop en 38,28 (vuelve al inicio del archivo: de -44 a -24 RMS en el archivo crudo), 0,18 s antes del corte a Q3 y del whoosh de 38,42. Debajo hay ducking y queda casi tapado, pero el compás salta. | Opcional: que la costura caiga sobre el whoosh (`desde` 0,8) o hacer un crossfade de 50 ms en el loop. |
| B6 | 0,0-1,5 | baja (de r1, sin cambio) | En el cuadro 0 el capó levantado tapa el papel "ESPERA RADIADOR" del parabrisas. El dolor se entiende recién con la burbuja de 1,0 s. Alcanza. | Opcional. |
| B7 | 1,8-3,1 | baja (de r1, sin cambio) | o2 "Maxi, ¿llegó?": el STT oyó "llevo"/"cielo" en las dos tomas. La burbuja lo escribe. Ya se aceptó en la r1. | Nada, o escucha humana de 1 s. |
| B8 | 28,1-28,6 | baja | La burbuja "Pedido." aparece unos 0,4 s antes del toque en [Pedir al proveedor]: mientras dice "Pedido.", la tablet todavía dice "Falta". | Opcional: correr T.pide al inicio de la palabra "Pedido". |

## Ítems de la r1, uno por uno

**Sonido r1:**
1. Música/pausa (alto). **Resuelto** (ver arriba).
2. Duración (alto). **58,6 → 53,27 s.** Sigue arriba de 45-50 s, pero es una decisión del coordinador: se mantuvo Q4 para no
   bajar del 50 %. Lo acepto.
3. Niveles. o26 -14,8 → -14,0 · o13 -15,3 → -14,5 · o15 -15,2 → -14,4 · o25 -15,0 → -14,3 · m16 -10,6 → -11,7.
   **Resuelto** (queda B1).
4. o17. **Resuelto.** Empalme "Yo." de b + "Dice acá." de a, sin clic. "Dice acá" queda entre -14 y -17 dB contra -12 de "Yo." (antes
   -24/-32).
5. P3 3,36 s. **Resuelto** (2,18 s).
6. Cierre 3,28 s. **Resuelto** (2,99 s).
7. Q2 sin voz. 34,25-37,24 = 3,0 s, con un SFX en cada cambio (pip, dings, notificación). **Pasa.**
8. o2. Sin cambio (B7).
9. w1. Se rehízo con el empalme (M1).
10-11. o25 y o26. Sin cambio, pasan.

**Guion r1:**
1. portada.png. **Hecha.** Grande "¿Y el radiador?", chica "Jueves, otra vez.", sello TALLERES, navy, verde. Walter con lentes y
   sombrilla arriba, Óscar de perfil a la derecha. Todo entre y 285 y 1635.
2. Fondo de la portada. **Resuelto:** personajes en la mitad de arriba, sin el remito asomando.
3. Pronunciación. o17 resuelto. w1 rehecho (M1). o2, o25 y o26 sin cambio (aceptados en la r1).
4. Duración. Ver sonido 2.
5. descripcion.txt. **Resuelto:** "Toda la semana así, cinco días con el auto ocupando lugar…", coherente con "Lugar ocupado: 5 días".
   "Se pidió por un audio y nadie sabe quién ni cuándo." está bien.
6. Cuadro 0. Sin cambio (B6).
7. Chip del martes. **Resuelto:** "Martes, 18:00." (Óscar ya sentado en la caja que llegó a las 11:10: cierra).
8. Q1 viernes. **Resuelto** en la tablet ("Viernes, 17:00.", "vie 11/12 · 17:02"), pero abrió M2 con el 9:12 del chat de la parte 1.
9. Cartel. Sigue "Un pedido con aviso más tarde…" (era opcional). No dice Scalerics. **Pasa.**
10. LLEGÓ con tilde. Es para quien conteste los comentarios: aceptar "LLEGO"/"llego".
11. plan.md. Según las notas, pasó a LLEGÓ.
12. portada.json. Sin "nota". **Resuelto.**

## Datos y pantallas (leídos en los cuadros)

Coherente: "Lunes, 8:30." / chat 8:31 · "Martes, 18:00." · "Jueves, 18:00." · rótulo "Lugar ocupado: 5 días · 3 trabajos que
no entraron: $ 44.400" (vie, lun, mar, mié, jue; 22.000 + 9.200 + 13.200) · "Viernes, 9:00." · caja "REPUESTO RADIADOR ·
MECÁNICA ÓSCAR", remito "Hugo Repuestos · Entregado: mar 15/12 · 11:10" · Q1 "Orden 1.652 · SBC 4127 · Walter", "Pedido a:
Hugo Repuestos · Pidió: Óscar · vie 11/12 · 17:02 · Llega: mar 15/12", "Esperando repuesto" · Q2 "Martes, 11:10.", "Recibido ✓
Radiador mar 15/12 · 11:10", "Avisado por WhatsApp: Maxi mecánico ✓ · Walter cliente ✓" · WhatsApp 11:11 "Llegó tu radiador. Tu
auto sale mañana a las 12." · panel "Llegó mar 11:10 ✓ · SAF 7713 Sergio Kit de embrague Prometido: lun 14/12 Atrasado 1 día ·
Avisado ✓ 11:14 · SDA 6182 Daniel Rótulas Llega jue 17/12" · "Miércoles, 12:00." · "Salió al otro día · el lugar, libre" ·
cierre "Esperando repuesto: 2". Única incoherencia: **M2** (9:12 contra 17:02).

- Ortografía de todo lo visible: sin errores ("Tirala", "Recién", "Comentá", "LLEGÓ", "Rótulas", "Miércoles", "Kit de embrague").
- Cierre: "Comentá LLEGÓ y te mando cómo funciona para tu taller" en pantalla (tarjeta desde "Comentá"), en la voz (o26) y en la
  primera línea de descripcion.txt. La línea de videollamada está antes de los hashtags (6). La línea chica dice "Cada repuesto
  pedido, en la orden y con aviso cuando llega · scalerics.com".
- No se dice "bot", "chatbot" ni "agente" en ningún texto ni en la voz. No hay marcas reales: el chat es genérico y "WhatsApp"
  aparece solo como texto.
- El cartel no dice Scalerics. Hay voseo en todo y la descripción habla en plural ("Armamos").
- Nadie queda mal parado: Hugo cumplió, Maxi no tiene la culpa, y el "Recién, Walter. Recién." de Óscar es una mentirita
  piadosa contra la situación.

## ¿Los recortes dejaron un salto de lógica?

- **Q3 sin la línea de Óscar:** se entiende. El panel muestra a Sergio "Atrasado 1 día" en rojo apagado, el dedo toca "Avisar a
  Sergio", aparece "Avisado ✓ 11:14" y el rótulo "Si el proveedor se atrasa, te enterás antes que el cliente". Mudo y con el
  tic/toque/ding, se lee en 2 s.
- **Sin "¿Sale o no sale?":** "Hugo, ¿y el radiador de Walter?" es suficiente y la respuesta "Te lo dejé el martes." pega
  igual.
- **Remate:** "Te lo dejé el martes." → silencio (la música corta) → Maxi mira abajo → "Jefe… está sentado arriba." → Óscar se
  para → push-in a la etiqueta con el remito del martes → Walter "¿Llegó?" → Óscar tapa la caja: "Recién, Walter. Recién." →
  stinger. Se entiende sin sonido y pega. Sacar el plano de Maxi a cámara no se nota.
- **"Mañana llega, Walter." cortado sobre el pulgar:** el salto al martes es limpio.
- Parte 2: "¿Quién lo pidió? / Yo. Dice acá.", "¡Llegó!" sin preguntar, "¡A La Paloma!" y la caja aplastada con "Me compré
  un banquito." Todos los callbacks siguen.

## Conclusión

Se puede entregar en sonido, ritmo y guion. Antes de entregar recomiendo dos cosas:
- **M1:** 3 s de escucha humana del empalme de w1. Si se nota, rehacerlo en la /r/; no hace falta STT.
- **M2:** que el chat de la parte 1 diga 17:02. Es un cambio de un texto.

Los bajos son opcionales.
