# ferreteria-google · plan · FERRETERÍAS, dolor + solución (3D real), ~46 s

**De qué trata.** Lunes, 7:40, el baño de Susana: un caño roto tira un chorro y Rulo, el sanitario (el de
`ferreteria-gremio`), lo tapa con el pulgar mientras busca en el celular. La ficha de Materiales Gustavo en el buscador
dice **"Cerrado · Abre a las 10:00"**: **"Acá dice que Gustavo abre a las diez."** / Susana: **"Ese es el horario del
padre."** Rulo toca "Llamar" (con la nariz) y el fijo viejo de la ficha lo atiende una señora: **"No, m'hijo. Hace años
que me piden tornillos."**; el pulgar se resbala y el chorro le da en la cara. 7:45: Materiales Gustavo abierto, luces
prendidas, Gustavo con el mate y nadie (y flotando, la ficha: "Cerrado"). 8:30: Rulo entra mojado con la bolsa rojo
apagado de la otra: **"Gustavo, ¿tenés teflón?"** / **"Linda bolsa."** / "Abrías a las diez." / "Hace once años que abro
a las siete y media." / **"Avisale a la señora."** / pausa / **"¿Qué señora?"** (rótulo: "En la otra: $ 3.900 · Acá: un
teflón, $ 90"). Cartel **"Una página web más tarde…"**. Parte 2: Gustavo en la tablet corrige la ficha: **"Chau,
horario de papá."** (r1: "Y el teléfono, el mío." recortada) y se agrega la página. Otro lunes, 7:40, en la obra de Tito un flexible
que pierde: "Rulo, ¿quién abre tan temprano?"; la ficha dice "Abierto · Cierra 18:30", la página abre al toque con
horario, rubros, mapa y botón de WhatsApp: **"Gustavo. Abierto."**; el chat: "¿Tenés llave de paso de 3/4, dos flexibles
y teflón?" → **"Te lo separo."**. 7:55, en el mostrador la bolsa navy MATERIALES GUSTAVO ya armada: **"Linda bolsa."**
(ahora orgulloso) / **"Y con teflón."** (ticket $ 3.990) / "¿Y la señora?" / **"Duerme hasta las diez."** y el living de la señora
con el fijo callado: "Llamadas por tornillos: 0". Cierre: Gustavo a cámara, **"Comentá WEB y te mando cómo funciona
para tu ferretería."**

- **Producto: sitio web** (página rápida en el celular con el horario de verdad, ubicación con mapa, rubros que trabaja
  en genérico y botón a WhatsApp) **+ la ficha del buscador al día** (horario, teléfono y link a la página). No es agente
  de IA ni sistema: no se los nombra. Se nombra en el cartel ("Una página web más tarde…"), en la línea chica final
  ("Página web con horario, rubros y WhatsApp, y tu ficha al día · scalerics.com") y en `descripcion.txt`. El cartel
  nunca dice "Scalerics". **No se promete posicionamiento** ("salir primero", "aparecer más"): solo que el que busca ve
  el horario correcto y te escribe al toque.
- **Sin marcas (decisión):** Google NO se nombra ni se dibuja en el video. "El buscador" genérico: barra de búsqueda
  crema redondeada con lupa, ficha en tarjetas navy/crema, chip de estado (rojo apagado "Cerrado", verde de marca
  "Abierto"), mapa dibujado con calles crema sobre verde gris; ningún logo, ni los cuatro colores, ni íconos de Maps.
  Todo dueño reconoce "ficha con horario y Cerrado" sin la marca. En `descripcion.txt` sí va "tu ficha de Google" en
  texto, una vez, para que el dueño sepa qué dejamos al día (ver `fuentes.md`). Chat genérico (burbujas crema/navy, sin
  el verde ni el logo de WhatsApp). "La otra" ferretería sin nombre: bolsa rojo apagado lisa. Ningún dominio inventado
  en pantalla (la página se ve, la URL no).
- **Números del caso** (ver `fuentes.md`): ficha vieja "Lun a vie 10:00 a 19:00"; real "Lun a vie 7:30 a 18:30 · Sáb 8:00
  a 13:00"; "hace once años"; en la otra $ 3.900 (llave de paso 3/4, 2 flexibles, 2 codos), acá un teflón $ 90; parte 2
  todo acá $ 3.990; "Llamadas por tornillos: 0". Ninguna estadística.
