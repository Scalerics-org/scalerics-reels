# vete-cohetes · plan · VETERINARIAS, dolor + solución (3D real), ~50,8 s

- **Producto:** avisos automáticos por WhatsApp a partir de la ficha, con turno para reservar y panel. No es agente de IA.
- **Estructura:** parte 1 22,2 + cartel 2,1 + parte 2 23,1 + cierre 3,4 = **50,8 s**; solución + cierre 26,5 s (**52 %**).
  Tiempos estimados: mandan las tomas. ~54 palabras nuevas + 12 reusadas + 6 del cartel. Tope 53 s.
- **Si se alarga:** P3 baja a 3,0 s; Q4 a 2,4 s; Q2 a 3,0 s. **No tocar:** la pausa antes de "¡Vine antes!" (0,5 s), la de
  antes de "Simón." (0,7 s), la de antes de "Gracias." (0,6 s) ni el inserto "Ficha nueva · WALTER" (≥ 1,2 s).
- **Fechas:** nunca año, día de la semana, "este 31" ni "mañana". Funciona igual el 23-12 que en enero.
- **Nadie queda mal parado:** Walter viene de buena fe y agradece; Inés es seca con la situación y no echa a nadie; Bruno
  tenía el dato, le faltaba quién avisara. **Ningún perro sufre:** Simón tranquilísimo, los demás quietos en brazos. Los
  nerviosos son los dueños.

## Base técnica
Copiar `reels/vete-guarderia` (tiene la recepción, la puerta de vidrio, Walter, Simón, Gerardo, Coco, Mora, fuegos) **sin
pisar estos cinco archivos** (guion, plan, ganchos, fuentes, descripcion). Esta carpeta trae solo los textos: no copié
`molde/` porque los vete ya no usan su `armar.mjs`. El consultorio de Q3 sale de `reels/vete-control/assets/tres.js`.
**Sacar:** caniles, pizarritas, gorro de Navidad, bolsa de ración, camita, foto de la playa, aullidos, la fila de fuegos.
La abertura del fondo a la guardería se tapa con pared navy, azulejo verde y el **fichero**: no puede parecer guardería.

## Voces (Gemini TTS)
| id | quién | voz | texto | tono | dónde |
|---|---|---|---|---|---|
| 01-walter | Walter | Umbriel | Doctora, por los cohetes. | agitado, recién llegado | P1 y **Q5 (mismo audio)** |
| 02-ines | Inés | Sulafat | ¿Los de hoy? | seca, ya sabe la respuesta | P1 |
| 03-walter | Walter | Umbriel | Los de las doce. | natural, como si ayudara | P1 |
| 04-ines | Inés | Sulafat | Esto se prepara antes. | paciente, de profesional | P1 |
| 05-walter | Walter | Umbriel | ¡Vine antes! | orgulloso, sin ironía | P1 y **Q3 (mismo audio)** |
| 06-bruno | Bruno | Schedar | El año pasado vino a las seis. | plano, leyendo | P2 |
| 07-ines | Inés | Sulafat | Vas mejorando. | seca, casi un elogio | P2 |
| 08-ines | Inés | Sulafat | Walter. ¿Quién les tiene miedo? | tranquila; aire entre las dos frases | P4 y **Q5 (mismo audio)** |
| 09-walter | Walter | Umbriel | Simón. | bajito, tapado por el perro | P4 y **Q5 (mismo audio)** |
| 10-narrador | cartel | Rasalgethi | Un aviso a tiempo más tarde. | REUSAR gym-baja, no generar | cartel |
| 11-bruno | Bruno | Schedar | ¿Ahora? Estamos en noviembre. | extrañado | Q1 |
| 12-ines | Inés | Sulafat | Por eso. | corta, sin levantar la vista | Q1 |
| 13-ines | Inés | Sulafat | Ahora sí. | con media sonrisa | Q3 |
| 14-walter | Walter | Umbriel | Gracias. | simple, con cariño | Q5 |
| 15-ines | Inés | Sulafat | Te abro ficha. | seca, resolviendo | Q5 |
| 16-ines | Inés | Sulafat | Comentá COHETES y te mando cómo funciona para tu veterinaria. | a cámara | cierre |

**15 tomas a generar.** Cada una se mide una sola vez (`medidas.tsv`). Cortas a vigilar: "Simón.", "Por eso.", "Gracias."

