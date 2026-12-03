# taller-garantia · notas del constructor (02-12)

Proyecto con la forma de taller-service: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (infraestructura y taller "Mecánica Óscar" de
taller-service: tarjetas pegadas a la cámara, globos en dos tiempos con CORTE, camPantalla, `fusionar`; se sacaron la grúa,
el humo, el interior del auto, el papelito y el cuentakilómetros). `assets/personajes.js` = el de taller-service sin cambios.

## Comandos (desde reels/taller-garantia)
```
TOMAS="a b c" bash partes/reintentar.sh                                   # tomas Gemini (partes/lineas.tsv), de a una
LINEAS=partes/lineas-extra.tsv TOMAS="a b c d e" bash partes/reintentar.sh  # retomas: 01-walter d/e y 11b-narrador a-e
bash partes/medir-tomas.sh        # recorta silencios a partes/rec/ y mide duración + "oyó:"
bash partes/procesar.sh           # assets/voice/ desde las tomas elegidas (v <toma> <salida> <atempo> [a:b:s ...])
node gen.mjs                      # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                  # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre   # snapshots con el candado
./pv.sh "t1,t2,…" nombre          # solo la capa 3D (prev.mjs con el candado), hoja en renders/prev/nombre
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/taller-garantia.mp4
bash paso10.sh                    # paso 10 (loudnorm en dos pasadas) → renders/taller-garantia-final.mp4
```
Portada: ver la `nota` de portada.json. `portada-src/fondo-limpio.png` ya está (Óscar detrás del banco mirando de costado
a Walter, la boleta "ALTERNADOR · W." en la mano, la lata volcada y la montaña; Walter contento). `t` 9,2 (portada.mjs
pide el mp4). No se corrió portada.mjs ni el render.

## Voces (partes/procesar.sh)
Óscar **Charon** · Walter **Umbriel** · Maxi **Puck** · narrador **Rasalgethi**. Elegidas por STT y duración (no se
escucharon): w1 01-walter-d (la única toma donde el STT oye "Óscar, esto me lo…" en crudo; a 1,2x el STT vuelve a escribir
"Óscar y tú": conviene escucharla) · o2 02-oscar-b · m3 03-maxi-b · o4 04-oscar-c ("alternador w") · w5 05-walter-b · o6
06-oscar-c (el STT no escribe las "O": "Washington Wilson") · o7 07-oscar-a · w8 08-walter-b (la única con "Y este…") · o9
09-oscar-a ("…Walter", sin acelerar) · w10 10-walter-a · m12 12-maxi-b · o13 13-oscar-b · w14 14-walter-a · o15 15-oscar-c ·
w16 16-walter-c · o17 17-oscar-c · o18 18-oscar-c. atempo 1,0-1,2 y silencios internos recortados (ver procesar.sh).
**Cartel:** las tres tomas de "Un historial por matrícula más tarde." daban 3,05-3,10 s (2,7 s a 1,15x), así que va el
plan B: **"Un historial más tarde."** (11b-narrador-e, 2,08 s → 1,95 s a 1,06x). Cartel: "Un" / "historial" / "más tarde…".
guion.txt: solo cambió la línea del narrador.

