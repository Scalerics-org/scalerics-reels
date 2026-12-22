# gym-pausa · notas del constructor (22-12) · sin commit

Proyecto con la forma de taller-el-repuesto (gen.mjs genera todo; la escena 3D se ARMA con `./mk.sh`) y el mundo de
gym-que-me-toca (la sala de musculación de Estudio Mauro, el mostrador, los estantes, Mauro / Graciela / Sole).
`./mk.sh` concatena `partes/tmp/t-*.js` en `assets/tres.js` (editar las partes, nunca tres.js):
- `t-cab.js` imports · `t-head.js` utilidades, tarjetas (globos, rótulos, guías), insertos pegados a la cámara y LA SALA
  (de gym-que-me-toca; cambios: mostrador x 0,2-2,15, el espejo hasta x -0,05, sin la colchoneta de la plancha).
- `t-mundo.js` lo nuevo: LA HELADERA de bebidas (x 2,74, contra la pared de adelante, a la derecha del mostrador; abajo la
  puerta de vidrio con 28 botellitas instanciadas, arriba la puerta opaca del FREEZER con borde de escarcha y la palabra
  FREEZER en relieve: textura con sombra, porque el lexend800.js del repo no trae las letras), las gotas de condensación,
  el charquito, los 12 POST-ITS (textura Caveat por post-it, lámina con la punta levantada; `postitPega` / `postitCae`:
  se despegan, caen balanceándose y se deslizan abajo de la heladera, función pura del tiempo), el post-it HIELO, el
  VENTILADOR de pie (aspas que giran y oscilan), la ESCOBA, el BOLLO (icosaedro abollado con parches de post-it, tinta
  corrida, tres solapas, pelusa, gota que cae), el post-it de SOLE que se abre (`arrugaSole(u)`), la mano de inserto,
  VALIZAS en x = 40 (arena, mar, espuma, arena mojada, cielo, médanos con matas, rancho con techo de paja), el puesto
  (canasta de mimbre, repasador cuadriculado crema/verde, tortas fritas con burbujas y azúcar), la sombrilla de playa
  abierta (rayas verde/crema), la reposera con la toalla, el sombrero de paja, la bolsa de papel con manchas de aceite y
  tortas asomando, los lentes de sol, el taco de post-its y el marcador, los celulares 3D y la tablet en el atril.
- `t-escena.js` personajes y poses: mauro (toalla crema y verde al cuello), graciela (diciembre: toalla verde, lentes en la
  cabeza) y gracielaB (bronceada, remera navy claro, febrero), sole (mochila) y soleB (bronceada; sombrero y delantal en
  Valizas), 6 socios de relleno + el bañista.
- `t-pantallas.js` las pantallas (canvas): débito de enero / febrero ✓, la pausa de Graciela (Pausar mi cuota → Desde /
  Vuelvo → Confirmar → En pausa ✓), la de Sole (tipea "hasta que vuel…" → "¿Qué día volvés?" → lun 1/2), el panel
  "En pausa: 12", "Cuotas de enero" (168 ✓ · 12 ✓ · Cobradas de más 0), "Vuelven esta semana: 5" (avisos de a uno), el
  chat del día antes ([Voy ✓] [Cambiar día] → "Listo. Te esperamos el lunes.").
- `t-render.js` tarjetas del reel, PLANOS (Catmull-Rom), luces (la sala o el sol de Valizas), objetos por tiempo, renderAt.

## Comandos (desde reels/gym-pausa)
```
TOMAS="a b" bash partes/reintentar.sh      # tomas Gemini (partes/lineas.tsv; LINEAS=partes/lineas-r.tsv para retomas)
bash partes/medir-tomas.sh                 # recorta y mide "oyó:" UNA vez (partes/rec/medidas.tsv; ya hecho, no repetir)
bash partes/procesar.sh                    # assets/voice/ desde las tomas elegidas (no llama al STT)
./mk.sh                                    # arma assets/tres.js
node gen.mjs                               # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                           # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # tramos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre        # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x ["cam1|cam2"]   # solo la capa 3D; una cámara por tiempo
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 check --json
bash paso10.sh                             # render con el candado + loudnorm de dos pasadas → renders/gym-pausa-final.mp4
```

