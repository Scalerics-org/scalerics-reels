# taller-el-lunes · notas del constructor (08-12)

Proyecto con la forma de taller-filtro: todo sale de `node gen.mjs` (assets/tiempos3d.js, compositions/*.html, index.html,
assets/audio/mezcla.wav). La escena 3D entera está en `assets/tres.js`: la infraestructura de taller-filtro (auto, taller
"Mecánica Óscar", elevador, banco, manos de inserto, tarjetas pegadas a la cámara, globos en dos tiempos, cámara Catmull-Rom)
más lo nuevo; la camilla y la pizarra vienen de taller-esta-pronto. `assets/personajes.js` = el de taller-filtro + Daniel
(de taller-esta-pronto). Los tramos nuevos se escribieron en `partes/tmp/nuevo-*.js` y se pegaron; editar `assets/tres.js`
directo.

## Comandos (desde reels/taller-el-lunes)
```
TOMAS="a b c" bash partes/reintentar.sh      # tomas Gemini (partes/lineas.tsv)
bash partes/medir-tomas.sh                   # recorta silencios y mide "oyó:" (partes/rec/medidas.tsv)
bash partes/procesar.sh                      # assets/voice/ desde las tomas elegidas
node gen.mjs                                 # todo; SINAUDIO=1 no rehace la mezcla; MEDIR=1 stems; LIMPIO=1 / VER=portada
python3 medir.py ; python3 medir-sfx.py assets/audio/mezcla.wav assets/audio/stem-voz.wav
./snap.sh "t1,t2,…" nombre && ./hojas.sh renders/snap/nombre
flock /tmp/hyperframes.lock node prev.mjs "t1,t2" renders/prev/x [cam]   # solo la capa 3D
flock /tmp/hyperframes.lock npx --yes hyperframes@0.8.206 render --workers 2 -o renders/taller-el-lunes.mp4
bash paso10.sh
```

## Voces (partes/procesar.sh; "oyó:" en partes/rec/medidas.tsv; elegidas por STT y duración, sin oído humano)
Óscar Charon · Walter Umbriel · Maxi Puck · Graciela Gacrux · Daniel Schedar · cartel Rasalgethi (toma de estetica-turnos).
w1 01-c ×1,1 · o2 02-a · g3 03-b · d4 04-c · o5 05-c ×1,12 · m6 06-b · d7 07-b ×1,1 · o8 08-b ×1,1 (se reusa igual en Q5) ·
o9 09-c (el remate, sin acelerar) · m10 10-a ×1,05 · o11 11-c ×1,1 · w12 12-c ×1,15 · o13 13-b · m14 14-c · o15 15-c ·
o17 17-c · o18 18-c ×1,05 ("Traelo el lu…" salió de UNA toma: la pausa de la frenada recortada a 0,16 s) · d19 19-b ×1,08
· m20 20-a · o21 21-a ×1,05 (el STT oye "Comenta lones…": la b y la c metían un "el" antes de LUNES).
Sin usar: m16 "Lunes, seis. Viernes, seis." (fuera por duración; el panel lo dice) y 22 (toma suelta de "Te mando el link").

## Planos
P1 cuadro 0 (adentro, la cortina a medio subir) · P1f afuera, la fila de 9 autos (Graciela, Daniel, 5 "¡Y a mí!" mudos) ·
P2 Óscar en el umbral · P2m Maxi · P3a 11:00 el auto de Walter arriba · P3c 13:00 Daniel ("me voy") y dos autos que se van ·
P3d 17:00 Graciela en las cubiertas, reloj y pizarra · P4 viernes vacío, Maxi cruza en la camilla · P4b Óscar atiende ·
P4o primer plano "Traelo el lunes." · P5 la pizarra, el décimo palito · P5o el mate · cartel · Q1 = cuadro 0 con dos autos ·
Q1f la calle vacía (Maxi) · Q2 la tablet "Turnos de la semana" · Q2o Óscar · Q3 Óscar atiende ("Traelo el lu…") · Q3d
Daniel en su trabajo · Q3p el link (toca 10:30 → Turno reservado) · Q4 el recordatorio (Confirmo → Confirmado) · Q5
viernes lleno · Q5b Óscar (mismo audio) · Q5m Maxi sentado en la camilla · C.

## Mezcla
Como taller-filtro (TECHO -38 antes del bus +6, CAMA +9) con HUECO_K 0,55 y la cama baja (×0,45) en el montaje P3, en Q2 y en
Q3d-Q3p. `MEDIR=1 node gen.mjs` + medir.py: mediana voz-resto 24 LU, mínimo +17 LU con voz; medir-sfx.py: tramos sin voz
máx -31,6 LUFS. SFX nuevo: la cortina metálica (BigSoundBank #2470, CC0).

## Pasadas propias (lo que se corrigió)
- Armado (prev.mjs, hojas a-g): P1 con Óscar y Maxi fuera de cuadro y la llave de Walter "en la frente" → cámara más cerca,
  Óscar y Maxi corridos, la llave adelante; P1f no mostraba la fila → cámara desde la calle mirando a la esquina; P2 con la
  cara cortada → cámara más baja y más lejos; P3c Daniel de nuca → de 3/4; P4 con el banco tapando todo → P4 general sin
  banco + P4b nuevo (Óscar en el banco); Q3p/Q4 con el brazo de Daniel tapando el celular → Daniel fuera del inserto y dedo
  más chico; Q5m de espaldas / tapado por el banco → Maxi sentado en la camilla, cámara del otro lado.
- Pasada 1 (snap p1, cada 0,5 s, con capa HTML): el cartel "MECÁNICA ÓSCAR" de adentro quedaba cortado arriba en casi todos
  los planos → fuera; P2/Q2o con Óscar cortado a la izquierda → cámara recentrada; "¡Y a mí!" mudos encimados → dos filas;
  P5o el termo era una barra blanca → inclinación menor; Q2 la tablet quedaba adentro de un auto (la mitad de abajo tapada)
  → tablet adentro del taller; Q3d cabeza de Daniel cortada → cámara más atrás; Q3p la burbuja de Daniel tapaba la cabecera
  del link y "Turno reservado ✓" se cortaba → burbuja abajo, rótulo arriba, texto más chico; C la tarjeta tapaba la boca de
  Óscar → cámara más baja (la cara arriba de la tarjeta); P3d Graciela cortada a la derecha → cámara corrida.
