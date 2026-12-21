# taller-el-repuesto · revisión SONIDO, RITMO, GUION Y DATOS · ronda 3 (final, 21-12)

Revisor independiente. Material: `renders/taller-el-repuesto-final.mp4` (20:39, 53,18 s, 1080x1920, 30 fps, AAC 48 kHz), stems
`assets/audio/stem-*.wav` (19:53, posteriores a gen.mjs 19:42), `assets/voice/w1.wav`, `partes/rec/01-walter-b/d.wav`,
`partes/rec/medidas.tsv`. No corrí tiempos.mjs, STT ni Chrome (stt-uso.tsv sin llamadas nuevas desde 18:25). Cuadros y
análisis (RMS 4-50 ms, f0 por autocorrelación, zcr, energía > 5 kHz) en /tmp/claude-0/rev/taller-el-repuesto-sonido-guion-r3/.

**Veredicto: SE ENTREGA. Cero defectos altos y cero medios.** Los dos medios de la r2 (M1 empalme de w1, M2 hora del chat) quedaron resueltos. Quedan solo bajos opcionales.

## Números

| Medida | Valor | Vara |
|---|---|---|
| Integrada | -14,0 LUFS | -14 |
| True peak / sample peak | -2,9 / -3,1 dBFS | ≤ -1,5 |
| Clipping | 0 (flat factor 0) | 0 |
| LRA | 3,8 LU | — |
| Voz sobre resto (medir.py, pareadas 0,5 s) | mínimo 8,4, mediana 30,8 | ≥ 6 |
| Criterio viejo (máximos del tramo) | 5,2 solo en 34,5 s: es la cola de h18 (fin 34,23) en la ventana de 400 ms, contra el pip del lector; no es habla | — |
| Máximo sin voz (medir-sfx.py) | -31,3 LUFS en 35,5 s (dings de Avisado) | ≤ -31 |
| Cierre | 50,19-53,17 = 2,98 s; "taller" termina 53,09 con su caída natural, no se corta | ≤ 3 |
| Parte 2 + cierre | 26,62 s = 50,1 % | ≥ 50 % |
| Silencio digital | uno solo: 15,78-16,61 (0,82 s) = la pausa pedida | — |

Loudness por línea (mp4): w1 -13,8 · h11 -14,2 (antes -14,7) · m12 -12,8 · m16 -12,4 · o17 -14,5 · w19 -11,7 · o26 -14,0.

## La pausa antes de "Jefe…"
La cama `pizzicato-lleno` (ducked, resto ~-43 dB RMS) sigue hasta 15,75 y cae en 30 ms (15,75 -74 → 15,78 silencio): **corte seco**. Pausa muda absoluta 15,78-16,61 (0,82 s) sin el pop de la burbuja (sacado). "Jefe…" entra en 16,61. **Pasa.**
El hueco interno de m12 (17,30-17,55) ya no es silencio digital: hay room tone de calle a ~-50 dB RMS. **B4 de la r2 resuelto.**

## Empalme nuevo de w1 (0,8-1,4 s)
w1 = b[0:0,453] + 0,2 s de silencio + b[0,809:1,142] + d[0,975:]. El empalme está en 1,136 s del reel.
- **Tono:** "-gó" sube 167→220 Hz (0,95-1,03), "el" de b baja 300→251 Hz (1,05-1,11), luego hay ~40 ms sordos (zcr 2100-2300, sin f0: la /r/ de d) y "ra-dia" entra en 153→122 Hz y la pregunta sube al final (122→236 Hz en 1,33-1,44). **La toma b sin cortar hace el mismo dibujo:** "el" 302→241, /r/ casi sorda, "ra" 126→119. El cambio de tono queda escondido en la consonante sorda. **No hay salto de tono.**
- **Clic:** no hay. Las diferencias entre muestras cerca del empalme llegan a 0,025, contra 0,16 en el habla normal. Los dos fundidos llegan a cero.
- **Respiración:** no hay (no aparece ningún tramo de ruido de bajo nivel).
- Residuo (baja, B1 abajo): entre la /l/ y la /r/ queda un microhueco de ~8 ms a -54 dB (1,128-1,136). Además, la /r/ de d entra ~10 dB más fuerte que la /r/ natural de b (-15 contra -25 dB RMS). Puede sonar como un ataque algo marcado en "radiador". Como mucho, es acento en la palabra clave.
- **M1 de la r2: resuelto.**

