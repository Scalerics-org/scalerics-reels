# parrilla-fin-de-ano · plan · RESTAURANTES Y PARRILLAS, dolor + solución (3D real), ~44 s

**De qué trata.** Lunes 7 de diciembre, 11:00, la parrilla de Raúl de día. Leandro, el que organiza la cena de la
empresa: **"Raúl, la cena de fin de año. Somos treinta. Después te confirmo."** / **"¿Y la seña?"** / **"¡Raúl! ¡Somos
de confianza!"**. Raúl escribe "SÁB 19 · FIN DE AÑO · 30" en la pizarra. Montaje: les dice que no a dos grupos (8 y 6),
llega el cajón con el asado para 30 (15 kg), Fabián arma la mesa larga con 30 cubiertos. Jueves: "capaz somos 28", "hay
vegetarianos", "no sé cuántos", "después te confirmo" / **"¿Cuántos son?"** / **"Entre veintiocho y vegetarianos."**.
Sábado 19, 21:30: entran de a uno y el contador se frena en 18; 12 sillas vacías. **"Raúl, somos muchos. ¿Hacés
precio?"** / pausa / **"Muchos eran el lunes."** ($ 18.000 en sillas vacías, 7,5 kg de asado que sobran). Remate del
remate: **"¡El año que viene, cuarenta! Después te confirmo."**, Fabián escribe 40 en la pizarra / **"Poné dieciocho."**.
Cartel **"Una reserva con seña más tarde…"**. Parte 2: el mismo lunes, Raúl manda el link (seña $ 9.000, "Seña paga ✓"):
"Después te confirmo." / **"Confirma cada uno."**; los invitados confirman y eligen plato desde su link, el jueves
**"Dieciocho. Tres vegetarianos."**; el viernes sale solo el aviso con el número final, la cocina sabe 15 asado + 3
verduras (7,5 kg), los 12 lugares libres se venden a dos grupos con seña; el sábado **"¡Somos dieciocho!"** / **"Ya sé."**;
al irse, "Después te confirmo." / **"Ya te llegó el link."**. Cierre: Raúl a cámara, **"Comentá GRUPOS…"**.

- **Producto: automatización de reservas de grupo** (automatizaciones; NO es agente de IA y no se lo llama así, ni
  "bot"). Link de reserva con seña online; el organizador reenvía un link y cada invitado confirma si va y elige plato
  (asado o vegetariano); confirmación automática el día antes con el número final; la cocina ve cuántos y qué platos;
  los lugares que no confirman quedan libres para vender; panel "Grupos de diciembre" para el dueño. Se nombra en la
  línea chica final y en `descripcion.txt`. El cartel nunca dice "Scalerics".
- **Estructura:** parte 1 19,8 s + cartel 2,3 s + parte 2 18,8 s + cierre 3,5 s = 44,4 s. Parte 2 + cierre = 22,3 s
  (50,2 %). Si las tomas alargan la parte 1, se recorta P2 (montaje mudo, mínimo 2,2 s) y el conteo de P4; nunca la pausa
  antes de "Muchos eran el lunes." ni la de "Poné dieciocho.". Si sigue larga, sale "¿Y la seña?" / "¡Somos de
  confianza!" y queda solo el rótulo "Seña: no" (pero es el dolor en una línea: tratar de conservarlo).
- **Nadie queda mal parado:** Leandro es simpático y de buena fe (organiza, no sabe cuántos va a juntar: es lo que pasa
  con toda cena de fin de año); Raúl es generoso y aprende. El chiste es contra la reserva de palabra sin seña.
- Proyecto 3D con `gen.mjs` + `assets/tres.js` + `assets/personajes.js` copiados de `reels/parrilla-comanda` (el último
  de la parrilla; mismo set: brasas, brasero, campana, mostrador, pizarra, puerta con campanita, lámparas, mesas,
  comensales). Sacar el riel de comandas, la pantalla de comandas y la tabla de servir de parrilla-comanda.

