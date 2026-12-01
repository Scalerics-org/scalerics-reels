# vete-castracion · revisión de director de arte · ronda 3

Sobre `renders/vete-castracion-final.mp4` (1080x1920, 30 fps, 47,87 s). Cuadros cada 0,25 s con el tiempo impreso en
`renders/qa-arte-r3/q/` (hojas `hoja01-08.png`, 6 s por hoja), cuadros a tamaño real en `full/t<seg>.png`, recortes en
`z-*.png`, y cuadro por cuadro (30 fps, 12 cuadros alrededor de cada corte, el número es el cuadro) de los 23 cortes
detectados (scene>0,2: 3,17 · 4,13 · 5,47 · 6,77 · 10,20 · 12,60 · 13,80 · 14,90 · 16,00 · 18,93 · 19,47 · 21,53 ·
24,87 · 26,03 · 28,30 · 29,80 · 30,80 · 32,00 · 33,53 · 35,53 · 39,13 · 40,10 · 44,00) en `cc/c<seg>.png` (agrupados en
`cc/g1-6.png`); tira del ronquido en `cc/ronq.png`, travelling a Coco en `cc/coco.png`. Portada en `portada-full.png` y
`portada-4x5.png`. Rutas relativas a `reels/vete-castracion/renders/qa-arte-r3/`.

Lo que está bien ahora: el remate final funciona (Toto entra trotando, se sienta a 0,7 m de Vero sin tocarla, cara
de frente dentro del collar, lengua afuera, "¡Guau!", Vero de 3/4 mirándolo con la boca abierta, 1,1 s sostenido:
`full/t43.3.png`); el primer plano del ronquido se lee (perro dormido de frente adentro del embudo, ojos cerrados,
nariz abajo, collar crema con borde verde que ya no se confunde con el auricular: `full/t17.5.png`); la portada entra
entera en el 4:5 con el sello a la izquierda y sin tapar el gorro; contraplano de Vero con la mano abierta y sin el
chip; Inés de cirugía con gorro de tela y cara que ya no se ve bizca; inserto PAPÁ DE COCO con el guante; QUIRÓFANO
entero en P5b; "¡Ay, mirá! ¡Ya entró!" ya no tapa a Toto; Vero sin ceño en la cocina; el ícono del video en la esquina;
cartel VETERINARIA INÉS entero en P1/P2/Q1; tarjeta de cierre de 3,0 s legible; ortografía correcta; sin texto
fantasma ni cuadros negros en ningún corte.

**Sobre el auricular del ALTA 2 (apoyado contra la pared de adentro del cono):** se lee bien. El teléfono navy queda
dentro del embudo, detrás de la oreja de Toto, con el teclado a cámara, sobre el crema del cono y lejos del borde
verde; no atraviesa ni el collar ni la cabeza de Toto (`z-ronq-cara.png`, `z-guante.png`). Lo que no cierra es la mano
que lo sostiene (defecto 1).

## Defectos

### ALTA (no se publica así)

Ninguno.

### MEDIA

1. **16,0-18,9 (y portada) · el guante de Inés flota dentro del cono, sin brazo** (`z-guante.png`, `z-ronq-cara.png`,
   `cc/ronq.png`). Un bulto blanco (la mano) agarra el auricular adentro del embudo, pero no se ve muñeca ni manga: el
   brazo tendría que atravesar la pared del cono, que está cerrada contra el cuello. Se lee como una mano suelta (o una
   pata de más) y además tapa la pantallita "VERO" del teléfono. *Arreglo:* sacar el guante y dejar el auricular solo,
   apoyado contra la pared interna (se entiende igual que Inés lo dejó ahí), o que el brazo entre por la boca ancha del
   cono pasando por encima del borde verde; correr el agarre a la punta de abajo para que se vea "VERO".
2. **15,9-19,0 y portada · franja rayada (moiré / z-fighting) al lado del marco de la puerta** (`z-raya.png`,
   también en `full/t17.5.png` x≈320-370 y 0-330 y en `full/t10.5.png` x≈285-310 y 530-600; en la portada x≈330-350
   y 380-580). Una tira vertical de rayitas grises entre el marco navy y la pared verde: Instagram la va a convertir en
   bloques. *Arreglo:* separar las dos caras coplanares (vidrio/marco contra la pared) 1-2 cm o sacar la geometría
   fina que queda de canto a la cámara.
