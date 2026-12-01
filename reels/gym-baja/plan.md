# gym-baja · plan · GIMNASIOS, dolor + solución (3D real), ~43 s

**De qué trata.** Lunes de junio, 18:50, en la recepción de "Estudio Mauro" (el estudio de spinning de `gym-cupo`). Mauro,
con la toalla al cuello, va a dar la clase de las 19. Nacho, socio de esa clase, está apoyado en el mostrador, de camisa
de oficina: **"Mauro, vengo a darme de baja."** / **"¿Baja? ¿Vos? ¡Si venís siempre!"** / **"No vengo desde marzo."**
Montaje mudo: marzo, abril, mayo, junio; el locker 12 cerrado con su candado mientras los de al lado se abren y se
cierran, y cada mes "Cuota · Pagada ✓ · débito automático" (3 cuotas pagas, 0 clases). **"¿Y seguiste pagando?"** / pausa
/ **"Iba a arrancar el lunes."** Mauro lo anota en la planilla BAJAS · JUNIO: es el sexto del mes (6 × $ 1.900 =
$ 11.400 menos por mes) y de ninguno supo que faltaba. Remate del remate: Nacho abre el locker 12 para llevarse la
mochila y levanta con dos dedos una banana negra: **"Mirá. La banana no faltó nunca."** Cartel **"Un aviso a tiempo más
tarde…"**. Parte 2, desde marzo: a los 10 días sin venir, al celular de Mauro le llega "Nacho · 10 días sin venir" con el
mensaje listo ("Nacho, te extrañamos en la de las 19. ¿Te guardo la bici el martes?"); un toque y sale. Nacho, en el
sillón: **"Iba a arrancar el lunes."** (el mismo audio) / **"Dale. El martes."** Martes 19:00: pasa el celular por el QR
de la entrada, "Asistencia registrada ✓", y en el locker 12 cambia la banana negra por una amarilla. Junio: el panel
"Dejaron de venir" (6 avisados, volvieron 5, 1 baja). Y el cuadro 0 otra vez, con los mismos audios: **"Mauro, vengo a
darme de baja."** / **"¿Baja? ¿Vos? ¡Si venís siempre!"** (ahora la ficha dice 9 clases en junio) / **"De la tarde. Me
paso a la de las siete."** Cierre: Mauro a cámara: **"Comentá SOCIOS y te mando cómo funciona para tu gimnasio."**

- **Producto: CRM de socios + automatización.** (1) La **asistencia queda registrada sola**: el socio pasa el celular por
  el QR de la entrada, o queda tomada desde la reserva de la clase (el sistema de `gym-cupo`; acá se muestra el QR y la
  reserva solo se nombra en `descripcion.txt`). (2) Cuando un socio lleva **10 días sin venir**, el sistema **le avisa al
  dueño** con el **mensaje listo para mandar por WhatsApp con un toque** (lo manda Mauro, con su nombre: no sale solo).
  (3) Panel **"Dejaron de venir"** con a quién se le avisó y **quién volvió**. **No es agente de IA:** no se lo llama así
  en ningún lado; tampoco "bot". Se nombra en el cartel ("Un aviso a tiempo más tarde…"), en la línea chica final
  ("Socios con asistencia y avisos · scalerics.com") y en `descripcion.txt`. El cartel nunca dice "Scalerics".
  - Nota para el coordinador: la ficha de Q5 muestra "Spinning 19:00 → Spinning 7:00 ✓" (el cambio de horario). Es
    utilería del chiste, no una función que se venda: no lleva rótulo ni va en la descripción. Si se prefiere no
    mostrarlo, la tablet queda en la ficha "Junio: 9 clases · Última clase: hoy ✓" y el chiste vive en la burbuja.
- **Sin marcas:** bicis, lockers, candado, mochila y botella genéricos; chat genérico (burbujas crema/navy, sin el verde
  ni el logo de WhatsApp: la palabra "WhatsApp" solo en texto); "débito automático" sin banco ni tarjeta; QR genérico (un
  patrón inventado con el isotipo cuadrado verde al centro, que no resuelve a nada); celulares y tablet sin logo.
  "Estudio Mauro" es inventado.
- **Sin datos de afuera: no hace falta `fuentes.md`.** Todos los números son del caso y cierran entre sí: cuota $ 1.900
  (la de `gym-cupo`); Nacho vino por última vez el 4 de marzo; cuotas pagas sin venir: abril, mayo y junio (3); bajas de
  junio: 6 (Nati, Pablo, Caro, Vicky, Tincho y Nacho) × $ 1.900 = $ 11.400 menos por mes; en la parte 2, los mismos 6
  avisados, volvieron 5 (5 × $ 1.900 = $ 9.500 por mes que siguen entrando) y 1 baja (Pablo, se mudó); Nacho en junio: 9
  clases. El guion no dice nada de cuántos socios "se dan de baja en los gimnasios": es el estudio de Mauro.