## Voces (elegidas por STT y duración, sin oído humano; "oyó:" en partes/rec/medidas.tsv, medido una sola vez)
Graciela Gacrux · Mauro Sadaltager · Sole **Aoede** (quedó Aoede; Callirrhoe no se probó) · narrador Rasalgethi con la
**toma nueva** "Un sistema de socios más tarde." (10-narrador-b; el STT la oyó entera; no hizo falta el fallback de
dist-pediste). Nacho (Achird) se grabó pero **no se usa** (ver recortes).
g1 01-b ×1,08 (pausa 0,2; se usa en P1 y Q1) · m2 02-a ("hecho quedas con girada": el STT no conoce "congelada" junto) ·
s4 04-b ×1,05 · g5 05-d ×1,05 (retoma; a y b decían "cobras te miro / tenido") · m6 06-a ×1,05 ("freezer" oído) · m7 07-a
(el STT oye solo "descongelaron": el "Se" inicial sale muy suave; la b decía "se descongelan") · m8 08-a · g9 09-a ×1,08
("Sí quedó en valizas vende tortas fritas") · nar 10-b ×1,15 · m11 11-c (retoma; "pausala vos dos toques") · g12 12-a ·
s13 13-d (retoma; pausas a 0,3 / 0,28) · s14 14-b ("cierto voy"; el "Ah" no lo oye) · g15 15-a ×1,05 · m16 16-b (la pausa
antes de "Febrero, sí." llevada a 0,3) · s17 17-a · m18 18-b ×1,05 ("Comenta pausa…": el STT no pone tildes).
**STT gastado: ver stt-uso.tsv (42 tomas medidas una vez; nada medido dos veces ni variantes).**

