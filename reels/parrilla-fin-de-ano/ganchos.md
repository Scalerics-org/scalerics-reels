# parrilla-fin-de-ano · tres arranques

Tema (reservado por la corrida de contacto@, 05-12): **RESTAURANTES Y PARRILLAS** · diciembre, la cena de fin de año
de una empresa. Leandro, el que la organiza, reserva en persona: "Somos treinta. Después te confirmo.", sin seña. Raúl
compra el asado para 30, arma la mesa larga y les dice que no a otros dos grupos; el jueves llega "capaz somos 28" y "hay
vegetarianos, no sé cuántos"; el sábado vienen 18. Solución: **automatización de reservas de grupo** (link de reserva
con seña, cada invitado confirma desde su link y elige plato, confirmación automática el día antes con el número final,
la cocina sabe cuánto y qué, los lugares que no confirman se vuelven a vender; panel "Grupos de diciembre"). NO es
agente de IA. Cierre: **"Comentá GRUPOS y te mando cómo funciona para tu parrilla."**

Elenco: **Raúl** (ELENCO.raul, Iapetus) y **Fabián** el mozo (ELENCO.fabian, Achird), de la serie de la parrilla.
**Leandro** (nuevo, Puck): el que organiza la cena de la empresa, simpático, de buena fe. Cartel: Rasalgethi.

Lo que NO se repite de los otros de restaurantes:
- `resto-reservas` (19-11): ni el teléfono en la oreja de Raúl en el cuadro 0, ni "¡Anotado!", ni Walter en la puerta
  pidiendo mesa (los grupos rechazados acá son un rótulo y dos burbujas mudas, no una escena), ni la vela, ni "siguen
  llegando" (acá vienen, pero menos), ni la mesa 7, ni la lista de espera como escena (en la parte 2 es un renglón).
- `parrilla-comanda` (03-12): ni "Ya sale", ni la comanda de papel, ni Susana, ni la pantalla de comandas, ni la tabla.
- `parrilla-no-vuelve`: ni "maestro", ni "¿Quién era?", ni Puntos/QR, ni febrero.
- `pizzeria-pedidos` / `mesa-doce`: nada de delivery, ni direcciones, ni "¿la de siempre?".
- El motor nuevo es **"Después te confirmo."** y **el número que se achica en la pizarra** (30 → 28 → 18).

## A · "Raúl, la cena de fin de año. Somos treinta. Después te confirmo." (LA ELEGIDA)
- **Cuadro 0:** "PARRILLAS" gigante, chip "Lunes 7, 11:00.". La parrilla de día, sin gente: Leandro (camisa celeste
  apagado con credencial colgando, sin logo) apoyado en el mostrador, contento; Raúl detrás, con la tiza en la mano y la
  pizarra al lado. Burbuja de Leandro ya asomando. "Fin de año" + "treinta" en la primera frase: el dueño de parrilla ya
  sabe lo que viene (todos vivieron "después te confirmo" en diciembre).
- **Motor:** "¿Y la seña?" / "¡Raúl! ¡Somos de confianza!" → montaje del asado para 30 y los dos grupos rechazados →
  jueves: "capaz somos 28", "hay vegetarianos, no sé cuántos" → "¿Cuántos son?" / **"Entre veintiocho y vegetarianos."**
  → sábado, 30 cubiertos y entran 18 → **"Raúl, somos muchos. ¿Hacés precio?"** / pausa / **"Muchos eran el lunes."**
  (remate) → al irse: "¡El año que viene, cuarenta! Después te confirmo." / Fabián escribe 40 en la pizarra / **"Poné
  dieciocho."** (remate del remate).
- **Por qué es la más fuerte:** "Después te confirmo" es LA frase de diciembre en cualquier parrilla y restaurante; el
  pedido de descuento "por grupo grande" con 12 sillas vacías es el chiste que todo dueño cuenta en la sobremesa; y
  "Poné dieciocho." es el dueño que aprendió a la fuerza, que es exactamente lo que el que mira hace cada fin de año. La
  plata está en la escena (las 12 sillas, los 7,5 kg de asado que sobran, los dos grupos que rechazó). Leandro es
  simpático y de buena fe: el chiste es contra la reserva de palabra, no contra el cliente. En la parte 2 las mismas
  frases cambian de respuesta: "Después te confirmo." / **"Confirma cada uno."**; "¿Cuántos son?" / "Dieciocho. Tres
  vegetarianos."; "¡Somos dieciocho!" / "Ya sé."; "Después te confirmo." / "Ya te llegó el link.".

## B · la mesa larga del sábado, 30 cubiertos y 12 sillas vacías
- **Cuadro 0:** sábado 21:30, la mesa de 30 puesta y la puerta que se abre; entran de a uno, los contamos.
- Visualmente es la imagen más fuerte (y queda para la portada), pero arranca por el final: sin ver el "somos treinta"
  del lunes, el 18 no duele y se pierden "Muchos eran el lunes." y el callback de la parte 2. Descartada como apertura.

## C · el cajón de carne para 30 llegando de la carnicería
- **Cuadro 0:** el repartidor deja el cajón de 15 kg en el mostrador, Raúl firma; voz de Leandro en off: "Después te
  confirmo."
- El objeto es bueno, pero el cuadro 0 no dice todavía qué evento es ni por qué; necesita explicación y pierde el
  "somos de confianza", que es el dolor de la seña en una línea. Queda como plano de P2.

## Revisión crítica del guionista (antes de construir)
- **¿Un dueño se lo manda a otro?** Sí. "Somos treinta, después te confirmo" y "¿hacés precio, que somos muchos?" son
  las dos frases que todo dueño de parrilla escucha en diciembre; "Poné dieciocho." es el dueño curtido que el que mira
  ya es. Se lo manda al socio o al de la parrilla de al lado con "jaja diciembre".
- **¿El remate pega?** "Muchos eran el lunes." pega porque el que mira VE las 12 sillas vacías justo antes y el "Lunes"
  quedó en el chip del cuadro 0; es corto, seco y sin insulto. La pausa antes es obligatoria.
- **Lo que se reescribió en la pasada:** (1) la primera versión cerraba la parte 1 con Raúl diciendo "Confirmame vos
  el año que viene", flojo: cambiado por Fabián escribiendo 40 en la pizarra y "Poné dieciocho." (gesto + 2 palabras).
  (2) Los grupos rechazados iban como escena con un cliente en la puerta: era el beat de Walter en `resto-reservas`;
  quedaron en dos burbujas mudas y un rótulo. (3) En la parte 2 Leandro repetía "¿Hacés precio?"; no tenía buena
  respuesta y sonaba a publicidad: cambiado por "¡Somos dieciocho!" / "Ya sé.", que resuelve el mismo número sin
  explicar nada. (4) "Entre veintiocho y vegetarianos." se queda: es el chiste del medio que mantiene el ritmo entre el
  lunes y el sábado y tiene callback exacto ("Dieciocho. Tres vegetarianos.").
