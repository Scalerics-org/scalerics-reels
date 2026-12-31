# vete-una-preguntita · sonido, ritmo y guion · ronda 2

Sobre `renders/vete-una-preguntita-final.mp4` (revisión a 15 fps, 792 cuadros, 52,8 s) y los stems que ya estaban en `assets/audio/`, de la misma corrida que la mezcla. Cuadros cada 0,5 s y, a 15 fps, los toques, los tildes, los mugidos, el TOC, el cartel, la plata y las tablets. Sin STT ni Chrome. **Nadie escuchó el audio: todo sale de medidas, de cuadros y de `medidas.tsv`.**

## Alta
Ninguna.

## Media
Ninguna.

## Baja
- **27,38 · "Para eso hay turno.": la unión "eso / hay".** La velocidad está bien; lo que puede sonar armado es el tono: "eso" termina subiendo (249 Hz, la coma de la toma) y "hay" arranca en 143, con solo ~35 ms en el medio porque se sacó todo el silencio. Arreglo opcional: dejar 0,1 s ahí (`0.76:1.43:0.13` en `procesar.sh`, que a 1,27 quedan 0,1). Para no alargar el reel, sacarlos del aire entre el corte a Graciela y "¿Ya?" (0,46 s). Que alguien la oiga antes de tocarla.
- **40,31 · un "ding" sin acción en pantalla.** "Turno presencial · mañana, 9:30 ✓" aparece en 39,42 y ahí suena solo un pop; el ding llega 0,9 s después, con la imagen quieta. Es suave. Arreglo: sacarlo, o pasarlo a `T.pre` con techo -40, porque ahí Inés habla.
- **`guion.txt`, Q5:** dice que el celular de Walter muestra "Jueves, 10:00 ✓"; en pantalla es "10:00 ✓" (el jueves está en el chip). Los tiempos entre corchetes de cada plano siguen siendo los del plan. Solo documentación.
- **Voces para que alguien las oiga antes de publicar:** "Es de mi cuñado.", "Traelo" y "Comentá". Son las dudas de r1; las medidas no las resuelven.

## Las tres preguntas
**"Para eso hay turno." a 1,27: la velocidad queda natural.** La toma original era muy lenta. Acelerada da 4,9 sílabas por segundo, contra 5,3 de "Doctora, una preguntita." y 3,5 de la otra frase de Bruno ("No pasa."). Con 1,15 daría ~4,4 y duraría 0,16 s más: entra, pero no mejora nada que se pueda medir. No lo cambiaría; si hay 0,1 s para gastar, rinde más en la pausa de arriba. El "hay" ahora está: el primer formante llega a 750-790 Hz (una "a" abierta; antes no pasaba de 465) y baja a 290 en la "i".

**49,5 s: no se tapa "Comentá".** El -6,9 LU sale de la ventana de 400 ms, que junta dos cosas que no coinciden. El mugido cae a -35 dB en ~49,6 y la voz arranca en 49,93: ~0,3 s de separación. Desde la primera sílaba la voz está entre 11 y 34 dB sobre el resto.

**El TOC debería oírse en un celular.** El 55 % de su energía está entre 300 y 2000 Hz y solo el 4 % debajo de 150 (antes, 94 %). Queda en -21,5 LUFS (era -26,9), ~10 debajo de las voces y sin música encima.

## Puntos de r1: sonido
| punto | estado |
|---|---|
| M1 TOC | **Resuelto.** Suena en 47,06; el cartel y el golpe están en el cuadro de 47,07 |
| M2 mugidos | **Resuelto.** El primero llega a su nivel en ~0,1 s (13,42) y la boca está abierta en 13,47. El segundo, en 49,26, con la boca abierta en 49,33; suena pleno ~0,3 s |
| M3 "hay" | **Resuelto** en medidas, y el STT oyó la toma "para eso hay turno" |
| M4 "¿Ya?" | **Resuelto.** Una sílaba de 0,36 s que sube de 185 a 358 Hz |
| M5 "Las de Coco" | **Resuelto.** 1,9 s; "Hay que verlo", 1,1 s |
| M6 fila de Walter | **Resuelto.** "18:50 · Walter · una vaca", 2,3 s; "Turno presencial, jueves, 10:00", 1,5 s |
| Cartel | Resuelto: "de" y "más" entran con la voz; "más tarde…" se lee entero ~0,6 s |
| "Hoy, 18:10" | Resuelto: se marca en 30,41 con su pop |
| Hueco sin voz de Q2 | Sigue, y cumple el techo (hasta -31,4). No lo subiría sin oírlo |
| Ding de "Cobrado" | -30,8 LUFS, 0,2 sobre el techo: despreciable |

## Puntos de r1: guion
| punto | estado |
|---|---|
| Media 1, parece que habla el perro | **Resuelto.** Walter se asoma atrás de Simón, con ojos y boca a la vista |
| Media 2, no se entiende la videollamada | **Resuelto.** Lo dicen la reserva, el chip con camarita y la línea final |
| Media 3, portada | **Resuelto.** Dos renglones, "¿Una / preguntita?" llena el ancho y no tapa a la vaca |
| Baja 1, "¿Ya?" sin contexto | Resuelto: chip "10:00." en el primer plano, con el papelito a la vista |
| Baja 2, "Hay que verlo" | Resuelto (M5) |
| Baja 3, ¿pagan dos veces? | Resuelto en `descripcion.txt` |
| Baja 4, acotación de Q5 | Resuelto, salvo el celular (ver Baja) |
| Baja 5, voces | "hay turno" resuelta; falta oír las otras |
| Baja 6, publicación | Sigue: no pegarlo a `vete-cuanto-pesa` ni a `dist-la-factura` |

## Medido y bien
- Integrado -14,0 LUFS, pico real -2,7 dBTP. Audio del mp4 alineado con la mezcla (0 ms).
- Voz sobre el resto: mediana 23,6 LU. El único tramo por debajo de 6 es el de 49,5 s, ya explicado; de a 50 ms, ninguno de los 519 con voz baja de 6 dB.
- Voces entre -10,8 y -12,9 LUFS; "Que pase.", -15,7, de lejos a propósito. Mugido principal, -18,2.
- Sin clics: los candidatos que marcó el detector y miré en la onda son ataques de consonante o de un efecto, no saltos sueltos.
- Mensajes, toque, "Reservada", tildes, renglones de la plata, "Cobrado" y la fila de Walter están programados sobre su acción y aparecen a menos de un cuadro de 15 fps. Repetir el control a 30.
- Cuentas: 6 × 10 minutos = 1 hora; 2 × $ 1.500 = $ 3.000; 6 × $ 500 = $ 3.000; de 18:00 a 19:00, 18:10 es la segunda y 18:50 la última. Martes, "mañana, 9:30", jueves 10:00: en orden.
- Burbujas iguales al guion; tildes, signos y voseo bien; sin rayas largas ni marcas.
- **Nada promete diagnóstico, receta ni aval.** Las dos dudas llevan tilde sin mostrar la respuesta; lo que se rasca y la vaca pasan a presencial; contesta Inés. "Si hay que revisarlo, turno presencial." está en pantalla, y las urgencias quedan afuera en la descripción. Las fuentes no se volvieron a abrir en esta ronda.
- Descripción: PREGUNTITA en la primera línea (ningún otro reel la usa), videollamada y 6 hashtags.
- Parte 2 + cierre: 53 %. Cierre de 2,9 s; la línea final está 1,85 s.

## Veredicto
**Aprobado en sonido, ritmo, guion y datos.** Nada de lo que queda obliga a otra ronda. Falta el render a 30 fps y que alguien escuche las voces dudosas.
