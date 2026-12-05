# taller-filtro · revisión de sonido, ritmo, guion y datos · ronda 2 (revisor independiente, 05-12)

Material: `renders/taller-filtro-final.mp4` (12:24, 46,19 s, h264 1080x1920 + AAC 48 kHz), `assets/audio/stem-voz.wav` /
`stem-resto.wav` / `mezcla.wav` (11:54; verificado que `mezcla.wav` es el audio del mp4: correlación de envolvente 0,99998,
desfase 0, diferencia de ganancia +0,05 dB), `gen.mjs`, `assets/tiempos3d.js`, `assets/tres.js` (lógica de burbujas),
`guion.txt`, `fuentes.md`, `descripcion.txt`, `portada.json`, `portada.png`, notas "Corrección r1".
Medido con ffmpeg (ebur128, astats, silencedetect), envolventes RMS de 50 ms en numpy sobre los stems, `medir.py` /
`medir-sfx.py` del reel y STT del mp4 entero con `herramientas/tiempos.mjs` (con el guion como pista y con un guion neutro).
Cuadros sueltos del mp4 con ffmpeg (sin Chrome). **Nadie lo escuchó con oído humano.**

## Veredicto
**Pasa en sonido y en datos; queda 1 MEDIA nueva de sincronía (burbuja que falta) que conviene arreglar antes de entregar,
y 1 MEDIA de criterio (proporción estricta de la solución) para que decida el coordinador.** Sin ALTAS. Loudness, picos,
voz sobre el resto, techo de los tramos sin voz, pausa del remate, chips/contador, fila ámbar, matrículas y descripción:
todo bien. Los golpes del chiste de la caja ahora se oyen.

## Medición
- **Integrado -14,0 LUFS** · **true peak -2,6 dBTP** · pico de muestra -2,81 dBFS · flat factor 0 · 2 muestras en el pico:
  sin clipping. LRA 4,7 LU.
- **Voz sobre el resto** (`medir.py`, ventanas pareadas de 400 ms por tramo de 0,5 s): **mínimo +13,5 LU**, mediana +24,0.
  Criterio viejo (máximos del tramo): +13,5. Ningún tramo con voz baja de 6 LU.
- **Tramos sin voz** (`medir-sfx.py` sobre el mp4): **máximo -31,5 LUFS** (8,0 s y 34,0 s); luego 41,5 -32,0 · 9,0 -32,4.
  Ninguno pasa -31.
- **Nivel por línea** (máxima momentánea en el mp4): de -10,2 (m3) a -13,1 (o2, w14, o15). "De cajas." (o8) **-12,5**
  (en r1 -16,9): ya está con las demás. "Veinte." (o15) -13,1 (r1 -17,1).
- **Pausa antes de "De cajas."**: Walter termina a los 15,87; "De cajas." arranca a los 16,51: **0,64 s**, con el corte
  al primer plano a los 16,09. En la pausa el resto cae a -44 dBFS RMS (la música se va); sube solo el whoosh del corte
  (16,25, -39) y el pop de la burbuja (16,45, -35). Bien.
- **Cierre**: C a los 43,22, "Comentá" a los 43,28, fin a los 46,17: **2,95 s**. La voz termina a los 46,00. Bien.
- **Duración** 46,17 s (CLAUDE.md: con diálogos hasta ~45 s; 1,2 s arriba, aceptable).

### STT del mp4 entero (sin pista)
"son 20 minutos No 20 Maxi alcánzame un filtro jefe está vacía imposible eso siempre hay Óscar ya van los 20 en qué
surtido tenés sos cara de cajas Déjala que se vea que hay un sistema más tarde son 20 minutos No 20 Maxi alcanzamos un
filtro jefe está llena de eso siempre hay que se quedan tres Ya está pedido 20 minutos 20 que surtido tenés sos cara y con
algo adentro Ahora se ve lo que hay comentar repuesto y te mando cómo funciona para tu taller"

Coincide con el guion en todas las líneas. Diferencias de STT de siempre: "Óscar" → "sos cara", "comentar" (es "comentá",
r1 lo midió en el tono), "de eso" (s aspirada). Mejoró: "Óscar, ¿ya van los veinte?" (r1 "Poker") y "Y con algo adentro"
(r1 "con agua dentro" en la voz suelta) se oyen bien. Siguen débiles: "Jefe," de m12 ("que se") y "¿Ya?" de w14 (no lo
transcribe); las burbujas los escriben. Ver B3.

