# taller-el-lunes · plan · TALLERES MECÁNICOS, dolor + solución (3D real), ~43,6 s (estimado)

> **Estado (constructor, etapa 2, 08-12):** ~51,8 s (parte 1 0-23,33 · cartel 23,33-25,52 · parte 2 25,52-48,35 · cierre
> 48,35-51,8; parte 2 + cierre 26,3 s = 51 %). Cortes y cambios respecto del plan: sin "Lunes, seis. Viernes, seis." (el
> panel lo dice); sin el plano de Graciela a las 13:00 (Graciela espera en las cubiertas a las 17:00, P3d); el "¡A mí
> también!" de Graciela y el "¡Y a mí!" de Daniel van en el plano de afuera (P1f), al lado de sus autos y no asomados por la
> ventanilla; P4 en tres planos (general vacío con la camilla · Óscar en el banco atiende · primer plano); Q5 igual (general
> lleno · banco · Maxi sentado en la camilla, fuera del auto); la pizarra no aparece en la parte 2; el auto en caballetes y
> el que espera en la vereda solo en Q3/Q5. Ver NOTAS-constructor.md.

**De qué trata.** Lunes 8:00, "Mecánica Óscar". Maxi sube la cortina del portón y en la vereda hay **nueve autos en fila
hasta la esquina**, para un solo elevador. Walter, adelante, con la llave en alto: **"¡Óscar! Me dijiste el lunes."** /
**"Y es lunes, Walter."** / Graciela: **"¡A mí también!"** / Daniel: **"¡Y a mí!"** (y cinco "¡Y a mí!" mudos que se
prenden hacia la esquina). **"Maxi, ¿a cuántos les dije el lunes?"** / **"A todos."** Montaje: 11:00, el de Walter
arriba y la fila igual; 13:00, Daniel, amable: **"Óscar, me voy. Tengo que trabajar."** ("Se fueron sin atender: 2");
17:00, "Pasan al martes: 3". Remate: viernes 10:00, el MISMO taller vacío, el elevador con los brazos abiertos, Maxi
cruzando el cuadro en la camilla sin nada que arreglar ("Viernes: 0 autos"); suena el celular: **"¿Hoy? Uh, imposible.
Estoy tapado."** / pausa / **"Traelo el lunes."** Remate del remate: Maxi le agrega el décimo palito al LUNES de la
pizarra (la semana en blanco): **"Van diez, jefe."** / **"Tranquilo. El lunes es largo."** Cartel **"Una agenda online
más tarde…"**. Parte 2: otra semana, la cortina sube y hay DOS autos (**"¡Óscar! Tengo turno a las ocho."** / **"Y son las
ocho, Walter."** / **"¿Y los otros siete?"** / **"En su día."**); el panel "Turnos de la semana" parejo, 6/6 todos los
días (**"Lunes, seis. Viernes, seis."** / **"El lunes ya no es largo."**); el miércoles llama alguien y a Óscar se le
escapa: **"Traelo el lu… Te mando el link y elegís."**: Daniel, en su trabajo, ve el lunes y el martes "Completo" y toma el
último lugar del jueves 10:30 (**"Jueves diez y media. Ahí puedo."**); el miércoles 19:00 le llega solo el recordatorio y
toca "Confirmo"; viernes 10:00, el taller lleno, el mismo audio **"¿Hoy? Uh, imposible. Estoy tapado."** y Maxi sale
rodando en la camilla de abajo de un auto: **"Esta vez es verdad."** Cierre: Óscar a cámara, **"Comentá LUNES y te mando
cómo funciona para tu taller."**