## Voces
Raúl **Iapetus** · Fabián **Achird** (los de siempre en la serie de la parrilla) · Leandro **Puck** (nuevo; voz upbeat,
uruguayo simpático de oficina, ~40; fallback Sadachbia si Puck lo usa otro reel en paralelo) · cartel **Rasalgethi**
(toma nueva: "Una reserva con seña más tarde."; no hay audio viejo con este texto).

| archivo · texto | quién | ~dur | uso |
|---|---|---|---|
| 01a-leandro · "Raúl, la cena de fin de año. Somos treinta." | Leandro | 2,4 s | P1 y Q1 (el mismo audio) |
| 01b-leandro · "Después te confirmo." | Leandro | 1,0 s | P1 y Q1 (el mismo audio) |
| 02-raul · "¿Y la seña?" | Raúl | 0,7 s | P1 |
| 03-leandro · "¡Raúl! ¡Somos de confianza!" | Leandro | 1,3 s | P1 |
| 04-fabian · "¿Cuántos son?" | Fabián | 0,7 s | P3 y Q2 (el mismo audio) |
| 05-raul · "Entre veintiocho y vegetarianos." | Raúl | 1,8 s | P3 (seco, sin chiste en la voz) |
| 06-leandro · "Raúl, somos muchos. ¿Hacés precio?" | Leandro | 1,8 s | P4 (cómplice, en voz baja) |
| 07-raul · "Muchos eran el lunes." | Raúl | 1,1 s | P4, el remate |
| 08-leandro · "¡El año que viene, cuarenta! Después te confirmo." | Leandro | 2,4 s | P5 y Q5 (el mismo audio) |
| 09-raul · "Poné dieciocho." | Raúl | 0,8 s | P5, remate del remate |
| 10-narrador · "Una reserva con seña más tarde." | narrador | 2,2 s | cartel |
| 11-raul · "Te mando el link." | Raúl | 0,8 s | Q1 |
| 12-raul · "Confirma cada uno." | Raúl | 0,9 s | Q1 |
| 13-raul · "Dieciocho. Tres vegetarianos." | Raúl | 1,5 s | Q2 |
| 14-leandro · "¡Raúl! ¡Somos dieciocho!" | Leandro | 1,2 s | Q4 |
| 15-raul · "Ya sé." | Raúl | 0,5 s | Q4 |
| 16-raul · "Ya te llegó el link." | Raúl | 1,0 s | Q5 |
| 17-raul · "Comentá grupos y te mando cómo funciona para tu parrilla." | Raúl | 3,0 s | cierre |

Ojo con el STT: "seña" (no "señal"), "veintiocho", "vegetarianos", "dieciocho", "GRUPOS" (generar en minúscula, como
la 16b de parrilla-comanda). "link" puede salir "lin": aceptarlo si se entiende.

## Personajes
- **Raúl = `ELENCO.raul`** (camisa navy, delantal crema, pinza). P1 de día detrás del mostrador, tiza en la mano;
  P3 con el celular, mira el cajón; P4 en la parrilla, primer plano seco en "Muchos eran el lunes." (cejas apenas
  arriba, boca neutra, nada de enojo); P5 de espaldas dando vuelta el asado que sobró. Parte 2 tranquilo, media sonrisa.
- **Fabián = `ELENCO.fabian`** (chaleco navy). P2 arma la mesa larga; P3 y Q2 en la pizarra con tiza y trapo; P5 escribe
  "2027 · FIN DE AÑO · 40", tacha y pone 18; Q5 se ríe apoyado en la pizarra.
- **Leandro = `ELENCO.leandro`** (NUEVO, mismo estilo del módulo): ~40, pelo castaño corto prolijo, barba de dos días,
  saco gris, camisa crema sin corbata, credencial colgando con cinta verde apagado (tarjeta blanca sin logo ni texto
  legible). Siempre sonriente, gesticula con los brazos abiertos. P5 y Q5 con el saco al hombro.
- **La gente de la empresa:** 17 extras del módulo (`crearComensal` y variantes de Jimena, Mariana, Carolina, Vale,
  Héctor, Nico) en ropa de oficina, sin voz. NO usar Walter, Susana ni Graciela (están en los otros reels de la serie).
  En Q4, la mesa de 8 y la de 4: extras distintos de los de Leandro.

