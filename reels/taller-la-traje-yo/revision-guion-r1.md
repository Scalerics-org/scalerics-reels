# taller-la-traje-yo · revisión de guion y datos · ronda 1

Sobre `renders/taller-la-traje-yo-final.mp4` (51,5 s), a 2 cuadros por segundo más tiras en 7,0-10,2 y 26,4-32,8. Voces: solo `medidas.tsv`; no las escuché.
**1 ALTA · 3 MEDIAS · 6 BAJAS. Ningún arreglo pide regenerar voces.**

## ALTA
1. **Las ruedas del auto blanco tienen 5 agujeros y la maza tiene 4** · 0-7 s, 37,98-41,3 s, 43,5-44,9 s y portada (se cuentan en 3,0 y 44,0). Todo el chiste es contar agujeros: el mecánico que mira la llanta ve 5 y concluye que el disco de 5 era el correcto.
   Arreglo: `partes/src/02-taller.js` línea 5 (`llantaT`): 4 agujeros a 90°. Alcanza a todas las ruedas, también la suelta. Rehacer `portada-src/fondo-limpio.png` y la portada.

## MEDIA
2. **No queda dicho por qué no se rearma con el disco viejo** · 7,6-8,4 s. "El viejo: salió a golpes" cuenta cómo salió, no que quedó inservible; los pedazos se ven unos 0,4 s. Un disco oxidado que sale a golpes se puede volver a poner para bajar el auto, y sin esa traba se caen los 3 días y los $ 38.400.
   Arreglo: `gen.mjs` línea 147, texto "El viejo: se partió al salir", y que un pedazo quede a la vista en el piso o sobre el banco en P2m o P3.
3. **La caja dice "5 agujeros" en letra grande** · 24,7-25,3, 27,6-28,8 y 33,9-36,7 s. Es la misma caja de la parte 1: en el taller bastaba darla vuelta, sin abrirla. También desarma "No la abras". Y Walter, que acaba de leer "4 agujeros" en el presupuesto, la tiene enfrente.
   Arreglo: sacar "5 agujeros" de la etiqueta 3D (`04-mundo.js` línea 73) y de la foto (`05-pantallas.js` línea 54), y "4 agujeros" de la otra; dejar el código y las barras. En la tablet, "La caja dice:" pasa a "La caja trae:": el 5 sale del código. El 4 contra 5 sigue en la tablet y en el "No le sirve.".
4. **El viernes se lee como posterior al lunes-jueves** · 24,7 s. Tras "más tarde…", el chip "Viernes, 18:00." parece el día siguiente al jueves, pero la caja está otra vez cerrada y el auto sin tocar. La vuelta atrás no está marcada.
   Arreglo: chip "El viernes antes, 18:00.".

## BAJA
5. **$ 38.400 cuenta desde las 9:00 y la pieza falla a las 10:30** · 19,8-22,5 s. 24 h × $ 1.600 da bien de lunes 9:00 a jueves 9:00; desde las 10:30 serían 22,5 h = $ 36.000. Se sostiene como "3 días" de elevador ocupado. No tocar; tenerlo claro si alguien pregunta.
6. **Discos sin pastillas** · 25,3-27,6 s. Muchos mecánicos van a comentar que con discos nuevos van pastillas nuevas. No sumar otro renglón a la pantalla; se puede contestar en comentarios.
7. **"Acá dice." tapa el título "Discos de freno"** · 13,6-14,4 s. Se lee después. Si es fácil, bajar la burbuja sobre el dibujo del disco.
8. **Panel de Q5: 1,26 s para cuatro datos** · 42,3-43,5 s. El 0 se lee, el resto no. Sacar "Confirmados antes de venir: 3 de 3" o dejarlo así.
9. **"¿Y por qué no compraste el correcto acá a la vuelta?"** · 17-19 s. Objeción previsible a los 3 días; la contesta el carácter de Walter ("Pido otra", la mitad en internet). No tocar.
10. **Voces para oír primero:** "¿Esto de qué auto es?" (06-e: el STT oyó "autor"; suena dos veces y arma el remate) y "Avisale antes de que venga." (14-f, cortada antes de "Maxi").

## Verificado sin defectos
- **Cuadro 0:** TALLERES MECÁNICOS grande, escena en curso, Walter hablando y la caja legible.
- **Sin sonido:** se entiende. El 5 contra 4, "Sedán rojo 2009", el rótulo de plata, "No le sirve." / "Le sirve" y el llavero cuentan la historia.
- **Números:** lunes 9:00 a jueves 9:00 = 3 días; mano de obra $ 2.400 = 1 h 30 × $ 1.600, igual que 9:00 a 10:30; D4-256 / 4 y D5-280 / 5 iguales en caja, celular y tablet; SBC 4127 igual en patente y pantallas; turno "Jueves 9:00" igual al chip.
- **Textos:** tildes y voseo bien (Avisale, Dejalo, Mandanos, Elegí, Comentá). Sin rayas largas ni emojis.
- **Marcas y promesas:** ninguna marca; la tienda es genérica. El taller confirma, no la foto sola. La descripción aclara que aceptar piezas de afuera lo decide el taller.
- **Trato:** Walter se da cuenta solo y nadie se ríe de él; Óscar queda bien parado.
- **Solución:** parte 2 + cierre = 26,8 s de 51,5 (52 %). Se entiende qué se compra: presupuesto con código, foto, confirmación y turno.
- **Cierre:** PIEZA en la voz (17-b, "oyó: Comenta pieza"), en pantalla y en la primera línea de la descripción.
- **Repetición:** no encontré este chiste en los Hechos de `taller-*`. El elevador parado ya fue el dolor de `taller-esta-pronto`, `taller-quien-autorizo` y `taller-el-repuesto`: no publicar pegado a los dos últimos.
- **Portada:** "La traje yo. / ¿Le sirve?" cumple; solo le toca el punto 1.

**¿Se lo manda un dueño a otro?** Sí. "Dejalo arriba. A mí no me molesta." es la frase que todo taller escuchó, y la llave con el sedán rojo remata sin explicar nada.
