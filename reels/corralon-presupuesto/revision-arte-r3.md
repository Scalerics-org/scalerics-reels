# corralon-presupuesto · revisión de arte, ronda 3 (director de arte independiente)

Material: `renders/corralon-presupuesto-final.mp4` (45,01 s, 1080x1920, 30 fps) y `portada.png`.
Cuadros cada 0,25 s con el tiempo impreso en `renders/qa-arte-r3/q/fNNNN.jpg` (t = (N-1)·0,25 s) y hojas
`renders/qa-arte-r3/hoja01..06.jpg` (8 s cada una); 28 cortes (scene>0,2) cuadro a cuadro (30 fps, -0,13/+0,1 s) en
`renders/qa-arte-r3/cortes/c_<t>.jpg`, agrupados en `cortes/G_g_aa..ad.jpg`; cuadros a tamaño real y recortes en
`renders/qa-arte-r3/m/` (t_<seg>.jpg, par1.jpg, par2.jpg, z35.jpg, zc.jpg, j12.jpg, portada-par.jpg).

Cortes: 2,77 · 4,20 · 4,67 · 5,13 · 5,60 · 6,30 · 8,10 · 9,73 · 12,07 · 14,93 · 15,43 · 17,60 · 19,37 · 20,40 · 25,17 ·
26,13 · 27,43 · 28,47 · 29,70 · 31,33 · 32,13 · 34,10 · 35,00 · 36,67 · 39,07 · 39,97 · 40,77 · 41,50.
Ningún cuadro negro (blackdetect: 0), ninguna pantalla lisa, ningún texto fantasma antes de tiempo; el último cuadro
no es negro.

## ALTA
Ninguno.

## MEDIA

1. **35,00-36,67 s (Q4b, "Compró. Con un botón.") · el chaleco navy atraviesa la camisa crema en el hombro derecho
   de Gustavo.** `m/z35.jpg`, `m/zc.jpg`, `m/t_35.3.jpg`. Debajo del cuello, a la izquierda de la pantalla
   (x ~330-430, y ~1250-1400), una mancha navy con borde serruchado sobre la manga crema: se lee como ropa rota o
   geometría que se cruza, durante 1,7 s y en plano medio. En P1 (0-2,8 s) y en el cierre el chaleco se ve bien, así
   que es la pose/ángulo de este plano. Arreglo: inflar un poco el chaleco (o bajar el hombro/brazo) en esa pose, o
   subir la cámara para que ese hombro quede detrás del mostrador.

## BAJA

2. 12,07 s · salto de eje en P4: Mónica pasa de primer plano a la izquierda (cerca, peón a la derecha) a figura
   chica en el centro, más lejos, y el peón desaparece. `m/j12.jpg`, `cortes/c_12.0667.jpg`. Es un corte a un ángulo
   frontal, se entiende, pero "retrocede" en el espacio. Si se toca: que el segundo plano arranque más cerca o que el
   primero termine con ella más atrás. (Ya estaba en r2, no se había marcado.)
3. 4,67-5,13 s (P2b) y 25,17-26,13 s (Q1g) · la cinta/lista pasa por DETRÁS de la franja verde del borde del mostrador
   (la franja tapa un renglón: el 7 en Q1g, un tramo de la cinta en P2b), cuando en P1 la lista pasa por delante.
   `m/t_5.0.jpg`, `m/t_25.95.jpg`. Lámpara fuera de la cara y cinta al centro (r2 #4 arreglado).
4. 35,00-36,67 s · el lápiz de carpintero sale de la sien de Gustavo sin oreja visible (parece clavado en la cabeza).
   `m/t_35.3.jpg`.
5. 39,07 → 39,97 s · la burbuja "Ya sé." salta de arriba-centro (primer plano) a abajo-derecha ("Ya sé. Es mi
   camión.", plano por encima del hombro). Es cambio de plano y la cola apunta bien en los dos; solo se nota el salto.
6. 15,00-15,40 s (P4p) · la guía de "con otro" termina en el brazo del peón (no en la cabeza de Gustavo: r2 #6
   arreglado), pero el peón queda con medio cuerpo cortado por el borde derecho. `m/par1.jpg`.
7. 41,50-44,97 s (cierre) · las manos de Gustavo tocan/cortan el borde de abajo. `m/t_44.5.jpg`. Cara entera, tarjeta y
   scalerics.com legibles.
8. 19,37-20,40 s (P6i) · en la hoja tachada, "Obra gris · 86 renglones" y los renglones quedan en ~24-30 px. Son
   secundarios: el TOTAL tachado y "igual 1.260.000" se leen bien.
9. Letrero "MATERIALES GUSTAVO" tapado por la cabeza en P5, Q5g y cierre (aceptado en r2).

## Portada
`m/portada-par.jpg`: fondo limpio (sin subtítulos ni burbujas), Gustavo entero y Mónica de 3/4 llenando la mitad de
arriba, sello "CORRALONES" en verde, "Sábado, 10:00." + "¿Me pasás presupuesto?" grandes y sin pisar caras; en el
recorte 4:5 (y 285-1635) entran sello, caras y gancho completos. Mónica tiene el pelo de atrás cortado por el borde
derecho: aceptable. Sin defectos.

## Defectos de r2

| # r2 | Defecto | Estado r3 |
|---|---|---|
| 1 | Tablet llena en Q1g → vacía en el primer plano | Arreglado (ficha vacía "$ 0" en Q1g; se llena en Q1t) |
| 2 | Gustavo cortado por el borde en Q1g | Arreglado (cara entera, `m/t_25.95.jpg`) |
| 3 | "Ya sé. Es mi camión." parece del peón | Arreglado (primer plano + burbuja con cola a su nuca; Mónica fuera) |
| 4 | Lámpara en el ojo, P2b vacío | Arreglado (lámpara a la izquierda, cinta al centro); queda BAJA 3 |
| 5 | Manos sueltas de Tito en el contraplano | Arreglado (son las manos de Gustavo, cruzadas, `m/par1.jpg`) |
| 6 | Guía de "con otro" pegada al pelo | Arreglado (termina en el peón); BAJA 6 |
| 7 | P6i no se lee camión | Arreglado (volante, espejo, tablero) |
| 8 | Tito gorro/cuello | Mejorado; el cuello fino es el estilo de todos |
| 9 | Dorso negro de la tablet | Arreglado (no aparece) |
| 10 | Párpados "dormido" en P1 | Arreglado (ojos abiertos, ceja arriba) |
| 11 | Letreros tapados | Sin cambio, aceptado (BAJA 9) |
| 12 | Astilla en el casco del peón | Arreglado |
| 13 | Portada | OK |
| 14 | Mónica chica al arrancar P4 | Igual, aceptable |

## Veredicto
**Sin defectos ALTA: se puede entregar.** Queda 1 MEDIA (el chaleco que atraviesa la camisa en Q4b, 35,0-36,7 s),
barato de corregir si hay un render más; si no, no frena la entrega. Los 7 MEDIA de r2 quedaron arreglados.
