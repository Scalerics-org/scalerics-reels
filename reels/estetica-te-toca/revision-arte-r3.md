# Revisión de arte · ronda 3 · estetica-te-toca

Revisor independiente (director de arte + escucha rápida). Sobre `renders/estetica-te-toca-final.mp4` (1080x1920, 30 fps, 42,52 s).
Método: 170 cuadros cada 0,25 s (`sheets/sNN.png`, 6 s por hoja), cuadro por cuadro a 30 fps alrededor de los 23 cortes detectados con
`select=gt(scene,0.3)` (4,03 · 6,57 · 7,57 · 9,17 · 11,00 · 12,70 · 13,43 · 15,20 · 16,07 · 18,63 · 21,60 · 22,93 · 23,57 · 24,50 · 26,67 · 28,07 ·
29,17 · 31,50 · 32,23 · 34,30 · 35,83 · 36,80 · 39,40) más el iris del cartel (20,2), y 23 cuadros a tamaño completo con recortes ampliados.
Carpeta: `/tmp/claude-0/-home-user-scalerics-reels/8ed9ad3f-a75e-56ef-b85e-33961c70d3de/scratchpad/qa-estetica-r3/`
(`f/NNNN.png` = t·4+1, `cuts/c_<t>.png` y `cuts/v1-v4.png`, `full/f_<t>.png`, recortes `full/zz*.png`, `portada-s.png`).

## Mediciones
| Medida | Valor | Vara |
|---|---|---|
| LUFS integrado | -14,0 | -14 ✓ |
| True peak | -3,3 dBFS | ≤ -1,5 ✓ |
| LRA | 5,7 LU | ✓ |
| Negros (blackdetect) | ninguno | ✓ |
| Silencios > 1 s a -45 dB | ninguno | ✓ |

## Defectos (ronda 3)

| # | Segundo | Gravedad | Defecto | Cuadro |
|---|---|---|---|---|
| 1 | 22,9-23,5 | media | Living: Carolina "sentada" con el torso saliendo de un bloque verde claro con dos franjas verdes (la manta). Ya no flotan zapatos, pero se lee como una caja/pouf de la que sale el torso, no como piernas tapadas. Dura ~0,6 s. | `full/f_23.2.png`, `full/zz4.png` |
| 2 | 6,6-9,1 | baja | Carolina de perfil (P3): la boca queda en el borde de la silueta de la cara, asomando apenas hacia afuera; un solo ojo. A tamaño celular pasa. | `full/zz1.png` (derecha) |
| 3 | 12,7-13,4 | baja | Push-in del martes: caras de Lorena y Vale enormes y cortadas; la boca de Lorena sale de la silueta un instante (0,7 s, en movimiento). Igual que r2 K. | `full/f_13.0.png`, `full/zz2.png` |
| 4 | 19,9-21,6 | baja | Q1 sin el chip de fecha "14 de marzo." del plan (P5/Q2/Q3/Q4 sí lo tienen). Se entiende por la ficha ("Visita del 14 de marzo"), pero rompe la serie de chips. | `full/f_21.2.png` |
| 5 | 32,2-35,8 / 36,6-39,4 | baja | Lorena con cejas inclinadas hacia adentro en "Que se casen tranquilas" y "Mirá vos. Sin casamiento.": se lee severa más que satisfecha (sonrisa solo al final de la línea, 39,0). | `full/f_32.5.png`, `full/f_37.0.png` |
| 6 | 4,0-6,6 | baja | Inserto de la ficha: plano 2D y la mitad de abajo es piso liso (r2 I, sin cambios). | `cuts/c_4.03.png` |
| 7 | 39,4-42,5 | baja | Cierre: corcho cortado arriba con la esquina de una participación verde asomando en el borde superior; ~210 px de navy vacío abajo. Dura 3,1 s (vara 2,5-3). | `full/f_40.0.png`, `full/f_41.8.png` |

Nada de geometría que atraviese personajes, ojos tapados, caras tapadas al hablar, texto fantasma, carteles semitransparentes,
texturas negras ni pops entre cortes. Ortografía y concordancia de todo texto visible: correctas (burbujas, rótulos, ficha, chat, panel, agenda,
cartel, tarjeta). Textos ≥ ~36 px (el más chico, "La ficha de cada clienta…" del cierre, ~39 px).

## Pendientes de r2

| r2 # | Defecto r2 | Estado r3 |
|---|---|---|
| A (alta) | Tablet se despega y atraviesa la cara de Vale en Q3 | **Arreglado**: la tablet queda en su pie todo Q3; la agenda llena va en inserto (31,5-32,2) (`cuts/v4.png`, `full/f_32.5.png`) |
| B (alta) | "7 limpiezas que no se hizo" y punto de la línea guía sobre la boca | **Arreglado**: "7 limpiezas perdidas · 7 × $ 1.800 · $ 12.600"; la línea guía termina en el pecho (`full/f_7.0.png`) |
| C | Lorena tuerta / boca fuera de la cara en el gabinete | **Arreglado**: dos ojos y boca dentro de la cara (`full/zz1.png` izq.) |
| D | Bocas fuera del contorno (Vale, Lorena, Carolina) | **Mayormente arreglado** (Vale y Lorena en recepción OK); queda Carolina de perfil (#2) y el push-in (#3), bajas |
| E | Piernas de títere en el living | **Parcial**: sin zapatos flotando; la manta-bloque se lee rara (#1, media) |
| F | Toalla-bloque, Carolina derecha en la camilla | Sin cambios visibles; ya no llama la atención en los planos nuevos (baja, no se relista) |
| G | Boca de Lorena detrás de la tablet | **Arreglado**: tablet más baja y al costado (`full/f_14.5.png`) |
| H | Q4 5,1 s en plano fijo | **Arreglado**: general → primer plano de Carolina (36,8) → primer plano de Lorena (37,5) |
| I | Ficha 2D y piso vacío | Igual (#6, baja) |
| J | Pared vacía sobre la ficha de la tablet | **Arreglado** (rótulo arriba desde el inicio del plano) |
| K | Push-in con caras cortadas | Igual (#3, baja) |
| L | Cierre: corcho cortado, franja navy, 3,4 s | **Mejoró** (3,1 s); queda #7, baja |
| M | Mechón suelto de Lorena | **Arreglado** (no aparece) |
| N | Dedos de Vale cortados | **Arreglado**: los dedos dentro de cuadro (`full/zz3.png`) |
| sonido #8 | Pau "Aviso enviado" vs. Pau en la agenda; "Lu y Diego 10/01" | **Arreglado**: 12:00 es "Majo"; el corcho dice "Lu y Diego 09/05" |

## Portada
Carolina y Lorena llenan la mitad de arriba desde fondo limpio; sello verde "ESTÉTICA"; chica "Desde marzo, nada."; grande "¿Qué te trae?"
(3 palabras, entre signos); navy con velo; texto dentro de y 285-1635; sin subtítulos asomando. Pasa.

## Veredicto
**Cero defectos de gravedad alta. Se entrega.** Los dos altos de r2 quedaron arreglados. Queda una media (la manta-bloque del living, 0,6 s)
y pulido bajo; ninguno impide publicar.
