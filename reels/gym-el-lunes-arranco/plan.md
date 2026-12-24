# gym-el-lunes-arranco · plan · GIMNASIOS, dolor + solución (3D real), ~51,7 s estimados

**De qué trata.** Leandro le dice a Mauro todos los lunes que el lunes arranca. Las ganas le agarran un jueves a las 23:40: lee
"Inscripciones: de 9 a 12", ve que son menos veinte y sale corriendo. A la mañana Mauro le ofrece anotarlo y ya se le pasó. Parte 2: el mismo
jueves elige "Este lunes", paga y queda atado a su propia elección.

- **Producto:** sitio web con inscripción online. Qué hace y qué no se promete: `fuentes.md`.
- **Estructura:** parte 1 22,8 s + cartel 2,4 s + parte 2 23,4 s + cierre 3,1 s. Parte 2 + cierre = 26,5 s (**51 %**).
- **Palabras:** 66 distintas (contando el cartel y el cierre), más unas 12 de audios repetidos.
- **Si la parte 1 se alarga:** 1) P2 baja a dos cortes (contador hasta × 3); 2) P3b baja a 1,5 s; 3) sale la primera frase de la 05
  ("Decía hasta las doce." se entiende sola). **Si se alarga la parte 2:** 1) sale el plan trimestral; 2) sale el rótulo de Q4. Tope: 52 s.
- **No se tocan:** el cartel "de 9 a 12" legible en P1, P3b y P4; la pausa de 0,7 s antes de "No. Ya se me pasó."; el dedo que duda entre
  "El otro lunes" y "Este lunes"; los tres audios de P1 idénticos en Q3.
- **Nadie queda mal:** ver el final de `ganchos.md`. En ninguna toma se mira ni se comenta el cuerpo de Leandro.

**Resuelto: la palabra es ARRANCO.** Antes: LUNES ya fue la palabra de `taller-el-lunes` (08-12). No molesta para contestar, porque el comentario
queda en cada reel, pero si se quiere una sin usar, **ARRANCO** no aparece en ningún guion y también sale de la historia. Decidir antes de grabar la 15.

**Base 3D: copia de `reels/gym-clase-suspendida`**, no de gym-pausa: ya tiene la fachada con puerta de vidrio y el cartel CERRADO, el living con
sillón, el dormitorio de Mauro con despertador y la sala de spinning. De ahí también el Mauro de gimnasio y en pijama.
Leandro: `ELENCO.leandro` de `parrilla-la-cuenta/assets/personajes.js`. Bizcochos: `crearBizcocho` de `anotamelo/assets/personajes.js`.

## Voces (Gemini TTS; para `partes/lineas.tsv`)
| id | quién | voz | texto | dónde | tono |
|---|---|---|---|---|---|
| 01-leandro | Leandro | Puck | Mauro, el lunes arranco. | P1, Q3 y, sin "Mauro,", P4c (mismo audio) | convencido, contento |
| 02-mauro | Mauro | Sadaltager | Hoy es lunes. | P1 y Q3 (mismo audio) | amable, sin ironía |
| 03-leandro | Leandro | Puck | El otro. | P1 y Q3 (mismo audio) | al toque, sin una duda |
| 04-leandro | Leandro | Puck | ¿De nueve a doce? ¡Llego! | P3 | lee; mira la hora; eufórico |
| 05-leandro | Leandro | Puck | Anoche vine. Decía hasta las doce. | P4 | contándolo, sin reproche |
| 06-mauro | Mauro | Sadaltager | Del mediodía. ¿Te anoto? | P4 | bajito; después, con ganas de anotarlo |
| 07-leandro | Leandro | Puck | No. Ya se me pasó. | P4 (remate) | tranquilo, como quien tuvo fiebre |
| 08-mauro | Mauro | Sadaltager | El otro. | P4c (remate del remate) | seco, resignado |
| nar | Narrador | Rasalgethi | Una página web más tarde. | cartel | reusar `ferreteria-google/assets/voice/narrador.wav` |
| 09-leandro | Leandro | Puck | Este lunes. Y pago. | Q1 | decidido, orgulloso |
| 10-leandro | Leandro | Puck | Uy. Este lunes. | Q1 | cae en la cuenta, bajito |
| 11-mauro | Mauro | Sadaltager | ¿Leandro? ¿Pagó? | Q2 | recién despierto, no lo puede creer |
| 12-mauro | Mauro | Sadaltager | Este. Lo elegiste vos. | Q3 | cariñoso, disfrutándolo |
| 13-leandro | Leandro | Puck | Mauro… el lunes vuelvo. | Q4 | sin aire, feliz |
| 14-mauro | Mauro | Sadaltager | El miércoles. | Q4 (remate final) | seco, igual que la 08 |
| 15-mauro | Mauro | Sadaltager | Comentá ARRANCO y te mando cómo funciona para tu gimnasio. | cierre | a cámara, cálido |

