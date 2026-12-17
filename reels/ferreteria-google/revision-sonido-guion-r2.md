# ferreteria-google · revisión de sonido, ritmo, guion y datos · ronda 2 (revisor independiente, 17-12)

Material: `renders/ferreteria-google.mp4` (44,90 s), `assets/audio/mezcla.wav` (idéntica al audio del MP4: curva momentánea
igual cuadro a cuadro), `stem-voz.wav` / `stem-resto.wav`, `assets/tiempos3d.js`, `gen.mjs`, `partes/rec/medidas.tsv`.
Sin STT, sin Chrome. Cuadros cada 1 s en `renders/qa-sg-r2/` (f00-f44, hoja1.png, hoja2.png) + tiras: `burb.png` (cada
voz 0,17 s antes y 0,1 s después de arrancar), `q1.png`, `cartel.png`, `p3.png`, `portada-chica.png`.

Nota de método: los stems son PRE compresor del bus (`acompressor` en gen.mjs), así que `medir.py` da niveles absolutos
algo altos y no sirve para el techo de SFX; la diferencia voz-resto sí vale (los dos pasan por el mismo bus). El techo
de SFX se midió sobre el audio del MP4.

## Mediciones
- Integrado -14,0 LUFS · true peak -2,3 dBFS · astats pico -2,35 dB, flat factor 0 (sin clipping) · LRA 5,0 LU. Pasa.
- Voz contra resto (ventanas de 0,4 s, tramos de 0,5 s, con voz > -25): mediana +27,0 LU. Mínimo por línea durante el
  habla: v3 (la señora, altavoz) +16,8 · r14 +8,5 (31,1 s, el hueco entre "Gustavo." y "Abierto.") · resto ≥ +19,5.
  El único tramo < 6 LU de `medir.py` (37,5 s, +5,3) es el arranque de "¿Y la señora?" (a 38,0 ya +19,8). Pasa.
- SFX sin voz (MP4): máximo **-31,5 LUFS a 9,0-9,1 s** (el chorro/salpicadura después de "tornillos"); 26,5-27,0 -33,2;
  34,0 -33,4; resto ≤ -34. **Confirmado: dentro del techo de -31** (0,5 dB de margen).
- Pausa antes de "¿Qué señora?": voz 19,52 → 20,23 = **0,71 s**, música hundida (resto ~-43 en el hueco). Bien.
- "Linda bolsa." (12,74-13,73) → "Abrías…" 14,25: 0,52 s de aire. Bien.
- Stinger 22,00 → narrador 22,34. Bien.
- Escenas: la única > 3 s es Q2i (29,49-33,58, 4,1 s) pero es un inserto que cambia cada ≤ 1,9 s (ficha → página 30,01 →
  WhatsApp 31,85 → chat 31,95 → "Te lo separo." 32,58). P4g2 2,84 s. Cartel 2,34 s. Cierre 41,91-44,90 = 2,99 s. Pasa.
- Burbujas (`burb.png`): todas entran con la voz (ninguna antes de tiempo) y se van antes de la siguiente.
- "Oyó:" (medidas.tsv): 13b-tito-a/b/c "rulo quién Abre tan temprano" (la burbuja dice lo mismo) · 09-gustavo-d "qué
  señora" · 04-rulo-f "Gustavo tenés teflón" · 10-narrador-b "una página web más tarde" · 20-gustavo-a "Comenta web y te
  mando cómo funciona para tu ferretería" (tilde del STT). Coinciden con el guion.

## Defectos