- **Estructura (estimada):** parte 1 **16,8 s** + cartel **2,3 s** + parte 2 **20,6 s** + cierre **3,4 s** = **43,1 s**.
  Solución + cierre = 24,0 s (**56 %**). 13 parlamentos, 76 palabras habladas; 10 tomas nuevas (61 palabras) y 3 audios
  repetidos. **Ojo con el largo:** si las tomas lo llevan a más de 45 s, recortar en este orden: el montaje P2 (2,6 → 2,0
  s: tres chips en vez de cuatro), el panel Q4 (3,0 → 2,5 s), Q1 (3,4 → 3,0 s) y, si hace falta, sacar "No vengo desde
  marzo." como voz y dejarlo solo en burbuja; nunca la pausa antes de "Iba a arrancar el lunes." (mínimo 0,6 s), ni la
  banana, ni Q5.
- **Proyecto 3D:** copia de `reels/gym-cupo` (mismo estudio, elenco, `gen.mjs` con T1/T2, `medir.py`, `prev.mjs`,
  `partes/procesar.sh`), con la recepción y los lockers como set 3D nuevo.
- **Nadie queda mal parado.** Mauro es buen profe y conoce a Nacho por el nombre; cree que viene siempre porque la cuota
  entra todos los meses y no tiene dónde ver quién faltó (da clase, no cuenta cabezas). Nacho no es vago ni se va
  enojado: pagó tres meses porque de verdad pensaba volver, se ríe de sí mismo (la banana) y en la parte 2 vuelve y
  termina yendo a las 7 de la mañana. Pablo, el único que se da de baja en la parte 2, se mudó. El chiste es contra el
  "arranco el lunes" y contra la cuota que se paga sola, no contra nadie.

## Voces (Gemini; sin Orus)
| quién | voz | líneas | tono |
|---|---|---|---|
| Mauro (dueño y profe, ~38) | **Sadaltager** (el de `gym-cupo`) | "¿Baja? ¿Vos? ¡Si venís siempre!" · "¿Y seguiste pagando?" · "Comentá SOCIOS y te mando cómo funciona para tu gimnasio." | canchero y cálido. "¿Baja? ¿Vos?" incrédulo y riéndose (cree que es un chiste), tres golpes rápidos; tiene que servir igual en Q5, donde es cierto: si suena a enojo o a susto, regenerar. "¿Y seguiste pagando?" bajito, curioso de verdad, sin reto. Cierre de colega a colega. |
| Nacho (socio, ~34, oficinista; NUEVO) | **Achird** (voz de secundarios: Fabián, Javi; nuevo para un personaje con nombre en gimnasios; fallback Sadachbia) | "Mauro, vengo a darme de baja." · "No vengo desde marzo." · "Iba a arrancar el lunes." · "Mirá. La banana no faltó nunca." · "Dale. El martes." · "De la tarde. Me paso a la de las siete." | simpático, con algo de vergüenza, cero drama. "Vengo a darme de baja" liviano (en Q5 es una broma: tiene que poder leerse de las dos maneras). "Iba a arrancar el lunes." PLANO y seco, después de 0,6 s de pausa, con la música baja: es el remate; si suena a chiste contado o a lamento, regenerar. La banana, riéndose de sí mismo. "Me paso a la de las siete." orgulloso. |
| Narrador del cartel | **Rasalgethi** | "Un aviso a tiempo más tarde." | caricaturesco; toma nueva; atempo 1,1 si pasa de 2,4 s; fallback "Un sistema más tarde." de `reels/ya-lo-cargo/assets/voice/narrador.wav` (y el cartel pasa a "Un sistema" / "más tarde…"). |

- **Callbacks con el MISMO audio:** `01-nacho` (P1 y Q5), `02-mauro` (P1 y Q5), `05-nacho` (P3 y Q2). Por eso cada uno va
  en su archivo, y `05` se graba neutro (sirve en el mostrador y en el sillón).
- "SOCIOS" en voz se dice normal; en pantalla en mayúsculas en el recuadro verde. "Las siete" se dice así; en la tablet
  "7:00". "La de las 19" solo está escrito (mensaje), no se dice.
- Sin voz (solo texto en pantalla): los chips, las notificaciones de la cuota, la planilla, el aviso y el mensaje de
  Mauro, la respuesta escrita de Nacho, "Asistencia registrada ✓", el panel, la ficha, los rótulos.