- **Estructura:** parte 1 ~20,6 s + cartel 2,2 s + parte 2 ~20,0 s + cierre 3,4 s = **~46,2 s**. Solución + cierre =
  23,4 s (50,6 %). Margen chico: si las tomas alargan la parte 1, se recorta primero P3 (Gustavo solo, mínimo 1,2 s) y
  después el plano de la nariz en P2, nunca la pausa antes de "¿Qué señora?". Si la parte 2 queda corta del 50 %, se
  estira Q4 (el living de la señora, hasta 3,6 s) o el inserto de la página en Q2. Si hay que sacar algo de la parte 2,
  sale primero 12 ("Y el teléfono, el mío.") y después 18/19 ("¿Y la señora?" / "Duerme hasta las diez.") dejando Q4 mudo.
- **Nadie queda mal parado:** Rulo hace lo lógico (ve cerrado, llama, va a otra, y vuelve a comprarle lo que faltaba);
  Susana sabe la historia; la señora atiende con paciencia; Gustavo abre puntual hace once años. El chiste es contra la
  ficha vieja que nadie revisó ("el horario del padre") y el teléfono que ya no es suyo. Gustavo es picante contra la
  situación ("Linda bolsa.", "Hace once años que abro a las siete y media."), nunca contra el que mira.
- **Proyecto 3D:** esta carpeta es copia de `reels/corralon-camion` (gen.mjs, tres.js, vendor, sfx, bgm, scripts). Lo
  que falta sale de `reels/ferreteria-gremio`: **Rulo** (`ELENCO.rulo` en su `assets/personajes.js`: sumarlo a este
  `personajes.js`, que hoy tiene monica/pepe/cacho pero no rulo), **Susana** (en su `assets/tres.js`) y el **mostrador
  de la ferretería** con la pared de cajoncitos, el portón y la vereda (también de `ferreteria-encargo`). Gustavo y Tito
  ya están en este `tres.js`. Los sets del camino, el camión y la obra de Mónica de corralon-camion NO se usan: sacarlos.
  Interfaz de celular/tablet de referencia: los insertos de `ferreteria-gremio` y `corralon-camion`.

## Voces (Gemini; sin Orus)
| quién | voz | líneas | tono |
|---|---|---|---|
| Gustavo (dueño, ~50) | **Alnilam** (el de siempre) | "Linda bolsa." ×2 (tomas distintas) · "Hace once años que abro a las siete y media." · "¿Qué señora?" · "Chau, horario de papá." · "Y el teléfono, el mío." · "Te lo separo." · "Duerme hasta las diez." · "Comentá WEB…" | P1 sarcasmo seco y plano; "Hace once años…" ofendido contenido; "¿Qué señora?" desconcierto bajo tras ~0,6 s (el remate: si suena actuado o gritado, regenerar). P2 "Linda bolsa." orgulloso y cálido (que se note el contraste). |
| Rulo (sanitario, ~45) | **Achird** (el de ferreteria-gremio) | "Acá dice que Gustavo abre a las diez." · "Gustavo, ¿tenés teflón?" · "Abrías a las diez." · "Avisale a la señora." · "Gustavo. Abierto." · "Y con teflón." · "¿Y la señora?" | casual, tranquilo, nunca culpable. "¿Tenés teflón?" como si nada (la gracia es la bolsa). |
| Susana (clienta, ~60) | **Vindemiatrix** (la de siempre) | "Ese es el horario del padre." | sabida, segura, explica algo obvio. |
| La señora del fijo (~75, NUEVA, solo voz) | **Gacrux** (fallback Sulafat) | "No, m'hijo. Hace años que me piden tornillos." | dulce, paciente, resignada; por el altavoz del celular (highpass 300 Hz + lowpass 3400 Hz). No se modela: no aparece en cuadro. |
| Tito (albañil, ~65) | **Enceladus** (el de siempre) | "Rulo, ¿quién abre tan temprano?" | preocupado sin drama. |
| Narrador del cartel | **Rasalgethi** | "Una página web más tarde." | caricaturesco; toma nueva (no hay una reusable con esta frase); atempo 1,1 si pasa de 2,3 s. |

