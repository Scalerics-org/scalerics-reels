# taller-garantia · voces (Gemini TTS, 3 tomas por línea en partes/tomas/)

Sin Orus. Óscar = **Charon** · Walter = **Umbriel** · Maxi = **Puck** (las de `reels/taller-service`) · narrador del
cartel = **Rasalgethi**. Copiar `reintentar.sh`, `medir-tomas.sh` y `procesar.sh` de `reels/taller-service/partes/` y
armar `lineas.tsv` con los tonos de la tabla (a cada tono se le agrega la coletilla de siempre: "Uruguayo de Montevideo,
acento rioplatense, voz de persona común, no de locutor."). Generar con `TOMAS="a b c" bash partes/reintentar.sh`,
medir "oyó:" con `medir-tomas.sh`.

- **Callbacks con el MISMO audio:** 01-walter suena idéntico en P1 y Q1; 08-walter idéntico en P5 y Q5. Por eso los
  dos van de buena fe y sin dobles intenciones: tienen que servir para el problema y para la solución.
- **09 es EL remate:** después de una pausa de ~0,5 s, con la cama baja (-12 dB) y nada encima. Plano, resignado. Si
  suena enojado, irónico contra Walter o a reto, regenerar.
- **15 espeja a 09** ("La que vos digas, Walter." → "La que dice ahí, Walter."): mismo ritmo, ahora con media sonrisa.
- **04:** el .txt dice "Doble ve" para que Gemini no lea "W" en inglés; en la burbuja va "Alternador. W.".
- **06:** dos nombres, una pausa corta entre los dos, pasando boletas. Sin burla.
- **11:** toma nueva de Rasalgethi; si pasa de 2,4 s, atempo 1,1-1,15. Fallback: "Un historial más tarde." (cartel
  "Un historial" / "más tarde…").
- **18:** "HISTORIAL" marcado, co-men-TÁ con voseo. Si no marca la palabra, regenerar solo esa línea.
- Burbujas y textos SIN voz: los chips, la boleta, los rótulos de plata, el buscador, el historial, la orden nueva, el
  panel, el comprobante y la línea chica. Se tiene que entender sin sonido.

| archivo | quién | voz | ~dur. | tono |
|---|---|---|---|---|
| 01-walter · "Óscar, esto me lo cambiaste vos. Hace dos meses." | Walter | Umbriel | 2,6 s | Cliente de 40 años, oficinista simpático, señalando el motor de su auto: seguro y amable, sin reproche, como quien recuerda un dato; "hace dos meses" convencido de verdad. Se reusa igual en la parte 2. Rápido. |
| 02-oscar · "Maxi, ¿a este le cambiamos el alternador?" | Óscar | Charon | 2,0 s | Dueño de taller de 52 años, de oficio, grave, dudando de su memoria: pregunta honesta al ayudante, sin desconfiar del cliente. Natural. |
| 03-maxi · "¿Al blanco? Jefe, son todos blancos." | Maxi | Puck | 2,2 s | Ayudante de 22 años, mirando la vereda: "¿al blanco?" de verdad no sabe; "jefe, son todos blancos" neutro, un dato obvio, sin canchereo. Natural. |
| 04-oscar · "Alternador. W." | Óscar | Charon | 1,3 s | Leyendo una boleta engrasada con los ojos entrecerrados: dos palabras sueltas, de lectura, con una pausa en el medio. Lento. |
| 05-walter · "¡Ese soy yo!" | Walter | Umbriel | 0,8 s | Contento, como quien ganó la rifa, de buena fe total. Rápido. |
| 06-oscar · "O Washington. O Wilson." | Óscar | Charon | 1,8 s | Seco, pasando boletas, sin burla: enumera clientes reales suyos. Pausa corta entre los dos nombres. Natural. |
| 07-oscar · "Cambiáselo, Maxi." | Óscar | Charon | 1,0 s | Resignado, bajito, soltando el aire: cam-BIÁ-se-lo. Sin enojo. Natural. |
| 08-walter · "¿Y este cuánto tiene de garantía?" | Walter | Umbriel | 1,7 s | Feliz con el auto arreglado, pregunta inocente y práctica. Se reusa igual en la parte 2. Natural. |
| 09-oscar · "La que vos digas, Walter." | Óscar | Charon | 1,5 s | Primer plano, seco, plano, resignado, sin levantar la voz: remate de comedia, no reto. Lento. |
| 10-walter · "¡Dos años! Anotalo, eh." | Walter | Umbriel | 1,6 s | Encantado, subiendo al auto, lo toma al pie de la letra: "¡dos años!" festejando, "anotalo, eh" cariñoso, a-no-TÁ-lo. Rápido. |
| 11-narrador · "Un historial por matrícula más tarde." | Narrador | Rasalgethi | 2,3 s | Narrador caricaturesco de dibujito animado, el cartel de "más tarde": grave, teatral y divertido, alargando la última palabra. Rápido. |
| 12-maxi · "Blancos hay nueve. Con esta matrícula, uno." | Maxi | Puck | 2,4 s | Mirando la tablet, canchero tranquilo: "blancos hay nueve" de dato; pausa corta; "con esta matrícula, uno" satisfecho. Natural. |
| 13-oscar · "Fui yo, sí. Hace catorce meses." | Óscar | Charon | 2,2 s | Mostrándole la tablet al cliente, honesto y tranquilo: "fui yo, sí" reconociendo su trabajo; "hace catorce meses" amable, con media sonrisa, sin pasar factura. Natural. |
| 14-walter · "¡Catorce! ¡Cómo pasa el tiempo!" | Walter | Umbriel | 1,8 s | Sorprendido y riéndose de sí mismo, sin vergüenza ni enojo. Rápido. |
| 15-oscar · "La que dice ahí, Walter." | Óscar | Charon | 1,4 s | Señalándole el celular, el mismo ritmo seco del remate pero satisfecho, media sonrisa. Natural. |
| 16-walter · "¿Dos años no?" | Walter | Umbriel | 0,9 s | De buena fe, probando, casi en chiste, simpático. Rápido. |
| 17-oscar · "Seis meses. Anotado." | Óscar | Charon | 1,4 s | Canchero y cálido: "seis meses" firme; pausa corta; "anotado" liviano, remate. Natural. |
| 18-oscar · "Comentá HISTORIAL y te mando cómo funciona para tu taller." | Óscar | Charon | 2,9 s | A cámara, de dueño a dueño, cálido: una invitación, no un aviso; "historial" un poco marcado. Rápido. |

Total hablado en el reel: 109 palabras (parte 1: 49 · cartel: 6 · parte 2 + cierre: 54, de las cuales 15 son audio
reusado de 01 y 08). Palabras a generar: 94.