### Acciones visibles y su SFX (stem-resto, RMS 50 ms; "piso" = valle de la cama entre efectos)
| acción (s) | nivel | sobre la cama | voz encima | ¿se oye? |
|---|---|---|---|---|
| sacude la caja 4,17-4,45 | -35/-37 | +2 a +4 (cama -38/-39) | **en la pausa de "Jefe…"** | sí, suave (B8) |
| tapa 4,35 | -35,1 | +3 | en la pausa | sí, suave |
| **toc · toc · toc 6,51 / 6,65 / 6,79** | **-31,5 / -30,1 / -30,3** | **+8 a +10** | **en el hueco entre "Imposible." y "De esos"** (voz muda 6,48-6,87) | **sí** |
| gotas P3 7,98 / 8,53 | -35,6 / -37,7 | +6 a +8 sobre el piso (-44/-47) | sin voz | sí |
| moto arranca 8,4 / acelera 8,9-9,7 | -38/-41 | +6 a +8 sobre el piso (-47/-48,5) | sin voz | sí (la cama del montaje casi no está: a techo -49) |
| tics del reloj 9,33-9,8 | -38/-39 | +6 a +8 | sin voz | sí |
| bocinas 11,82 / 12,14 | -39,6 / -38,9 | +4 a +6 (piso -44/-47) | sin voz | sí, justo |
| bolsita 13,44 / llaves 14,09 | -38,9 / -34,8 | +8 / +12 | | sí |
| caja al estante 18,78 | -36,1 | +5 | en la pausa de "Dejala." | sí |
| stinger 20,02 | -31,2 | +10 | | sí |
| golpe de la caja llena 24,60-24,65 | -35,1 | +3 a +5 | **cae en la coma de "Maxi, \| alcanzame"** (0,1 s sin voz) | apenas (B9) |
| toque "Usado" 29,34 | -33,4 | +7,6 | antes de la voz | sí |
| clic "Enviar" 30,94 / ding "Enviado" 31,07 | -35,2 / -34,9 | +3 / +5 | voz muda 30,54-31,28: el ding queda solo | sí |
| tics de las filas Q3 32,40 / 32,55 / 32,70 | -39,8 / -40,6 / -39,2 | **+8** sobre los valles (-48/-49) | sin voz | **sí** (r1: no) |
| ding "$ 0" 33,25 | -42,5 (cola -41/-43) | +5 | sin voz | sí, justo |
| llaves Q4 34,22 | -35,0 | +11,5 | | sí |
| **la caja que se aplasta 40,86-41,1** | **-42/-45** | +4 a +6 sobre el piso (-48), **pero 3 dB debajo del whoosh del corte (40,60, -39,1)** | sin voz | débil (B10) |
| al tacho 41,69 / toque tablet 41,88 | -34,9 | +12 | | sí |

## Estado de los puntos de r1

### Sonido (revision-sonido-r1.md)
| # | punto | estado |
|---|---|---|
| M1 | golpes de la caja debajo de la voz | **Resuelto** para los toc (en el hueco, +8 a +10) y la sacudida (en la pausa de "Jefe…"). **Parcial** para el golpe de la caja llena: ya no pisa "Jefe…", pero ahora cae dentro de "Maxi, alcanzame un filtro." (B9). |
| M2 | la cama tapa el montaje y el aplastado | **Resuelto** en el montaje (la cama baja al piso -47/-48; moto, gotas, reloj +6 a +8; bocinas +4 a +6). **Parcial** en Q5: el aplastado sigue más bajo que el whoosh que lo precede (B10). |
| M3 | Q4 plano fijo de 4,66 s | **Resuelto**: Q4 2,72 s (34,12-36,84) + Q4w 1,98 s + Q4o 1,79 s. |
| M4 | 49,9 % de solución | **Resuelto en la medida de r1**: parte 2 + cierre = 24,01 s = **52,0 %**. Ver M6 para la medida estricta. |
| B1 | "De cajas." y "Veinte." bajas | **Resuelto** (-12,5 y -13,1). |
| B2 | "Y con algo adentro." | **Resuelto** en el mp4 (STT sin pista: "y con algo adentro"). |
| B3 | arranques débiles de w6 / m12 | w6 **resuelto** ("Óscar ya van los 20"); m12 sigue ("que se quedan tres"). Sin cambio, aceptable. |
| B4 | cola final corta | Sin cambio (voz termina 46,00, video 46,17). Aceptable. |
| B5 | confirmaciones debajo de la voz | **Resuelto** para "Enviado" (queda solo, +5). "Reservado" y "Llegó al mínimo" siguen bajo la voz: aceptable. |
| B6 | tics de Q3 inaudibles | **Resuelto** (+8 sobre los valles). |
| B7 | P4c 3,31 s | **Resuelto**: P4c 1,84 s. |