- **Producto: agenda online de turnos por franja con cupo.** El taller define sus franjas (8:00, 10:30, 14:00) y cuántos
  autos entran en cada una (2); el cliente abre un link que el taller le manda por WhatsApp y elige día y hora entre lo
  que tiene lugar (lo completo aparece en gris y no se elige); el turno queda con matrícula y trabajo; el día antes le
  llega solo un recordatorio con "Confirmo" / "Cambiar día"; panel "Turnos de la semana" con la ocupación de cada día.
  Se ve en la parte 2, se nombra en el cartel ("Una agenda online"), en la línea chica final y en `descripcion.txt`.
  **No se promete:** que calcule sola cuánto dura cada trabajo, seña, lista de espera, que nadie falte, ni que converse
  con el cliente. **No es agente de IA:** nadie lo llama así.
- **Palabra del cierre: LUNES** (la de la reserva). No cerró ningún reel (la única aparición de "Comentá LUNES" en
  "Hechos" es la reserva de este). TURNOS ya se usó dos veces y CUPO una (`gym-cupo`). Es corta: entra grande en la tarjeta.
- **Estructura (estimada):** parte 1 18,6 s + cartel 2,2 s + parte 2 19,6 s + cierre 3,2 s = **~43,6 s**; parte 2 +
  cierre 22,8 s (52 %). **Si la parte 1 se alarga:** primero "¡A mí también!" queda en burbuja muda (Graciela solo
  asoma) (−0,9 s); después el chip de 17:00 y "Pasan al martes: 3" se pegan al de 13:00 (−0,8 s). **Si la parte 2 se
  alarga:** sale "Lunes, seis. Viernes, seis." (el panel lo dice) y queda solo "El lunes ya no es largo."; después Q4
  baja a 2,0 s. **Nunca tocar:** la pausa antes de "Traelo el lunes." (mín. 0,6 s, con la música abajo), el aire después
  (mín. 0,4 s), el corte en "Traelo el lu…" (que se oiga la "lu" y la frenada), ni la pausa antes de "Esta vez es
  verdad." (0,4 s).
- **Ninguna escena fija de más de 3 s:** cada beat tiene un corte, un inserto o un movimiento (columna cámara).
- **Nadie queda mal parado:** Óscar es el dueño que dice lo que todos dicen ("traelo el lunes" es cómodo y suena a
  servicio; "estoy tapado" es la mentira piadosa de cualquier dueño que no quiere parecer sin trabajo), con sarcasmo
  seco y sin maltratar a nadie: "Y es lunes, Walter." tiene razón en lo literal. Walter y Graciela vienen de buena fe,
  porque se lo dijeron; Daniel se va amable ("Tengo que trabajar"), sin quejarse, y en la parte 2 vuelve y elige su
  hora. Maxi es el que ve todo y lo dice con una línea. El chiste es contra el "traelo el lunes", no contra el que lo dice.
- **Sin datos de afuera** (ver `fuentes.md`). Todos los números son del caso.
- **Proyecto 3D:** copiar el proyecto de **`reels/taller-filtro`** (gen.mjs, armar.mjs, assets/tres.js,
  assets/personajes.js, prev.mjs, snap.sh, hojas.sh, medir.py, medir-sfx.py, paso10.sh, index.html, hyperframes.json,
  package.json, assets/vendor, assets/sfx, assets/bgm) como base: el set de "Mecánica Óscar" (portón a la vereda,
  elevador de dos columnas, banco, cubiertas, tablet del atril, reloj de pared, silla), Óscar, Maxi y Walter. Traer de
  **`reels/taller-esta-pronto/assets/tres.js`** la **camilla con rueditas** (`CAMILLA`, `ponerCamilla`, l. ~392-420 y
  ~1090-1240) y la **pizarra de turnos** (`PIZ`, `dibujarPizarra`, l. ~182 y ~307-325, en Caveat navy), y de su
  `personajes.js` a **Daniel** (`ELENCO.daniel`, l. ~166) y su celular. Sacar de la escena la estantería de cajas, el
  balde, el filtro, el casco, la moto y el tacho de taller-filtro (que no asomen).

