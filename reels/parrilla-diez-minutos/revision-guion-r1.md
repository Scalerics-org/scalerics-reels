# parrilla-diez-minutos · revisión de guion y datos · ronda 1 (01-01)

Mirado: `renders/parrilla-diez-minutos-final.mp4` (52,8 s, 15 fps) cada 0,5 s, más tiras en 31,3-32,8, 36,8-39,2 y 41,7-43,4; guion, ganchos, fuentes, notas, descripción y portada. Reabrí las dos fuentes principales. No escuché el audio.
**ALTA 0 · MEDIA 4 · BAJA 8. Ningún arreglo pide voces nuevas.**

## MEDIA
1. **42,0-43,4 · "$ 13.500" verde a las 22:32, con Graciela y Leandro todavía sin sentarse.** A esa hora solo Walter y Susana tienen mesa ($ 3.000). El número es el mismo que en rojo decía "sin sentarse", así que en verde se lee "ya se sentaron". Además "Esperaron lo mismo." vale para Walter, no para los tres grupos.
   Texto exacto (`04-escena.js`, línea 72, `esp`), tres renglones:
   **"La misma espera."** (crema) / **"$ 13.500"** (verde, grande) / **"que no se fueron"** (verde)
   Es cierto a las 22:32: los tres grupos siguen en la lista o en la mesa. No dice que se sentaron ni que se cobró. Conserva el argumento honesto: la mesa no salió antes.
   En `fuentes.md`, cambiar "En la parte 1 no se sentaron; en la 2, sí." por **"En la parte 1 se fueron; en la 2, a las 22:32, no se fue ninguno: Walter se sienta y los otros dos siguen en la lista."**
2. **35,5-38,3 · parece que Walter le pasa por encima a Nora.** La tablet de las 22:00 muestra "1 Nora · 2" y "2 Walter · 2"; por corte directo, "Mesa 4 libre · 2 lugares · Le toca a Walter". No hay hora en esa pantalla (el chip "22:30." recién entra en 38,3): un dueño ve que el sistema se salteó a la primera.
   Arreglo (`03-pantallas.js`, líneas 81 y 84):
   - Sacar a Nora: **"3 grupos" / "9 personas"** / Walter 2 · Graciela 2 · Leandro 5. Son los mismos 3 grupos y 9 personas del rótulo rojo (la cuenta se cierra sola), y hay un renglón menos para leer en 1,5 s.
   - Segundo renglón de la otra pantalla: **"22:30 · 2 lugares"**.
   - Actualizar `guion.txt` y `fuentes.md`: a las 22:00 ya se sentaron los tres que Walter tenía antes. El "3 mesas antes que vos" de las 21:10 no cambia.
   - Si se prefiere dejar 4 grupos y 11 personas, el mínimo es el "22:30 · 2 lugares" más **"Nora ya se sentó ✓"** en el hueco de abajo del botón.
3. **38,4-38,7 · "Tu mesa está lista" dura 0,3 s.** Es el momento que se vende (el cliente se fue y el celular lo trae de vuelta) y no se alcanza a leer. "Voy" y "Ya no voy", que contestan la objeción del que se arrepiente, tampoco.
   Arreglo: dejar el aviso **0,9 s como mínimo** antes de "¡Somos nosotros!", corriendo `w19` y todo lo que sigue unos 0,6 s. Mismo audio. Para no alargar tanto se pueden sacar 0,2 s de la vereda vacía (32,7-33,2).
4. **31,7-32,7 · "Ve cuántas mesas faltan, / no minutos inventados".** Tres problemas: son 7 palabras en 1,0 s, a la vez que el remate "Tres mesas."; "inventados" le dice mentiroso al dueño que contesta "diez minutos" (la descripción dice "Nadie miente"); y "Ve" no aclara quién.
   Texto exacto (`04-escena.js`, línea 72, `ve`): **"Sabe cuántas mesas"** (verde) / **"le faltan"** (crema). Sumar 0,3 s antes de pasar a las 22:00.

