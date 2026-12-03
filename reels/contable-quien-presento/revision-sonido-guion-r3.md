# contable-quien-presento · revisión de sonido/ritmo y guion/datos · ronda 3 (final, revisor independiente, 03-12)

**Qué se revisó.** El render final después de la corrección r2 (arte r2): `renders/contable-quien-presento-final.mp4`
(47,27 s, 1418 cuadros a 30 fps). ebur128 (peak=true) y astats sobre el MP4; `medir.py` y `medir-sfx.py` sobre los stems.
Antes se comprobó que los stems son los de este render: la envolvente (10 ms) del audio del MP4 y la de `assets/audio/mezcla.wav`
coinciden con desfase 0 y correlación 0,9999. Envolvente del stem de resto/voz en 34,5-37,0. Cuadros con ffmpeg: tira a 10 cps
de 34,8-36,6, cuadros a tamaño completo de Q3 (30,6), Q4 (36,6 y 38,5) y Q5 (40,6), tira del panel 28,84-30,79 (6 cps) y los
últimos 10 cuadros (1408-1417). STT de Google es-UY sin pistas, 3 alternativas, por línea. Temporales en `renders/qa-r3/sa/`.
Sin Chrome. No se tocó nada del reel salvo este archivo.

**Veredicto: sin ALTAS ni MEDIAS. Listo por sonido/ritmo y por guion/datos.** La corrección de arte no rompió nada del audio ni
del texto; sigue igual que en r2 salvo lo que se arregló (último cuadro y suma del panel).

## Números globales
| medida | valor | vara | ok |
|---|---|---|---|
| Integrado | -14,0 LUFS | -14 | sí |
| True peak / pico de muestra | -4,0 dBTP / -3,95 dBFS | ≤ -1,5 | sí |
| Clipping | flat factor 0 | 0 | sí |
| LRA | 9,4 LU | - | - |
| Voz sobre resto, peor tramo de 0,5 s con habla (pareado y máx./máx.) | +8,1 LU, ningún tramo < 6 | ≥ 6 | sí |
| Resto en tramos sin voz | máx. -31,4 LUFS (25,5 s); 30,5 s -32,7; 43,0 s -32,4 | ≤ -31 | sí |
| Duración | 47,27 s (video 47,267 / audio 47,274) | ~45 | aceptado en r1 |

## Lo pedido para r3
- **"Enviado ✓" y su notificación.** Visual: la pastilla verde "Enviado ✓" aparece entre 35,30 y 35,40 (T.enviado = 35,39) y
  queda hasta ~36,05; la tarjeta del comprobante sale ~36,07 y el corte a Q4w es 36,14 (≈ 0,7 s visible, como dice NOTAS).
  Audio: `noti(T.enviado, -44)` arranca 35,39; en el stem de resto la energía de la notificación está en 35,45-35,80
  (-39/-43 dB RMS) contra -56/-57 justo antes: coincide con la pastilla (desfase ≤ 0,06 s, por el ataque del mp3). Va por
  debajo de "Te mando el comprobante" (voz -17/-18), así que se oye poco: está dentro de la regla de 6 LU. Ver BAJA 3.
- **Final.** Los cuadros 1408-1417 son idénticos: tarjeta "Comentá / VENCIMIENTOS / y te mando cómo funciona para tu estudio"
  con su fondo y la franja "Cada vencimiento con responsable, aviso y comprobante · scalerics.com" hasta el último cuadro. El
  B1 de r2b (último cuadro sin tarjeta y Adriana con otra pose) está **resuelto**. El audio no corta en seco: RMS por 50 ms en
  el último segundo termina -21 → -32,8 → -49 → -55 → -59 → silencio (cola natural de "estudio" más fundido), sin clic.
- **Panel (Q3, 28,84-30,79).** Todos los cuadros mirados suman: 117 = 12+54+51 (+47 = 164), 123 = 14+56+53, 129 = 16+58+55,
  135 = 18+60+57, 138 = 19+61+58, 141 = 20+62+59 (+23 = 164); topes 24+70+70 = 164. El B5 de r2b (138 con barras 137)
  está **resuelto**. "Diciembre · 72 clientes", "Vencidos 0", "Sin responsable 0", rótulo "Nada queda de nadie": legibles.
- **Q4/Q5.** Comprobante "Fernández · IVA · Presentado 15/12 ✓" = voz "Presentado el quince"; burbuja "¿Y lo del BPS?" en
  Fernández; "Belén. El dieciséis." en Adriana (38,5); tablero de Q5 (40,6): Fernández IVA vence 18 "Presentado por: Lucas ✓"
  (entera, dentro de la fila), Fernández BPS vence 17 Belén, Taller Rolo IVA 18 Lucas, Panadería Marcelo IVA 18 Belén,
  Súper Héctor BPS 17 Adriana, todas "Presentado ✓", contador "Sin responsable 0". Coherente con la voz, con Q1 y con el panel.

## STT (sin pistas), por línea
0-5 "Adriana lo mío no vencía el 18 lo de Fernández lo presentaste vos" ✓ · 4,9-7,4 "Yo pensé que vos Yo pensé que vos" ✓ ·
7,8-10,2 "acá dice yo Quién es yo" ✓ · 10,6-12,3 "depende de que lo abra" / "depende de quién lo abra" (0,79, la de más
confianza) · 12,8-15,8 "Fernández El recargo lo pagamos nosotros" ✓ · 15,8-19,3 "Gracias Adriana y lo del bps" ✓ · 19,2-20,7
"el otro" ✓ · 20,7-23,5 "un sistema de vencimientos más tarde" ✓ · 26,2-28,8 "mío" ✓ · 30,7-33,5 "Adriana lo mío no vencía el
18" ✓ · 33,4-36,2 "presentado el 15 te mando el comprobante" ✓ · 36,1-37,5 "y lo del bps" ✓ · 37,4-39,3 "Belén el 16" ✓ ·
39,6-41,4 "Y quién me lo presento" ✓ · 41,3-43,1 "yo Lucas" ✓ · 43,3-47,27 "Comenta vencimientos y te mando cómo funciona para
tu estudio" ✓ (el STT no marca la tilde de "Comentá"). Idéntico a r2: la voz no cambió.

## Guion y datos
Sin cambios de texto desde r2b: guion.txt, burbujas, descripcion.txt (línea 1 "Comentá VENCIMIENTOS y te mando cómo funciona para
tu estudio." = voz = tarjeta; línea de videollamada antes de los hashtags) y fuentes.md siguen como los aprobó r2b. Números
coherentes (ver arriba). Voseo y plural correctos; sin marcas ni "bot"; cartel sin "Scalerics".

## Defectos
**ALTA:** ninguno. **MEDIA:** ninguno.

**BAJA** (ninguna bloquea; todas venían de r2 salvo la 3)
1. 10,75-11,94 · "Depende de quién lo abra.": el "quién" sigue débil (STT duda "que/quién"); la burbuja lo sostiene.
2. 43,45-44,23 · la tarjeta entra 0,8 s después de "Comentá": casi un segundo de voz sin texto en pantalla.
3. 35,45-35,80 · la notificación de "Enviado ✓" queda ~20 dB debajo de la voz: sincronizada, pero casi no se oye. Se podría
   subir 3-4 dB (techo -40/-41) sin romper los 6 LU, o dejarla.
4. 23,8-31,0 · la parte 2 sigue con poca energía sonora (al límite del techo de -31 sin voz). Observación.
5. 47,27 s (más de ~45 s); biblioratos "2025" de fondo. Ya aceptados.