## Plano por plano
| beat | cámara | 3D | capa plana (textos exactos) |
|---|---|---|---|
| **P1** 0-6,8 | General desde atrás del mostrador hacia la puerta, push-in lento a Walter. 2,2 s contraplano de Inés; 4,4 s primer plano de los dos; en la pausa Walter gira la cabeza al reloj (inserto 0,5 s) y vuelve: "¡Vine antes!". | Walter y Simón llenan la mitad izquierda; Bruno en la puerta con la mano en el cartel ABIERTO; Inés con la cartera al hombro. Reloj grande de pared (`crearReloj`) en 17:50. Afuera, luz de tarde: en Uruguay a esa hora es de día. | "VETERINARIAS" ≥ 130 px y chip "31 de diciembre, 17:50." desde el cuadro 0. Burbujas ≥ 60 px. |
| **P2** 6,8-11,8 | Bruno saca la ficha (0,8 s); inserto ≥ 65 % (2,0 s) con la birome escribiendo la tercera línea; Inés levanta la vista: "Vas mejorando."; Walter, halagado. | Fichero metálico navy con cajón, ficha de cartón crema, birome. | Ficha a mano (Caveat ≥ 60 px): "SIMÓN · de Walter" · "Miedo a los cohetes" (dos subrayados) · "31/12 · 18:20 · cohetes" · "31/12 · 18:00 · cohetes" · "31/12 · 17:50 · cohetes". |
| **P3** 11,8-15,6 | Tres golpes al ritmo de la campanita: Gerardo con Coco; Graciela con Mora; la fila por el vidrio. Bruno suelta el cartel (queda ABIERTO). Último 1,8 s fijo para leer la plata. | Los 3 dueños ya hechos + 2 o 3 siluetas de espaldas en la vereda. | Burbujas mudas "¡Los cohetes!". Contador rojo apagado "Por los cohetes, hoy: 1 → 4 → 9" (54 px). Después, solo el rótulo: "23 fichas dicen «cohetes»" / "Consultas a tiempo: 0" / "23 × $ 1.500 = $ 34.500 que no entraron" (≥ 48 px, 1,8 s). |
| **P4** 15,6-22,2 | Plano medio de Walter y Simón. Cohete: destello verde/crema breve en el vidrio. Corte a Simón en primer plano, bostezando (1,0 s). Inés se asoma por el mostrador; la cámara baja con su mirada hasta Walter escondido (pausa). Queda fijo en "Simón." y el perro mira a cámara. | Walter en cuclillas ATRÁS de Simón, brazos por delante del pecho del perro, asoman pelo y un ojo. La correa cuelga. | Burbuja "Simón." chica, con la cola hacia atrás del lomo. |
| **Cartel** 22,2-24,3 | - | - | Time card verde: "Un aviso" / "a tiempo" / "más tarde…". |
| **Q1** 24,3-29,3 | Recepción de día; la tablet suena sola y Bruno, con el mate, la mira. Push-in a pantalla (2,4 s); vuelve a los dos: "Por eso.". | Tablet en atril. | Chip "16 de noviembre.". Panel: "Miedo a los cohetes · 23 pacientes" (60 px) · "Simón · aviso enviado ✓" · "Coco · aviso enviado ✓" · "Mora · aviso enviado ✓" · "Lola · aviso enviado ✓" (46 px) · "Sale solo, todos los años" (40 px). Rótulo verde "La ficha avisa sola, semanas antes". |
| **Q2** 29,3-32,9 | Inserto del celular ≥ 65 %, push-in; toque a los 2,2 s. Sin set nuevo: fondo liso navy claro. | Celular de Walter. | "Veterinaria Inés" · "Hola, Walter. En la ficha de Simón figura miedo a los cohetes. Se prepara con tiempo. ¿Te reservo una consulta con la Dra. Inés?" (46 px) · [24/11 · 10:00] [Otro día] · "Reservado ✓ · Simón · 24/11 · 10:00". Rótulo verde "Reserva con un toque". Chat genérico, sin logo ni colores de app. |
| **Q3** 32,9-36,9 | Walter entra al consultorio con el celular en alto (1,6 s); plano de dos con Inés y la mano en el lomo de Simón (2,4 s). | Consultorio de vete-control. Simón sentado en el piso (es grande: no va a la mesa). Tablet en la mesada. | Chip "24 de noviembre, 10:00.". Tablet: "Simón · Consulta hecha ✓" (48 px). |
| **Q4** 36,9-39,9 | La tablet a pantalla; las barras suben de a una (0,3 s). | - | Chip "Diciembre.". "Consultas por cohetes" · "23/11: 6" · "30/11: 6" · "7/12: 5" · "14/12: 4" · "Reservaron: 21 de 23" · "Para llamar: 2" · "21 × $ 1.500 = $ 31.500 ✓" (≥ 44 px). Rótulo verde "Repartidas, no todas juntas". |
| **Q5** 39,9-47,4 | EL MISMO encuadre y push-in del cuadro 0, recepción vacía (0,9 s); entra Walter; Inés y Bruno congelados; saca el pan dulce: "Gracias.". Cohete: el pan dulce solo en el mostrador (0,5 s); mismo encuadre de P4; Inés toca la tablet: "Te abro ficha."; inserto (1,4 s); atrás, Bruno da vuelta el cartel. | Pan dulce alto en papel crema con moño verde. Cartel CERRADO. | Chip "31 de diciembre, 17:50.". Contador verde "Por los cohetes, hoy: 9 → 0". Inserto: "Ficha nueva" · "WALTER" (90 px) · "Miedo a los cohetes ✓" · "Próximo aviso: noviembre". |
| **Cierre** 47,4-50,8 | Inés a cámara, plano medio; Simón al lado del mostrador. | Recepción. | "Comentá" / "COHETES" (recuadro verde) / "y te mando cómo funciona para tu veterinaria" · último segundo: "Avisos automáticos desde la ficha" / "de cada paciente · scalerics.com". |