1. **20,6 % del reel, 24,31-44,90 · MEDIA (decisión del coordinador) · la parte 2 + cierre es el 45,9 %** (20,59 s de
   44,90; con el cartel 51,1 %). "ANTES QUE TODO" punto 3 pide la solución en "la mitad del reel o más".
   ¿Se entiende qué compra? **Sí**: el editor de la ficha (horario tachado → real ✓, fijo → "WhatsApp de Gustavo" ✓,
   "Página agregada" ✓, "Guardado ✓") 25,0-27,4; la ficha "Abierto · Cierra a las 18:30" → la página con horario,
   rubros, mapa y "Escribinos por WhatsApp" + rótulo "Horario, rubros, mapa y WhatsApp: en el celular" 29,5-31,85; el
   chat "Te lo separo." y el ticket $ 3.990; la línea chica del cierre lo nombra. Lo flojo: **la página web, que es el
   producto, se ve entera solo 1,84 s** (30,01-31,85). Si se rebalancea, lo que más rinde: +0,6-0,8 s a la página en Q2i
   (correr `T.wa`) y sacar lo mismo de la parte 1 en tramos sin voz (8,66-10,78 hay 2,1 s sin voz: chorro → trapo → P3 →
   entrada de P4; p. ej. trapo→P3 -0,2 y P4→r4 -0,2), sin tocar la pausa de 0,71 s ni el rótulo de la plata. Eso deja
   ~47,5 % (51 % con cartel) y la duración igual. Llegar al 50 % sin el cartel pediría mover ~1,9 s: no lo recomiendo
   (habría que cortar chistes). Mi lectura: se entiende y no bloquea si el coordinador cuenta el cartel como parte de la
   solución (nombra "Una página web"); si no, aplicar el ajuste chico.

2. **44,83-44,90 s · BAJA-MEDIA · "ferretería." termina 0,07 s antes del último cuadro** (g20 habla hasta 2,86 s de su wav,
   arranca en 41,97). Sin cola, en el loop de Instagram la última sílaba se siente cortada. Era el punto 7 de r1 (pedía
   ~0,3 s de cola): se acortó el cierre pero no se dejó el aire. Sugerencia: arrancar g20 0,2 s antes (en `T.c` + 0) o
   DUR +0,2 (cierre 3,2 s, todavía razonable); o atempo 1,2.

3. **10,0-10,45 s · BAJA · el rótulo verde "Abierto desde las 7:30" de P3 está ~0,45 s en pantalla** (entra ~10,0, P4 en
   10,45; `p3.png`). El rojo "En el buscador: Cerrado" se lee (~0,8 s); el verde, que es la mitad del contraste, apenas.
   Sugerencia: que entren los dos juntos en `rotP3` (9,62) en vez de escalonados 0,35 s.

4. **10,45-19,6 s · BAJA · SFX que siguen faltando de r1 (punto 12):** la gota de la nariz de Rulo mojado en P4 (se ven
   gotitas pegadas; si alguna cae, sin `gota`) y la bombilla del mate en P4 (Gustavo con el mate en todos los planos de
   P4; solo suena el sorbo de P3). No bloquea.

5. **29,69-30,01 s · BAJA · el rótulo "Horario, rubros, mapa y WhatsApp: en el celular" entra 0,3 s antes de que abra la
   página** (todavía está la ficha). Sugerencia: `rotQ2` = `T.pag` + 0,1.

6. **BAJA · tomas sin escuchar:** g16 "Linda bolsa." (la orgullosa de Q3: el contraste con g5 es el callback; r1 midió
   más rango de tono, pero nadie lo oyó) y el acento de "Comentá" (por la envolvente r1 dijo aguda). STT no puede
   juzgarlo: que alguien lo escuche una vez antes de entregar.

7. **BAJA · el botón "Escribinos por WhatsApp" es verde de marca sobre la página y el chat tiene la anatomía de WhatsApp**
   (avatar, "en línea", ✓✓, caja "Mensaje"). Es el verde `#5ce611`, no el de WhatsApp, y no hay logo: dentro de la regla.
   Solo lo anoto (r1 punto 8 seguía igual).

8. **BAJA · (de r1, sigue) "ficha de Google al día" como parte del servicio** (`descripcion.txt` y la línea chica): no
   está en la lista de productos de CLAUDE.md, aunque ya se vendió en `que-en-paz-descanse`. Confirmar que se ofrece.

9. **BAJA · para "Hechos" (de r1 punto 5):** mecánica de Q2 (ficha "Abierto" → toca "Sitio web" → página) casi igual a
   `que-en-paz-descanse`, y 8º reel de ferreterías/corralones con Gustavo desde el 17-11. Anotarlo al pasar a Hechos.

## Guion y datos (pasa)
- Cuadro 0: "FERRETERÍAS" gigante + "Lunes, 7:40." + el dolor en curso (Rulo con la mano en el caño, el agua, Susana, el
  celular con "Cerrado") + la burbuja "Acá dice que Gustavo abre a las diez.".
