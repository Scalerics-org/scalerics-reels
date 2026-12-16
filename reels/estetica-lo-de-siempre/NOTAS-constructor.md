# estetica-lo-de-siempre · notas del constructor (16-12)

Proyecto con la forma de estetica-gift-card: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js` (armada con las utilidades, el set
del centro, los globos/rótulos pegados a la cámara y los insertos de gift-card + lo nuevo). `assets/personajes.js` = el
de gift-card sin cambios (Vale de playa, el sombrero, los lentes de sol y la vincha de Carolina se arman en tres.js).

## Comandos (desde reels/estetica-lo-de-siempre)
```
LINEAS=partes/lineas-gen.tsv TOMAS="a b c" bash partes/reintentar.sh    # tomas Gemini (sin el 09: el cartel es reusado)
bash partes/medir-tomas.sh      # recorta y mide UNA vez cada toma → partes/rec/medidas.tsv (no volver a correr sobre tomas medidas)
bash partes/procesar.sh         # assets/voice/ desde las tomas elegidas (ver partes/voces.md)
node gen.mjs                    # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 sin globos (portada)
python3 medir.py ; python3 medir-huecos.py
./snap.sh "t1,t2,…" nombre      # snapshots con el candado
./pv.sh "t1;t2@px,py,pz,mx,my,mz,fov" nombre   # solo la capa 3D (prev.mjs con el candado)
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/estetica-lo-de-siempre.mp4
bash paso10.sh                  # → renders/estetica-lo-de-siempre-final.mp4
flock /tmp/hyperframes.lock node herramientas/portada.mjs estetica-lo-de-siempre   # desde la raíz del worktree
```

## Voces
Ver `partes/voces.md`. Lorena Kore · Carolina Leda · Graciela Gacrux · Vale muda (solo chat) · cartel Rasalgethi reusado
de ya-lo-cargo ("Un sistema más tarde.", 2,26 s). c1 y g7 son el MISMO audio en la parte 1 y en la 2. Atempo: c1 1,06 ·
c5 1,08 · g7 1,1 · c12 1,06; l13 con la pausa interna acortada. 42 tomas, medidas una vez cada una (medidas.tsv).

## Duración y beats
**42,17 s.** Parte 1 0-18,71 · cartel 18,71-20,99 · parte 2 20,99-42,17 = 21,18 s (50 %) · cierre 38,92 (3,25 s).
P1 0 (c1 0,15 · l2 1,91 · c3 2,84) · P2 playa 3,99 · P2c chat 4,69 (envía 5,37 · "Lo de siempre." 5,81 · rótulo 6,19) ·
P3 carrito 6,89 (toma el 30 % 7,24 · l4 7,09 · rótulo 30 % 8,21) · P4 sábado 8,81 · P4i foto + nota 9,26 (c5 9,46) · aviso
de Vale 11,67 · P4r 12,62 (pausa 1,4 s desde el aviso; l6 13,07) · plata 14,16 / 14,66 · P5 15,31 (g7 15,43 · pausa
0,42 · l8 17,33) · Q1 20,99 (c1 21,19 · toca la tablet 22,69) · Q1b ficha 22,97 (l10 23,47) · Q1c 25,34 (toma el 20 %
25,46 · l11 25,64) · Q2 playa 26,99 · Q3 ficha nueva 28,84 (Guardado 29,71) · Q3c 30,03 (c12 30,18 · Reservado 32,97) · Q4
33,62 (g7 33,72) · Q4i panel 35,22 (l13 35,47) · Q4b 37,18 (g14 37,26) · C 38,92 (l15 39,0; línea chica 39,97).
El cartel arranca a 18,71 (el plan pedía antes de 18 s): las tomas reales son más largas que las estimadas; para dejar la
parte 2 en 50 % se sumaron unas décimas en Q1c, Q2, Q4.

## Mundo / planos
Gabinete: Carolina en la camilla (vincha crema), Lorena en la cabecera (0,5, -2,2), el carrito al lado (0,8, -1,4) con
los TRES GOTEROS (ámbar, tapa navy, pera negra, cinta de papel Caveat "10 %"/"20 %"/"30 %", escala 1,9) y en la parte 2 la
tablet de la ficha en un atril. P1/Q1 desde los pies, más cerca que en gift-card (los goteros entran a la derecha). P3/Q1c
Lorena al lado del carrito (0,3, -1,35), plano de dos con el carrito; el gotero va a su mano derecha, a la altura del pecho.
Playa (x = 30): arena, mar navy plano con espuma, cielo liso, reposera verde, sombrilla navy/verde, bolso crema; Vale con
remera verde, sombrero de paja y lentes de sol; Q2 dormida, el sombrero sobre la cara y el celular boca abajo en la arena.
Recepción: P4 Lorena con el celular; P4r primer plano; P5/Q4/Q4b de costado desde la pared izquierda (Graciela y Lorena).
Insertos: chat con Vale (P2c), chat con Carolina (selfie renderizada del personaje + rubor pintado, nota de voz, aviso de
Vale que baja; Q3 "Reservado ✓"), ficha en la tablet (alerta roja + sesiones con antes/después; Q3 la sesión de hoy +
Guardar → Guardado ✓), panel del día (Graciela abierta: Sin vapor · nietos). Sin "glicólico": "Peeling 20 %".

## Mezcla
Como gift-card (bus +6 → compresor → -14 LUFS → limitador). Cama pizzicato, se corta en el aviso de Vale (la pausa antes
de "Gracias, Vale." va en silencio), vuelve en P5. SFX nuevos (CC0, fuentes.md): olas, gaviota, ronquido, copas (vidrio
del gotero). Notas de voz con un poco de filtro de teléfono (220 Hz-6,5 kHz). medir.py: todos los tramos ≥ +6 LU salvo
33,0 s (+0,2): la ventana de 400 ms agarra la cola de "Divina. Reservame…" (la voz ya en -32) con el ding de Reservado;
falso positivo como el de gift-card. SFX máx -30,4 LUFS. Final -13,9 LUFS, pico -2,7 dBFS.

## Pasadas propias
- Armado (prev a-f): P1 lejos y los goteros mínimos → cámara más cerca y corrida a la derecha; playa con Vale llenando todo
  → plano más abierto (se ve la sombrilla y el mar); P3 con la cámara dentro del paño del arco (cuadro beige) y el carrito
  tapando a Lorena → Lorena al costado del carrito y cámara de frente; el gotero le tapaba la cara → a la altura del
  pecho; P5 con caras cortadas → más abierto (fov 62); Q2 el sombrero no tapaba la cara → tirado sobre la cara; ficha con
  "Atendió: Vale" pisando las miniaturas → texto ajustado al ancho; la tablet del inserto pisada por el globo → más arriba.
- Pasada 1 (snapshots s1, 34 cuadros): push-in de Q1 a la tablet metía la cabeza de Lorena en cámara → push-in suave del
  mismo plano y corte al inserto; P4 con la cabeza cortada → más lejos; ficha vacía en el primer cuadro de Q1b → alerta y
  sesiones desde el corte; globo de c1 desde el cuadro 0; línea chica final que tocaba el borde → 40 px; chips "Vale: de
  licencia." y "Sábado, 11:00." más largos (1,4 s+); la línea final 2,2 s.
- Pasada 2 (render 1, hoja cada 0,5 s y ±1 cuadro alrededor de 17 cortes, renders/cortes1): chat de Carolina y panel del
  día vacíos en el primer cuadro del inserto → contenido desde el corte; parpadeo de Lorena justo en el corte a Q1c → fuera;
  rubor de la selfie poco visible → más fuerte. Re-render.
- check --json: 0 errores (warnings: lint 1, runtime 4 GPU stall, layout 1, craft "dead_stretch"/"line_unread").

## Render
Render 1: 1035 s (17 min, 2 workers, SwiftShader). Render 2 (final): 999 s (16,7 min). paso10: -13,9 LUFS, TP -2,7 dBFS. Verificado el render 2 en los cortes corregidos (renders/cortes2).

## Flojo / para los revisores
- Personajes chibi; Carolina se ve sentada más que recostada en la camilla.
- Lentes de sol de Vale: discos navy grandes (de dibujito).
- En P3/Q1c el gotero entra a la mano con un lerp de 0,25 s (no hay dedos que lo agarren).
- En Q1 Lorena se da vuelta y estira la mano a la tablet, pero no la toca exactamente.
- El cartel arranca a 18,7 s (plan: antes de 18).
- Portada: fondo limpio del P1 (Carolina, Lorena y los goteros), "Jueves, 18:00." / "¿Lo de siempre?" / ESTÉTICA.

## Ronda 1 de corrección (revisores de arte, sonido y guion)
**43,0 s.** Parte 1 0-19,21 · cartel 19,21-21,49 · parte 2 21,49-43,0 = 21,51 s (50 %) · tarjeta de cierre 40,02-43,0
(2,98 s; "Comentá…" arranca 0,3 s antes, sobre el plano de dos; l15 ×1,07; 0,45 s de cola).
- A1 Vale en Q2: el sombrero apoyado sobre la cara (la copa hacia afuera) y la tapa entera; lentes de sol más chicos.
- M1 P3 nuevo plano (Carolina, Lorena y el carrito): Lorena mira la cara de Carolina ~0,4 s y recién después toma su
  gotero (7,64); rótulo "Piel normal: / el de Lorena, / 30 %".
- M2 P5/Q4/Q4b: Graciela a 3/4 (giro -1,0), sin aros; Lorena girada hacia cámara; cámara más de frente: las dos caras
  enteras.
- M3 pausa antes de "¿Vale cuándo vuelve?" 0,72 s y 0,5 s de aire antes del cartel.
- M4 Q3c: push-in a la selfie a mitad de la nota (zoom 1 → 1,12) con un whoosh suave; "Reservado ✓" 0,4 s después de la voz.
- M5 l15 ×1,07, cola 0,45 s, tarjeta 2,98 s.
- M6 portada: fondo limpio más abierto (las dos caras y los tres goteros enteros); "interlineado" 1,08 (opción nueva y
  opcional en herramientas/portada.mjs, por defecto igual que antes) para que el "¿" no pise la S; escala 0,84.
- M7 iris desde la cara de Lorena (520, 700) y más rápido (0,22 s).
- B1 "Producto, %, minutos y quién: / en cada sesión". B2 la sesión de hoy entra entera (pop) y "Peeling 20 %" ajustado al
  ancho (no toca las miniaturas). B3 el aviso de Vale dice "sáb 11:04 · dos días después". B4 Lorena menos agachada (P4,
  Q1, Q1c). B5 Q1c encuadre corrido a la derecha (sin el ojo de Carolina en el borde). B6 goteros más separados y la cinta
  con letra más chica: se lee "10 %", "20 %", "30 %". B7 el celular de la arena con funda navy, más grande y a la vista.
  B8 textos de la ficha ≥ 40 px de lienzo (×1,22 en pantalla): "12/11 · atendió Vale", "jueves 14/1 · 18:00", "En su
  ficha". B9 cierre: cámara mira más arriba (Lorena baja), tarjeta y línea chica más abajo. B10 pop de la alerta -36, tics
  -40, olas/ronquido/gaviota de Q2 más bajos: SFX máx -31,3. B11/B12 tono de sala (zumbido-largo, -47/-50) en P1 y en la
  pausa del aviso: sin silencio digital. B13 las letras del cartel entran casi juntas (0,018 s entre letras).
- Mezcla: voz-resto mínimo +6,9 LU en todos los tramos. Render r1: 1010 s; paso10 -13,9 LUFS, TP -2,7. check: 0 errores.

## Ronda 2 de corrección
**42,6 s.** Parte 1 0-18,91 · cartel 18,91-21,19 · parte 2 21,19-42,6 = 21,41 s (50 %) · cierre 39,38-42,6 (3,2 s; "Comentá"
arranca con el corte; 0,45 s de cola).
1. Q1c: cámara corrida (Lorena centrada, el gotero delante del pecho; Carolina fuera de cuadro).
2. La guía del rótulo "Piel normal…" al cuello del gotero (no tapa el "30"); el gotero centrado en la mano (la mano
   rodea el cuerpo del frasco) en P3 y Q1c.
3. Cierre: "Comentá" arranca con el corte (el globo "¡Ay! Te cuento." se va antes), la tarjeta queda 3,2 s; cámara que
   mira más abajo: la cabeza de Lorena arranca en y ≈ 260, sin franja de pared vacía; la tablet al costado sin tapar la cara.
4. Graciela más a cámara (giro -1,3) y lentes más chicos (×0,68) y pegados a la cara.
5. -0,3 s de aire: playa 0,55 s antes del chat, P4 0,3 s antes del inserto. Pausas de los remates sin tocar.
6. Parpadeos de Lorena en P3 y P5 fuera; los que quedan, 0,12 s (≤ 4 cuadros).
7. Q4: las manos de Lorena arriba del mostrador (no quedan muñones).
8. Burbujas del cartel lejos de los bordes. 9. El texto del cartel se va 0,4 s antes del final (antes de que arranque el iris).
10. Miniaturas: "antes" = Carolina neutra, "después" = sonriente. 11. Vale con chancletas navy. 12. "sáb 11:02" con 16 px de
    margen. 13. El ronquido más agudo (×1,22), con pasabajos y bajo (-39). 14. La selfie buena con las mejillas casi del
    color de la piel.
15. "Comentá": la toma b ya tiene el pico de energía en "tá" (perfil de energía por 20 ms: co 79 · me 79 · tá 80, la sílaba
    más fuerte), así que se dejó. Por las dudas se generaron dos tomas nuevas (15-lorena-d/e, partes/lineas-r2.tsv,
    medidas una vez): el STT las oye igual "Comenta" (no marca tildes) y la e perdió "FICHA"; no se usan.
- Render r2: 1032 s; paso10 -13,9 LUFS, TP -2,7. Voz-resto mínimo +7,5 LU; SFX máx -31,3. Portada sin cambios (el fondo limpio de P1 no cambió).

## Ronda 3 (pasada final de arte)
**42,47 s.** Parte 1 0-18,61 · cartel 18,61-20,89 · parte 2 20,89-42,47 = 21,58 s (51 %) · cierre 39,17-42,47.
- M1 P5 (14,71-18,61) y Q4/Q4b (33,87-35,47 y 37,43-39,17): cámara más abierta (fov 68 → 66, más atrás): las dos cabezas
  y la tablet del atril enteras; el aro lejano de los lentes de Graciela se esconde (el más lejos de la cámara).
- M2 sin el plano de 0,3 s de Lorena con el celular: a 8,66 corte directo al chat de Carolina (sin whoosh).
- M3 la línea chica entra con la tarjeta (39,29); tarjeta (top 1050) y línea (top 1660) más abajo.
- B1 la burbuja que pisaba "tarde…" más abajo (cy 1640). B2 sonrisa de Lorena desde el corte (39,17): ojos felices, cejas relajadas y, en el cierre, labios sin "pegar" (al hablar la sonrisa no se aplana). Render final 997 s.
- Mezcla: voz-resto ≥ +6 LU salvo 33,0 s (+3,1): la ventana de 400 ms agarra la cola de "Divina…" (ya en -32) y el ding de
  Reservado (33,22); falso positivo. SFX máx -30,9. Render r3: 990 s; paso10 -13,9 LUFS, TP -2,7.
