# gym-baja · notas del constructor (01-12)

Proyecto con la forma de `reels/corralon-presupuesto` (gen.mjs con CORTE, chips HTML, mezcla bus → ganancia → limitador,
prev.mjs / prev2.mjs / snap.sh / hojas.sh / medir.py / medir-sfx.py / paso10.sh) y el estudio de `reels/gym-cupo` (Mauro,
paleta, franja diagonal crema, toallas de tela). Todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html,
index.html, assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: se armó una vez desde
`partes/tmp/t/*.js` (`armar.sh`) y después se editó directo: **NO volver a correr `partes/tmp/t/armar.sh`** (pisa los
cambios). `assets/personajes.js` = el de corralon-presupuesto + `ELENCO.nacho`, `ELENCO.nachoGym` (nuevos) y `mauro`,
`majo`, `sole` (de gym-cupo).

## Comandos (desde reels/gym-baja)
```
TOMAS="a b c" bash partes/reintentar.sh   # tomas (partes/lineas.tsv; LINEAS=otro.tsv para un subconjunto)
bash partes/medir-tomas.sh                # recorta y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                   # assets/voice/ desde las tomas elegidas (+ palabras-*.json y "oyó:")
node gen.mjs                              # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py                          # voz contra resto por tramos de 0,5 s (después de MEDIR=1 node gen.mjs)
python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav   # efectos sin voz (techo -31)
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre   # snapshots con el candado
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x       # solo la capa 3D (FULL=1 a 1080)
flock /tmp/hyperframes.lock node prev2.mjs "t@px,py,pz,mx,my,mz,fov …" renders/prev/x   # cámara por cuadro
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/gym-baja.mp4
bash paso10.sh                            # paso 10 (loudnorm en dos pasadas) → renders/gym-baja-final.mp4
```
Portada: ver la `nota` de portada.json (VER=portada LIMPIO=1 a 3,0 s → portada-src/fondo-limpio.png). portada.mjs pide un
mp4 aunque use el fondo limpio: se generó con un mp4 negro de 1 s puesto y borrado en renders/. OJO: después de
`VER=portada LIMPIO=1 SINAUDIO=1 node gen.mjs` volver a correr `node gen.mjs`.

## Voces (partes/procesar.sh; "oyó:" en partes/rec/medidas.tsv). Elegidas por STT y duración: NO se escucharon
n1 01-nacho-b (Achird, atempo 1,06; P1 y Q5, MISMO archivo; "Mauro vengo a darme de baja") · m2 02-mauro-c (Sadaltager,
pausas internas 0,45 → 0,2 y 0,32 → 0,17, atempo 1,06; P1 y Q5, MISMO archivo; "baja vos Si venís siempre") · n3 03-nacho-a
· m4 04-mauro-d (la única donde el STT oye la "Y") · n5 05-nacho-e (sin atempo, 1,61 s; P3 y Q2, MISMO archivo; la única
donde oye "iba a arrancar el lunes") · n6 06-nacho-b (1,04) · narrador 07-narrador-d (Rasalgethi, toma nueva, atempo
1,12 → 2,26 s) · n8 08-nacho-b (pausa 0,68 → 0,28) · n9 09-nacho-b (1,04; "de la tarde me pasó a la de las 7") · m10
10-mauro-c (1,12; "Comenta socios y te mando cómo funciona para tu gimnasio"). "oyó:" igual al guion salvo tildes del STT.
CORTE (etapas de las burbujas, silencedetect sobre assets/voice): m2 0,80 / 1,40 · n6 0,66 · n8 0,63 · n9 0,88. El cartel:
"más tarde…" entra a +1,4 s (MAS).
Guion: sin cambios de texto.