## Pantallas y datos (leídos en los cuadros)
- **Chat de la parte 1 (5,8 s):** "Hugo Repuestos · vie 11/12 · audio 0:42 · **17:02** · Sin respuesta", reloj 8:31. **Coincide con la orden de la parte 2** (29,4 s: "Pidió: Óscar · vie 11/12 · 17:02 · Llega: mar 15/12") y con el chip "Viernes, 17:00." **M2 de la r2: resuelto.**
- El resto es coherente: "Lunes, 8:30." · "Martes, 18:00." · "Jueves, 18:00." · "Lugar ocupado: 5 días · 3 trabajos que no entraron: $ 44.400" · "Viernes, 9:00." · caja "REPUESTO RADIADOR · MECÁNICA ÓSCAR" con remito "Hugo Repuestos · Entregado: mar 15/12 · 11:10" · Q1 con los renglones nuevos "Líquido refrigerante en stock / Mano de obra 2 h / Mangueras revisar" · "Martes, 11:10." · "Recibido ✓ Radiador mar 15/12 · 11:10" · "Avisado por WhatsApp: Maxi mecánico ✓ · Walter cliente ✓" · WhatsApp 11:11 "Hola Walter. Llegó tu radiador. Tu auto sale mañana a las 12." · panel (Walter "Llegó mar 11:10 ✓", Sergio "Prometido: lun 14/12 · Atrasado 1 día · Avisado ✓ 11:14", Daniel "Llega jue 17/12") · "Salió al otro día · el lugar, libre" · cierre "Esperando repuesto: 2".
- **Ortografía:** sin errores en todo lo visible (Óscar, ¿llegó, Mañana, Recién, Tirala, compré, Comentá, LLEGÓ, Rótulas, Atrasado 1 día, Mecánica, cómo).
- **"Comentá LLEGÓ":** está en pantalla (tarjeta desde 50,5 s, LLEGÓ en el recuadro verde), en la voz (o26, medidas.tsv: "Comenta llegó y te mando cómo funciona para tu taller") y en la primera línea de descripcion.txt.
- **Videollamada:** "Agendá una videollamada gratis en scalerics.com (link en el perfil)" en descripcion.txt, antes de los 6 hashtags.
- **Cartel:** "Un pedido / con aviso / más tarde…" (narrador: "un pedido con aviso más tarde"). No dice Scalerics. Scalerics solo aparece en la línea chica del cierre (52,9 s).
- No se dice "bot", "chatbot" ni "agente" en la voz, en las composiciones ni en la descripción. No hay marcas reales. Hay voseo y la descripción habla en plural ("Armamos").

## Ítems de la r2, uno por uno
| r2 | Estado r3 |
|---|---|
| M1 empalme w1 | **Resuelto** (re-empalme en la /r/; ver arriba; queda B1) |
| M2 hora 9:12 contra 17:02 | **Resuelto** (el chat dice 17:02) |
| B1 m16 vs o17 | Mejoró: 2,8 → 2,1 LU (m16 -12,4, o17 -14,5). Queda baja (B2) |
| B2 h11 baja | **Resuelto** (-14,7 → -14,2) |
| B3 pop en la pausa | **Resuelto** (la pausa queda muda) |
| B4 hueco digital en m12 | **Resuelto** (room tone ~-50) |
| B5 costura del loop de la parte 2 | Se movió (desde 0,8); no la busqué de nuevo cuadro por cuadro. Con el ducking no se oyó escalón en los RMS |
| B6 papel del capó en el cuadro 0 | Sin cambio. Aceptado (el arte lo probó y se leía espejado) |
| B7 o2 "Maxi, ¿llegó?" | Sin cambio. Aceptado en la r1 |
| B8 "Pedido." antes del toque | Mejoró. Queda B3 |

## Defectos (todos bajos, opcionales)
| # | Segundo | Gravedad | Defecto | Sugerencia |
|---|---|---|---|---|
| B1 | 1,128-1,15 | baja | En el empalme de w1 queda un microhueco de ~8 ms a -54 dB entre "el" y "radiador", y la /r/ de d entra ~10 dB más fuerte que la natural: un ataque algo marcado en "radiador". No hay clic ni salto de tono. | Opcional: crossfade de 10-15 ms en lugar de fundido a cero + fundido desde cero, y d -3 dB en sus primeros 40 ms. |
| B2 | 29,83 / 30,72 | baja | m16 "¿Quién lo pidió?" queda 2,1 LU arriba de o17 "Yo. Dice acá." | Opcional: o17 +1 dB. |
| B3 | 28,3-28,5 | baja | En 28,4 la burbuja ya dice "Pedido." y la tablet todavía muestra "Radiador · Falta" con el botón sin tocar. La tarjeta entra en 28,52: son ~0,2 s. | Opcional. |
| B4 | 47,0 | baja (de guion, para arte) | Maxi lleva la caja del radiador entera con el remito, no "vacía y aplastada" como dice el guion. El chiste ("¿y la caja?" / "Tirala. Me compré un banquito.") funciona igual. | Nada. |

## Conclusión
Se entrega en sonido, ritmo, guion y datos. Sin altos ni medios. Mezcla dentro de la vara, la pausa en seco funciona, el empalme de w1 está limpio y las pantallas son coherentes entre las dos partes.