15 tomas nuevas. Cierre de tono de siempre: "Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural.".
- La 01 necesita un corte limpio después de "Mauro," para P4c. Las 03 y 08 son la misma frase con dos voces: que se note la diferencia de ánimo.

## Plano por plano
Burbujas ≥ 44 px; chips ≥ 44 px; rótulos ≥ 46 px; textos de celular ≥ 44 px y el dato clave ≥ 80 px, medidos en el cuadro final.

| beat (s) | encuadre y acción | pantalla y capa plana |
|---|---|---|
| **P1** 0-5,0 | Vereda, plano a dos de cuerpo entero a medio cuerpo: Leandro a la izquierda, a media vuelta, como quien pasa; Mauro en la puerta a la derecha; el cartel entre las dos cabezas. Push-in corto hasta "Hoy es lunes."; contraplano de Leandro en "El otro." | "GIMNASIOS" ≥ 130 px hasta 1,5 s. Chip "Lunes, 19:00." |
| **P2** 5,0-6,8 | El encuadre exacto del cuadro 0, tres cortes de 0,6 s. Solo cambian el bizcocho y la cara de Mauro | Chips "El otro lunes." / "El otro." / "El otro.". Contador "«El lunes arranco»" × 2, × 3, × 4 (número ≥ 150 px) |
| **P3** 6,8-10,8 | Sillón de frente, luz de lámpara: Leandro se endereza de golpe (0,3 s). Inserto del celular 1,4 s. Vuelta: sale de cuadro por la izquierda | Chip "Jueves, 23:40.". Etiqueta con guía "Las ganas.". Celular: "Inscripciones: en el local, de 9 a 12" (≥ 80 px) · "Sitio web: no tiene" · hora 23:40 grande |
| **P3b** 10,8-12,8 | Vereda de noche, casi de espaldas y chico frente a la puerta oscura; push-in lento al cartel. Gira la cabeza a la muñeca y de vuelta al cartel. La cámara no lo apura | Chip "23:55.". CERRADO y "de 9 a 12" legibles |
| **P4** 12,8-18,8 | Misma puerta, de mañana. Plano a dos; medio de Mauro en "Del mediodía."; **primer plano de Leandro, quieto 0,7 s, música cortada**, en "No. Ya se me pasó." | Chip "Viernes, 9:00." |
| **P4b** 18,8-21,0 | Celular de Mauro a pantalla completa, sin mano | Tres consultas y sus respuestas de las 9:00. Rótulos rojo apagado, de a uno (1,1 s cada uno): "9 preguntaron de noche · se anotaron 2" / "7 × $ 1.900 = $ 13.300 por mes" |
| **P4c** 21,0-22,8 | Mauro en primer término en la puerta, Leandro alejándose al fondo con el índice en alto. Mauro a cámara en "El otro." | - |
| **Cartel** 22,8-25,2 | - | Time card verde: "Una página web" / "más tarde…" |
| **Q1** 25,2-34,8 | **Mismo encuadre de P3** (1,2 s). Celular a pantalla llena, sin mano, un pulso verde marca los toques (6,2 s: portada 1,2 · plan 1,3 · día 1,9 · pago 0,8 · listo 1,0). Vuelta al sillón, push-in a la cara en "Uy." (2,2 s) | "Las ganas." otra vez. Las pantallas del guion; [Este lunes] y [El otro lunes] apilados y enormes. "Listo, Leandro." ≥ 80 px. Rótulo verde "Elige el día, paga y queda reservado" |
| **Q2** 34,8-38,8 | Dormitorio a oscuras, Mauro dormido, la mesita en primer término: se prende el celular (1,4 s). Corte a Mauro sentado, luz de mañana. Inserto 1,2 s | Despertador 23:43 y después 6:10. Aviso en tarjeta con guía al celular. "Inscripciones de noche: 6" · "Pagas: $ 11.400 ✓" (≥ 90 px) |
| **Q3** 38,8-45,2 | **Los encuadres exactos de P1**, con los tres audios. Pausa. Medio de Mauro. Inserto de la etiqueta (0,8 s). Leandro entra | Chip "Lunes, 19:00.". Cartel de la puerta: "ANOTATE · a cualquier hora". Tarjeta con guía al celular: "Este lunes, 19:00 ✓" |
| **Q4** 45,2-48,6 | Sala de spinning, 3/4 de frente a Leandro en la bici 5, los demás detrás; contraplano de Mauro en su bici de la tarima en "El miércoles." | Chip "19:50.". Rótulo "Leandro · clase 1 ✓" / "próxima: miércoles 19:00" |
| **Cierre** 48,6-51,7 | Mauro a cámara, medialuna mordida en la mano, las bicis atrás; push-in suave | Tarjeta "Comentá" / "ARRANCO" (recuadro verde) / "y te mando cómo funciona para tu gimnasio" · último 1,5 s: "Se anotan y pagan desde el celular, a cualquier hora" / "scalerics.com" |