- 15-gustavo "Te lo separo." se oye como respuesta del chat: limpia, con un "pop" de burbuja; la burbuja en el inserto del
  chat, no sobre la cara de Gustavo (no está en cuadro).
- "WEB" en voz se genera en minúscula ("Comentá web…") para que no lo deletree; en pantalla en mayúsculas en el recuadro
  verde. Si sale "W-E-B" o "ueb" raro, probar "güeb" en el .txt solo para la voz.
- Ojo con el STT: "m'hijo" (puede salir "mijo"), "teflón", "once años", "a las diez" (puede salir "10"). Aceptar si la voz
  está bien.
- Burbujas sin voz: la ficha del buscador, la página, el chat de Rulo, el ticket, los rótulos.

## Personajes (todos ya modelados; ninguno nuevo en 3D)
- **Gustavo** (`assets/tres.js`: chaleco acolchado navy, camisa crema, lápiz de carpintero en la oreja) con **mate y
  termo genéricos** (P3, P4: la bombilla en la boca en el primer plano de "¿Qué señora?", sin que atraviese la cara).
  Q1 con la tablet. Q3 levanta la bolsa navy.
- **Rulo** (`ELENCO.rulo` de ferreteria-gremio: rulos canosos cortos, mameluco navy). P1 arrodillado, pulgar en el caño,
  el celular en la otra mano; P2 toca la pantalla con la nariz; **mojado** en P4 (pelo y hombros más oscuros, una gota
  que cae de la nariz). Q2 de pie en la obra de Tito; Q3 seco, sonriente.
- **Susana** (de ferreteria-gremio) en su casa: balde crema y trapo; le alcanza el trapo en P2.
- **Tito** (gorro de lana navy, campera crema empolvada) en Q2 con el balde debajo de la pileta nueva.
- **La señora:** solo voz y su living (Q4) sin ella en cuadro: el tejido y la taza dicen que vive ahí.

## Escenarios y objetos 3D por escena (cámara continua)
- **Sets:** (1) **el baño de Susana** (NUEVO): azulejos crema `#efeee5` con junta gris, pileta blanca con el mueble
  abierto, el caño cromado roto, piso mojado (charco con brillo, sin reflejos que bandeen), balde crema; (2) **el
  mostrador de Materiales Gustavo** (de ferreteria-gremio/encargo: pared de cajoncitos crema, galpón navy `#1f3254`),
  con el portón y la vereda para P3; (3) **la obra de Tito** (Q2): pared de bloque revocada, pileta nueva recién
  colocada, flexible que gotea, balde (reusar la obra de corralon-camion/cuenta, solo un rincón); (4) **el living de la
  señora** (NUEVO, chico): mesita con carpetita tejida crema, teléfono fijo crema de teclas, taza de té con vapor
  (deterministico, función del tiempo), tejido navy con dos agujas, reloj de pared con agujas en 7:55.
- **El chorro de agua (objeto del dolor, NUEVO):** abanico de agua que sale por los costados del pulgar: cintas/conos
  translúcidos celeste muy pálido con borde blanco marcado (que se lea en la compresión), gotas como esferitas en
  trayectorias parabólicas calculadas desde t (semilla fija), sin partículas que queden flotando. En P2 el chorro
  directo a la cara de Rulo (0,4 s) y gotas que salpican.
- **El celular de Rulo con la ficha (P1, objeto clave):** celular 3D sin logo, inserto ≥ 60 %; en la pantalla el estado
  "Cerrado" en rojo apagado `#c7655b` bien grande.
- **La bolsa de la otra** (rojo apagado lisa, asoman la llave de paso y dos flexibles) y **la bolsa navy "MATERIALES
  GUSTAVO"** (Q3), mismo tamaño y forma para que el callback se lea.
- **P1 · cuadro 0:** plano medio corto del bajo mesada: Rulo (≥ 40 % del alto) con el pulgar en el caño, el abanico de
  agua, el celular en alto; Susana atrás con el balde. "FERRETERÍAS" gigante arriba + chip "Lunes, 7:40.". Push-in a
  Rulo, inserto del celular en "abre a las diez".
- **P2 · la llamada:** primer plano: Rulo toca "Llamar" con la nariz, el celular en altavoz apoyado en la pileta;
  burbuja de la señora con iconito de teléfono; en "tornillos" el pulgar se resbala y el chorro le da en la cara.