## Voces (Gemini TTS; tomas por archivo en `partes/`, como taller-filtro y taller-esta-pronto)
Óscar **Charon** · Walter **Umbriel** · Maxi **Puck** · Graciela **Gacrux** · Daniel **Schedar** (las de la serie) ·
cartel: reusar `reels/estetica-turnos/assets/voice/narrador.wav` ("Una agenda online más tarde.", Rasalgethi, 2,09 s).
Generar con `reintentar.sh` / `medir-tomas.sh` / `procesar.sh` de `reels/taller-filtro/partes/` (3 tomas por línea, la
mejor por oído y por "oyó:"). Tonos con el mismo encabezado de `taller-filtro/partes/lineas.tsv` (uruguayo de
Montevideo, voz de persona común, no de locutor).
- 01 walter "¡Óscar! Me dijiste el lunes." (desde la vereda, contento y de buena fe, la llave en alto; un poco alto, de lejos)
- 02 oscar "Y es lunes, Walter." (seco, tranquilo, con el mate; tiene razón en lo literal; sin ironía contra Walter)
- 03 graciela "¡A mí también!" (desde la ventanilla del segundo auto, simpática, levantando la mano)
- 04 daniel "¡Y a mí!" (bajándose del auto, de buena fe, enseguida después de 03)
- 05 oscar "Maxi, ¿a cuántos les dije el lunes?" (bajito, de costado, sin perder la calma, a-CUÁN-tos)
- 06 maxi "A todos." (dato, plano, sin drama; mínima pausa antes)
- 07 daniel "Óscar, me voy. Tengo que trabajar." (amable, sin enojo, mirando el reloj; se disculpa él)
- 08 oscar "¿Hoy? Uh, imposible. Estoy tapado." (por teléfono, convincente, como quien de verdad no da abasto; "uh"
  breve; se reusa IGUAL en Q5: tono que sirva para la mentira y para la verdad)
- 09 oscar "Traelo el lunes." (primer plano, después de la pausa, plano y automático, TRA-e-lo; remate: sin énfasis cómico)
- 10 maxi "Van diez, jefe." (dato, sin reproche, con el fibrón en la mano)
- 11 oscar "Tranquilo. El lunes es largo." (cebando mate, en paz consigo mismo; "largo" estirado apenas)
- 12 walter "¡Óscar! Tengo turno a las ocho." (contento, la misma energía de 01)
- 13 oscar "Y son las ocho, Walter." (la misma música de 02, con media sonrisa)
- 14 maxi "¿Y los otros siete?" (mirando la vereda vacía, curioso, no preocupado)
- 15 oscar "En su día." (liviano, mínimo)
- 16 maxi "Lunes, seis. Viernes, seis." (leyendo la tablet, con una pausa entre los dos)
- 17 oscar "El lunes ya no es largo." (satisfecho, callback de 11)
- 18 oscar "Traelo el lu… Te mando el link y elegís." (por teléfono: arranca por costumbre, se frena en "lu" y cambia;
  si la frenada no sale natural, armarla con dos tomas: "Traelo el lu" cortado + "Te mando el link y elegís.")
- 19 daniel "Jueves diez y media. Ahí puedo." (en su trabajo, mirando el celular, conforme)
- 20 maxi "Esta vez es verdad." (saliendo de abajo del auto en la camilla, con media sonrisa)
- 21 oscar "Comentá LUNES y te mando cómo funciona para tu taller." (a cámara, de dueño a dueño, cálido; co-men-TÁ; "LUNES"
  un poco marcado)
Ojo de oído: "traelo" con tres sílabas (TRA-e-lo, que no salga "trailo"); "lunes" claro en 01, 05, 09 y 21.
Filtro de teléfono (pasaaltos 300 Hz, pasabajos 3,4 kHz) solo si se oye a alguien del otro lado: acá el que llama no
habla, así que 08 y 18 van sin filtro (habla Óscar en cuadro). 19 (Daniel en cuadro, pantalla partida) sin filtro.
Palabras que se oyen: ~107 (+ 5 del cartel).