## Duración y planos (s)
**43,9 s.** Parte 1 0-16,85 · cartel 16,85-19,19 · parte 2 + cierre 19,19-43,9 = 24,71 s (56 %) · cierre C 40,37-43,9
(tarjeta SOCIOS desde 40,73 = 3,17 s; línea chica desde 42,0). No hizo falta el orden de recorte del plan.
P1 0 (GIMNASIOS + "Lunes, 18:50."; Nacho apoyado en el mostrador, Mauro con toalla y botella, el 12 con candado entre los
dos) · P1m 1,93 (Mauro: "¿Baja? / ¿Vos? / ¡Si venís siempre!" en tres etapas) · P1n 4,46 (los dos: "No vengo desde marzo.")
· P2 5,76 (montaje: Marzo 5,76 · Abril 6,32 · Mayo 6,88 · Junio 7,44; el 12 cerrado, socias de espaldas en los lockers
vecinos, la cuota en el celular desde abril, rótulo "3 cuotas pagas · 0 clases" 7,54) · P3 8,12 (Mauro: "¿Y seguiste
pagando?") · P3n 9,51 (Nacho: se encoge de hombros, pausa 0,66 s, "Iba a arrancar el lunes." 10,11) · PP 11,94 (la planilla
BAJAS · JUNIO desde el punto de vista de Mauro, escribe "Nacho"; rótulos 12,06 y 12,56) · P4a 13,34 (Nacho abre el 12:
mochila, toalla y banana negra) · P4b 14,06 ("Mirá. La banana no faltó nunca.") · P4c 16,30 (los dos: Mauro mira la banana
y vuelve a la planilla) · cartel · Q1 19,19 ("Marzo.": Mauro con el mate detrás del mostrador, vibra el celular) · Q1c
19,99 (el aviso "Nacho · 10 días sin venir" con el mensaje listo; toca a 21,29 → "Enviado ✓"; rótulos 20,14 y 21,41) · Q2
22,14 (el living: notificación 22,32, el mismo audio n5 a 22,76) · Q2b 24,57 ("Dale. El martes.") · Q2c 25,97 (el chat:
escribe y manda a 26,39) · Q3 26,92 ("Martes, 19:00.": el celular al QR, bip 27,42) · Q3c 27,67 ("Asistencia registrada")
· Q3l 28,82 (el 12: la banana negra al tacho 29,24, la amarilla al estante 29,52) · Q4 29,92 (panel "Dejaron de venir",
una fila cada 0,2 s) · Q5 32,32 (= cuadro 0, Nacho de gimnasio) · Q5m 34,25 (= P1m) · Q5t 36,78 (la ficha: Junio 9 clases)
· Q5n 37,58 ("De la tarde. Me paso a la de las siete.", muerde la banana a 39,97) · C 40,37.

## Mundo
La recepción de Estudio Mauro (origen), siempre vista desde +z: pared del fondo navy con la franja diagonal crema, la
pared de lockers 3 × 5 numerados 6-20 (el 12 en x = -0,08, fila del medio, con candado verde apagado; puertas móviles 7,
11, 12, 13, 17), banco, puerta de vidrio a la sala, tacho navy. El mostrador (alto 0,82) ocupa solo la mitad izquierda
(x -1,95…-0,25, z 0,35…0,9) con ESTUDIO MAURO al frente; encima el QR "PASÁ TU CELULAR", la planilla con la birome (parte
1), la tablet, el mate y el termo (fuera de cuadro salvo Q1). Nacho a la izquierda detrás del mostrador (mano apoyada),
Mauro a la derecha de cuerpo entero. Q1 es el contraplano (cámara del lado de los lockers; la pared de enfrente con la
franja). El living de Nacho en x = 40 (el de gym-cupo con otro almohadón y un cuadro). Objetos nuevos: lockers y candado,
banana (negra, amarilla, pelada; `crearBanana`), tabla con broche y planilla (canvas, Caveat), birome, soporte del QR
(patrón inventado), tacho, toalla hecha un bollo, las pantallas (cuota, aviso de 10 días, chat, asistencia, panel, ficha).
Nacho: `nacho` (camisa celeste, pantalón navy) y `nachoG` (remera crema, mochila verde apagado a la espalda, toalla verde
al hombro y remera transpirada en Q5).