- **P3 · Materiales Gustavo, 7:45:** desde la vereda, cortina arriba, cartel ABIERTO crema, luces; Gustavo solo con el
  mate; flotando a un costado, la tarjeta de la ficha "Cerrado" (rojo apagado). Push-in corto.
- **P4 · el mostrador, 8:30:** general: Rulo entra mojado, apoya la bolsa (golpe); contraplano de Gustavo mirando la
  bolsa (tilt de la cámara de arriba abajo siguiendo la mirada); dos planos para "Abrías…" / "Hace once años…";
  primer plano de Rulo en "Avisale a la señora."; pausa y primer plano de Gustavo para "¿Qué señora?". Rótulo rojo
  apagado con guía a la bolsa. Stinger.
- **Q1 · el mostrador, chip "Esa tarde.":** la tablet en su atril (push-in ≥ 60 %): la ficha se corrige; al lado un
  celular de muestra con la página.
- **Q2 · la obra de Tito, chip "Otro lunes, 7:40.":** Tito con el balde, Rulo con el celular; inserto ≥ 60 % que pasa de la
  ficha "Abierto" a la página y al chat (transición: la pantalla se desliza, nunca pantalla lisa).
- **Q3 · el mostrador, chip "7:55.":** el encuadre de P4 al revés: Rulo entra seco, la bolsa navy ya en el mostrador;
  Gustavo la levanta; inserto del ticket; "¿Y la señora?" / "Duerme hasta las diez.".
- **Q4 · el living:** push-in lento al teléfono callado, la taza humea, el reloj; rótulo "Llamadas por tornillos: 0";
  whip (whoosh) a la tablet del mostrador con "Abierto ahora".
- **Cierre:** Gustavo a cámara atrás del mostrador, la tablet con la página a un costado; tarjeta WEB.

## Interfaz recreada (pantallas canvas, Lexend, textos ≥ 36 px)
1. **Ficha vieja (celular de Rulo, P1):** barra "ferretería" con lupa · título "Materiales Gustavo" · "Ferretería y
   corralón" · chip grande "Cerrado · Abre a las 10:00" (rojo apagado) · "Lun a vie 10:00 a 19:00" · "Sitio web: no tiene" en
   gris · botones "Llamar" (con un fijo de 8 cifras parcialmente oculto "2 9·· ····") y
   "Cómo llegar". Foto genérica del frente del local.
2. **Editor de la ficha (tablet, Q1):** "Tu ficha en el buscador" · "Horario" con la línea vieja tachada en rojo apagado
   y la nueva "Lun a vie 7:30 a 18:30 · Sáb 8:00 a 13:00" con ✓ verde · "Teléfono: fijo viejo" tachado → "WhatsApp de
   Materiales Gustavo ✓" · "Sitio web: agregado ✓" · botón "Guardar" → "Guardado ✓".
3. **Ficha nueva (celular de Rulo, Q2 y tablet en Q4):** chip "Abierto · Cierra 18:30" (verde de marca) · botones "Sitio
   web" (resaltado), "WhatsApp", "Cómo llegar".
4. **La página (celular de Rulo, Q2):** cabecera navy "Materiales Gustavo" con "Ferretería y corralón" · chip "Abierto
   ahora" verde · "Lun a vie 7:30 a 18:30 · Sáb 8:00 a 13:00" · rubros en chips crema: "Sanitaria", "Electricidad",
   "Pinturas", "Herramientas", "Materiales" · mini mapa con el pin verde · botón grande "Escribinos por WhatsApp".
   Que se vea liviana y rápida: aparece entera de una (sin ruedita de carga).
5. **Chat (Q2):** cabecera "Materiales Gustavo" · burbuja de Rulo "Gustavo, ¿tenés llave de paso de 3/4, dos flexibles y
   teflón?" · respuesta "Te lo separo. Ya estamos abiertos." con ✓✓.
6. **Ticket (Q3):** "Materiales Gustavo · Rulo" · "Llave de paso 3/4" · "Flexibles ×2" · "Codos ×2" · "Teflón" · total
   "$ 3.990".
- Colores: rojo apagado `#c7655b` SOLO para el problema ("Cerrado", el horario viejo tachado, la bolsa de la otra, el
  rótulo de P4); verde `#5ce611` para lo resuelto (Abierto, ✓, WEB, el pin).