## Planos, objetos e insertos por beat
| beat | cámara | 3D | capa plana |
|---|---|---|---|
| **P1** 0-5,6 | Plano medio de frente al mostrador (Leandro de 3/4 en primer plano, Raúl detrás, pizarra a la derecha); contraplano corto de Raúl en "¿Y la seña?"; push-in a la pizarra cuando escribe. Cuadro 0 con todo en escena. | Set de la parrilla **de día**: luz de ventana, sillas arriba de las mesas, brasero apagado. **Pizarra de tiza** (existe) con "SÁB 19 · FIN DE AÑO · 30" escrito a mano (canvas, se dibuja trazo a trazo). Tiza. | "PARRILLAS" 130 px + chip "Lunes 7, 11:00." desde el cuadro 0. Burbujas. Rótulo chico "Seña: no" (rojo apagado). |
| **P2** 5,6-8,4 | (a) inserto del celular de Raúl ≥ 60 % · (b) plano picado del mostrador: cae el cajón; corte a la mesa larga que se arma (timelapse, cubiertos en cascada). | **Cajón de carnicería** de madera clara con 6-8 **tiras de asado** con los huesitos a la vista (`crearTira`, existe), papel de estraza. **Mesa larga**: 5 mesas juntas con mantel a cuadros corrido, 30 cubiertos, copas, paneras. | Celular: "¿Tenés lugar para 8 el sábado 19?" → "Ese día estoy lleno" · "¿Y para 6?" → "Lleno, disculpá". Rótulos de a uno: "Le dijo que no a 2 grupos (14 personas)" · "Asado para 30: 15 kg" (con guía al cajón). |
| **P3** 8,4-11,6 | Plano medio de la pizarra con Fabián y Raúl; inserto del celular con las burbujas. | Celular apoyado en el marco de la pizarra; el 30 borrado con el trapo (mancha de tiza). | Chip "Jueves 17.". Burbujas mudas de Leandro (pop, una cada ~0,4 s): "Raúl, capaz somos 28" · "Ah, hay vegetarianos" · "No sé cuántos" · "Después te confirmo". Burbujas de voz Fabián / Raúl. |
| **P4** 11,6-16,4 | General desde la cabecera vacía de la mesa larga (las 12 sillas vacías en primer plano, la gente al fondo, la puerta y la parrilla atrás); dos tiros Leandro / Raúl en el mostrador; primer plano de Raúl. | Mesa larga de noche, brasero a pleno, 18 extras que entran y se sientan (escalonados), 12 sillas vacías con su cubierto. Puerta con campanita (`PUERTA_HOJA`). | Chip "Sábado 19, 21:30.". Contador chico 1→18 sobre las cabezas (mono, verde que pasa a crema al frenarse). Rótulo "30 cubiertos · 18 personas". Después de "lunes": "12 lugares vacíos: 12 × $ 1.500 = $ 18.000" · "Asado para 30: sobraron 7,5 kg" (rojo apagado, de a uno). |
| **P5** 16,4-19,8 | Plano de la puerta con Leandro saludando; corte a la pizarra (Fabián escribe) con Raúl de espaldas en la parrilla; la pausa en Raúl. | Saco al hombro; pizarra: "2027 · FIN DE AÑO · 40" → el 40 tachado → "18". Tiras de asado que sobraron en la parrilla. | Chip "Sábado, 0:40.". Burbujas. Stinger. |
| **Cartel** 19,8-22,1 | - | - | Time card verde con manchas y burbujas: "Una reserva" / "con seña" / "más tarde…". El de parrilla-comanda con el texto nuevo. |
| **Q1** 22,1-26,6 | El encuadre del cuadro 0 (callback visible); push-in al celular de Leandro. | Raúl con **celular** (`crearCelular`) en vez de tiza. Pizarra sin nada escrito. | **Celular de Leandro** (≥ 60 %): "Parrilla Raúl · Cena de grupo" · "Sábado 19 · 21:30 · 30 personas" · "Menú $ 1.500 por persona" · "Seña para reservar: $ 9.000" · botón "Pagar seña" → "Seña paga ✓ · Sábado 19 reservado". Rótulo "La fecha se reserva con seña". Burbujas. |
| **Q2** 26,6-30,4 | Mosaico rápido de 3 celulares de oficina (manos genéricas sobre escritorios) que se prenden; whoosh a la tablet de Raúl; corte a la pizarra (encuadre de P3). | Celulares, tablet apoyada en el mostrador. | Celulares: "Cena de fin de año · ¿Venís?" [Voy ✓] [No voy] · plato: [Asado] [Vegetariano]. Tablet: "Lucía · va ✓ · asado" · "Martín · va ✓ · vegetariano" · "Rodrigo · no va" · "Paola · va ✓ · asado" · contador "Confirmados: 18 · no van: 12 · vegetarianos: 3". Chip "Jueves 17.". Rótulo "Cada invitado confirma y elige su plato". |
| **Q3** 30,4-33,9 | Push-in a la tablet ≥ 70 % del cuadro. Sin voz. | Tablet. | Chip "Viernes 18, 12:00.". Panel **"Grupos de diciembre"**: "Sáb 12 · Cumple 40 · 22 ✓ · seña ✓" · "Sáb 19 · Fin de año de Leandro · 18 ✓ · seña ✓" · "Vie 18 · Estudio · 14 ✓ · seña ✓". Aviso que sale solo: "Mañana 21:30 · número final: 18 ✓" → "Cocina: 15 asado · 3 parrillada de verduras" → "Asado a pedir: 7,5 kg" → "Lugares libres el sábado: 12" → "Grupo de 8 · seña ✓" · "Grupo de 4 · seña ✓" → "Sábado 19: 30 lugares vendidos ✓". Rótulo "El día antes, el número final: a la cocina y al salón". |
| **Q4** 33,9-37,2 | El encuadre de P4 (callback): ahora la mesa de 18 justa, y al lado la de 8 y la de 4 llenas; dos tiros Leandro / Raúl. | Mesa de 18, mesa de 8, mesa de 4, extras. | Chip "Sábado 19, 21:30.". Burbujas. Rótulos verdes: "18 cubiertos · 18 personas ✓" · "Asado comprado: para 18". |
| **Q5** 37,2-40,9 | El encuadre de P5: Leandro en la puerta; inserto de su celular que vibra; Fabián riéndose en la pizarra. | Celular de Leandro; pizarra "18 · 3 VEG.". | Chip "Sábado, 0:40.". Celular: "Cena de fin de año 2027 · reservá tu fecha" + botón "Pagar seña". Burbujas. |
| **Cierre** 40,9-44,4 | Raúl a cámara, plano medio, la parrilla y la tablet atrás. | Pinza en la mano. | Tarjeta "Comentá" / "GRUPOS" (recuadro verde) / "y te mando cómo funciona para tu parrilla" desde "Comentá" · línea chica "Reservas de grupo con seña y confirmación de cada invitado · scalerics.com". |