## Paleta y fondo
Pared navy claro `#16243d`, azulejo verde `#365f28`, mostrador crema `#efeee5`, acento `#5ce611`, fondo `#0b1220`. Rojo
apagado `#c7655b` solo en el contador y la plata de la parte 1. Un rótulo por vez, nunca sobre una cara. Nada de emojis.

## SFX (techo -31 LUFS; voz ≥ 6 LU arriba)
- P1 `campanita`, `pop`, `k-tick-1` del reloj en la pausa. P2 cajón (`bsb-cajon-abre`), `papel`, `birome`. P3 `campanita` ×3,
  `k-tick-2` por número. P4 la música se corta seca 0,3 s antes; **cohete** único; `bsb-suspiro` o silencio en el bostezo;
  `stinger` al final. Cartel `whoosh` + `pop`.
- Q1 `ding`, tildes `k-tick-1`. Q2 `notification`, `click-soft`, `ding`. Q3 `puerta-abre`. Q4 `k-tick-2`, `ding`. Q5
  `campanita`, `bsb-papel`, el mismo **cohete**, `click-soft`, `k-switch-3` en el cartel. Música `bgm/pizzicato.wav`.
- El cohete va contenido: que no asuste al que mira con auriculares ni a su perro.

## Portada
Cuadro limpio de P4: Simón enorme y sereno, Walter asomando atrás, llenando la mitad de arriba. `chica` "31 de diciembre,
17:50." · `grande` "¡Vine antes!" · `sello` "VETERINARIAS" · navy `#0b1220`, velo "11,18,32", acento y sello `#5ce611`.
Alternativa: `grande` "¿Los de hoy?". Que se distinga de la de `vete-guarderia` (también Walter y Simón, "24 de
diciembre."): acá primer plano del perro, sin caniles, sin bolsa.

## Riesgos
- **Walter atrás de Simón** es el remate y la portada: probar ese cuadro primero. Que no lo atraviese y que se lo reconozca
  (pelo castaño, un ojo, la campera). Si la cuclilla no da, arrodillado y más bajo que el lomo.
- **El bostezo** tiene que leerse como calma, no como gruñido: boca lenta, ojos entrecerrados, cola quieta.
- **La ficha** solo hace reír si se leen las tres horas: inserto grande, y la tercera línea escribiéndose.
- **El cartel de la puerta:** ABIERTO en P1-P4, CERRADO recién al final de Q5. Ojo con el texto espejado visto desde adentro.
- **Continuidad:** en Q5 Walter no lleva nada a la vista al entrar; el pan dulce sale de atrás de la espalda.