## Duración: 51,97 s (tope 52)
Parte 1 0-23,85 · cartel 23,85-26,45 · parte 2 26,45-48,96 · cierre 48,96-51,97 (3,0 s). Parte 2 + cierre 25,5 s = 49 %
del total, **51,7 % sin el cartel** (el criterio del plan). Beats reales en `assets/tiempos3d.js` (los de plan.md y
guion.txt son los estimados del guionista).
Planos: P1 0 (GIMNASIOS + "Diciembre, 19:00."; plano a dos; Mauro escribe el post-it; "Mauro, ¿me congelás enero?…"; "Hecho.
Quedás congelada." 3,07; camina a la heladera y pega 3,72; la cámara viaja a la puerta del FREEZER) · P2 4,80 (la puerta:
la mano pega NACHO, burbuja muda "Nacho: enero y febrero") · P2s 5,50 (Sole: "Yo congelo hasta que vuelva.") · P2b 6,55
(la puerta: SOLE y los otros nueve cada 0,1 s, mudas de Majo / Rodri / Lucía, Congelados 1 → 12) · Ene 8,62 ("Enero.";
la heladera, el ventilador, dos socios transpirados abren y cierran la puerta de vidrio y el freezer, gotas, los
post-its caen de a uno y se deslizan abajo de la heladera; la cámara sigue al último, GRACIELA · ENERO, hasta el piso) ·
P3 10,47 ("Lunes 1 de febrero, 19:00."; "Mauro, me cobraste enero." con el inserto del débito; "Imposible.") · P3d 13,71
(la puerta pelada goteando sobre "Estás en el freezer.") · P3m 15,19 (Mauro, la cara se le cae) · P3e 15,61 (a ras del
piso: la escoba saca el bollo; rótulo "12 congelados, en post-its") · P3b 16,36 ("…Se descongelaron." 16,48 con el bollo
chorreando; rótulo "Se acordó de 9 · A 3 les cobró enero igual: $ 5.700 a devolver") · P4i 17,86 (inserto: la mano con el
bollo; el post-it SOLE · HASTA QUE VUELVA se despega y se abre, legible ~0,8 s) · P4m ("¿Y Sole?") · P4g (Graciela: "Se
quedó en Valizas…") · P4v (Valizas: Sole con sombrero y delantal detrás de la canasta le da una torta frita al bañista)
· P4x ("Marzo.", Mauro quieto con el post-it; "5 de los 12 no volvieron y nadie les escribió" → "5 × $ 1.900 = $ 9.500 por
mes") · stinger · cartel · Q1 26,45 (el MISMO encuadre y el MISMO audio; la tablet verde en el mostrador, la puerta limpia;
"Pausala vos. Dos toques.") · Q1i 30,18 (el celular de Graciela) · Q1x ("Listo. Congelada hasta febrero.") · Q2 33,73 (Sole
con su celular, desde atrás del mostrador) · Q2i (tipea, "¿Qué día volvés?", lun 1/2 ✓) · Q2t 36,33 (En pausa: 12) · Q3
37,33 ("1 de enero.", Cobradas de más 0) → 38,38 ("Domingo 31 de enero.", Avisados 5 de 5) · Q4 39,33 (Valizas, Sole en la
reposera bajo la sombrilla con una torta frita; vibra) · Q4i (el aviso; Voy ✓; "Ah, cierto. Voy.") · Q5 41,78 (el plano de
P3; HIELO en la puerta; "Mauro, ¿me cobraste enero?" / "Enero, no. Febrero, sí." con el inserto chico Febrero ✓) · Q5s
45,91 (Sole bronceada con la bolsa: "¡Volví! Traje tortas fritas.") · Q5g 48,04 (el general, rótulo "Vuelven esta semana:
5 · avisados 5 de 5 · confirmaron 5") · C 48,96 (Mauro a cámara con una torta frita; "Comentá PAUSA…"; línea chica 50,42).

## Qué cambió del plan
- **La línea de Nacho fuera** (primer recorte del plan): con las tomas reales el reel daba ~53,3 s. Queda la burbuja muda
  "Nacho: enero y febrero" sobre su post-it; Nacho no aparece en cuadro. La toma 03-nacho-a/b queda medida sin usar.
- Recortes chicos para entrar en 52 s: enero 1,85 s, la pausa del remate 1,54 s (≥ 0,8), P4i 1,05 s, Q3 2,0 s, el cierre 3,0.
- **Disposición:** la heladera va a la DERECHA del mostrador contra la pared (no entra entera en el plano a dos vertical:
  en P1 se ve su borde con "FREE…"; el push-in viaja a la puerta y ahí FREEZER y GRACIELA · ENERO llenan el cuadro).
  Graciela está del lado de la sala, a la izquierda, de perfil; Mauro detrás del mostrador.
- El montaje: la mano de Mauro (inserto) palmea cada post-it; Nacho / Majo / Rodri / Lucía en burbujas mudas abajo.
- La tablet de la parte 2 está a la derecha de Mauro (se ve el dorso con la funda verde): es lo que cambia en Q1 respecto
  del cuadro 0, junto con la puerta limpia (sin post-its).
- Sole y su plano medio (P2s, Q2, Q5s) se toman desde atrás del mostrador (la cámara afuera de la pared; los estantes se
  ocultan en esos planos), y Graciela en el contraplano P4g igual.
- Valizas: dos planos (P4v y Q4) en 3D, con el puesto de tortas fritas, rancho, médanos, sombrilla; no hizo falta el
  reemplazo barato.
- "FREEZER" no es TextGeometry (la fuente 3D del repo solo trae algunos caracteres): es una textura con sombra sobre la puerta.
- La puerta de la heladera suena con tela + clic (fallback del plan); no se bajó ningún sonido.

## Mezcla
TECHO -38 antes del bus +6, CAMA 7,5, HUECO_K 0,3 (como taller-el-repuesto). `MEDIR=1 node gen.mjs` + medir.py: mediana
voz-resto 32,6 LU, **mínimo 18,7 LU**; medir-sfx.py: **máximo sin voz -33,4 LUFS**; mezcla.wav -14,1 LUFS, pico -3,3 dBFS.
La música de sala baja a -56 (casi muda) en la pausa del remate y se oyen las gotas; stinger antes del cartel.

## Pasadas propias
- Armado (renders/prev/a…g, solo 3D): el plano a dos se probó en 12 cámaras (con las cabezas grandes los tres objetos
  no entran a lo ancho); el push-in atravesaba la cabeza de Mauro → Mauro pega desde el costado y vuelve; los socios de
  relleno tapaban P1 → al fondo a la izquierda; P2s / Q2 / Q5s / P4g se veían de espaldas → desde atrás del mostrador;
  enero: los dos socios tapaban la heladera y la cámara de seguimiento quedaba adentro de uno → a los costados; el bollo
  era una pila de astillas → bola abollada con parches; P3m / P3b / P4m demasiado cerca (cabeza cortada) → más lejos; el
  sombrero de Sole quedaba tapado por la burbuja → la burbuja abajo en Valizas; el delantal parecía un cartel → peto y falda.
- Pasada 1 (renders/snap/p1, cada 0,5 s desde 0,25, con la capa HTML): la burbuja muda de Nacho tapaba FREEZER, el post-it
  de SOLE quedaba cortado en el borde por el push-in de P2b (→ cámara más lejos, push mínimo), la burbuja de Sole sobre las
  mudas, P3m demasiado cerca, HIELO ilegible (→ ×1,9 y más arriba), Sole cortada en Q5g, el post-it de Sole legible solo
  ~0,5 s (→ se abre en 0,42 s y P4i dura 1,05 s), la caída de enero no terminaba antes del corte (→ más rápida).
- Pasada 2 (renders/snap/p2, cada 0,5 s desde 0, con la capa HTML): la burbuja de Sole sobre la puerta quedaba debajo del
  contador Congelados (→ abajo, y 1440; las mudas más abajo, y 1640-1770); la escoba (P3e) arrancaba con el cuadro casi
  vacío (→ el bollo ya asoma debajo del borde, cámara más cerrada sobre el bollo); HIELO cortado en el borde del plano a
  dos (→ a la izquierda de la puerta: se lee en Q5g); Sole cortada en Q5g (→ más adentro). Verificados con prev
  (renders/prev/h). No hubo una tercera pasada completa de página después de estos retoques.
- Render final: `bash paso10.sh` → renders/gym-pausa-final.mp4, **52,01 s**, render 35 min 49 s (con 2 workers, sin
  esperar candado) + re-codificación ~6 min; loudnorm lineal: -14,1 LUFS integrado, pico -3,0 dBFS; medir-sfx.py sobre
  el mp4: máximo sin voz -33,5 LUFS. Hoja del final cada 2 s: renders/hoja-final.png (mirada: sin cuadros vacíos ni texto
  fantasma visibles a esa resolución; no se miró cuadro por cuadro en los cortes).
- `check --json`: ok (0 errores).

## Portada
`portada-src/fondo-limpio-16.8.png` (LIMPIO=1 VER=portada = `CAM_PORTADA` sobre P3b: Mauro con el bollo, la puerta del
FREEZER pelada y goteando detrás; después se volvió a correr `SINAUDIO=1 node gen.mjs`: tiempos3d.js con LIMPIO = false).
portada.json: t 16,8, textos del guionista ("Diciembre, 19:00." / "¿Me congelás?" / GIMNASIOS). `node herramientas/portada.mjs
gym-pausa` corrido y mirado: se lee; dudoso: el sello GIMNASIOS cae sobre el pelo de Mauro (la cabeza toca el borde de
arriba) y el bollo queda tapado por el texto grande; no muestra a Graciela bronceada (el plano P3b no la tiene).

## Lo que queda dudoso (para los revisores)
- Voces sin oído humano: m7 ("…Se descongelaron.": el STT no oye el "Se"), g9 ("Sí quedó" según el STT), m2 ("congelada"
  según el STT "con girada"), s14 (el "Ah" no lo oye), la pronunciación de "freezer" (el STT lo oye bien) y "Comentá".
- P3e (la escoba, a ras del piso): se ve el brazo de Mauro, el cepillo y el bollo saliendo; el palo de la escoba casi no
  se ve; es el plano más flojo.
- P1: la heladera entra solo por el borde derecho (FREE…); FREEZER se lee recién en el push-in (≥ 1 s antes de P2).
- La burbuja de "Quedás congelada." pasa a abajo cuando la cámara viaja a la puerta (no tiene cola).
- El montaje no muestra a Nacho (solo su post-it y la burbuja muda).
- Q5g: Sole tapa en parte a Graciela; la tablet se ve de dorso (funda verde) en el plano a dos.
- La mezcla deja la cama muy por debajo de la voz (mediana 32 LU): se puede subir CAMA si los revisores la oyen floja.
- No se miró cuadro por cuadro (30 fps) alrededor de cada corte; las pasadas fueron cada 0,5 s.

## Corrección r1 (revision-arte-r1.md, revision-sonido-r1.md, revision-guion-r1.md)
**Duración 52,01 → 50,97 s** · parte 1 0-23,85 · cartel 23,85-26,45 · parte 2 26,45-47,88 · cierre 47,88-50,97 (3,09 s: la
voz del cierre termina 0,22 s antes del final) · parte 2 + cierre 24,5 s = 50,7 % sin el cartel.
**Arte, altos**
- A1 el ventilador ahora está adelante a la izquierda de la heladera (lejos de los dos socios, que siguen a los costados).
- A2 el plano a dos se rehízo (P1, P3, Q1, Q5): Graciela en la esquina derecha del mostrador, Mauro detrás; la cámara
  desde la sala a la izquierda (0,5 / 1,5 / -1,0 → 2,2 / 1,1 / -4,0, fov 56): las dos caras de 3/4, sin taparse. En P1
  Graciela se va hacia la sala mientras Mauro pega el post-it (deja libre la puerta) y el viaje de cámara arranca 0,12 s
  antes de pegar y pasa alto. Los insertos chicos del débito (P3 y Q5) van abajo a la derecha, sobre el cuerpo de
  Graciela: no tapan a Mauro.
- A3 la escoba (P3e) sin Mauro en cuadro: el palo (crema con anillo verde: el navy no se veía contra el fondo) entra en
  diagonal desde el borde izquierdo, el cepillo saca el bollo de abajo de la heladera hasta el centro del cuadro. La mano
  no entra en cuadro (el palo sale por el borde): ver si alcanza.
- A4 el rótulo de la plata entra con "…Se descongelaron." (T.m7 + 0,1) y sigue igual (mismo lugar, sin volver a hacer
  el pop) en P4i hasta T.p4i + 0,7: ~2,0 s. Texto: "Se acordó de 9 · a 3 les / cobró enero igual: / $ 5.700 a devolver" (B7).
**Arte, medios**
- M1/M2 los post-its en cuatro columnas que no se pisan (x 0,105 / 0,255 / 0,405 / 0,555 de la puerta), lejos de la manija.
- M3 la muda de Nacho ya no sigue en P2b. B2 mudas separadas.
- M4 las gotas bajan solo por debajo de FREEZER y son más transparentes y brillantes.
- M5 el post-it GRACIELA queda asomando delante de la heladera al final de enero.
- M6 Valizas: la burbuja arriba (en el cielo), la canasta se ve; el bañista más a la derecha. (El peto quedó igual.)
- M7 el sombrero de Sole desde el primer cuadro de Q4 (los lentes se ocultan cuando lo tiene).
- M8 el rótulo de Q4i entra en T.q4i + 0,35 (~1,9 s).
- M9 Q5g dura 1,3 s; Sole entera entre Mauro y Graciela. Sin guía a la tablet (Sole la tapa desde esta cámara).
- M10 la tablet mira a la cámara del plano a dos (se ve la pantalla "Socios").
**Arte, bajos:** B7, B8 (el iris abre desde abajo, 540/1750), B9 (la burbuja de Graciela no pasa a P4x; el chip "Marzo."
entra con el rótulo). Sin cambios: B1, B3, B4, B5, B6, B10, B11, B12.
**Sonido**
- S1 m18 ×1,1 (2,88 s), arranca en T.c - 0,02 y DUR = fin + 0,22.
- S2 CAMA 7,5 → 12 (HUECO_K 0,3 → 0,5 para que los huecos sigan ≤ -31); la música queda casi muda (-60) desde la puerta
  pelada hasta el FIN de "…Se descongelaron." y vuelve ahí (antes volvía 0,12 s antes del remate); el murmullo igual.
- S3 Q1: el callback de Graciela solo hasta "enero?" (g1b 1,56 s, burbuja de una etapa, -1,16 s); Q3 1,7 s en vez de 2,0.
- S4 Q5g 1,3 s. S12 g5 -2,5 dB, s13 +0,5 dB. S13 stems regenerados con MEDIR=1.
- Mezcla (MEDIR=1): mediana voz-resto 28,6 LU, mínimo 17,6 LU; máximo sin voz -32,7 LUFS.
**Guion**
- G1 portada nueva: fondo limpio de diciembre (P2b, la puerta del FREEZER llena con los 12 post-its), textos iguales.
- G2 la burbuja de Graciela sale en el corte a P4x y "Marzo." entra con el rótulo.
- G4 MICA · ENERO; Majo en el panel "vuelve lun 1/2". G9 sin la coma en la línea chica.
- G3 (tomas a escuchar): sin cambios; el revisor de sonido las confirmó por envolvente y formantes (m7 tiene el "Se",
  g9 dice "Se", s14 tiene el "Ah", "Comentá" agudo). Sin STT nuevo en esta ronda (procesar.sh no llama al STT).
- G7/G8/G6/G5/G10/G11: sin cambios (opcionales o resueltos por arte).
**Después de la pasada de snapshots de r1 (renders/snap/r1, r1b) y del primer render de r1:**
- El cartel: el texto sale 0,5 s antes del final (antes lo cortaba el iris que ahora abre desde abajo).
- Los insertos chicos del débito bajan a y 1460 (en Q5 tapaban parte de la cara de Graciela).
- **El contraplano de Graciela (P4g) quedaba vacío** en el primer render de r1 (la cámara apuntaba a su lugar viejo):
  cámara nueva desde atrás del mostrador hacia la esquina (1,35 / 1,4 / -5,6 → 2,4 / 1,2 / -3,5) y Graciela de frente.
  Verificado en renders/prev/p4g. Por eso hubo un segundo render.
- Portada: CAM_PORTADA sobre P2b (la puerta llena), la puerta un poco más abajo para que FREEZER no quede bajo el velo.
- Render r1: 51,01 s, 37 min 49 s de render (+ ~38 min de espera de candado detrás de taller-el-rayon); -14,0 LUFS,
  pico -3,3; máximo sin voz -32,7 LUFS sobre el mp4. El render final con P4g corregido: ver abajo.
- **Render final r1** (con P4g corregido): renders/gym-pausa-final.mp4, 51,01 s, render 36 min 46 s (+ re-codificación
  ~1 min; esperó el candado ~40 min); -14,0 LUFS, pico -3,3 dBFS. P4g verificado en el mp4 (20,5 s: Graciela de frente).
- portada.png regenerada (fondo limpio portada-src/fondo-limpio-P2b.png: la puerta del FREEZER con los 12 post-its) y
  mirada: se leen los 12 post-its; el sello GIMNASIOS tapa "FR" de FREEZER (queda "EEZER"); el resto bien.
- Queda flojo: el cartel tiene ~0,35 s de verde sin texto antes del iris; P3e sin la mano en cuadro (el palo sale por el
  borde izquierdo); Q5g sin guía a la tablet (la tapa Sole); bajos B1, B3-B6, B10, B11 sin tocar.

## Corrección r2 (revision-arte-r2.md, revision-sonido-guion-r2.md)
**Duración 51,23 s** · parte 1 0-23,85 · cartel 23,85-26,45 · parte 2 26,45-48,26 · cierre 48,26-51,23 (2,97 s; m18 arranca
0,14 s antes del corte y termina 0,22 s antes del final) · parte 2 + cierre 24,8 s = 51,0 % sin el cartel.
- M-a Q5g: Sole a la derecha de Graciela (x 3,0) y cámara más abierta: las tres caras sin taparse; Mauro también agarra
  una torta frita (además de Graciela).
- M-b Valizas: la voz de Graciela en off va en una caja navy sin cola, con "Graciela:" en verde, arriba en el cielo.
- M-c la escoba: cepillo navy con 66 cerdas verdes y crema, al costado del bollo (no detrás); cámara más baja.
- M-d P4g: luz de cara (caraL) desde la cámara y más luz de cielo: la piel de Graciela queda como en P3/Q5.
- Portada (N1 + regla 7): fondo limpio nuevo de P1 (`portada-src/fondo-limpio-P1.png`, t 3,7): Mauro de perfil pegando el
  post-it, con la puerta del FREEZER llena de los 12 post-its en la mitad de arriba (los otros 11 se fuerzan pegados solo
  en VER=portada); FREEZER lejos del sello.
- N2 la fila de Majo en el panel pasa a "Lucía · vuelve lun 1/2" (está entre los 5 que vuelven). N3 el rótulo "El socio
  pausa desde el celular, con fecha de vuelta" entra con "En pausa ✓" y sigue en Q1x: ~1,4 s (q1x ≥ pausada + 1,0). N4 la
  nota "Enero no se cobra. / Tu cuota vuelve sola el 1/2." aparece recién con la fecha elegida. N5 0,2 s entre "¿me
  congelás enero?" y "Pausala vos." y entre "¿me cobraste enero?" y "Enero, no.". N6 Q5 en dos planos: contraplano de
  Mauro (Q5m, cámara de P3m) en "Febrero, sí.". N7 cierre 2,97 s. "23,1 s" corregido a 24,5 en las notas de r1.
- Bajos: B-n1 "12 congelados" abajo en P3e y P3b (no salta); B-n2 "Hecho." pasa a subtítulo justo cuando entra "Quedás
  congelada."; B-n4 el viaje 0,1 m más a la derecha (asoma un poco menos de Mauro); B-n5 el celular de Graciela a la altura
  del pecho. Sin cambios: B-n3 (el socio de enero), B1, B3-B6, B10, B11.
- Mezcla (MEDIR=1): mediana voz-resto 28,5 LU, mínimo 15,0; máximo sin voz -32,8 LUFS. check: 0 errores.
- Snapshots de lo corregido: renders/snap/r2 (P1 3,3-4,0, P3e, P4g, Valizas, Q1i/Q1x, Q5/Q5m, Q5g, cierre).
- Render r2: renders/gym-pausa-final.mp4, 51,29 s (el mp4; la línea de tiempo 51,23), render 36 min 43 s (+ re-codificación,
  39 min en total; esperas de candado aparte); -14,0 LUFS, pico -3,2 dBFS; máximo sin voz -32,9 LUFS sobre el mp4. Hoja
  cada 2 s mirada (renders/hoja-final.png).
- portada.png regenerada y mirada: Mauro de perfil con la mano en la puerta llena de post-its arriba; el sello GIMNASIOS
  queda sobre el estante, lejos de FREEZER (se lee entero). Se borraron los fondos limpios viejos de portada-src/.

## Pulido final (revision-arte-r3.md, revision-sonido-guion-r3.md)
Solo lo pedido; nada más tocado.
- Portada (M-r3a): fondo limpio nuevo (portada-src/fondo-limpio-P1.png) con CAM_PORTADA más abierta (3,3 / 1,52 / -1,75 →
  2,38 / 1,3 / -4,4, fov 56) y luz de cara (caraL) solo en VER=portada: Mauro entero, la cara iluminada, la puerta con
  margen al borde derecho.
- B-r3a: la tarjeta "Comentá PAUSA" arranca en el corte al cierre (T.c), no 0,12 s antes (la voz sigue arrancando antes).
  Mirado cuadro por cuadro en 48,17 / 48,20 / 48,23 / 48,27 / 48,30 (renders/snap/pul).
- B2: la nota "Enero no se cobra. / Tu cuota vuelve sola / el 1/2." a 46-48 px de lienzo (~45 px en pantalla) y repetida en
  la tarjeta "En pausa ✓": en pantalla desde ~29,85 hasta el corte a Q1x (~1,5 s).
- B-r3d: sin las pelusas achatadas del bollo (la "ranura" gris); quedan los pelitos.
- B1: guion.txt y plan.md al día (51,23 s, 51,0 %, Lucía en el panel, "+ 7 más, todos con fecha").
- Render final (tras el pulido): 51,27 s, -14,1 LUFS, pico -3,2. portada.png regenerada con el fondo nuevo (Mauro entero).
  Revisado sobre el mp4: sin altos; bajo: la burbuja "Listo. Congelada hasta febrero." (31,0-32,4) llega de borde a borde.