- Dolor con plata del caso: "En la otra: $ 3.900 / Acá: un teflón, $ 90" (1,65 s en pantalla, se lee); parte 2 "Todo acá:
  $ 3.990" (3.900 + 90 ✓). Ninguna estadística. Las afirmaciones de interfaz (el dueño edita horario, teléfono y sitio de
  su ficha) tienen fuente oficial + independiente en `fuentes.md`; los SFX nuevos con autor, sitio y licencia.
- Comentá WEB: en pantalla (tarjeta 42,07 con WEB en el recuadro verde), en voz (oyó "Comenta web…") y primera línea de
  `descripcion.txt`. Línea de videollamada antes de los hashtags ✓. Cartel "Una página web más tarde…" sin "Scalerics" ✓.
- Marcas: Google no se nombra ni dibuja en el video (buscador genérico, sin los cuatro colores); "tu ficha de Google"
  una vez en texto en la descripción, en positivo; sin promesa de posicionamiento ✓. La otra ferretería sin nombre ✓.
- Voseo y plural ✓ ("tenés", "Abrías", "Avisale", "Comentá", "trabajás"; "Te hacemos", "dejamos"). Sin "—", sin "bot".
- Ortografía de todo lo que se ve (45 cuadros + tiras): sin errores ("m'hijo", "¿tenés teflón?", "Chau, horario de papá.",
  "Rulo, ¿quién abre tan temprano?", "Te lo separo. Ya estamos abiertos.", "Flexibles ×2", "Duerme hasta las diez.",
  "Llamadas por tornillos: 0", "Página web con horario, rubros y WhatsApp, y tu ficha al día · scalerics.com").
- Coherencia: horario de la ficha nueva = pizarrón = ticket ("Abrimos 7:30"); chat 7:41 tras "Otro lunes, 7:40."; ticket
  "Lunes 7:55" = chip "7:55."; reloj del living 7:55, sin vapor (cuadra con "Duerme hasta las diez.").
- Callbacks: horario del padre → "Chau, horario de papá."; "Linda bolsa." ×2; "¿Qué señora?" → "¿Y la señora?" + el fijo
  callado; "¿quién abre tan temprano?" → "Gustavo. Abierto.". El cierre no es random. ¿Un ferretero se lo manda a otro? Sí.
- Portada: "Lunes, 8:30." / "¿Qué señora?" / FERRETERÍAS sobre Gustavo con el mate y la bolsa roja, fondo navy ✓.

## Estado de los puntos de r1
Sonido r1: 1 rótulo de la plata ✓ (20,32-21,97, 1,65 s) · 2 duración ✓ (44,9 s) · 3 chorro después de "tornillos" ✓
(slip 8,74, voz termina 8,66; se oye, -31,5) · 4 bolsa después de "teflón" ✓ (11,99; voz termina 11,94) · 5 stinger antes
del narrador ✓ (0,34 s) · 6 aire después de "Linda bolsa." ✓ (0,52 s) · 7 cierre ✓ 2,99 s pero **sin cola** (ver 2) ·
8 Q3 general ✓ (0,9 s, Rulo en cuadro) · 9 "a esta hora" ✓ (línea nueva "tan temprano", 3/3 tomas bien) · 10 g9 ✓ por
STT ("qué señora"), r4 ✓, g16 sin escuchar (ver 6) · 11 P2 con contraplano ✓ (P2s 6,69, P2c 8,15) · 12 ding de "Página
agregada" ✓; gota de la nariz y bombilla en P4 ✗ (ver 4).
Guion r1: 1 portada ✓ · 2 `grande` "¿Qué señora?" ✓ · 3 vapor contra "duerme" ✓ (sin vapor, luz fría) · 4 duración ✓,
proporción 46 % (ver 1) · 5 parecido con que-en-paz ✗ sigue (ver 9, no bloquea) · 6 audio 13 y 09 ✓ · 7 hueco de lógica:
P3 lo resuelve en parte (rótulo "En el buscador: Cerrado") · 8 chat ✓ (ver 7) · 9 ganchos.md ✓ ("Duerme hasta las
diez.") · 10 ficha de Google ✗ sigue abierto (ver 8).

## Veredicto
Sin defectos altos. Mezcla en norma (-14,0 / -2,3 dBTP / voz ≥ 6 LU / SFX sin voz ≤ -31,5). Lo que conviene antes de
entregar: la cola del cierre (2) y decidir el 46 % (1: se entiende qué compra; si se ajusta, alargar la página web 0,6-0,8 s
a costa de los huecos mudos de la parte 1). El resto es bajo.
