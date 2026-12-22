# gym-pausa · revisión de sonido, ritmo, guion y datos · ronda 3 (22-12)

Revisor independiente; no arreglé nada. Material: `renders/gym-pausa-final.mp4` (09:39; video 51,27 s, audio 51,285 s,
línea de tiempo DUR 51,233), `assets/audio/mezcla.wav` y stems (08:58). La mezcla y el mp4 están alineados (correlación:
0 muestras de desfase). Sin Chrome, sin `tiempos.mjs` ni `medir-tomas`: `stt-uso.tsv` sigue en 42 llamadas (la última
03:30), así que las correcciones r1 y r2 no cobraron STT. Cuadros cada 0,5 s con la hora impresa (hoja0-8.png), tiras en
29,5-30,5 y 46,8-48,3, recorte de la nota de Q1 y la portada achicada: /tmp/claude-0/rev/gym-pausa-sg-r3/.

## Números (todos pasan)

| Medida | r3 | r2 | Vara |
|---|---|---|---|
| Integrada (mp4) | -14,1 LUFS | -14,1 | -14 |
| True peak / sample peak | -3,2 / -3,26 dBFS | -3,3 | ≤ -1,5 |
| Clipping (flat factor) | 0 | 0 | 0 |
| LRA | 5,4 LU | 5,1 | — |
| Voz sobre resto (medir.py, ventanas pareadas de 0,5 s) | mínimo **15,0 LU** (47,0 s: cola de "tortas fritas" a -20,4 contra -35,4), siguiente 17,6 (7,5 s); mediana 28,5 | 17,6 / 28,6 | ≥ 6 |
| Máximo sin voz (medir-sfx.py sobre el mp4) | **-32,9 LUFS** (8,0 s y 37,0 s) | -32,7 | ≤ -31 |
| Duración / cierre | 51,23 s / **2,97 s** (48,26-51,23) | 51,0 / 3,09 | ≤ 52 / ≤ 3 |
| Voz del cierre → fin | m18 48,12-50,98 (la "o" de "gimnasio" cae natural, -28 → -57 dB en 50,94-50,98); después 0,25-0,3 s de música en fundido (-43 → -70 dB en 51,22) | 0,30 s | voz termina antes |

Huecos entre voces (actividad del stem de voz, umbral -45 dB):
- g1b "¿me congelás enero?" termina 28,18 → m11 "Pausala vos." arranca 28,38: **0,20 s** ✓ (r2: 0,06).
- g15 "¿me cobraste enero?" termina 42,40 → m16 "Enero, no." arranca 42,64: **0,24 s** ✓ (r2: 0,06).
Ahora suenan a respuesta y no a pisarse, y quedan parecidos a los cruces de la parte 1 (0,10-0,15).

Pausa del remate (momentánea del mp4): fin de "freezer" 14,92 → hueco a **-54/-52** en 15,2-15,6 → escoba y bollo
-43/-38 en 15,8-16,2 → vuelve a -52 → "…Se descongelaron." 16,52. La música vuelve en -40 recién en 18,0, después del
remate. Igual que en r2: se oye.

## Estado de r2 (revision-sonido-guion-r2.md)

| # | Estado | Verificación en el mp4 nuevo |
|---|---|---|
| N1 Sello tapa "FR" en la portada | **Resuelto** | Fondo limpio nuevo de P1: Mauro de perfil con la mano en la puerta con los 12 post-its; FREEZER se lee entero; el sello GIMNASIOS queda arriba a la izquierda sobre el estante. chica "Diciembre, 19:00." / grande "¿Me congelás?" / sello del rubro, verde, velo 11,18,32. |
| N2 Majo "vuelve lun 1/2" fuera de los 5 | **Resuelto** | Panel (35,5-36,0): Graciela, Sole, Nacho (1/3), **Lucía · vuelve lun 1/2**, Rodri, "+ 7 más, todos con fecha" (5 + 7 = 12 ✓). "Vuelven esta semana: 5" (37,0): Graciela, Sole, Rodri, Lucía, Pato: los cuatro del panel con 1/2 están ahí ✓. |
| N3 Rótulo "El socio pausa…" 0,8 s | **Resuelto** | Visible de ~30,4 a ~31,9 (cuadros 30,5 / 31,0 / 31,5; ya no en 32,0): ~1,4-1,5 s, pasa de Q1i a Q1x. |
| N4 Nota antes de elegir la fecha / "vuelve sola" sin sujeto | **Resuelto** | Tira 29,5-30,4 a 10 fps: "Vuelvo: elegí el día" → ✓ lun 1/2 y recién ahí entra "Enero no se cobra. / Tu cuota vuelve sola el 1/2." (ver B2 abajo). |
| N5 Turnos pegados (0,06 s) | **Resuelto** | 0,20 y 0,24 s (arriba). |
| N6 Plano a dos de Q5 de 4,1 s | **Resuelto** | Corte a contraplano de Mauro en 43,60 ("Febrero, sí."). Q5 queda 40,46-43,60 (3,1 s) con el inserto del débito entrando en 42,6: ningún tramo sin cambio pasa de ~2,2 s. |
| N7 Cierre 3,09 s | **Resuelto** | 2,97 s. |

