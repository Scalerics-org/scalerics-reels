# vete-castracion · revisión de director de arte · FINAL (sobre el render final)

Sobre `renders/vete-castracion-final.mp4` (1080x1920, 30 fps, 47,37 s). Material en `renders/qa-arte-final/`:
- `q/hoja01-08.png`: cuadros cada 0,25 s con el tiempo impreso (6 s por hoja).
- `full/t<seg>.png`: 31 cuadros a tamaño real. `mid/` los mismos a 540 px, y `m1-m11.png` los agrupan de a 3 o 4.
- `cortes/c<cuadro>.png`: cuadro por cuadro (30 fps, 4 antes y 4 después) de los 23 cortes detectados (scene>0,2: 3,17 ·
  4,07 · 5,33 · 6,60 · 9,97 · 12,40 · 13,60 · 14,67 · 16,10 · 18,67 · 19,20 · 21,27 · 24,60 · 25,80 · 28,03 · 29,53 ·
  30,53 · 31,73 · 33,27 · 35,27 · 38,87 · 39,83 · 43,73). Están agrupados en `cortes/g1-g6.png`.
- Recortes: `z-ronq.png` (primer plano del ronquido), `z-195.png`, `z-203.png`, `z-265.png` (Q1b), `z-442.png` (cierre) y
  `z-puertas.png` (la franja junto a la puerta, en la portada y a los 17,5 s).
- `risa-boca.png`: la boca de Vero a 15 fps entre 42,7 y 43,7 s.
- `portada-full.png`, `portada-4x5.png` y `portada-par.png`: la portada entera y recortada a 4:5.

## Lo que se verificó de la corrección final

- **Guante dentro del cono (r3 M1): arreglado.** En el primer plano (16,1-18,9) no hay ninguna mano adentro del embudo. El
  auricular navy queda solo, apoyado contra la pared interna detrás de la oreja de Toto, con el teclado a la vista y la
  pantallita "VERO" visible a medias. Nada atraviesa el collar ni la cabeza (`z-ronq.png`). En el corte 483 el guante sale
  antes de que entre el primer plano (`cortes/g3.png`). En la portada tampoco hay guante.
- **Franja rayada / z-fighting (r3 M2): arreglada.** El marco de la puerta queda limpio en la portada y a los 17,5 s
  (`z-puertas.png`), y también en los generales de la sala (10,0-12,4 y 14,7-16,1).
- **Q4b "Bruno, ¿llamó alguien?" / "Nadie." (r3 M3): arreglado.** Inés entra entera, con aire a la izquierda, y está en cuadro
  desde el corte (`cortes/g5.png`, corte 1058). Bruno se ve de frente o de 3/4 con la cara legible (`m6.png`). Quedan
  menores: "VET" del cartel cortado a la derecha, el guante que cuelga sobre la panza y la franja de arriba oscura.
- **Bruno en "Sí. Dormido. Todavía." (r3 M5): arreglado.** Tiene la cara a cámara, hundido y con los ojos a media asta,
  toda la línea (`hoja02.png`, 7,0-10,0).
- **Q1b (r3 M6): arreglado.** La cara de Vero queda en un paño libre del vidrio, con el celular levantado al lado de la cara
  (`z-265.png`). Asoma todavía una "s" del cartel detrás de la burbuja (BAJA).
- **Risa del remate (42,84-43,68): sincroniza.** Por audio, el ladrido entra en ~42,66, la risa va de ~42,88 a 43,22 y la
  voz del cierre arranca en ~43,8. La boca de Vero está abierta y cambia de apertura en toda la ventana (42,7-43,7,
  `risa-boca.png`), y cierra hacia 43,7. Se lee como risa y no hay boca quieta mientras suena. El constructor avisa que la
  boca es la de la toma Leda y no la de la Callirrhoe definitiva, pero a ojo la diferencia no se nota.
- **Panel / tablet:** "Pacientes de hoy · 6" se lee bien, con los estados correctos (Toto "En cirugía" a las 11:00,
  "Despertando" a las 15:30 y Coco que pasa a "Despertando" con "Aviso a Julio enviado · con video"). El aviso de las
  17:00 está completo.
- **Cortes:** los 23 están limpios. No hay cuadros negros, ni texto fantasma, ni pops de objetos, ni cuadros a medio
  cargar. El cartel verde de 21,27 arranca con las letras rebotando y sale con un iris a la recepción (23,25), sin hueco
  negro.
- **Cuadro 0:** "VETERINARIAS" en grande, el chip de la hora, el teléfono sonando, Bruno, Toto y Vero en la vereda.

## Defectos

### ALTA (no se publica así)

Ninguno.

### MEDIA

1. **0-3,1 · 4,1-10,0 · 23,6-28,0 · 39,8-40,3 · la mitad inferior del plano de recepción sigue muerta** (`full/t0.0.png`,
   `m1.png`, `hoja01.png`, `hoja05.png`, `cortes/g6.png` corte 1195). Entre y≈1100 y 1920 solo se ve el frente navy del
   mostrador con la huella y el piso, también en el cuadro 0. Es el r3 M4, que el constructor dejó sin tocar a propósito.
   No es un error de render: el plano es correcto y legible, pero desperdicia el 40 % de la pantalla en el plano que más
   se repite.