3. **35,5-39,1 · plano "Bruno, ¿llamó alguien?" / "Nadie.": Inés sigue cortada por el borde izquierdo** (`full/t37.0.png`,
   `hoja06.png` 35,5-35,75, `hoja07.png`). Gorro y espalda tocan x=0 todo el plano; los primeros ~0,3 s (cuadros
   1066-1071, `cc/g5.png` última fila) solo Bruno chico detrás del mostrador; el guante sacado cuelga como un bulto
   blanco con flecos sobre la panza; el cartel queda "VETERINA" cortado a la derecha; 12 % de arriba negro y 20 % de
   abajo piso vacío. (r2 M13 parcial). *Arreglo:* cámara 120-150 px más a la izquierda y un poco más cerrada (Inés
   entera con aire a la izquierda), Inés ya en cuadro desde el corte, guante en la mano con los dedos a la vista.
4. **0-3,1, 4,1-10,2 y 23,8-28,3 · la mitad inferior del plano de recepción sigue muerta** (`full/t0.0.png`,
   `full/t5.5.png`, `full/t24.2.png`, `full/t27.0.png`): de y≈1100 a 1920 solo el frente navy del mostrador con la
   huella y el piso, en el cuadro 0 y en todo el montaje. (r2 M6 sin arreglar; la burbuja "¿Cómo está Toto?" llena el
   hueco solo de 0,5 a 1,4 s). *Arreglo:* bajar la cámara/inclinarla hacia arriba para que el borde del mostrador quede
   en y≈1450, o subir el encuadre para que los personajes ocupen y 600-1500.
5. **6,77-10,2 · 3,4 s de Bruno de nuca en "Sí. Dormido. Todavía."** (`hoja02.png`, `cc/g1.png` cuadros 203-208,
   `cc/g2.png` 300-305). La línea más cansada del montaje se dice sin cara: Bruno girado hacia la puerta, solo el pelo
   detrás del mostrador, y la pizarra cortada a la izquierda ("RUGÍAS · JUEVES") en el push-in. *Arreglo:* que Bruno
   gire de vuelta a cámara con "Sí." (cara hundida, ojos a medio cerrar) o un contraplano corto de su cara en
   "Todavía.".
6. **26,0-28,3 · Q1b: Vero no muestra el celular y el parante de la vidriera le parte la cara** (`full/t27.0.png`). El
   parante vertical pasa por su mejilla/oreja izquierda y el travesaño horizontal tapa las manos con el celular justo
   cuando dice "¡Ay, mirá!"; el guion pide que se lo muestre a Bruno por el vidrio. Además asoma un pedacito del cartel
   VETERINARIA INÉS al costado de la burbuja (cuadros 781-783 entero y después cortado, `cc/g4.png`). *Arreglo:* Vero
   30-40 cm a la derecha (cara en un paño libre) con el celular levantado a la altura de la cara; burbuja que tape el
   cartel entero o cartel corrido.

### BAJA

7. 3,17-4,13 · contraplano: la cara de Vero queda mitad detrás del parante (se ve un solo ojo) y asoma "VES" de la
   pizarra en la esquina superior izquierda; el auricular de Bruno queda delante del puño, no en la oreja
   (`full/t3.5.png`).
8. 15,85-15,97 (cuadros 476-479) · el auricular pasa por delante de la cara de Inés (antena sobre el ojo y la nariz)
   antes del corte al primer plano (`z-entrega.png`). Es un instante; mejor que la mano baje por debajo de la cara.
9. 19,47-20,0 · después del inserto, el teléfono ya no está en la mano de Inés (queda adentro del cono de Toto); el
   hombro de Bruno como franja en el borde izquierdo; en 20,3 la burbuja "Ahora el de Coco." pisa a medias el vinilo
   QUIRÓFANO y su cola apunta hacia arriba, a nadie (`cc/coco.png`).
10. 10,2-12,6 · general de la sala: "QUI" cortado a la derecha y Bruno tocando el borde izquierdo (`full/t10.5.png`).
    Mejoró mucho de tamaño (r2 M8 parcial).
11. 1,5-2,2 / 7,3-7,9 / 10,2-11,2 · burbujas del tamaño de la frase entera con medio globo vacío ("Vero.", "Sí.",
    "Doctora.") (`hoja01.png`, `hoja02.png`, `full/t10.5.png`).
12. 4,1-7,5 · la señora de la transportadora sigue leyéndose como un señor y queda cortada por el borde derecho
    (`full/t5.5.png`).