## Duración y planos (s)
**46,33 s.** Parte 1 0-21,01 · cartel 21,01-23,09 · parte 2 + cierre 23,09-46,33 = 23,24 s (50,2 %) · cierre C
43,28-46,33 (HISTORIAL desde 43,6; línea chica desde 44,4).
P1 0 (TALLERES MECÁNICOS + "Lunes, 8:30.", capó abierto, luz de batería, guía "Alternador") · P2o 2,71 (Óscar a Maxi) · P2m
4,78 (Maxi "¿Al blanco?") · P2g 5,45 (desde arriba: el auto de Walter y los tres blancos en la vereda) · P3i 7,07 (inserto de
la boleta "ALTERNADOR · W.") · P3w 8,86 ("¡Ese soy yo!") · P3j 9,77 (tres boletas iguales + rótulo rojo) · P4 11,79
("Cambiáselo…") · P4m 12,45 (montaje: sale el viejo 12,73, entra el nuevo 13,11, pistola 13,57, "$ 8.900 · gratis" 13,55) ·
P5 14,7 (Lunes 12:10, capó cerrado) · P5o 16,7 (primer plano, "La que vos digas, Walter." a los 17,2) · P6 18,61 ("¡Dos
años!") · P6i 19,57 (la mano de Maxi anota) · P6l 20,41 (la boleta a la lata, tapa 20,73) · cartel 21,01 · Q1 23,09 · Q1i
24,8 (buscador, resultado ~27,1) · Q2 28,21 (historial) · Q2w 30,16 (Walter se ríe) · Q3m 32,09 (alternador nuevo, destello
32,47) · Q3i 32,69 (orden nueva, cobrado 33,79) · Q4 34,59 (panel, $ 0 a los 35,54) · Q5 36,39 · Q5i 38,2 (comprobante) ·
Q5o 39,05 ("La que dice ahí, Walter.", mismo plano y lugar de burbuja que P5o) · Q5w 40,56 ("¿Dos años no?" / "Seis meses.
Anotado.") · C 43,28.
La parte 1 pasa de 20 s (las tomas suman 16,8 s de voz aun aceleradas). Recortes hechos: sin plano propio para volcar la
lata (termina de volcarse en el fondo del inserto), "Cambiáselo, Maxi." corta al montaje en "Maxi" (P4 0,6 s + montaje
2,25 s), "Anotalo, eh." suena sobre el inserto de la boleta nueva, Q1i entra en "Hace dos meses.", Q3 2,5 s, Q4 1,8 s, y
**sin el plano Q5m** (Maxi abriendo la lata): la lata de bizcochos la tiene Óscar en la mano en el cierre. "¡Ese soy yo!"
quedó con voz (0,81 s); si hay que bajar más, es el primer candidato a burbuja muda.

## Mundo / objetos nuevos
Auto de Walter en CARPOS (1,45; -3,0) con `vano: true`: capó que abre 60° con varilla, vano con block, tapa de válvulas,
batería, depósito, filtro, radiador, polea y correa. `crearAlternador(viejo)`: carcasa de aluminio con 12 nervios y el
cobre a la vista, tapa trasera navy con borne, ventilador, polea acanalada, dos orejas (viejo: gris con manchas). Caja del
repuesto crema con etiqueta "N.º de serie B-77410". Pistola neumática con la mano de Maxi. Tres blancos en la vereda (sedán
SAF 2290, hatchback SCD 7315, utilitario SBK 6038: las dos primeras son las del panel). Lata (abollada, franja navy) + tapa;
montaña de 30 boletas con semilla fija + 2 bollos; boleta canvas 700x1000 (`dibujarBoleta`); la nueva se escribe con `u`.
Tablet de mano (buscador / historial / orden), tablet del banco vertical (panel de garantías), celular (comprobante).
Los personajes miden ~1,4 m (cabeza grande): las cámaras miran a y ≈ 1,0-1,2.

## Mezcla
Como taller-service (TECHO -38 antes del bus +6, CAMA +9, HUECO_K 0,42). `MEDIR=1 node gen.mjs`: mediana voz-resto 22,9 LU,
mínimo +16,2 LU en tramos con voz; tramos sin voz máx -31,0 LUFS; -14,1 LUFS, pico -3,0 dBFS. Solo SFX del repo: tic +
glitch de la luz roja, llaves, whoosh en los cortes, auto que pasa (vereda), tapa de la lata + papel + chapa, glitch en el
rótulo rojo, clic/ropa al sacar el alternador, pop + chapa al entrar el nuevo, llave neumática, capó, la música se va antes
del remate (queda la calle), puerta del auto, la birome (cinta acelerada), papel, tapa (clac), stinger + narrador, tics de
teclas, dings (resultado, cobrado, $ 0, comprobante), vibración + notificación, pops de burbujas.

## Pasadas propias
- Armado (prev.mjs, hojas a-e): los personajes miden 1,4 m y las cámaras apuntaban a 1,5 (cabezas abajo o cortadas) →
  todas las cámaras rehechas; P1 de frente dejaba a los dos chicos y cortados → 3/4 desde la derecha, más cerca; P2o Óscar
  de espaldas → cámara del lado de Maxi; inserto de la boleta con el pulgar tapando "ALTERNADOR / W." → mano más chica y
  abajo; P4m era un agujero navy sin la caja → piso del vano más claro, abre ancho (caja con etiqueta sobre el motor, sale el
  viejo, el nuevo sale de la caja) y cierra sobre el alternador; la caja quedaba cortada en el borde al cerrar → se va de
  cuadro; P5o la burbuja tapaba los ojos de Óscar → plano más abierto, cabeza más abajo; P6 Walter detrás de la puerta →
  delante del guardabarros; tapa de la lata debajo de la boleta de P6i → corrida; el cartel MECÁNICA ÓSCAR chocaba con el
  chip en P5/Q5 → oculto en esos planos.
- Pasada 1 (snap p0, cada 1 s): Q1 con Maxi y Walter cortados → cámara propia más abierta; cierre con la cara de Óscar
  cortada y la lata tapada por la tarjeta → Óscar delante del banco con la lata en la mano a la altura del hombro, tablet
  atrás; renglones de la orden nueva < 36 px → textos más cortos y la garantía en un bloque verde de dos líneas.
- Pasada 2 (snap p1 cada 0,5 s + p2 ±1 cuadro en cada corte): "(dijo él)" se salía de la boleta → letra más chica; dedo
  suelto y después mano gigante en P6i → mano chica debajo de la birome; "más tarde…" tocaba el borde → 156 px; el trapo de
  Óscar en P2o parecía un celular → solo en P1; lata del cierre cortada a la derecha → reencuadre.
- Pasada 3 (snap p5 cada 1 s + p6): sin hallazgos nuevos salvo la mano de P6i (corregida y vuelta a mirar).
`check --json`: ok, 0 errores (lint 1 aviso, runtime 6, layout 1, craft 9).

## Flojo / para los revisores
- No se escuchó ninguna voz (elección por STT). Dudas: w1 ("esto"), o6 (las "O"), o13 (el STT acelerado oye "Yoshi…").
- 46,3 s y parte 1 de 21,0 s (el pedido era ≤ 20 y ≤ ~46): ver recortes posibles arriba.
- Q1: plano general abierto, los tres chicos en la mitad de arriba; Walter roza el borde derecho.
- P1: la etiqueta "Alternador" y el inserto de la luz de batería quedan justo arriba de las cabezas; el brazo de Walter
  señalando casi no se ve (está de perfil al auto).
- P2o: Óscar de 3/4 con un solo ojo a la vista; el brazo que señala el auto va hacia atrás.
- P2g: Óscar y Walter chicos en las esquinas de abajo; los tres blancos se ven de trompa (el utilitario apenas se distingue).
- P6: la puerta abierta casi no se lee (Walter delante del guardabarros con la llave en alto).
- P6i / P6l: la mano de Maxi es un puño con pulgar (crearManoInserto) y antebrazo del color de la piel.
- Insertos P3i/P3j: la mano de Óscar es un puño grande abajo; el rótulo rojo la pisa.
- Q5i: el celular queda algo a la izquierda del centro, con la mano grande a la derecha.
- Cierre: la tablet del banco queda chica detrás del hombro de Óscar (el panel no se lee); la tapa de la lata no aparece.
- No se miró a 30 fps cuadro por cuadro ni se renderizó el mp4. La luz de batería usa #d9584a (algo más vivo que el rojo apagado).

## Corrección r1 (02-12, sobre revision-guion-r1.md)
- **1 (Q5i):** el comprobante dura 1,30 s (era 0,85): `T.q5o = T.q5i + 1.3`. Además el "16/05/2027" pisaba la tilde: fecha a 70 px y tilde corrida.
- **2 (P6i):** la boleta nueva se escribe en 0,40 s (era 0,56) y el inserto dura 1,0 s (era 0,84): "(dijo él)" queda entero ~0,55 s. La mano con la birome sale de cuadro y se oculta (antes quedaba la punta asomando en el borde derecho). Birome: sfx de 0,42 s.
- **3 (Q3i/Q4):** Q3i 2,40 s (era 1,9; renglones cada 0,17, tachado +1,0, cobrado +1,25) y Q4 2,30 s (era 1,8; contador de +0,45 a +1,1).
- **4 (proporción):** el buscador entra a 1,25 s de Q1 (antes en "Hace dos meses.", 1,83 s): "Hace dos meses." suena sobre el buscador. Interfaz desde 24,84 s; parte 2 + cierre 25,14 s = 52 %. La parte 1 subió a 21,41 s (w1 más lento + P6i); "¡Ese soy yo!" sigue con voz.
- **5 (voces):** w1 rehecha: 01-walter-d a 1,15x con 0,26 s de pausa en la coma (el STT ahora oye "Óscar Esto me lo cambiaste vos hace 2 meses"; a 1,2x con pausa corta oía "Óscar y tú"). o13 cambiada a 13-oscar-c a 1,18x (oye "fui yo sí hace 14 meses"; la b oía "Yoshi"). CORTE de w1 y o13 con el último silencio. o6 sin cambios (el STT nunca escribe las "O" en ninguna toma). Siguen sin escucharse con oído humano.
- **6 (BAJA):** "$ 8.900 · gratis" entra a +1,25 del montaje (el rótulo de la suma dura 1,17 s).
- **7:** "¿Dos años, no?" (burbuja, partes/16-walter.txt, guion.txt). **8:** "Y la mañana de Maxi". **9:** "3 trabajos". **10:** el historial ya no tiene "12/03/2026 · Service": 08/07/2026 Pastillas de freno y 21/04/2026 Cambio de aceite. **11:** boletas N.º 1388, 1902, 2417 y la de hoy 3431. **14:** descripcion.txt "Como no hay forma de saberlo" y "una mañana de trabajo". **15:** guion.txt (tiempos, cartel, lata) y comentarios de gen.mjs al día.
- 12 y 13: sin cambios (el cierre muestra la lata con bizcochos en la mano de Óscar; se lee).
- Mezcla: con Q3/Q4 más largos el ding de $ 0 y el toque del flash pasaban -31 → ding -45, toque -43. Mezcla: voz-resto mínimo +9,1 LU (mediana ~23,6); sin voz máx -31,0 en el mp4 final.
- Portada: `sello_top` 940px (el sello TALLERES tapaba el mentón de Óscar). Fondo limpio el mismo.

**Duración 48,63 s.** P1 0 · P2o 2,95 · P2m 5,02 · P2g 5,69 · P3i 7,31 · P3w 9,10 · P3j 10,01 · P4 12,03 · P4m 12,69 (rotA 12,77, rotB 13,94) · P5 14,94 · P5o 16,94 (o9 17,24) · P6 18,85 · P6i 19,81 · P6l 20,81 · cartel 21,41 · Q1 23,49 · Q1i 24,84 (resultado 27,39) · Q2 28,85 · Q2w 31,03 · Q3m 32,96 · Q3i 33,56 (cobrado 34,81) · Q4 35,96 ($ 0 37,06) · Q5 38,26 · Q5i 40,07 · Q5o 41,37 · Q5w 42,88 · C 45,60 (HISTORIAL 45,96).

**Render:** 1 render (~30,7 min con el candado, 1460 cuadros, 2 workers); la corrección de mezcla posterior se remuxó sobre el mismo video (`-c:v copy`) antes de paso10.sh. Final: -14,0 LUFS, TP -3,2 dBFS, 1080x1920 30 fps, 48,64 s.
**Pasada de arte propia (mp4 final, cada 0,5 s + tiras a 30 fps en los 26 cortes):** encontrada y corregida antes del render la punta de la birome asomando en P6i y la tilde pisando el "7" del comprobante. En el render: sin geometría atravesando personajes, sin pantallas vacías ni textos fantasma. Detalles menores que quedan: el chip "Lunes, 8:30." entra ~0,15 s después de que abre el iris en Q1 (23,5); la mano de Óscar sale de cuadro de golpe al tapar la lata (21,5); la boleta que cae en P6l entra por el borde de arriba (es la caída).

## Corrección r2 (02-12, sobre revision-arte-r2.md, revision-sonido-r2.md y revision-guion-r2.md)
**Arte (ALTAS y MEDIAS):**
- A1 Q1: Maxi más a la izquierda (MAX_Q x -1,78, z +2,2) y cámara CAM_Q1 más abierta (fov 62): tres cabezas separadas, Walter dentro de cuadro.
- A2 P2m: Maxi sentada en el borde delantero de la pila (corrida 0,17 m hacia adelante, solo en P2m): canillas y zapatillas por fuera. Cámara P2M fov 54.
- A3 P1/Q1: la varilla del capó no se ve en el gancho (cruzaba la cara de Óscar).
- M4 P3w/P4: la mano de Walter con la llave arriba de la mesada (manoD [-0,3, 0,5, 0,2]).
- M5 P6: el blanco SCD 7315 de la vereda se oculta en ese plano.
- M6 cartel: "más tarde…" a 126 px y -3° de giro; la burbuja del borde derecho, abajo (1150, 1760).
- M7 P1: nuevo inserto INS_ALT (foto del alternador + "Alternador", en 420/550) junto al de la batería; la guía sale de la tarjeta al vano. El árbol de la vereda (se veía como una piedra verde junto a la tarjeta) se corrió fuera de cuadro.
- M8 colas sobre caras: burbujas más altas (P2m sobre 190, P3w 180, P6 180, BUR5 560 en P5o/Q5o) y cámaras más abiertas en P3w (fov 52) y P6 (fov 50): la punta queda en el pelo o arriba de la cabeza. Q2w ya no existe.
- M9 crearManoInserto rehecha: palma, cuatro dedos doblados con surcos y pulgar en dos falanges con uña; en P3i/P3j sube hasta tocar la boleta.
- M10 P2g: "¿Al blanco? Jefe…" con cola hacia abajo a la izquierda (Maxi, fuera de cuadro).
- M11 la burbuja "Cambiáselo, Maxi." ya no sigue sobre el montaje.
- Bajos: "Y la mañana de Maxi" 58 px; teclado 52 px y "Buscando…" 62 px más oscuro; historial "08/07/2026 · Frenos" / "21/04/2026 · Aceite" a 62 px; sublíneas del panel a 52 px y más cortas; rótulo de Q3 más arriba (no pisa la tablet); cartel MECÁNICA ÓSCAR oculto en P3w, P5o y Q5o (cortado arriba). Sin cambio: la lata del cierre (está apoyada en el banco del cierre, es otro lugar), pistola, franjas de piso y z-fighting.
**Sonido:** w8 a 1,05x (08-walter-b; STT "y este cuánto tiene de garantía"); o15 a 1,0x con 0,11 s en la coma (STT "la que dice ahí Walter"). Ganancia por línea: m3 -4, w5 +0,5, w10 +2,5 dB (antes todas -1). Turnos +0,12-0,15 s (w1→o2, o2→m3, o4→w5, w1b→m12). Q3/Q4: la cama baja 35 % más (duck de q3-0,3 a q5-0,1); ding de cobrado techo -34, ding de $ 0 -35, tics de renglones -42, glitch del tachado -40: los efectos adelante, sin pasar -31.
**Duración:** fuera Q2w ("¡Catorce! ¡Cómo pasa el tiempo!"); P4m 1,85 s (era 2,25), Q4 1,9 (era 2,3), Q3i 2,2 (era 2,4), Q5i 1,2 (era 1,3), buscador a 0,95 s de Q1, cola de P6l 0,5. La pausa del remate quedó igual (0,5 s). "¡Ese soy yo!" sigue con voz.
**Portada:** `chica` "Lunes, 8:30."; fondo limpio rehecho con la cámara 7 cm más arriba (aire sobre las coronillas; la mano de Walter con la llave ya no está metida en el banco).
**Documentación:** plan.md y ganchos.md con nota de estado r2 y el cartel, "¿Dos años, no?" y "la mañana de Maxi" corregidos.

**Duración 46,67 s.** P1 0 · P2o 3,07 · P2m 5,28 · P2g 5,95 · P3i 7,57 · P3w 9,49 · P3j 10,40 · P4 12,42 · P4m 13,08 (rotB 14,08) · P5 14,93 · P5o 17,07 (o9 17,37) · P6 18,98 · P6i 19,94 · P6l 20,94 · cartel 21,44 · Q1 23,52 · Q1i 24,57 (resultado 27,57) · Q2 29,03 · Q3m 31,40 · Q3i 32,00 (cobrado 33,25) · Q4 34,20 ($ 0 35,15) · Q5 36,10 · Q5i 38,05 · Q5o 39,25 · Q5w 40,90 · C 43,62 (HISTORIAL 43,98). Parte 2 + cierre 23,15 s (50 %).
**Render:** 1 render, ~29 min (1400 cuadros, 2 workers, sin espera de candado). Final -14,0 LUFS, pico -2,5 dBFS (loudnorm TP -3,0), voz-resto mín +9,1 LU (mediana 23,0), sin voz máx -31,2.
**Pasada de arte sobre el mp4 final** (cada 0,5 s + tiras a 30 fps en los 25 cortes, mirado en cada segundo arreglado): sin cabezas encimadas, sin varilla, piernas fuera de la pila, chapa 7315 fuera, cartel dentro, colas arriba de las cabezas, sin texto fantasma en 13,08. Queda menor: en P6i (19,9-20,9) la mano de Maxi con la birome deja ver un pulgar suelto abajo de la boleta.

## Retoque r3 (02-12, sobre revision-arte-r3.md y revision-sonido-guion-r3.md)
- **Arte M1 (gancho):** tarjeta "Alternador" (300x280, foto 272x180) en 636/548 y la de la batería en 905/548: ya no las pisa el chip "Lunes, 8:30.". La guía termina en el vano (punto del vano 0,12/0,13/0,08, a la izquierda del puño de Walter).
- **Arte M2 (P6i):** la mano de Maxi agarra la birome (pulgar hacia la punta, manga hacia arriba a la derecha) y sale de cuadro al terminar; ya no hay puño suelto abajo de la boleta. Cierre: la mano derecha de Óscar apoyada en la panza, detrás de la tarjeta (antes asomaba un puño en 44,3).
- **Sonido M3 (gancho):** w1 rehecha con la toma 01-walter-e a 1,2x (pausa de "Hace" a 0,14 s); la cama arranca ya baja en 0 (sin rampa); la calle va a -52 bajo w1 (era lo que hacía que el STT oyera "Óscar y tú"); llaves en T.w1 + 1,05 a -50; ventanas de voz con 0,45 s de margen. STT sobre la mezcla: 0-3 s "Esto me lo cambiaste vos hace 2 meses"; Q1 "Óscar Esto me lo cambiaste vos…".
- **Proporción:** "¡Ese soy yo!" en burbuja muda (0,6 s, boca abierta sin voz), P4m 1,6 s (era 1,85), cola de P6l 0,3 (era 0,5), P6i 0,95, turnos w1→o2 0,12, o2→m3 0,14 y o4→burbuja 0,08. La pausa del remate quedó igual (0,5 s). Parte 2 + cierre 23,16 s de 45,80 = 50,6 %.
- **Bajos:** "Alternador $ 6.800 + mano de obra $ 2.100" entra ya en P4 (p4 + 0,25) y dura 1,2 s; "$ 8.900 · gratis" 0,81 s. Cola de "Seis meses. Anotado." más arriba (sobre 140). Uña de las manos de inserto más chica y separada; manga de Walter más alta en el banco. Código muerto de Q2w/w14 fuera (tres.js y gen.mjs). Documentación: guion.txt sin "¡Catorce!" y con los tiempos reales, fuentes.md ("3 trabajos", "Y la mañana de Maxi", créditos de música y SFX completos), nota de estado en plan.md y ganchos.md.

**Duración 45,80 s.** Parte 1 0-20,56 · cartel 20,56-22,64 · parte 2 22,64-42,77 · cierre 42,77-45,80.
P2o 3,06 · P2m 5,24 · P2g 5,91 · P3i 7,53 · P3w 9,36 · P3j 10,02 · P4 12,04 (suma 12,29) · P4m 12,70 ($ 8.900 · gratis 13,49) · P5 14,30 · P5o 16,44 (o9 16,74) · P6 18,35 · P6i 19,31 · P6l 20,26 · Q1 22,64 · Q1i 23,69 · Q2 28,18 · Q3m 30,55 · Q3i 31,15 · Q4 33,35 · Q5 35,25 · Q5i 37,20 · Q5o 38,40 · Q5w 40,05 · C 42,77 (HISTORIAL 43,13).
**Render r3:** 1 render, ~27 min (1374 cuadros, 2 workers). Final 45,80 s, -14,0 LUFS, pico -2,7 dBFS (TP -2,95), sin voz máx -31,1, voz-resto mín +12,2 LU. STT sobre el mp4 final (0-3 s): "Esto me lo cambiaste vos hace 2 meses". Verificado cuadro a cuadro en 0-2,9 (tarjetas libres del chip, guía al vano), 12-14,4 (suma 1,2 s, "$ 8.900 · gratis"), 19,25-20,6 (la mano agarra la birome y sale; sin puño suelto) y 42-44,5 (cola arriba de la cabeza; sin puño bajo la tarjeta). Portada regenerada (mismo encuadre; la mano de Walter un poco más alta).