## Ritmo
Cortes detectados (select scene) en 3,0 · 3,6 · 5,5 · 6,6 · 8,6 · 10,5 · 11,3 · 12,3 · 12,8 · 13,7 · 15,2 · 15,6 · 16,4 ·
17,9 · 18,9 · 19,9 · 21,5 · 22,5 · 23,9 · (cartel con letras que entran) · 26,45 (iris) · 28,3 · 29,2 · 29,4 · 30,4 · 31,1 ·
31,4 · 32,7 · 33,2 · 35,1 · 35,3 · 36,3 · 37,2 · 38,0 · 38,5 · 40,5 · 42,6 · 43,6 · 44,7 · 45,6 · 46,9 · 48,3. Ningún
plano de más de 3 s sin cambio; los más largos: cuadro 0 (0-3,03, con Mauro escribiendo y el diálogo), Q5 (3,1 s con el
inserto en el medio), cierre 2,97.

## SFX en cada acción visible
- **La escoba** (15,6-16,4): `k-cloth_2` con pasabajos en p3e+0,05 (15,66), `k-tierra-0` en 15,98 y `papel` (bollo) en
  16,08; se ve en la momentánea (-43/-38 dentro del hueco de -54). ✓
- **La torta frita de Mauro en Q5g** (46,86-48,26): en el render Mauro (y Graciela) ya la tienen en la mano desde el
  primer cuadro del plano y levantan el brazo en q5g+0,2; en ese mismo instante suena `bsb-papel` (la bolsa) + pop y
  ding del rótulo. No hay un "agarrar" visible sin sonido. ✓
- El resto, igual que r2: marcador, post-its, contador, freezer, ventilador, gota, cartel (stinger + pizzicato), toques,
  dings, teclas, notis, vibración, pasos y bolsa de Sole, whoosh de cada corte, pops del cierre. Siguen faltando los
  mismos opcionales de r1 (la torta que Sole le da al bañista; el burlete).

## Texto en pantalla (cuadros cada 0,5 s), cuentas y fechas
Todo bien escrito y coherente con fuentes.md y plan.md:
- Parte 1: "GIMNASIOS", "Diciembre, 19:00.", contador 1 → 2 → 3 → 7 → 12 con 12 post-its; burbujas mudas "Nacho: enero y
  febrero", "Majo: del 5 al 20", "Lucía: lo que dure el calor", "Rodri: enero"; "Enero."; "Lunes 1 de febrero, 19:00.";
  inserto "Cuota de enero $ 1.900 · debitado vie 1/1"; "12 congelados, en post-its" → "Se acordó de 9 · a 3 les cobró
  enero igual: $ 5.700 a devolver" (3 × 1.900 ✓); "SOLE · HASTA QUE VUELVA"; "Marzo." "5 de los 12 no volvieron y nadie
  les escribió" → "5 × $ 1.900 = $ 9.500 por mes" ✓.