13. 28,3-29,8 y 33,5-35,5 · panel con ~15 % inferior en blanco y franja verde lisa debajo (`full/t29.2.png`).
14. 44,0 · Toto pasa del piso a estar sentado en el mostrador en el cierre sin transición (decisión del constructor).
15. 44,0-47,87 · la huella del frente del mostrador asoma cortada debajo de la caja de scalerics.com; 30 % de arriba
    del cierre es pared vacía (`full/t45.5.png`). Pelo de Inés todavía algo casquete.
16. Labio superior rojo de Vero (y de Inés) como una barra más ancha que la boca: se lee como bigote en los primeros
    planos (`z-vero-cocina.png`, `full/t43.3.png`). Cuello de Vero fino y largo; el "¡Guau!" tapa la cara de Bruno en
    el remate (solo se le ven los ojos), así que su media sonrisa no se ve (`full/t43.3.png`).

## Defectos de la ronda 2

| r2 | Defecto | ¿Arreglado? | Nota |
|---|---|---|---|
| 1 ALTA | Remate final sin verse, Toto atraviesa a Vero | **Sí** | Separados, cara de Toto a cámara, "¡Guau!", 1,1 s |
| 2 ALTA | Ronquido ilegible, auricular atraviesa el collar | Sí (con un MEDIA) | Cara legible y auricular adentro sin atravesar; el guante flota sin brazo (defecto 1) |
| 3 ALTA | Portada: sello cortado en 4:5, tapa el gorro | **Sí** | Sello a 350 px, sujeto a la derecha; queda la franja rayada (defecto 2) |
| 4 | Bruno sin teléfono a la vista, boca-bigote | Sí | Auricular entero con "VERO" en el montaje; cuello sigue largo |
| 5 | Cartel y pizarra cortados | Parcial | Entero en P1/P2/Q1; pizarra cortada en el push-in de 14:00, cartel en Q4b (defectos 3 y 5) |
| 6 | Mitad inferior del cuadro 0 muerta | **No** | Defecto 4 |
| 7 | Contraplano 0,53 s con fallas | Sí | 0,95 s, sin chip, mano abierta; Vero mitad tapada por el parante (defecto 7) |
| 8 | General de la sala chico | Parcial | Más grande; QUI y Bruno al borde (defecto 10) |
| 9 | Inés bizca, gorro casco, barbijo anillo | Sí | Gorro de tela, cara bien; el barbijo bajo todavía parece cuello, menor |
| 10 | PAPÁ DE COCO sin mano | Sí | Guante dibujado |
| 11 | QUIRÓFANO cortado en P5b | Sí | |
| 12 | Burbuja tapa a Toto en Q1b | Sí | Vero sigue sin mostrar el celular (defecto 6) |
| 13 | Plano "¿llamó alguien?" | Parcial | Inés sigue cortada por la izquierda, guante bulto (defecto 3) |
| 14 | Vero con ceño | Sí | |
| 15 | Burbujas con hueco | No | Defecto 11 (no tocado a propósito) |
| 16 | Señora parece señor | No | Defecto 12 |
| 17 | Hombro de Bruno en el travelling | No | Defecto 9 |
| 18 | Ícono de pausa tapa a Toto | Sí | |
| 19 | Panel con blanco abajo | No | Defecto 13 |
| 20 | Toto piso → mostrador | No | Defecto 14 (a propósito) |
| 21 | Huella cortada, pelo casquete | No | Defecto 15 |
| 22 | Aro como diente, cuello fino | Parcial | El aro ya se lee como aro; cuello igual (defecto 16) |

## Veredicto

**Sin defectos de gravedad ALTA: se puede entregar desde lo visual.** Los tres ALTA de r2 quedaron resueltos: el
remate final ahora remata, el primer plano del ronquido se lee y el auricular apoyado contra la pared interna del cono
se entiende y no atraviesa nada, y la portada entra en el 4:5. Quedan 6 MEDIA. Los que más se notan son el guante que
flota sin brazo dentro del cono en el remate de la parte 1 y la franja rayada junto a la puerta, que también sale en
la portada. Los otros son de encuadre: Inés cortada en Q4b, la mitad inferior muerta en la recepción, Bruno de nuca en
"Todavía." y Vero detrás del parante en Q1b. Si hay tiempo para una corrección corta, conviene arreglar los defectos 1
y 2, que se resuelven en el 3D sin tocar los tiempos. De los 22 de r2 hay 11 arreglados, 4 parciales y 7 sin arreglar.
Los que siguen sin arreglar son el r2 6, que pasa a MEDIA 4, y seis BAJA, casi todos dejados a propósito por el
constructor.