- Graciela, Majo y Sole no hablan (relleno reconocible en la recepción y en la clase).

## Personajes
- **Mauro** (`ELENCO.mauro` de `reels/gym-cupo/assets/personajes.js`, tal cual: remera navy3 con franja verde, barba
  candado, vincha con micrófono verde `auriculares` + `auricularFino`). En todo el reel con la **toalla crema al cuello**
  (la de la parte 2 de gym-cupo) y en P1 una botella verde apagado en la mano. P1 `sonrisa` que pasa a `incredula` en "No
  vengo desde marzo."; P3 cejas arriba, curioso; pausa `resignado` quieto mientras escribe; P4 mira la banana y la
  planilla (`fastidio` suave, sin manos a la cabeza). Q1 tranquilo con el mate (`crearMate`); Q5 `sorpresa` → alivio y
  risa; cierre `sonrisa` de colega. Que no cierre los ojos al hablar.
- **Nacho (NUEVO, sumar `ELENCO.nacho` con el estilo de Mauro/Majo, `mejillasBajas: true`):** ~34, piel clara, pelo
  castaño `texturado` con volumen (no casquete), sin barba, cejas normales, algo de `panza` (1.0), `alto` 1.0. **Dos
  vestuarios:** de oficina (camisa celeste apagada `0x2c4268` clara o crema con cuello, arremangada, pantalón navy,
  zapatos navy; P1, P3, P4, y en el sillón de Q2 con la camisa abierta un botón) y de gimnasio (remera crema de manga
  corta, short o pantalón navy, zapatillas crema, toalla al hombro; Q3 y Q5). Expresiones: P1 vergüenza simpática; P3
  encogida de hombros honesta; P4 asco divertido (`incredula` + sonrisa); Q2 medio dormido → `esperanza`; Q5 pícaro, y
  muerde la banana.
- **Relleno sin voz:** Graciela (`ELENCO.clienta`, versión gimnasio de gym-cupo, con su toalla), Majo y Sole
  (`ELENCO.majo`, `ELENCO.sole`) pasan por atrás hacia la sala en P1 y Q5 y son las manos que abren los lockers vecinos
  en P2 (solo brazos y bolsos, sin caras). Nada de alumnos nuevos.

## Qué se reusa de gym-cupo y qué es nuevo
- **Se reusa (de `reels/gym-cupo/assets/tres.js`):** `entorno`, `ponerLuz`, la paleta y la franja diagonal crema de la
  pared; el reloj digital verde (`dibujarReloj`, `ponerReloj`: 18:50, 19:00); las bicis (`crearBici`, `ponerBici`,
  `enLaBici`) solo como fondo por la puerta de vidrio en Q3; burbujas y rótulos (`crearGlobo`, `crearGloboV`, `verGlobo`,
  `ponerGlobo`, `hablar`, `crearRotulo`, `crearGuia`, `ponerGuia`, `crearAnillo`); pantallas (`crearTarjeta`,
  `redibujar`, `textoSel`, `renglones`, `crearCelInserto`, `crearFondoInserto("living" | "recepcion")`, `pintar`,
  `dibujarInterfaz`, `cabeceraApp`, `dibujarMensajeApp` para el aviso con botón, `dibujarBloqueo` y `crearNoti` para las
  notificaciones de la cuota, `burbujaChat` para el mensaje que le llega a Nacho, `dibujarPanelMes` como base del panel,
  `dibujarTablet`); cámara y poses (`catmull`, `ponerCam`, `planoEn`, `manoA`, `enMano`, `aCuerpo`, `poseMauro` como
  base); la mochila verde apagado y la botella (objetos de las bicis 13 y 4), la toalla; el sofá y la lámpara del living
  de Majo, con otro almohadón (navy claro) y un control remoto, como living de Nacho. De `personajes.js`: `ELENCO.mauro`,
  `majo`, `sole`, `clienta`, `CARA`, `BRAZOS`, `crearMate`.