## BAJA
5. **1,4-18,9 · "Faltan: 10 min" va en verde**, el color de lo resuelto, y es justo el dato que no se cumple. Mismo texto, con borde y letras en crema o en rojo apagado. El verde queda para los chips de la parte 2, que ya lo usan.
6. **11,9-13,3 · la gente se va mientras Walter dice "Una muzza."** En 1,4 s compiten el dolor y la preparación del chiste. Si sobra tiempo, 0,3 s más; que la burbuja entre cuando Leandro ya va saliendo.
7. **28,6-30,0 · "mesas antes que vos".** Se entiende, pero compara mesas con personas. Reemplazo: **"mesas antes que la tuya"**, si entra a 70 px o más; si no, queda.
8. **Duración 52,8 s**, por encima de los ~45 s de CLAUDE.md, y los puntos 3 y 4 suman. Recorte posible: P4 (8,0-11,9), 0,3 s en "Diez minutos." de Raúl. No tocar la masticada (16,8-17,7) ni la pausa final (46,2-46,9).
9. **Voces dudosas.** Los dos "¿Los mismos diez?" se oyeron "lo mismo 10" y "demoró" se oyó "demoro". La burbuja los cubre. Que alguien los escuche; no regenerar por esto.
10. **portada.png · la tilde de "CUÁNTO" toca la coma de "SÁBADO, 21:50."** (y 1215-1240). Subir `separacion` de 12 a 30, o cambiar `chica` por **"Sábado a las 21:50."**, sin coma.
11. **Orden de publicación.** `ganchos.md` pide no publicarlo pegado a `ferreteria-la-etiqueta`, `estetica-estoy-llegando` ni `vete-una-preguntita`, y los tres son del 31-12. Publicar antes `dist-los-cajones`.
12. **fuentes.md · "Ver cuánto falta en la fila".** Eat App lo confirma; TablesReady no dice que el cliente vea su lugar (solo minutos estimados). La tabla ya lo atribuye bien: no agregarle TablesReady a esa fila.

## Lo que está bien
- **¿Se lo manda a otro dueño?** Sí: por la pizza que llega a la puerta de la parrilla y por Raúl con las sillas arriba preguntando "¿Cuánto falta?".
- **Remates, uno por uno:** "Estos son nuevos." pega. "Otro cafecito." pega y explica de dónde salen los diez. "¿Cuánto demoró la pizza?" / "Diez minutos." es el mejor, y se entiende mudo. "¿Tres minutos?" / "Tres mesas." pega. "Se fueron todos." / "Están todos." pega por la vereda vacía. El final con los papeles cambiados sorprende y admite que nadie apura una sobremesa.
- **Rubro y dolor:** "PARRILLAS" en el cuadro 0, con Walter ya hablando. La plata está 2,2 s, con la cuenta a la vista.
- **Cuentas:** 2 + 2 + 5 = 9; 9 × 1.500 = 13.500; 2 + 2 + 2 + 5 = 11. "Somos cinco." se lee, así que los 9 se pueden contar.
- **Horas:** 21:10, 21:30, 21:50, 22:15, 22:25, 22:30 y 21:10, 22:00, 22:30, 22:32, 0:40, siempre hacia adelante. Pide la pizza 22:15 y llega 22:25: diez justos. En las dos partes la mesa sale a la misma hora.
- **Fuentes:** TablesReady confirma código, sin descargar nada, tamaño del grupo, aviso y respuesta para confirmar o cancelar. Eat App confirma código, ver el lugar en la fila y aviso.
- **Lo que se promete es razonable:** ni minutos, ni mesas más rápidas, ni que vuelvan todos. "Sin bajar nada." tiene fuente.
- **Textos:** voseo, tildes y signos correctos. Sin rayas largas, emojis, "bot", muletillas ni marcas ajenas. Fuera de los puntos 3 y 4, las burbujas dan tiempo a leer; el rótulo de Q4 tiene 1,4 s y con el texto nuevo alcanza.
- **Nadie queda mal:** Fabián contesta con buena onda algo que no puede saber, Walter esperó 80 minutos y Raúl es paciente.
- **Cierre conectado:** ESPERA sale de la historia y el cartel nombra el producto. La tarjeta completa "para tu parrilla".
- **Descripción:** arranca con "Comentá ESPERA", explica el servicio, cubre al que no usa celular y tiene la línea de la videollamada. No cambia con ningún arreglo.
- **Portada:** personajes arriba, rubro en el sello y la frase que el dueño escucha, en 2 palabras.