### Guion (revision-guion-r1.md)
| # | punto | estado |
|---|---|---|
| 1 | chip 9:30 vs contador 1:30 | **Resuelto**. Cuadros: 8:20/0:01 (8,9) · 9:30/1:11 (10,0) · 9:35/1:16 · 9:40/1:20 · 9:40/1:24 (12,2) · 9:45/1:29 (12,9) · 9:50/1:30 (13,4) · 9:55 (14,6). El chip va de a 5 minutos y nunca contradice 8:20 + contador. |
| 2 | la correa con tilde verde | **Resuelto**: fila ámbar "9:30 · SDA 6182 / Correa: no había / Pedida el lunes · llega 7:30" (32,4-34,0), y el panel final "En camino 2" cierra (filtros + correa). El rótulo "Antes de levantar el auto, ya sabés si está" ahora tiene un caso que lo muestra. |
| 3 | largo y proporción | **Parcial**: 52 % parte 2 + cierre; la solución en pantalla desde 24,34 = 47,3 % (M6). Largo 46,2 s. |
| 4 | portada | **Resuelto**: "FILTRO DE ACEITE" legible, sello TALLERES sin pisar, pelo de Maxi dentro del 4:5. La boca de la caja sigue navy lisa (se entiende como caja por la etiqueta y la tapa). |
| 5 | "$ 690 → $ 0" | Sin cambio por decisión (ahora es un contador 690 → 260 → 0 en 32,4-33,6). Aceptable. |
| 6 | SCD 7315 dos días | **Resuelto**: mañana es SDA 6182 (en pantalla y en `fuentes.md`). |
| 7 | Walter señala a Óscar | **Parcial** (es más de arte): en 14,6 y 37,5 el brazo de Walter va hacia adelante/Óscar con la estantería detrás; se lee igual. |
| 8 | descripción "a un botón" | **Resuelto**: "listo para mandar con un botón". |

## Defectos nuevos

### Gravedad alta
Ninguno.

### Gravedad media

**M5 · Q1m: "Maxi, alcanzame un filtro." se oye 1,45 s sin burbuja (24,34-25,79).**
- En Q1 la burbuja de o2b muestra "Veinte." (23,45-24,14) y la línea entera recién a los 24,14; a los 24,34 corta a Q1m
  (el recorte de r1 que adelantó la solución) y en Q1m solo existe la burbuja de m10, que entra a los 25,83. Resultado:
  "Maxi, alcanzame un filtro." está en pantalla 0,2 s y después Óscar sigue hablando fuera de cuadro con la pantalla sin
  texto (cuadros 24,5 · 25,0 · 25,5 en `scratchpad/r2/f/q1m.png`). Sin sonido se pierde la línea; con sonido la voz
  habla sobre un plano de Maxi callado.
- En `tres.js` (globos): `if (pa === "Q1m") habla("m10", ...)`: falta la de o2b en ese plano.
- Sugerencia: en Q1m mostrar la burbuja de o2b (fase completa, arriba, con la cola hacia fuera de cuadro/izquierda, como
  `techo()`) desde el corte hasta `fin("o2b")`, y después la de m10. O correr Q1m a ~25,0 si la proporción lo permite.
- Lo mismo en chico en P2 (3,10-3,55): "…un filtro." 0,45 s sin burbuja tras el corte; la línea ya se leyó entera desde
  1,92, así que es BAJA (B11).

**M6 · Proporción estricta: la solución en pantalla es el 47,3 % (para el coordinador).**
- Parte 2 + cierre = 22,16-46,17 = 24,01 s = 52,0 %. Pero 22,16-24,34 (Q1) repite el cuadro 0 con los mismos audios, y lo
  primero del sistema (la etiqueta "RESERVADO · SBC 4127 · WALTER" en la caja) aparece a los 24,34: desde ahí hasta el
  final, 21,83 s = **47,3 %** (y sin el cierre, 18,88 s = 40,9 %).
- CLAUDE.md pide "la mitad del reel o más" para la solución. Si se mide como la mide el constructor, pasa; si se mide
  estricto, faltan ~2,5 s. Opciones baratas: mostrar la etiqueta "Reservado" o un chip de la orden ya en Q1 (sobre el
  auto/la caja en el estante, desde "Son veinte minutos"), con lo que la solución arranca a los 22,2 (52 %).

### Gravedad baja

**B8 · La sacudida de la caja vacía (4,17-4,45) queda solo +2 a +4 dB sobre la cama**, aunque ya está en la pausa sin voz.
Se oye suave. Si se toca la mezcla, +3 dB (hay margen: es tramo con voz cerca, nada pasa -31).