**Prueba sin sonido:** "Lunes" + "Hoy es lunes." / "El otro." → el contador → 23:40 y "de 9 a 12" → solo frente a la puerta cerrada → "Ya se me
pasó." → $ 13.300; después el dedo que duda → "Pago ✓" → "Este. Lo elegiste vos." → la etiqueta arrancada → en la bici.

## Objetos 3D
- **Reusar:** fachada, puerta, CERRADO, farol, living, dormitorio, despertador, sala con 14 bicis, celulares, Mauro (gimnasio y pijama), socios.
- **Sacar de la base:** lluvia, charcos, anillos y vidrios con gotas; el piloto, el paraguas y el bidón de Graciela; el almohadón lila pasa a verde apagado.
- **Nuevo (poco):**
  - **Leandro en dos versiones:** `leandroGym` (remera crema con franja verde, pantalón deportivo navy, vincha verde, championes blancos; sin campera, sin marca)
    para vereda, sillón y bici; el original con campera solo en P4. Transpirado en Q4: mejillas y unas gotas.
  - **La etiqueta de la ropa:** rectángulo crema con hilo, colgada del cuello de la remera, grande. Se ve en P1, P2, P3, P3b, Q1 y Q3; no está en Q4.
  - **El cartel de la puerta:** lámina crema con letras navy, dos texturas ("INSCRIPCIONES / de 9 a 12" y "ANOTATE / a cualquier hora"). Va en el
    vidrio, a la altura de las cabezas y entre las dos, sin que lo tape el CERRADO (ese solo aparece en P3b).
  - **Luz de la calle en tres estados:** tarde (P1, P2, Q3), noche con el farol prendido (P3b), mañana (P4). La base solo trae mañana de lluvia.
  - **Despertador en 23:43:** el dibujo existe con la hora fija en 6:10; hay que redibujarlo.
- **Manos:** el bizcocho va fijo a la mano de Leandro, y mordido a la de Mauro en el cierre. El tirón de la etiqueta es un inserto cerrado de una
  mano que se mueve con la etiqueta ya pegada a los dedos. El mate de P4, fijo.
- **Continuidad:** bizcocho de P1 y Q3, medialuna; montaje: cañoncito, de grasa, medialuna. Leandro entra con ella en Q3; en Q4 está mordida sobre la
  tarima, al lado de Mauro, y en el cierre la tiene él. Bici 5 igual en la página y en la sala.

## Fondo y paleta
Fachada navy claro `#16243d` con cartel crema; living crema; dormitorio en penumbra; sala de spinning navy con franja crema. Verde `#5ce611` para las
ganas, la página y los tildes; rojo apagado solo en los dos rótulos de P4b. Recurso principal: el celular a pantalla llena de Q1.

## Sonido
Todo existe en `gym-clase-suspendida/assets/sfx` y `assets/bgm`; no hay que buscar ninguno.
| acción | SFX |
|---|---|
| Vereda de tarde y de mañana | `calle-tramo.wav`, `pajaro.wav` (mañana) |
| Cortes del montaje / contador | `whoosh-short.mp3` / `pop.mp3` |
| Leandro se endereza / sale corriendo | `k-cloth_1.wav` / `paso-0..4.wav` rápidos |
| Vereda de noche | `grillos.wav`, música casi muda |
| Pausa de "Ya se me pasó." | música cortada seca |
| Rótulos de plata | `glitch-1.mp3` |
| Mauro a cámara y corte al cartel | `stinger.wav`, `pizzicato.wav` |
| Toques en la página / pago | `click-soft.mp3` / `cero.mp3` |
| Mauro dormido / se prende el celular | `bsb-ronquido.wav` bajo / `vibra.wav` |
| Etiqueta arrancada | `rasgado.wav` |
| Puerta de Q3 | `puerta-abre.wav` |
| Clase | `spinning.mp3`, `fs-bici-fija.mp3` |
| Mordisco del cierre | `mordisco.wav`, antes de la voz |

## Riesgos para construcción
- Si el cartel "de 9 a 12" no se lee en P1 y en P3b, "Decía hasta las doce." llega sin aviso.
- La hora 23:40 y "de 9 a 12" tienen que verse juntas en el inserto de P3: el chiste es esa cuenta.
- El dedo que duda en Q1 dura 0,6 s como mínimo; más rápido, parece un error.
- Q3 tiene que ser idéntico a P1 salvo el cartel de la puerta.

## Portada
Cuadro limpio de P1 (~3,9 s, `fondo_limpio`, sin gancho, burbujas ni logo): Leandro con el índice en alto, la medialuna y la etiqueta colgando;
Mauro en la puerta mirándolo; los dos en la mitad de arriba.
`chica` "Lunes, 19:00." · `grande` "¿El otro lunes?" · `sello` "GIMNASIOS" · acento y sello `#5ce611` · fondo `#0b1220` · velo "11,18,32".
Copiar el `portada.json` de `gym-pausa`. El cartel de la fachada queda cortado arriba: la base ya trae una tapa para `VER=portada`.