## Personajes (ELENCO de la serie, sin cambios de cara ni ropa)
- **Óscar = `ELENCO.oscar`.** P1 en primer plano con el mate, de espaldas al elevador vacío, mirando la fila; P2 se da
  vuelta hacia Maxi; P4 en el banco con el celular, mirando alrededor el taller vacío mientras miente; primer plano seco
  en "Traelo el lunes."; P5 ceba un mate (el mate y el termo de la serie, genéricos). Parte 2: media sonrisa; Q3 y Q5 con
  el celular; cierre apoyado en la columna del elevador.
- **Maxi = `ELENCO.maxi`.** P1 sube la cortina (mano en la cadena o empujando desde abajo: que la mano no atraviese la
  lama); P4 acostado en la camilla cruzando el taller vacío (de un lado al otro, despacio) y frena para mirar a Óscar;
  P5 con el fibrón en la pizarra; Q2 con la tablet; Q5 sale rodando de abajo del sedán con una llave y una mancha de grasa
  en la mejilla (que no tape el ojo).
- **Walter = `ELENCO.walter`.** En la puerta con la llave en alto (P1 y Q1), contento. Nunca enojado.
- **Graciela = `ELENCO.clienta`.** Asoma por la ventanilla del segundo auto en P1 y saluda; P3 sentada en la pila de
  cubiertas mirando el reloj; Q1 en el segundo auto de la vereda, tranquila. Que la cabeza no atraviese el marco de la
  ventanilla.
- **Daniel = `ELENCO.daniel`** (de taller-esta-pronto). P1 se baja de su auto (tercero de la fila); P3 con la llave,
  amable, se va; Q3 en su trabajo (fondo simple de oficina o mostrador navy, un plano medio) con el celular en la mano.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-4,2 | Desde adentro del taller, bajo, mirando al portón: Óscar de espaldas en primer plano a la izquierda (mate), la cortina sube (ya por la mitad en el cuadro 0, se ven las ruedas de la fila) y descubre la vereda; push-in hacia Walter; paneo corto por la fila hasta la esquina mientras se prenden los "¡Y a mí!". | Set de taller-filtro con el elevador VACÍO (brazos abiertos). **NUEVOS:** cortina metálica enrollable (lamas navy claro con borde crema, sube según t, el rollo arriba), la fila de 9 autos en la vereda (variantes de `crearAuto`: hatch blanco de Walter SBC 4127, uno crema, sedán navy claro, utilitario, etc.; los del fondo se achican hasta la esquina), vereda y cordón. | "TALLERES MECÁNICOS" 130 px, chip "Lunes, 8:00.". Burbujas con voz de Walter, Óscar, Graciela, Daniel; 5 burbujas mudas "¡Y a mí!" (≥ 48 px) que se prenden de adelante hacia la esquina. Rótulo con guía (1,3 s): "Autos en la puerta: 9 · elevadores: 1". |