- Cartel "Un sistema de socios / más tarde…", sin Scalerics ✓.
- Parte 2: "Pausala vos. / Dos toques."; "Desde: vie 1/1 ✓ · Vuelvo: lun 1/2 ✓ · Enero no se cobra. / Tu cuota vuelve
  sola el 1/2."; "En pausa ✓ hasta el lun 1/2 · Enero no se cobra. · Te avisamos el día antes."; Sole: "hasta que vuel…"
  → "¿Qué día volvés? Febrero 2027" con el 1 en lunes ✓; panel (N2 ✓); "Cuotas de enero · vie 1/1 · cobro del mes:
  168 ✓ / 12 ✓ / 0" (168 + 12 = 180 socios ✓); "Vuelven esta semana: 5 · dom 31/1 · Avisados 0 → 4 → 5 de 5"; chat "dom
  31/1 · 18:00 … la de las 19:00 del lunes. ¿Venís?" → "Listo. Te esperamos el lunes."; inserto 1/2 "Febrero · $ 1.900 ✓ ·
  Enero · en pausa · no se cobró"; Q5g "Vuelven esta semana: 5 · avisados 5 de 5 · confirmaron 5".
- Fechas 2027 verificadas: 1/1 viernes, 31/1 domingo, 1/2 lunes, 1/3 lunes ✓.
- Cierre: "Comentá / PAUSA / y te mando cómo funciona para tu gimnasio" + "Cada socio pausa desde el celular / y vuelve
  con aviso / scalerics.com" ✓.
- **PAUSA** en pantalla (48,3-51,2), en la voz (m18) y en la primera línea de descripcion.txt, antes de la línea de la
  videollamada ✓. Sin "bot"/"agente", sin rayas largas, sin marcas.

**Solución:** parte 2 + cierre = 51,23 − 26,45 = 24,78 s → **51,0 % sin el cartel**, 53,9 % con el cartel, 48,4 % sobre
el total crudo. Igual que r2: justo en la vara (la NOTAS dice 24,8 s / 51,0 %, coincide).

**Callbacks y 8d:** todos siguen cerrando (mismo audio y encuadre → "Pausala vos."; "hasta que vuel…" → "¿Qué día
volvés?"; Valizas; "¿me cobraste enero?" → "Enero, no. Febrero, sí."; HIELO; tortas fritas). Un dueño de gimnasio se lo
manda a otro: sí.

## Defectos nuevos (ninguno de gravedad alta ni media)

| # | Segundo | Gravedad | Defecto | Propuesta |
|---|---|---|---|---|
| B1 | — (archivos) | baja | `guion.txt` y `plan.md` no coinciden con lo que quedó: los dos siguen diciendo en el panel "Majo · 5/1 al 20/1" y "+ 8" / "+ 7" (en pantalla: Lucía · vuelve lun 1/2 y "+ 7 más, todos con fecha"); la nota del constructor arriba de plan.md dice "51,97 s… cierre 48,96-51,97 · 51,7 %" (real: 51,23 · 48,26-51,23 · 51,0 %); el encabezado de guion.txt sigue con los tiempos estimados (~51,5 s, parte 1 0-22,4). No afecta el video ni el publicador. | Actualizar las dos líneas del panel en guion.txt (Q2) y plan.md (Q2 tablet y "Números del caso"), y la nota del constructor con 51,23 s / 51,0 %. |
| B2 | 30,0-30,35 | baja | La nota "Enero no se cobra. / Tu cuota vuelve sola el 1/2." está en pantalla ~0,4 s y su segunda línea es chica (~32-34 px en el cuadro de 1080). No se llega a leer; "Enero no se cobra." se repite en la tarjeta "En pausa" y "vuelve sola" en el rótulo de Q3, así que la idea llega igual. | Opcional: subir la segunda línea a ≥ 36 px o dejarla también en la tarjeta "En pausa ✓" debajo de "Enero no se cobra.". |
| B3 | 48,3-51,2 | baja (opcional, viene de r1) | El plan y guion.txt dicen "Mauro a cámara con una torta frita" en el cierre; en el render la torta queda debajo de la tarjeta y no se ve. | Aceptable; si se toca, sacarla de guion.txt/plan.md o subirla a la altura del pecho. |

## Veredicto
Sonido en regla (-14,1 LUFS, -3,2 dBTP, 0 clipping, voz ≥ 15,0 LU sobre el resto, huecos ≤ -32,9 LUFS, cierre 2,97 s con
la voz terminando 0,25 s antes del final). Los siete defectos de r2 (N1-N7) están resueltos en el mp4 nuevo. Cuentas,
fechas, ortografía y PAUSA en orden. Solo quedan tres defectos bajos: B1 es documentación, B2 y B3 son opcionales.
**Por sonido, ritmo, guion y datos: se puede entregar.**
