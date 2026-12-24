# dist-el-sobrino · revisión de arte r2 (QA visual independiente sobre el MP4 final)

Fuente: `renders/dist-el-sobrino-final.mp4` (r2, 52,8 s, 15 fps, 792 cuadros) y `portada.png`. Solo ffmpeg y recortes.
Todo en `renders/qa-r2/`: `h/` (un cuadro cada 0,25 s), `c/` (11 cuadros seguidos en cada corte y los saltos aislados), `z/` (recortes), `f/NNNN.jpg` (cuadro = segundo x 15).

**Veredicto: todavía no, falta un arreglo chico. 0 ALTAS, 2 MEDIAS, 6 BAJAS.** Con N1 corregido se entrega; M5 es recomendable en el mismo render.

## 1. Defectos de r1
| # | Estado | Qué se ve ahora |
|---|---|---|
| A1 llamas | **Resuelto** | Mechas pegadas al 2 y al 7 en la partida, a pantalla completa y en el push-in (z/torta) |
| M1 monitor del cierre | **Resuelto** | Apoyado en un mueble; entero hasta f/0791, con unos 15 px de margen (z/d) |
| M2 cola de "¡Tío!" / "Tío." | **Resuelto** | Cola blanca con borde, del costado a la boca (z/a). El mismo tipo de falla aparece ahora en otra burbuja: N1 |
| M3 ojo cerrado | **Resuelto** | f/0442-0450, 0,6 s; después lo abre y habla |
| M4 números del depósito | **Resuelto** | $ 780.000 se ve 2,3 s; $ 90.000, 1,3 s |
| M5 plano a dos | **Parcial** | Las manos ya entran; ver tabla MEDIA |
| M6 celular de Rafa | **Resuelto** | Esquinas redondeadas, foto, "en altavoz" y botón rojo: se lee como una llamada |
| B1 regla | **Resuelto** | 2,7 s en pantalla |
| B2 "Lo dice ahí." | **Parcial** | Rótulo separado. La cola apunta al portalápices, abajo a la derecha |
| B3 "ERROR 7" | **Resuelto** | 6 cuadros (0,4 s) |
| B4 bombilla | **Resuelto** | La punta llega a la boca (z/ruben) |
| B5 "¡Te acordaste!" | **Resuelto** | En una línea |
| B6 chip sobre "Fideos" | **Resuelto** | Queda justo arriba del renglón, sin tapar texto |
| B7 mitad de abajo quieta | **Resuelto** | Nico mira a Rubén y sonríe; hay parpadeos |
| B8 hilo vertical | **Sigue** | Ver tabla BAJA |
| B9 quién factura | **Sigue** | Nico pregunta "¿facturo?" y el panel dice "Rubén · oficina: facturó el 0418". Se entiende que lo tocó Rubén; no lo cuento como defecto visual |
| B10 piso del depósito | **Resuelto** | Queda una franja chica |
| B11 portada | **Resuelto** | El "¡" ya no pisa la "A" |

## 2. Defectos abiertos
### ALTA
Ninguno.

### MEDIA
| # | Segundo | Cuadro | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| N1 | 41,33-42,47 | f/0620-0637 (z/uhcola, z/uh) | "Uh… Rafa.": al crecer, la burbuja pierde la cola. En f/0620 es una astilla torcida y desde f/0621 no hay: queda un cartel suelto 1,1 s, en primer plano y en la línea que da vuelta la historia. "Uh…" sí la tiene | La misma cola de "Uh…", hacia la cabeza de Rubén, hasta el corte |
| M5 | 34,0-35,2 · 37,87-39,4 · 49,0-49,53 | f/0514, f/0588, f/0743 (z/dos, z/borde) | El borde derecho corta el codo y el antebrazo de Nico, y al final del push-in la mano lo toca; a la izquierda, el puño de Rubén toca el borde y el calendario pierde la "C" de "CUMPLE". Arriba hay cerca de 20 % de pared y abajo cerca de 25 % de frente de escritorio | Los dos enteros con margen y el calendario completo: juntarlos un poco o sacar el push-in |

### BAJA
| # | Segundo | Cuadro | Qué se ve | Qué debería verse |
|---|---|---|---|---|
| N2 | 11,5-14,8 · 47,2-48,9 | f/0191, f/0215, f/0222, f/0725 (z/gorro) | Un mechón marrón atraviesa el gorro, arriba del borde verde, a la derecha. Se nota más en el primer plano de "Pero no la toquen." | Pelo por debajo del gorro |
| B2 | 35,6-37,8 | f/0555 (z/d) | La cola de "Lo dice ahí." cae al lado del portalápices: parece que habla el vaso | Cola hacia un borde del cuadro, del lado de Rubén |
| B8 | 4,47-9,5 · 10,5-11,5 · 42,5-47,2 | f/0067-0074, f/0165, f/0645, f/0700 (z/hilo, z/linea) | El hilo vertical no es de un instante: está en las muestras de todos los tramos de la partida con Rafa. Es 1 px gris, tenue, por el medio del celular. A pantalla completa no aparece en f/0712 ni f/0725 | Sin hilo. Casi no se ve en un celular |
| N3 | 29,5-30,0 · 34,0-34,5 · 39,3 | f/0446, f/0514, f/0589 (z/b) | Con la cabeza girada, detrás de la oreja de Rubén asoma un bulto gris que parece un audífono | Pelo pegado a la nuca o nada |
| N4 | 1,33 | f/0020 (c/picos) | La cola de la burbuja de Nico sale torcida un cuadro cuando crece. Mismo origen probable que N1 | Cola estable al cambiar de tamaño |
| N5 | 31,87-31,93 | f/0478-0479 (c/picos) | En el contador, el número de dos cifras queda casi pegado al "$" ("10$ 300.000") | Unos 20 px más de aire |

## 3. Qué NO miré
- Vistos 421 de 792 cuadros. Los otros son intermedios de planos sostenidos; los pasé solo por una comparación automática de saltos aislados a baja resolución, que no detecta detalles chicos.
- No escuché el audio, no abrí la escena ni leí las NOTAS del constructor. Las causas que sugiero son inferencias por la imagen.
- El amarillo `#d9b84a` sigue siendo la excepción de paleta que pide el plan: la acepta el coordinador.