| **P2** 4,2-7,2 | Contraplano: Óscar de frente (la fila desenfocada detrás por el portón), gira la cabeza hacia Maxi; corte a Maxi en plano medio con la mano todavía en la cortina. | Lo mismo. | Burbujas. |
| **P3** 7,2-10,8 | Montaje de 3 tomas: (a) chip "11:00.", general con el auto de Walter ARRIBA del elevador y la fila igual en el portón; (b) chip "13:00.", el reloj de pared (push-in) y Graciela en las cubiertas; (c) Daniel con la llave, plano medio, y su auto que sale por el portón seguido de otro. | Reloj de pared (de taller-filtro), pila de cubiertas, autos que salen de la fila. | Chips "11:00." → "13:00." → "17:00.". Rótulos rojo apagado con guía, uno por vez: "Se fueron sin atender: 2" (a los autos que se van) · "Pasan al martes: 3" (a la fila). Burbuja de Daniel. |
| **P4** 10,8-15,2 | El MISMO encuadre general de P1 pero vacío y con luz de viernes (más fría): el elevador con los brazos abiertos, el portón a la vereda sin autos; Maxi cruza el cuadro en la camilla, despacio; corte a Óscar en el banco con el celular, mirando alrededor; tras la pausa, primer plano seco de Óscar. | La camilla con rueditas de taller-esta-pronto; celular de Óscar (de la serie). | Chip "Viernes, 10:00.". Rótulo rojo apagado con guía al elevador (1,3 s): "Viernes: 0 autos". Burbujas; nada más en cuadro durante "Traelo el lunes.". |
| **P5** 15,2-18,6 | Plano de la pizarra de turnos (≥ 60 % del cuadro): LUNES lleno de palitos, MAR a VIE en blanco; la mano de Maxi con el fibrón hace el décimo palito; corte a Óscar cebando mate, plano medio. | Pizarra de taller-esta-pronto redibujada: columnas LUN · MAR · MIÉ · JUE · VIE en Caveat navy, 9 palitos (grupos de 5 tachados) en LUN que pasan a 10; fibrón. | Contador con guía a la pizarra: "Lunes que viene: 9 → 10" (rojo apagado). Burbujas. Stinger. |
| **Cartel** 18,6-20,8 | - | - | Time card verde con manchas y burbujas: "Una agenda online" / "más tarde…". Copiar el de taller-filtro (o el de estetica-turnos, que ya tiene este texto). |
| **Q1** 20,8-25,8 | El encuadre del cuadro 0 (callback visible): la cortina sube y en la vereda hay DOS autos (Walter adelante, Graciela atrás); Maxi se asoma por el portón y la cámara mira con él la vereda vacía hasta la esquina. | La cortina; 2 autos en la vereda. | Chip "Lunes, 8:00.". Rótulo verde con guía (1,3 s): "Turno 8:00 · 2 de 2 ✓". Burbujas. |
| **Q2** 25,8-29,4 | Zambullida a la tablet en las manos de Maxi (≥ 70 %); corte corto a Óscar con media sonrisa. | Tablet de mano de la serie. | **Panel "Turnos de la semana"** (canvas): franjas 8:00 · 10:30 · 14:00 · "Cupo: 2 autos por franja" · cinco columnas que se llenan en verde, parejas: Lun 6/6 · Mar 6/6 · Mié 6/6 · Jue 5/6 · Vie 6/6. Rótulo: "Vos decidís cuántos entran por franja". Burbujas. |
| **Q3** 29,4-34,0 | Óscar en el banco con el celular, el taller trabajando detrás (auto arriba, otro esperando); en "lu…" se frena (cabeza que vuelve atrás); pantalla partida: arriba Óscar, abajo Daniel en su trabajo con el celular ≥ 60 %; push-in al celular. | Celular de Daniel (de taller-esta-pronto). Fondo simple del trabajo de Daniel (mostrador u oficina navy, sin marca). | Chip "Miércoles, 17:00.". **Link de turnos** (canvas): "Mecánica Óscar · Elegí tu turno" · Lunes "Completo" (gris) · Martes "Completo" (gris) · Jueves · 8:00 "Completo" (gris) · 10:30 "1 lugar" (verde) · el dedo toca 10:30 → "Turno reservado ✓ · Jueves 10:30 · SAF 2290 · Frenos". Rótulo: "Elige día y hora libre desde un link". Burbujas. |
| **Q4** 34,0-36,6 | El celular de Daniel a pantalla llena, en su mano; el dedo toca "Confirmo". | Celular. | Chip "Miércoles, 19:00.". **Recordatorio** (canvas, burbuja de chat genérica de marca): "Mecánica Óscar · Mañana jueves 10:30 te esperamos (SAF 2290)" · [Confirmo] [Cambiar día] → "Confirmado ✓". Rótulo: "Recordatorio automático el día antes". |
| **Q5** 36,6-40,4 | El MISMO encuadre general de P4, ahora lleno y con luz cálida: el sedán arriba del elevador, dos autos con turno adentro; Óscar atiende (mismo audio de P4); Maxi sale rodando en la camilla de abajo del sedán; el MISMO primer plano de "Traelo el lunes." para la sonrisa de Óscar. | Sedán SCD 7315 arriba del elevador; camilla; tablet en el atril donde estaba la pizarra (o la pizarra borrada). | Chip "Viernes, 10:00.". Rótulo verde con guía: "Viernes: 6 de 6 ✓". Burbujas; "Esta vez es verdad." en el lugar y tamaño de "Traelo el lunes.". |
| **Cierre** 40,4-43,6 | Óscar a cámara, plano medio, apoyado en la columna del elevador con el sedán arriba. | Lo mismo. | Tarjeta "Comentá" / "LUNES" (recuadro verde) / "y te mando cómo funciona para tu taller" desde "Comentá" · línea chica "Turnos online con cupo y recordatorio para tu taller · scalerics.com" (scalerics.com en verde). |