- **Nuevo:** la **recepción como set 3D completo** (en gym-cupo era solo un fondo plano de inserto); la **pared de
  lockers**; el **candado**; la **banana** (negra y amarilla); la **tabla con broche y la planilla de bajas**; el
  **soporte con el QR**; el **tacho**; `ELENCO.nacho`; las pantallas de este reel (aviso de 10 días, panel "Dejaron de
  venir", ficha del socio, asistencia registrada).

## Escenarios y objetos 3D por plano
- **Set principal nuevo: la recepción de "Estudio Mauro"** (P1, P3, P4, Q1, Q3, Q5, cierre). Pared navy oscuro `#0b1220`
  con la franja diagonal crema de la sala (que se lea que es el mismo lugar) y el cartel "ESTUDIO MAURO" en Lexend 900;
  **mostrador** crema con frente navy3 y la tablet en su atril; a la derecha, la puerta de vidrio esmerilado crema con
  manija verde (detrás, la sala con las bicis); piso de goma grafito `#3a3f4a`; reloj digital verde. Fondos lisos, sin
  degradés ni brillos.
- **La pared de lockers (protagonista de P2 y P4):** 3 filas × 5 columnas de puertas navy3 con marco navy2, rejilla de
  ventilación de 3 ranuras y **número crema grande en chapa** (Lexend 800: 6 a 20; que el "12" se lea a 1080 px, ≥ 60 px
  en el plano general). El **12** a la altura del pecho, con un **candado** de arco plateado y cuerpo verde apagado
  `#365f28` (el único con candado: los demás tienen manija). Las puertas vecinas (11 y 13, 7 y 17) se abren y cierran
  con bisagra en P2 (determinístico, función del tiempo).
- **P1/Q5 · el mostrador:** plano medio de los dos, mostrador abajo, lockers al fondo con el 12 visible entre ambos. En
  P1 Nacho de camisa y sin nada en las manos; en Q5 de remera, transpirado, toalla al hombro y la **mochila** colgada.
- **P2 · montaje:** plano fijo y frontal de los lockers llenando el ancho (el 12 al centro); chips de mes; abajo, un
  celular inclinado (≥ 40 % del ancho) con la notificación de la cuota que cambia de mes.
- **Pausa · la tabla con broche:** tabla navy con broche metálico y hoja crema "BAJAS · JUNIO" (canvas, Lexend ≥ 44 px),
  cinco nombres en birome navy y la mano de Mauro escribiendo "Nacho" con una birome verde; inserto ≥ 60 % del cuadro.
- **P4 · el locker 12 abierto:** push-in hasta que la puerta abierta y el hueco llenen el cuadro: adentro, la **mochila
  verde apagado** con el cierre abierto, la **toalla crema hecha un bollo** y, arriba de todo, la **banana negra**
  (cáscara casi negra `#2a2220` con vetas marrón apagado, forma de banana inconfundible, con su cabito; un poco hundida).
  Nacho la levanta con dos dedos, el brazo estirado. Sin moscas ni líneas de olor (sobrio).
- **Q1 · Mauro en el mostrador** con el mate; inserto de su celular (funda navy) ≥ 60 %.
- **Q2 · el living de Nacho** (set chico de gym-cupo con cambios): sofá navy2, almohadón navy claro, lámpara de pie,
  pared crema lisa, control remoto en el apoyabrazos; él hundido en el sofá y después incorporado. Inserto del celular.
- **Q3 · la entrada:** en la punta del mostrador, el **soporte del QR** (acrílico en L, cartel crema "PASÁ TU CELULAR" en
  Lexend 800 navy y el QR navy con el cuadrado verde al centro); Nacho acerca el celular; después el locker 12: la
  banana negra al **tacho** navy con pedal (clonc) y una **banana amarilla** en el estante. Por la puerta, las bicis.
- **Q4 · la tablet en el atril** (≥ 70 %, el mostrador y el QR alrededor).
- **Cierre:** Mauro a cámara, lockers atrás con el 12 abierto, vacío y limpio (sin candado); tarjeta SOCIOS.

## Interfaz recreada (pantallas canvas, Lexend, textos ≥ 36 px en el cuadro final)
1. **Notificación de la cuota (celular, P2):** "Estudio Mauro" · "Cuota de abril · $ 1.900" · "Pagada ✓ · débito
   automático" (cambia a mayo y a junio). El ✓ acá va en crema, no en verde: es parte del problema.
2. **Aviso de 10 días (celular de Mauro, Q1):** cabecera "Dejaron de venir" · tarjeta "Nacho · 10 días sin venir" ·
   "Última clase: 4 de marzo · Spinning 19:00" · caja del mensaje listo: "Nacho, te extrañamos en la de las 19. ¿Te guardo
   la bici el martes?" · botón verde "Enviar por WhatsApp" → al toque, "Enviado ✓".
3. **Chat de Nacho (celular, Q2):** cabecera "Mauro · Estudio Mauro" · burbuja entrante con el mismo mensaje, entero ·
   burbuja saliente que se escribe: "Dale. El martes." · tilde doble.
4. **Asistencia (celular de Nacho sobre el QR, Q3):** "Asistencia registrada ✓" · "Nacho · Spinning 19:00" · "Martes".
5. **Panel "Dejaron de venir" (tablet, Q4):** título "Dejaron de venir" · filas: "Nacho · avisado · Volvió ✓" · "Nati ·
   avisada · Volvió ✓" · "Caro · avisada · Volvió ✓" · "Vicky · avisada · Volvió ✓" · "Tincho · avisado · Volvió ✓" ·
   "Pablo · avisado · Baja · se mudó" (gris) · contadores abajo: "Avisados: 6" · "Volvieron: 5" (verde, sube 0 → 5) ·
   "Bajas: 1" · "$ 9.500 por mes que siguen entrando".
6. **Ficha del socio (tablet, Q5):** "Nacho" · "Junio: 9 clases" · "Última clase: hoy ✓" · barra de asistencia de 4
   semanas en verde · después del remate: "Spinning 19:00 → Spinning 7:00 ✓".
- Colores: rojo apagado `#c7655b` SOLO para el problema ("3 cuotas pagas · 0 clases", "6 bajas × $ 1.900 = $ 11.400 menos
  por mes", "Avisos de que faltaban: 0", el título BAJAS de la planilla); verde `#5ce611` para lo resuelto (✓, "Enviar",
  "Volvió", "Volvieron: 5", "Asistencia registrada", SOCIOS).
- Burbujas de diálogo como en gym-cupo (crema, borde navy 8 px, sombra dura, Lexend 800 navy ≥ 48 px). Los dos audios
  repetidos de Q5 llevan sus burbujas en el mismo lugar y tamaño que en P1; "De la tarde. Me paso a la de las siete." en
  el lugar de "No vengo desde marzo.".

## Rótulos (caja navy, texto crema, línea guía)
- P2: "3 cuotas pagas · 0 clases" (rojo apagado, guía al locker 12).
- Pausa: "6 bajas × $ 1.900 = $ 11.400 menos por mes" (guía a la planilla) y "Avisos de que faltaban: 0".
- Q1: "A los 10 días sin venir, te avisa" · Q2: "Con el mensaje listo: lo mandás con un toque" · Q3: "La asistencia
  queda registrada sola" · Q4: "Quién dejó de venir y quién volvió".
- Chips: "Lunes, 18:50." (P1 y Q5) · "Marzo." "Abril." "Mayo." "Junio." (P2) · "Marzo." (Q1) · "Martes, 19:00." (Q3) ·
  "Junio." (Q4).

## SFX (reales de `assets/sfx`; si falta alguno, CC0 anotado)
Ambiente de gimnasio suave y música de spinning apagada detrás de la puerta (P1), pop por burbuja y por rótulo, puerta
metálica de locker y clic de candado por chip (P2), notificación de pago (P2), birome sobre papel (pausa), la música que
baja antes de "Iba a arrancar el lunes.", candado que abre y chirrido corto de la puerta del 12 (P4), stinger (P4),
whoosh al cartel, vibración del celular (Q1), tap del botón y "fiu" de enviado (Q1), notificación (Q2), teclado corto
(Q2), bip del QR y ding de "Asistencia registrada" (Q3), clonc del tacho (Q3), tic por cada "Volvió ✓" del panel (Q4),
mordisco (Q5), pop de la tarjeta de cierre. Techo -31 LUFS por efecto y voz ≥ 6 LU sobre el resto.

## Portada (punto 7 de "ANTES QUE TODO")
`portada.json` (provisorio, copiado de la forma de `anotamelo`/`gym-cupo`): `chica` **"Lunes, 18:50."** · `grande`
**"¿Baja? ¿Vos?"** (lo que dice el dueño, 2 palabras entre signos) · `sello` **"GIMNASIOS"** · fondo navy `#0b1220`,
`velo` "11,18,32", acento y sello `#5ce611`. **Fondo limpio:** P1 a ~3,4 s, sin gancho, burbujas, chip ni logo: Mauro
sorprendido (toalla al cuello, ojos abiertos) y Nacho apoyado en el mostrador, los dos en la mitad de arriba, con la
pared de lockers y el 12 con candado detrás. Alternativa: P4 (~15 s), Nacho con la banana negra frente al locker 12
abierto. Ajustar `t` y `fondo_limpio` con el render.

## Paleta y set (para "Hechos")
Recepción de Estudio Mauro de tarde-noche (pared navy oscuro con la franja diagonal crema, mostrador crema, **pared de
lockers navy3 numerados**, piso de goma grafito), living de Nacho crema; interfaz recreada (aviso de 10 días con mensaje
listo, chat, QR de asistencia, panel "Dejaron de venir", ficha del socio); cartel verde. Distinto de gym-cupo (la sala de
spinning con las 14 bicis) aunque es el mismo estudio.