- Burbujas de diálogo como en ferreteria-gremio (crema, borde navy 8 px, sombra dura, Lexend 800 navy ≥ 48 px); la de la
  señora con iconito de teléfono.

## Rótulos (caja navy, texto crema, línea guía)
- P1: "El horario: de hace once años" (guía al chip "Abre a las 10:00") · P3: "Abierto desde las 7:30" (verde) junto a
  la ficha "Cerrado" (contraste) · P4: "En la otra: $ 3.900" / "Acá: un teflón, $ 90" (rojo apagado) · Q1: "El horario de
  verdad, en el buscador y en el mapa" · Q2: "Horario, rubros, mapa y WhatsApp: en el celular" · Q3: "Todo acá: $ 3.990"
  · Q4: "Llamadas por tornillos: 0".

## SFX
Agua a presión y salpicadura (P1, P2, chorro en la cara), gotas en el balde (P1, Q2), tono de llamada de fijo por el
altavoz (P2), tap en celular y tablet, pájaro y calle de mañana (P3), bombilla del mate (P3, P4), bolsa que se apoya
(P4, Q3), puerta/portón (P4, Q3), stinger (fin de P4), pop por burbuja y rótulo, ding de "Guardado" y "Abierto", pop del
chat (Q2), impresora de ticket (Q3), tic tac del reloj y silencio del living (Q4), whoosh en los travellings, música que
baja en las pausas. Reusar `assets/sfx` (pajaro, calle-tramo, vibra, cero, click-soft, pop, notification, whoosh,
stinger, paso-*); agua, gotas, tono de fijo, reloj e impresora si no están: CC0 real (BigSoundBank, Freesound, Kenney)
con crédito en `fuentes.md`, nunca sintetizados.

## partes/*.txt (ver partes/lineas.tsv con voz y tono)
01-rulo "Acá dice que Gustavo abre a las diez." · 02-susana "Ese es el horario del padre." · 03-senora "No, m'hijo. Hace
años que me piden tornillos." · 04-rulo "Gustavo, ¿tenés teflón?" · 05-gustavo "Linda bolsa." · 06-rulo "Abrías a las
diez." · 07-gustavo "Hace once años que abro a las siete y media." · 08-rulo "Avisale a la señora." · 09-gustavo "¿Qué
señora?" · 10-narrador "Una página web más tarde." · 11-gustavo "Chau, horario de papá." · 12-gustavo "Y el teléfono,
el mío." · 13-tito "Rulo, ¿quién abre tan temprano?" · 14-rulo "Gustavo. Abierto." · 15-gustavo "Te lo separo." ·
16-gustavo "Linda bolsa." (toma orgullosa, distinta de 05) · 17-rulo "Y con teflón." · 18-rulo "¿Y la señora?" ·
19-gustavo "Duerme hasta las diez." · 20-gustavo "Comentá web y te mando cómo funciona para tu ferretería."
`partes/procesar.sh`, `medir-tomas.sh` y `reintentar.sh` son los de corralon-camion: reescribir sus listas de tomas
para estas líneas.

## Portada
`portada.json` como la de anotamelo: `grande` "¿A las diez?", `chica` "Lunes, 7:40.", `sello` "FERRETERÍAS", sobre el
cuadro limpio de P1 (Rulo con el pulgar en el caño y el abanico de agua, Susana con el balde, el celular con "Cerrado"
chico). `t` estimado 1,0: afinar con la hoja de cuadros. Alternativa si pega más: `grande` "¿Qué señora?" sobre el
primer plano de Gustavo con el mate y la bolsa roja en el mostrador.

## Paleta y set (para "Hechos")
Baño de Susana con azulejos crema `#efeee5` y el chorro de agua (set nuevo), mostrador de Materiales Gustavo con la pared
de cajoncitos (chapa navy `#1f3254`), rincón de la obra de Tito, living de la señora con el fijo crema (set nuevo);
interfaz recreada de ficha del buscador, página web y chat; fondo navy `#0b1220`; cartel verde. Distinto de
ferreteria-gremio (pizarrón de gremio, vereda), ferreteria-encargo (cajón de encargos), corralon-camion (eucaliptos) y
que-en-paz-descanse (almacén, luto).