## Objetos nuevos (específicos, que no se confundan con otra cosa)
- **Cortina metálica enrollable del portón:** lamas horizontales navy claro (`#16243d`-ish) con canto crema, guías
  laterales navy, el rollo cilíndrico arriba y la manija abajo. Sube según t (la altura de la lama inferior), sin pasar
  por adentro del rollo. Es el "telón" del chiste: tiene que leerse como cortina de taller, no como persiana de casa
  (lamas anchas, ~12 cm, y el rollo grueso).
- **La fila de 9 autos:** variantes de `crearAuto` en colores de la paleta (blanco, crema, navy claro, gris claro;
  ninguno rojo), hatch, sedán y un utilitario, con matrícula genérica; en fila sobre la vereda, los últimos más lejos
  hasta la esquina (la esquina insinuada con el cordón que dobla). El de Walter (SBC 4127) adelante, Graciela en el
  segundo, Daniel (SAF 2290) en el tercero.
- **Pizarra de turnos:** la de taller-esta-pronto, con columnas LUN a VIE; en LUN, palitos de a cinco (con el tachado);
  en Q5 ya no está (o está borrada) y la tablet ocupa su lugar en el atril.
- **Camilla con rueditas:** la de taller-esta-pronto, con las rueditas que giran según el desplazamiento.
- **Fondo del trabajo de Daniel** (solo Q3): un plano medio simple, mostrador o escritorio navy con una lámpara crema; sin
  marca ni cartel.
- Se reutiliza sin tocar: taller, elevador (vacío en P1-P2 y P4; con auto en P3, Q3, Q5 y cierre), banco, cubiertas,
  reloj, tablets, celulares, `crearGlobo`, `crearRotulo`, `crearGuia`, `crearTarjeta`, luces, cartel.

## Interfaz: reglas y números coherentes
- Pantallas canvas en Lexend, textos ≥ 36 px en el cuadro final; matrículas en mono. Rojo apagado `#c7655b` SOLO para el
  problema ("Se fueron sin atender: 2", "Pasan al martes: 3", "Viernes: 0 autos", "Lunes que viene: 9 → 10"); gris para
  "Completo" (no es un problema: es el cupo funcionando); verde `#5ce611` para lo resuelto (✓, "1 lugar", "Turno
  reservado", "Confirmado", "6 de 6", LUNES). Cada rótulo ≥ 1,2 s, uno por vez, sin pisar burbujas ni caras.
- Números (todos del caso, ver `fuentes.md`): 9 autos · 1 elevador · 2 se fueron · 3 al martes · viernes 0 · lunes que
  viene 10 · parte 2: franjas 8:00, 10:30, 14:00 · cupo 2 por franja · 6 por día · Lun 6/6 · Mar 6/6 · Mié 6/6 · Jue 5/6
  (→ 6/6 con Daniel) · Vie 6/6 · lunes 8:00 2 de 2 · "los otros siete" = 9 − 2.
- Matrículas: SBC 4127 (Walter), SAF 2290 (Daniel), SCD 7315 (el sedán del viernes). Formato uruguayo genérico, sin escudo.

## SFX (de `reels/taller-filtro/assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- Ambiente: `calle-tramo` bajo en todo el taller (más fuerte con la cortina arriba y la fila); en P4 casi nada (el
  taller vacío suena vacío: solo las rueditas de la camilla).