**B9 · El golpe sordo de la caja llena (24,64) cae en la coma de "Maxi, | alcanzame" y queda +3 a +5 dB sobre la cama.**
Se oye apenas. Además Maxi ya levanta la caja (24,52) antes de que Óscar termine de pedirla. Si se arregla M5 moviendo
Q1m a después de "filtro." (~25,8), el golpe queda en el hueco antes de "Jefe…" (25,79-25,87: muy corto; habría que
alargarlo 0,2 s) y se ordena la lógica.

**B10 · La caja que se aplasta (40,86-41,1, -42/-45) suena 3 dB más baja que el whoosh del corte que la precede (40,60,
-39,1).** Es la acción del callback y lo que más se oye es la transición. Sugerencia: whoosh de Q5 a techo -50 o el
aplastado +3 dB (el tramo da -32,0 a -32,9: hay ~1 LU de lugar).

**B11 · P2 (3,10-3,55): "…un filtro." sin burbuja tras el corte** (ver M5). La línea ya se leyó; aceptable.

**B12 · Texto chico en interfaz (para el director de arte):** la píldora "Pedida el lunes · llega 7:30" de la fila ámbar
(32,4-34,0) y "en el estante" / "En camino" del panel de Q5t (42,5) rondan los 27-33 px a 1080: debajo de los ~36 px que
pide la vara. Se entiende el sentido por el resto de la fila, pero conviene agrandarlos.

**B13 · Escenas de más de 3 s:** P1 3,10 s (con push-in y dos burbujas), Q1m 3,04 s (la caja sube y "Jefe… está llena"),
Q2 ~3,2 s (con cambios de interfaz cada ~0,3-0,6 s). Ninguna pasa 2,5 s sin un cambio: solo nota.

**B14 · El sedán SCD 7315 (el turno de las 9:30) ya se ve estacionado detrás de Walter en P4c (10,0-11,5, chip 9:30-9:40)
antes de llegar y tocar bocina en P4d (11,82).** Continuidad menor; para arte.

## Lo que verifiqué y está bien
- Burbujas contra la voz (salvo M5/B11): todas salen del mismo `T` que la voz. Las de dos tiempos parten en el silencio
  real: o4 "Imposible." (5,67) / "De esos siempre hay." (6,87, la voz retoma a los 6,87); m3 "Jefe…" / "está vacía." en
  4,49 (voz retoma 4,51); w14 "¿Ya?" / "¡Veinte minutos!" en 34,91 (voz retoma 34,92); o9 "Dejala." / "Que se vea que
  hay." (pausa 18,44-18,86). Cada burbuja se va después de que termina su voz y antes del plano siguiente.
- Rótulos y cuentas nuevos: "Filtro de apuro: $ 690 · Al proveedor: $ 420" (13,4-14,0); "El turno de las 9:30 / entra a las
  10:00 / y se corre todo el día" (12,2-12,9); "Comprado de apuro este mes: $ 690 → $ 0" (32,4-33,6) y "Comprado de apuro
  $ 0" (Q5t); "Pedido al proveedor · Filtro de aceite × 10 · $ 420 c/u · $ 4.200" (10 × 420 = 4.200); stock 3, "Mínimo: 3",
  "Llegó al mínimo"; "46 cajas en el estante" (P2k) = "46 en el estante" (Q5t); "Bajo el mínimo 0" coherente con "llegó
  al mínimo" (3 = 3, no está debajo); "En camino 2" = filtros + correa. Todo contra `fuentes.md`.
- Callbacks: "está vacía" → "está llena", "De esos siempre hay" ahora verdad, "De cajas." → "Y con algo adentro.",
  "Que se vea que hay" → "Ahora se ve lo que hay." con la caja aplastada al tacho; chip "8:20." en Q4 contra el 9:55 de la
  parte 1. Cierre: "Comentá REPUESTO y te mando cómo funciona para tu taller" en voz y tarjeta, línea chica "El stock de
  repuestos de tu taller, al día y con el pedido armado · scalerics.com". Cartel "Un sistema más tarde…" sin "Scalerics".
- Ortografía de todo lo visto (burbujas, rótulos, chips, paneles, etiquetas de cajas, tarjeta, portada, descripción): sin
  errores; tildes bien (Óscar, tenés, Comentá, mínimo, mañana, está, día); voseo; plural en la descripción ("Armamos");
  sin rayas largas; sin "bot"/"agente de IA"; sin marcas.
- `descripcion.txt`: primera línea "Comentá REPUESTO…", línea de videollamada antes de los 6 hashtags.
- `portada.json`: grande "¿Veinte minutos?" (2 palabras entre signos), chica "Martes, 8:00.", sello "TALLERES", navy
  `#0b1220`, velo 11,18,32, verde `#5ce611`, fondo limpio. `portada.png` sin texto del video asomando.