## Mezcla (MEDIR=1 node gen.mjs)
-14,1 LUFS, pico -3,3 dBFS; mediana voz-resto +26,6 LU, mínimo +13,1 LU (ventanas pareadas; criterio viejo +11,6) en los
tramos con voz; huecos sin voz máx -31,2 LUFS; silencedetect (-50 dB, 0,1 s): ninguno. Cama: `bgm/spinning.mp3` (Cloud-10,
Freesound, CC0; con pasabajos 700 en la parte 1, como detrás de la puerta; abierta en la parte 2; se corta antes de "Iba a
arrancar el lunes.") + ventilador; `bgm/pizzicato.wav` en el cartel y en el living. SFX (todos de assets/sfx, con crédito
en los fuentes.md de gym-cupo y corralon-presupuesto): puerta metálica + chirrido + clic de candado por mes, notificación
de pago, birome (BigSoundBank #3236), candado y chirrido del 12, stinger, vibración, toques, "fiu", teclado, bip del QR
(bsb-pip), ding, clonc del tacho (k-chapa-pesada + k-metal-pesado), tics y dings del panel, pops de burbujas y rótulos.
**Falta un mordisco real** (BigSoundBank y Freesound bloqueados en esta corrida): en el mordisco suena un pop; si aparece
`assets/sfx/mordisco.wav` (CC0), gen.mjs lo usa solo.

## Pasadas
- Armado (renders/prev/a-e): el mostrador entre la cámara y los dos tapaba los cuerpos (cabezas de 0,6 m) → mostrador solo
  en la mitad izquierda y más bajo, Nacho detrás y Mauro de cuerpo entero; cámaras de los planos individuales más lejos (las
  cabezas llenaban el cuadro y la burbuja pisaba la frente); tablet y termo fuera del cuadro 0 (tapaban a Nacho y el
  candado); reloj de pared fuera (quedaba cortado); la banana parecía una corbata → más curva, más gruesa, con vetas, lejos
  del cuerpo y a la izquierda de la cara; planilla: título que no entraba, la botella tapándolo, la birome se veía como un
  punto (más inclinada y 1,9×), la mano izquierda fuera de la hoja; Q1 daba azul liso (cámara dentro de los lockers) y la
  tablet tapaba a Mauro; Q2/Q2b la notificación y "Dale." pisaban la cabeza; Q3 Nacho cortado y de espaldas → de perfil,
  más lejos; aviso con "Última clase…" cortada; "Pagada" pisada por "débito automático".
- Pasada 1 (renders/snap/pasa1, cada 0,5 s): sin el cruce de Graciela/Majo por detrás (tapaba la cara de Nacho y el 12);
  sin la guía del rótulo "3 cuotas pagas" (cruzaba el 7); panel que arrancaba vacío ("$ 0") → la primera fila entra con el
  corte; C con el QR cortado a la izquierda → cámara corrida; cartel ESTUDIO MAURO del contraplano fuera (quedaba cortado).
- Pasada 2 (renders/snap/pasa2, cada 0,5 s desde 0,25 + 3 cuadros a 30 fps en cada corte, 169 cuadros): parpadeo de
  Mauro a 0,25 s → fuera sus parpadeos; la tarjeta de la cuota entraba semitransparente → opaca; P4c Mauro se veía de nuca →
  de 3/4, mira de reojo y baja la vista; Q3l (Nacho de espaldas tapando todo) → cámara desde la izquierda, de perfil.
- Pasada 3 (renders/snap/pasa3, cada 0,5 s): no encontró nada nuevo fuera de lo anotado abajo.
`check --json`: ok, 0 errores (lint, runtime, layout, motion, contrast, craft, audio).

## Cambios respecto del plan
- Staging: Nacho a la izquierda y Mauro a la derecha; el mostrador a la izquierda del cuadro (no al pie de los dos).
- Sin relleno que cruza por detrás; Graciela, Majo y Sole solo de espaldas en el montaje (el banco y la puerta quedan).
- El cambio de horario en la tablet se sacó (autorizado). La ficha va como inserto (Q5t) antes de "De la tarde…".
- El rótulo "Con el mensaje listo: lo mandás con un toque" va en Q1c (cuando Mauro toca), no en Q2.
- El montaje dura 2,36 s (4 chips de 0,56 s); la cuota aparece desde abril (3 cuotas: abril, mayo, junio).
- Sin reloj de pared ni bicis detrás de la puerta. El cierre: el 12 abierto y vacío a la izquierda de Mauro.

## Flojo / para los revisores
- Ninguna voz se escuchó. Revisar sobre todo n5 ("Iba a arrancar el lunes.": que sea plano), m2 con las pausas acortadas
  (que no suene empalmado) y m4.
- Q3l (1,1 s): pasan dos cosas rápidas (banana negra al tacho, amarilla al estante); el tacho asoma abajo a la izquierda y
  Nacho queda de perfil pegado al borde derecho.
- P4a: Nacho de espaldas/perfil al abrir el 12; la banana negra sobre la toalla es chica en ese plano (se ve grande en P4b).
- P4b: el puño de Nacho con la banana queda a la altura de la mejilla izquierda (no tapa la boca); la banana se recorta
  contra la camisa celeste.
- P2: las socias de espaldas tapan los costados; Sole (remera navy) contrasta poco contra los lockers. La puerta abierta de
  los vecinos casi no se ve.
- PP: la mano de Mauro tapa parte de "Tincho" y de "Nacho" mientras escribe.
- Cuadro 0 y P1n: la burbuja de Nacho queda pegada al pelo (el rubro y el chip ocupan arriba).
- Q1: el mate en la mano se ve chico; el celular sobre el mostrador también (se entiende en el inserto).
- Q2c / Q5t: la mitad de abajo de la pantalla del chat y la franja bajo la tablet quedan con poco contenido.
- Mordisco sin sonido propio (ver Mezcla). No se miró a 30 fps más que 3 cuadros por corte, ni se renderizó el mp4.
- Portada: el sello GIMNASIOS pisa el pelo de Nacho; las dos cabezas rozan los bordes.

## Ronda 1 de corrección (01-12, otro constructor)
**Duración nueva: 44,4 s** (antes 43,9). Parte 1 0-16,85 (sin cambios de tiempo) · cartel 16,85-19,39 (+0,2) · Q1 19,39 · Q1c
20,19 · Q2 22,34 · Q2b 24,77 · Q2c 26,17 · Q3 27,12 · Q3c 27,87 · Q3l 29,02 (1,45 s: suelta 29,17, clonc 29,57, apoya 30,02)
· Q4 30,47 (1,75 s, una fila cada 0,15 s) · Q5 32,22 · Q5m 34,15 · Q5t 36,68 (1,15 s) · Q5n 37,83 · mordisco 40,18 · C 40,58
(SOCIOS desde 40,94; línea chica 42,5; 0,44 s de aire tras la última sílaba). Los tiempos de "Duración y planos" de arriba
quedaron viejos desde el cartel en adelante; el "Mundo" también: ver abajo.
**Mundo, lo que cambió:** el QR ya no está sobre el mostrador: es un tótem de pie en la entrada (x 1,3, z 0,5), fuera de
cuadro en todos los planos menos Q3. Sin la tira de luz verde y el techo del color de la pared. El cartel del mostrador,
más chico (0,36 m) y corrido a la derecha. El tacho solo existe en Q3l. La banana es otra (`crearBanana`: pentagonal, más
curva, `mordida`), con `ponerBananaU` (un punto del eje en un punto del mundo). Luz chica en la boca del 12 abierto.
### A
- A1: la clase es la de las 18:00 en la asistencia, la ficha, la tablet en reposo, el mensaje ("en la de las 18.") y el
  chip de Q3 ("Martes, 18:00."); plan.md, guion.txt y ganchos.md corregidos. Los chips "Lunes, 18:50." quedan.
- A2 "Marzo a junio · Estudio Mauro" · A3 "Nadie le avisó que faltaban" · A4 "La asistencia queda / [registrada] al entrar"
  (y la misma frase en descripcion.txt) · A5 "débito automático" en su renglón (46 px).
### B
- B1: las claves de pose que coincidían con un corte arrancaban 0,02 s antes (`[T.p4b - 0.02, …, 0.02]`): ahora llegan EN el
  corte (`[T.x + 0.001, …, 0.001]`). Revisados 3 cuadros antes y 3 después de los 27 cortes (renders/prev/cortes/c0, c54,
  c108.png, solo la capa 3D a 540 px): ninguna filtración.
- B2/B15: banana nueva; en P4b cuelga del puño (el cabo adentro del puño), escala 2,2, lejos del cuerpo; en P4a arqueada
  sobre la toalla en la boca del locker, con la luz del locker.
- B3: los tres renglones entran a 0 / 0,35 / 0,75 s, 150 px (~80 % del ancho), el cartel dura 0,2 s más y el texto se apaga
  recién cuando el iris ya lo tapó: la frase entera queda ~1 s.
- B4: montaje con la cámara delante del mostrador (fov 62), el 12 y su candado al centro en los cuatro meses; las socias
  más afuera; Nacho no está en el montaje; el rótulo arriba, sobre los lockers.
- B5: la birome va de la letra al puño, que queda abajo y a la derecha, fuera de la hoja; los dos rótulos arriba.
- B6/B24: sin QR en el mostrador; P3n más cerca y más arriba (el cartel fuera); encogimiento de hombros más grande y
  sostenido; las dos manos de Nacho apoyadas en el mostrador (la izquierda ya no cuelga). En PP ya no falta nada.
  B24: las burbujas por etapas crecen ancladas arriba a la izquierda del globo entero.
- B7: P4c es un plano de dos cerrado desde la izquierda (Mauro grande, Nacho un paso más cerca, la banana delante de la
  camisa). · B8: Q3l rehecho (cámara desde la derecha del mostrador, tacho entero, la negra sale de la mano del lado de
  la cámara y cae 0,4 s en arco, la amarilla la apoya la otra mano en el piso limpio del 12, escala 1,9, y retira el brazo).
- B9: Q3 con el tótem: Nacho de perfil y entero, el celular llega al QR, sin el cartel. · B10: Nacho tiene la banana a
  medio pelar en el puño izquierdo desde el primer cuadro de Q5; la sube, muerde (el puño queda a la altura del pecho) y
  después se ve mordida. · B11 sin tira ni techo claro · B12 cartel entero en P1/P1n/Q5/Q5n y fuera en el resto · B13
  CA/CB más abiertas (fov 52,5/52). · B14 el candado se abre (el cuerpo baja y gira) y queda colgado; la mano ya está en
  el candado en el primer cuadro de P4a y es la derecha (no cruza el 12). · B16 Q1 cerrado; el celular a la derecha de
  Mauro y la mano va a él. · B17 centrado; insertos más arriba. · B18 tamaños (tablet a 0,89: "avisado" 41 px, cabeceras
  44-46, hora 42, "09:00" 48). · B19 fila y contador juntos desde el primer cuadro. · B20 chip hasta el corte; tablet
  con ~45 px de margen. · B21 ficha 1,15 s. · B22 cuadro del living a la izquierda y entero; celular más abajo.
  · B23 cierre con fov 40: sin pies ni tacho.
- Portada: fondo nuevo (cámara de VER=portada más lejos y más baja; en ese modo no se dibuja el cartel del mostrador).
### C
- C1 paso10.sh: LRA objetivo = medido + 1 (mín. 11) en las dos pasadas y `-t DUR`. `PRUEBA=1 bash paso10.sh` (solo audio,
  sobre mezcla.wav): normalization_type linear, -14,0 LUFS, TP -2,5.
- C2: HUECO_K 0 (la cama no baja en los huecos), DUCK_K 0,2 bajo la voz, CAMA 2,5; la música de la parte 1 con techo -42.
- C3: procesar.sh lleva cada voz a -16 LUFS (limitador a -1,5 dBFS); n8 +2,5 dB más en gen.mjs. Por línea en la mezcla:
  -12,4 a -14,2 LUFS. · C4 mordisco real (fuentes.md nuevo). · C5 +0,3 s al final. · C6 makeup 1, compresor de voz más
  firme (3,5:1, ataque 1,5 ms), limitador a -2,5 dBFS: el pico de voz antes del limitador pasó de ~+4 a ~+2,4 dBFS.
- C7: por mes, la puerta del vecino (se ve abrirse) + chirrido y la notificación; sin el clic de candado. · C8 apoyo blando
  (k-cloth_1), teclas a -40, whoosh solo en las transiciones grandes (techo -40), fuera en plano/contraplano.
- C9: tres tomas nuevas (g, h, i) con el tono "me PAso": el STT sigue oyendo "pasó" en todas. Por f0/energía, en la g "pa"
  tiene ~5 dB más que "so" (en la b eran iguales): se usa la **g** (1,97 s, sin atempo, CORTE 0,9). No se escuchó.
**Mezcla:** -14,0 LUFS, LRA 12,8, pico -2,4 dBFS; mediana voz-resto +23,4 LU, mínimo +10,1; máximo sin voz -24,5 LUFS
(es la cama de música, por decisión del coordinador; solo los efectos, con CAMA=-60: máx -27/-28 donde se pisan dos).
### No resuelto / para mirar
- medir-sfx.py marca "pasa -31" en todos los huecos: ahora es la música (-25/-28), no un efecto.
- El limitador todavía recorta hasta ~5 dB en los picos de voz más altos.
- B22: las sombras en manchones del piso del living no se tocaron.
- Q5t: debajo de la tablet queda una franja con poco contenido. Las socias del montaje quedan cortadas por los bordes.
- Los cortes se miraron cuadro por cuadro solo en la capa 3D (prev.mjs); la capa HTML, en la pasada cada 0,5 s
  (renders/snap/final1, h0/h24/h48/h72.png). No se renderizó el mp4.

## Ronda 2 de corrección (01-12, constructor de la ronda 2; sobre revision-r2.md)
**Duración nueva: 43,33 s** (antes 44,4). Cambios de tiempo: Q4 1,75 → 1,5 s (Q5 31,97 · Q5m 33,9 · Q5t 36,43 · Q5n
37,58 · n9 37,66) · mordisco 39,88 (fin de n9 + 0,25) · `rotHora` 39,11 · corte a C 40,3 · m10 40,08 (arranca 0,22 s ANTES
del corte, tapando el final del mordisco) · SOCIOS 40,38 · línea chica 41,43. **Cierre C = 3,03 s, tarjeta SOCIOS 2,95 s.**
m10 rehecho desde 10-mauro-c con atempo 1,22 (3,05 s; procesar.sh tiene A10 1,22; "oyó:" igual al guion).
### Director de arte
- 1/2 (Q5, banana): ya no está pegada a la cara. Mientras habla la tiene BAJA, delante del pecho, apuntando hacia Mauro
  (`Q5_QR`); recién después de "las siete" (muerde − 0,5 s) gira hacia la boca (`Q5_QB`, slerp) y muerde con la punta
  DELANTE de los labios (cabeza local 0, 0,135, 0,37); después baja a ~55 %. Escala 1,75 → 1,6. En Q5m (plano de Mauro) no
  se dibuja (asomaba cortada por el borde). Revisado a 1080 en 39,3/39,5/39,65/39,8/39,95/40,2 (renders/prev/r2h) y cada
  0,5 s: ningún cruce con mejilla, nariz ni mentón.
- 3/4 (boca y ojo de perfil), en personajes.js `ojoLejano`: de perfil (> ~55°) la boca se hunde 6 % en la cara y no se
  abre (sin lengua ni interior); de espaldas (> ~86°) también se esconde el ojo de ADELANTE (antes asomaba como bulto por
  el borde, P4a 13,5).
- 3/5 (Q3l): replanteado. Nacho a la IZQUIERDA del 12 (NL −0,5, −0,98), de 3/4 de frente a cámara (giro 0,7); la negra
  la suelta la DERECHA arriba del tacho (tacho en −0,76, −0,56, adelante a su derecha) y la amarilla la apoya la IZQUIERDA en
  el 12. Cámara CQ3l nueva (0,62, 1,3, 1,72 → −0,32, 0,98, −0,95, fov 45). Sin brazos en escorzo ni perfiles.
- 6 (P4c): cámara desde la derecha (0, 1,62, 2,8 → −0,22, 1,44, −0,25, fov 50): Mauro entero, el micrófono lejos de la
  cara de Nacho, el cartel del mostrador fuera del cuadro.
- 7 (P4a): la puerta del 12 abre a ~80° (antes 150°: se metía en el 11 y desaparecía; a 106° quedaba de canto) y la
  cámara sale desde más a la izquierda (−0,9): se ve la puerta con su "12". La mano acompaña la puerta y después entra al
  12 hacia la banana (Nacho 0,1 m más cerca: N12 x 0,4). La negra queda acostada sobre la toalla. La birome del mostrador
  no se dibuja en P4a/P4b (asomaba abajo).
- 8: la negra con menos vetas (umbrales del ruido), escala 1,65 en P4a, P4b y P4c (sin salto de escala), colgada más lejos
  de la cabeza e inclinada hacia afuera (BAN_MANO −0,14, 1,26, −0,28).
- 9: los "13 11" / "18 16" eran la costura entre dos cuadros de la hoja de contacto del revisor (verificado a 1080 en
  6,2/6,3/6,4 del mp4 y de la capa 3D): no existen en el video. La chapa del 13 al abrirse se ve en perspectiva (sin cambio).
- 10: las mochilas de los lockers (11, 13, 12) sin las tiras en arco (eran los "pinches verdes"); la cámara del montaje
  mira más abajo (0,77 → 0,64) y la cuota es 14 % más chica: ya no tapa el 17 ni toca el borde de abajo. El brazo de la
  socia a la izquierda en junio sigue (BAJA).
- 11 (PP): el puño de Mauro queda casi fuera del cuadro (abajo a la derecha): la birome es más larga (2,1×) y la agarra
  a 0,27 de la punta; se ve la birome escribiendo, no la "papa".
- 13: sin manchas de sudor. · 14: la toalla de Mauro lisa, sin franjas ni flecos. · 15: el living más cerrado (fov 40).
- 16: cierre 3,03 s / tarjeta 2,95 s; cámara CC más alta (0,8, 1,58, 2,4 → 0,2, 1,36, −0,3): sin las manos abajo; la
  tarjeta SOCIOS baja a 1060 px (la boca de Mauro queda arriba de la tarjeta) y la línea chica a 1560.
- 12 (mano izquierda de Mauro en Q1 y celular chico) y 17 (el rótulo de Q1c antes del corte, es a propósito desde la
  ronda 1): sin cambios.
### Guion y datos
- 1: en Q5n, a "las siete" (n9 + 1,45 s) entra el rótulo "Nacho · Spinning / 18:00 → [7:00 ✓]" abajo a la derecha (sin
  pisar el cartel ESTUDIO MAURO) hasta el corte, con pop. La voz no se regeneró ("de la mañana" alargaba ~0,5 s).
- 2: "Nadie avisó que faltaba". · 4: descripcion.txt "te mandamos". · 6: línea chica "Asistencia y aviso al que deja de
  venir · scalerics.com" (40 px, caja 980 de ancho). · 3 (el 12 vacío en el cierre): queda detrás de Mauro, no se ve.
- 5 (portada): fondo limpio regenerado (la toalla nueva). El tamaño del `chica` lo fija herramientas/portada.mjs (≈97 px
  contra 190 del `grande`) y el "SCALERICS" a y≈1660 también: son de la herramienta compartida, no se tocaron.
### Sonido
- 1: HUECO_K 0 → 0,27 (−2,7 dB de la cama en los tramos sin voz). Máximo sin voz con la cama: −24,5 → −28,1 LUFS.
- 2: TECHO = −31 − ganancia final de la pasada anterior (ganancia.txt, 8,2; mínimo 8,5) − 2,5 de margen para efectos que se
  pisan = −42; además el montaje (puerta −44, chirrido −47, cuota −43) y el panel (tics −48, dings −49/−44) más bajos.
  Solo efectos (CAMA=−60): máximo por ventana de 0,5 s −29,4 LUFS (antes −27,3): donde se pisan 2-3 efectos todavía pasa
  −31 por 1-1,6 dB; cada efecto suelto queda ≤ −31.
- 3: cierre 3,03 s (atempo 1,22 + J-cut de 0,22 s). · 7: Q4 −0,25 s (tramo sin voz 26,1-32,0 → 6,0 s). · 8: el `else` del
  mordisco fuera del comentario.
- Mezcla (MEDIR=1): −14,0 LUFS, pico −2,5 dBFS, LRA 16,6 (sube por los huecos más bajos; paso10.sh usa LRA medido + 1);
  voz-resto mínimo +13,5 LU (pareadas), criterio viejo +10,3; silencedetect: ninguno.
- 4/5/6 (escuchar "me PAso", el tono de n1, n8 normalizada): sin cambios (no se escuchó).
### Verificación
`check --json`: ok, 0 errores. Snapshots con la capa HTML cada 0,5 s (renders/snap/r2pasa1, h0-h72) y 5 cuadros a 30 fps
en los 10 cortes tocados (renders/snap/r2cortes): sin filtraciones entre planos. Capa 3D a 1080 en el mordisco
(renders/prev/r2h). No se renderizó el mp4.
### No resuelto / para mirar
- Huecos con 2-3 efectos a la vez: −29,4/−30 LUFS (sonido 2, ver arriba).
- La negra en P4b sigue siendo oscura y colgando del puño (menos vetas, más chica y lejos de la cara).
- Q3l: el puño derecho queda apoyado en el borde del tacho después de soltar la negra.
- Portada: tamaño del `chica` y "SCALERICS" de la herramienta compartida.

## Retoque final (01-12, sobre revision-r3.md)
**Duración: 43,30 s.** Cierre C 40,3-43,3 = **3,00 s** (aire final 0,2 → 0,15 s).
- Arte 1 (mordisco 39,8-40,0): la punta va a la boca ABIERTA (cabeza local −0,07, 0,12, 0,30; antes 0, 0,135, 0,37 quedaba a la
  derecha de la boca, metida en el cachete) y la boca queda abierta hasta muerde + 0,05. Revisado a 1080 en 39,75/39,82/
  39,88/39,95/40,02 (renders/prev/r3b): la pulpa entra en la boca, las tiras de cáscara quedan delante de la cara.
- Arte 2 (sacar la banana/pelarla): no se hizo. Pelarla en cuadro pide animar la cáscara, y cambiar de entera a pelada
  durante la subida se vería como un salto. Sigue a medio pelar desde Q5, baja, lejos de la cara.
- Arte 3 (planilla): cámara CPP más cerca y más cenital (0,56 sobre la mesada, 0,15 delante; fov 48). La planilla llena el
  cuadro y la birome sale por abajo, sin la mano. El borde navy de arriba quedó en una franja finita (antes, 3 cuadros
  con una banda grande).
- Sonido 1 (mordisco): `techoPropio` (excepción al TECHO global, techo −41,2) y la cama se hunde −10 dB entre muerde −0,18
  y +0,2. Mordisco −33,1 dB RMS contra la cama −42,9 sin él (+9,8 dB). Ventanas de 0,5 s ≤ −31,3 LUFS (39,58-40,08).
  `SINMORD=1 node gen.mjs` arma la mezcla sin el mordisco, para medir.
- Sonido 3/4: cierre 3,00 s. La burbuja de n9 se esconde cuando arranca m10 (40,08).
- Guion 1: el rótulo "Nacho · Spinning / 18:00 → 7:00 ✓" entra con "Me paso" (n9 + 0,9 = 38,56), más grande (58/84 px).
  Va ARRIBA, centrado, encima de la burbuja (abajo pisaba el cartel ESTUDIO MAURO).
- BAJA:
  - El chip "Marzo." de Q1 entra a P2 − 0,1, con el iris, cuando el círculo ya llega a la esquina.
  - La cuota del montaje ya entra casi entera en su primer cuadro.
  - El headset de Mauro en el cierre ya no toca el borde (CC fov 42,5, mira 0,04 más a la derecha).
  - La "mota verde" de 30,25-30,45 era el candado de la puerta del 12 abierta a 80°, que además cruzaba la mano de Nacho. En
    Q3l la puerta abre del todo (150°) y Nacho está 0,16 más adelante (NL z −0,82), inclinado 0,12. El tacho está en
    (−0,84, −0,4).
- Mezcla (MEDIR=1): −14,0 LUFS, pico −2,5 dBFS, LRA 16,6. Voz contra resto: mínimo +13,5 LU. Máximo sin voz −28,1 (la cama).
- `check --json`: ok, 0 errores. Snapshots en renders/snap/r3pasa, r3pasb y r3pasc. El fondo de la portada (P1 a 3,0 s) no
  cambió: no se regeneró.
- No tocados: el resto de los BAJA de arte 4-12 (continuidad P1 → plano de dos, la banana negra en 13,6-14,0, el control
  remoto, "PASÁ TU CELULAR" a 25 px), sonido 2/5/6/7 y guion 2.

## Retoque final 2 (01-12, sobre renders/qa4/arte/)
- 1 (Q2, 22,25-26,0): la "ranura negra" del puño era el control remoto en la mano derecha. Ya no se dibuja.
- 2 (Q3, 27,12-27,85): el caño del atril del QR pasa 0,045 m detrás del cartel. Antes lo atravesaba y cortaba "Estudio Mauro".
- 3 (38,56-40,08): rótulo "18:00 → 7:00 ✓" a 52/76 px, centrado en y 150. La burbuja de n9 bajó a y 472. Quedan ~45 px
  de aire entre los dos (sombra incluida, ≥ 20).
- BAJA:
  - "3 cuotas pagas" sube a y 262 y deja libre la chapa del 12 (queda ~25 px debajo del chip "Junio.").
  - En Q3l la amarilla se sostiene parada (rz 1,45): el cabo ya no se mete en la remera.
  - No tocados: la cola de las burbujas de Nacho sobre el pelo, la cola de "Dale." y el micrófono bajo la tarjeta del cierre.
- Duración igual (43,30 s), mezcla sin cambios. `check --json`: ok, 0 errores. Snapshots en renders/snap/r4pasa y r4pasb.