### BAJA

2. 3,17-4,07 · contraplano: Vero queda con un ojo detrás del parante y asoma "VES" de la pizarra arriba a la izquierda
   (`m1.png` centro). Es el r3 7.
3. 19,2-20,5 · en el general, el teléfono sigue adentro del cono de Toto, aunque el inserto anterior lo mostró en la mano de
   Inés ("PAPÁ DE COCO"). Además, Bruno queda cortado por el borde izquierdo, y la cola de la burbuja "Ahora el de Coco."
   apunta arriba a la izquierda, a nadie, cuando Bruno ya salió de cuadro (20,0-20,4) (`m11.png`, `m4.png`). Es el r3 9.
4. 10,0-12,4 · general de la sala: "QUI" cortado a la derecha y Bruno tocando el borde izquierdo (`mid/ines-1010.png`). Es
   el r3 10.
5. 1,5-2,2 · 7,0-7,6 · 10,25-11,0 · burbujas del tamaño de la frase entera, con medio globo vacío ("Vero.", "Sí.",
   "Doctora."). Es el r3 11. Entre 2,0 y 3,0 la burbuja "Vero. / Te estoy viendo." queda pegada debajo del chip
   VETERINARIAS (ya lo anotó el constructor).
6. 4,1-7,5 · la señora de la transportadora sigue leyéndose como un señor y queda cortada a la derecha. Es el r3 12.
7. 28,0-29,5 · 33,3-35,2 · el panel deja ~15 % en blanco abajo, con una franja verde lisa debajo. Es el r3 13.
8. 25,8-28,0 · una "s" del cartel VETERINARIA INÉS asoma a la derecha de la burbuja "¡Ay, mirá! ¡Ya entró!" (`z-265.png`).
9. 35,3-38,8 · en Q4b, el guante sacado cuelga como un bulto blanco con flecos sobre la panza de Inés, "VET" queda cortado a
   la derecha y el ~10 % de arriba es negro (`m6.png`).
10. 43,73 · Toto pasa del piso a estar sentado en el mostrador del cierre sin transición (decisión del constructor). En el
    cierre, el pelo de Inés sigue algo casquete y el labio rojo se ve como una barra (`z-442.png`). Son el r3 14-16.
11. Portada · en el recorte 4:5 (y 285), el borde de arriba del gorro de Inés toca la línea de corte
    (`portada-4x5.png`). El gancho, el sello y la escena entran enteros. No hay franja rayada, guante ni texto del video
    asomando.

## Defectos de la ronda 3

| r3 | Defecto | ¿Arreglado? | Nota |
|---|---|---|---|
| M1 | Guante flota en el cono sin brazo, tapa "VERO" | **Sí** | Auricular solo y "VERO" a medias a la vista; tampoco en la portada |
| M2 | Franja rayada / z-fighting junto a la puerta | **Sí** | Limpio en el video y en la portada |
| M3 | Q4b: Inés cortada por la izquierda | **Sí** | Entera desde el corte; queda guante colgando y "VET" cortado (BAJA 9) |
| M4 | Mitad inferior muerta en la recepción | No | Sin tocar a propósito (MEDIA 1) |
| M5 | Bruno de nuca en "Todavía." | **Sí** | Cara a cámara toda la línea |
| M6 | Q1b: Vero tapada por el parante, sin mostrar el celular | **Sí** | Paño libre y celular a la cara; asoma una "s" (BAJA 8) |
| B7 | Contraplano: Vero detrás del parante, "VES" | No | BAJA 2 |
| B8 | Auricular por delante de la cara de Inés (15,85) | Sí | No se ve en los cuadros del corte 483 |
| B9 | Teléfono adentro del cono después del inserto | No | BAJA 3 |
| B10 | General de la sala: QUI y Bruno al borde | No | BAJA 4 |
| B11 | Burbujas con hueco | No | BAJA 5 |
| B12 | La señora parece un señor | No | BAJA 6 |
| B13 | Panel con blanco abajo | No | BAJA 7 |
| B14 | Toto pasa del piso al mostrador | No | A propósito (BAJA 10) |
| B15 | Huella bajo la caja, pelo casquete | Parcial | La caja de scalerics.com ya no deja asomar la huella; el pelo sigue igual |
| B16 | Labio como bigote, "¡Guau!" tapa a Bruno | Parcial | El "¡Guau!" ya deja ver los ojos de Bruno; el labio sigue igual |

## Veredicto

**Sin defectos de gravedad ALTA: se puede entregar desde lo visual.** De los 6 MEDIA de r3 quedan 5 arreglados en el
render final: el guante del cono, la franja de z-fighting, el encuadre de Q4b, la cara de Bruno y Vero en Q1b. No hay
interpenetraciones, caras rotas, texto cortado o ilegible, ni cuadros vacíos o negros. Los 23 cortes están limpios y la
boca de Vero se mueve durante la risa del remate. Queda un solo MEDIA, la mitad inferior muerta de la recepción, que el
constructor dejó así a propósito y que no impide publicar. Los BAJA son cosméticos de encuadre y de modelado, y casi
todos vienen de rondas anteriores.
