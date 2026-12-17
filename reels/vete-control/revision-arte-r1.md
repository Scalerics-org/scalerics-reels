# vete-control · revisión de arte, ronda 1 (17-12)

Sobre `renders/vete-control-final.mp4` (1080x1920, 30 fps, 53,667 s). Método: cuadros cada 0,25 s
(`renders/qa-arte-r1/f/`, hojas en `renders/qa-arte-r1/hojas/h01-h09.png`), 31 cortes detectados con `scdet`
(+ el iris de 27,6) mirados cuadro por cuadro de -3 a +4 cuadros (`renders/qa-arte-r1/cortes/cNN_<t>.png`, agrupados en
`g00-g07.png`) y cuadros a resolución completa en `renders/qa-arte-r1/full/` y recortes (`entra.png`, `q2mano.png`,
`cejas.png`, `rasca.png`, `par_*.png`).

**Veredicto: no se entrega así.** 2 defectos de gravedad alta (Gerardo atraviesa a Bruno al entrar; Inés se pone el
otoscopio en su propia cara en el callback de Q4c) y varios de media.

## ALTA

1. **8,50-8,90 · Gerardo entra atravesando a Bruno.** Bruno está parado junto al escritorio (P2, 8,44) y Gerardo entra
   por el mismo lugar: durante ~0,4 s los dos cuerpos se funden (8,75: el pelo castaño de Bruno sale de la pelada de
   Gerardo, la mano de Bruno con la agenda sale del costado de Gerardo, el brazo navy de Bruno entre Coco y el pecho de
   Gerardo) y después Bruno desaparece de la escena. Además el globo "Doctora, volvió lo del oído." aparece a 8,65 con
   Bruno todavía en cuadro y la cola apuntando hacia él (se lee como si hablara Bruno).
   Cuadros: `renders/qa-arte-r1/full/t8.75.png`, `renders/qa-arte-r1/entra.png`, `renders/qa-arte-r1/cortes/c06_8.46667.png`.
   Arreglo: en P2 sacar a Bruno de la trayectoria (que en 8,44 ya esté en BR_P junto a la puerta corrido a un costado, o
   que salga de cuadro antes de 8,49), o cambiar la cámara de P2 para que Gerardo entre por un lado donde no haya nadie;
   que el globo de Gerardo arranque cuando Gerardo ya está en cuadro y es el único candidato a la cola.

2. **46,47-48,40 · Q4c: Inés se mete el otoscopio en su propia cara.** En el plano que tiene que cerrar la historia
   ("Ahora sí. Está bien.") la mano de Inés tapa su nariz y su ojo, la cabeza del otoscopio queda delante de su ojo
   izquierdo y el cono apunta a su sien; la oreja de Coco está lejos, a la derecha. Se lee como que se está mirando el
   ojo a sí misma o hurgándose la nariz. Además las cejas flotan sobre el flequillo (ver 6) y la cabeza de Coco queda
   cortada en el borde derecho.
   Cuadros: `renders/qa-arte-r1/full/t46.75.png`, `renders/qa-arte-r1/par_44.9_48.0.png` (derecha), `renders/qa-arte-r1/cejas.png`
   (derecha), `renders/qa-arte-r1/cortes/c29_46.4667.png`.
   Arreglo: el brazo de Inés extendido hacia Coco (mano a 25-30 cm de su cara), cono del otoscopio dentro de la oreja de
   Coco (lookAt ya está: falta mover la mano/IK, no solo rotar la herramienta), y la cámara de KI2/Q4c desde el lado de
   Coco (3/4 por detrás de la oreja) para que se vea "Inés mira el oído de Coco" con las dos caras en cuadro y sin cortes.

## MEDIA

3. **9,26-10,97 · P2c: el globo tapa la cabeza de Coco** justo en el primer plano del oído. A 9,25-9,5 los ojos de Coco
   quedan detrás del globo "Doctora, volvió lo del oído." (solo se ve el hocico) y durante todo el plano el globo corta
   la cabeza y las orejas. A la derecha asoma la cara de Gerardo pegada al hocico de Coco con la ceja gris saliendo de la
   cara como un caño (9,25).
   Cuadros: `renders/qa-arte-r1/full/t9.25.png`, `renders/qa-arte-r1/full/t10.25.png`.
   Arreglo: bajar la cámara de P2c o el encuadre (Coco más abajo, cabeza en y ~650-900) o subir el globo a y ~150; abrir
   la cámara o correrla a la izquierda para que no entre media cara de Gerardo en el borde.