- P1: la cortina metálica que sube (real CC0, BigSoundBank o Freesound: "rolling shutter"; anotar en `fuentes.md`), `pop`
  por burbuja y por cada "¡Y a mí!" mudo (subiendo de tono hacia la esquina), `bocina` corta lejana opcional.
- P3: `whoosh-short` por toma, `k-tick-1` del reloj, arranque de auto que se va (`auto-pasa` o uno CC0 del repo).
- P4: rueditas de la camilla (la de taller-esta-pronto), timbre del celular (de la serie), la música baja 0,5 s antes de
  "Traelo el lunes."; nada encima del remate.
- P5: fibrón en la pizarra (`papel` o un trazo real CC0), `stinger`.
- Cartel: `whoosh` + `pop` por palabra.
- Q1: la cortina (el mismo sonido), `cero` en "2 de 2 ✓". Q2: `k-tick-1` por columna que se llena, `cero` al final.
  Q3: timbre del celular, `click-soft` en 10:30, `cero` en "Turno reservado ✓". Q4: `notification` al llegar el
  recordatorio, `click-soft` + `cero` en "Confirmado ✓". Q5: timbre, rueditas de la camilla, `cero` en "6 de 6 ✓".
  Cierre: `pop` (tarjeta).
- Música: `bgm/pizzicato` como la serie, cortada seca en el stinger; `pizzicato-lleno` en la parte 2.

## Paleta y set (para "Hechos")
El set de la serie con la **cortina del portón** como telón y la **vereda con la fila de autos** como fondo dominante en
la parte 1; viernes con luz fría y el taller vacío; parte 2 con luz cálida y el taller trabajando. Fondo navy oscuro
`#0b1220` del taller (taller-filtro fue claro/crema: no repetir la misma combinación). Anotar en "Hechos": "taller navy
con cortina metálica y la fila de nueve autos en la vereda, pizarra de turnos con palitos, camilla con rueditas;
interfaz recreada (link de turnos con franjas y cupo, recordatorio con Confirmo, panel Turnos de la semana); cartel
verde".

## Portada (propuesta)
Cuadro de **P1** con fondo limpio (sin título, chips, burbujas ni rótulos), cámara propia (CAM_PORTADA): la cortina ya
arriba, la fila de nueve autos hasta la esquina llenando la mitad de arriba, Walter en la puerta con la llave en alto y
Graciela asomada por la ventanilla. `chica` "Lunes, 8:00." · `grande` "¿Todos el lunes?" · `sello` "TALLERES".
Alternativa de `grande`: "¡Y a mí!".

## Riesgos para el constructor
- La cortina: que suba limpia (las lamas no atraviesan el rollo ni el marco), que en el cuadro 0 ya esté por la mitad
  con las ruedas de la fila a la vista (nunca el cuadro 0 con el portón cerrado y la escena vacía).
- La fila de autos tiene que leerse como "nueve" en un celular: que los primeros 3-4 se vean enteros y el resto se cuente
  por los techos; si no se leen, el rótulo "9" manda y las burbujas mudas ayudan a contar.
- Graciela asomada por la ventanilla y Daniel bajando: que las cabezas no atraviesen techo ni marco.
- Maxi en la camilla: acostado boca arriba, que no atraviese la camilla ni el piso; en Q5 sale de abajo del sedán sin
  atravesar el auto ni la columna.
- "Traelo el lunes." y "Esta vez es verdad." en el mismo encuadre y la misma burbuja (que se lea la vuelta).
- Continuidad: elevador vacío P1-P2 y P4; auto de Walter arriba en P3; sedán arriba en Q3 (otro auto), Q5 y cierre;
  pizarra con palitos solo en la parte 1; la fila de 9 solo en P1-P3, 2 autos en Q1.
- Las cifras tienen que ser idénticas en rótulos, pantallas y `descripcion.txt`.