## Objetos nuevos (específicos, que no se confundan con otra cosa)
- **Cajón de carnicería:** cajón de madera clara de listones (≈ 0,6 × 0,4 × 0,2 m) con papel de estraza y 6-8 tiras de
  asado con los huesitos a la vista (`crearTira`, crudas: rojo apagado con grasa crema). ¿Se confunde? No: la tira con
  huesitos es lo más uruguayo de una parrilla.
- **Mesa larga:** 5 mesas del set juntas en fila (≈ 6 m) con un mantel a cuadros corrido, 30 platos y cubiertos, copas,
  3 paneras, sifones sin etiqueta. La cámara de P4 la toma desde la punta de las sillas vacías para que el vacío llene
  el primer plano.
- **Pizarra de tiza** (existe en el set): texto a mano (canvas Caveat blanco tiza) que cambia: "SÁB 19 · FIN DE AÑO · 30"
  → borrado (mancha) → "2027 · FIN DE AÑO · 40" → 40 tachado + "18" (parte 1) · vacía (Q1) → "18 · 3 VEG." (Q2-Q5).
- **Credencial de Leandro:** tarjeta blanca con cinta verde apagado, sin logo ni texto.
- **Tablet de Raúl:** la de resto-reservas (apoyada en el mostrador) con la interfaz nueva.
- Se reutiliza sin tocar: set de la parrilla, brasero, campana, mostrador, puerta con campanita, lámparas, mesas,
  comensales, `crearCelular`, `crearGlobo`, `crearRotulo`, `crearGuia`, `crearTarjeta`, insertos de celular.

