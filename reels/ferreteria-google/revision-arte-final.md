# ferreteria-google · revisión de arte FINAL (sobre el render, después de la corrección r3)

MP4: `renders/ferreteria-google-final.mp4` (1080x1920, 44,90 s, 30 fps). Cuadros cada 0,25 s en
`renders/qa-arte-final/f/NNN.png` (NNN = seg × 4 + 1), hojas de 3 s en `renders/qa-arte-final/h/hoja-XX.png`,
tiras a 30 fps (1 s, 30 cuadros, con el tiempo exacto) en `renders/qa-arte-final/c/c-<seg>.png` para 10,0 · 24,3 ·
33,3 · 34,2 · 36,0, y comparativas en `renders/qa-arte-final/z/` (p4g, q3g, q3l). Cortes (scdet) idénticos a r3:
1,2 · 2,4 · 4,47 · 7,23 · 8,1 · 9,3 · 10,13 · 11,6 · 12,03 · 13,6 · 15,0 · 17,83 · 19,07 · 21,4 · 24,37 · 26,67 ·
28,73 · 33,4 · 34,3 · 36,07 · 37,03 · 37,9 · 38,73 · 40,4 · 41,87.

## Defectos de r3
| r3 | estado |
|---|---|
| 1 MEDIA · "Linda bolsa." Gustavo cortado, mano sin brazo | **Resuelto.** Gustavo entero (cara, nariz y boca adentro); el brazo blanco va del hombro a la manija; la bolsa sube desde atrás del mostrador 34,4-34,84 y queda arriba (`c/c-34.2.png`, `z/q3l.png`). |
| 2 MEDIA · globo "Chau, horario de papá." sobre el título de la tablet | **Resuelto.** El globo queda arriba del panel, "Tu ficha en el buscador" se lee entero en todo el inserto (`c/c-24.3.png`, `h/hoja-09.png`). |
| 3 MEDIA · generales del mostrador chicos, Rulo cortado | **Resuelto en P4** (caras ~23 % del alto, Rulo casi entero, globo abajo con la cola hacia Rulo; `z/p4g.png`, `c/c-10.0.png`). **En Q3 mejoró**: queda baja (ver N1). |
| 4 BAJA · coronilla/tiradores de Rulo de espaldas | Sigue, baja (33,4-34,1; tiradores blancos colgando). |
| 5 BAJA · chat vacío abajo | **Resuelto** (mensajes apoyados sobre la barra, 32,0-33,4). |
| 6 BAJA · colas de globos sobre el pelo | Sigue, baja (15,0-18,9; 38,73-40,4). |
| 7 BAJA · pizarrón cortado en P3 | Sigue, baja (9,3-10,13). |
| bug Q3r-Q3g tapado (36,06-38,9) | **Resuelto.** 36,07 Rulo "Y con teflón." · 37,03 ticket · 37,9 "¿Y la señora?" · 38,73 "Duerme hasta las diez." Todos los planos aparecen, sin cuadros negros ni repetidos. |

## Defectos nuevos
- N1 · 33,4-34,1 · BAJA · general de Q3: Rulo entra por la derecha con la cabeza cortada por el borde (se le ve la
  cara recién en 34,13) y el frente navy liso ocupa el ~25 % de abajo; Gustavo con la nuca tocando el borde izquierdo.
  Dura 0,7 s y se lee como entrada. `c/c-33.3.png`, `z/q3g.png`, `f/135.png`.
- N2 · 10,13-11,6 · BAJA · general de P4: nuca de Gustavo y oreja de Rulo tocando los bordes, pizarrón "HASTA 18:"
  cortado a la derecha, la bolsa roja asoma cortada abajo. `z/p4g.png`.
- N3 · 34,3-36,07 · BAJA · Q3l: el mostrador y el frente ocupan el ~32 % de abajo (mismo encuadre que los otros
  planos del mostrador). `z/q3l.png`.

Sin hallazgos en: geometría que atraviese personajes, manos sin brazo, globos que tapen caras o apunten al que no
habla, texto fantasma, texturas vacías, motas, pops o saltos de continuidad entre cortes (bolsa roja → bolsa navy
coherentes), cartel verde, chat, ticket, living y tarjeta de cierre. Textos ≥ 36 px.

## Veredicto
Ningún defecto ALTO ni MEDIO. **Se entrega.** Quedan solo bajos (4, 6, 7 de r3 y N1-N3), que no frenan.