4. **10,0-10,6 (y 14,0-14,5) · el rascado de Coco no se lee.** La pata de adelante levantada es un cilindro recto pegado
   al collar, separado de la pata de abajo (se ve el corte entre segmentos) y no llega a la oreja; con los ojos cerrados
   y la lengua parece que se tapa el pecho con un caño. Sin la oreja visible (tapada por el globo, punto 3) no se entiende
   "se rasca el oído".
   Cuadros: `renders/qa-arte-r1/full/t10.25.png`, `renders/qa-arte-r1/rasca.png`.
   Arreglo: que la punta de la pata (la "mano") llegue a la base de la oreja, con la cabeza inclinada HACIA la pata (la
   oreja baja hacia la pata), plano un poco más abierto con la oreja libre del globo; si no sale, reemplazar el rascado
   por la sacudida de cabeza con orejas (que sí se lee) + un rótulo-sonido de rascado.

5. **2,50-3,26 · 4,13-4,80 · 13,97-15,81 · Inés de espaldas cuando habla.** En "¿Pancho?", "¿Luna?" y "Se le veía." (el
   remate) la cámara está casi detrás de su cabeza: se ve una bola de piel con el flequillo y la oreja en el medio y un
   solo ojo en el borde derecho; parece una cabeza sin cara. En el remate "Se le veía." pierde la expresión.
   Cuadros: `renders/qa-arte-r1/par_0.0_2.75.png` (derecha), `renders/qa-arte-r1/cortes/c01_2.5.png`,
   `renders/qa-arte-r1/cortes/c10_14.5.png`.
   Arreglo: girar la cámara de esos contraplanos ~60-70° hacia el frente de Inés (3/4 de frente, que se vean los dos ojos y
   la boca) o girar a Inés hacia la cámara; en P2f (remate) mejor de frente.

6. **40,1-43,3 y 46,5-48,4 · cejas de Inés flotando sobre el flequillo.** Cuando levanta las cejas (Q3 "Traelo hoy.",
   Q4c) los palitos de las cejas se dibujan encima del pelo, como dos rayitas pegadas al flequillo.
   Cuadros: `renders/qa-arte-r1/cejas.png`, `renders/qa-arte-r1/par_38.75_41.75.png` (derecha).
   Arreglo: limitar la subida de cejas de Inés para que queden debajo del flequillo, o que se oculten (depthTest normal /
   renderOrder) cuando quedan detrás del pelo.

7. **19,70-21,69 y 48,40-49,73 · Gerardo de espaldas con Bruno "saliéndole" de la cabeza.** En "¿Y si se le ve bien, no
   vengo?" y en el "Se le veía." final la cámara está detrás de Gerardo: se ve sobre todo la nuca pelada, el ojo y la boca
   en el borde izquierdo, y detrás asoma la cabeza de Bruno (pelo castaño y un ojo) pegada a la de Gerardo: parece una
   cabeza doble. El último "Se le veía." es el remate del remate y no se le ve la cara.
   Cuadros: `renders/qa-arte-r1/par_20.0_23.25.png` (izquierda), `renders/qa-arte-r1/par_49.0_50.5.png` (izquierda),
   `renders/qa-arte-r1/cortes/c12_19.7.png`, `renders/qa-arte-r1/cortes/c30_48.4.png`.
   Arreglo: contraplano de Gerardo 3/4 de frente (cámara del lado de Inés), y Bruno fuera de esa línea (o fuera de cuadro).

8. **27,60-29,73 · Q1: Bruno invisible detrás de Gerardo.** En el plano de dos de la parte 2 no se ve a Bruno: solo una
   tablet negra que flota detrás de la cabeza de Gerardo. Gerardo queda cortado en el borde derecho todo el plano.
   Después, en 29,73-30,69, la nuca gris de Gerardo queda pegada a la cara de Bruno en el borde izquierdo.
   Cuadros: `renders/qa-arte-r1/par_29.0_29.8.png`, `renders/qa-arte-r1/cortes/c17_27.6.png`, `renders/qa-arte-r1/cortes/c18_29.7333.png`.
   Arreglo: Bruno a la derecha de Gerardo con aire entre los dos (o cámara más abierta/más a la izquierda) para que se lo
   vea con la tablet; en Q1c sacar a Gerardo del cuadro o alejarlo.