## Interfaz: reglas
- Pantallas canvas en Lexend, textos ≥ 36 px en el cuadro final; horas, montos y números en mono. Rojo apagado
  `#c7655b` SOLO para el problema ("Seña: no", "$ 18.000", "sobraron 7,5 kg", "no va"); verde `#5ce611` para lo
  resuelto (✓, "Seña paga", "número final: 18", "30 lugares vendidos", GRUPOS). Sin logos, sin nombres de medios de
  pago ni de apps: "Pagar seña" a secas; los chats son genéricos.
- Cada rótulo ≥ 1,2 s en pantalla, uno por vez, sin pisar burbujas ni caras.
- Coherencia de datos: sábado 19, 21:30; 30 → 18; 3 vegetarianos; 15 kg / 7,5 kg; seña $ 9.000; 12 + 8 + 4.

## SFX (de `assets/sfx`; techo -31 LUFS por efecto, voz ≥ 6 LU arriba)
- P1: ambiente de día casi vacío (ventilador de techo bajo), `pop` (título, burbujas), tiza en pizarra (CC0 si no está;
  anotar en fuentes.md). P2: `notification`/`k-tick-1` (mensajes), `madera-golpe` (el cajón), `cubiertos` (de
  resto-reservas) en cascada, `whoosh-short`.
- P3: `pop` por burbuja, `k-cloth_1` (el trapo que borra). P4: `salon` (murmullo), `fuego`, `campanita`, `paso-*`,
  `k-tick-2` por número del contador (se corta en 18); la música baja 0,5 s antes de "Muchos eran el lunes."; `glitch-1`
  suave con los rótulos rojos. P5: `campanita`, tiza, `chisporroteo` bajo; nada encima de "Poné dieciocho."; `stinger`.
- Cartel: `whoosh` + `pop` por palabra. Q1: `key-press` por toque, `cero`/`notification` en "Seña paga ✓".
- Q2: `vibra` × 3, `k-tick-1` por confirmación. Q3: `notification` (aviso automático), `ding` (cocina), `pop`.
- Q4: `salon`, `campanita`. Q5: `vibra`. Cierre: `pop` (tarjeta). Música `bgm/pizzicato`, cortada seca en el stinger; más
  llena en la parte 2.

## Portada (propuesta)
Cuadro de **P4** con fondo limpio y cámara propia: la mesa larga desde la punta vacía, 12 sillas vacías con cubiertos en
primer plano y la gente amontonada en la otra punta, Raúl al fondo en la parrilla. `chica` "Reservaron 30. Vinieron 18." ·
`grande` "¿Hacés precio?" (lo que el dueño escucha, entre signos, 2 palabras) · `sello` "PARRILLAS". Copiar el `portada.json` de `anotamelo`.

## Riesgos para el constructor
- Que el 18 se lea: el contador sobre las cabezas grande (≥ 60 px) y el rótulo "30 cubiertos · 18 personas" antes del
  diálogo; si no se entiende el vacío, "Muchos eran el lunes." no pega.
- "Lunes" tiene que quedar en la cabeza del que mira: el chip "Lunes 7, 11:00." del cuadro 0 bien grande.
- Continuidad: de día en P1/Q1 (sillas arriba), de noche en P4/P5/Q4/Q5; la pizarra cambia de texto en cada beat (ver
  arriba); el cajón de asado solo en la parte 1; la tablet solo en la parte 2.
- 18 extras sentados: que no se atraviesen sillas, mesa ni entre ellos (colocar en grilla fija con semilla).
- Parte 1 con 10 parlamentos en 19,8 s: tomas rápidas (atempo hasta 1,15) y burbujas cortas.
