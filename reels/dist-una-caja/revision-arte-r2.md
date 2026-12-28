# dist-una-caja · director de arte, ronda 2 (28-12)
Sobre `renders/dist-una-caja-final.mp4` (1554 cuadros, 30 fps, 51,8 s) y `portada.png`. Cuadros cada 0,25 s y 9 cuadros seguidos en 42 cortes y cambios. Rutas dentro de `renders/arte-r2/`: `q/fNNNN.jpg` = cuadro N desde 1 (segundo = (N-1)/30), `h/` = hojas.

**1 alta · 2 medias · 9 bajas. No está para entregar hasta corregir la alta.**

## ALTA
1. **15,10-18,13 (f454-545, 3 s) · Rubén sin bigote y sin cejas** en la mitad de abajo de la pantalla partida. En 18,17 reaparecen de golpe con el corte. Es el protagonista y parece otro personaje. Ya estaba en la ronda 1 y no se había visto. Causa probable: `assets/tres.js` línea 938 oculta bigote y cejas con `deNuca(ruben)`, que mira la cámara general (`camera`), y en la pantalla partida se renderiza con `camB`. `z_sinbigote.png` (ronda 1, ahora y 18,3 s), `z_p4tel.png`

## MEDIA
2. **12,60-14,37, 43,60-44,97 y 46,70-48,40 · el chaleco del Ruso sigue roto en el hombro:** una tira verde suelta con punta, separada del chaleco, y un triángulo verde junto al cuello. También en 8,23-9,33 y 10,20-10,67. Son los primeros planos de los remates. `z_chaleco.png`, `z_volante.png`
3. **38,10-38,33 (f1144-1151) · la nariz del Ruso se superpone a la nuca de Nico** cuando Nico levanta la cabeza: las dos cabezas quedan pegadas. En 0-1,9 ya están separadas. `z_cabezas38.png`

## BAJA
4. **1,37-1,90 y 38,13-38,33 · la boca de Nico, de perfil, son dos astillas oscuras** bajo la nariz. También en la portada, chica. `z_nico1.png`, `z_nico38.png`, `z_portada.png`
5. **10,70-12,57 y 41,97-43,57 · el cinturón se quiebra en el borde de la caja:** la tira que baja y la diagonal no se unen, con una punta suelta en la esquina. Se sigue entendiendo como cinturón. `z_cinto.png`
6. **14,50-14,53 (f436-437) · el cinturón se suelta en un cuadro** y las manos aparecen en ese mismo cuadro: no se ve desabrocharlo. `z_entrega.png`
7. **45,00-46,67 · la lengüeta metálica está despegada de la cinta suelta.** `z_cintosuelto.png`
8. **10,70-12,57 y 41,97-43,57 · el chip tapa medio cartel "ROTISERÍA"** y asoman las letras cortadas. `q/f0361.jpg`, `q/f1291.jpg`
9. **29,70-31,20 · el celular le tapa parte de la boca a Rubén mientras habla,** y la cabeza toca el borde derecho. `g17.png`
10. **33,60-35,30 · el celular de Graciela ya muestra "$ 12.000 ✓" y el camión lleno;** en 35,33 la pantalla grande vuelve a contar desde $ 4.000. `g18.png`, `q/f1061.jpg`
11. **15,10-18,13 · el pulgar de Rubén sale a través de la pantalla;** "Altavoz" se lee mal (declarado como no hecho). `z_p4tel.png`
12. **23,30-24,57 y 33,60-35,30 · el delantal de Graciela sigue en bloques** (declarado como no hecho). `q/f0721.jpg`

## Correcciones de la ronda 1
| # | Estado | Nota |
|---|---|---|
| 1 brazo del Ruso | resuelto | brazo entero y manos en la caja |
| 2 piel por la manga | resuelto | |
| 3 burbuja sobre los ojos | resuelto | primer plano, cara libre |
| 4 Ruso pegado a Nico | a medias | bien en P1; sigue en 38,1-38,33 (ver 3) |
| 5 caja chica en el cuadro 0 | resuelto | se lee "ACEITUNAS" |
| 6 nariz de Nico sobre la caja | resuelto | |
| 7 cinturón en la cara, suelto rígido | resuelto | quedan 5 y 7 |
| 8 cinta sobre "ACEITUNAS" | resuelto | se lee entero |
| 9 chaleco roto | a medias | ver 2 |
| 10 pelo translúcido | resuelto | queda un filo mínimo |
| 11 Graciela no sostiene la caja | resuelto | mano apoyada arriba |
| 12 pantalla de relleno | resuelto | queda el orden, ver 10 |
| 13 camión y cajas | resuelto | 6 casilleros de $ 2.000 |
| 14 pulgar suelto | resuelto | mano entera |
| 15 boca de Nico | a medias | bien en la oficina; sigue de perfil, ver 4 |
| 16 Rubén cortado | a medias | mejor; ver 9 |
| 17 portada | resuelto | sin texto encimado, la caja se ve |
| 18, 19, 20, 21, 23 | resueltos | |
| 22 pulgar y "Altavoz" | no | ver 11 |
| 24 delantal | no | ver 12 |
| 25, 26, 27, 28, 29, 30 | resueltos | |

## Lo que se preguntó
- **¿Se entiende que es la cabina del camión? Sí:** antes se ve al Ruso al volante, y en el plano están el asiento, el apoyacabezas, el marco de la ventanilla y Graciela afuera, delante de la rotisería. Lo confirma el contraplano con el espejo. El tablero es un plano azul liso y no ayuda por sí solo.
- **¿Se entiende que la caja viaja con cinturón? Sí:** cinta desde el parante, cruce sobre la caja, faja abajo y hebilla verde. El asiento vacío con el cinturón suelto lo refuerza.
- Un cuadro sin burbuja entre dos personajes (4,73, 29,40, 37,77): no se nota a velocidad normal, no se anota.
- Portada: bien, dentro de la zona segura.