9. **15,81-19,70 (y 10,97-13,95, 44,77-45,50) · planos de dos con Gerardo cortado.** Gerardo queda con media cabeza fuera
   del borde derecho en casi todos los planos de mesa (P2d, P4, Q4f), y en P4 (16,5) Bruno asoma detrás de él con la
   agenda (amontonamiento en el borde).
   Cuadros: `renders/qa-arte-r1/par_6.75_16.5.png` (derecha), `renders/qa-arte-r1/hojas/h03.png`.
   Arreglo: correr la cámara KD/KF ~0,3 m a la derecha (o el target) para que Gerardo entre entero, o acercar a Gerardo
   a la mesa.

10. **33,45-33,65 · Q2: la mano de Gerardo le pega en el hocico a Coco** (la nota del constructor): al abrir el cajón la
    mano izquierda baja y queda cerrada sobre la nariz de Coco, como un puñetazo; a 35,9 sí se lee como caricia en la
    cabeza.
    Cuadros: `renders/qa-arte-r1/q2mano.png` (tercer recorte), `renders/qa-arte-r1/par_31.0_33.5.png` (derecha).
    Arreglo: que la mano izquierda vaya a la manija del cajón (no a la altura de Coco) o correr a Coco 20-30 cm a la
    derecha/atrás en Q2.

11. **30,69-32,99 y 33,64-35,79 · insertos de celular con media pantalla vacía.** En Q1i el último tercio de la pantalla
    está vacío; en Q2i, hasta que entra la respuesta (34,56), más de la mitad está vacía, y después queda ~35 % vacío.
    Cuadros: `renders/qa-arte-r1/par_31.0_33.5.png` (izquierda), `renders/qa-arte-r1/par_34.5_35.9.png` (izquierda).
    Arreglo: acortar el celular (alto de la pantalla al contenido) o subir el tamaño de los mensajes; en Q2i mostrar la
    respuesta antes o el "escribiendo…".

## BAJA

12. **22,90-24,50 · P4d:** la mano de Bruno tapa "Coco · control" casi todo el plano y la cabeza de Bruno queda cortada
    arriba; la cruz roja se ve ~0,5 s. La letra de la agenda 3D es chica (~25-30 px).
    `renders/qa-arte-r1/par_20.0_23.25.png` (derecha). Arreglo: mano a la derecha de la línea, birome desde abajo; mantener
    la cruz terminada 0,3 s más antes de P4e.
13. **24,50-25,40 · P4e:** el encogimiento de hombros de Bruno, de perfil y en plano medio, casi no se ve. Arreglo: plano
    más cerrado de frente, hombros +0,25.
14. **43,30-44,17 · Q4:** el plano que repite el cuadro 0 corta a Inés en el borde izquierdo (en el cuadro 0 entraba
    entera). `renders/qa-arte-r1/cortes/c25_43.3.png`. Arreglo: misma cámara que el cuadro 0.
15. **51,8-53,67 · cierre:** el push-in corta la cara/pelo de Inés en el borde izquierdo y la tarjeta queda pegada al borde.
    `renders/qa-arte-r1/par_52.5_25.75.png` (izquierda). Arreglo: menos push-in o Inés centrada.
16. **30,69-32,99 · Q1i:** las horas de los mensajes ("18:12", "21:00") son de ~28-30 px. Arreglo: 34-36 px o sacarlas.

## Lo que está bien
Cuadro 0 (VETERINARIAS + chip + mesa vacía, Inés y Bruno enteros); el título sale antes del primer globo; colas de los
globos de P1 bien dirigidas; P1g con la plata legible; cartel "Una automatización más tarde…" (sin Scalerics, letras que
rebotan, iris desde Coco sin cuadro vacío); panel de Q3 grande y legible; contador 6 → 20 de 22; tarjeta de cierre
legible; ortografía de globos y carteles sin errores; fechas consistentes (jueves 26/11, domingo 29/11, jueves 3/12). Sin
cuadros negros ni texto fantasma en los cortes.
